'use strict';
/**
 * Metaphysical necessity (r27.101). The user, 2026-10-13: modal logic as
 * groups a map switches on, one kind of necessity at a time ("Shouldn't we do
 * one of temporal, doxastic, epistemic, logical, metaphysical, physical ...?"),
 * metaphysical first; the system chosen from the cube of K and the axioms D,
 * T, 4, B and 5, by switching the axioms on; S5 when the group is first on.
 *
 *   node modal-r27-test.js [argument-mapper-r27.html]
 *
 * 1. Reading: "it is metaphysically necessary that P", "... possible ...",
 *    "... impossible ...", "in every metaphysically possible world, P", □ and
 *    ◇; a denial is the dual ("not possibly P" is "necessarily not P").
 * 2. Each axiom's steps, in each of the cube's fifteen systems, certified
 *    exactly where every frame of the system (up to three worlds) has them --
 *    judged here by a Kripke model checker of the test's own.
 * 3. Modal duality, as written and in English; one claim said twice is no
 *    step; the claims inside matched as strictly as any.
 * 4. With the group off nothing modal follows, and the check says what would
 *    take the step: the group switched on, or an axiom.
 * 5. "Necessarily", "it is necessary that", "possibly", "it is impossible
 *    that", "in every possible world": asked, with the group on or off, which
 *    kind is meant (metaphysical, logical, physical, or what is known; r27.168)
 *    -- the answer written into the box. "Can" stays as it is.
 * 6. The Logic panel: the group off by default; on, S5, with D, 4 and B
 *    implied (ticked and grayed); each choice of axioms named from the cube,
 *    and every implication the closure draws true of the frames.
 */
const fs = require('fs');
const { JSDOM, VirtualConsole } = require('jsdom');
const errors = [], vc = new VirtualConsole(); vc.on('jsdomError', e => errors.push(String(e && (e.detail || e.message || e)).split('\n')[0]));
const dom = new JSDOM(fs.readFileSync(process.argv[2] || __dirname + '/argument-mapper-r27.html', 'utf8'), {
    runScripts: 'dangerously', pretendToBeVisual: true, url: 'https://localhost/modal-test', virtualConsole: vc,
    beforeParse(w) {
        const { webcrypto } = require('crypto');
        if (!w.crypto || !w.crypto.randomUUID) Object.defineProperty(w, 'crypto', { value: webcrypto, configurable: true });
        w.matchMedia = () => ({ matches: false, media: '', addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}, dispatchEvent() { return false; } });
        w.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
        const ctx = new Proxy({}, { get: (_, p) => p === 'measureText' ? (() => ({ width: 40 })) : (() => ctx) });
        w.HTMLCanvasElement.prototype.getContext = () => ctx;
        w.indexedDB = { open() { const r = {}; setTimeout(() => r.onerror && r.onerror({ target: { error: new Error('x') } }), 0); return r; },
            deleteDatabase() { const r = {}; setTimeout(() => r.onsuccess && r.onsuccess({}), 0); return r; } };
        w.requestAnimationFrame = cb => w.setTimeout(() => cb(Date.now()), 0);
        w.cancelAnimationFrame = w.clearTimeout;
        w.scrollTo = () => {}; w.alert = () => {}; w.confirm = () => true; w.prompt = () => null; w.open = () => null;
    }
});
const W = dom.window, J = JSON.stringify;
const ev = src => JSON.parse(W.eval('JSON.stringify((function(){' + src + '})())'));
// These checks were written for Semantic mode asking where a step turns on it,
// the default until r27.207, when "Never ask" became the default: a map that
// says nothing of it is read so here, as they had it; one that says is read as
// it says. A check of the default itself sets window.__realSemanticDefault.
W.eval(`(function () { var setting = claimSemanticSetting; claimSemanticSetting = function () { var s = claimRuleSettings(); return window.__realSemanticDefault || (s && Object.prototype.hasOwnProperty.call(s, 'semantic')) ? setting() : 'turns'; }; })();`);
let passed = 0, failed = 0;
function ok(cond, label, detail) {
    if (cond) { passed++; console.log('  ✓ ' + label); }
    else { failed++; console.log('  ✗ FAIL: ' + label + (detail ? ' — ' + detail : '')); }
}
// The map's modal settings: off, or on with these axioms chosen.
// Sections 1-7 check the modal questions as asked with "Ask which modality is
// meant" on (r27.168-r27.172); section 8, off, the default (r27.175).
let askModality = true;
const setModal = axioms => ev(`state.logic = { base: 'standard', rules: ${J(Object.assign(axioms ? Object.assign({ 'modal-meta': true },
    ...['D', 'T', '4', 'B', '5'].map(a => ({ ['modal-meta-' + a]: axioms.includes(a) }))) : {}, askModality ? {} : { semantic: false }))} }; deductiveCache.clear(); return 1;`);
const key = t => ev(`return claimKey(parseClaim(${J(t)}));`);
// What a box asks where a step turns on it (r27.199; the user, of which rule
// every question follows: "(a)", ask where a step turns on it): the step's
// diagnosis as where it waits for the answer, beside a box it does not touch.
const question = t => ev(`claimStepTurnsNow = true;
    try { var w = diagnoseDeductiveStep(${J([t])}, 'Al is happy.', false, null, false); return w ? w.text : ''; } finally { claimStepTurnsNow = false; }`);
const step = (premises, conclusion, kind) => ev(`
    state.trees = [{ id: 'M', type: 'contention', texts: [${J(conclusion)}], collapsed: [], x: 0, y: 0, children: [
        { id: 'A', type: ${J(kind || 'support')}, texts: ${J(premises)}, collapsed: [], children: [] } ] }];
    deductiveCache.clear(); ensureCollabFields(state);
    var s = collectDeductiveSteps(state.trees)[0];
    return { tag: deductiveStepTagText(s), rule: s.rule ? s.rule.name : null, why: s.why && s.why.text || '', asks: !!s.ambiguous };`);

// A Kripke model checker of the test's own: is the step valid (truth at a
// world) in every frame, up to three worlds, with the axioms' conditions?
const COND = {
    D: (R, n) => R.every(row => row.some(Boolean)),
    T: (R, n) => R.every((row, w) => row[w]),
    4: (R, n) => R.every((row, w) => row.every((r, v) => !r || R[v].every((s, u) => !s || R[w][u]))),
    B: (R, n) => R.every((row, w) => row.every((r, v) => !r || R[v][w])),
    5: (R, n) => R.every((row, w) => row.every((r, v) => !r || row.every((s, u) => !s || R[v][u]))),
};
const FRAMES = {};
function frames(n, axioms) {
    const k = n + [...axioms].sort().join('');
    if (FRAMES[k]) return FRAMES[k];
    const out = [];
    for (let bits = 0; bits < (1 << (n * n)); bits++) {
        const R = Array.from({ length: n }, (_, w) => Array.from({ length: n }, (_, v) => !!(bits & (1 << (w * n + v)))));
        if (axioms.every(a => COND[a](R, n))) out.push(R);
    }
    return (FRAMES[k] = out);
}
function holds(f, w, R, V) {
    switch (f[0]) {
        case 'P': return V[w];
        case '¬': return !holds(f[1], w, R, V);
        case '→': return !holds(f[1], w, R, V) || holds(f[2], w, R, V);
        case '□': return R[w].every((r, v) => !r || holds(f[1], v, R, V));
        case '◇': return R[w].some((r, v) => r && holds(f[1], v, R, V));
    }
}
function valid(premises, conclusion, axioms) {
    for (let n = 1; n <= 3; n++) for (const R of frames(n, axioms))
        for (let bits = 0; bits < (1 << n); bits++) {
            const V = Array.from({ length: n }, (_, w) => !!(bits & (1 << w)));
            for (let w = 0; w < n; w++) if (premises.every(p => holds(p, w, R, V)) && !holds(conclusion, w, R, V)) return false;
        }
    return true;
}
const show = f => f[0] === 'P' ? 'P' : f[0] === '→' ? '(' + show(f[1]) + ' → ' + show(f[2]) + ')' : f[0] + show(f[1]);
const p = ['P'], nec = a => ['□', a], poss = a => ['◇', a], not = a => ['¬', a];
// The cube's fifteen systems, as chosen axioms, and their names.
const SYSTEMS = { K: [], D: ['D'], T: ['T'], K4: ['4'], D4: ['D', '4'], S4: ['T', '4'], K5: ['5'], D5: ['D', '5'], K45: ['4', '5'], D45: ['D', '4', '5'],
    KB: ['B'], DB: ['D', 'B'], B: ['T', 'B'], KB5: ['B', '5'], S5: ['T', '5'] };

