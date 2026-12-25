#!/usr/bin/env python3
"""The publication package never contains internal files (BRIEF.md, REGISTRY.json, *.cjs, tests/, ...), nothing in it
links to one, and the offline manifest lists only files that are in it. Rules: scripts/publish_filter.py.
Every registered page (site-registry.json) went through every publication step: canonical, GA tag, sitemap, offline.
The deploy copies in three passes (deploy-pi.py copy_passes): what announces new addresses arrives after everything
else, and the worker with the list of "save everything" last.

    python3 tests/publish-package.py              # builds the package of HEAD (deploy-pi.py --package) in a temp dir
    python3 tests/publish-package.py DIR          # checks an already built package
"""
import hashlib
import importlib.util
import json
import os
import pathlib
import re
import subprocess
import sys
import tempfile
import urllib.parse

ROOT = pathlib.Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))
import publish_filter  # noqa: E402

failures = []


def check(condition, message):
    if not condition:
        failures.append(message)


def rules():
    internal = ['computing/software/how-redis-answers-in-microseconds/BRIEF.md', 'psychology/decision/why-we-choose-badly/BRIEF.md',
                'en/computing/software/how-redis-answers-in-microseconds/BRIEF.md', 'arts/colour/what-colour-is/REGISTRY.json',
                'arts/colour/what-colour-is/bindings.cjs', 'leetcode/60/tests/test_solution.py', 'leetcode/1092/provenance/official.json',
                'AGENTS.md', 'HANDOFF.md', 'WORKFLOW.md', 'CONCEPT-MAP.md', 'AUTHORSHIP.md', 'README.md', 'x/SELF-CHECK.md',
                'x/content.zh.md', 'x/app.js.bak', 'x/draft.tmp', 'x/index.html.orig', 'scripts/deploy-pi.py', 'templates/layout.html',
                'authorship/registry.json', 'deploy/cf_tunnel_visual.py', 'docs/a.png', 'specs/a.png', 'worklog/a.txt',
                '.agent/x/index.html', 'x/.agent/y.js', 'package.json', '.DS_Store', '.github/workflows/pages.yml']
    public = ['index.html', 'computing/software/how-redis-answers-in-microseconds/index.html', 'x/app.js', 'x/core.js', 'x/models.js',
              'atlas/galaxy/app.mjs', 'sw.mjs', 'offline-sync.mjs', 'leetcode/60/solution.py', 'x/page.json', 'page-provenance.json',
              'site-registry.json', 'llms.txt', 'b20b079fde8ad392206a47239243b170.txt', 'vendor/integ-ui-0.8.2/scripts/check-catalog.mjs',
              'en/x/index.html', 'pagefind/pagefind.js', 'offline/index.html', 'x/package.json']
    for rel in internal:
        check(publish_filter.is_internal(rel), 'rule: %s should be internal' % rel)
    for rel in public:
        check(not publish_filter.is_internal(rel), 'rule: %s should be published' % rel)


def copy_order():
    spec = importlib.util.spec_from_file_location('deploy_pi', ROOT / 'scripts' / 'deploy-pi.py')
    deploy = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(deploy)
    last = ['index.html', 'x/new/index.html', 'en/x/new/index.html', 'sitemap.xml', 'offline-pages.json',
            'pages.config.js', 'home-data.js', 'site-nav-data.js', 'llms.txt', 'pagefind/pagefind-entry.json',
            'analytics-release.json']
    end = ['sw.mjs', 'offline-pack.json', 'offline-pack.zh.json', 'offline-pack.en.json']
    first = ['x/new/app.js', 'x/new/style.css', 'x/new/page.json', 'x/new/sw.mjs', 'x/new/sitemap.xml',
             'pagefind/fragment/a.pf_fragment', 'offline-sync.mjs']
    tasks = pathlib.Path('/tmp/agent-tasks')
    tasks.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(prefix='publish-order-test-', dir=tasks) as temporary:
        source, target = pathlib.Path(temporary, 'package'), pathlib.Path(temporary, 'live')
        for name in first + last + end:
            (source / name).parent.mkdir(parents=True, exist_ok=True)
            (source / name).write_text(name)
        target.mkdir()
        (target / 'kept.txt').write_text('not in the package')
        arrived = lambda: {p.relative_to(target).as_posix() for p in target.rglob('*') if p.is_file()}
        passes = deploy.copy_passes(str(source), str(target))
        check(len(passes) == 3, 'copy order: expected three passes')
        check(not any('--delete' in arg for command in passes for arg in command), 'copy order: a pass deletes')
        subprocess.run(passes[0], check=True)
        check(arrived() == set(first) | {'kept.txt'}, 'copy order: first pass copied %s' % sorted(arrived()))
        subprocess.run(passes[1], check=True)
        check(arrived() == set(first + last) | {'kept.txt'}, 'copy order: after two passes %s' % sorted(arrived()))
        subprocess.run(passes[2], check=True)
        check(arrived() == set(first + last + end) | {'kept.txt'}, 'copy order: after all passes %s' % sorted(arrived()))


