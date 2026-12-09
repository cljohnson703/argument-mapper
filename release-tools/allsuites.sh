#!/usr/bin/env bash
# allsuites.sh app.html outdir jobs [testdir]
# Every suite run-all-tests.js lists, in parallel, against app.html. A suite
# file placed in testdir (a real file, not a link) replaces the repo's.
set -u
here=$(cd "$(dirname "$0")" && pwd); repo=$(cd "$here/.." && pwd)
app=$(readlink -f "$1"); out=$(readlink -f "$2"); jobs=$3; tdir=${4:+$(readlink -f "$4")}
mkdir -p "$out"
cd "$repo"
node -e "const s=require('fs').readFileSync('run-all-tests.js','utf8'); const m=s.match(/const SUITES = \[([\s\S]*?)\];/); console.log(m[1].match(/'[^']+'/g).map(x=>x.slice(1,-1)).join('\n'))" > "$out/list.txt"
if [ -n "$tdir" ]; then for j in "$repo"/*.json "$repo"/*.js; do [ -e "$tdir/$(basename "$j")" ] || ln -s "$j" "$tdir/$(basename "$j")"; done; fi
one() {
  t=$1
  if [ -n "$tdir" ] && [ -f "$tdir/$t" ] && [ ! -L "$tdir/$t" ]; then
    if (cd "$repo" && NODE_PATH="$repo/node_modules" timeout 1500 node "$tdir/$t" "$app" > "$out/$t.txt" 2>&1); then echo "PASS $t (scratch)"; else echo "FAIL $t (scratch)"; fi
  else
    if (cd "$repo" && timeout 1500 node "$t" "$app" > "$out/$t.txt" 2>&1); then echo "PASS $t"; else echo "FAIL $t"; fi
  fi
}
export -f one; export app out tdir repo
xargs -P "$jobs" -I{} bash -c 'one {}' < "$out/list.txt" | sort > "$out/status.txt"
echo "$(grep -c PASS "$out/status.txt") of $(wc -l < "$out/list.txt") passed"; grep FAIL "$out/status.txt" || echo "no failures"
