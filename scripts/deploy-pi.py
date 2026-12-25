#!/usr/bin/env python3
"""Publish a clean, pushed main revision with site-wide GA injection.

--indexnow-all: after publishing, submit every sitemap URL to IndexNow (default: only pages whose directory
changed since the live revision; all of them when the live revision is unknown).
--check: only run the full checks and note that they passed on this commit; publishes nothing.
--full-checks: publish, and run the full checks even when that note is there."""
import hashlib
import json
import os
import pathlib
import re
import subprocess
import sys
import tempfile
import time
import urllib.request

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import publish_filter  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parents[1]
ORIGIN = 'https://knowledge.integ.life'
PI_DIR = 'projects/visual-site'  # under the home directory of the account that ssh logs in to
HOST_FILE = pathlib.Path.home() / '.config' / 'knowledge-vis' / 'deploy-host'
# Files that tell a visitor, a crawler or the offline worker about new addresses (rsync patterns; a leading / means
# the site root). They are copied last, so a new page is never announced before its scripts and styles are there.
ANNOUNCING = ('*.html', '/sitemap.xml', '/offline-pages.json', '/pages.config.js', '/home-data.js',
              '/site-nav-data.js', '/llms.txt', '/pagefind/pagefind-entry.json', '/analytics-release.json')
LAST = ('/sw.mjs', '/offline-pack.json', '/offline-pack.zh.json', '/offline-pack.en.json')

def deploy_host():
    """The ssh alias of the web server: KG_DEPLOY_HOST, else the one line in HOST_FILE. It is not written in the
    repository, because the alias names an account."""
    host = os.environ.get('KG_DEPLOY_HOST', '').strip()
    if not host and HOST_FILE.is_file():
        host = HOST_FILE.read_text().strip()
    if not re.fullmatch(r'[A-Za-z0-9][A-Za-z0-9._@-]*', host):
        raise SystemExit('No deploy host: set KG_DEPLOY_HOST, or write the ssh alias of the web server as the only line of '
                         + str(HOST_FILE) + '. Nothing was published.')
    return host

def run(*args, **kwargs):
    return subprocess.run(args, cwd=ROOT, check=True, **kwargs)

def output(*args):
    return subprocess.check_output(args, cwd=ROOT, text=True).strip()

def page_dates():
    """{repo path: ISO date of the latest commit touching it} for sitemap lastmod / Article dateModified."""
    dates, date = {}, None
    for line in output('git', 'log', '--format=%x00%cI', '--name-only', '--no-renames', 'HEAD').split('\n'):
        if line.startswith('\x00'):
            date = line[1:]
        elif line and date and line not in dates:
            dates[line] = date
    return dates

def live_revision():
    try:
        request = urllib.request.Request(ORIGIN + '/analytics-release.json?v=' + str(int(time.time())), headers={'User-Agent': 'visual-deploy'})
        revision = json.load(urllib.request.urlopen(request, timeout=15)).get('revision', '')
        if re.fullmatch(r'[0-9a-f]{40}', revision) and subprocess.run(['git', 'merge-base', '--is-ancestor', revision, 'HEAD'], cwd=ROOT).returncode == 0:
            return revision
    except Exception as error:  # network or JSON problem: treat as unknown
        print('IndexNow: live revision unknown (' + str(error) + ')')
    return None

def indexnow(directory, previous, everything):
    """Best effort: a failed submission never fails the deploy."""
    key_file = ROOT / 'scripts' / 'indexnow.key'
    if not key_file.exists():
        return
    key = key_file.read_text().strip()
    urls = re.findall(r'<loc>([^<]+)</loc>', pathlib.Path(directory, 'sitemap.xml').read_text())
    if previous and not everything:
        changed = {('/' + name).rsplit('/', 1)[0] + '/' for name in output('git', 'diff', '--name-only', previous, 'HEAD').split('\n') if name}
        # /en/<path> is generated from <path>: it changed when that directory did.
        source = lambda url: re.sub(r'^/en/', '/', url[len(ORIGIN):]).rsplit('/', 1)[0] + '/'
        urls = [url for url in urls if source(url) in changed]
    if not urls:
        print('IndexNow: no changed pages')
        return
    body = json.dumps({'host': 'knowledge.integ.life', 'key': key, 'keyLocation': ORIGIN + '/' + key + '.txt', 'urlList': urls[:10000]}).encode()
    request = urllib.request.Request('https://api.indexnow.org/indexnow', data=body, method='POST',
                                     headers={'Content-Type': 'application/json; charset=utf-8', 'User-Agent': 'visual-deploy'})
    try:
        with urllib.request.urlopen(request, timeout=30) as response:
            print('IndexNow: submitted %d URLs, HTTP %d' % (len(urls), response.status))
    except Exception as error:
        print('IndexNow: submission failed (' + str(error) + ')')

