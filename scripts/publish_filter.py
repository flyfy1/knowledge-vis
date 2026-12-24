#!/usr/bin/env python3
"""Which files of the repo are internal (never published to knowledge.integ.life).

One rule set for the publication package (deploy-pi.py prunes the package with it) and for the Pi's live directory,
where `rsync -a` (no --delete) left older copies behind. Internal = working notes and dev tooling that no page needs
at runtime: BRIEF.md / SELF-CHECK.md / README.md and every other *.md (writer and reviewer notes, source checklists;
no page links to them, page HTML is generated from content.*.md at build time), REGISTRY.json (registrar input,
read only by scripts/), *.cjs (Node build and test scripts; browsers load *.js / *.mjs), backups and temp files,
tests/ evidence/ provenance/ worklog/ specs/ at any depth, and the repo's own scripts/ templates/ deploy/ authorship/
docs/ at the top. Kept on purpose: leetcode/*/solution.py (pages offer it for download), page.json, llms.txt,
the IndexNow key file, vendor/.

Stdlib only, so the Pi (no Node) can run it from stdin:
    python3 scripts/publish_filter.py DIR            # dry run: list internal paths under DIR
    python3 scripts/publish_filter.py DIR --apply    # delete them (and directories they leave empty)
    ssh songyy-pi python3 - /home/songyy/projects/visual-site --apply < scripts/publish_filter.py
"""
import fnmatch
import os
import shutil
import sys

ANY_DIRS = {'.git', '.agent', '.runs', '.claude', 'node_modules', 'tests', 'evidence', 'provenance', 'worklog', 'specs'}
TOP_DIRS = {'.github', 'scripts', 'templates', 'deploy', 'authorship', 'docs', 'platform-shots', 'platform-review-shots'}
TOP_FILES = {'package.json', 'package-lock.json'}
FILE_GLOBS = ['*.md', '*.cjs', 'REGISTRY.json', '*.bak', '*.tmp', '*.orig', '*.backup*', '*.swp', '.DS_Store', '._*',
              '.env*', '.git*']


def _is_any_dir(parts, idx):
    part = parts[idx]
    if part not in ANY_DIRS:
        return False
    # health/evidence/ and history/evidence/ (and their en/ twins) are real public subtopics, not internal evidence/ notes.
    if part == 'evidence' and (
        (idx == 1 and parts[0] in ('health', 'history')) or
        (idx == 2 and parts[0] == 'en' and parts[1] in ('health', 'history')) or
        (idx == 3 and parts[0] == 'offline-src' and parts[2] in ('health', 'history'))  # their sources, offline-src/<lang>/…
    ):
        return False
    return True


def is_internal_dir(rel):
    """rel: a directory path relative to the site root, '/'-separated."""
    parts = rel.strip('/').split('/')
    return _is_any_dir(parts, len(parts) - 1) or (len(parts) == 1 and parts[0] in TOP_DIRS)


def is_internal(rel):
    """rel: a file path relative to the site root, '/'-separated."""
    parts = rel.strip('/').split('/')
    if any(_is_any_dir(parts, i) for i in range(len(parts) - 1)) or (len(parts) > 1 and parts[0] in TOP_DIRS):
        return True
    if len(parts) == 1 and parts[0] in TOP_FILES:
        return True
    return any(fnmatch.fnmatchcase(parts[-1], glob) for glob in FILE_GLOBS)


def find_internal(root):
    """Internal paths under root (relative, sorted): whole internal directories, plus internal files elsewhere."""
    found = []
    for directory, dirs, files in os.walk(root):
        rel_dir = os.path.relpath(directory, root).replace(os.sep, '/')
        rel_dir = '' if rel_dir == '.' else rel_dir + '/'
        for name in list(dirs):
            if is_internal_dir(rel_dir + name):
                found.append(rel_dir + name + '/')
                dirs.remove(name)  # the whole directory goes; do not descend
        found.extend(rel_dir + name for name in files if is_internal(rel_dir + name))
    return sorted(found)


def prune(root, apply=False):
    """List (and with apply=True delete) the internal paths under root; then drop directories left empty by it."""
    found = find_internal(root)
    if apply:
        touched = set()
        for rel in found:
            path = os.path.join(root, rel.rstrip('/'))
            if os.path.isdir(path) and not os.path.islink(path):
                shutil.rmtree(path)
            else:
                os.unlink(path)
            touched.add(os.path.dirname(path))
        for directory in sorted(touched, key=len, reverse=True):
            while os.path.realpath(directory) != os.path.realpath(root) and os.path.isdir(directory) and not os.listdir(directory):
                os.rmdir(directory)
                directory = os.path.dirname(directory)
    return found


def main(argv):
    args = [arg for arg in argv if not arg.startswith('--')]
    if len(args) != 1:
        raise SystemExit('usage: publish_filter.py DIR [--apply]')
    found = prune(args[0], apply='--apply' in argv)
    for rel in found:
        print(rel)
    print('%s %d internal paths under %s' % ('removed' if '--apply' in argv else 'would remove', len(found), args[0]),
          file=sys.stderr)


if __name__ == '__main__':
    main(sys.argv[1:])