LINK = re.compile(r'''(?:href|src|action|data-src|download)\s*=\s*["']([^"'#?]+)|(?:fetch|import)\(\s*["']([^"'#?]+)''', re.I)


def package(directory):
    root = pathlib.Path(directory)
    left = publish_filter.find_internal(directory)
    check(not left, 'package contains internal paths: %s' % left[:10])
    check(not list(root.rglob('BRIEF.md')), 'package contains BRIEF.md')
    for required in ['index.html', 'atlas/index.html', 'search/concept-search.js', 'pagefind/pagefind.js', 'offline/index.html', 'offline-pages.json', 'sw.mjs',
                     'computing/software/how-redis-answers-in-microseconds/index.html', 'leetcode/60/solution.py']:
        check((root / required).is_file(), 'package lacks %s' % required)
    # Nothing links to an internal file.
    links = 0
    for path in root.rglob('*'):
        if path.suffix not in ('.html', '.js', '.mjs', '.json', '.css') or not path.is_file() or path.is_symlink():
            continue
        rel_dir = path.parent.relative_to(root).as_posix()
        for match in LINK.finditer(path.read_text(errors='replace')):
            target = urllib.parse.unquote(match.group(1) or match.group(2))
            if re.match(r'^[a-z]+:|^//', target, re.I):
                continue
            rel = os.path.normpath(target.lstrip('/') if target.startswith('/') else os.path.join(rel_dir, target)).replace(os.sep, '/')
            links += 1
            if not rel.startswith('..') and publish_filter.is_internal(rel):
                check(False, '%s links to internal %s' % (path.relative_to(root), target))
    check(links > 10000, 'link scan found only %d links' % links)
    # The offline manifest lists only files that are in the package.
    manifest = json.loads((root / 'offline-pages.json').read_text())
    listed = [name if name.startswith('/') else page['p'].rstrip('/') + '/' + name
              for page in manifest['pages'] for name, _ in page.get('f', [])]
    listed += [name for part in ('core', 'index') for name, _ in (manifest.get('search') or {}).get(part, [])]
    for name in listed:
        rel = urllib.parse.unquote(name.split('?')[0]).lstrip('/')
        check((root / rel).exists(), 'offline-pages.json lists missing %s' % name)
        check(not publish_filter.is_internal(rel), 'offline-pages.json lists internal %s' % name)
    # The 3D galaxy opens every subject offline (specs/atlas-galaxy.md): page, data files and Three.js.
    saved = {name.split('?')[0].lstrip('/') for name in listed}
    subjects = [s['id'] for s in json.loads((root / 'atlas/galaxy/data/overview.json').read_text())['subjects']]
    for name in ['atlas/galaxy.html', 'atlas/galaxy/app.mjs', 'atlas/galaxy/renderer.mjs', 'earth/astronomy/day-night-rotation/vendor/three/three.core.js',
                 *('atlas/galaxy/data/%s.json' % n for n in ['overview', 'map', 'search', *subjects]),
                 *('atlas/details/%s.%s.js' % (n, kind) for n in subjects for kind in ('nodes', 'edges'))]:
        check(name in saved, 'the offline copy of the galaxy lacks %s' % name)
    check(len(listed) > 1000, 'offline-pages.json lists only %d files' % len(listed))
    # "Save everything": each hash is that of the finished file, and nothing a page may load is left out.
    pack = {name: digest for name, _, digest in json.loads((root / 'offline-pack.json').read_text())['files']}
    for name, digest in pack.items():
        file = root / (urllib.parse.unquote(name).lstrip('/') + ('index.html' if name.endswith('/') else ''))
        check(file.is_file() and hashlib.sha256(file.read_bytes()).hexdigest()[:16] == digest, 'offline-pack.json: %s differs' % name)
    # The source pack of each language (specs/offline.md): true hashes, every page there as sources, the rest as in the full list.
    pages = json.loads((root / 'offline-src/site.json').read_text())['pages']
    for lang, other in (('zh', 'en'), ('en', 'zh')):
        small = {name: digest for name, _, digest, _ in json.loads((root / ('offline-pack.%s.json' % lang)).read_text())['files']}
        for name, digest in small.items():
            file = root / (urllib.parse.unquote(name).lstrip('/') + ('index.html' if name.endswith('/') else ''))
            check(file.is_file() and hashlib.sha256(file.read_bytes()).hexdigest()[:16] == digest, 'offline-pack.%s.json: %s differs' % (lang, name))
        check(sum(name.startswith('/offline-src/') for name in small) == len(pages) + 2, 'offline-pack.%s.json lacks sources' % lang)
        for name in ('/offline-src/renderer.js', '/offline-src/site.json', '/search/offline-search.mjs', '/search/text-search.mjs', '/offline/', '/site-nav.js'):
            check(name in small, 'offline-pack.%s.json lacks %s' % (lang, name))
        made = re.compile(r'(/|/copy\.(zh|en)\.js|/i18n(\.shell)?\.js|/refs\.json|/page\.css|/figures/[^/]+\.html)$')
        for name in set(pack) - set(small):
            shared = re.sub(r'^/en/', '/', name)
            known = made.search(name) and any(shared.startswith('/' + p) for p in pages) if name.count('/') > 2 else False
            check(known or re.match(r'/(pagefind|thumbs/%s)/|/thumbs/[^/]+\.json$' % other, name) or re.search(r'\.(py|sql|ts)$|/copy\.%s\.js$' % other, name)
                  or (name.endswith(('/', '.html')) and name.startswith('/en/') == (other == 'en')), 'offline-pack.%s.json lacks %s' % (lang, name))
    saved |= {'atlas/data.js', 'my-reading/', 'reader/main.mjs', 'reader/notes.mjs'}
    saved |= {p.relative_to(root).as_posix() for folder in ('thumbs', 'search', 'atlas') for p in (root / folder).rglob('*.*') if p.suffix in ('.js', '.mjs', '.jpg', '.css')}
    for name in saved:
        key = '/' + re.sub(r'(^|/)index\.html$', r'\1', name)
        check(key in pack or urllib.parse.quote(key) in pack or re.search(r'pagefind-(ui|modular-ui|component-ui)|google-analytics|integ-gtm|\.patch$', key), 'offline-pack.json lacks %s' % name)
    registered_pages(root)