def copy_passes(directory, destination):
    """The rsync commands that publish directory, in order: everything that announces nothing, then the full copy.
    Neither uses --delete."""
    full = ('rsync', '-a', directory + '/', destination + '/')
    # The worker and the list of "save everything" come after all else: every file must already match its hash.
    return [full[:2] + tuple('--exclude=' + pattern for pattern in patterns) + full[2:]
            for patterns in (ANNOUNCING + LAST, LAST)] + [full]

def build_package(directory, revision):
    """Write the publication package of HEAD into directory (empty): committed files minus internal ones, with every
    publication step applied. `deploy-pi.py --package DIR` stops here (tests/publish-package.py)."""
    with tempfile.TemporaryDirectory(prefix='visual-publish-meta-', dir=pathlib.Path(directory).parent) as meta:
        # Export only committed files. Uncommitted drafts never enter the release.
        archive = subprocess.Popen(['git', 'archive', 'HEAD'], cwd=ROOT, stdout=subprocess.PIPE)
        # Note: 'evidence' is handled by publish_filter.prune() below so health/evidence/ is preserved.
        excluded = ['.github', 'node_modules', '.agent', '.runs', 'worklog', 'specs', 'docs', 'tests', 'provenance', 'platform-shots', 'platform-review-shots']
        try:
            subprocess.run(['tar', '-x', '-C', directory, *['--exclude=' + item for item in excluded]], stdin=archive.stdout, check=True)
        finally:
            archive.stdout.close()
        if archive.wait() != 0:
            raise SystemExit('Git archive failed; nothing published.')
        dates = pathlib.Path(meta, 'page-dates.json')
        dates.write_text(json.dumps(page_dates()))
        # Temporary (2026-12-10): old site name in unswept source pages → Knowledge Graph / 知识图谱 (see the script).
        run('node', 'scripts/publish-site-name.cjs', directory)
        run('node', 'scripts/inject-google-analytics.cjs', directory)
        # One URL per language: Chinese stays at /<path>, English is written to /en/<path>, with hreflang and the
        # language pinned by the URL (specs/site-meta.md "One URL per language"). The later steps handle both trees.
        run('node', 'scripts/build-lang-pages.cjs', directory)
        # Static links on the home and LeetCode hub, full titles, filled <h1>, JSON-LD, llms.txt, IndexNow key (specs/site-meta.md).
        run('node', 'scripts/inject-seo.cjs', directory, '--dates', str(dates))
        # Favicon links, canonical/description/OG/Twitter tags, cross-site footer (specs/site-meta.md).
        run('node', 'scripts/inject-site-meta.cjs', directory)
        # Integ Life family bar (@integ-life/ui 0.8.2) at the top of every page (specs/family-bar.md).
        run('node', 'scripts/inject-family-bar.cjs', directory)
        run('node', 'scripts/build-sitemap.cjs', directory, '--dates', str(dates))
        # Offline reading / PWA: manifest link + worker loader on every page, sw.mjs stamped, offline-pages.json (specs/offline.md).
        run('node', 'scripts/inject-offline.cjs', directory, revision)
        # The sources, facts and renderer a reader's device makes the pages from (specs/offline.md).
        run('node', 'scripts/build-offline-src.cjs', directory, '--dates', str(dates))
        # Every registered page again from its Markdown, in a sandbox without files or clock: the bytes must be the same
        # (specs/page-renderer.md). This renderer will make the pages on a reader's device.
        run('node', 'tests/render-pages.cjs', directory)
        pathlib.Path(directory, 'analytics-release.json').write_text(json.dumps({'revision': revision, 'measurementId': 'G-LPRZ9XLGWX'}) + '\n')
    # Last step, so no publication step can depend on them: drop internal notes and dev tooling (BRIEF.md, REGISTRY.json,
    # *.cjs, ...; rules and reasons in scripts/publish_filter.py). The steps above already skip them in the manifests.
    publish_filter.prune(directory, apply=True)
    left = publish_filter.find_internal(directory)
    if left:
        raise SystemExit('Internal files left in the package: ' + ', '.join(left[:10]))
    # Hashes of the finished files for "save everything" (specs/offline.md "The pack"): nothing may change after this.
    run('node', 'scripts/build-offline-pack.cjs', directory)

