# Release tools

Scripts for making, checking and installing a release of `argument-mapper-r27.html`. Nothing here is part of the app or its public build. Run them from the repository root, after `npm ci`.

## A release

1. **Patch.** Write `patchNNNa.py` in a scratch folder. It imports `rep` and `run` from `release-tools/patchlib.py`, makes each edit with `rep(s, old, new)`, and ends with `run(apply)`:

   ```
   python3 patchNNNa.py argument-mapper-r27.html /scratch/appNNN.html
   ```

   `rep` stops if `old` is not found exactly once (or `n` times).

2. **Probe.** `node release-tools/harness.js /scratch/appNNN.html probe.js` loads the app in JSDOM. The probe exports `(W, ev, J, args) => {}`, where `ev(src)` runs `src` in the page as a function body and returns its JSON result.

3. **Suites.** `release-tools/allsuites.sh /scratch/appNNN.html /scratch/outNNN 4 /scratch/tNNN` runs every suite that `run-all-tests.js` lists, four at a time. A suite file placed in `/scratch/tNNN` replaces the repository's copy, so a suite can change alongside its release. The script prints the count of suites that passed, then the failures.

4. **Corpus.** `node release-tools/corpus-diff.js argument-mapper-r27.html /scratch/appNNN.html release-tools/corpus.json false` reads every corpus sentence with the old and the new app. It prints each sentence whose key or questions changed. The last argument is the Semantic mode setting: `false` (Never ask), `true` (Ask where a step turns on it) or `always`. Run it with `false` and with `true`.

   `corpus.json` holds the English sentences from the repository's own test suites. To rebuild it, run `node release-tools/build-corpus.js > release-tools/corpus.json`.

5. **Take-one-out.** Run the patch once with each edit left out:

   ```
   CHAIN='patchNNNa.py' PATCHDIR=/scratch release-tools/take-one-out.sh argument-mapper-r27.html 4 /abs/path/suite.js ...
   ```

   Every edit should be caught by one of the suites named. For a chain of patches, list them all in `CHAIN`.

6. **Install.**
   1. Copy the build over `argument-mapper-r27.html` and any changed suites into the repository root.
   2. Run `python3 release-tools/bump.py NNN YYYY-MM-DD entry.md`. It updates the app's build line, `package.json` and `package-lock.json`, and adds the entry to `STANDARD-LANGUAGE-r27.md`.
   3. Run `node build-public.js` and `node smoke-public-test.js`.
   4. Rerun the changed suites, then commit.