console.log('\n-- 1. reading --');
{
    ok(key('It is metaphysically necessary that God exists.') === '□meta(P:god|~exist)' && key('It is metaphysically possible that zombies exist.') === '◇meta(P:zombies|~exist)',
        '"it is metaphysically necessary that P", "... possible that P"');
    ok(key('It is not metaphysically possible that zombies exist.') === key('It is metaphysically necessary that zombies do not exist.') &&
        key('It is metaphysically impossible that zombies exist.') === '□meta(N(P:zombies|~exist))' &&
        key('It is not metaphysically necessary that God exists.') === '◇meta(N(P:god|~exist))',
        'a denial is the dual: "not possibly P" is "necessarily not P"; "impossible"; "not necessarily P" is "possibly not P"');
    ok(key('In every metaphysically possible world, God exists.') === '□meta(P:god|~exist)' &&
        key('There is a metaphysically possible world in which zombies exist.') === '◇meta(P:zombies|~exist)', 'possible worlds, so named');
    ok(key('□P') === '□meta(A:p)' && key('◇(P → Q)') === '◇meta(I(A:p>A:q))' && key('□P → P') === 'I(□meta(A:p)>A:p)' && key('$\\Box P$') === '□meta(A:p)',
        '□ and ◇, and LaTeX\'s \\Box');
    ok(key('It is metaphysically necessary that God exists and evil exists.') === '□meta(C[P:god|~exist;P:evil|~exist])' &&
        key('It is metaphysically necessary that God exists, and evil exists.') === 'C[□meta(P:god|~exist);P:evil|~exist]',
        'what follows "that" runs to the end -- unless a comma before "and" ends it');
    ok(/^A:necessarily/.test(key('Necessarily, God exists.')), 'with the group off, "necessarily" is read as before: one claim');
}

console.log('\n-- 2. each axiom, in each of the fifteen systems --');
{
    const A = p, B2 = ['P'];
    const steps = [
        ['T', [nec(A)], A], ['T', [A], poss(A)], ['D', [nec(A)], poss(A)],
        ['4', [nec(A)], nec(nec(A))], ['4', [poss(poss(A))], poss(A)],
        ['B', [A], nec(poss(A))], ['B', [poss(nec(A))], A],
        ['5', [poss(A)], nec(poss(A))], ['5', [poss(nec(A))], nec(A)],
        ['K', [nec(['→', A, nec(A)]), nec(A)], nec(nec(A))],
        ['none', [A], nec(A)], ['none', [poss(A)], A], ['none', [poss(A)], nec(A)], ['none', [nec(poss(A))], poss(nec(A))],
    ];
    let right = 0, wrong = [];
    // The system's own steps: with ab esse ad posse off, which gives "P, so
    // ◇P" whatever the system (r27.224; the user: "a").
    for (const [name, axioms] of Object.entries(SYSTEMS)) {
        setModal(axioms);
        ev("setDeductiveRule(['ab-esse-ad-posse'], false); deductiveCache.clear(); return 1;");
        for (const [, P, C] of steps) {
            const certified = !!step(P.map(show), show(C)).rule, holdsIn = valid(P, C, axioms);
            if (certified && !holdsIn) wrong.push('UNSOUND ' + name + ': ' + P.map(show).join(', ') + ' ⊢ ' + show(C));
            else if (!certified && holdsIn) wrong.push('missed ' + name + ': ' + P.map(show).join(', ') + ' ⊢ ' + show(C));
            else right++;
        }
    }
    ok(!wrong.length, 'certified exactly where the system\'s frames have it: ' + right + ' of ' + (15 * steps.length), wrong.slice(0, 6).join(' | '));
    setModal(SYSTEMS.K);
    const esseK = step(['P'], '◇P').rule;
    ok(esseK === 'ab esse ad posse', 'and with ab esse ad posse on, as it is unless switched off, "P, so ◇P" holds in K too, by that rule (r27.224; the user: "a")', esseK);
    setModal(['T', '5']);
    const names = [step(['□P'], 'P').rule, step(['P'], '◇P').rule, step(['□P'], '◇P').rule, step(['□P'], '□□P').rule, step(['P'], '□◇P').rule, step(['◇□P'], '□P').rule];
    ok(J(names) === J(['axiom T', 'axiom T', 'axiom D', 'axiom 4', 'axiom B', 'axiom 5']), 'each named by its axiom', J(names));
    ok(step(['It is metaphysically necessary that God exists.'], 'God exists.').rule === 'axiom T' &&
        step(['It is metaphysically possible that it is metaphysically necessary that God exists.'], 'It is metaphysically necessary that God exists.').rule === 'axiom 5' &&
        step(['It is metaphysically necessary that if God exists, then evil is a mystery.', 'It is metaphysically necessary that God exists.'],
            'It is metaphysically necessary that evil is a mystery.').rule === 'axiom K' &&
        step(['It is metaphysically necessary that if God exists, then evil is a mystery.', 'It is metaphysically possible that God exists.'],
            'It is metaphysically possible that evil is a mystery.').rule === 'axiom K',
        'in English: T, 5 ("possibly necessarily, so necessarily"), and K for necessity and for possibility');
}

console.log('\n-- 3. duality, and strict matching --');
{
    setModal(['T', '5']);
    ok(step(['It is not metaphysically possible that zombies exist.'], 'It is metaphysically necessary that zombies do not exist.').rule === 'modal duality' &&
        step(['It is not metaphysically necessary that God exists.'], 'It is metaphysically possible that God does not exist.').rule === 'modal duality' &&
        step(['¬◇P'], '□¬P').rule === 'modal duality' && step(['¬□¬P'], '◇P').rule === 'modal duality' && step(['¬◇¬P'], '□¬¬P').rule === 'modal duality',
        'modal duality, in English and as written');
    ok(/only repeats/.test(step(['It is metaphysically impossible that zombies exist.'], 'It is not metaphysically possible that zombies exist.').why) &&
        /only repeats/.test(step(['In every metaphysically possible world, God exists.'], 'It is metaphysically necessary that God exists.').why),
        'one claim said twice is no step: "impossible" and "not possible"; "in every possible world" and "necessary"');
    ok(!step(['It is metaphysically necessary that God exists.'], 'God is existent.').rule &&
        !step(['It is metaphysically necessary that if God exists, then evil is a mystery.', 'It is metaphysically necessary that God is real.'],
            'It is metaphysically necessary that evil is a mystery.').rule, 'the claims inside matched strictly: "exists" is not "is existent"');
    ok(step(['If it is metaphysically necessary that God exists, then evil is a mystery.', 'It is metaphysically necessary that God exists.'], 'Evil is a mystery.').rule === 'modus ponens',
        'a modal claim is a claim like any other to the other rules: modus ponens on it');
    ok(step(['If it is metaphysically necessary that God exists, then evil is a mystery.', 'In every metaphysically possible world, God exists.'], 'Evil is a mystery.').rule === 'modus ponens',
        'its operator\'s words are logic, as a quantifier\'s are: "in every metaphysically possible world" matches "it is metaphysically necessary that"');
    ok(/^Worded the same way each time, the premises would give “Plato was right” by modus ponens, but “the soul survives the death of a body” and “the soul survives the death of the body” differ/.test(
        step(['If it is metaphysically necessary that the soul survives the death of the body, then Plato was right.', 'It is metaphysically necessary that the soul survives the death of a body.'], 'Plato was right.').why),
        'and the check says which words inside differ');
    ok(step(['It is not the case that it is metaphysically possible that it does not rain.'], 'It is metaphysically necessary that it is not the case that it does not rain.').rule === 'modal duality',
        'duality as the schema has it, in English: "not possibly not P" to "necessarily not not P"');
    ok(step(['□P ∧ Q'], 'Q ∧ □P').rule === 'commutation' && step(['¬(□P ∧ Q)'], '¬□P ∨ ¬Q').rule === 'De Morgan’s laws' &&
        step(['It is metaphysically necessary that God exists, and evil exists.'], 'Evil exists, and it is metaphysically necessary that God exists.').rule === 'commutation',
        'to the rules of first-order logic a modal claim is one claim: commutation, De Morgan');
    ok(step(['□P → Q', '¬Q'], 'R').why === 'The premises give “◇¬P” by modus tollens, but not “R”.' && key('∀x □F(x)') !== key('∀x ◇F(x)'),
        'said in symbols: "◇¬P", the denial of "□P"; and inside a quantifier, kept apart');
    ok(ev(`var a = parseClaim('Mary is happy.'), b = Object.assign(parseClaim('Mary is happy.'), { src: 'mary is very happy' });
        return claimSame(claimModal('nec', a), claimModal('nec', a)) && !claimSame(claimModal('nec', a), claimModal('nec', b));`),
        'two modal claims are one only where the claims inside are worded alike');
    ok(ev(`var f = claimFolOf(parseClaim('It is metaphysically necessary that God exists.')), s = readSymbolicClaim('□P ∧ Q');
        return !!f && f.op === 'letter' && JSON.stringify(s.folTree).indexOf('"nec"') < 0 && JSON.stringify(s.parts[0].folTree).indexOf('"nec"') < 0;`),
        'to the first-order rules a modal claim is one letter: in English, and in a formula and its parts');
    ok(ev(`var f = claimModal('poss', parseClaim('God does not exist.'));
        return [claimSayForm(f, { texts: ['God does not exist.'], style: 0 }), claimShowForm(f)];`).every(t => /^it is metaphysically possible that god does not exist$/i.test(t)),
        'said in words, and shown in what the check says');
}

