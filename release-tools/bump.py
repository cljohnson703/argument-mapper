"""Set the release: python3 release-tools/bump.py NNN YYYY-MM-DD entry.md
Writes r27.NNN into the app's build line, package.json and package-lock.json,
and puts the entry at the top of STANDARD-LANGUAGE-r27.md's list."""
import re, sys, os
n, date, entry = sys.argv[1], sys.argv[2], sys.argv[3]
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
def edit(name, fn):
    p = os.path.join(root, name)
    s = open(p, encoding='utf-8').read()
    t = fn(s)
    if t == s: raise SystemExit('nothing changed in ' + name)
    open(p, 'w', encoding='utf-8').write(t)
edit('argument-mapper-r27.html', lambda s: re.sub(r"const APP_BUILD = '[^']*';", "const APP_BUILD = '%s r27.%s';" % (date, n), s, count=1))
edit('package.json', lambda s: re.sub(r'"version": "27\.0\.\d+"', '"version": "27.0.%s"' % n, s, count=1))
edit('package-lock.json', lambda s: re.sub(r'"version": "27\.0\.\d+"', '"version": "27.0.%s"' % n, s, count=2))
text = open(entry, encoding='utf-8').read().strip() + '\n\n'
head = '## September 2026 audit\n\n'
edit('STANDARD-LANGUAGE-r27.md', lambda s: s.replace(head, head + text, 1) if head in s else s)
print('bumped to r27.%s (%s)' % (n, date))