# Everything that must pass before a publication, on the committed files.
CHECKS = [
    ('scripts/build-pages.cjs', '--all', '--check'),
    ('scripts/build-registry.cjs', '--check'),
    # atlas/data.js, the atlas page's files and the 3D galaxy's subject files (specs/atlas-galaxy.md)
    ('scripts/build-atlas-data.cjs', '--check'),
    ('atlas/galaxy/tests/core.cjs',),
    ('tests/links.cjs',),
    ('scripts/build-pagefind-index.cjs', '--check'),
    ('tests/page-provenance-core.cjs',), ('tests/google-analytics.cjs',), ('tests/site-meta.cjs',),
    ('tests/seo.cjs',), ('tests/lang-pages.cjs',), ('tests/offline.cjs',), ('tests/family-bar.cjs',),
    ('tests/reader-core.cjs',), ('tests/reader-anchor.cjs',),
    ('tests/framed.cjs',), ('tests/markdown-sources.cjs',), ('tests/head-tags.cjs',),
    # Every file a page loads from its own folder carries ?v=<content key> (specs/site-template.md
    # 「缓存键」). Without one, the edge pairs an old script with a new table: molecules-atoms threw
    # a script error in Chinese on 2026-12-24 for four hours.
    ('tests/cache-keys.cjs',),
    # A concept's anchor has to land on the section about that concept. Nothing else notices when
    # a page is rewritten and its sections move: the merged statistical-inference lesson sent
    # three essays and an atlas question to the wrong step for a day (2026-12-24).
    ('tests/concept-anchors.cjs',),
    # A block with an emergency number is listed in page.json "urgent", so no button floats over it.
    ('tests/urgent-signs.cjs',),
    # A generated label names something the reader finds at the anchor it points to: the number the
    # target prints, or that section's own menu entry. Read from the built pages, not from the
    # generator's own reader, which once agreed with the generator about 1,300 wrong labels.
    ('tests/step-labels.cjs',),
    # Docs, specs and briefs name "the owner", never a person, and write home directories as ~/.
    ('tests/no-owner-name.cjs',),
    # A link that names another page names it by a title that page has today. Retitling a merged
    # lesson left 42 links reading "Population Growth · Where the S-Curve Comes From" (2026-12-25).
    ('tests/link-titles.cjs',),
]

# "All checks passed on commit X": written by full_checks() and by nothing else, kept inside .git, so it can't be committed or
# published. `deploy-pi.py --check` before the push and the deploy after it then run the checks once. It counts only for the
# same commit in the same folder with a clean tree, the same check scripts and node, and for two hours from the start of the run.
RECORD_AGE = 2 * 3600
# Ignored files that no check reads. Any other ignored file might be a page or a source that git status doesn't show.
HARMLESS = re.compile(r'(^|/)__pycache__/|\.py[cod]$|^\.(agent|runs)/|^authorship/inventory\.json$|(^|/)\.DS_Store$')

def record_file():
    return ROOT / output('git', 'rev-parse', '--git-path', 'checks-passed.json')

def unclean():
    """Why the working tree isn't exactly the commit, or None. Untracked files count: the checks read them."""
    for line in output('git', '-c', 'core.quotePath=false', 'status', '--porcelain', '--untracked-files=all', '--ignored=traditional').split('\n'):
        if line and not (line.startswith('!! ') and HARMLESS.search(line[3:])):
            return 'the tree is not clean: ' + line.strip()
    for line in output('git', 'ls-files', '-v').split('\n'):
        if line and (line[0].islower() or line[0] == 'S'):
            return 'git was told to ignore changes of ' + line[2:]
    return None

def checks_version():
    """Hash of the list of checks, of every script in scripts/, tests/ and the atlas tests, and of the node version."""
    digest = hashlib.sha256(json.dumps([CHECKS, output('node', '--version')]).encode())
    for folder in ('scripts', 'tests', 'atlas/galaxy/tests'):
        for file in sorted(pathlib.Path(ROOT, folder).rglob('*')):
            if file.suffix in ('.cjs', '.mjs', '.js', '.py', '.json') and file.is_file():
                digest.update(('\0' + str(file.relative_to(ROOT)) + '\0').encode() + file.read_bytes())
    return digest.hexdigest()

