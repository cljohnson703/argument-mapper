'use strict';
// Load the app in JSDOM and run a probe inside it:
//   node release-tools/harness.js app.html probe.js [args...]
// The probe exports (W, ev, J, args) => {...}: W the window, ev(src) runs src
// in the page as a function body and returns its JSON result, J JSON.stringify.
const fs = require('fs');
const path = require('path');
const { JSDOM, VirtualConsole } = require(path.join(__dirname, '..', 'node_modules', 'jsdom'));
const errors = [], vc = new VirtualConsole(); vc.on('jsdomError', e => errors.push(e.message));
const dom = new JSDOM(fs.readFileSync(process.argv[2], 'utf8'), {
    runScripts: 'dangerously', pretendToBeVisual: true, url: 'https://localhost/probe', virtualConsole: vc,
    beforeParse(w) {
        w.matchMedia = () => ({ matches: false, addListener() {}, addEventListener() {} });
        w.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
        const ctx = new Proxy({}, { get: (_, p) => p === 'measureText' ? (() => ({ width: 40 })) : (() => ctx) });
        w.HTMLCanvasElement.prototype.getContext = () => ctx;
        w.alert = () => {}; w.confirm = () => true; w.prompt = () => null;
    }
});
const W = dom.window, J = JSON.stringify;
const ev = src => JSON.parse(W.eval('JSON.stringify((function(){' + src + '})())'));
const probe = require(path.resolve(process.argv[3]));
Promise.resolve(probe(W, ev, J, process.argv.slice(4))).then(() => { if (errors.length) console.error('JSDOM errors:', errors.slice(0, 5)); process.exit(0); });
