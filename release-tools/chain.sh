#!/usr/bin/env bash
# chain.sh base.html out.html target.py skip  (CHAIN="p1.py p2.py ..." and PATCHDIR in the environment)
# Applies the chain of patches in order, leaving out edit `skip` of target.py.
set -eu
base=$1; out=$2; target=$3; skip=$4
PATCHDIR=${PATCHDIR:-.}
tmp=$(mktemp)
cp "$base" "$tmp"
for p in $CHAIN; do
  if [ "$p" = "$target" ]; then SKIP_REP=$skip python3 "$PATCHDIR/$p" "$tmp" "$tmp.next" > /dev/null
  else python3 "$PATCHDIR/$p" "$tmp" "$tmp.next" > /dev/null; fi
  mv "$tmp.next" "$tmp"
done
mv "$tmp" "$out"