def refusal(revision):
    """Why the checks must run now, or None when the record shows that they passed on exactly this state."""
    try:
        record = json.loads(record_file().read_text())
        started, commit, folder, version = record['started'], record['commit'], record['folder'], record['checks']
        age = time.time() - started
    except FileNotFoundError:
        return 'there is no record of an earlier run'
    except Exception as error:
        return 'the record of the earlier run is unreadable (' + str(error) + ')'
    if commit != revision:
        return 'the record is about commit ' + str(commit)
    if folder != str(ROOT):
        return 'the record is about ' + str(folder)
    if not 0 <= age <= RECORD_AGE:
        return 'the record is %d minutes old' % (age // 60)
    if version != checks_version():
        return 'the check scripts, their list or node have changed since the record'
    return unclean()

def full_checks(revision):
    """Run every check; stops at the first failure. Leaves the record only when nothing moved during the run."""
    file, started = record_file(), time.time()
    file.unlink(missing_ok=True)
    version, dirty = checks_version(), unclean()
    for args in CHECKS:
        run('node', *args)
    dirty = dirty or unclean()
    if dirty or output('git', 'rev-parse', 'HEAD') != revision or checks_version() != version:
        print('All checks passed; no record kept: ' + (dirty or 'the commit or the check scripts changed during the run'), flush=True)
        return
    new = file.with_name(file.name + '.%d' % os.getpid())
    new.write_text(json.dumps({'commit': revision, 'folder': str(ROOT), 'started': started, 'checks': version}) + '\n')
    os.replace(new, file)
    print('All checks passed on ' + revision, flush=True)

def main():
    if sys.argv[1:2] == ['--package']:
        if len(sys.argv) != 3 or not pathlib.Path(sys.argv[2]).is_dir() or any(pathlib.Path(sys.argv[2]).iterdir()):
            raise SystemExit('usage: deploy-pi.py --package EMPTY_DIR')
        return build_package(sys.argv[2], output('git', 'rev-parse', 'HEAD'))
    if sys.argv[1:] == ['--check']:
        return full_checks(output('git', 'rev-parse', 'HEAD'))
    everything = '--indexnow-all' in sys.argv[1:]
    host = deploy_host()  # first, so that a missing one stops everything before the checks
    if output('git', 'status', '--porcelain', '--untracked-files=no'):
        raise SystemExit('Commit tracked changes before publishing.')
    run('git', 'fetch', 'origin', 'main')
    revision = output('git', 'rev-parse', 'HEAD')
    if revision != output('git', 'rev-parse', 'origin/main'):
        raise SystemExit('Publish only the current pushed origin/main revision.')
    reason = 'asked for (--full-checks)' if '--full-checks' in sys.argv[1:] else refusal(revision)
    if reason:
        print('Full checks: ' + reason, flush=True)
        full_checks(revision)
    else:
        print('All checks passed on ' + revision + ' less than two hours ago (' + str(record_file()) + '); not repeated.', flush=True)
    # Home page data (specs/home.md): a warning, never a stop. A registration that did not re-run build-home.cjs still
    # publishes; the home page then shows the fallback picture for the new page and slightly older map numbers.
    if subprocess.run(['node', 'scripts/build-home.cjs', '--check'], cwd=ROOT).returncode != 0:
        print('WARNING: home-map.svg / home-data.js are stale (node scripts/build-home.cjs); publishing anyway.')
    previous = live_revision()
    tasks = pathlib.Path('/tmp/agent-tasks')
    tasks.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(prefix='visual-publish-', dir=tasks) as directory:
        build_package(directory, revision)
        # No internal files, no links to them, offline manifest complete (tests/publish-package.py).
        run(sys.executable, 'tests/publish-package.py', directory)
        # Preserve independently managed assets: no --delete. Old copies of internal files (from before they were
        # excluded) are removed by the same rules as the package instead (scripts/publish_filter.py).
        for command in copy_passes(directory, host + ':' + PI_DIR):
            run(*command)
        with open(ROOT / 'scripts' / 'publish_filter.py', 'rb') as rules:
            run('ssh', host, 'python3', '-', PI_DIR, '--apply', stdin=rules, stdout=subprocess.DEVNULL)
        print('Published knowledge.integ.life at ' + revision)
        indexnow(directory, previous, everything)

if __name__ == '__main__':
    main()
