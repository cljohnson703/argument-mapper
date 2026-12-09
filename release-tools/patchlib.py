"""Shared by every patch: rep() asserts its exact count; SKIP_REP=i leaves edit i out (take-one-out).

A patch module defines apply(s) and ends with `run(apply)`; it is run as
    python3 patchNNNa.py in.html out.html
and prints how many edits it made.
"""
import os, sys
_skip = os.environ.get('SKIP_REP')
SKIP = int(_skip) if _skip not in (None, '') else None
_n = [0]

def rep(s, old, new, n=1):
    i = _n[0]
    _n[0] += 1
    count = s.count(old)
    if count != n:
        raise SystemExit('edit %d: expected %d match(es), found %d:\n%s' % (i, n, count, old[:300]))
    if SKIP == i:
        return s
    return s.replace(old, new)

def run(apply):
    src, out = sys.argv[1], sys.argv[2]
    s = open(src, encoding='utf-8').read()
    s = apply(s)
    open(out, 'w', encoding='utf-8').write(s)
    print('%d edits' % _n[0])