console.log('\n-- 4. the group off, or an axiom missing --');
{
    setModal(null);
    const off = step(['It is metaphysically necessary that God exists.'], 'God exists.');
    ok(!off.rule && off.why === 'With Metaphysical necessity switched on in the Logic panel, the premises would give “God exists” by axiom T.', 'off: nothing follows, and the check says what would take it', J(off));
    setModal(['T']);
    const t = step(['It is metaphysically possible that God exists.'], 'It is metaphysically necessary that it is metaphysically possible that God exists.');
    ok(!t.rule && t.why === 'The premises would give “It is metaphysically necessary that it is metaphysically possible that God exists” by axiom 5, which this map\'s system, T, does not have: switch on 5 in the Logic panel.',
        'in T, "possibly, so necessarily possibly" takes axiom 5, and the check says so', J(t));
    ok(!step(['P'], '□P').rule && !/would give/.test(step(['P'], '□P').why), 'no system gives "P, so necessarily P": nothing is said of one');
}

console.log('\n-- 5. necessity without its kind: asked --');
{
    setModal(['T', '5']);
    const n = step(['Necessarily, God exists.'], 'God exists.');
    // r27.168 (the user: "Any time someone writes, 'necessarily',
    // 'possibly', etc., they need to specify the modality, and the checker
    // should ask"; of offering the kinds the message names: "yes"): each of
    // the four kinds, written out.
    ok(!n.rule && n.asks && n.why === 'Did you mean “It is metaphysically necessary that God exists”, “It is logically necessary that God exists”, ' +
            '“It is physically necessary that God exists”, “It has been established that God exists”, or “We know that God exists”?',
        '"necessarily": which kind is meant, asked -- metaphysical, logical, physical, what has been established, or what we know (r27.183)', J(n));
    ok(step(['It is necessary that God exists.'], 'God exists.').asks && step(['It is impossible that zombies exist.'], 'Zombies do not exist.').why ===
            'Did you mean “It is metaphysically impossible that zombies exist”, “It is logically impossible that zombies exist”, “It is physically impossible that zombies exist”, ' +
            '“It has been established that zombies do not exist”, or “We know that zombies do not exist”?' &&
        step(['In every possible world, God exists.'], 'God exists.').asks &&
        step(['God exists.'], 'Possibly, God exists.').why === 'Did you mean “It is metaphysically possible that God exists”, “It is logically possible that God exists”, ' +
            '“It is physically possible that God exists”, “It has not been established that God does not exist”, or “For all we know, God exists”?',
        '"it is necessary that", "it is impossible that" ("it has been established that zombies do not exist"), "in every possible world", and "possibly" ("it has not been established that God does not exist", r27.174)');
    const chosen = ev(`state.trees = [{ id: 'M', type: 'contention', texts: ['God exists.'], collapsed: [], x: 0, y: 0, children: [
        { id: 'A', type: 'support', texts: ['Necessarily, God exists.'], collapsed: [], children: [] } ] }];
        deductiveCache.clear(); ensureCollabFields(state); render();
        var s = collectDeductiveSteps(state.trees)[0]; openReadingChooser(s, document.body);
        var row = Array.prototype.find.call(document.querySelectorAll('#reading-chooser .rc-row'), function (r) { return /metaphysically necessary/.test(r.textContent); });
        if (row) { var radio = row.querySelector('input'); radio.checked = true; radio.dispatchEvent(new Event('change')); document.querySelector('#reading-chooser .rc-apply').click(); }
        closeReadingChooser();
        deductiveCache.clear(); var t = collectDeductiveSteps(state.trees)[0];
        return { box: findNodeContext(state.trees, 'A').node.texts[0], rule: t.rule ? t.rule.name : null };`);
    ok(chosen.box === 'It is metaphysically necessary that God exists.' && chosen.rule === 'axiom T', 'the answer is written into the box, and the step follows', J(chosen));
    setModal(null);
    // r27.199: with the group off, no reading gives "God exists" -- no axiom
    // takes it -- so nothing is asked, and the box is said not to say which
    // kind (r27.168 had asked all the same); the question is the same.
    const off = step(['Necessarily, God exists.'], 'God exists.');
    ok(!off.asks && !off.rule && /“Necessarily, God exists\.”: "necessarily" does not say which kind of necessity is meant/.test(off.why) &&
        /^Did you mean “It is metaphysically necessary that God exists”/.test(question('Necessarily, God exists.')),
        'with the group off, where no reading gives the step, nothing is asked: the box is said not to say which kind; its question is the same (r27.199; r27.168 had asked all the same)', J(off));
    setModal(['T', '5']);
    // r27.168: "God necessarily exists", "Poe is necessarily black", "it is
    // necessarily true that ...": "necessarily", asked; "not necessarily",
    // of the four kinds, "it has not been established" one of them.
    const inner = [['God necessarily exists.', 'God exists.'], ['Poe is necessarily black.', 'Poe is black.'], ['It is necessarily true that Poe is black.', 'Poe is black.']].map(([p, c]) => step([p], c).why);
    ok(inner[0] === n.why && inner[1] === inner[2] && /^Did you mean “It is metaphysically necessary that Poe is black”, “It is logically necessary that Poe is black”/.test(inner[1]),
        '"God necessarily exists" asks as "necessarily, God exists" does (it had been read as a verb, "necessarily exists"); "Poe is necessarily black", "it is necessarily true that Poe is black" too', J(inner));
    const notNec = step(['God does not necessarily exist.'], 'God exists.', 'weak-objection');
    ok(!notNec.rule && notNec.why === 'Did you mean “It is not metaphysically necessary that God exists”, “It is not logically necessary that God exists”, ' +
            '“It is not physically necessary that God exists”, “It has not been established that God exists”, or “We do not know that God exists”?' &&
        step(['It has not been established that God exists.'], 'God exists.', 'weak-objection').tag === '✗ bare challenge',
        '"not necessarily": asked, of the four kinds (its second reading had been "it is not so of necessity", no sentence); "it has not been established", a bare challenge', J(notNec));
    const inside = step(['If God necessarily exists, then evil is unexplained.', 'It is metaphysically necessary that God exists.'], 'Evil is unexplained.');
    ok(/^Did you mean “If it is metaphysically necessary that God exists, then evil is unexplained”, “If it is logically necessary that God exists, then evil is unexplained”/.test(inside.why) &&
        step(['If it is metaphysically necessary that God exists, then evil is unexplained.', 'It is metaphysically necessary that God exists.'], 'Evil is unexplained.').rule === 'modus ponens',
        'inside a longer box, each reading put in place; written in, modus ponens', J(inside));
    // Logical and physical necessity: claims of their own kind, read (they had
    // been said of "it"); the axioms, the map's for metaphysical necessity,
    // do not take them; duality does.
    const kinds = [step(['It is logically necessary that God exists.'], 'God exists.'), step(['It is physically necessary that God exists.'], 'It is physically possible that God exists.'),
        step(['It is not logically possible that God exists.'], 'It is logically necessary that God does not exist.'),
        step(['It is logically necessary that God exists.'], 'It is metaphysically necessary that God exists.'),
        step(['It is metaphysically necessary that God exists.'], 'It is logically necessary that God exists.')].map(r => r.rule);
    // r27.202 (the user, of the kinds nesting: "yes, I want both"): what is
    // logically necessary is metaphysically necessary -- not the other way.
    ok(J(kinds) === J([null, null, 'modal duality', 'kinds of possibility', null]),
        'logical and physical necessity: no axiom takes them (T, D), duality does; logical necessity gives metaphysical necessity, by the kinds of possibility, and not the other way (r27.202)', J(kinds));
    ok(ev(`return claimKey(parseClaim('It is logically necessary that God exists.'));`) === '□logic(P:god|~exist)' &&
        ev(`return claimKey(parseClaim('It is physically impossible that God exists.'));`) === '□phys(N(P:god|~exist))' &&
        step(['It has been established that God exists.'], 'It has not been established that God exists.', 'objection').tag === '✗ bare denial',
        '"it is logically necessary that P" is a claim of logical necessity; "it has been established that P" denies "it has not been established that P"');
    ok(ev(`var f = claimModal('nec', parseClaim('God exists.'), 'logic'), g = claimModal('poss', parseClaim('God exists.'), 'phys');
        return [claimSayForm(f, { texts: ['God exists.'], style: 0 }), claimShowForm(f), claimShowForm(g)];`).join(' / ') ===
            'it is logically necessary that god exists / it is logically necessary that god exists / it is physically possible that god exists',
        'logical and physical necessity said in words of their own kind, and shown so in what the check says, not as "metaphysically"');
    // r27.172: "zombies are possible" asks which kind, in the words of the
    // user's maps ("zombies are metaphysically possible"), or what is known:
    // "it has not been established that zombies do not exist", alone and
    // inside a longer box (r27.174; alone, it had been "for all we know,
    // zombies exist"). It had been said of zombies.
    // r27.199: "zombies are possible" in both boxes is one question, answered
    // the same way in both, and modus ponens holds on every answer; each box
    // asks it where a step turns on it.
    const zp = step(['If zombies are possible, then physicalism is false.', 'Zombies are possible.'], 'Physicalism is false.');
    ok(zp.rule === 'modus ponens' && !zp.asks &&
        question('If zombies are possible, then physicalism is false.') === 'Did you mean “If zombies are metaphysically possible, then physicalism is false”, ' +
            '“If zombies are logically possible, then physicalism is false”, “If zombies are physically possible, then physicalism is false”, ' +
            '“If it has not been established that zombies do not exist, then physicalism is false”, or “If we do not know that zombies do not exist, then physicalism is false”?' &&
        question('Zombies are possible.') === 'Did you mean “Zombies are metaphysically possible”, “Zombies are logically possible”, “Zombies are physically possible”, ' +
            '“It has not been established that zombies do not exist”, or “For all we know, zombies exist”?',
        '"zombies are possible": which kind, asked in the words of "zombies are metaphysically possible"; or what has been established, or what we know (r27.172, r27.174, r27.183); in both boxes of a modus ponens, it follows however it is meant (r27.199)', J(zp));
    // r27.174: what is known, one claim alone and inside a longer box -- so
    // modus ponens follows on that reading, answered in both; and the denial
    // of "impossible"'s, as "possibly"'s is of "it is impossible that"'s. It
    // had been "for all we know, zombies exist" alone, another claim.
    const knownSame = ev(`var whole = parseClaim('Zombies are possible.', { site: 0, reading: 3 }), inPlace = parseClaim('If zombies are possible, then physicalism is false.', { site: 0, reading: 3 });
        var no = parseClaim('Zombies are impossible.', { site: 0, reading: 3 }), poss = parseClaim('Possibly, God exists.', { site: 0, reading: 3 }), imp = parseClaim('It is impossible that God exists.', { site: 0, reading: 3 });
        return { same: !!whole && !!inPlace && inPlace.kind === 'if' && claimSame(whole, inPlace.conds[0]), denies: !!no && claimDenies(whole, no), dual: !!poss && !!imp && claimDenies(poss, imp) };`);
    ok(knownSame.same && knownSame.denies && knownSame.dual,
        'what is known: "zombies are possible" one claim alone and inside an "if"; "impossible" denies it; "it is impossible that" denies "possibly" (r27.174)', J(knownSame));
    ok(step(['If it has not been established that zombies do not exist, then physicalism is false.', 'It has not been established that zombies do not exist.'], 'Physicalism is false.').rule === 'modus ponens' &&
        step(['It has been established that zombies do not exist.'], 'It has not been established that zombies do not exist.', 'objection').tag === '✗ bare denial',
        'those readings written in: modus ponens; and the one denies the other (r27.174)');
    const zi = [question('Zombies are impossible.'), question('Zombies are not possible.')];
    ok(zi[0] === 'Did you mean “Zombies are metaphysically impossible”, “Zombies are logically impossible”, “Zombies are physically impossible”, “It has been established that zombies do not exist”, ' +
            'or “We know that zombies do not exist”?' &&
        zi[1] === 'Did you mean “Zombies are not metaphysically possible”, “Zombies are not logically possible”, “Zombies are not physically possible”, “It has been established that zombies do not exist”, ' +
            'or “We know that zombies do not exist”?',
        '"impossible" and "not possible": what is known, "it has been established that zombies do not exist" (r27.172)', J(zi));
    ok(step(['If zombies are metaphysically possible, then physicalism is false.', 'Zombies are metaphysically possible.'], 'Physicalism is false.').rule === 'modus ponens' &&
        !/did you mean/i.test(step(['The argument is possible.'], 'Physicalism is true.').why) && !/did you mean/i.test(step(['Everything is impossible or unlikely.'], 'Physicalism is true.').why),
        'with its kind said, it follows as it did; not asked of "the argument" or "everything" (r27.172)');
    // A box's first word, written small inside a reading where the next word
    // is small and of its phrase (r27.172): "black ravens", "time travel" --
    // not "God".
    const small = [question('Black ravens are necessarily black.'), question('Time travel is possible.')];
    ok(/^Did you mean “It is metaphysically necessary that black ravens are black”/.test(small[0]) && /, “It has not been established that time travel does not exist”, or “For all we know, time travel exists”\?$/.test(small[1]) &&
        /^Did you mean “It is metaphysically necessary that God exists”/.test(question('God necessarily exists.')),
        'inside a reading, "black ravens", "time travel" -- written small, the box\'s capital its first word\'s alone -- but "God" (r27.172)', J(small));
    const ifg = question('If possibly God exists, then evil is unexplained.');
    ok(/, “If it has not been established that God does not exist, then evil is unexplained”, or “If we do not know that God does not exist, then evil is unexplained”\?$/.test(ifg),
        'inside an "if", what is known put in place (r27.174; it had been "if, for all we know, God exists", r27.172)', ifg);
    setModal(['T', '5']);
    // Of each kind (r27.203; the user, of the five readings: "ok"): what is
    // possible for Mary metaphysically -- by axiom T, the system's -- and
    // logically and physically, by ab esse ad posse. Each follows, so the
    // step stands.
    ok(step(['Mary sings.'], 'Mary can sing.').why === 'Did you mean “Mary is able to sing”, “Mary is allowed to sing”, “It is physically possible for Mary to sing”, “It is metaphysically possible for Mary to sing”, or “It is logically possible for Mary to sing”?' &&
        step(['Mary sings.'], 'It is possible for Mary to sing.').rule === 'ab esse ad posse' && step(['Mary sings.'], 'It is metaphysically possible for Mary to sing.').rule === 'axiom T' &&
        step(['Mary sings.'], 'It is physically possible for Mary to sing.').rule === 'ab esse ad posse',
        '"can" stays as it is: asked which -- able, allowed, possible of each kind (r27.203, r27.213) -- and "possible for", of every kind, follows: metaphysically by axiom T, physically and logically by ab esse ad posse; said without its kind, by the first, physically (r27.216)');
}

