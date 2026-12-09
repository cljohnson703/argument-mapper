'use strict';
// node release-tools/corpus-diff.js old.html new.html corpus.json [semantic]
// Reads every corpus sentence with both apps -- its key and the questions it
// asks -- under one Semantic mode setting (false = Never ask, true = Ask
// where a step turns on it, 'always'), and prints the sentences that read
// differently.
const fs = require('fs'), path = require('path');
const { JSDOM, VirtualConsole } = require(path.join(__dirname, '..', 'node_modules', 'jsdom'));
const [oldApp, newApp, corpusFile, modeArg] = process.argv.slice(2);
const mode = modeArg === undefined ? false : modeArg === 'always' ? 'always' : modeArg === 'true';
const J = JSON.stringify;
function load(file) {
    const vc = new VirtualConsole();
    const dom = new JSDOM(fs.readFileSync(file, 'utf8'), {
        runScripts: 'dangerously', pretendToBeVisual: true, url: 'https://localhost/corpus', virtualConsole: vc,
        beforeParse(w) {
            w.matchMedia = () => ({ matches: false, addListener() {}, addEventListener() {} });
            w.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
            const ctx = new Proxy({}, { get: (_, p) => p === 'measureText' ? (() => ({ width: 40 })) : (() => ctx) });
            w.HTMLCanvasElement.prototype.getContext = () => ctx;
            w.alert = () => {}; w.confirm = () => true; w.prompt = () => null;
        }
    });
    const W = dom.window;
    return src => JSON.parse(W.eval('JSON.stringify((function(){' + src + '})())'));
}
const read = (ev, t) => ev(`state.logic = { base: 'standard', rules: { semantic: ${J(mode)} } }; claimRulesCache = null;
    try { var r = parseClaimFull(${J(t)}), f = r.form;
        var amb = (r.notes || []).filter(function (n) { return n.kind === 'ambiguous'; }).map(function (n) {
            return 'ambiguous:' + claimUnmarked(n.message || '') + ' [' + (n.readings || []).map(function (l) { try { return claimReadingWords(l, ${J(t)}); } catch (e) { return String(l.label || l); } }).join(' / ') + ']'; });
        return (f ? claimUnmarked(claimKey(f)) : 'null') + ' || ' + amb.join(' ; ');
    } catch (e) { return 'ERROR ' + e.message; }`);
const corpus = JSON.parse(fs.readFileSync(corpusFile, 'utf8'));
const a = load(oldApp), b = load(newApp);
let diff = 0;
for (const t of corpus) {
    const x = read(a, t), y = read(b, t);
    if (x !== y) { diff++; console.log('# ' + t + '\n  old: ' + x + '\n  new: ' + y + '\n'); }
}
console.log(diff + ' of ' + corpus.length + ' read differently (Semantic mode: ' + J(mode) + ')');
