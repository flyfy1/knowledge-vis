#!/usr/bin/env python3
"""The record "all checks passed on commit X" of scripts/deploy-pi.py: when it is written, and every case in which the deploy
must run the full checks again. Works on a small repository of its own with stand-in checks; nothing is published.

    python3 tests/deploy-record.py
"""
import contextlib
import importlib.util
import io
import json
import pathlib
import shutil
import subprocess
import sys
import tempfile
import time

HERE = pathlib.Path(__file__).resolve().parents[1]
count = 0


def ok(condition, message):
    global count
    count += 1
    if not condition:
        raise SystemExit('FAIL deploy record: ' + message)


def git(root, *args):
    subprocess.run(['git', '-c', 'user.name=t', '-c', 'user.email=t@example.com', *args], cwd=root, check=True, capture_output=True)


def load(root):
    spec = importlib.util.spec_from_file_location('deploy_under_test', root / 'scripts' / 'deploy-pi.py')
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    module.CHECKS = [('tests/a.cjs',), ('tests/b.cjs', '--check')]
    module.live_revision = lambda: None

    def stop(directory, revision):
        raise SystemExit('reached the package')
    module.build_package = stop
    return module


def call(module, *args):
    """Runs main(); returns (how often the checks ran, what was printed, why it ended)."""
    real, ran, out, end = module.run, [], io.StringIO(), None

    def run(*command, **kwargs):
        if command[0] == 'node':
            ran.append(command[1])
        elif command[:2] != ('git', 'fetch'):
            raise SystemExit('unexpected command ' + ' '.join(command))
        return real(*command, **{'capture_output': True, **kwargs})
    module.run, sys.argv = run, ['deploy-pi.py', *args]
    try:
        with contextlib.redirect_stdout(out):
            module.main()
    except (SystemExit, subprocess.CalledProcessError) as error:
        end = str(error)
    finally:
        module.run = real
    return len(ran), out.getvalue(), end


with tempfile.TemporaryDirectory(prefix='deploy-record-') as temp:
    temp = pathlib.Path(temp).resolve()
    root = temp / 'site'
    (root / 'scripts').mkdir(parents=True)
    (root / 'tests').mkdir()
    for name in ('deploy-pi.py', 'publish_filter.py'):
        shutil.copy(HERE / 'scripts' / name, root / 'scripts' / name)
    (root / 'scripts' / 'build-home.cjs').write_text('')
    (root / 'tests' / 'a.cjs').write_text('')
    (root / 'tests' / 'b.cjs').write_text("if (require('fs').existsSync('broken')) process.exit(1);\n")
    (root / 'page.html').write_text('one\n')
    (root / '.gitignore').write_text('__pycache__/\n.agent/\n*.hidden\n')
    git(temp, 'init', '-q', '--bare', 'origin.git')
    git(root, 'init', '-q', '-b', 'main')
    git(root, 'remote', 'add', 'origin', str(temp / 'origin.git'))

    def commit(message):
        git(root, 'add', '-A')
        git(root, 'commit', '-q', '-m', message)
        git(root, 'push', '-q', 'origin', 'main')
    commit('one')
    D = load(root)
    record = D.record_file()

    def fresh():
        n, out, end = call(D, '--check')
        ok(n == 2 and end is None and record.exists(), 'a full run leaves the record: ' + out + str(end))

    def refused(why, *args):
        n, out, end = call(D, *args)
        ok(n == 2 and why in out and end == 'reached the package', f'the checks run again ({why}): {n} checks, {end}, {out}')
        print('  checks run again:', out.split('\n')[0].replace('Full checks: ', '')[:110])

    def accepted():
        n, out, end = call(D)
        ok(n == 0 and 'not repeated' in out and end == 'reached the package', f'the record is accepted: {n} checks, {end}, {out}')
        print('  record accepted, no check repeated')

    ok(call(D, '--package', str(root))[0] == 0 and not record.exists(), 'other uses write no record')
    refused('there is no record')                       # and that run itself leaves one:
    accepted()
    ok(record.is_relative_to(root / '.git'), 'the record lies inside .git, so it is never tracked')
    refused('asked for', '--full-checks')

    def edit(**change):
        fresh()
        record.write_text(json.dumps({**json.loads(record.read_text()), **change}))
    edit(started=time.time() - 2 * 3600 - 5)
    refused('minutes old')
    edit(started=time.time() - 2 * 3600 + 60)
    accepted()
    edit(started=time.time() + 600)                     # a clock that was changed
    refused('minutes old')
    edit(folder='/somewhere/else')
    refused('the record is about /somewhere/else')
    edit(checks='0' * 64)
    refused('have changed since the record')
    record.write_text('{"commit": ')
    refused('unreadable')
    record.write_text('[]')
    refused('unreadable')

    fresh()                                             # another list of checks
    D.CHECKS.append(('tests/a.cjs', '--more'))
    n, out, end = call(D)
    ok(n == 3 and 'have changed since the record' in out, 'a longer list of checks runs: ' + out)
    D.CHECKS.pop()

    fresh()                                             # untracked files, also ignored ones
    (root / 'draft.html').write_text('x')
    refused('not clean: ?? draft.html')
    ok(not record.exists(), 'a run on an unclean tree leaves no record')
    (root / 'draft.html').unlink()
    fresh()
    (root / 'page.hidden').write_text('x')
    refused('not clean: !! page.hidden')
    (root / 'page.hidden').unlink()
    fresh()
    (root / '.agent').mkdir()
    (root / '.agent' / 'notes.txt').write_text('x')
    accepted()

    (root / 'page.html').write_text('two\n')            # a changed file: the deploy itself stops; hidden from git, checks run
    n, out, end = call(D)
    ok(n == 0 and end == 'Commit tracked changes before publishing.', 'a changed file stops the deploy: ' + str(end))
    git(root, 'update-index', '--assume-unchanged', 'page.html')
    refused('told to ignore changes of page.html')
    git(root, 'update-index', '--no-assume-unchanged', 'page.html')
    git(root, 'checkout', 'page.html')

    fresh()                                             # the next commit
    (root / 'page.html').write_text('three\n')
    commit('two')
    refused('the record is about commit')

    fresh()                                             # a failing run removes the old record and stops the deploy
    (root / 'broken').write_text('')
    n, out, end = call(D)
    ok(n == 2 and 'reached' not in end and not record.exists(), 'a failing check stops the deploy and leaves no record: ' + str(end))
    commit('broken')
    n, out, end = call(D, '--check')
    ok(end and not record.exists(), 'a failing --check leaves no record')
    git(root, 'rm', '-q', 'broken')
    commit('mended')

    # something changes while the checks run
    (root / 'tests' / 'b.cjs').write_text("require('fs').writeFileSync('page.html', 'x');\n")
    commit('a check that writes')
    n, out, end = call(D, '--check')
    ok(end is None and 'no record kept' in out and not record.exists(), 'a tree that changed during the run gets no record: ' + out)

print(f'PASS deploy record: {count} checks')