console.log('\n-- 6. the Logic panel --');
{
    const panel = () => ev(`renderLogicPanel(); var b = document.getElementById('eval-logic-body'), m = b.querySelector('[data-modal="meta"]');
        return { on: m.checked, hidden: document.getElementById('logic-modal-meta-body').hidden, system: b.querySelector('[data-modal-name="meta"]').textContent,
            axioms: Array.prototype.map.call(b.querySelectorAll('input[data-axiom]'), function (c) { return c.dataset.axiom + (c.checked ? '+' : '-') + (c.disabled ? '/' : ''); }).join(' ') };`);
    setModal(null);
    const off = panel();
    ok(!off.on && off.hidden, 'off by default, the axioms hidden', J(off));
    ev(`document.querySelector('[data-modal="meta"]').click(); return 1;`);
    const on = panel();
    ok(on.on && !on.hidden && on.system === 'S5' && on.axioms === 'D+/ T+ 4+/ B+/ 5+', 'switched on: S5, T and 5 chosen, D, 4 and B implied (ticked and grayed)', J(on));
    ev(`document.querySelector('input[data-axiom="5"]').click(); return 1;`);
    const t = panel();
    ev(`document.querySelector('input[data-axiom="4"]').click(); return 1;`);
    const s4 = panel();
    ok(t.system === 'T' && t.axioms === 'D+/ T+ 4- B- 5-' && s4.system === 'S4', '5 off: T; 4 on: S4', J([t, s4]));
    ok(ev(`return state.logic.rules;`)['modal-meta-4'] === true && ev(`return state.logic.rules;`)['modal-meta-5'] === false, 'the choice is the map\'s: kept in its settings');
    ok(ev(`return Array.prototype.map.call(document.querySelectorAll('#eval-logic-base option'), function (o) { return o.textContent; });`).every(t => !/Modal/.test(t)),
        'no "Modal (later)" among the base logics: modal logic is a group');
    ok(ev(`return document.getElementById('help-panel').textContent;`).includes('switch on Metaphysical necessity in the Logic panel and choose its axioms (S5 to start)') &&
        ev(`return Array.prototype.some.call(document.querySelectorAll('style'), function (s) { return s.textContent.indexOf('.logic-modal label.implied') >= 0; });`),
        'Help says how, and an implied axiom has its look');
    // Every choice of axioms named from the cube, and every implication the
    // closure draws true of the frames: what a choice gives, its frames have.
    const names = ev(`var out = {}; for (var m = 0; m < 32; m++) { var c = ['D', 'T', '4', 'B', '5'].filter(function (_, i) { return m & (1 << i); });
        out[c.join('')] = { name: claimModalSystem(claimModalClosure(c)), has: Array.from(claimModalClosure(c)) }; } return out;`);
    let wrongs = [];
    Object.entries(names).forEach(([c, r]) => {
        const chosen = c.split('').filter(Boolean);
        if (!Object.prototype.hasOwnProperty.call(SYSTEMS, r.name)) wrongs.push(c + ' named ' + r.name);
        ['D', 'T', '4', 'B', '5'].forEach(a => {
            const implied = [1, 2, 3].every(n => frames(n, chosen).every(R => COND[a](R, n)));
            if (implied !== r.has.includes(a)) wrongs.push(c + (implied ? ' should give ' : ' should not give ') + a);
        });
    });
    Object.entries(SYSTEMS).forEach(([name, axioms]) => { if (names[axioms.join('')].name !== name) wrongs.push(axioms.join('') + ' named ' + names[axioms.join('')].name + ', not ' + name); });
    ok(!wrongs.length, 'all 32 choices of axioms: named from the cube, and each closure true of the frames', wrongs.slice(0, 5).join(' | '));
}

