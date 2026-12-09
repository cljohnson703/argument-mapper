'use strict';
// node release-tools/build-corpus.js > release-tools/corpus.json
// The English sentences the repo's own test suites read: string literals
// that open with a capital, end with a full stop, a question mark or an
// exclamation mark, hold at least two words, and carry no code or app
// message marks (curly quotes, check marks, braces, "=>"). Sorted, each once.
const fs = require('fs'), path = require('path');
const repo = path.join(__dirname, '..');
const files = fs.readdirSync(repo).filter(f => /-tests?\.js$/.test(f));
const out = new Set();
const lit = /'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"/g;
for (const f of files) {
    const src = fs.readFileSync(path.join(repo, f), 'utf8');
    let m;
    while ((m = lit.exec(src))) {
        let t = (m[1] !== undefined ? m[1] : m[2]);
        if (/\\[^'"]/.test(t)) continue;
        t = t.replace(/\\(['"])/g, '$1').trim();
        if (t.length < 8 || t.length > 240) continue;
        if (!/^[A-Z(]/.test(t) || !/[.?!]$/.test(t) || !/\s/.test(t)) continue;
        if (/[{}<>`$“”✓✗‘]|=>|\b(?:function|return|var|const|let)\b|\bthis\.|\(\)|\s{2}/.test(t)) continue;
        if (/^(?:Valid by|Click|Did you mean|The claims differ|Worded|Spelled|These premises|Written|With )/.test(t)) continue;
        out.add(t);
    }
}
const list = [...out].sort();
process.stdout.write(JSON.stringify(list, null, 0).replace(/","/g, '",\n"') + '\n');
console.error(list.length + ' sentences from ' + files.length + ' suites');