def registered_pages(root):
    """Every live registered page got every publication step. The list comes from the registry, not from walking the
    package: a directory the injectors skip (health/evidence/ until 2026-12-22) would be skipped here as well."""
    pages = json.loads((root / 'site-registry.json').read_text())['pages'].values()
    routes = sorted({'/' + page['path'].strip('/') + '/' for page in pages if page.get('status') == 'live' and page.get('path')})
    check(len(routes) > 200, 'site-registry.json has only %d live pages' % len(routes))
    sitemap = set(re.findall(r'<loc>https://knowledge\.integ\.life([^<]*)</loc>', (root / 'sitemap.xml').read_text()))
    offline = {page['p'] for page in json.loads((root / 'offline-pages.json').read_text())['pages']}
    english = 0
    for route in routes:
        page = root / route.strip('/') / 'index.html'
        if not page.is_file():
            check(False, '%s is registered but not in the package' % route)
            continue
        # The offline list names the root tree only: /en/ shares its files (specs/offline.md).
        check(route in offline, '%s is not in offline-pages.json' % route)
        versions = [(route, page)]
        # A generated English page is a real file; a page with no English version is only a symlink under en/.
        translated = root / 'en' / route.strip('/') / 'index.html'
        if translated.is_file() and translated.resolve() == root.resolve() / 'en' / route.strip('/') / 'index.html':
            versions.append(('/en' + route, translated))
            english += 1
        for url, file in versions:
            html = file.read_text()
            check(url in sitemap, '%s is not in sitemap.xml' % url)
            check(re.search(r'<link\b[^>]*\brel=["\']canonical["\']', html), '%s has no canonical link' % url)
            check('data-page="%s"' % url in html and '/google-analytics.js?v=' in html, '%s has no GA tag' % url)
    check(english > 200, 'only %d registered pages have an English version' % english)


def main():
    rules()
    copy_order()
    if len(sys.argv) > 1:
        package(sys.argv[1])
    else:
        tasks = pathlib.Path('/tmp/agent-tasks')
        tasks.mkdir(exist_ok=True)
        with tempfile.TemporaryDirectory(prefix='publish-package-test-', dir=tasks) as directory:
            subprocess.run([sys.executable, str(ROOT / 'scripts' / 'deploy-pi.py'), '--package', directory], cwd=ROOT, check=True,
                           stdout=subprocess.DEVNULL)
            package(directory)
    for failure in failures[:40]:
        print('FAIL ' + failure)
    if failures:
        raise SystemExit('%d failures' % len(failures))
    print('publish-package: ok')


if __name__ == '__main__':
    main()