console.log('\n-- 7. "would" and "could" --');
{
    // r27.112 (the user, 2026-10-20: '"Everyone would" is ∀x □P vs "Someone
    // could not", ∃x ◇~P, and ∀x □P is equivalent to ~∃x ◇~P, and ~∃x ◇~P
    // straightforwardly contradicts ∃x ◇~P'; "Let's add that as a switch but
    // leave it on by default").
    const attack = (ps, c) => ev(`state.trees = [{ id: 'M', type: 'contention', texts: [${J(c)}], collapsed: [], x: 0, y: 0, children: [
        { id: 'O', type: 'objection', texts: ${J(ps)}, collapsed: [], children: [] } ] }];
        deductiveCache.clear(); ensureCollabFields(state); var s = collectDeductiveSteps(state.trees)[0]; return s.rule ? s.rule.name : null;`);
    const IF = 'If real experiences are not more valuable than fake ones in the world of the experience machine, then everyone would rationally choose to plug into the experience machine.';
    const R = 'Real experiences are not more valuable than fake ones in the world of the experience machine.';
    const S = 'Someone could rationally choose not to plug into the experience machine.';
    // As written (r27.184): "real experiences", a generic, would ask with
    // Semantic mode on; it is the same in both boxes.
    askModality = false; setModal(null);
    const on = attack([IF, R], S), mt = step(['If it rains, then Bob would choose to stay.', 'Bob could choose not to stay.'], 'It does not rain.');
    const same = [key('Everyone would decide to leave.') === key('No one could decide not to leave.'), key('Bob would choose to stay.') === key('It is not the case that Bob could choose not to stay.'),
        step(['If it rains, then Bob would choose to stay.', 'It rains.'], 'Bob could not choose not to stay.').rule === 'modus ponens'];
    ok(on === 'modus ponens' && mt.rule === 'modus tollens' && same.every(Boolean),
        '"everyone would rationally choose to plug in" denies "someone could rationally choose not to plug in": the objection follows by modus ponens; modus tollens with "could choose not to"; "everyone would decide to leave" is "no one could decide not to leave"',
        J([on, mt, same]));
    ev(`state.logic = { base: 'standard', rules: { 'modal-would': false, semantic: false } }; deductiveCache.clear(); return 1;`);
    const off = attack([IF, R], S);
    ok(off === null && key('Bob would choose to stay.') !== key('It is not the case that Bob could choose not to stay.'),
        'switched off, not certified: "would" after "then" makes a what-if claim, as before', J(off));
    askModality = true; setModal(null);
    const wet = step(['If it rains, the ground would be wet.', 'It rains.'], 'The ground is wet.');
    ok(wet.rule === 'modus ponens', 'a "would" not said of a choice is a what-if, as before: "if it rains, the ground would be wet" and "it rains" give "the ground is wet"', J(wet));
    const panel = ev(`renderLogicPanel(); var b = document.getElementById('eval-logic-body'), w = b.querySelector('[data-modal="would"]');
        var r = { checked: w.checked, label: w.nextSibling.textContent }; w.click();
        r.off = state.logic.rules['modal-would'] === false && !b.querySelector('[data-modal="would"]').checked; w.click();
        r.on = b.querySelector('[data-modal="would"]').checked; state.logic = { base: 'standard', rules: { semantic: true } }; deductiveCache.clear(); return r;`);
    ok(panel.checked && panel.label === '“Would” and “could”' && panel.off && panel.on,
        'the Logic panel: "“Would” and “could”" under Modal logic, on by default; it switches off and back on', J(panel));
}

