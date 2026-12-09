#!/usr/bin/env bash
# take-one-out.sh base.html jobs /abs/suite.js ...  (CHAIN="p1.py ..." and PATCHDIR in the environment)
# Builds the chain once for each edit with that edit left out, and runs the
# suites on it in order: every edit should be caught by one of them.
set -u
base=$(readlink -f "$1"); jobs=$2; shift 2
here=$(cd "$(dirname "$0")" && pwd); repo=$(cd "$here/.." && pwd)
PATCHDIR=$(readlink -f "${PATCHDIR:-.}")
dir=$(mktemp -d); jobsfile=$dir/jobs.txt; : > "$jobsfile"
for p in $CHAIN; do
  n=$(python3 "$PATCHDIR/$p" "$base" "$dir/probe.html" 2>/dev/null | sed -E 's/^([0-9]+) edits.*/\1/' || true)
  [ -z "$n" ] && n=$(grep -c "rep(s," "$PATCHDIR/$p")
  for ((i=0; i<n; i++)); do echo "$p $i" >> "$jobsfile"; done
done
echo "$(wc -l < "$jobsfile") edits in all"
one() {
  p=$1; i=$2; out=$dir/t-$p-$i.html
  if ! CHAIN="$CHAIN" PATCHDIR="$PATCHDIR" "$here/chain.sh" "$base" "$out" "$p" "$i" 2>/dev/null; then echo "$p edit $i: the chain does not apply without it"; return; fi
  for t in $SUITES; do
    if ! (cd "$repo" && NODE_PATH="$repo/node_modules" timeout 1500 node "$t" "$out" > "$dir/out-$p-$i-$(basename "$t").txt" 2>&1); then echo "$p edit $i: caught by $(basename "$t")"; rm -f "$out"; return; fi
  done
  echo "$p edit $i: NOT CAUGHT"; rm -f "$out"
}
SUITES="$*"
export -f one; export dir base here repo CHAIN SUITES PATCHDIR
xargs -P "$jobs" -L1 bash -c 'one "$@"' _ < "$jobsfile" 2>/dev/null
rm -rf "$dir"