console.log('\n-- 8. "Semantic mode": on unless a map switches it off --');
{
    // r27.184 (the user, of a semantic mode: "Every. Any time there is a
    // semantic ambiguity, this thing triggers"; off, "it relies exactly on the
    // content of what was written"; on by default: "Sure"). It takes the
    // place of r27.175's "Ask which modality is meant", whose off asked only
    // where the answer decided the step.
    askModality = true; setModal(null);
    ok(ev(`return typeof claimSemanticMode === 'function' && claimSemanticMode() === true && claimModalAsking() === true;`), 'on unless a map switches it off');
    // Off, where another reading gives the step: in its words (r27.214; the
    // user: "a, I think?"). It had said where to switch Semantic mode on.
    const cases = {
        mp: [['If zombies are possible, then physicalism is false.', 'Zombies are possible.'], 'Physicalism is false.'],
        can: [['If Poe can fly, then Poe is a bird.', 'Poe can fly.'], 'Poe is a bird.'],
        every: [['If it is necessary that God exists, then evil is unexplained.', 'Necessarily, God exists.'], 'Evil is unexplained.'],
        decides: [['If zombies are metaphysically possible, then physicalism is false.', 'Zombies are possible.'], 'Physicalism is false.'],
        flies: [['Poe flies.'], 'Poe can fly.'],
        inPlace: [['If zombies are possible, then physicalism is false.', 'Possibly, zombies exist.'], 'Physicalism is false.'],
        might: [['If it is possible that zombies exist, then physicalism is false.', 'Zombies might exist.'], 'Physicalism is false.'],
        ravens: [['Necessarily, all ravens are black.', 'Poe is a raven.'], 'Poe is black.'],
        able: [['If Poe is able to fly, then Poe is a bird.', 'Poe can fly.'], 'Poe is a bird.'],
        kenny: [['Poe can fly or swim.', 'Poe can’t fly.'], 'Poe can swim.'],
        cant: [['If we lack reasons to think that Poe is black, then we can’t conclude that Poe is black.', 'We lack reasons to think that Poe is black.'], 'Poe is black.', 'weak-objection'],
        anyRaven: [['If Mary believes that any raven is black, then Mary is wrong.', 'Mary believes that any raven is black.'], 'Mary is wrong.']
    };
    const run = () => Object.fromEntries(Object.entries(cases).map(([k, c]) => [k, step(c[0], c[1], c[2])]));
    const on = run();
    // r27.199 (the user, of which rule every question follows: "(a)", ask
    // where a step turns on it): the same words in both boxes are one
    // question, and modus ponens holds on every answer; "necessarily, all
    // ravens are black", with the group off, gives "Poe is black" on no
    // reading. Neither asks.
    ok(Object.keys(cases).filter(k => !['mp', 'can', 'ravens', 'kenny', 'anyRaven'].includes(k)).every(k => on[k].asks && on[k].tag === '? ambiguous' && !on[k].rule) && on.kenny.asks &&
        on.mp.tag === '\u2713 modus ponens' && on.can.tag === '\u2713 modus ponens' && !on.mp.asks && !on.can.asks && !on.ravens.asks && !on.ravens.rule,
        'on: a box that may be read more than one way asks where the step turns on it -- not where every reading gives the step ("if zombies are possible, ..." and "zombies are possible"; "if Poe can fly, ..." and "Poe can fly"), nor where none does (r27.199)',
        J(Object.fromEntries(Object.entries(on).map(([k, r]) => [k, r.tag]))));
    // Every reading of "can't conclude", the most obvious first (r27.208).
    const lack = r => '“If we lack reasons to think that Poe is black, then ' + r + ' that Poe is black”';
    ok(on.cant.why === 'Did you mean ' + [lack('we are not entitled to conclude'), lack('we are incapable of concluding'), lack('it is physically impossible for us to conclude'),
            lack('it is metaphysically impossible for us to conclude')].join(', ') + ', or ' + lack('it is logically impossible for us to conclude') + '?' &&
        on.able.why === 'Did you mean “Poe is able to fly”, “Poe is allowed to fly”, “It is physically possible for Poe to fly”, “It is metaphysically possible for Poe to fly”, or “It is logically possible for Poe to fly”?' &&
        /^“If it is necessary that God exists, then evil is unexplained\.”: did you mean “If it is metaphysically necessary that God exists, then evil is unexplained”, /.test(on.every.why) &&
        /“Necessarily, God exists\.”: did you mean “It is metaphysically necessary that God exists”, /.test(on.every.why),
        'on: "we can\'t conclude" asks too; each box by name where more than one asks; no reading marked as the one the step follows on', J([on.cant.why, on.able.why, on.every.why]));
    // Off: read exactly as written, and nothing asked.
    askModality = false; setModal(null);
    ok(ev(`return claimSemanticMode() === false && claimModalAsking() === false;`), 'off where the map says so');
    const off = run();
    ok(Object.values(off).every(r => !r.asks && r.tag !== '? ambiguous' && r.tag !== '? generic'), 'off: nothing is asked', J(Object.fromEntries(Object.entries(off).map(([k, r]) => [k, r.tag]))));
    ok(off.mp.rule === 'modus ponens' && off.can.rule === 'modus ponens' && off.every.rule === 'modus ponens' && off.anyRaven.rule === 'modus ponens',
        'off: the same words in both boxes follow as written -- "if zombies are possible, ...", "if Poe can fly, ...", "if Mary believes that any raven is black, ..."; and "it is necessary that" beside "necessarily", one family of words, on every kind', J([off.mp, off.can, off.every, off.anyRaven]));
    ok(!off.decides.rule && off.decides.why === 'Written “Zombies are metaphysically possible”, the step follows by modus ponens.' &&
        !off.flies.rule && off.flies.why === 'Written “It is physically possible for Poe to fly”, “It is metaphysically possible for Poe to fly”, or “It is logically possible for Poe to fly”, the step follows by ab esse ad posse.' &&
        !off.able.rule && off.able.why === 'Written “Poe is able to fly”, the step follows by modus ponens.' &&
        off.inPlace.rule === 'modus ponens',
        'off: where the words as written do not give the step and another reading does, it says so, in that reading\'s words (r27.214) -- "Poe can fly" is not "Poe is able to fly" (the user: "That\'s right"); no note of words that differ before it, "zombies are metaphysically possible" no longer read as said of zombies; and "if zombies are possible, ..." beside "possibly, zombies exist" follows on every kind, one family of words, as written (r27.223; the metaphysical readings had not met, and it followed on some kinds only)', J([off.decides, off.flies, off.able, off.inPlace]));
    ok(!off.might.rule && off.might.why.endsWith(' Written “If it is metaphysically possible that zombies exist, then physicalism is false” and “It is metaphysically possible that zombies exist”, the step follows by modus ponens, as it does on other readings of its words.'),
        'off: "zombies might exist" beside "if it is possible that zombies exist, ...": other words, whose kinds are not taken to be the same (r27.175 had answered them together, kind for kind)', J(off.might));
    // r27.216: readings paired by kind, wherever each list puts it --
    // "zombies are possible", metaphysical first, beside "might", what we
    // know first: what has not been established, with what has not.
    const pair = step(['If zombies are possible, then physicalism is false.', 'Zombies might exist.'], 'Physicalism is false.');
    ok(!pair.rule && pair.why === 'Written “If zombies are metaphysically possible, then physicalism is false” and “It is metaphysically possible that zombies exist”, the step follows by modus ponens, as it does on other readings of its words.',
        'off: a step\'s hint pairs readings by kind, wherever each puts it: "zombies are possible" beside "zombies might exist", metaphysical with metaphysical (r27.216; r27.223: "zombies are metaphysically possible" says what "it is metaphysically possible that zombies exist" says, so the first pair is the first kind -- it had been what has not been established)', J(pair));
    ok(!off.cant.rule && off.cant.why === 'Written “If we lack reasons to think that Poe is black, then we are not entitled to conclude that Poe is black”, the step follows by modus ponens.',
        'off: "we can\'t conclude" is not "not entitled to conclude", so not "not established": the challenge does not follow as written (the user: "Correct"), and it says in what words it would (r27.214)', J(off.cant));
    ok(!off.ravens.rule && !/Written|Read as|On another reading/.test(off.ravens.why), 'off: where no reading gives the step, no reading is offered', J(off.ravens));
    ok(!off.kenny.rule, 'off: "Poe can fly or swim" is one claim, so "Poe can\'t fly" does not give "Poe can swim" by the disjunctive syllogism', J(off.kenny));
    ok(ev(`return [parseClaim('Poe can fly.'), parseClaim('Poe is able to fly.'), parseClaim('Poe can’t fly.'), parseClaim('We can’t conclude that Poe is black.'), parseClaim('It has not been established that Poe is black.')].map(claimKey);`)
            .every((k, i, all) => all.indexOf(k) === i) &&
        ev(`return claimDenies(parseClaim('Poe can’t fly.'), parseClaim('Poe can fly.'));`),
        'off: "Poe can fly", "Poe is able to fly", "Poe can\'t fly", "we can\'t conclude that ...", "it has not been established that ..." -- five claims; "can\'t" denies "can"');
    setModal(['T', '5']);
    const nec = step(['Necessarily, God exists.'], 'God exists.');
    ok(!nec.asks && !nec.rule && nec.why.endsWith(' Written “It is metaphysically necessary that God exists”, the step follows by axiom T.'), 'off, with metaphysical necessity on: "necessarily, God exists" gives "God exists" by T on one reading: said, not asked', J(nec));
    // What a box asks follows the switch (claimAsksUser), not what it asked before.
    askModality = true; setModal(null);
    const again = step(['Poe flies.'], 'Poe can fly.');
    askModality = false; setModal(null);
    const offAgain = step(['Poe flies.'], 'Poe can fly.');
    ok(again.asks && !offAgain.asks && offAgain.why === 'Written “It is physically possible for Poe to fly”, “It is metaphysically possible for Poe to fly”, or “It is logically possible for Poe to fly”, the step follows by ab esse ad posse.',
        'switched off, the box asks nothing: what it asked before is not kept', J([again, offAgain]));
    // r27.201 (the user: "If you want it to always ask, it does. If you want
    // it to only ask if a step turns on it, it does. If you want it to never
    // ask, it never asks"; of the mockup: "A"): three choices, each with what
    // it does.
    // On a map that says nothing, "Ask where a step turns on it" (r27.247;
    // "Never ask" from r27.207): the app's own default.
    const panel = ev(`window.__realSemanticDefault = true; state.logic = { base: 'standard', rules: {} }; deductiveCache.clear(); renderLogicPanel(); var b = document.getElementById('eval-logic-body'), f = b.querySelector('fieldset.logic-semantic');
        if (!f) return null;
        var radios = [].slice.call(f.querySelectorAll('input[data-semantic]')), legend = f.querySelector('legend'), pick = function (v) { return document.querySelector('#eval-logic-body [data-semantic="' + v + '"]'); };
        var r = { first: b.firstElementChild === f, legend: legend.textContent, bold: getComputedStyle(legend).fontWeight === '600', gap: getComputedStyle(f).marginBottom === '10px', gone: !b.querySelector('[data-modal="ask"]'),
            choices: radios.map(function (x) { return [x.dataset.semantic, x.nextSibling.textContent, x.parentNode.nextSibling.textContent, x.checked]; }) };
        pick('always').click(); r.always = state.logic.rules.semantic === 'always' && claimSemanticSetting() === 'always' && pick('always').checked && !pick('turns').checked;
        pick('never').click(); r.never = state.logic.rules.semantic === false && !claimSemanticMode() && pick('never').checked;
        pick('turns').click(); r.turns = !('semantic' in state.logic.rules) && claimSemanticSetting() === 'turns' && pick('turns').checked;
        delete window.__realSemanticDefault; state.logic = { base: 'standard', rules: { semantic: true } }; deductiveCache.clear(); return r;`);
    ok(!!panel && panel.first && panel.legend === 'Semantic mode' && panel.bold && panel.gap && panel.gone &&
        J(panel.choices) === J([['always', 'Always ask', 'Whatever can be read more than one way asks which is meant, every time.', false],
            ['turns', 'Ask where a step turns on it', 'A box asks which is meant where one reading gives a step and another does not.', true],
            ['never', 'Never ask', 'Each box is read exactly as written, and nothing is asked.', false]]) && panel.always && panel.never && panel.turns,
        'the Logic panel: "Semantic mode" first, its name in bold, three choices each with what it does, "Ask where a step turns on it" by default (r27.247; "Never ask" from r27.207); "always" and "never" said in the map, "turns" by saying nothing (r27.201, r27.247); "Ask which modality is meant" is gone', J(panel));
}

console.log('\n-- 9. "must": which is meant --');
{
    // r27.179 (the user, of "must", "might", "may" and "could": "However many
    // readings are possible. If there are too many, we can give the option
    // 'Other', which would encourage the user to rewrite it to avoid the
    // ambiguity"; the mockup of "If Poe is a raven, then Poe must be black").
    askModality = true; setModal(null);
    const black = { why: question('Poe must be black.') }, cond = { why: question('If Poe is a raven, then Poe must be black.') };
    ok(black.why === 'Did you mean “Poe is black”, “It is metaphysically necessary that Poe is black”, “It is logically necessary that Poe is black”, “It is physically necessary that Poe is black”, ' +
            '“It has been established that Poe is black”, “We know that Poe is black”, or “Poe is required to be black”?',
        '"Poe must be black": what follows, what is necessary -- metaphysically, logically or physically -- what is known, or what is required', black.why);
    ok(cond.why === 'Did you mean “If Poe is a raven, then Poe is black”, “It is logically necessary that if Poe is a raven, then Poe is black”, “If Poe is a raven, then it is metaphysically necessary that Poe is black”, ' +
            '“If Poe is a raven, then it is logically necessary that Poe is black”, “If Poe is a raven, then it is physically necessary that Poe is black”, or “If Poe is a raven, then Poe is required to be black”?',
        '"If Poe is a raven, then Poe must be black": asked of the whole, as the mockup had it -- what follows, that it is logically necessary that if ..., then ..., what is necessary if it holds, or what is required', cond.why);
    const words = [question('Poe must not fly.'), question('The ravens must be black.'), question('There must be a cause.'), question('If you are a citizen, you must vote.')];
    ok(/^Did you mean “Poe does not fly”, “It is metaphysically necessary that Poe does not fly”, .+, or “Poe is required not to fly”\? “Poe must not fly\.”: "must not" is not read as a denial of "must": the two differ\.$/.test(words[0]) &&
        /^Did you mean “The ravens are black”, .+, or “The ravens are required to be black”\?$/.test(words[1]) && /^Did you mean “There is a cause”, /.test(words[2]) &&
        /^Did you mean “If you are a citizen, then you vote”, /.test(words[3]),
        '"must not", each reading denied ("must not" no longer said to be unread); "the ravens are"; "there is a cause"; "if P, Q" asked of the whole as "if P, then Q" is', J(words));
    ok(!/did you mean/i.test(question('All ravens must be black.')) && !/did you mean/i.test(question('It must be that Poe is black.')),
        'not yet of a quantifier\'s "must" ("all ravens must be black": of each, or of the whole?), nor of "it must be that ..."');
    // Each reading, written in, is read as it says.
    ok(step(['If Poe is a raven, then Poe is black.', 'Poe is a raven.'], 'Poe is black.').rule === 'modus ponens' &&
        key('It is logically necessary that if Poe is a raven, then Poe is black.') === '□logic(I(P:poe|=raven>P:poe|=black))'.replace(/poe/g, ev(`return claimKey(parseClaim('Poe is black.')).split('|')[0].slice(2);`)),
        'each reading written in: "if Poe is a raven, then Poe is black", modus ponens; the logical necessity of the whole, one claim');
    // Semantic mode off (r27.184): as written, "must" a word of its verb
    // (r27.97); where a reading gives the step, said so.
    askModality = false; setModal(null);
    // Off: a hint in the reading's words, unless what is said quotes them (r27.214).
    const off = { soc: step(['All men are mortal.', 'Socrates is a man.'], 'Socrates must be mortal.'), mp: step(['If Poe is a raven, then Poe must be black.', 'Poe is a raven.'], 'Poe must be black.'),
        plain: step(['If Poe is a raven, then Poe must be black.', 'Poe is a raven.'], 'Poe is black.') };
    ok(!off.soc.asks && !off.soc.rule && off.soc.why === 'The premises give “Socrates is mortal” by universal modus ponens, but not “Socrates must be mortal”: the checker has no rules for “must” yet, as they belong to modal logic.' &&
        off.mp.rule === 'modus ponens' && !off.plain.asks && !off.plain.rule && off.plain.why.endsWith(' But the checker has no rules for “must” yet, as they belong to modal logic.'),
        'off: "so Socrates must be mortal" does not follow as written, and read as what follows it would: said, not asked -- once, the words quoted already (r27.214); "must" in both boxes of a modus ponens follows as written; so "so Poe is black" from "then Poe must be black"', J(off));
}

console.log('\n-- 10. "might", "may" and "could": which is meant --');
{
    // r27.180 (the user, of "must", "might", "may" and "could": "However many
    // readings are possible").
    askModality = true; setModal(null);
    const why = question;
    // The most obvious first (r27.216; the user: "ok"): "might", "may", what
    // is not ruled out -- "may", what is allowed -- then the kinds; "could",
    // what one was able to do, or would be, first.
    const K = '“It is metaphysically possible that Poe flies”, “It is logically possible that Poe flies”, or “It is physically possible that Poe flies”';
    ok(why('Poe might be black.') === 'Did you mean “For all we know, Poe is black”, “It has not been established that Poe is not black”, “It is metaphysically possible that Poe is black”, ' +
            '“It is logically possible that Poe is black”, or “It is physically possible that Poe is black”?' &&
        why('Poe may fly.') === 'Did you mean “For all we know, Poe flies”, “It has not been established that Poe does not fly”, “Poe is allowed to fly”, ' + K + '?' &&
        why('Poe could fly.') === 'Did you mean “Poe was able to fly”, “Poe would be able to fly”, “For all we know, Poe flies”, “It has not been established that Poe does not fly”, ' + K + '?',
        '"might": what is not ruled out by what we know, or by what has been established, then what is possible -- metaphysically, logically or physically; "may", what is allowed before the kinds; "could", what one was able to do, or would be able to do, first (r27.182, r27.216)');
    const not = [why('Poe might not fly.'), why('Poe may not fly.'), why('Poe could not fly.')];
    ok(/^Did you mean “For all we know, Poe does not fly”, “It has not been established that Poe flies”, “It is metaphysically possible that Poe does not fly”, .+\? “Poe might not fly\.”: "might not" is not read as a denial of "might": the two differ\.$/.test(not[0]) &&
        /^Did you mean “For all we know, Poe does not fly”, “It has not been established that Poe flies”, “Poe is not allowed to fly”, “It is metaphysically possible that Poe does not fly”, /.test(not[1]) &&
        not[2] === 'Did you mean “Poe was not able to fly”, “Poe would not be able to fly”, “We know that Poe does not fly”, “It has been established that Poe does not fly”, ' +
            '“It is not metaphysically possible that Poe flies”, “It is not logically possible that Poe flies”, or “It is not physically possible that Poe flies”?',
        '"might not", "may not": possible that not -- "may not" not allowed, too; "could not": not possible, not able (no longer said to be unread)', J(not));
    // r27.182 (the user, of "could" as "would be able to": "Sure, let's add
    // it"): where "could" is the whole box -- inside a longer one "would"
    // makes the whole a what-if.
    ok(/did you mean “A machine was able to pass the Turing test”, “A machine would be able to pass the Turing test”, /.test(why('A machine could pass the Turing test.')) &&
        /^Did you mean “If it rains, Poe was able to fly”, “If it rains, we do not know that Poe does not fly”, /.test(why('If it rains, Poe could fly.')),
        '"could": what one would be able to do, where it is the whole box; not inside an "if" (r27.182)', J([why('A machine could pass the Turing test.'), why('If it rains, Poe could fly.')]));
    ok(ev(`return parseClaimFull('Poe could fly.').notes.filter(function (n) { return n.maybe; })[0].message;`) ===
            '"could" may say what one was able to do, what one would be able to do, what is not ruled out by what we know or by what has been established, or what is possible (metaphysically, logically or physically)',
        'and its note says so (r27.182)');
    ok(/^Did you mean “If it rains, we do not know that Poe does not fly”, “If it rains, it has not been established that Poe does not fly”, “If it rains, it is metaphysically possible that Poe flies”, /.test(why('If it rains, Poe might fly.')) &&
        step(['Bob could choose not to stay.', 'If it rains, then Bob would choose to stay.'], 'It does not rain.').rule === 'modus tollens' &&
        !/did you mean/i.test(why('Someone might fly.')),
        'in place inside a longer box; not "could choose not to", read with "would" as its dual (r27.112); not yet a quantifier\'s', J(why('If it rains, Poe might fly.')));
    askModality = false; setModal(null);
    const off = [step(['If zombies could exist, then physicalism is false.', 'Zombies could exist.'], 'Physicalism is false.').rule,
        step(['If it is possible that zombies exist, then physicalism is false.', 'Zombies might exist.'], 'Physicalism is false.').rule];
    ok(J(off) === J(['modus ponens', null]),
        'off: "could" in both boxes of a modus ponens follows as written; "zombies might exist" beside "if it is possible that zombies exist, ...", other words, does not (r27.184; r27.180 had answered them together, kind for kind)', J(off));
}

console.log('\n-- 11. what has been established, and what we know --');
{
    // r27.183 (the user, of "it has been established that ..." and "we know
    // that ...": "I think these are two meanings that should be offered as
    // disambiguations").
    askModality = false; setModal(null);
    const same = ev(`var a = parseClaim('For all we know, zombies exist.'), b = parseClaim('We do not know that zombies do not exist.'); return !!a && !!b && claimSame(a, b);`);
    const deny = step(['We know that zombies do not exist.'], 'For all we know, zombies exist.', 'objection');
    const mp = step(['If we do not know that zombies do not exist, then physicalism is false.', 'For all we know, zombies exist.'], 'Physicalism is false.');
    const words = step(['Zombies are impossible.'], 'Zombies are possible.', 'objection');
    ok(same && deny.tag === '✗ bare denial' && mp.rule === 'modus ponens',
        '"for all we know, zombies exist" is "we do not know that zombies do not exist", the reading inside a longer box; "we know that zombies do not exist" denies it', J([same, deny, mp]));
    ok(words.tag === '✗ bare denial', 'with the switch off, "zombies are impossible" denies "zombies are possible", as written (the user: "With semantic mode off, it would count")', J(words));
    ok(ev(`return parseClaimFull('Necessarily, God exists.').notes.filter(function (n) { return n.kind === 'ambiguous'; })[0].message;`) ===
            '"necessarily" does not say which kind of necessity is meant: metaphysical, logical, physical, what has been established, or what we know' &&
        ev(`return parseClaimFull('Poe must be black.').notes.filter(function (n) { return n.must; })[0].message;`) ===
            '"must" may say what follows, what is necessary (metaphysically, logically or physically), what has been established, what we know, or what is required',
        'and the notes say so, of "necessarily" and of "must"');
}

ok(!errors.length, 'no JSDOM script errors', errors.slice(0, 3).join(' | '));
console.log('\n' + passed + ' passed, ' + failed + ' failed');
process.exit(failed ? 1 : 0);
