# Standard logic language coverage

The current package uses classical inference rules plus the map's rules for objections, rebuttals and failure to establish a premise. The displayed assessments are Warranted and Unwarranted, relative to the argument as presented. Internal unresolved states do not change the underlying classical truth tables. Separate modal, higher-order, relevant and paraconsistent packages are future work.

## September 2026 audit

### December 9: the map's names (r27.249)

The user:
* Of names: "(a), but I don't want instances of names, however improbable (like "Ravens"), not getting asked about"; "(a), but only if the user doesn't have to fight the app to get it to recognize that name "Ravens""; "names can be lowercase as well ... "All men are mortal", "fish is a man", so, "fish is mortal""; of how far an answer reaches: "(a) to reduce the tedium of (b)", the whole map.
* Of the mockup: "Build it as shown", each name in quotation marks where it is mentioned.

Changes:
* A list of names in the Logic panel, after Semantic mode, kept with the map as its other settings are: a chip with its × for each name, a field to add one (Enter), and a note: "Read as names wherever grammar allows. With “Ravens” listed, “the ravens” and “some ravens” still mean the birds." A viewer of a shared map sees the list, disabled; between collaborators the newer list wins; undoing an edit never takes a name away.
* A listed name is read as a name in every box but a first-order one, lowercase or not. With "Ravens" listed, "Ravens ate worms" is about one named Ravens; with "fish" listed, "All men are mortal" and "fish is a man" give "fish is mortal". Not after a word that makes it a kind: "the ravens", "some ravens", "two fish", "black ravens", "Bob's fish". A name that begins with such a word is read whole: "The Ravens", "No Doubt".
* A listed name with a word the check reads for its logic in it counts only where it has the list's capitals. With "Will" listed, "Bob met Will" is the name and "Bob will leave" the verb; with "No Doubt", "No Doubt played" is the band and "there is no doubt" is read as before. In a name of several words, a first "the" counts either way: "Bob met the Who".
* At a sentence's start, where a capital shows nothing, such a name of one word counts only where grammar lets a name stand: "Will is tall", "Will and Ann left" and "Will never lies" are about Will, while "Will Bob leave?" and "May I go?" are not. A word like "the", "all" or "no" counts only before a verb such as "is", so a listed "The" leaves "The fly buzzed" and "Bob met the dog" as they were.
* A name of several words is read as one word ("New York", "No Doubt"), so that no word in it is read for its logic. It is shown as the list spells it, and a derived box that opens with a name the list spells in lowercase keeps it so: "fish is mortal."
* A listed name's verb may be in either number: "Ravens fly" and "Ravens flies" say one thing of a team, so "Ravens fly, and dogs bark" gives "Ravens flies" by conjunction elimination. With no names listed, "Bob flies" and "Bob fly" still differ.
* "ravens is a man", a bare word with a verb in the singular, is one named ravens, lowercase or not, as "Ravens is a man" already was: no grammar slip (it had been "? grammar"). "The ravens is black" is still a slip.

Tests:
* New in syntax-r27-test.js, which has 337 checks: with no names, "Will" after a verb is the word "will", "Ravens fly" is about ravens, and "ravens is a man" is no slip; with names, what is marked as a name and what is not ("the ravens", "some ravens", "black ravens", "Bob's fish", "two fish", "there is no doubt", "Bob will leave", "the who"), a box read before the list changed read again; "Bob met Will", "Ravens flies" and "fish is mortal" following; "every raven", "a raven" and "some ravens" still kinds, "ravens" alone a name, whichever is read first; a first-order box unchanged; names shown and derived as the list spells them; the names part of the rules a step is checked under; at a sentence's start, "Will is tall" and "Will and Ann left" about Will, "Will Bob leave?", "May I go?", "The fly buzzed" and "All men are mortal" not; the names gone, each box read as before.
* New in logic-r27-basis-test.js, which has 230 checks: the Names list after Semantic mode, its field and note; a name added with Enter, a chip with its ×, the map checked again; one listed already, one in quotation marks, or punctuation alone adding nothing new; its look; a letter typed in the field typed, not a shortcut; a viewer's list disabled; a name taken away; the newer list winning between collaborators.
* Take-one-out: each of the 15 changes is caught by syntax-r27-test.js or logic-r27-basis-test.js.
* No sentence in the corpus reads differently (0 of 3426), with Semantic mode set to "Never ask" or to "Ask where a step turns on it".
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit (dev-tools/ is not in this checkout).
* All 92 suites pass, and so does the public build's smoke test.

### December 9: a "? ambiguous" tag with no question names its word (r27.248)

The user:
* Of a "? ambiguous" tag with no question behind it: "a", name the word in the tag: "? ambiguous “can”", "? ambiguous “good”".
* Go live with r27.247: "a" (done).

Changes:
* Where the check finds a box ambiguous but has no reading to offer, its step's tag names the word or phrase it is about: "Bob can swim, and Mary can too" gives "? ambiguous “can”", "Poe is a good pianist" "? ambiguous “good”", "We should adopt a dog" "? ambiguous “should”". It had said "? ambiguous", the sentence that said what was ambiguous having gone with r27.247. So too in the list of every step.
* The word is the one the check's note is about: the quoted words that open it ("“can” may say …"), the adjective of "a good pianist", "every raven" after a verb.
* A tag whose click opens a question says "? ambiguous", as before: the question says what it is about.

Tests:
* New in syntax-r27-test.js, which has 331 checks: the tag and the list naming "can", "good" and "should"; "every raven" after "will", where the note does not open with it; a tag with a question as before.
* Changed to the tags as they now are: reading-r27-chooser-test.js ("? ambiguous “can”", "? ambiguous “good”"), logic-r27-english-test.js ("? ambiguous “any raven”"), locutions-r27-test.js ("? ambiguous “x”") and logic-r27-basis-test.js ("? ambiguous “Mary knew everything”").
* Take-one-out: each of the 8 changes is caught by syntax-r27-test.js.
* No sentence in the corpus reads differently (0 of 3426), with Semantic mode set to "Never ask" or to "Ask where a step turns on it".
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit (dev-tools/ is not in this checkout).
* All 92 suites pass, and so does the public build's smoke test.

### December 9: a step's tag says the verdict, and no more (r27.247)

The user:
* Of the sentences a step showed: "I'm wondering whether these step messages are worth keeping. We have the coloring to help identify mistakes, and the suggestions can either accidentally mislead in edge cases or do the work for students. I think we should remove it." Then "a": cut every sentence; keep the tags, the "Did you mean …?" questions and a valid step's rule in a line.
* Of the default Semantic mode, with the sentences cut: "a", "Ask where a step turns on it", so that a question flags a box read another way.
* Of the tools lost in a move: "b", kept in the repository (release-tools/).

Changes:
* A step's tag says the verdict: "✓ modus ponens", "✗ affirming the consequent", "? not recognized". Its tip says only a valid step's rule in a line ("Valid by modus ponens: “if A, then B” and A give B.") and what a click does. The sentences a failed step had shown are gone: what the premises would give worded the same way, spelled the same way or in another order; what box to add; why a fallacy fails; what a word was read as; "These premises do not derive the box they support by any rule this check knows…". So too the list of every step, which had shown them under each step.
* A rule's gloss is cut to a line where it ran long: up to its first ";" or "--", or its first whole phrase. Contraries and contradictories say what the pair is, not the list of 75 pairs: "Valid by contraries “tall” and “short”: nothing is both."
* No switch is offered to make a step follow: the tag no longer opens "Switch on … for this map", and the list of steps has no "Switch on" button. The Logic panel's switches are as before.
* An ambiguous step's tag still opens its "Did you mean …?" question.
* Deriving a parent (Shift+K on a premise group with nothing above it) no longer says what the premises would give without an extra space, a typo or another spelling: as written, nothing follows. A box that can be read more than one way is still named, without "Write it so that it says one of them".
* In the evaluation, a step that is not settled is said to be so, without the reason; a quoted argument that is invalid "can’t answer the challenge", without its counterexample.
* Semantic mode is "Ask where a step turns on it" by default, as it was before r27.207. "Never ask" is kept with the map when chosen.

Tests:
* Changed to the tags and tips as they now are: anaphora-r27-test.js (a valid step's tip, without how its boxes were read), hints-r27-test.js (a fallacy's tip and row; a quoted argument's challenge), logic-r27-deductive-test.js, logic-r27-english-test.js (a question in the chooser, not the tip; no sentence under a step; Derive's toasts), modal-r27-test.js (the default Semantic mode), reading-r27-chooser-test.js, rules-r27-ordinary-test.js (no switch from a step), syntax-r27-test.js and weak-nesting-r27-test.js (no counterexample in the tip).
* New in syntax-r27-test.js, which has 328 checks: a valid step's rule in a line, contraries and contradictories, a long gloss cut; a failed step's tip; an unsettled challenge in the evaluation; Derive and a box read more than one way.
* Take-one-out: each of the 12 changes is caught by syntax-r27-test.js, hints-r27-test.js or logic-r27-english-test.js.
* No sentence in the corpus reads differently (0 of 3426), with Semantic mode set to "Never ask" or to "Ask where a step turns on it". The corpus is new: the English sentences of the repository's own suites (release-tools/corpus.json), the old one having been lost.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit (dev-tools/ is not in this checkout).
* All 92 suites pass, and so does the public build's smoke test.

### November 22: "Ravens", a name by its capital or by its verb (r27.246)

The user:
* Of names: "I think (a)", the improbable ones asked about too where a step turns on them; and "What if someone is named 'Ravens'?"
* Go live with r27.245: "a" (done).

Changes:
* A capital inside the sentence is a name, in a clause of its own as well: "Bob met Ravens, and Ravens ate worms" is of the one Bob met, twice. The second had been ravens, asked all, some or most.
* A word in -s that opens a sentence, with a verb in -s after it, is one, named so, as grammar has it: "Ravens flies, and dogs bark" is two claims, and "Ravens flies" follows by conjunction elimination. It had been "Ravens flies, and dogs", which bark. So too "Poe is black. James flies." (it had been "Poe is james fly"), "Ravens flies and swims" (which had not been read) and "Ravens loves Bob, and Bob loves Ravens".
* A plural verb is read as before ("Ravens fly" is ravens), and so is a noun after the word: "Ravens flies are common", "Sales taxes rise".

Tests:
* New in syntax-r27-test.js, which has 324 checks: "Bob met Ravens, and Ravens ate worms"; a word in -s opening a sentence before a verb in -s; a plural verb and a noun after the word, as before; "so Ravens flies", and no step from "Ravens fly, and dogs bark".
* Take-one-out: each of the 4 changes is caught by syntax-r27-test.js.
* 2 corpus sentences of 4542 read differently, by default and with Semantic mode on, both a name inside the sentence no longer asked all, some or most: "Jones is late and Jones cried" (it had asked whether "Jones" meant all of them), and a key's name, "Ctrl+Shift+S", in a help sentence.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit (dev-tools/ is not in this checkout).
* All 92 suites pass, and so does the public build's smoke test.

### November 19: "flies", a thing or a deed; "have", a verb of its own (r27.245)

The user:
* Of five older slips found beside r27.244: "a", fix all five.
* Go live with r27.244: "a" (done).

Changes:
* "Frogs eat worms and flies. So frogs fly." had been conjunction elimination. After a verb with no ending ("eat"), the subject is many, or "I" or "you", so a word in -s after its "and" is none of its verbs: the flies are eaten. "Frogs eat flies" follows; "frogs fly" does not.
* "Bob eats worms and flies" may be flies eaten, or Bob flying, and both are English, so it is asked, as "Ravens eat worms and fish" is: "Bob eats both worms and flies", or "Bob eats worms, and Bob flies". Each reading reads back asking nothing more. So for words in -s that are both a plural thing and a deed: "flies", "dances", "drinks", "plays", "works", "watches" and the like. Never asking, it is read as written, whole, and a step that needs one reading is given the wording that would give it. It had been "Bob flies", unasked.
* Where grammar settles it, nothing is asked: "Bob eats worms and swims" is two deeds, as before; "... and flies south" is a deed; "Bob writes poems, essays and plays" is three things written (it had been "Bob plays"); "Bob eats both worms and flies" is two things. After "every", the list is read whole, as before.
* "Have" with a thing after it is a verb of its own, not a helping verb said again before each part: "Frogs have legs and swim" gives "frogs swim" (it had been "frogs have swim", so "frogs swim" did not follow); "Bob had dinner and left" gives "Bob left" (it had been "Bob had left"); "Bob has wings and flies" is asked (it had been "Bob has flies"). Things after it are each its object, as after any verb since r27.244: "Bob has a dog and a cat" gives "Bob has a cat". A helping "have" is as before: "Bob has eaten worms and fish".
* "The road lies near the hill and the river" had been two claims, the second "the river" alone, wherever the lists did not know the verb ("lies", "flows", "winds", "stretches"). A noun phrase with no verb of its own, after a part with a verb after its subject, is that verb's: one claim. Clauses ("Bob left and the dog barked") and letters ("P and Q") are split as before.
* Read with "they" as Bob, a deed after a thing agrees: "Bob eats worms, and they eat worms and sing" offers "Bob eats worms and sings" (it had been "... and sing"), and "they have wings and fly", "Bob has wings and flies". "And fish", which may be a thing eaten, is as it is.
* r27.244's own slip: "Ravens eat worms and Fish" had been asked, as if "Fish" might be a deed. A capital inside the sentence is a name: someone eaten, never asked.

Tests:
* New in syntax-r27-test.js, which has 320 checks: "frogs eat worms and flies", and no "so frogs fly"; "Bob eats worms and flies", asked, its readings, and the steps it gives; where grammar settles it; "have" with a thing after it, and its steps; "lies near the hill and the river", with clauses and letters as before; the read-back with "they"; "and Fish".
* Take-one-out: each of the 13 changes is caught by syntax-r27-test.js.
* No sentence in the corpus reads differently (0 of 4542), by default or with Semantic mode on.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit (dev-tools/ is not in this checkout).
* All 92 suites pass, and so does the public build's smoke test.

### November 19: "eat worms and fish": two things, or two things done (r27.244)

The user:
* Of "They eat worms and fish", which the app had read neither way: "a". Ask which reading where both are grammatical, and let "eats worms and fish" give "eats fish", asking "each, or together?" for verbs like "mix" and "compare".
* Go live with r27.243: "a" (done).

Changes:
* "Ravens eat worms and fish" had been one predicate, "eat worms and fish", read no way: neither "ravens eat fish" nor "ravens fish" followed. "Fish" may be a second thing eaten, or a second thing done, and both are English, so it is asked: "Ravens eat both worms and fish", or "Ravens eat worms, and ravens fish". Each reading reads back asking nothing more. So for words that are both a thing that stands with no "a" and a deed: "dance", "work", "help", "drink", "sleep", "play" and the like. Never asking, it is read as written, whole.
* Such a word ending its clause after its subject is the deed there, so that "Ravens eat worms, and ravens fish" is two claims. Where a verb follows, it is a thing, as before: "Tuna fish swim", "Time travel is possible", "Health care costs money".
* A word that is a deed and no such thing is a second deed: "Ravens eat worms and sing" and "... and swim", which had been one predicate, are two claims. A singular verb settles it: "Bob eats worms and fish" is two things eaten, since the deed would be "fishes"; "Bob eats worms and swims" is two deeds, as before.
* Things joined after a verb are each its object: "Bob eats worms and fish" gives "Bob eats fish", and "Bob met Al, Cy and Dee" gives "Bob met Cy", by conjunction elimination; "Bob eats worms" and "Bob eats fish" give "Bob eats worms and fish".
* Not under "not", nor with a helping verb ("has eaten worms and fish"), nor where a phrase follows the last thing ("eats worms and fish raw"), nor where what follows the verb is no plain list of things ("gave Mary a book and a pen", "likes apple pie and ice cream").
* A verb said of things together is asked, each or together: "Bob mixed flour and water" may be "Bob mixed flour, and Bob mixed water", or "Bob mixed flour and water together". So "compare", "combine", "connect", "join", "separate", "match" and the like. Where a step turns on it ("so Bob mixed water"), it asks; never asking, the hint gives the wording each way.
* Not yet: things joined inside a longer verb phrase ("likes tea and coffee and hates milk"), or after "every" or "some" ("every raven eats worms and fish"), are read whole, as before.

Tests:
* New in syntax-r27-test.js, which has 311 checks: "eat worms and fish", asked, and its readings; "eat worms and sing", "and swim"; things joined after a verb, each its object; where nothing is so joined; "mixed flour and water", asked; the steps they give; "tuna fish swim" and "time travel", read as before.
* Changed: three checks that had things joined after a verb as one object ("Mary likes tea and coffee", "Mary likes cats and dogs", "Mary loves music and dance"): each is now its object. "Mary loves music and dance" still does not give "Mary dances".
* Take-one-out: each of the 4 changes is caught by syntax-r27-test.js.
* 24 corpus sentences of 4542 read differently, by default and with Semantic mode on, each a list of things after a verb that is now each its object: "Mary likes tea and coffee", "Bob met Al, Cy and Dee", "We saw big dogs and small ones" and the like.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit (dev-tools/ is not in this checkout).
* All 92 suites pass, and so does the public build's smoke test.

### November 19: branches above (r27.243)

The user:
* "I'd like to be able to invert the tree as well. Some prefer to have the branches at the top rather than the bottom."
* Of which orientations to build: "b", Branches Above only, for now.
* Of whose setting it is: "a", each viewer's own.
* Of the control: "a, but only so long as it doesn't require extra length in the panel".

Changes:
* A View button turns the map over: each tree's main contention at the bottom, and what answers a box above it, as in a proof. Pressed again, the map is as before.
* It is each viewer's own way of showing the map, kept in the browser as the toolbar's place is, never in the map: collaborators each see the map their own way, and a new page opens as the browser left it.
* A full "Branches: Below" button would have taken a row of its own in the View panel, so the button is a small picture of the tree after Theme, as the inference colors' button is. Its tip names it, "Branches: Below" or "Branches: Above", and the picture turns over when pressed. The panel is as long as before, with the toolbar at the side or on top.
* Each tree turns over about its main contention, which stays where it stands; where the Depth view lines rows up across trees, about that first row. No stored place changes, so a box dropped or detached lands where it is let go, and collaborators' maps are untouched.
* The lines are worked out as if the tree hung down and drawn turned over, as the boxes are: arrows point down, co-premises' forks sit under them, and a dragged branch takes its lines with it. Focus mode dims and lights them as before. Saved pictures and PDFs are drawn as the map is shown.
* The Depth view counts its rows upward from the contention. A step's tag sits on the fork under its group, a verdict under its box, and a theorem's tag on a box's top edge, where nothing arrives; crowded tags step down, away from the boxes.
* The + buttons on a selected box: what is added goes above it, a parent below it.
* The arrow keys follow the screen: up goes to a reason, down to what it supports. Alt+Down adds a parent, and Add Parent, its tip, the box's menu and Help say so ("Add a box below the selected group").
* A box dropped above another becomes its reason, and dropped below it, its parent; the bar shows on the edge it is dropped at.

Tests:
* New: orientation-r27-branches-test.js, 21 checks: the button and its keeping; the layout, mirrored about the root; the lines in their turned group, the arrow ending on the contention's top; their styles; the Depth view's rows; the step, verdict and theorem tags, and crowded tags; the + buttons, near the window's edge too; the arrow keys and Alt+Down; the words; drops; a dragged branch's lines, alone and in a selection.
* Take-one-out: each of the 29 changes is caught by orientation-r27-branches-test.js.
* No sentence in the corpus reads differently (0 of 4542), by default or with Semantic mode on.
* Checked in a browser: the map below and above in both themes, two trees, the Depth view, the step tags with Deductive on, the arrow keys, switching back, a saved picture, and the toolbar's height in both layouts at four widths.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit (dev-tools/ is not in this checkout).
* All 92 suites pass, and so does the public build's smoke test.

### November 19: "they sing and dance", "they are students" (r27.242)

The user:
* Of two readings that were not grammatical English, "Bob sings and dance" and "Bob is students": "a", fix them as r27.242.
* Go live with r27.240 and r27.241: "a" (done).

Changes:
* "Bob eats worms and they sing and dance", read with "they" as Bob, had been "Bob sings and dance". Each verb that "and" or "or" joins to the first agrees too: "Bob sings and dances", "Bob sings, dances and flies", "Bob often sings and always dances".
* Only where the first verb has nothing after it but the "and": in "they eat worms and fish", "fish" may be what is eaten, so it stays. Nor a noun with its own verb: "and fish swim". After "can", "will" or a past, the verbs stay as they are: "Bob can sing and dance", "Bob sang and danced".
* "Bob eats worms, and they are students" had offered "Bob is students". A plural noun after "are" or "were" makes "they" many (one would be "a student"), so "they" there is never one person: "Bob met Al, and they are students" is read with "Bob and Al"; "Bob left, and they are students" has nothing for "they" to refer to. "Friends with" may be said of one: "Bob is friends with Cy".

Tests:
* New in syntax-r27-test.js, which has 304 checks: the verbs "and" joins, in seven sentences; "they are students", in four.
* Take-one-out: each of the 2 changes is caught by syntax-r27-test.js.
* No sentence in the corpus reads differently (0 of 4542), by default or with Semantic mode on.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit (dev-tools/ is not in this checkout).
* All 91 suites pass, and so does the public build's smoke test.

### November 16: "they": the plural readings, and first (r27.241)

The user:
* Of how to fix "they": "a". Keep asking wherever singular "they" is possible, with the plural reading first. These are the second and third fixes.

Changes:
* Names and phrases joined by "and" are many, and what "they" or "them" may be. "Bob and Ann left, and they cried" had asked "Bob or Ann?", never "Bob and Ann". "The cat and the dog fought, and they slept" had said "they" had nothing to refer to; it is read with "the cat and the dog". So "Al, Cy, and Dee", and plurals with no determiner: "cats and dogs".
* Not where "and" joins two clauses: "Bob met Al and Cy left" names no "Al and Cy".
* The people named apart before it are, together, what "they" or "them" may be: "Bob met Al, and they left" may be Bob and Al. So "Bob met Al, and Cy thanked them", never with Cy, who thanks them. "Bob met Al, and they both left" is read with "Bob and Al", the one it can be.
* A group and the other pronoun in its clause share no one: "Bob met Al, and they thanked him" is never "Bob and Al thanked Bob". The question names only what its readings take.
* Not for "their": "Bob loves Mary and their dog", read with both, would be "Bob loves Mary and Bob and Mary's dog", which can itself be read two ways. So "Bob and Ann love their dog" still asks "Bob or Ann?".
* The readings come in that order: many first, as "they" is; then the people named apart, together; then one, for "they" said of one. "Bob eats worms and they fly" asks about the worms before Bob.
* One "they" may be read up to six ways: "Bob met Al and Cy, and they left" may be "Al and Cy", or "Bob, Al, and Cy", or any one of the three. Other questions keep four.

Tests:
* New in syntax-r27-test.js, which has 302 checks: the plural first; "Bob and Ann"; "the cat and the dog"; the people named apart, together; "they both"; "and" joining two clauses; "their", as before; "cats and dogs"; a group and the other pronoun in its clause.
* Changed: three checks that had the singular reading first, or no group: "Bob grades papers and Mary returns them", in syntax-r27-test.js; "Bob makes cakes and they sell well" and "Bob likes the cats and the dogs and feeds them", in anaphora-r27-test.js.
* Take-one-out: each of the 9 changes is caught by syntax-r27-test.js.
* Three corpus sentences of 4542 read differently, by default and with Semantic mode on: "Bob likes the cats and the dogs and feeds them" offers the two together first, and two others ask about the plural first ("Bob makes cakes and they sell well": the cakes, then Bob).
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit (dev-tools/ is not in this checkout).
* All 91 suites pass, and so does the public build's smoke test.

### November 16: "they" read as one, in grammatical English (r27.240)

The user:
* Of how to fix "they": "a". Keep asking wherever singular "they" is possible, with the plural reading first, and make the three fixes. This is the first: the readings said in grammatical English.

Changes:
* A reading with "they" read as one person had kept the verb "they" takes: "Bob eats worms and Bob fly", "the nurse are tired", "Someone writes essays and pass". The verb agrees: "Bob flies", "the nurse is tired", "and passes"; "does not", "doesn't", "has wings", "often flies", "applies". In the past, or after "can", "will" or "must", it stays: "Bob flew".
* "They're" had read "Bob're" and "worms're". It is "Bob is" and "worms are"; so "'ve" (has or have), "'ll" (will) and "'d" (had before a past participle, would otherwise).
* "They both", "them all" and "they are each" are many, never one: "Bob met Al, and they both left" no longer offers "Bob both left". Until r27.241, "they" there has nothing to refer to.
* In "they like him", with "him" read as Bob, "they" is not Bob too: "Bob likes cats and dogs, and they like him" had offered "Bob like Bob".
* A capital that opens a clause, joined by "and" to a plural in small letters, is a plural, not a name: "Dogs and cats fight, and they bite" offers "dogs", never "Dogs bites". "Humans and animals feel pain, and they deserve respect" had offered "Humans" as a person. "Williams and Ann" and "Williams and Jones" are names, as before.

Tests:
* New in syntax-r27-test.js, which has 294 checks: the verb agreeing, in nine sentences; the past and "will"; "they're" and "they'd"; "they both"; "they like him"; "Dogs and cats", and "Williams and Ann".
* Take-one-out: each of the 4 changes is caught by syntax-r27-test.js.
* One corpus sentence of 4542 reads differently, by default and with Semantic mode on: "Bob makes cakes and they sell well" offers "Bob sells well" (it had been "Bob sell well").
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit (dev-tools/ is not in this checkout).
* All 91 suites pass, and so does the public build's smoke test.

### November 16: "able to fly and swim": each, or both at once (r27.239)

The user:
* Of "Poe is able to fly and swim", which may say able to do each, or both at once: "I think (b), since it allows for the user to provide the intended meaning. But it should also ask in Semantic mode when 'Always ask' is enabled."

Changes:
* "Able to fly and swim" may say able to do each, or both at once. It is asked as "Bob and Ann lifted the piano" asks "each, or together?": where a step turns on it, and every time with "Always ask".
* The readings are the box worded each way: "Poe is able to fly and able to swim" and "Poe is able to fly and swim at the same time". Each reads back asking nothing.
* Never asking, it is read as written: one claim, whole. So in "everyone who is able to fly and swim", which r27.238 had read as each, without asking. The step from "Poe is a person who is able to fly and able to swim" to "Poe is happy" then gives the wording: "Written “Everyone who is able to fly and able to swim is happy”, the step follows by universal modus ponens."
* Not asked where the box says which ("at the same time", "at once", "together", "each"), after "unable", or before an adjective: "able to fly and happy" is able to fly, and happy, as before.

Tests:
* New in syntax-r27-test.js, which has 288 checks: the question, its readings, and each reading read back; the same in a relative clause; no question where the box says which, after "unable", or before an adjective; a step that turns on it, with each setting.
* Changed: r27.238's check of "everyone who is able to fly and swim", now whole as written; its step, now worded as each.
* Take-one-out: each of the 2 changes is caught by syntax-r27-test.js.
* No sentence in the corpus reads differently (0 of 4542), by default or with Semantic mode on.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit (dev-tools/ is not in this checkout).
* All 91 suites pass, and so does the public build's smoke test.

### November 16: "able to fly and swim" in a relative clause (r27.238)

The user:
* Of the roadmap's "Able to fly and swim": "ok" to fixing it in a later release.
* Of "Bob loves Mary, so Bob loves someone" (the roadmap's other item): "c", leave it as it is. With "Mary is a person" in the box ("Bob loves Mary, and Mary is a person"), "Bob loves someone" follows by existential introduction; with it in a box of its own, the hint gives the two steps. The roadmap keeps neither item.

Changes:
* "Everyone who is able to fly and swim is happy" had read "swim" as a noun: everyone who can fly and is a swim. So the step from "Poe can fly, and Poe can swim" asked for "Poe is a swim". A verb after "and" shares the "able to" before it: "able to fly and swim" is able to fly and able to swim.
* Not an adjective: "everyone who is able to fly and happy" is able to fly, and happy.
* So "Poe is a person who is able to fly and able to swim" gives "Poe is happy". It had asked for "Poe is a swim".
* Never asking, the step from "Poe can fly, and Poe can swim" still needs "Poe is able to fly" and "Poe is able to swim": "can", read as written, is not yet ability, which a step that turns on it asks about.

Tests:
* New in syntax-r27-test.js, which has 284 checks: "able to fly and swim" and "able to fly and happy" in a relative clause; the step it gives; the roadmap's step, no longer asking for "Poe is a swim".
* Take-one-out: the change is caught by syntax-r27-test.js.
* No sentence in the corpus reads differently (0 of 4542), by default or with Semantic mode on.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit (dev-tools/ is not in this checkout).
* All 91 suites pass, and so does the public build's smoke test.

### November 16: names joined in a relative clause in the subject (r27.237)

The user:
* Of five bugs found and not fixed, this the fifth: "Can you fix these?"

Changes:
* "The dog that Bob and Ann walked barked" had been two claims, "the dog that Bob barked" and "Ann walked barked": the "and" inside the relative clause was taken to join two subjects. It is one claim about one thing, the dog, read as "The dog that Bob walked barked" is.
* An "and" right after "that", "which" or "who" and a name or a pronoun, with no verb yet in the clause, is inside the clause. So "The man who Mary and Ann met left", which had been two claims, and "The dog that both Bob and Ann walked barked", which had not been read.
* A clause that is whole before the "and" joins two subjects, as before: "The raven that Mary saw and the crow flew".
* Not yet: "Some dog that Bob and Ann love barks" says wrongly that its "that" clause says what is thought or said; and under "some" or "every", "dog that Bob and Ann walked" is one kind, not taken apart, where "dog that Bob walked" is.

Tests:
* New in syntax-r27-test.js, which has 282 checks: three subjects with names joined in their clause; one with a clause whole before the "and", as before.
* Take-one-out: the change is caught by syntax-r27-test.js.
* No sentence in the corpus reads differently (0 of 4542), by default or with Semantic mode on.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit (dev-tools/ is not in this checkout).
* All 91 suites pass, and so does the public build's smoke test.

### November 16: a capitalized plural opening the box is no name (r27.236)

The user:
* Of five bugs found and not fixed, this the fourth: "Can you fix these?"

Changes:
* "Students write essays and teachers grade them" had read "them" as one "Students", a person whose name opened the box. A plural with a capital that opens the box, before a verb only a plural takes ("write", not "writes"), is no name. "Them" is the students, a kind. So "Dogs bark and they bite", and "Ravens eat worms and they fly", whose "they" is the ravens as before, now as a kind.
* Before a verb either may take, it is a name, as before: "Williams left, and he cried".
* One sentence is worse for it. "Students write essays and they pass" had been two claims only because "they" was the person "Students". With "they" as the students, it reads as "Bob writes essays and students pass" already did: one claim, because "pass" is no verb the word lists know. That is a gap in the lists' verbs, here as before.

Tests:
* Changed, failing on r27.235 as written: syntax-r27-test.js, "Ravens eat worms and they fly", now "ravens".
* New in syntax-r27-test.js, which has 280 checks: "Students write essays and teachers grade them" and "Dogs bark and they bite"; "Williams left, and he cried", as before.
* Take-one-out: the change is caught by syntax-r27-test.js.
* 1 sentence of 4542 in the corpus reads differently, by default and with Semantic mode on: "Ravens eat worms and they fly", whose note now names "ravens", the kind.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit (dev-tools/ is not in this checkout).
* All 91 suites pass, and so does the public build's smoke test.

### November 16: "and finally", "and still"; "and so", "and therefore" (r27.235)

The user:
* Of five bugs found and not fixed, this the third: "Can you fix these?"

Changes:
* "Mary cried, and finally Bob left" is two claims, the second read as "Finally Bob left" is alone: "Bob finally left". It had been one claim about Mary, whose verb was "cried and finally bob left".
* "Mary cried, and still Bob left" is "Mary cried" and "Bob left". "Still" here says "nevertheless", which adds nothing to the claim, as in "Still, Bob left". So "Still Bob left" without its comma: before a name or a pronoun, "still" is no adjective. "Still water runs deep" is as before.
* "Mary cried, and so Bob left" holds a whole inference, as "Mary cried, so Bob left" does, and says so: "give its premises and its conclusion boxes of their own". It had been one claim about Mary. So "and therefore", "and thus", and "and so" with no comma.
* Not "and so on", "so far", or "and so did Mary"; nor "and so the keyboard", where no clause follows "so", which says "too".

Tests:
* New in syntax-r27-test.js, which has 278 checks: "and finally", "and still", "Still Bob left", "still water"; four boxes that hold an inference; three that do not.
* Take-one-out: each of the 3 changes is caught by syntax-r27-test.js.
* No sentence in the corpus reads differently (0 of 4542), by default or with Semantic mode on.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit (dev-tools/ is not in this checkout).
* All 91 suites pass, and so does the public build's smoke test.

### November 16: an adverb of manner in front of a clause (r27.234)

The user:
* Of five bugs found and not fixed, this the second: "Can you fix these?"

Changes:
* An adverb of manner in front of a clause says how the verb's deed was done, and is read just before the verb. "Suddenly Bob left" and "Suddenly, Bob left" are "Bob suddenly left", and give "Bob left" by dropping a modifier. They had been said of one "suddenly bob". So "Mary cried, and suddenly Bob left", "Carefully Bob opened the door", and "Quickly the dog ran" and "Silently, every guest left", each of which had been one claim.
* "Immediately he left" had read "he" as one "Immediately"; "he" now has nothing in the box to refer to. In "Suddenly Bob left, and he cried", "he" is Bob; it had been "Suddenly Bob", and the second claim "Bob suddenly cried".
* Such an adverb is a word in "-ly" that no list knows as a noun or an adjective, as the phrases already take one. Not a word that qualifies a whole claim ("apparently", "usually", read as before), says it may not be so ("almost"), or says how much of what follows ("exactly one").
* In front, only where a clause follows it, so "Emily left, and she cried" is Emily's. The common first names in "-ly" are names: "Billy Bob left".

Tests:
* New in syntax-r27-test.js, which has 275 checks: six sentences with such an adverb in front; "Immediately he left" and "Suddenly Bob left, and he cried"; "Billy Bob left" and Emily's "she"; "exactly one", as before; the step "Suddenly Bob left", so "Bob left".
* Take-one-out: each of the 4 changes is caught by syntax-r27-test.js.
* No sentence in the corpus reads differently (0 of 4542), by default or with Semantic mode on.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit (dev-tools/ is not in this checkout).
* All 91 suites pass, and so does the public build's smoke test.

### November 16: a list in what is said of some or every (r27.233)

The user:
* Of five bugs found and not fixed, this the first: "Can you fix these?"

Changes:
* Under "some", "every" and "no", a list in what is said had lost its commas. "Some bird sings, dances and flies" had read "sings dances" as one verb with an object, and "flies". "Some car is red, fast and cheap" had been one property, "red fast and cheap", and "Some bird is a raven, a crow or a jay" one kind, "raven crow or jay".
* Each comma is now said as the list's own "and" or "or": "some bird sings and dances and flies", "some car is red and fast and cheap", "some bird is a raven or a crow or a jay". With a comma before the last "and" or without it, the claim is the same, and "some bird sings, dances and flies" gives "some bird dances".
* Of one thing it had been right already: "Bob sings, dances and flies" was three claims.
* Not a list of objects, which the verb's phrase keeps whole, as before: "Mary visited rooms A, B, and C", "Bob met Al, Cy and Dee". Nor where a comma may part anything else: a that-clause, a "but", a list whose items are not short.

Tests:
* New in syntax-r27-test.js, which has 270 checks: verbs in a list, with "and" and with "or"; properties and kinds after "is"; a list of objects, as before; the step it gives.
* Take-one-out: the change is caught by syntax-r27-test.js.
* No sentence in the corpus reads differently (0 of 4542), by default or with Semantic mode on.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit (dev-tools/ is not in this checkout).
* All 91 suites pass, and so does the public build's smoke test.

### November 15: a place or instrument phrase left out (r27.232)

The user:
* Of the roadmap's "Davidson's trick, two more steps": "So long as it continues to respect the limits of Davidson's trick."
* Of the list, whose last item holds four older ones: "Fix them in order." This is the third of those four, in part.

Changes:
* A place or instrument phrase may be left out, as a word of manner may, by "dropping a modifier": "Bob ran in the park" gives "Bob ran"; "Bob buttered the toast with a knife in the kitchen" gives "Bob buttered the toast", and "Bob buttered the toast in the kitchen". So "with Mary", and "in the park" after "is running".
* The limits, as for any modifier: not after a word that says it may not be so ("Bob almost ran in the park" does not give "Bob almost ran"), and nothing under "not".
* Not where the phrase is what is said of the subject: "Bob is in the kitchen".
* Not after a verb the phrase completes, whose sense goes with it: "Bob lives in Paris", "Bob put the book on the table", "Bob relies on Mary".
* Not in an idiom: "Bob fell in love", "Bob ran into Mary", "Bob came across a book"; nor "at once" or "in fact".
* The rule's description in the Logic panel says so.
* Not yet: the other step, "Bob loves Mary; so Bob loves someone". "Something" follows ("Bob loves Fido; so Bob loves something"), but "someone" needs Mary to be a person, which her name alone does not tell the check. The roadmap keeps it.

Tests:
* New in syntax-r27-test.js, which has 266 checks: five steps that leave a place or instrument phrase out; ten that may not; the rule's description.
* Take-one-out: each of the 3 changes is caught by syntax-r27-test.js.
* No sentence in the corpus reads differently (0 of 4542), by default or with Semantic mode on.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit (dev-tools/ is not in this checkout).
* All 91 suites pass, and so does the public build's smoke test.

### November 15: "either ... or" in what is said, and "and when" (r27.231)

The user:
* Of the list, whose last item holds four older ones: "Fix them in order." This is the second of those four: "either ... or" in a relative clause, and a fronted "when" after "and".

Changes:
* "Some dog either barks or bites" had read "either" as a verb: "~either barks", or bites. "Either" groups the verbs, and is none of them: the claim is "some dog barks or bites". So "There is a dog that either barks or bites", "Every dog either barks or bites", and "both" before verbs joined by "and".
* "Every dog that either barks or bites is dangerous" had asked whether "is dangerous" went with "barks" as well as "bites", a question with no second reading in it. It is "every dog that barks or bites is dangerous". "Either" just after "that", "which" or "who", with an "or" after it, groups what the clause says, and is no quantifier, as in "either dog".
* "Bob left, and when Mary arrived, Ann cried" had been read as one claim, "when mary arrived, ann cried, bob left, and". A clause before "when" that ends on "and" is no clause the "when" says when of. It is two claims, the second "when Mary arrived, Ann cried", read as it is alone.

Tests:
* New in syntax-r27-test.js, which has 263 checks: "either" before verbs, in three places; in a relative clause in the subject; "and when".
* Take-one-out: each of the 4 changes is caught by syntax-r27-test.js.
* No sentence in the corpus reads differently (0 of 4542), by default or with Semantic mode on.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit (dev-tools/ is not in this checkout).
* All 91 suites pass, and so does the public build's smoke test.

### November 15: names joined in a relative clause, and "a car that Mary bought and Bob sold" (r27.230)

The user:
* Of the list with "a dog that Bob and Ann love" and "a car that Mary bought and Bob sold": "Fix them in order." This is the fifth.

Changes:
* "There is a dog that Bob and Ann love" had read "Bob" as the clause's subject and "and ann love" as its verb. Names joined there are read as in a claim of their own: "Bob and Ann love Fido" asks whether "love" is said of each or of the two together, and so does this. Its readings are "There is a dog that both Bob and Ann love" and "There is a dog that Bob and Ann together love", and each reads back asking nothing.
* With "both" or "together" written, it asks nothing. So with a verb said only of each, or only of the two, as in a claim of their own.
* So "There is a piano that Bob and Ann lifted". It had been two claims, "there is a piano that Bob" and "Ann lifted". A part that ends on "that" and a name is no clause, so "It is clear that Bob and Ann left" is one claim too; it had been "it is clear that Bob" and "Ann left".
* "There is a car that Mary bought and Bob sold" had been two claims, the second "Bob sold". By grammar, "and" may join what is said of the car, or two claims, so it is asked, as "and" is in "Bob met Al and Cy and Al met Dee". The readings are "There is a car that Mary bought and that Bob sold" and "There is a car that Mary bought, and Bob sold".
* With a comma before the "and", it is two claims, as before.
* Until a question is answered, the box is read as written, one claim with nothing inside it used, as "Bob and Ann love Fido" is.
* Not yet: such a clause in a subject ("The dog that Bob and Ann walked barked"), three names or more, and a pronoun as a joined subject.

Tests:
* New in syntax-r27-test.js, which has 260 checks: "a dog that Bob and Ann love", asked, and its readings; "both" and "together"; "a piano that Bob and Ann lifted"; "a car that Mary bought and Bob sold", asked, and its readings; with a comma; "It is clear that Bob and Ann left".
* Take-one-out: each of the 4 changes is caught by syntax-r27-test.js.
* No sentence in the corpus reads differently (0 of 4542), by default or with Semantic mode on.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit (dev-tools/ is not in this checkout).
* All 91 suites pass, and so does the public build's smoke test.

### November 15: a plural after a verb no list knows (r27.229)

The user:
* Of the list with "Bob grades papers and returns them: a bare plural is never a 'them' candidate": "Fix them in order." This is the fourth.

Changes:
* "Bob grades papers and returns them" reads "them" as "papers". It had said "them" had nothing in the box to refer to: a plural with no determiner is what a "them" may be after a verb, and "grades" is no verb any list knows. After its subject, where the phrases say a verb may start, it is one.
* So "Bob grades papers and Mary returns them" asks whether "them" is Bob or the papers. It had read "them" as Bob.
* As before, such a plural is offered only where nothing plural comes before it: "Ravens eat worms and they fly" reads "they" as the ravens. By grammar alone, "they" may be the worms; whether to ask there is for the user to decide.

Tests:
* New in syntax-r27-test.js, which has 254 checks: "Bob grades papers and returns them"; "... and Mary returns them"; "Ravens eat worms and they fly", as before.
* Take-one-out: the change is caught by syntax-r27-test.js.
* No sentence in the corpus reads differently (0 of 4542), by default or with Semantic mode on.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit (dev-tools/ is not in this checkout).
* All 91 suites pass, and so does the public build's smoke test.

### November 15: a clause after "and" that opens with an adverb (r27.228)

The user:
* Of "Mary cried, and sometimes Bob left" and "Mary cried, and afterwards Bob left", each read as one claim: "Maybe this requires a disambiguation?" Grammar settles it, and there is nothing to ask: the adverb goes with the clause it opens.
* Of the list: "Fix them in order." This is the third.

Changes:
* "And afterwards" is "and then": "Mary cried, and afterwards Bob left" is the sequence "Mary cried, and then Bob left", and gives "Bob left". It had been one claim about Mary, whose verb was "cried and afterwards bob left". So "afterward", "subsequently", "thereafter", and "later" before a clause ("and later Bob left", not "and later trains were cancelled").
* After "and", a clause may open with an adverb that, in front of a sentence, qualifies all of it. "Mary cried, and sometimes Bob left" is two claims: "Mary cried", and "sometimes, Bob left", which counts times, and is not read, as "Sometimes Bob left" alone is not. So "often", "usually", "soon", "now", "yesterday" and "generally".
* So a denial in front denies its own clause: "Bob does not sing, and sometimes Mary dances" had denied all of the box.
* "Afterwards Bob left", alone, is qualified as "Eventually Bob left" is: "afterwards" had been read as part of a name, "afterwards bob". So "afterward", "subsequently", "thereafter" and "meanwhile".
* Not yet: an adverb in "-ly" in front of a name ("Mary cried, and suddenly Bob left" says something of "suddenly bob"), and "finally", "still", "so" and "therefore" after "and".

Tests:
* New in syntax-r27-test.js, which has 251 checks: "and afterwards", "and afterward" and "and later" as "and then"; "and sometimes" and "and often"; "Afterwards Bob left" alone; a denial in front; a sequence in a condition; the steps these give.
* Take-one-out: each of the 3 changes is caught by syntax-r27-test.js.
* No sentence in the corpus reads differently (0 of 4542), by default or with Semantic mode on.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit (dev-tools/ is not in this checkout).
* All 91 suites pass, and so does the public build's smoke test.

### November 15: two kinds of possibility, or of necessity, where one would do (r27.227)

The user:
* Of the note r27.223 took away, '“zombies are metaphysically possible” and “zombies are physically possible” differ': "Is this a concern?"
* Of the list with "a hint that says when two modal claims differ in kind": "Fix them in order." This is the second.

Changes:
* A step with claims of two kinds, where it would follow were they of one, had said nothing. Now it says one of two things.
* Where the claim the step has gives the one it needs, by kinds of possibility, the step takes two steps, and the hint says which: 'Getting to “Physicalism is false” takes two steps. First, “It is physically possible that zombies exist” gives “It is metaphysically possible that zombies exist” by kinds of possibility. Then ...'. So "zombies are physically possible", and "metaphysically possible" where the step needs "logically possible".
* Where it does not, the hint says why: 'Of one kind each time, the premises would give “Physicalism is false” by modus ponens, but “it is metaphysically possible that zombies exist” and “it is physically possible that zombies exist” differ in kind: what is metaphysically possible need not be physically possible.'
* So a reductio on "zombies are metaphysically possible and zombies are not physically possible", which is no contradiction. "Not physically possible" is read as "necessarily not", and is of its kind all the same.
* So of necessity: "what is physically necessary need not be metaphysically necessary".
* One claim of two kinds: "The claims differ in kind: what is metaphysically possible need not be physically possible."
* Not where one kind would give the step only by explosion.

Tests:
* New in syntax-r27-test.js, which has 246 checks: each of these, and the step that one kind would give only by explosion.
* Take-one-out: each of the 5 changes is caught by syntax-r27-test.js.
* No sentence in the corpus reads differently (0 of 4542), by default or with Semantic mode on.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit (dev-tools/ is not in this checkout).
* All 91 suites pass, and so does the public build's smoke test.

### November 15: the colors of a claim about some thing, in its parts (r27.226)

The user:
* Of the colors not showing on "Mary bought a car, and she loves it", read as "There is a car that Mary bought and that Mary loves": "Can we fix this?"
* Of the list that began with it: "Fix them in order." This is the first.

Changes:
* "Mary bought a car, and she loves it; so Mary bought a car": "Mary bought a car" goes on, and "she loves it" is dimmed. With "Mary loves a car", "a car" and "she loves it" go on, and "Mary bought" is dimmed. The box had been read in words not its own, and nothing in it was colored.
* So "Mary bought a car, and it broke; so some car broke", and "Mary bought a car and loves it".
* So "There is a car that Mary bought and that Mary loves", as typed: "There is a car" and "Mary loves" go on, and "Mary bought" is dimmed, for "Mary loves a car". It had gone on whole.
* "Some car is red and fast; so some car is red": "Some car is red" goes on, and "fast" is dimmed. All of "is red and fast" had been dimmed. So "some bird sings and dances; so some bird sings".

Tests:
* New in colors-r27-inference-test.js, which has 143 checks: the car boxes, each way; "there is a car that ...", as typed; "some car is red and fast" and "some bird sings and dances".
* Take-one-out: each of the 9 changes is caught by colors-r27-inference-test.js.
* No sentence in the corpus reads differently (0 of 4542), by default or with Semantic mode on.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit (dev-tools/ is not in this checkout).
* All 91 suites pass, and so does the public build's smoke test.

### November 15: the Oxford comma in the app's own lists (r27.225)

The user:
* Of r27.221's reading "it is metaphysically possible that Bob left, Ann sang and Mary cried": "Can we default to using the Oxford comma here? Others can omit it when there is no ambiguity (in semantic mode) or the inference doesn't turn on it."

Changes:
* A list of three or more that the app says puts a comma before its "and": "it is metaphysically possible that Bob left, Ann sang, and Mary cried"; "for all we know, Bob left, Ann sang, and Mary cried".
* So a list joined by "or": "it is metaphysically possible that either Bob left, Ann sang, or Mary cried". It had been "either Bob left, Ann sang or Mary cried".
* So the boxes a step says the same thing of: '“If Mary sang, then she danced.”, “If Mary danced, then she cried.”, and “If Mary sang, then she cried.”: ...'.
* So the premises a verdict names: 'the step from “The books are heavy.”, “Ann sings.”, and “Mary dances.” isn’t confirmed'. Two are joined by "and" alone, as before.
* A box's own words are as written. "Bob left, Ann sang and Mary cried" means what "Bob left, Ann sang, and Mary cried" means, and each reading the app offers reads back asking nothing.

Tests:
* Changed, failing on r27.224 as written: syntax-r27-test.js, the readings of "possibly" before three clauses, now with the comma.
* New in syntax-r27-test.js, which has 240 checks: a list joined by "or"; a list written with the comma; a box's list the same with the comma or without it; three boxes a step says the same thing of; a verdict that names three premises, and two.
* Take-one-out: each of the 4 changes is caught by syntax-r27-test.js.
* No sentence in the corpus reads differently (0 of 4542), by default or with Semantic mode on.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 15: what is so is metaphysically possible, by ab esse ad posse (r27.224)

The user:
* Of ab esse ad posse and the map's modal system (the fifth of the five bugs reported with r27.215), "(a) Ab esse ad posse gives metaphysical possibility directly, in every system": "a".

Changes:
* What is so is metaphysically possible by ab esse ad posse, as it is physically and logically possible: "Mary sings; so it is metaphysically possible that Mary sings"; "zombies exist; so zombies are metaphysically possible".
* It had been the map's modal system's, by axiom T where the system has it. Meanwhile ab esse ad posse gave physical possibility and "kinds of possibility" made that metaphysical, so even in K what is was possible, in two steps.
* So it holds whatever the system: in K, D, K4, D4, K5 and D5, whose frames do not give "P, so ◇P", it is ab esse ad posse that gives it. Switched off (Word meaning, in the Logic panel), each system gives just what its frames give.
* Never asking, "Poe flies; so it is possible for Poe to fly" follows on every kind, so it asks nothing. It had asked, since only the metaphysical kind did not follow.
* The hint for "Poe can fly", read as written, names all three kinds: 'Written “It is physically possible for Poe to fly”, “It is metaphysically possible for Poe to fly”, or “It is logically possible for Poe to fly”, ...'.
* The rule's description in the Logic panel says so.

Tests:
* Changed, each failing on r27.223 as written:
  * syntax-r27-test.js: what is, metaphysically possible by ab esse ad posse;
  * logic-r27-english-test.js and modal-r27-test.js: the hints that name the kinds; "possible for", following on every kind;
  * modal-r27-test.js: each system's steps against its frames, now with ab esse ad posse off, beside a new check that it gives "P, so ◇P" in K.
* New in syntax-r27-test.js, which has 235 checks: the rule's description.
* Take-one-out: each of the 2 changes is caught by syntax-r27-test.js.
* No sentence in the corpus reads differently (0 of 4542), by default or with Semantic mode on.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 15: "zombies are metaphysically possible" as what it says (r27.223)

The user:
* Of the five bugs reported with r27.215: "Proceed in order". This is the fourth.

Changes:
* "Zombies are metaphysically possible" says what "it is metaphysically possible that zombies exist" says, and is read so, its own words kept. It had been read as said of zombies, "metaphysically possible", so the two did not meet: "if zombies are metaphysically possible, then physicalism is false" and "it is metaphysically possible that zombies exist" gave nothing. They give "physicalism is false" by modus ponens.
* So "logically" and "physically", "impossible" ("zombies are metaphysically impossible"), and "not ... possible" ("zombies are not physically possible").
* This holds of a kind or of some thing ("zombies", "time travel", "a world without suffering"), as "zombies are possible" asks which kind (r27.172). Not of one named: "the argument is metaphysically possible" is as before.
* Never asking, a step's hint now pairs "zombies are possible" with "zombies might exist" at their first kind, metaphysical: "Written “If zombies are metaphysically possible, then physicalism is false” and “It is metaphysically possible that zombies exist”, ...". It had paired them at what has not been established, since the metaphysical readings had not met.
* Never asking, "if zombies are possible, then physicalism is false" beside "possibly, zombies exist" follows by modus ponens. They are one family of words, and the step now follows on every kind; it had on some only.
* Two of a step's explanations are gone with the old reading:
  * "zombies are metaphysically possible" and "zombies are physically possible" are no longer said to "differ: “physically” in one where the other has “metaphysically”". As claims about what is possible, their kinds differ, which the check does not yet say, of these or of "it is metaphysically possible that zombies exist" and "it is physically possible that zombies exist".
  * A note of words that differ is gone from before a hint.
* The colors as before: in "if zombies are metaphysically possible, then physicalism is false", the "are" that "zombies are not metaphysically possible" denies is red.

Tests:
* Changed, each failing on r27.222 as written:
  * modal-r27-test.js: the hint that pairs "zombies are possible" with "zombies might exist"; a step's hint with no note before it; "if zombies are possible, ..." beside "possibly, zombies exist" following;
  * syntax-r27-test.js: a reductio of two kinds, no longer said to differ in a word.
* New in syntax-r27-test.js, which has 234 checks: "zombies are metaphysically possible" and four more beside what they say; one named, as before; modus ponens across the two wordings.
* Take-one-out: each of the 5 changes is caught, 4 by syntax-r27-test.js and the red "are" by colors-r27-inference-test.js.
* 12 sentences of 4542 in the corpus read differently by default, and 14 with Semantic mode on: each "zombies are metaphysically possible" (or "not metaphysically possible"), alone, in a condition, in what is not shown, or after "we can't conclude that", now says what is metaphysically possible.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 15: "waiter", and the other nouns that name a person (r27.222)

The user:
* Of the five bugs reported with r27.215: "Proceed in order". This is the third.

Changes:
* "The waiter left, and then he cried" had said "he" had nothing in the box to refer to: "waiter" was not among the nouns that name a person. It is now, with other common ones:
  * the jobs people do ("cashier", "clerk", "dentist", "journalist", "plumber", "secretary");
  * the parts they play ("passenger", "tourist", "visitor", "voter", "winner");
  * their place in a family or a group ("sibling", "twin", "roommate", "teammate").
* Those that say a woman are she ("waitress", "policewoman", "heiress"), and a "bachelor" is he. The "-man" titles ("chairman") may be anyone.
* Not "coach", "fan", "cleaner" or "model", which are also things, nor "member", "candidate", "ancestor" or "descendant", said of sets, solutions and trees: a noun that names a person is no "it".
* A phrase set off by commas after a name says who the name is, and is no one of its own. "Bob, a baker, makes cakes and sells them": "them" is the cakes. It would have been "the baker" or the cakes, "baker" a person now; it had been "the teacher" in "Bob, a teacher, ...".
* Not yet: a plural with no "the" after its verb ("Bob grades papers and returns them") is no thing "them" can be, though "cakes" is.

Tests:
* New in syntax-r27-test.js, which has 231 checks, each failing on r27.221:
  * "the waiter", "the cashier" and "the journalist" as someone a pronoun can be;
  * a waitress she, a bachelor he;
  * "fan" still a thing;
  * "Bob, a baker, makes cakes and sells them".
* Take-one-out: each of the 4 changes is caught by syntax-r27-test.js.
* No sentence in the corpus reads differently (0 of 4542), by default or with Semantic mode on.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 15: "both" is for two (r27.221)

The user:
* Of the five bugs reported with r27.215: "Proceed in order". This is the second.

Changes:
* "Possibly Bob left, Ann sang and Mary cried" had offered "it is metaphysically possible that both Bob left, Ann sang and Mary cried": "both" is for two. A list of three or more joined by "and" is said as it is: "it is metaphysically possible that Bob left, Ann sang and Mary cried". So "necessarily", "impossible" and "not necessary".
* Its denial is said part by part: "it has not been established that Bob did not leave, Ann did not sing, or Mary did not cry". Said whole, "it is not the case that Bob left, Ann sang and Mary cried" may deny all of the "and" or only its first part.
* After "we know that", "that" stands before each part ("we know that Bob left, that Ann sang, and that Mary cried"), and "either" before a denial's list ("we know that either Bob did not leave, Ann did not sing, or Mary did not cry"). So it reads as one thing known: without them, "and" and "or" may join a claim of their own.
* Each of these readings reads back to the same claim, asking nothing.
* Two clauses as before: "possibly both Bob left and Mary cried".

Tests:
* New in syntax-r27-test.js, which has 227 checks, each failing on r27.220:
  * the readings of "possibly", "necessarily" and "impossible" before three clauses, each reading back;
  * two clauses, "both" as before.
* Take-one-out: each of the 3 changes is caught by syntax-r27-test.js.
* No sentence in the corpus reads differently (0 of 4542), by default or with Semantic mode on.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 15: "perhaps" is no verb (r27.220)

The user:
* Of the five bugs reported with r27.215, after "a car ... it": "Proceed in order". This is the first.

Changes:
* "Mary cried, and perhaps Bob left" is two claims, the second "perhaps Bob left", as with "maybe" and "probably". It had been one claim about Mary, "cried and perhaps bob left": "perhaps", ending in -s, was taken for a verb ("perhap"), so "and perhaps Bob left" went on with Mary's verbs.
* "Bob perhaps left" says what "perhaps Bob left" says. It had been "~perhap left". So "maybe" inside a claim, as "probably" is.
* A word that ends in -s and is no plural and no verb is read as what it is: "perhaps", "always", "sometimes", "afterwards", "nowadays", "besides", "towards", "whereas", and "sideways", "upwards" and the like. So "Bob left, and besides Mary cried" is two claims.
* "Bob always sings" reads "always", then the verb, as "Bob generally sings" does. It had been "~alway sings": "always" a verb, "sings" its object. So "sometimes", "often" and "seldom".
* Not yet: "Mary cried, and sometimes Bob left" and "Mary cried, and afterwards Bob left" are each still one claim, by another route. "Afterwards" there may say what "and then" says.

Tests:
* New in syntax-r27-test.js, which has 224 checks, each failing on r27.219:
  * "perhaps", "maybe" and "probably" after "and";
  * "perhaps" inside a claim;
  * "besides";
  * "always", "sometimes", "often" and "seldom" before a verb, beside "generally".
* Take-one-out: each of the 3 changes is caught by syntax-r27-test.js.
* No sentence in the corpus reads differently (0 of 4542), by default or with Semantic mode on.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 15: "a car ... it" as one claim about some car (r27.219)

The user:
* Of the roadmap's "a car ... it": "a" (on the roadmap, after the "possibly" work). Then, of what comes next: "Proceed in order".

Changes:
* "Mary bought a car, and she loves it" is read as what it says: "There is a car that Mary bought and that Mary loves".
  * It had been one claim the check does not take apart (r27.211): its "it" can only be the car, and "she loves it" cannot be written to say so on its own.
  * The check says so: 'read with “it” as “the car”, the one it can be in this box: “There is a car that Mary bought and that Mary loves”'. Those words read back to the same claim.
* So "Mary bought a car" follows, by dropping one part under "some" (conjunction elimination under ∃), and so does "Mary loves a car".
* The same goes for "Mary bought a car and loves it" and "Mary bought a car, but she loves it" ("but" read as "and", as elsewhere). So too "Mary bought a car, and it broke", whose "it" is the next clause's subject: so "some car broke".
* This applies only where the thing is the object the first clause ends on, with a name as that clause's subject, and the pronoun is the next clause's subject or last word. "A teacher left, and Bob praised her" is one claim, as before: its "a teacher" may mean every one, some one, or one in general.
* "Mary bought a car" is taken to say that there is a car that Mary bought where a rule under "some" takes the step. Everywhere else it is read as before.
* A relative clause of two, with "and" between them, is read as two:
  * "There is a car that Mary bought and that she loves";
  * "... that Mary bought and loves";
  * "... that Mary bought and that broke";
  * "Some car that Mary bought and that Mary loves is red".
  They had been read as one clause, "Mary bought and that Mary loves _".
* Not yet: the highlighter colors no part of such a box, because the words the check reads stand in another order than the box's.
* The roadmap's entry for this is gone, now that it is built.

Tests:
* Changed: syntax-r27-test.js's check that "Mary bought a car, and she loves it" is one claim, which gave no step. Now "Mary bought a car" follows; that fails on r27.218.
* New in syntax-r27-test.js, which has 220 checks:
  * the readings, and the check's words for them reading back;
  * "and it broke";
  * a relative clause of two;
  * the steps that follow, and three that do not ("Mary hates a car", "Mary loves a car" from "Mary bought a car", "Bob bought a car").
* Take-one-out: each of the 7 changes is caught by syntax-r27-test.js.
* No sentence in the corpus reads differently (0 of 4542), by default or with Semantic mode on: none has a pronoun going back to an object so, or a relative clause of two.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 15: the app's own quotations, double where they are made (r27.218)

The user:
* Of a plural's possessive inside a single-quoted quotation ("‘the students’ books’"), which r27.217 left as is: "I think we should address this".

Changes:
* The app's own quotations are written in double quotes where they are made, rather than made double where they are shown:
  * a rule named with its words: "contraries “unhappy” and “happy”", "converses “taller than” and “shorter than”", "meaning of “-able”", "dropping a “that” clause";
  * what differs between two boxes ("“republic” and “Republic” differ in capital letters");
  * what a step would need ("once it is shown that “Socrates is a person”");
  * a part named for its whole ("Did you mean “Clark Kent” where it says “Kent”?");
  * a verdict's steps, and a typo's toast.
* So where one of the app's quotations ends no longer turns on a closing single quote, which an apostrophe looks just like. A box "The students’ books are heavy." had shown in a verdict as “The students” books are heavy.’; it now shows whole.
* A single-quoted quotation that still stands at the top level (a reader's own) closes at the first closing quote that cannot end a plural's possessive, else at the last before the next opening quote. A closing quote after an "s" and before a space can end a possessive. So "‘the students’ books’ are heavy" shows as "“the students’ books” are heavy".
* Otherwise, what is shown is as in r27.217.

Tests:
* Checks changed, each failing on r27.217, the app's own quotations double: opposites-r27-test.js (22 lines), hints-r27-test.js (10), rules-r27-ordinary-test.js (8), extended-mind-r27-test.js (7), logic-r27-basis-test.js (6), logic-r27-english-test.js (4), syntax-r27-test.js (4), locutions-r27-test.js (3), and one line each in colors-r27-inference-test.js, logic-r27-deductive-test.js, logic-r27-stress-test.js and modal-r27-test.js.
* New in syntax-r27-test.js, which has 214 checks:
  * a verdict quoting a box with a plural's possessive;
  * Derive's toast quoting a premise with a typo;
  * where a single-quoted quotation at the top closes.
* Take-one-out: each of the 20 changes is caught. Derive's toast at first was not: where it is shown, r27.217 had already made its quotation double, so its check reads the message as made.
* No sentence in the corpus reads differently (0 of 4542), by default or with Semantic mode on: the quotations changed are in what the check says of a step, not in how a box is read.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 14: the app's quotation marks, consistent (r27.217)

The user:
* Of the app's spelling and punctuation: "It should use American English spellings and punctuation at every point."
* Of a reader's own British spelling, "Quote boxes as written; only the app's own words are American": "this". The app's own words already were.
* Of the punctuation, "American spelling everywhere, with commas and periods kept outside quoted claims and words. The quotation marks themselves become consistent: curly double quotes, with single ones only inside double": "ok".

Changes:
* What the app shows has its quotation marks made consistent where it is shown:
  * straight double quotes are made curly, by where they stand: '"she" is read as "Mary"' shows as '“she” is read as “Mary”';
  * a single-quoted quotation at the top level becomes double: "‘republic’ and ‘Republic’ differ in capital letters" shows with double quotes;
  * a quotation inside another becomes single: a box "Byron wrote "She Walks in Beauty"." quoted shows its title in single quotes.
* This covers:
  * a step's tag, its tip, and the window it opens;
  * the list of every step, a step about a quoted argument included;
  * the reading chooser's head;
  * a verdict's reasons;
  * a rule instance's tag;
  * the toast a tag or Derive shows;
  * the Logic panel's descriptions;
  * the two dialogs about a reader's name.
* A rule named with its words names them in double quotes, on its tag and in the list of every step: "✓ contraries “unhappy” and “happy”". It had been single quotes, while its tip said double.
* The app's one quotation in straight single quotes, the example in "if "Hamlet" is a title, put it in quotation marks ("In 'Hamlet', ...")", is curly where it is written: it shows as “In ‘Hamlet’, ...”.
* Not changed:
  * apostrophes ("Otto's", "can't") and a reader's own straight single quotes;
  * a box's quotation mark left unclosed, or closed with none opened: it is shown as typed, and the app's own marks around it stay double. Each closing mark pairs only with an opening one of its own sort, straight or curly;
  * the boxes, and the readings the chooser offers, which are written as they would be in a box;
  * commas and periods, which stay outside a quoted claim or word.

Tests:
* Checks changed, each failing on r27.216:
  * anaphora-r27-test.js: how a step's boxes were read, in its tag's tip and the list of every step, a pronoun bound by a quantifier or a condition, and "each other";
  * logic-r27-english-test.js: an unread sentence ("most") in a step's tip, a misspelling ("republic" and "Republic") in a tag's tip, and a weak objection's verdict;
  * reading-r27-chooser-test.js: an ambiguous box's tip;
  * collab-r27-name-lease-test.js: the two dialogs about a reader's name.
* New in syntax-r27-test.js, which has 211 checks:
  * the function's own cases, and a box's unclosed quotation mark;
  * a step's tag;
  * the Logic panel's descriptions;
  * a rule instance's tag and its toast;
  * a rule named with its words, on its tag, in the list of every step, and in the window a switched-off rule's step opens;
  * a step about a quoted argument;
  * the window a typo opens;
  * the title example.
* Take-one-out: each of the 22 changes is caught, 18 of them by syntax-r27-test.js. The reading chooser's head at first was not: a slip's or a typo's own message is already curly, so its check is a typo in a box with a title in quotation marks.
* 1 sentence of 4542 in the corpus reads differently, by default and with Semantic mode on: "In Hamlet, Ophelia is mad, and she drowns.", whose note now writes its example's title in curly single quotes. What any sentence says is unchanged.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 14: each family of modal words, the most obvious reading first (r27.216)

The user:
* Of an order for each family of modal words, the most obvious first, with the step's hint pairing readings by kind: "ok".

Changes:
* "It is possible for Poe to fly" (and "impossible for", "not possible for") offers physically, metaphysically, logically, as "can" does (r27.213). It had been metaphysically, logically, physically.
* "Zombies might exist" offers:
  * "For all we know, zombies exist";
  * "It has not been established that zombies do not exist";
  * then metaphysically, logically, physically.
* "May" the same, with "Zombies are allowed to exist" before the kinds.
* "Bob could swim" offers "Bob was able to swim" and "Bob would be able to swim" first, then "for all we know", "not established", and the kinds.
* They had gone the kinds first, then what is not established, what we know, and what is allowed or what one was able to do. What each says of itself follows the same order.
* Not changed: "possibly", "necessarily", "it is possible that", "zombies are possible" and "must".
* Never asking, a step's hint paired one box's readings with another's by place: "If it is possible that zombies exist, ..." beside "Zombies might exist" matched only because both lists began with "metaphysically". Readings that say their kind are now paired by kind, wherever each list puts it. The hint is as it was: 'Written "If it is metaphysically possible that zombies exist, then physicalism is false" and "It is metaphysically possible that zombies exist", ...'.
* Said without its kind, "Mary sings; so it is possible for Mary to sing" stands by ab esse ad posse, the rule of its first reading, physically; it had been axiom T, the rule of metaphysical possibility. Each kind still follows.

Tests:
* Checks that give the orders, changed, each failing on r27.215:
  * modal-r27-test.js: "might", "may" and "could", their denials, inside an "if", and what "could" says of itself; "Mary sings; so it is possible for Mary to sing" by ab esse ad posse;
  * logic-r27-english-test.js and syntax-r27-test.js: "possible for" and "impossible for", physically first, and what each says of itself.
* New in modal-r27-test.js, which has 85 checks: a step's hint pairs "zombies are possible" with "zombies might exist" by kind.
* Take-one-out: each of the 8 changes is caught (the one for "zombies are possible" by the new check). A ninth edit, to a comment, changes nothing.
* 9 sentences in the corpus read differently, by default and with Semantic mode on, none in what it says: each "might", "may" or "possible for" offers its readings in the new order, and says them so.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 14: what "possibly" covers, asked before which kind (r27.215)

The user:
* Of "Possibly Bob left and Mary cried": "(b) [two short questions in turn, scope first and then kind], so long as each of the ten readings can be recovered by answering the two questions".

Changes:
* "Possibly Bob left and Mary cried" asks first what "possibly" covers: "Did you mean 'Possibly both Bob left and Mary cried' or 'Mary cried, and possibly Bob left'?" What stands on its own goes first (r27.193).
  * Each, written in, asks which kind, five readings: "It is metaphysically possible that both Bob left and Mary cried", ...; "Mary cried, and it is metaphysically possible that Bob left", ... Ten in all.
  * It had asked which kind alone, each reading covering both clauses.
  * So "necessarily", "not necessarily", "it is possible that", "it is necessary that", "it is impossible that" and "it is not possible that", and over "or" ("Necessarily either Bob left or Mary cried", or "Mary cried, or necessarily Bob left").
  * Not yet over three clauses or more ("Possibly Bob left, Ann sang, and Mary cried" asks which kind, as before).
  * Asked, the box is read as one claim until it is answered, and says so in the question's words; never asking, as before.
  * Never asking, the hint names the reading that gives the step: "Possibly Bob left and Mary cried; so Mary cried": 'Written "Mary cried, and possibly Bob left", the step follows by conjunction elimination.'
* A word that qualifies a whole claim, in front of one, leaves it a clause: "Mary cried, and possibly Bob left" is two claims, its second asking which kind. It had been one claim about Mary, whose verb was "cried and possibly Bob left". So "probably", "surely", "clearly", "apparently" and "necessarily".
  * Not where what follows is no clause: "Mary cried and possibly left" is Mary's two verbs, as before.
  * Not yet "perhaps": "Mary cried, and perhaps Bob left" is still one claim.
* A word that qualifies the claim, opening the box, keeps its capital there only: "Mary cried, and possibly Bob left", not "Possibly".

Tests:
* syntax-r27-test.js has 202 checks.
  * The 5 new ones fail on r27.214: the ten readings in two questions; "necessarily", "or", "it is impossible that" and "not necessarily"; the step and the hint; "and possibly Bob left"; asked when set to ask always.
  * Changed: the r27.209 check of "Possibly Bob left and Mary cried", which now asks first what "possibly" covers; its readings of each kind are checked on "Possibly both Bob left and Mary cried".
* Take-one-out: each of the 8 changes is caught.
* 0 sentences in the corpus read differently, by default or with Semantic mode on: none of its sentences has a modal word over two clauses, or a qualifying word after "and".
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 14: never asking, the hint names the words that give the step (r27.214)

The user:
* Of the "Never ask" hint naming the wording that gives the step, rather than where to switch Semantic mode on: "a, I think?".

Changes:
* Never asking, where the words as written do not give the step and another reading of them would, the check says so in the words that reading is written in, and the rule it follows by:
  * "Ravens are black; Poe is a raven; so Poe is black": 'Written "All ravens are black", the step follows by universal modus ponens.'
  * "If we lack reasons to think that Poe is black, then we can't conclude that Poe is black", against "Poe is black": 'Written "If we lack reasons to think that Poe is black, then we are not entitled to conclude that Poe is black", the step follows by modus ponens.'
  * "Poe flies; so Poe can fly": 'Written "It is physically possible for Poe to fly" or "It is logically possible for Poe to fly", the step follows by ab esse ad posse.'
* It had said: "On another reading of its words, the step follows: set Semantic mode to 'Ask where a step turns on it' in the Logic panel to choose that reading."
* Several readings that each give the step are named by rule ("written 'A' or 'B', the step follows by R; written 'C', by S").
* Where a reading rewords more than one box, or more than three readings give the step, the first is named, the most obvious, and then "as it does on other readings of its words":
  * "If it is possible that zombies exist, then physicalism is false; zombies might exist; so physicalism is false": 'Written "If it is metaphysically possible that zombies exist, then physicalism is false" and "It is metaphysically possible that zombies exist", the step follows by modus ponens, as it does on other readings of its words.'
* Where what the check says already quotes those words, the hint is not added: "The premises give 'Socrates is mortal' by universal modus ponens, but not 'Socrates must be mortal' ..." says no more.
* A reading whose words do not read back is said as the check reads it ("Read as ...").

Tests:
* syntax-r27-test.js has 197 checks.
  * Changed: the check of the hint's words, and the "Mary sings and loves Bob; so Mary sings" step ('Written "Mary sings, and Mary loves Bob", the step follows by conjunction elimination.').
* The hint's words: logic-r27-english-test.js (the weak objection's "we can't conclude", "Poe flies; so Poe can fly", "Poe can fly or swim") and modal-r27-test.js (nine steps).
* Take-one-out: each of the 5 changes is caught.
* 0 sentences in the corpus read differently, by default or with Semantic mode on: the hint is the step's, not the box's.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 14: the readings of a plain "can", the most obvious first (r27.213)

The user:
* Of offering a plain "can" in the order able, allowed, physically, metaphysically, logically: "a".

Changes:
* "Poe can fly" offers its readings in that order:
  * "Poe is able to fly";
  * "Poe is allowed to fly";
  * "It is physically possible for Poe to fly";
  * "It is metaphysically possible for Poe to fly";
  * "It is logically possible for Poe to fly".
* It had offered able, metaphysically, logically, physically, allowed.
* So "can't" ("We are not able to leave", "We are not allowed to leave", "It is not physically possible for us to leave", ...), and a reading in place in a longer box ("Mary can sing, and it is not physically possible for Bob to dance").
* What the box says of it follows the same order: '"can" may say what Poe is able to do, what Poe is allowed to do, or what is possible for Poe (physically, metaphysically or logically)'.
* Not changed: the kinds of "possible for", "possibly", "must", "might", "may" and "could", offered as before (metaphysically, logically, physically). "We can't conclude" had been in this order since r27.208.

Tests:
* Checks that give the order, changed, each failing on r27.212:
  * syntax-r27-test.js: "Poe can fly", "the tin can hit the wall", "we can conceive of zombies", and two steps that wait on "can";
  * logic-r27-english-test.js: "We can't leave", "Poe flies; so Poe can fly" (its rows too), "the ravens", "computers", "James", Otto's notebook, and two "can"s in one box;
  * logic-r27-basis-test.js ("a mere series of lights can"), extended-mind-r27-test.js ("cannot perform"), modal-r27-test.js and reading-r27-chooser-test.js (what the box says).
* Take-one-out: each of the 3 changes is caught.
* 62 sentences in the corpus read differently by default, and 63 with Semantic mode on, none in what it says: each "can" and "can't" offers the same readings, the most obvious first, and names them in that order.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 14: a pronoun's one possible referent is its referent (r27.212)

The user:
* "I'm beginning to think that if a pronoun has only one possible referent, the app should have the pronoun refer to that referent. It would be a hassle otherwise."

Changes:
* A "he", "she", "him", "his" or "her" that can be only one name or phrase in its box is read as it, and the box says so, whatever Semantic mode says.
  * It had asked whether the pronoun was someone else, where a step turned on it (r27.204, r27.205, r27.211).
  * "Bob left, and then she cried; so Bob cried" follows by conjunction elimination, "she" read as Bob. A name says nothing of whose sex it is.
  * So "The teacher left, and then she cried" (the teacher), "Despite her doubts, Mary agreed", "With his help, Bob won" and "His dog loves Bob".
  * The Mary's Room objections pass in their own words, each "she" read as Mary: modus tollens, and modus ponens.
* A noun that says whose sex it is ("the man", "the king", "the mother", "the nun") is no referent of the other pronoun.
  * "The man left, and then she cried": "she" has nothing in the box to refer to, and the box says "'she' cannot be 'the man'; name who she is". Never asking, it had been read as the man; asking, it had asked whether she was the man or someone else.
  * "The man saw the woman, and she smiled" reads "she" as the woman. It had asked which of the two she was.
* With the questions gone, so are the chooser's "Other: someone else. I will say who." row and a step's "or is 'she' someone else?".

Tests:
* syntax-r27-test.js has 197 checks.
  * The 2 new ones fail on r27.211.
  * Changed: the r27.204, r27.205 and r27.211 sections expect the pronoun read in, and said so; the r27.207 check that switching Semantic mode on asks now uses "Poe can fly".
* Checks of the pronoun questions, now read in:
  * logic-r27-basis-test.js, 15 of them, among them the Mary's Room steps;
  * anaphora-r27-test.js, extended-mind-r27-test.js ("a part of his mind": modus ponens), locutions-r27-test.js, reading-r27-chooser-test.js ("His dog loves Bob": no list opens), rules-r27-ordinary-test.js and warrant-r27-test.js.
* Take-one-out: each of the 5 changes in behavior is caught. The 10 edits that remove what can no longer be reached change nothing, and nothing catches them.
* With Semantic mode on, 93 sentences in the corpus read differently, none in what it says: each pronoun that was asked about is read in, and said so. By default, 0 do: never asking, they had been read in already. No sentence in the corpus has a noun that says whose sex it is beside the other pronoun.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 14: a pronoun whose only candidate is a phrase asks too (r27.211)

The user:
* Of asking where a pronoun goes back to a phrase, not a name ("The teacher left, and then she cried"): "ok".
* Of asking in a box with an "it" or a "they" too ("Mary bought a car, and she loves it"): "ok".

Changes:
* Where Semantic mode asks, a "he", "she", "him", "his" or "her" whose only candidate is a phrase asks as one whose candidate is a name does (r27.205).
  * "The teacher left, and then she cried; so the teacher cried" asks "Did you mean 'The teacher left, and then the teacher cried', or is 'she' someone else?". It had been read as the teacher, and said so.
  * A step that holds whoever it is stands: "so the teacher left".
  * The box is read with "the teacher" until it is answered; never asking, so, and said so, as before.
* Only where every pronoun goes back to that one: not "Mary praised Ann, and then she praised her again" ("she" Mary, "her" Ann), read as before.
* So the one name a pronoun can be, where the box has two ("Mary is kind, and she is loyal to Bob"), or a quantifier the pronoun is not ("Every student who knows Mary loves her"): Mary, or someone else.
* Not where the box is read as one claim: "A teacher left, and then she cried", as before. ("A teacher left and she cried", read as "A teacher left and cried", asks.)
* Not yet in a box with an "it" or a "they" too. "Mary bought a car, and she loves it" is read as one claim, its "it" tied to "a car", so neither reading can be written back for the box: asked, it could offer nothing. It is read with Mary, and says so, as before.

Tests:
* syntax-r27-test.js has 195 checks.
  * The new one on the phrase fails on r27.210; the one on what is kept passes on both.
* The two-pronoun case was found by the corpus check: the first build asked whether "she" and "her" were both Mary.
* Checks of the one-candidate reading, now asked:
  * logic-r27-basis-test.js: "The teacher left and she cried" is read as the teacher, and asks; "so the teacher left" follows; "A teacher left and she cried" asks; "The teacher loves her job" asks.
  * rules-r27-ordinary-test.js: "Every student who knows Mary loves her" asks; with Mary written in, universal modus ponens. So "Every student who loves Mary thinks she is smart".
  * anaphora-r27-test.js: the colors of "she cried", checked never asking.
* Take-one-out: each of the 2 changes is caught.
* 15 sentences in the corpus read differently, each a pronoun whose only candidate is one phrase or name, now asked about: "The teacher left and she cried", "The teacher loves her job", "When the dog barks, he wags his tail", "John talked the boss into hiring him".
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 14: an opening clause with no comma after it is a slip (r27.210)

The user:
* Of "If it rains the streets are wet": "Right, and this is improper grammar. We can tell them they need a comma."
* Of finding the places a comma can go: "ok".

Changes:
* An opening clause ("if", "unless", "when", "although", "because", "since", "while", "before", "after", "once", "until") with no comma after it is a grammar slip.
  * It is said whatever Semantic mode says, as slips are, and the box is not read until it is fixed.
  * "'If it rains the streets are wet.' has a grammar slip: a comma is needed after the opening clause 'if it rains' — 'If it rains, the streets are wet.'" Chosen, the fix is written in, and modus ponens follows.
  * It had been read as one claim, "if it rains" taken for a phrase saying in what view, place or time the claim holds.
* The comma goes where the clause before it and the claim after it are each a clause, and the claim opens with its subject.
  * Where two places can take it, both are offered: "If Bob sees, Mary Ann leaves" or "If Bob sees Mary, Ann leaves".
  * Not before a word that may be a verb's "-s" where another place can take it: "If Bob knows Mary loves Ann" offers only "If Bob knows, Mary loves Ann".
* Where no place can take one ("If the weather is bad"), that is what is said: the clause in front has no claim after it that the check can find; write the claim after it, set off by a comma.
  * A place is not after a word that waits for more, before a relative, or inside a "that" clause not yet whole: "If we can't conclude that some machine that passes the Turing test can think" is said to have no claim after it.
* Not a box with "then" ("If it rains then the streets are wet" is read as before), nor "once" meaning "formerly" ("Once Bob was a king").

Tests:
* syntax-r27-test.js has 193 checks.
  * The 2 new ones fail on r27.209.
* Take-one-out: each of the 3 changes is caught.
* 6 sentences in the corpus read differently, each a clause in front with no claim after it ("If physics is complete, then"): now said to have no claim after it, not to be a phrase of view, place or time. None of the corpus's sentences is a slip.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 14: "both ... and" and "either ... or" say where the parentheses are (r27.209)

The user:
* Of a comma left out after a shared opener ("Possibly Bob left and Mary cried"): "'both... and' would also cover this. We should use it here, no?"
* Of "Bob sings and Mary dances, or Ann runs": "'Either... or' and 'both... and' also take care of this: 'Either both Bob sings and Mary dances or Ann runs.' They tell us where the parentheses are: (Sings(bob) & Dances(mary)) v Runs(ann)".

Changes:
* "And" and "or" grouped two ways are offered with the whole grouped too, its correlative at its head, and no comma:
  * "Either both Bob sings and Mary dances or Ann runs";
  * "Both Bob sings and either Mary dances or Ann runs".
  * They had been "Both Bob sings and Mary dances, or Ann runs" and "Bob sings, and either Mary dances or Ann runs".
  * With more parts: "Either both A and B, C, or D"; "A, B, and either C or D".
* A modal word's readings say what it covers: "Possibly Bob left and Mary cried" offers "It is metaphysically possible that both Bob left and Mary cried", and so for the other kinds, "it has not been established", and "for all we know"; so "either ... or" for an "or".
  * So every one of them reads back, and is offered: "It has not been established that it is not the case that both Bob left and Mary cried" had not been, nor "We know that either Bob left or Mary cried".
* Not changed: which reading is read where nothing is asked. "Possibly Bob left and Mary cried" is read as covering both, as before; it does not ask whether "possibly" covers only "Bob left".

Tests:
* syntax-r27-test.js has 191 checks.
  * The 2 new ones fail on r27.208.
  * Changed: "Poe flies and Fido sings or Rex barks and Ann runs" offers "Either both Poe flies and Fido sings or both Rex barks and Ann runs".
* logic-r27-basis-test.js: "Bob sings and Mary dances or Ann runs" offers "Either both ..." and "Both ... and either ...".
* Take-one-out: each of the 2 changes is caught.
* 7 sentences in the corpus read differently, none in what it says: each "and" and "or" question offers its readings grouped by "either" and "both" at their heads.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 14: every reading of "we can't conclude", the most obvious first (r27.208)

The user:
* Of the words for the second reading of "we can't conclude that P": "I actually don't like any of these options. The option you recommend is the typical reading. But it's not the only reading. We need all of the readings, since someone can, however seldom, mean 'It is physically impossible for us to conclude that...', perhaps due to something in our brains that prevents it. You can put the most obvious suggestions at the top, going down by obviousness."

Changes:
* Where Semantic mode asks, "We can't conclude that God exists" offers every reading, the most obvious first:
  * "We are not entitled to conclude that God exists", read as "it has not been established that God exists";
  * "We are incapable of concluding that God exists";
  * "It is physically impossible for us to conclude that God exists";
  * "It is metaphysically impossible for us to conclude that God exists";
  * "It is logically impossible for us to conclude that God exists".
* It had offered the first and "It is impossible for us to conclude that God exists". With five, "Other" too.
  * So "can conclude" beside its denial: "entitled", "capable", and "possible" of each kind. So "can't infer", "can't say" and the rest.
  * Unasked, the first is read, as before.
* "We conclude that God exists" refutes "It is physically impossible for us to conclude that God exists", and the logical kind, by ab esse ad posse. It does not refute "We are incapable of concluding that God exists": one act shows no ability.
* "We are incapable of concluding that God exists" is read as the second reading, and "We are capable of concluding that God exists" as its denial. Each had been a claim of its own. Not other verbs: "Poe is capable of flying" is as it was.
* "It is impossible for us to conclude that P" asks which kind, as "impossible for" does elsewhere (r27.203). It had been held for this.

Tests:
* syntax-r27-test.js has 189 checks.
  * The 2 new ones fail on r27.207.
  * Changed: "we cannot conclude that God exists" and the "we lack reasons" step ask with five readings.
* The five readings: logic-r27-english-test.js (the Turing-test map, and the challenge; its "impossible for us" now says "physically"), modal-r27-test.js and language-r27-qualifier-test.js.
* Take-one-out: each of the 3 changes is caught.
* 26 sentences in the corpus read differently, none in what it says:
  * 24 "can't conclude" boxes offer the five readings;
  * 2 "it is possible for us to conclude that ..." boxes ask which kind.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 14: "Never ask" is the default (r27.207)

The user:
* Of making "Never ask" Semantic mode's default: "Do this. Since logic students will be using it, they'll be better with it off."

Changes:
* A map that says nothing of Semantic mode reads each box exactly as written and asks nothing. It had asked where a step turns on it.
  * So in a new map, "Bob left and then she cried; so Bob cried" follows, with "she" read as Bob, and the box says so.
  * "Poe can fly" gives no "Poe is able to fly".
  * "If we lack reasons to think that God exists, then we cannot conclude that God exists" gives no challenge, and the check says that on another reading of its words the step follows, and where to set Semantic mode.
* "Ask where a step turns on it" is now said in the map's rules, as "Always ask" is. "Never ask" is said by saying nothing.
* A map saved before this release that left the setting alone now reads as written: it had been on "Ask where a step turns on it" by default. One switched to "Always ask" or "Never ask" keeps its setting.

Tests:
* syntax-r27-test.js has 187 checks.
  * The new one fails on r27.206.
  * Changed: of the three settings, "never ask" is the default.
* modal-r27-test.js: the Logic panel shows "Never ask" chosen on a map that says nothing.
* 16 suites were written for asking where a step turns on it by default. They now say so:
  * extended-mind, language-r27-adjective, language-r27-audit, nesting, warrant and syntax set it in their rules;
  * anaphora, hints, language-r27-qualifier, locutions, logic-r27-basis, logic-r27-english, logic-r27-stress, modal, reading-r27-chooser and rules-r27-ordinary read a map that says nothing as asking, as they had it; a check of the default itself reads it as the app does.
* Take-one-out: each of the 2 changes is caught.
* With Semantic mode set, on or off, 0 sentences in the corpus read differently. By default, 163 do: each is read as written, and asks nothing.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 13: commas between clauses in the app's own wordings; "yet" without one (r27.206)

The user:
* "I just don't want the app to recommend sentences without commas for independent clauses. Others can omit them when it doesn't force an ambiguity, however, and the app should be able to parse them appropriately."

Changes:
* The readings the app offers, in "Did you mean ...?" and in the list of readings, put a comma between two clauses that an "and", "but", "or" or "yet" joins at the top of the sentence.
  * "Did you mean 'Bob left, and then Bob cried', or is 'she' someone else?". It had been "Bob left and then Bob cried".
  * So a typo's fix: "Bob left, and Mary cried".
  * A series takes its last comma: "Bob left, Mary cried, and Ann laughed".
  * Chosen, the reading is written in with its comma, and the box reads as the reading.
  * Only where the sentence reads the same with the comma.
* Not where the clauses are not independent, or share what comes first:
  * after "that", "if", "because" and the like: "It is not the case that it rains and it snows"; "If it rains, then it is wet and it is cold";
  * after a phrase or an adverb in front: "Necessarily, Bob left and Mary cried"; "Possibly Bob left and Mary cried";
  * inside "either ... or", "both ... and" or "neither ... nor": "Bob sings, and either Mary dances or Ann runs"; "Either it is raining or it is cold, and it is snowing";
  * where an "and" and an "or" both join clauses, so commas would not show which joins what: "Bob sings and Mary dances, or Ann runs";
  * between words, letters or quotations: "Bob is tall and kind"; "O and R together make an attack".
* "Yet" between two clauses without a comma joins them, as it does with one, and as "but" does.
  * "Bob left yet Mary stayed; so Mary stayed" follows by conjunction elimination. It had read the box as one claim.
  * So between two adjectives: "Bob is tall yet kind; so Bob is kind".
  * Not the "yet" of time: "Bob may yet win", "Bob has not yet left", "Bob is yet to leave", "It has yet to be shown that Fido is wise".

Tests:
* syntax-r27-test.js has 186 checks.
  * The 5 new ones fail on r27.205.
  * Changed: the r27.205 question has its comma.
* The offered wordings, with their commas:
  * reading-r27-chooser-test.js: "All ravens fly, and crows sing"; "Bob bought Mary a book, and Al cried", written in.
  * anaphora-r27-test.js: "It is cold, and the street is wet".
  * logic-r27-english-test.js: "Mary can sing, and Bob is not able to dance".
* Take-one-out: each of the 4 changes is caught.
* 0 sentences in the corpus read differently. In 36, the readings offered differ, and only by commas (76 wordings).
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 13: a pronoun after the one name asks too (r27.205)

The user:
* Of asking after the name too, the name or someone else, only where a step turns on it, reversing the rule of 2026-09-28 that "the only available referent is the referent": "ok".

Changes:
* A "he", "she", "him", "his" or "her" after the box's one name may be that name, or someone the box does not name, as one before it may (r27.204). It asks where a step turns on it: "Bob left and then she cried; so Bob cried" asks "Did you mean 'Bob left and then Bob cried', or is 'she' someone else?". It had read "she" as Bob, and the step had followed.
  * A step that holds whoever it is stands: "Bob left and then she cried; so Bob left".
  * So across "that" ("Mary said that the dog bit her", "Mary believes that she is late") and in "learning that someone never loved him".
* The box is read with the name until it is answered, as before r27.204, and before the name too ("Before Mary left, Mary called"). So "Never ask" reads it with the name, and says so, as before r27.204.
* The same pronoun's clause with the same name in two boxes is one question, read the same way in both. So the Mary's room modus ponens, "When Mary exits the room ..., she learns a new fact" and the "if" that holds it, stands.
* Where a pronoun before the name cannot be it, those after it are still read as it: "He left and Mary arrived and she smiled".
* Not before a helping verb that may be a noun: "Her will hurt Bob" is read with its noun, as before.
* Not yet where the box has an "it" or a "they" to read too ("Mary bought a car and she loves it"): there the name is read in unasked, as before, and the box says so.

Tests:
* syntax-r27-test.js has 181 checks.
  * The 2 new ones fail on r27.204.
  * Changed: never asking, "If he wins, then Bob is happy; Bob wins; so Bob is happy" follows, as before r27.204.
* Steps through a pronoun after a name, now asking, written with the name where the check is of something else: logic-r27-basis-test.js (Mary's room, "we conclude that ... she"), rules-r27-ordinary-test.js ("Bob thinks Bob will win", "Bob regrets that Bob lied"), locutions-r27-test.js and hints-r27-test.js ("Socrates ... he"), extended-mind-r27-test.js and reading-r27-chooser-test.js ("within Otto's brain", "a part of Otto's mind").
  * Each also checks that the pronoun asks: "Bob thinks he will win", "a part of his mind", "Assuming Socrates is a man, he is mortal".
* anaphora-r27-test.js: "Brown left and he cried" asks of Brown; the "Valid by" note is checked never asking.
* warrant-r27-test.js: "Ada is tall and she is kind" is read with Ada, and asks.
* Take-one-out: each of the 6 changes is caught.
* 78 sentences in the corpus read differently: 76 ask of the name where the box had said it read the pronoun as it; the 2 of r27.204 ("Before she left, Mary called"; "When she exits the room, Mary learns a new fact") are read with the name again.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 13: a pronoun before the one name it may be (r27.204)

The user:
* Of "Despite her doubts, Mary agreed" and "With his help, Bob won": "the two sentences have the same structure, so they should behave the same, however obvious one reading is".
* Of asking, with the name offered and "Other": "ok".

Changes:
* A pronoun before the box's one name may be that name, or someone the box does not name. It asks, where a step turns on it: "Did you mean 'If Bob wins, then Bob is happy', or is 'he' someone else?"
  * In the list of readings, the name's reading, then "Other: someone else. I will say who.", which opens the box.
  * So after a clause in front ("Before she left, Mary called", "If he wins, then Bob is happy", "Although she was tired, Mary agreed"), after a phrase in front ("Despite her doubts, Mary agreed", "With his help, Bob won", "In his view, Bob is right"), and with "his" or "her" before a noun ("His dog loves Bob").
  * It had been read as the name after a clause in front and after "despite", and said to have nothing to refer to after "with", "in" and the like and in "His dog loves Bob".
* Only where it may be the name. Not the subject of a clause that holds the name ("She met Mary", "He said that Bob left"), and not two in one clause, one the other's object ("Before she met her, Mary left"). Each of those has nothing in the box to refer to, as before.
* "Someone else" is read as someone the box does not name: a step that holds whoever it is stands ("Although she was tired, Mary agreed; so Mary agreed", by conjunction elimination). Never asking, the pronoun is read as written: it gives no step, and the check says another reading would.
* The r27.203 entry said "It is not physically possible for Poe to beat any player" had been read as "every player". It had kept "any player" unread; it is now read as "Poe cannot beat any player" is, "a player".

Tests:
* syntax-r27-test.js has 179 checks.
  * The 3 new ones fail on r27.203.
* reading-r27-chooser-test.js: the readings of "His dog loves Bob", then "Other: someone else. I will say who."; it fails on r27.203.
* anaphora-r27-test.js: after "despite" and "with" alike, the pronoun asks.
* logic-r27-basis-test.js: "Before she left, Mary called" keeps its pronoun when read; the box asks.
* Take-one-out: each of the 14 changes is caught.
* 2 sentences in the corpus read differently, each a pronoun before the name, now asked: "Before she left, Mary called"; "When she exits the room, Mary learns a new fact".
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 10: which kind of "possible"; "can" of five; the reductio's two "possible"s (r27.203)

The user:
* Of a reductio on "both zombies are possible and zombies are not possible" that asks which kind each "possible" is: "ok".
* Of a bare "possible" asking which kind where a step turns on it: "ok".
* Of the five readings of "can": "ok".
* Of the numbers left where words read back: "I'll go with your recommendation".

Changes:
* Two questions worded alike in one box, each asking of its own words, are two: answering one leaves the other.
  * So "If physicalism is false, then both zombies are possible and zombies are not possible; so physicalism is true" asks which kind each "possible" is. Each had kept the other from being offered, so the box was read as written and the reductio stood. But "zombies are metaphysically possible and zombies are not physically possible" is no contradiction.
  * Of one kind, the reductio stands. Of two, the check says the two differ.
* "Poe can fly" offers five readings: "Poe is able to fly", "It is metaphysically possible for Poe to fly", "It is logically possible for Poe to fly", "It is physically possible for Poe to fly", "Poe is allowed to fly"; with five, "Other" too. It had offered "It is possible for Poe to fly". So with "can't", and with "can" inside a longer box.
* "It is possible for Poe to fly", "it is impossible for Poe to fly" and "it is not possible for Poe to fly" ask which kind: metaphysically, logically or physically. They ask where a step turns on it; unanswered, each is read as written.
  * So "Poe is able to fly; so it is possible for Poe to fly" asks: it takes one step only on "physically".
* "It is not possible that Poe flies" asks which kind, as "it is impossible that Poe flies" does. As written, it denies "it is possible that Poe flies". It had been read as said of "it".
* What is, can be, of the physical and logical kinds: "Poe flies" gives "it is physically possible for Poe to fly" and "it is logically possible for Poe to fly", by ab esse ad posse. Metaphysically, it gives it by axiom T, where the map's system has it.
* Said of a kind:
  * "It is physically possible for Poe to fly or swim" says "it is physically possible for Poe to fly, or it is physically possible for Poe to swim", so disjunctive syllogism takes it, as it took "possible for" alone (r27.176).
  * "It is not physically possible for Poe to beat any player": for no player, as "Poe cannot beat any player" says. It had kept "any player" unread. (Corrected in r27.204: this line had said it had been read as every player.)
  * "It is metaphysically possible for Mary to sing and Bob cannot dance" is two claims.
* A step's readings are weighed one by one up to 64 combinations, not 32. So a "can" beside a "might" asks only what the step turns on.
* No numbers where words read back as the numbered reading does:
  * "It is not the case that either it rains, it snows, or it hails". It had been "It is not the case that (1) it rains, (2) it snows, or (3) it hails".
  * The weather's "it" may go first: "It snows, and if physics is complete, then it rains"; "It is cold, and if it rains, then it snows".
  * Before a denial in its own words, it still does not: "It does not rain, or it snows".
* Held for the user: "We are not able to conclude that God exists" is itself read both ways, so it cannot answer the question. "We can't conclude that God exists" still offers "It is impossible for us to conclude that God exists", which asks no kind.

Tests:
* syntax-r27-test.js has 176 checks.
  * The 7 new ones fail on r27.202.
  * Changed: "can" of five readings; where only "can" should ask, the other box says its kind; "Poe is able to fly; so it is possible for Poe to fly" asks.
* "Can" of five readings in extended-mind-r27-test.js, logic-r27-basis-test.js, logic-r27-english-test.js, modal-r27-test.js, reading-r27-chooser-test.js and rules-r27-ordinary-test.js.
  * logic-r27-english-test.js: "it is possible for Poe to fly or swim" and its denial ask which kind; said "physically", disjunctive syllogism. "It is possible for me to draw a red card, or ..." asks which kind of each part.
  * modal-r27-test.js: with T and 5, "Mary sings; so it is possible for Mary to sing" stands, by axiom T.
  * reading-r27-chooser-test.js: "Other" after the five readings of "can". The box said to be ambiguous is now "Bob can swim, and Mary can too": "Poe cannot beat any player" reads back.
* Take-one-out: each of the 15 changes is caught.
* 68 sentences in the corpus read differently, none in what it says:
  * 63 offer the five readings of "can" or "can't";
  * 3 "possible for" boxes ask which kind;
  * 2 lose their numbers: "It snows, and if physics is complete, then it rains"; "It is cold, and if it rains, then it snows".
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 9: "made into"; ability and the kinds of possibility; the case a rule needs (r27.202)

The user:
* Of teaching that "made X into Y" gives "made Y": "ok".
* Of ability giving physical possibility, and the kinds of possibility nesting: "yes, I want both".
* Of saying the case a rule needs with the reading a box needs for it: "ok".
* Of "set Semantic mode to ask, in the Logic panel, to choose that reading": "Shouldn't it be 'Set Semantic mode to "Ask" in the Logic panel to choose that reading'? Why the commas?"
* Of "It does not rain, it snows, or it hails": "Should it be 'Either... or...'?"

Changes:
* "Making X into Y": "Bob made the clay into a pot" gives "Bob made a pot", and "Bob made Mary into a cake" gives "Bob made a cake". It does not hold under "not". It is a rule of word meaning, under "Word meaning: modifiers".
  * So "Bob made Mary a cake; so Bob made a cake" follows on both readings, asking nothing. It had asked "Did you mean 'Bob made a cake for Mary to have' or 'Bob made Mary into a cake'?".
* "Ability gives possibility": "Poe is able to fly" gives "it is physically possible for Poe to fly" and "it is possible for Poe to fly". "Poe is not able to fly" gives neither. It is under "Word meaning: 'can' and '-able'".
* "Kinds of possibility", a group of its own in the Logic panel, on by default:
  * what is physically possible is metaphysically possible, and what is metaphysically possible is logically possible;
  * what is logically necessary is metaphysically necessary, and what is metaphysically necessary is physically necessary;
  * not the other way. The kinds had been unrelated.
  * So "Poe is able to fly; so it is logically possible for Poe to fly" takes two steps, and the check says the one between: "It is physically possible for Poe to fly".
* "It is physically possible for Poe to fly" says what "it is physically possible that Poe flies" says; so with "logically" and "metaphysically", and "necessary" and "impossible". It had been read as said of "it".
* "Everyone who is able to fly" is a person, and able to fly. So:
  * "Everyone who is able to fly is happy; Poe is a person; Poe is able to fly; so Poe is happy" follows, by universal modus ponens;
  * "Everyone who is able to fly is happy; Poe can fly; so Poe is happy" says "'Everyone who is able to fly is happy' would give 'Poe is happy' once it is shown that 'Poe is a person', with 'Poe can fly' read as 'Poe is able to fly'". It had said "once it is shown that 'Poe is a person that is able to fly'".
* The hint where a box read as written does not give the step, with Semantic mode set never to ask: "set Semantic mode to 'Ask where a step turns on it' in the Logic panel to choose that reading". It had been "set Semantic mode to ask, in the Logic panel, to choose that reading".
* A list of three or more with "or", its first part alone denied, opens with "either": "Either it does not rain, it snows, or it hails". "It does not rain, it snows" alone can say that it snows instead.

Tests:
* syntax-r27-test.js has 169 checks.
  * The 6 new ones fail on r27.201.
  * Changed: "Bob made Mary a cake; so Bob made a cake" follows; "Either ..."; the article checked on "everyone who is afraid of the dark", which is not split.
* The Logic panel's groups and rules, in logic-r27-basis-test.js, logic-r27-deductive-test.js, opposites-r27-test.js and rules-r27-ordinary-test.js: the kinds of possibility, a group of its own; ability gives possibility; making X into Y.
* modal-r27-test.js: logical necessity gives metaphysical necessity, and not the other way; it had been "one kind is not another".
* The hint's new words in three suites.
* Take-one-out: each of the 14 changes is caught.
* No sentence in the corpus reads differently.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 9: three Semantic mode settings; a step stands in one step (r27.201)

The user:
* Of Semantic mode: "I'd rather have both options available. If you want it to always ask, it does. If you want it to only ask if a step turns on it, it does. If you want it to never ask, it never asks."
* Of the mockup of the three choices: "A".
* Of "It is not the case that it rains and it snows; so it does not rain or it does not snow": "on the disambiguation 'It is not the case that it rains, and it snows', it takes two steps ... It follows, but not in one step, and there's no rule for a single-step version".
* Of "(1) It is not the case that it rains, or (2) it snows": "The numbering is not necessary."

Changes:
* Semantic mode has three settings, chosen in the Logic panel. It had been a checkbox, on or off.
  * "Always ask": whatever can be read more than one way asks which is meant, every time, as r27.184 had it. "Mary runs and Bob owns the bakery; so Bob owns the bakery" asks "Did you mean 'Mary runs, and Bob owns, the bakery' or 'Mary runs, and Bob owns the bakery'?".
  * "Ask where a step turns on it": the default, as r27.199 has it.
  * "Never ask": each box is read exactly as written, and nothing is asked.
  * A map switched off stays "Never ask"; one switched on is "Ask where a step turns on it".
* A step stands only where every reading gives it in one step. Where a reading gives it only in more, the step asks.
  * "It is not the case that it rains and it snows; so it does not rain or it does not snow" asks "Did you mean 'It is not the case that both it rains and it snows' or 'It does not rain, and it snows'?". On the second reading it takes two steps. r27.200 had let it stand.
  * So do modus ponens over "If it rains, then the ground is wet and the match is off" and the one-box reductio over "If physicalism is false, then zombies are possible and zombies are not possible". Each takes more than one step on the other grouping.
* A list whose first part alone is denied says that part in its own words, with no numbers, where what stands on its own cannot go first: "It does not rain, or it snows". It had been "(1) It is not the case that it rains, or (2) it snows". So "It does not rain, and it snows", and "It does not rain, it snows, or it hails".
* "For Mary to have" and "on Mary's behalf" are left out by dropping a modifier, as "quickly" is. r27.200 had named it conjunction elimination.
* Where a step does not follow as written but would on another reading, with Semantic mode set never to ask, the check says "set Semantic mode to ask, in the Logic panel, to choose that reading". It had said "turn on Semantic mode".

Tests:
* syntax-r27-test.js has 163 checks.
  * The 4 new ones fail on r27.200.
  * 3 changed: modus ponens and the one-box reductio over a conditional of two parts ask; the drops are named dropping a modifier.
* modal-r27-test.js: the Logic panel's three choices.
* logic-r27-basis-test.js: the denial before "and" is flagged again.
* The hint's new words in three suites.
* anaphora-r27-test.js names two boxes read the same way in a modus ponens with nothing to ask; rules-r27-ordinary-test.js: "Bob knows that Mary left and Al cried", so "Mary left and Al cried", asks.
* Take-one-out: each of the 17 changes is caught.
* 3 sentences in the corpus read differently, each a list whose first part alone is denied: "It is not the case that it rains and it snows", "It is not the case that it rains or it snows", "It is not the case that Poe flies, and he sings if it rains" ("Poe does not fly, and Poe sings if it rains").
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 8: the gaps r27.199 turned up (r27.200)

The user:
* Of the gaps r27.199 turned up: "Let's try to fix these."
* Of "the dog" after "a dog barks": "It should follow, but 'the dog' has to refer back to the premise that generated it ('A dog barks') ... What do you suggest?"

Changes:
* "Every dog that barks is hungry; some dog barks; so some dog is hungry" follows, by existential syllogism. The universal's kind may be the "some" premise's two together. So does "All dogs that bark are hungry; some dogs bark; so some dogs are hungry".
* "The dog" refers back to "some dog" as it does to "a dog" (r27.145). So "Every dog that barks is hungry; some dog barks; so the dog is hungry" follows, by universal modus ponens.
  * "A dog barks", beside the same premise and conclusion, still asks "Did you mean 'Every dog barks', 'Some dog barks', or 'Generally, a dog barks'?". Answered "Some dog barks", the step now follows.
* What is done for someone is done, by conjunction elimination, as "Poe is a black raven" gives "Poe is a raven". It does not hold under "not".
  * "Bob made a cake for Mary to have" gives "Bob made a cake".
  * "Bob bought a book on Mary's behalf" gives "Bob bought a book".
  * So "Bob made Mary a cake; so Bob made a cake" asks again: "Did you mean 'Bob made a cake for Mary to have' or 'Bob made Mary into a cake'?"
  * And "Bob made a cake for Mary; so Bob made a cake" follows on both readings, asking nothing.
* A box as written helps a step wait, but no longer keeps it from standing, since it is no reading one can choose. Where every reading one can choose gives the step, it stands. r27.199 had held each of these for the answer:
  * "Mary sings and loves Bob; so Mary loves Bob";
  * "Mary runs and Bob owns the bakery; so Bob owns the bakery";
  * "It is not the case that it rains and it snows; so it does not rain or it does not snow", by De Morgan's laws ("it does not rain", the other reading, gives the "or" too).
* The case a rule needs, where its kind has a "that", has its article: "once it is shown that 'Poe is a person that is able to fly'". It had been "Poe is person that ...".

Tests:
* syntax-r27-test.js has 159 checks.
  * The 4 new ones fail on r27.199.
  * 2 changed: "so Mary loves Bob" and "so Bob owns the bakery" follow.
* logic-r27-basis-test.js: the denial before "and" follows, by De Morgan's laws; it had been among the steps flagged with both readings.
* Take-one-out: each of the 6 changes is caught.
* No sentence in the corpus reads differently.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 8: every question asked where a step turns on it (r27.199)

The user:
* Of which rule every question follows: "(a)", ask where a step turns on it.
* Of doing it next: "ok".

Changes:
* Every question is asked only where a step turns on it, as the grouping questions have been since r27.189 and "will" since r27.198. Semantic mode had asked every question every time (r27.184). A typo or a slip of grammar is still asked every time.
  * A step stands where every reading gives it. "If Poe can fly, then Poe is a bird; Poe can fly; so Poe is a bird" stands by modus ponens, however "can" is meant; it had waited for "can" to be answered.
  * It waits for the answer where the readings differ in what the step comes to. "Poe flies; so Poe can fly" asks which "can" is meant.
  * It does not follow, and asks nothing, where no reading gives it. "Bob might win; so Bob wins".
* On each reading, a step comes to one of three things:
  * it follows;
  * it is valid but no argument, because the box only says again what it supports, denies or challenges ("only repeats", a bare denial, a bare challenge) or a premise is idle;
  * it does not follow.
  * So "We cannot conclude that God exists", a weak objection alone, asks: on one reading it is a bare challenge, on the other it does not follow. "Poe can fly; so Poe can fly" asks nothing: it only repeats on every reading.
* A step that waits asks the questions it turns on and no others: each whose answer, with the others held, changes what the step comes to. "Poe can fly; Bob might win; so it is possible for Poe to fly" asks about "can", not "might".
* Each box is read as written too, as it is where nothing is asked. "Every dog that barks is hungry; a dog barks; so the dog is hungry" follows as written, though none of "every dog", "some dog" and "generally, a dog" gives it. So it waits for the answer, as it did.
* The same question about the same words, in two boxes, is one question, answered once, whether or not a name opens the box. r27.198 had done this for "will" alone.
* While a step waits, its question is all it says. There is no hint of what the words as written would give, and no "only repeats", "only denies" or "only says that ... has not been established".
* "Bob does not think that it rains" offers "Bob thinks that it does not rain". It had offered "Bob thinks that it is not the case that it rains", which no step to "Bob thinks that it does not rain" took.
* As before:
  * a question that cannot be put, because some reading does not read back, leaves its box read as written;
  * a step with more than 32 combinations of readings asks every question.
* The Logic panel's note on Semantic mode now reads "On: whatever can be read more than one way asks which is meant, where a step turns on it." It had said "every time".

Tests:
* syntax-r27-test.js has 155 checks.
  * 4 of the 6 new ones fail on r27.198, and so does the changed one: "Bob thinks that Poe is black and Fido is white", so "Bob thinks that both Poe is black and Fido is white", had said "only repeats" and now asks.
  * The other 2 new ones hold on both: the dog step still waits, and a waiting step still says only its question.
* 7 more suites had expected a question every time, or a step held for one. Their checks now:
  * expect the step where every reading gives it;
  * ask with a conclusion the step turns on;
  * or read the question as a step that turns on it would put it.
* language-r27-qualifier-test.js expects the new neg-raising wording.
* Take-one-out: each of the 14 changes is caught.
* 3 sentences in the corpus read differently, each the neg-raising wording: "Mary does not believe that God exists", "Bob does not think that Poe is black", "Bob does not think that it rains".
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 8: a helping verb that may be a noun, where both are English; "is going to" (r27.198)

The user:
* Of reading the noun where only the noun is English, and asking where both are, under rule (a): "Sure."
* Of teaching "is going to" as the same claim as future "will": "ok."

Changes:
* Where a helping verb that is a noun too may be either, and both are English, the noun reading is offered beside the helping verb's own readings. It is said with "did" on its verb.
  * "The tin can hit the wall" offers "The tin can did hit the wall", or the tin being able, it being possible for it, or it being allowed.
  * The same holds for "might", "may" and "must" ("The new must did cost more").
  * For "will", which had asked nothing, the box offers "His last will did cost him the farm" or "His last is going to cost him the farm". It asks where a step turns on it (rule (a)).
* The noun reading is offered only where:
  * the words before the helping verb are a noun phrase with a determiner ("the tin", "his last", "Mary's");
  * the verb after it is a past spelled as its plain form ("hit", "cost", "hurt", "read").
  * "Bob can hit the wall" offers no noun. Where the noun is English, though, it is offered however unlikely: "The student can read the book" also offers "The student can did read the book".
* One clause asked about in two boxes is read the same way in both. So "If the old will cost Ann the farm, then Ann is sad; the old will cost Ann the farm; so Ann is sad" stands, by modus ponens.
* "Is going to" before a verb says what "will" says: "Bob is going to win" is "Bob will win". "Going to school" and "going to work" are left alone.
* "Did" before a past spelled as its plain form adds no tense, since that form is read with no tense: "did hit the wall" says what "hit the wall" says. So the noun's reading, "The tin can did hit the wall", is the claim that "the tin can hit the wall" makes on that reading.
* "Some may read it" is read as it was before r27.197. r27.197 had read "may" as a noun after the "the" that the quantifier reader stands in for "some".

Tests:
* syntax-r27-test.js has 149 checks.
  * The 4 new ones fail on r27.197.
  * 2 checks from r27.197 now expect "hit" for "did hit".
* Take-one-out: each of the 11 changes is caught.
* 1 sentence in the corpus reads differently: "Ada did beat" is now keyed as "Ada beat" is. 35 sentences with modals and tenses change only where intended.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 8: a helping verb that is a noun too, where only the noun is English (r27.197)

The user:
* Of "The can hit the wall": "The syntax tree checker should rule out ungrammatical options. After 'the', you need a noun phrase, so, 'The can hit the wall' has only one reading as far as I can tell."
* Of a release that reads the noun where only the noun is English: "Sure."
* Of starting with "The can hit the wall" and "Free will and determinism are compatible": "ok."

The words are "can", "will", "might", "must" and "may", and "does" (more than one doe); WordNet has each as a noun. Where only the noun is English, the syntax tree reads the noun and nothing is asked. That is so:
* just after a determiner that no noun phrase ends on:
  * "The can hit the wall" had asked "Did you mean 'The is able to hit the wall' ...?";
  * also "Her will hurt Bob", "The must fermented", "The does eat grass", "Every can is empty";
* for "does" after a number or a plural determiner: "Two does eat grass";
* after adjectives with no determiner, which are no subject of their own:
  * "Free will and determinism are compatible" is one claim of the two together. It had been two claims, "free will" and "determinism is compatible".
  * "Good will come of it" keeps its modal: "good" may be a noun.
* within a noun phrase, before what no modal takes: a past that is not also its plain form, an -s word, or another helping verb.
  * "The tin can rusted" had offered "The tin is able to rusted".
  * Also "The tin can rolls", "God's will cannot be known", "The divine will commanded it", "The king's might crushed the rebels", "Bob's will left Ann the farm", "His might did hurt them", "Our free will matters".
* at the end, just after a determiner: "Bob opened the can" had not been read, as a clause cut short.

So "Everything that hit the wall is dented; the can hit the wall; so the can is dented" follows. It had been held for the question above.

Where both readings are English, the box is read as before:
* "The tin can hit the wall": the can did it, or tin is able to;
* "His last will cost him the farm".

An emphatic "does" still folds into its verb ("Bob does eat grass"), but not after a determiner or a number ("the does eat grass").

Tests:
* syntax-r27-test.js has 145 checks; 3 of the 4 new ones fail on r27.196. The fourth, that the modals read as before, holds on both.
* Take-one-out: each of the 7 changes is caught.
* No sentence in the corpus reads differently, and neither do 24 others with "can", "will", "may" and "must" as modals.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 8: four readings of "neither ... nor ... if" (r27.196)

The user, of "Neither Poe flies nor Fido sings if it rains": "I guess if all 4 readings are possible, we should do all 4."

* "Neither Poe flies nor Fido sings if it rains" offers four readings. The condition may cover both clauses or Fido's alone, and the denial may sit inside the condition or outside it:
  * "If it rains, then neither Poe flies nor Fido sings";
  * "Both it is not the case that if it rains, then Poe flies, and it is not the case that if it rains, then Fido sings";
  * "Poe does not fly, and if it rains, then Fido does not sing";
  * "Poe does not fly, and it is not the case that if it rains, then Fido sings".
* It had offered the first, the fourth and the third. The same holds with "unless".
* "Neither Poe nor Fido flies if it rains", where the names share one verb phrase, keeps its two readings (r27.195).

Tests:
* syntax-r27-test.js has 141 checks; 2 of them now expect the four readings, and both fail on r27.195.
* Take-one-out: the one change is caught.
* No sentence in the corpus reads differently.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 8: no spliced groups; "neither" of names; a conditional is no step in a sequence (r27.195)

The user:
* Of "First it is not the case that Ann left, and then Bob cried": "That first one reads strange. I don't know what it means."
* Of dropping "First Ann laughed if Mary left, and then Bob cried": "I think so? I only see: 'If Mary left and then Bob cried, then Ann laughed.'"
* Of the reading that splices "the ground is wet, the match is off": "If so, then I agree with you."
* Of whether a list of three after "then", "iff" or "that" belongs to that word or may be read another way: "B" (both readings count).
* Of "Neither Poe nor Fido flies if it rains": "there should be only two readings ..., and it's the wide vs narrow scope of the negation."

Changes:
* "It is not the case that Ann left and then Bob cried" offers "Ann did not leave, and then Bob cried". It had offered "First it is not the case that Ann left, and then Bob cried".
* "Ann laughed if Mary left and then Bob cried" asks nothing: the sequence is the condition. A conditional is no step in a sequence, so "first Ann laughed if Mary left, and then Bob cried" is no reading. The same holds with "unless".
* Parts a list joins with commas alone are no group of their own.
  * "If it rains, then the ground is wet, the match is off, and the roads close" no longer offers "The roads close, and if it rains, then both the ground is wet and the match is off". Its "then" would have taken in "the ground is wet, the match is off", two claims spliced with a comma.
  * The same holds after "iff". "A and B and C" keeps that reading.
  * In a that-clause: "Mary knows that Poe flies, Fido sings, and Rex barks" offers "Fido sings, Rex barks, and Mary knows that Poe flies". It had offered "Rex barks, and Mary knows that Poe flies, Fido sings", the same splice inside the that-clause. Where that wording would not read back, the list is numbered.
* A list after "then" or "iff" whose first part is a that-clause may lie wholly inside that clause:
  * "If it rains, then Mary knows that Poe flies, that Fido sings, and that Rex barks";
  * "S knows that p iff S believes that p, p is true, and S is justified" offers S believing all three, said as two conditionals.
* "Neither Poe nor Fido flies if it rains" offers the denial's two scopes, where it had asked nothing:
  * "If it rains, then neither Poe nor Fido flies";
  * "Both it is not the case that if it rains, then Poe flies, and it is not the case that if it rains, then Fido flies".
  * Each name takes its own verb ("the dogs fly", "Fido flies"). "Both Poe and Fido fly if it rains" still asks nothing.

Tests:
* syntax-r27-test.js has 141 checks.
  * The 3 new ones fail on r27.194.
  * 3 checks in it and 3 in logic-r27-basis-test.js now expect the new readings.
* Take-one-out: each of the 9 changes is caught.
* 5 sentences in the corpus read differently:
  * the two sequences in a condition, which no longer ask;
  * the denial with "and then", with its new wording;
  * "If Bob sings, then Mary dances, Ann runs, and Tom walks", without the spliced group;
  * "Bob believes A, B, and C", whose other reading is now numbered.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 7: a preposition that opens a sentence is no name (r27.194)

The user, of "With his help, Bob won" read as "with With's help, Bob won": "You can just do it here."

* A capitalized preposition at the start of a sentence is no name. "With his help, Bob won" and "Despite her doubts, Mary agreed" had read "his" and "her" as "With" and "Despite", a name the claim seemed to give.
* After "despite" or "in spite of", the pronoun is the one name the claim gives, as after "although": "Despite her doubts, Mary agreed" is about Mary's doubts, as "After his talk, Bob left" is about Bob's talk.
* After "with" or "without", the pronoun asks who it is, as one before a name does: "his help" may be someone else's.

Tests:
* anaphora-r27-test.js has 117 checks; the new one fails on r27.193.
* Take-one-out: each of the 2 changes is caught.
* No sentence in the corpus reads differently.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 7: readings without numbers; three readings of "neither ... if" (r27.193)

The user, of "(1) If it rains, then the ground is wet, and (2) the match is off": "I don't mind numbered readings, and it would be good for the app to be able to recognize them. I think both should be allowed, but the second one ('The match is off, and if...') should be the default disambiguation instead of the numbered version"; of "Poe flies, and if it rains, then Fido sings" and "Mary left, and then, if it rained, Bob cried": "ok"; of "Neither Poe flies nor Fido sings if it rains": "Another reading is 'If it rains, then neither Poe flies nor Fido sings.' So, there's 3 readings, and each of them need to be available for the user to select between."

* A question offers its readings without numbers where English has words for them: what stands on its own first, then what a condition, a denial or a sequence takes in.
  * "If it rains, then the ground is wet and the match is off" offers "The match is off, and if it rains, then the ground is wet".
  * "Poe flies and Fido sings if it rains" offers "Poe flies, and if it rains, then Fido sings". "It is not the case that Poe flies and Fido sings" offers "Fido sings, and it is not the case that Poe flies".
  * With "and then": "First it is not the case that Ann left, and then Bob cried"; "Mary left, and then, if it rained, Bob cried".
  * Each is offered only where it reads as the numbered one did. Otherwise the numbered one stays:
    * where a clause with a pronoun would be put first, ahead of what it points back to ("it sings, and if the raven is black, ...");
    * for the whole of a list of three after "then";
    * for the readings of "A iff B, and C", since "iff" has no place in front of a clause.
  * Numbered readings are still read when written. A numbered list at the start of a box now ends at ", iff", as one after "if" ends at "then".
* "Neither Poe flies nor Fido sings if it rains" offers three readings:
  * "If it rains, then neither Poe flies nor Fido sings";
  * "Poe does not fly, and it is not the case that if it rains, then Fido sings";
  * "Poe does not fly, and if it rains, then Fido does not sing".
  * It had offered "Neither (Poe flies nor Fido sings if it rains)", which did not read back.
* The last brackets in offered readings are gone:
  * "S knows that p iff S believes that p, p is true, and S is justified" offers "(1) S believes that p, (2) p is true, and (3) S is justified, iff S knows that p". Where the "iff" takes in only part of the list, it offers the two directions as two conditionals. It had offered "(S knows that p) iff ...".
  * The weather reading is "It is cold if both the street is wet and the sky is grey".
  * A relative clause's "or" reads "a bird that is either black, white, or grey".
* Two questions that had nothing real to ask now ask nothing:
  * "Both Poe and Fido fly if it rains" joins names, not clauses. It had offered "(1) Poe, and (2) Fido fly if it rains".
  * "It is not the case that we can't conclude that God exists from 'Everything has a cause' and 'There is no infinite regress'": the "and" joins the quoted claims after "from". It had offered "'There is no infinite regress', and it is not the case that ...".
* "Poe flies, Rex barks, and if it rains, then Fido sings" is a list of three. "Poe flies, Rex barks" had been read as one clause, "poe flies rex barks".

Tests:
* syntax-r27-test.js has 138 checks.
  * 11 are new, and 10 of them fail on r27.192. The eleventh, "numbered readings are still read when written", holds on both.
  * 4 checks in it, 3 in logic-r27-basis-test.js, and 1 each in anaphora-r27-test.js and reading-r27-chooser-test.js now expect the new wordings.
* Take-one-out: each of the 21 changes is caught.
* 31 sentences in the corpus read differently. 30 offer the new wordings, each the same claim as before. The God-exists sentence no longer asks, and is read as the denial of its "we can't conclude".
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 7: no brackets in what a question offers (r27.192)

The user, of "Mary knows that (Poe flies, Fido sings, and Rex barks)": "We should never offer paraphrases with parentheses. It should be 'Mary knows that Poe flies, that Fido sings, and that Rex barks.'"; of "Mary believes that (Ann left and then Bob cried)": "What's the most natural paraphrase without parentheses?"

* "Mary knows that Poe flies, Fido sings, and Rex barks" offers "Mary knows that Poe flies, that Fido sings, and that Rex barks" for all of it known. So "Bob believes that A, that B, and that C".
* "Mary believes that Ann left and then Bob cried" offers "Mary believes that first Ann left and then Bob cried" for all of it believed.
  * Each had been offered in brackets (r27.190).
* So inside a that-clause, a "that" English may leave out, before a name, a pronoun or a determiner, is left out of what is said, and "first" before an "and then" only groups, as "both ... and" does (r27.189).
  * "Knows that Poe flies and that Fido sings" says what "knows that Poe flies and Fido sings" says.
  * "And that dog barks" keeps its "that", which may be the dog's.
* The bare-challenge hint, where its example must group its claim, groups it with "both ... and" ("If we lack reasons to think that both Poe is black and Fido is white, then …"), "either ... or" or "it is the case that". It had used brackets.

Tests:
* syntax-r27-test.js has 127 checks; the 2 new ones and the r27.190 check of the readings, now without brackets, fail on r27.191.
* Take-one-out: each of the 5 changes is caught.
* 8 sentences in the corpus read differently: the two readings above, and six whose that-clause leaves out a "that" English may leave out ("... conclude that Mary is late and that she is tired", "the evidence that we have"), each the same claim as before.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 7: the letter "A" at the start of a that-clause is no article (r27.191)

The user: "Do this task here: Fix sentence letter 'A' read as the article 'a'".

* "Bob believes that A, B, and C" had been read as "Bob believes that B and C". At the start of the that-clause "A" loses its capital (a capital that begins a clause says nothing), and with the commas set aside, "A, B" looked like "a B", an article and its noun.
  * So "Bob believes that B and C" had been taken to restate it.
  * So for "Bob believes A, B, and C", "Bob denies that A, B, and C", "that An, Bo, and Cy left" (the name "An"), and "believes that A implies B", which had been read as "believes that implies B".
* An "a" or "an" is no article before a comma, which no article stands before, nor before a verb in -s ("implies", "entails"). "Believes that a raven is black" and "believes a lie" still drop theirs.

Tests:
* syntax-r27-test.js has 125 checks; the 2 new ones fail on r27.190.
* Take-one-out: each of the 2 changes is caught.
* 1 sentence in the corpus reads differently: "Bob believes A, B, and C", now with its "A".
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 7: a list, and "and then", inside a that-clause ask too (r27.190)

The user, of making a list inside a that-clause and "and then" inside one ask as r27.189's questions do: "Yes".

* "Mary knows that Poe flies, Fido sings, and Rex barks" asks, where a step turns on it: "Rex barks, and Mary knows that Poe flies, Fido sings", or "Mary knows that (Poe flies, Fido sings, and Rex barks)". It had offered the first only, and asked nothing.
* "Mary believes that Ann left and then Bob cried" asks too: "First Mary believes that Ann left, and then Bob cried", or "Mary believes that (Ann left and then Bob cried)". It had been read with all of it believed, and nothing asked.
  * So "Bob cried" from it asks: it follows on the first reading and not the second.
* Elsewhere each is read as before, all of it in the that-clause.
* "First A, and then B" is the sequence of the two, split at the "and then" that pairs with "first", where the words would not otherwise be read so: "First Mary believes that Ann left, and then Bob cried" had been read with the that-clause taking in the rest.

Tests:
* syntax-r27-test.js has 123 checks; the 3 new ones fail on r27.189. The r27.189 check of boxes that ask nothing no longer lists "Mary believes that Ann left and then Bob cried".
* Take-one-out: each of the 2 changes is caught.
* 2 sentences in the corpus read differently: "Bob believes A, B, and C" and "Mary believes that Ann left and then Bob cried", each read as before, its question added.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 7: "if …, then B and C" and "thinks that B and C" ask where a step turns on them (r27.189)

The user, of "If it rains, then the ground is wet and the match is off" and "Bob thinks that Poe is black and Fido is white": "these are ambiguous because of a lack of commas and 'both... and' structure"; of the comma: "This would need to be disambiguated"; of when to ask: "It depends on whether validity turns on the interpretation. If not, then we can go with the split. If so, even if it's the most unusual case, then we disambiguate absolutely everything."

* "If it rains, then the ground is wet and the match is off" offers both groupings, as it did with a comma before "and": "If it rains, then both the ground is wet and the match is off" or "(1) If it rains, then the ground is wet, and (2) the match is off". So with "or", and with three or more joined by "and" alone.
  * Only where "and" joins clauses: not "wet and slippery", "black and flies", or "then both … and …".
* "Bob thinks that Poe is black and Fido is white", with its comma or without, offers "Fido is white, and Bob thinks that Poe is black" or "Bob thinks that both Poe is black and Fido is white". It had offered the first only, with the comma, and asked nothing.
  * Not before "that" again ("and that Fido is white" is thought too), before "then" ("Ann left and then Bob cried" stays in the words), after "both", where the clause before "and" is not whole ("thinks that Poe and Fido are black"), or in a list ("believes A, B, and C", flagged as before).
* Each asks only where a step turns on it. A step that follows on every reading stands, unasked; one that follows on none does not follow, unasked; one that follows on some waits for the answer.
  * "If it rains, then the roads close and the schools close" and "It rains" give "The roads close and the schools close" by modus ponens.
  * "If physicalism is false, then zombies are possible and zombies are not possible" still gives "Physicalism is true" (r27.181): on the other reading it follows in two steps.
  * "If it rains, then the ground is wet and the match is off", so "the match is off": asked.
  * A reading gives the step where its conclusion follows in one step, from the parts of a premise that joins two, in two steps, or by the connectives alone, with a step of its own between simple claims counted too ("Bob knows that Mary left" gives "Mary left").
* Elsewhere the box is read as before: "then" over all that follows it, the that-clause over all that follows "that". With the comma, "if …, then B, and C" asks as before, read no way meanwhile.
* "Bob thinks that both Poe is black and Fido is white" says what "Bob thinks that Poe is black and Fido is white" says: "both" (or "either" before "or") after "that" only groups, as brackets do.

Tests:
* syntax-r27-test.js has 120 checks; 4 of the 5 new ones fail on r27.188. The check of "the raven" said twice counts the box's own questions, not one asked where a step turns on it.
* logic-r27-english-test.js: in the stress corpus, "If it rains, then the ground is wet and the match is off" is ambiguous; it had been read with no note.
* Take-one-out: each of the 12 changes is caught.
* 27 sentences in the corpus read differently: each is read as before, its question added ("If physics is complete, then it rains and it snows", "Mary knows that Bob can swim, and Sue can swim", "If Bob sings, then Mary dances and Ann runs and Tom walks").
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 6: adverbs joined, dropped one at a time; commas with an adverb (r27.188)

The user, of "Mary quickly and quietly left the room": "Isn't this two claims? She left the room quickly, and she left the room quietly? I.e., from that sentence, I can infer that she left the room quickly". Of "Bob washes and carefully dries the dishes": "This can be solved with commas. 'Bob washes, and carefully dries, the dishes' means 'the dishes' goes with both verbs".

* "Mary quickly and quietly left the room" gives "Mary quickly left the room", "Mary quietly left the room" and "Mary left the room", by dropping a modifier. Adverbs joined by "and" each say how she left, and either may be left out, with its "and".
  * It stays one claim, about one leaving. "Mary quickly left the room" and "Mary quietly left the room" do not give it back: she may have left twice, once each way.
  * Not "or": "quickly or quietly" gives neither. Not under "not".
* "Bob washes, and carefully dries, the dishes": the dishes go with both verbs, as the commas say. "Mary washes, and dries, the dishes" had been read so; with the adverb, the verbs had not been read apart, each part taken to begin with its verb.
  * Without the commas, which is meant is asked, as before: "Did you mean 'Bob washes, and carefully dries, the dishes' or 'Bob washes, and Bob carefully dries the dishes'?"
* A past after its adverbs keeps its "did": "Bob quickly cried" is in the past, as "Bob cried" is. It had been read without it, so "Bob left and quickly cried" did not give "Bob quickly cried".

Tests:
* rules-r27-ordinary-test.js has 170 checks; the new one fails on r27.187.
* syntax-r27-test.js has 115 checks; the new one fails on r27.187. The r27.187 check now has "Mary quickly and quietly left the room" in the past.
* Take-one-out: each of the 6 changes is caught.
* No sentence of the corpus reads differently.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 6: the syntax tree, stage two begins: a verb group with no subject is no clause (r27.187)

The user, of the older pattern tests: "Which older pattern tests can we safely replace with the syntax tree's decisions?"; "I have a feeling all these ad hoc fixes can be fixed with the syntax tree"; of starting stage two: "Sure".

* The clause test, set beside the tree on every fragment it was asked about while the corpus was read (1,888):
  * They agree on 1,401.
  * The tree cannot tell on 404.
  * They differ on 83, the tree right on about half.
  * Where the tree finds a verb group with nothing before it that could be its subject, it was right every time. That decision is the tree's now: "quickly left the room", "is laid out", "happily sings" begin no clause. The older tests had taken the first word for a subject.
  * Where the tree reads the words as one noun phrase, it was wrong on short clauses whose verb could be a noun: "Mary washes", "water boils", "a student cheats". The older test keeps that decision for now.
* The tree:
  * Adverbs joined by "and" or "or" before a verb are one manner inside its verb group: "Mary quickly and quietly left the room" is one claim, said of Mary. It had been read as one claim with nothing inside it used.
  * A word in -s with an object after it is a verb, as a past with one is: "dries the dishes". Not before "that", a name or a letter: "rooms A, B, and C".
* So:
  * "Bob arrived and quickly left the room" is two claims. It had been one.
  * "Bob washes and carefully dries the dishes" asks whether "the dishes" goes with "washes" too, as "Mary washes and dries the dishes" does. "Carefully" had been read as a subject.
  * "Bob carefully washes and dries the dishes" asks the same. The shared-object check takes a verb with an adverb before it as a verb.
  * Joined past verbs may open with an adverb: "left and quickly cried".
* The main-verb finder (claimMainVerbIndex) is no drop-in: it finds a helping verb or "is", not the main verb ("Mary thinks that Poe is black": "is", where the tree has "thinks"). Its callers are for later steps, one at a time.

Tests:
* syntax-r27-test.js has 114 checks; the new one, of six clause tests and five sentences, fails on r27.186.
* Take-one-out: each of the 6 changes is caught.
* 11 sentences in the corpus read differently. "Ctrl+Enter on a weak rebuttal adds a weak objection" has its subject whole; "When the dog barks, he wags his tail" is flagged as other "when" sentences are. The rest are labels of the app's own, read no better or worse.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 6: the bare-challenge hint offers "we are not entitled to conclude" (r27.186)

The user, of the example premise the bare-challenge hint offers, "we are not entitled to conclude" in place of "we can't conclude": "Yes".

* A weak objection that only says its box has not been established is a bare challenge. The hint now offers premises that argue it: "If we lack reasons to think that Poe is black, then we are not entitled to conclude that Poe is black" and "We lack reasons to think that Poe is black".
  * It had offered "we can't conclude". With Semantic mode on, those premises asked which "can't" is meant (r27.184). With it off, "we can't conclude" is not "not established", so no premises were offered.
  * "Not entitled to conclude" has one reading. The premises are offered in either mode, and written in, the challenge follows.
* With Semantic mode off, a box with a generic is offered premises too: "ravens are black", read as written, asks nothing, and its note no longer keeps the offer back.
* The verdict's own explanation still says "we can't conclude that … from …". It is the checker's prose, not a premise to be written in.

Tests:
* logic-r27-basis-test.js: the offer says "we are not entitled to conclude" and passes, with Semantic mode on and off, and for "ravens are black" off. Three checks fail on r27.185.
* Take-one-out: each of the 2 changes is caught.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 3: an adverb before a verb is no verb (r27.185)

The user, of "Some ravens fly and crows generally sing": "Adding 'generally' in front of 'crows sing' doesn't seem to turn two claims ('Some ravens fly AND crows sing') into one". It does not; the checker had made it one.

* The check for an object two verbs may share ("Mary washes and dries the dishes") took the first word of the last part of an "and" for its verb. So in "Ravens fly and dogs generally bark" it took "generally" for a verb, and "bark" for what "fly" might take too. The box was read as one claim, and it asked whether "bark" went with "fly". So for "Mary sings and generally dances", "Poe flies and Bob apparently sings", and "typically", "normally". "Usually", "often" and "always" had passed only because the checker knows them as short words of their own.
* An adverb before the verb is now passed over, and the verb after it is the verb:
  * "Ravens fly and dogs generally bark": two claims, the second "generally, dogs bark".
  * "Mary sings and generally dances": two claims.
  * "Mary sings and generally dances the tango" asks whether "the tango" goes with "sings" too (it had asked whether "dances the tango" went with "generally").
* So "crows" in "Ravens fly and crows sing" and "Some ravens fly and crows sing" is asked about with Semantic mode on (r27.184): its reading in general, "… and crows generally sing", now reads back as two claims, and can be offered. It had not been asked.

Tests:
* syntax-r27-test.js has 113 checks; the new one, of four boxes, fails on r27.184.
* reading-r27-chooser-test.js: "Ravens fly and crows sing" now offers the four readings of "crows" after those of "ravens", and "Some ravens fly and crows sing" asks of "crows".
* Take-one-out: the change is caught.
* No sentence of the corpus reads differently. Of its 566 questions, 65 still cannot be offered (66 had not), most a plural with a pronoun after it ("Black ravens fly and they caw").
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 3: Semantic mode (r27.184)

The user, of a semantic mode: "Every. Any time there is a semantic ambiguity, this thing triggers". Off, "it relies exactly on the content of what was written": "Poe can fly" no longer counts as "Poe is able to fly" ("That's right"), and "We can't conclude that P" no longer counts as "P has not been established" ("Correct"). On by default: "Sure". The mockup put it first in the Logic panel.

* "Semantic mode" is the first row of the Logic panel, in bold, with "On: whatever can be read more than one way asks which is meant, every time. Off: each box is read exactly as written, and nothing is asked." It is on unless a map switches it off. It takes the place of "Ask which modality is meant" (r27.175), which is gone.
* On, every question of two or more readings is asked, every time, and its step waits for the answer: a generic ("Ravens are black"), "a student" after "if", "can", "can't conclude", "must", "might", "necessarily", "possible", "for Mary", an object two verbs share ("Mary sings and loves Bob"), the past or the present after "would". It is asked where every reading gives the step too.
  * A question is asked only where each of its readings can be written into the box and read back (r27.166). Else the box is read as it was, and said to be ambiguous where the step does not follow. "Some ravens fly and crows sing" does not ask about "crows": "crows generally sing" there would make the whole box one claim.
  * A bare plural after a verb ("the same role as non-occurrent beliefs") is asked where the step turns on it, with the boxes' own questions, all at once.
* Off, nothing is asked, and each box is read as written:
  * "Poe can fly" is one claim, "can" a word of it, not "Poe is able to fly"; "Poe can't fly" is its denial. Its objects are as the reading has them: "Poe can not beat any player" denies "Poe can beat a player", not "Poe can beat any player".
  * "We can't conclude that P" is not "P has not been established", so as a challenge it does not follow. "We can conclude that any machine …" beside it is its denial, "any" read as "every", as it is where nothing is asked of it.
  * "Necessarily" beside "it is necessary that", "possibly" beside "it is possible that": one family of words; where the step follows on every kind, it follows. Not "might", "may", "could" or "must" beside them. "Zombies might exist" and "if it is possible that zombies exist, …" are, as written, two claims.
  * Where another reading would give the step, the check says so: "On another reading of its words, the step follows: turn on Semantic mode in the Logic panel to choose that reading."
  * A typo, a slip of grammar, or a word with nothing to point to is said either way.
* The bare-challenge hint still offers "If we lack reasons to think that Poe is black, then we can't conclude that Poe is black". With Semantic mode on, those premises ask which "can't" is meant; off, they are not offered, since "we can't conclude" would not challenge.

Tests:
* modal-r27-test.js: section 8 is now "Semantic mode", 15 checks: on, every case asks; off, as written, with the hint; the panel; the switch. Sections 7, 9 and 10 read their steps as written where a generic or a modal word is not what they check.
* 16 other suites changed: anaphora, colors (as written throughout), extended-mind, hints, language-qualifier, locutions, logic-basis, logic-english, logic-stress, named-claims, opposites, premise-links, reading-chooser, reference-arguments, rules-ordinary, syntax. Checks of what the words give now run with Semantic mode off; checks of questions expect them every time.
* logic-r27-stress-test.js caught one unsound step on the way: off, "If Poe can not beat any player, then Poe is weak" and "Poe is not weak" had given "Poe can beat any player" by modus tollens. The claim is now built from its reading, which takes "any" after "not" as "a".
* Take-one-out: each of the 22 changes in code is caught; the 23rd changes a comment.
* With Semantic mode on, no sentence of the corpus reads differently: only whether it asks has changed. Off, 85 of 4542 read differently, each with "can", "can't" or "cannot".
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 2: what has been established, and what we know: two readings (r27.183)

The user, of "it has been established that …" and "we know that …": "I think these are two meanings that should be offered as disambiguations".

* Every modal question offers what we know beside what has been established:
  * "Zombies are possible": "… “It has not been established that zombies do not exist”, or “For all we know, zombies exist”?"
  * "Zombies are impossible": "… “It has been established that zombies do not exist”, or “We know that zombies do not exist”?"
  * "Necessarily, God exists": "… or “We know that God exists”?"; "God does not necessarily exist": "… or “We do not know that God exists”?"
  * "Poe must be black": "… “We know that Poe is black”, or “Poe is required to be black”?"
  * "Poe might fly", "may", "could": "… or “For all we know, Poe flies”"; "could not": "We know that Poe does not fly".
* "For all we know, P" is read as "we do not know that not P": one claim. Inside a longer box it is written that way, where "for all we know" set off by commas does not always read back: "If we do not know that zombies do not exist, then physicalism is false".
* In a step with a modal word, or with "for all we know", "we know that P" is read as the denial of "we do not know that P". Beside that denial it already was (r27.100). So "We know that zombies do not exist" denies "For all we know, zombies exist".
* Each note says so: "… metaphysical, logical, physical, what has been established, or what we know".
* With "Ask which modality is meant" off, "Zombies are impossible" still denies "Zombies are possible", as written. The user: "With semantic mode off, it would count; with it on, both 'impossible' and 'possible' would need to be disambiguated".

Tests:
* modal-r27-test.js has 81 checks. Its checks of the questions now expect the new reading. Section 11 is new: three checks, two of which fail on r27.182; the third, that "zombies are impossible" denies "zombies are possible" with the switch off, passes there too.
* language-r27-qualifier-test.js and hints-r27-test.js: their questions now end with what we know.
* Take-one-out: each of the 11 changes is caught.
* 76 sentences in the corpus read differently, each with a modal word, each now offering what we know.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 2: "could" as "would be able to" (r27.182)

The user, of "could" as what one would be able to do: "Sure, let's add it".

* "A machine could pass the Turing test" offers "A machine would be able to pass the Turing test" too, beside "A machine was able to pass the Turing test": what one would be able to do is the "could" of a present-tense argument. "Could not": "would not be able to".
* Only where "could" is the whole box. Inside a longer box "would" makes the whole a what-if claim ("If it rains, Poe would be able to fly"), which says more than the clause. There "could" offers what it did.
* "Zombies could exist" offers "Zombies would be able to exist" too. It is odd of zombies, but grammatical; "Other" is there for none of these.
* The note says so: "… what one was able to do, or what one would be able to do".

Tests:
* modal-r27-test.js has 78 checks. Its checks of "could" now expect the new reading, and two new checks have it where "could" is the whole box and not inside an "if", and the note. Three fail on r27.181.
* Take-one-out: each of the 2 changes is caught.
* No sentence in the corpus reads differently.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 2: a reductio in one box (r27.181)

The user, of "If physicalism is false, then zombies are possible and zombies are not possible", a reductio in one box: "Sure".

* "If not P, then Q and not Q" gives P by reductio, as "if not P, then Q" and "if not P, then not Q" do: "If physicalism is false, then zombies are metaphysically possible and zombies are not metaphysically possible" gives "Physicalism is true". It had been "? not recognized".
* "If P, then Q and not Q" gives "not P": "If God exists, then evil is an illusion and evil is not an illusion" gives "God does not exist".
* Any two parts of the "and" that deny each other will do. "If God exists, then evil is an illusion and evil is real" gives nothing, as the two-premise reductio does not.

Tests:
* logic-r27-english-test.js: its table of rules has three new rows, two of which fail on r27.180; the third, that a non-contradiction gives nothing, passes there too.
* Take-one-out: the change is caught.
* No sentence in the corpus reads differently.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 2: "might", "may" and "could" ask which is meant (r27.180)

The user, of "must", "might", "may" and "could": "However many readings are possible. If there are too many, we can give the option 'Other', which would encourage the user to rewrite it to avoid the ambiguity".

* "Poe might be black" asks: "Did you mean “It is metaphysically possible that Poe is black”, “It is logically possible that Poe is black”, “It is physically possible that Poe is black”, or “It has not been established that Poe is not black”?" These are "possibly"'s readings, in its order, so a step's "might" and "possibly" are answered together, kind for kind.
* "May" asks the same, and what is allowed: "… or “Poe is allowed to fly”?"
* "Could" asks the same, and what one was able to do: "… or “Poe was able to fly”?"
* Denied:
  * "might not" and "may not" are possible that not, "It is metaphysically possible that Poe does not fly" … "It has not been established that Poe flies". "May not" is also not allowed, "Poe is not allowed to fly".
  * "could not" is not possible, "It is not metaphysically possible that Poe flies" … "It has been established that Poe does not fly", and not able, "Poe was not able to fly".
  * "Might not" and "may not" are no longer said to be unread: only that they do not deny "might" and "may".
* Each question with five readings ends with "Other" (r27.179).
* It is asked as "possibly" is (r27.175). With "Ask which modality is meant" off, "If zombies could exist, then physicalism is false" and "Zombies could exist" give modus ponens. So does "Zombies might exist" beside "If it is possible that zombies exist, …": as written, two claims; on every kind, one.
* Not "could choose not to", which "would" and "could" read as duals (r27.112). Not yet a quantifier's "might" ("someone might fly"), nor a "might" over an "or" or an "and" of verbs.

Tests:
* modal-r27-test.js has 76 checks; section 10 is new, and its four checks fail on r27.179.
* Take-one-out: each of the 3 changes is caught.
* 4 sentences in the corpus read differently, each with "might" or "may", each now asking which is meant.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 2: "must" asks which is meant; "Other" (r27.179)

The user, of "must", "might", "may" and "could": "However many readings are possible. If there are too many, we can give the option 'Other', which would encourage the user to rewrite it to avoid the ambiguity". The mockup asked of "If Poe is a raven, then Poe must be black", with six readings and "Other".

* "Poe must be black" asks which "must" is meant: "Did you mean “Poe is black”, “It is metaphysically necessary that Poe is black”, “It is logically necessary that Poe is black”, “It is physically necessary that Poe is black”, “It has been established that Poe is black”, or “Poe is required to be black”?"
  * The first reading is what follows: "must" marking a conclusion. It is never taken for the user. Taken as what follows unasked, "must" is a modal step (the user, 2026-10-13).
* "If Poe is a raven, then Poe must be black" asks of the whole, as the mockup had it:
  * “If Poe is a raven, then Poe is black”;
  * “It is logically necessary that if Poe is a raven, then Poe is black”;
  * “If Poe is a raven, then it is metaphysically necessary that Poe is black”, and so logically and physically;
  * “If Poe is a raven, then Poe is required to be black”.
  * "If you are a citizen, you must vote" is asked so too, each reading with "then".
* Each reading is in the box's words: "Poe must not fly", "Poe does not fly" … "Poe is required not to fly"; "the ravens are black"; "there is a cause".
* It is asked as "possibly" is (r27.175):
  * with "Ask which modality is meant" on, every time;
  * off, where the answer decides the step. "All men are mortal" and "Socrates is a man", so "Socrates must be mortal", asks: what follows gives the step, necessity does not. "Must" in both boxes of a modus ponens follows as written.
  * Unanswered, "must" is read as it was (r27.97).
* "Must not" is no longer said to be unread: only that it does not deny "must".
* "Other": a question of five readings or more ends with "Other: none of these. I will reword the box myself." Choosing it closes the list and opens the box. It is set off by a dashed line, in italics, as in the mockup.
* Not yet:
  * a quantifier's "must", "all ravens must be black", which may be said of each or of the whole;
  * "it must be that …";
  * "must" over an "or" or an "and" of verbs, "must fly or swim";
  * "might", "may" and "could".
* Where "must" is not asked, the hint is as it was: "The premises give “Some Greeks are mortal” by existential syllogism, but not “Some Greeks must be mortal”".

Tests:
* modal-r27-test.js has 72 checks. Section 9 is new: six checks of "must", four of which fail on r27.178. The two that pass there are that a quantifier's "must" asks nothing yet, and that each reading, written in, is read as it says.
* reading-r27-chooser-test.js has 41 checks; one is new, of "Other" (after six readings of "must", not after three of "can"), and it fails on r27.178.
* hints-r27-test.js and locutions-r27-test.js: their checks of "must" now expect the question where the answer decides the step. Where it is not asked ("some Greeks", "it must be", "all men must"), they expect what they did.
* Take-one-out: each of the 6 changes is caught, the "Other" row's style too.
* 20 sentences in the corpus read differently, each with "must", each now asking which is meant.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 2: "Bob called Mary a taxi" asks, every time: a taxi called for Mary, or what Mary was called (r27.178)

The user, of what Mary was called, written with the words in quotation marks, "Bob called Mary 'a taxi'": "Okay."

* "Bob called Mary a taxi" asks every time, as "Bob made Mary a cake" does (r27.170): "Did you mean “Bob called a taxi for Mary” or “Bob called Mary 'a taxi'”?" So "named": "Did you mean “Bob named a price for Mary” or “Bob named Mary 'a price'”?"
  * It had been read as one verb phrase, and had asked nothing.
* What Mary was called is said in quotation marks: words, not a taxi. "Bob called Mary 'a taxi'" gives nothing about taxis, nor that Mary is one.
* Inside a longer box each reading is put in place: "If Bob called Mary 'a taxi', then Al is happy".
* Not "called Mary names", which says neither. Not "called Mary", nor "called Mary happy".
* What quotation marks do is said of a phrase as of a sentence: "words in quotation marks are read as words, so nothing inside the quotes is used". It had been "quoted words name a sentence".

Tests:
* rules-r27-ordinary-test.js has 169 checks. Section 42 is new: five checks, three of which fail on r27.177. The two that pass there are that each reading, written in, gives modus ponens, and that "called Mary names" asks nothing.
* Take-one-out: each of the 3 changes is caught.
* 289 sentences in the corpus read differently, each only in the note on quoted words, as above.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 2: no hint says to word two premises alike so that they contradict each other (r27.177)

* "I am able to draw a red card or a black card" and "I am not able to draw a red card", so "I am able to draw a black card", had been told: "Worded the same way each time, the premises would give “I am able to draw a black card” by explosion, but ‘i am able to draw a red card’ and ‘i am able to draw a red card or a black card’ differ".
  * So the hint said: word the first premise as the second denies it, and the premises contradict each other, and give anything.
  * Two claims worded nearly alike are two claims. A contradiction made by wording them alike is not one the premises have. That hint is no longer given, and the step is "? not recognized", as it should be on ability.
* Premises that contradict each other as written, but for a capital or a space, are still told so: "Spelled the same way each time, the premises would give “Fido is white” by explosion, but ‘black’ and ‘Black’ differ in capital letters."

Tests:
* logic-r27-english-test.js has 141 checks; one is new, and it fails on r27.176.
* Take-one-out: the change is caught.
* No sentence in the corpus reads differently.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 2: "It is possible for me to draw a red card or a black card" is said over the "or" (r27.176)

The user, of Kenny's cards: "I read this as, 'Is there a possible world where you draw a red card?' And yes, there is. Therefore, I can draw a red card."

* "It is possible for Poe to fly or swim" now says what "it is possible for Poe to fly, or it is possible for Poe to swim" says. What is possible for one or the other is possible for one of them. On ability it is not so (Kenny's cards): "Poe is able to fly or swim" is still one claim.
  * So "It is possible for Poe to fly or swim" and "It is not possible for Poe to fly" give "It is possible for Poe to swim" by the disjunctive syllogism. On "able", they do not.
  * It had been one claim (r27.169), as "able" is.
* "Poe can fly or swim", answered "possible", reads the same way.
* "It is possible for me to draw a red card, or it is possible for me to draw a black card" is an "or" of two claims, and asks nothing.
  * It had been read as one garbled claim, and had asked which "can" was meant, of a box that says.
  * "It is possible for Poe to fly, and Poe is a bird" had asked it too. It is read at its junction now, and gives "Poe is a bird".
* With "Ask which modality is meant" off, a step's plain "can"s are answered together, whatever their verbs. So "Poe can fly or swim" and "Poe can't fly", so "Poe can swim", asks: on "possible" it follows, on "able" it does not.
* "I", not "i", in what "can" may say: "what I am able to do".
* Not yet: an "or" of objects, "draw a red card or a black card", is one claim on every reading. So is "Poe eats fish or meat".

Tests:
* logic-r27-english-test.js has 140 checks; four are new, and each fails on r27.175.
* Take-one-out: each of the 4 changes is caught.
* No sentence in the corpus reads differently.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 2: "Ask which modality is meant", a switch in the Logic panel, off by default (r27.175)

The user, of a switch to make the app pedantic about modal words or not: "Probably off by default". Off, a modal word asks "only where the answer decides the step": "Sure". The switch sits in the Logic panel, as the mockup had it.

* The Logic panel's Modal logic section begins with "Ask which modality is meant". Under it: "On: “can”, “necessarily”, “possible” … ask which is meant, every time. Off: they ask only where the answer decides the step." It is off unless a map switches it on.
* On, the questions are asked every time, as r27.168–r27.172 had them. "We can't conclude" asks too: "Did you mean “If we lack reasons to think that Poe is black, then we are not entitled to conclude that Poe is black” or “If we lack reasons to think that Poe is black, then it is impossible for us to conclude that Poe is black”?" It had been asked only where the step followed on the second reading and not the first.
* Off:
  * Where every reading gives the step, nothing is asked, and the step follows.
    * "If zombies are possible, then physicalism is false" and "Zombies are possible" give "Physicalism is false" by modus ponens. So do "If Poe can fly, then Poe is a bird" and "Poe can fly".
    * So do "If it is necessary that God exists, then evil is unexplained" and "Necessarily, God exists": as written, two claims; on every reading, one.
  * Where one reading gives the step and another does not, it asks, as before: "Poe flies", so "Poe can fly"; "If zombies are metaphysically possible, …" beside "Zombies are possible".
  * Where no reading gives the step, nothing is asked: "Necessarily, all ravens are black" and "Poe is a raven", so "Poe is black", with metaphysical necessity off.
  * A step's modal questions are answered together, kind for kind. With metaphysical necessity on, "Necessarily, God exists", so "Possibly, God exists", asks of both boxes.
  * "Poe can fly or swim", unanswered, is one claim, read as "able", so "Poe can't fly" does not give "Poe can swim". Until answered it had been read over the "or"; asked every time, that had decided no step.
  * Read as "able", "Poe can fly" follows beside "If Poe is able to fly, then Poe is a bird"; read as "possible", it does not. So the step asks, and "able" is not chosen for the user.
  * "We can't conclude" is as it was: read as "we are not entitled to conclude" wherever that gives the step.
* A modal question's tag is "? ambiguous", not "? generic".
* A step that follows as written, held only for its question, says nothing but the question. It had added "With the parts of the claims in the same order and grouping, the premises would give …".

Tests:
* modal-r27-test.js has 66 checks. Sections 1–7 now run with the switch on. Section 8 is new: 12 checks of the switch, off and on, and of the panel. Six of them fail on r27.174.
* Checks elsewhere of questions asked every time now run with the switch on. Where it matters they also say what off does:
  * anaphora-r27-test.js: "Mary can too", off, gives conjunction elimination.
  * extended-mind-r27-test.js: "cannot perform", off, gives modus ponens.
  * logic-r27-basis-test.js: "a mere series of lights can …", off, gives modus tollens, and "zombies are possible" modus ponens. The panel has 18 rows.
  * logic-r27-english-test.js: "Poe can fly" in both boxes of a modus ponens, off, asks nothing; "Poe flies", so "Poe can fly", still asks.
  * language-r27-qualifier-test.js: on, "we can't conclude" asks beside "can't produce".
  * logic-r27-stress-test.js: 8 hard cases are marked to run with the switch on.
  * reading-r27-chooser-test.js and rules-r27-ordinary-test.js: one check each, with the switch on.
* Take-one-out: each of the 15 changes is caught.
* One sentence in the corpus reads differently: "Poe can fly or swim", one claim until answered.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 2: "what is known", said one way: "it has not been established that zombies do not exist" (r27.174)

The fourth reading of "possibly" and "possible", what is known, had been "for all we know, …". Of "impossible" it was "it has been established that …". The check reads those as two claims that do not deny each other: "for all we know" is said of what we know, "established" of what has been shown.

* "Zombies are possible", read as what is known, is now "It has not been established that zombies do not exist", alone in a box and inside a longer one. "Zombies are impossible" is "It has been established that zombies do not exist", which denies it.
  * It had been "For all we know, zombies exist" alone in a box, but the "established" wording inside a longer one: two claims. So "If zombies are possible, then physicalism is false" and "Zombies are possible", both answered so, gave no modus ponens.
* "Possibly, Poe is not black", read as what is known, is "It has not been established that Poe is black". "It is impossible that Poe is not black" denies it.
* The other readings are as they were: "It is metaphysically possible that …", "… logically …", "… physically …".

Tests:
* modal-r27-test.js has 54 checks. The questions' fourth readings now read "It has not been established that …"; four checks fail on r27.173. Two new checks:
  * what is known is one claim alone and inside an "if", and "impossible" denies it; this fails on r27.173.
  * those readings written in give modus ponens, and the one denies the other; this passes on r27.173 too.
* language-r27-qualifier-test.js: the "possibly" check now expects "It has not been established that Poe is black"; it fails on r27.173.
* Take-one-out: each of the 2 changes is caught.
* 6 sentences in the corpus read differently, each with "possible" or "possibly", as above.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 2: the weather's reading of "it", its conditions in brackets (r27.173)

The user, of "every reading can be written": "I'm not sure what you mean". The example given in reply was the weather's reading of "if the street is wet and the sky is grey, then it is cold", which could not be written, with the thought that brackets might do it.

* The weather's reading is written with its conditions in brackets: "It is cold if (the street is wet and the sky is grey)".
* Without them, "it is cold if the street is wet and the sky is grey" asks whether the "if" takes in both conditions. So that reading had not been offered, and the box had been said to be ambiguous.
* Now all three are offered: "Did you mean “If the street is wet and the sky is grey, then the street is cold”, “If the street is wet and the sky is grey, then the sky is cold”, or “It is cold if (the street is wet and the sky is grey)”?"
* One condition needs no brackets: "It is cold if the street is wet".

Tests:
* anaphora-r27-test.js: the weather's reading of that box is now "It is cold if (the street is wet and the sky is grey)"; the check fails on r27.172.
* reading-r27-chooser-test.js has 40 checks. Its check that a question with a reading that does not read back is not asked now uses "Poe cannot beat any player": of its three readings, "It is not possible for Poe to beat any player" asks of "any" in turn. A new check has the weather's box offer all three readings; it fails on r27.172.
* Take-one-out: the change is caught.
* One sentence in the corpus reads differently: the street, the sky or the weather, as above.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 2: "Zombies are possible" asks which kind of possibility, every time (r27.172)

The user: "Any time someone writes, 'necessarily', 'possibly', etc., they need to specify the modality, and the checker should ask".

* "Zombies are possible" asks, as "possibly" does (r27.168), in the words the user's maps use: "Did you mean “Zombies are metaphysically possible”, “Zombies are logically possible”, “Zombies are physically possible”, or “For all we know, zombies exist”?" It had been read as said of zombies, "possible", and asked nothing.
* "Zombies are impossible" and "zombies are not possible" ask too: "... metaphysically impossible", "... not metaphysically possible", or "It has been established that zombies do not exist".
* Inside a longer box what is known is written "it has not been established that zombies do not exist": "If it has not been established that zombies do not exist, then physicalism is false". "Physicalism is false if, for all we know, zombies exist" is not read so.
* "For all we know" put in place inside a sentence is set off by commas: "If, for all we know, God exists, then evil is unexplained". Since r27.168 it had been "If for all we know, God exists, then ...".
* It is asked of a kind or of some thing ("zombies", "time travel", "a world without suffering"). It is not asked of one thing named ("the argument is possible") or of "everything". "Zombies are not impossible" is not asked here.
* A box's first word, where the next word is small and of its phrase, is written small inside a reading: "For all we know, time travel exists". "God", "Mary Smith", a letter ("X implies Y") and a word in capitals ("NASA") keep theirs.
* Not yet: "must", "might", "may" and "could".

Tests:
* modal-r27-test.js has 52 checks; five are new, and four of them fail on r27.171. The fifth, that "zombies are metaphysically possible" still gives modus ponens and that "the argument is possible" is not asked, passes there too.
* Checks whose boxes said "zombies are possible" or "zombies are impossible", for what else they test, now say "zombies are metaphysically possible" (and "... impossible"), as the user's maps do: colors-r27-inference-test.js, logic-r27-basis-test.js, logic-r27-english-test.js (Shift+K's derived box), named-claims-r27-test.js, opposites-r27-test.js and syntax-r27-test.js. They pass on r27.171 too.
* logic-r27-basis-test.js: "zombies are possible asks nothing here" now expects the question; it fails on r27.171.
* language-r27-qualifier-test.js: the "possibly" check now expects "If Poe is a crow, then, for all we know, Poe is not black", "for all we know" set off by commas; it fails on r27.171.
* Take-one-out: each of the 5 changes is caught.
* 24 sentences in the corpus read differently, each saying zombies are possible, impossible or not possible, as above.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 2: "Bob and Mary" in a longer box: each, or together, asked in place (r27.171)

The user: "So long as this eventually causes the app to always notify the user when there are at least 2 valid ambiguities, then sure". This is the first kind of question that could not be offered, worked through.

* "Bob and Mary lifted the piano, and Al cried", against "Bob lifted the piano", asks whether "lifted the piano" is said of each or of the two together: "Did you mean “Both Bob and Mary lifted the piano, and Al cried” or “Bob and Mary together lifted the piano, and Al cried”?" Each reading is put in place.
  * Its readings had been written as the clause alone, so inside a longer box they were not offered, and the box was said to be ambiguous.
* Said of each, "Bob and Mary lifted the piano" is one part of its list whose halves are parts too, as a predication read as an "and" is (r27.161). "Both Bob and Mary lifted the piano, and Al cried" gives "Bob lifted the piano" by conjunction elimination.
  * It had given nothing, so the question had not been asked. Instead the step had said "Worded the same way each time, ... ‘bob and Mary lifted the piano’ and ‘bob lifted the piano’ differ: “and mary” is in one and not the other".
* A word in capitals keeps them in a reading: "Both NASA and ESA launched a probe". It had been "nASA", the box's first letter made small. A word keeps its digits too: "P1".
* Not yet: "Al, Cy and Dee" ("both" is for two, and "Al, Cy and Dee are each tall" is not read); "black ravens fly and they caw", "ravens are black, and those ravens fly", "white ones": a generic's readings with a word that points back to it.

Tests:
* rules-r27-ordinary-test.js has 164 checks; section 41 is new, and its four checks fail on r27.170.
* Take-one-out: each of the 5 changes is caught.
* No sentence in the corpus reads differently: the readings are as they were, now put in place.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### November 2: "Bob made Mary a cake" asks, every time (r27.170)

The user, of "Bob made Mary a cake": "Good. It should ask"; of "Bob made a cake for Mary to have" and "Bob made Mary into a cake": "Sure"; of the verbs with two frames ("made", "found", "kept", "left" ... "Mary a ___": "Either a thing for Mary, or what Mary is made, found or called"): "Sure"; "Always".

* "Bob made Mary a cake" asks every time: "Did you mean “Bob made a cake for Mary to have” or “Bob made Mary into a cake”?" It had been read as one verb phrase, and asked nothing.
* So with "found", "kept" and "left": "Bob found a job for Mary to have" or "Bob found Mary to be a job"; "Bob kept a seat for Mary to have" or "Bob kept Mary as a seat"; "The war left a widow to Mary" or "The war left Mary as a widow".
* "Bob left Mary a fortune" had been "Bob left a fortune to Mary" by indirect object (r27.162). "The war left Mary a widow" had not been, by a list of words for what one is left as. Both now ask.
* The second phrase has its determiner, or is a plural: not "made Mary happy", "made Mary president" or "kept Mary waiting". The first is a name, "him", "them", "the dog", "Mary's dog", or a plural. Not "her", which may be "her cake"; not "it" ("made it a rule"); not a phrase with a phrase of its own ("the dog in the yard"); not one set off by a comma.
* Inside a longer box each reading is put in place: "If Bob made a cake for Mary to have, then Al is happy".
* Not yet: "called", "named" and "elected" ("Bob called Mary a taxi"). Their second reading, what Mary is called, has no wording of its own that the check reads back.

Tests:
* rules-r27-ordinary-test.js has 160 checks. Section 36's check that "Bob left Mary a fortune" gives "Bob left a fortune to Mary" by indirect object now expects the question, and a new check has "left a fortune to Mary" in a modus ponens. Section 40 is new. Three of its four checks fail on r27.169; the fourth, that a reading written in asks nothing more, passes there too.
* Take-one-out: each of the 2 changes is caught.
* No sentence in the corpus reads differently.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### October 29: "can" asks which is meant, every time (r27.169)

The user: "Any time someone writes, 'necessarily', 'possibly', etc., they need to specify the modality, and the checker should ask"; "Always".

* "Poe can fly" asks every time: "Did you mean “Poe is able to fly”, “It is possible for Poe to fly”, or “Poe is allowed to fly”?" It had been asked only where a step followed on "possible" and not on "able", and read as "able" otherwise.
* "Poe can't fly" asks too, each reading denied: "Poe is not able to fly", "It is not possible for Poe to fly", "Poe is not allowed to fly". It had not been asked at all.
* "Poe can fly or swim" asks as well, and each answer is one claim: "Poe is able to fly or swim". It had been read as "Poe can fly, or Poe can swim", so "Poe can fly or swim" and "Poe cannot fly" gave "Poe can swim". Read as ability, that step fails: one may be able to do one or the other without being able to do either one (Kenny's cards). "It is possible for Poe to fly or swim" is one claim too, and the check does not yet take the step from it.
* A plural's readings say "are": "Computers are able to think", "It is possible for computers to think". They had said "computers is able to think" and "for Computers". The number is the head noun's: "the records in Otto's notebook are".
* A plural that opens a box is written small inside a reading: "It is metaphysically necessary that ravens are black" (since r27.168 it had been "that Ravens are black"). "James", "Rawls", "Chalmers", "Hobbes", "Aquinas" and some Greek names end in -s and are names, as "Socrates" is.
* "Is able to perform all the functions" is read as "can perform all the functions" is, "every function", so it can answer "cannot perform all the functions". It had been kept as written, and was no answer.
* "It is possible for Mary to sing and Bob cannot dance" is two claims. "Possible" had been read as "possibly", over all the rest.
* The "it" of "it is (not) possible for X to ..." stands for nothing. In "premises that it is not possible for a mere series of flashing lights ... to produce consciousness", "it" had been read as what the premises say.
* Not yet asked: "can" after "everyone", "some birds", "whoever" or "only citizens"; "we can't conclude that P", still asked only where it decides the step; "could", "may", "might" and "must".

Tests:
* logic-r27-english-test.js has 135 checks. "'Poe can fly' in both boxes of a modus ponens asks nothing" now expects the question. The "should" check uses "We are not able to leave", and a new check has "We can't leave" ask. The "we know that" step uses "we are able to cross the river". Three checks are new: the readings' words; two "can"s in one box, each answered in place; "is not able to perform all the functions". Five fail on r27.168.
* anaphora-r27-test.js: "can too" is now "will too", and "is too" after "is able to"; a new check has "can too" ask. It fails on r27.168.
* extended-mind-r27-test.js has 60 checks. The Otto steps are written "are not able to perform", "is not able to fully integrate" and "is able to perform". In the objection of r27.118, "are" is red against "are not able". A new check has "cannot perform" ask. Two fail on r27.168: the new one, and "two conditions", whose "is not able to fully integrate all changes" r27.168 did not read as "all the changes".
* language-r27-qualifier-test.js: the "flashing lights" step is written "it is not possible for ... to produce"; a new check has "can't produce" ask. Both fail on r27.168, the second by the "it" read as what the premises say.
* logic-r27-basis-test.js: "imaginary objects are able to cause"; the lights' modus tollens now asks, and answered "is able to", follows. That check fails on r27.168.
* syntax-r27-test.js: the "-able" steps are written "are able to conceive" and "is able to prove", with "it is possible for us to conceive" added; a new check has "we can conceive of zombies" and "zombies can be conceived" ask. "Bob, who is rich, will pay". The new check fails on r27.168.
* logic-r27-stress-test.js: two "can" hard cases now ask; their "is able to" versions keep modus tollens; "Poe is able to fly or swim" and "Poe is not able to fly" give nothing; "will" spreads over "or". The 300 instances' "can ... or" is now "will ... or". The two that ask fail on r27.168.
* colors-r27-inference-test.js, premise-links-r27-test.js and reading-r27-chooser-test.js: their boxes are written without "can": "Computers are not minds", "the machine thinks", "votes", "will pay", "are not able to perform". They pass on r27.168 too. "Bob, who is rich, pays" leaves "who" undimmed, as r27.168 does: a slip of the colors after a one-word verb, not yet fixed.
* Take-one-out: each of the 13 changes is caught.
* 35 sentences in the corpus read differently, each with "can", "cannot" or "can't".
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### October 29: "necessarily", "possibly": which kind, asked every time (r27.168)

The user: "Any time someone writes, 'necessarily', 'possibly', etc., they need to specify the modality, and the checker should ask"; and of offering the kinds the question names: "yes, I do want that".

* "Necessarily", "it is necessary that", "it is impossible that", "in every possible world", "possibly", "it is possible that" and "not necessarily" ask, every time, which kind is meant, whether metaphysical necessity is switched on in the Logic panel or not. Each kind is written out:
  * "Did you mean “It is metaphysically necessary that God exists”, “It is logically necessary that God exists”, “It is physically necessary that God exists”, or “It has been established that God exists”?"
  * For "possibly", what is known is "for all we know"; for "not necessarily", "it has not been established"; for "impossible", "it has been established that God does not exist".
* Before, "necessarily" was asked only where metaphysical necessity was switched on, and offered that kind alone (since r27.166 only said, there being one reading). "Possibly" had offered "for all we know", and "metaphysically possible" where the group was on. "Not necessarily" had offered "it is not so of necessity": no sentence, and read as "not P".
* "God necessarily exists", "Poe is necessarily black" and "it is necessarily true that Poe is black" ask as "necessarily, …" does. They had been read with a verb of their own, "necessarily exists".
* Inside a longer box each reading is put in place: "If it is metaphysically necessary that God exists, then evil is unexplained".
* "It is logically necessary that P" and "it is physically possible that P" are claims of logical or physical necessity, each of its own kind. They had been read as said of "it". The axioms are the map's for metaphysical necessity and do not take them ("logically necessary" does not give P by axiom T); duality does ("not logically possible" is "logically necessary … not"). One kind does not give another.
* "It has been established that P" is what "it has not been established that P" denies. It had been read as said of "it".

Tests:
* modal-r27-test.js has 47 checks. The three r27.166 had changed now expect the question; "with the group off, nothing is asked" now expects the question; and six are new. The ten fail on r27.167. Its step helper now takes an objection's kind.
* language-r27-qualifier-test.js: the check of "possibly" now expects the question, alone and inside an "if"; it fails on r27.167.
* logic-r27-stress-test.js: the hard cases "it's not necessarily the case that", "X is not necessarily Y", "X does not necessarily Y" and "that P isn't necessary" had each been a bare challenge, and now ask which kind; a new one has their reading "it has not been established that" a bare challenge. The first phrasing leaves the random list of ways to say "not established", since it asks.
* Take-one-out: each of the 10 changes is caught. That "logically necessary" is said so, and not as "metaphysically necessary", was not, until the check of its words was added.
* 30 sentences in the corpus read differently, each with "necessarily", "necessary", "possibly", "possible", "impossible", "it has been shown" or "logically necessary", as above.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### October 29: "for Mary" asks, every time (r27.167)

The user, of "Bob bought a book for Mary": "shouldn't we just ask for a disambiguation when we see 'for x'?"; "Any time there's an ambiguity, the app should flag it and let the user select their preferred disambiguation"; "Always"; "Did you mean: - 'Bob bought a book on Mary's behalf' - 'Bob bought Mary a book'"; and of "made": "Bob made a cake for Mary to have" — "Sure".

* A question may now ask every time. Its box holds back each step it is in until a reading is chosen, as a slip of grammar does, and not only where the reading decides the step.
* The first such question: "for" and a person after a verb of getting or making something. "Bob bought a book for Mary" asks: "Did you mean “Bob bought a book on Mary's behalf” or “Bob bought Mary a book”?" So "Bob bought a book for Mary and Al cried", and from it "Al cried", waits for the answer.
* With "make", "find", "keep" or "leave", whose second phrase may say what the first is made or found to be ("Bob made Mary a star"), and with "it", the second reading is "… for Mary to have": "Did you mean “Bob made a cake on Mary's behalf” or “Bob made a cake for Mary to have”?"
* A person: a name, "him", "her", "teachers", "the teacher". Not "for the party", "for ten dollars", "for Mary's birthday" or "for an hour"; nor inside "Bob thinks that …", whose words are not read.
* "… for Mary to have" had been read as a clause cut short (as "… does too" is): its "have" is no auxiliary.
* A rewrite may keep a question its box has besides the one it answers. "If Bob bought a book for Mary, then she is glad" asks of "for Mary" and of "she", and offers both. Since r27.166 neither had been offered, each rewrite keeping the other question.
* Not yet: "Bob did not buy a book for the teacher" is read first as "not … a book for the teacher" (every such book, or one), whose readings ask of "for" in turn. They are not offered, and the box is said to be ambiguous.

Tests:
* rules-r27-ordinary-test.js has 155 checks. Section 32's check that the "for" steps are not taken now also checks that each asks, and section 39 is new. That check and four of section 39's six fail on r27.166; the other two guard what is not asked and that each reading asks nothing more.
* reading-r27-chooser-test.js has 39 checks; the new one, section 9, fails on r27.166.
* Take-one-out: each of the 4 changes is caught.
* No sentence in the corpus reads differently: none has "for" and a person after such a verb.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### October 29: "Did you mean …?", with only readings that read back (r27.166)

The user: "The available disambiguations must be grammatical … A syntax checker could make sure bad disambiguations don't go through and that the user is notified only when two valid disambiguations are available"; "Did you mean: - '…' - '…'"; "Don't overcomplicate instructions for the user"; and, asked whether a reading should say that the step follows on it: "students absent-mindedly choose the one where the step follows even though it might not have been the intended argument. We need to make it idiot-proof".

* A question offers a reading only in words the check reads back as that reading, and as nothing else it would ask about. It had offered readings that were no sentences ("A pianist that is good", "Should as presumably", "Of each raven there is"), greyed out, with "put it in your own words".
* A question is asked only where it has two or more readings and each can be written so. A reading left out may be the one meant: in "If the street is wet and the sky is grey, then it is cold", "it" may be the weather, and "It is cold if the street is wet and the sky is grey" asks what the "if" takes in. Then the box is said to be ambiguous, and why, and nothing is offered: "“If the street is wet and the sky is grey, then it is cold.” is ambiguous: “it” may be “the street” or “the sky”, or the weather." So too where a note has one reading ("a good pianist need not be good"; "necessarily" does not say which kind of necessity is meant, and only metaphysical necessity was offered).
* The question, in the list of steps and the tag's tip: "Did you mean “All ravens are black”, “Some ravens are black”, “Most ravens are black”, or “Generally, ravens are black”?", the box named first where a step asks more than one thing. The chooser's head: "Did you mean:".
* Before a reading is chosen, nothing says which one the step follows on, or that one would make an objection a bare denial, or (r27.122's notes under a reading) what it would do to another step that uses the box. Once a box is rewritten, the window says that the step follows, and goes on to the steps that use the box and now ask, as before. A typo's tip still says what the box gives once fixed: there is nothing to choose.
* Readings that had not read back now do:
  * "Ravens generally fly" says what "Generally, ravens fly" says: one claim, asking nothing. It had been read with "generally" left unread, and asked what "ravens" means. So a generic's reading "in general" can be written inside a longer box: "Did you mean “All ravens fly and crows sing”, “Some ravens fly and crows sing”, “Most ravens fly and crows sing”, or “Ravens generally fly and crows sing”?" Likewise "a raven generally flies".
  * "Generally, if a raven sings, it is black" had come back as the box's own words.
  * "For all we know, P", a reading of "possibly P", had kept the word "possibly".
  * A note of one reading that a rewrite raises no longer stops it reading back: "If all computer programs are only formal …" raises "computer program", read as one phrase.
* In the corpus, the generic questions with all four readings written rose from 50 to 95. Of all its questions, 395 can now be asked; 10 have a reading that cannot be written, and 186 have fewer than two readings; each of those is said, not asked.

Tests:
* Checks that quoted the old wording, or the readings marked as the ones a step follows on, now check the question and that nothing is marked. Where a check had read the reading that gives the step, it now writes that reading in and checks that the step follows. Each fails on r27.165:
  * anaphora-r27-test.js: 2.
  * extended-mind-r27-test.js: 7.
  * language-r27-adjective-test.js: 2.
  * language-r27-qualifier-test.js: 6.
  * locutions-r27-test.js: 1. Its check that no reading of a fallacy follows now asks the check's own readings, since the rows no longer say.
  * logic-r27-basis-test.js: 5.
  * logic-r27-english-test.js: 12.
  * modal-r27-test.js: 4.
  * nesting-r27-test.js: 2.
  * reading-r27-chooser-test.js: 7.
  * rules-r27-ordinary-test.js: 3.
  * theme-r27-light-test.js: 1. The deeper green it checked is now that of "✓ The step follows by …", once a box is rewritten.
* reading-r27-chooser-test.js has 38 checks; the 6 new ones (section 8) fail on r27.165.
* Take-one-out: 16 of the 21 changes are caught. Of the other five, one has the chooser use the readings worked out with the question, where it had worked them out again: nothing a test could see changes. The other four remove what nothing uses any more: the list of marked rows, the function that wrote the notes under them, and the notes' two styles.
* No sentence in the corpus reads differently.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### October 29: the "for" step withdrawn (r27.165)

The user, of "Bob bought Mary a book" giving "Bob bought a book for Mary": "This seems dangerous if the meaning of 'Bob bought a book for Mary' gets misunderstood by a reader ... You showed that it was ambiguous"; and of the step in a "then" part: "Don't these come apart? Make 'Al is happy' true, 'Bob bought Mary a book' true, and 'Bob bought a book for Mary' (in the 'behalf' sense) false."

* They do. "For Mary" may say who is to have the book, or on whose behalf it was bought. Read the second way, "Bob bought a book for Mary" can be false where "Bob bought Mary a book" is true: he gave her a book, and bought none as her agent. r27.158 took the step as if every reader would take the first way: true on one reading had been taken as enough.
* So the step is withdrawn, wherever r27.158 took it, until the check asks which "for" is meant.
* "Bob gave Mary a book" and "Bob gave a book to Mary" are one claim still: "to" has no second sense.

Tests:
* rules-r27-ordinary-test.js: section 32's first check now has the "for" steps not taken; it had them taken. It fails on r27.164.
* colors-r27-inference-test.js: r27.158's check goes with the step it checked; 140 checks.
* Take-one-out: the two changes that change what the app does are caught. The third only removes code that nothing calls any more, so leaving it in changes nothing a test could see.
* No sentence in the corpus reads differently.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### October 28: the step tried on one raven nothing else names (r27.164)

The user, of "Ravens are birds that chase ravens" to "Ravens are birds" asking again since r27.157: "What do you suggest?"

* A fourth way the check can be sure that a step following on "all" and "some" follows on "most" and "in general" too: with the plural in one premise and in the box a support is for, each the whole of its box, the step is tried on one raven that nothing else in the step names. If "it is a bird that chases ravens" gives "it is a bird", then whatever the premise says of a raven, the box says of it, whatever else the step says of ravens; and so of most of them, or of them in general.
* So "Ravens are birds that chase ravens" gives "Ravens are birds" by conjunction elimination again, and "Ravens that fly are birds and black" gives "Ravens that fly are black".
* With the plural in two premises, the check still asks: "Ravens are black" and "Ravens are big" give "Ravens are black and big" only if "ravens" means all of them.

Tests:
* rules-r27-ordinary-test.js has 149 checks; the first of the two new ones (section 38) fails on r27.163, and the second guards two premises.
* Take-one-out: the one change is caught.
* No sentence in the corpus reads differently.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### October 28: "no one is a student and a singer" is "no student is a singer" (r27.163)

The user, of "a student and a singer" not being read so: "I don't understand."

* "No one" is no person. "No one is a student and a singer" says that no person is both. Every student is a person, so whatever is both a student and a singer is a person anyway, and "one" adds nothing: the claim is "No student is a singer". So one of the two nouns naming people only is enough. r27.160 had asked it of both, and "singer" names more than people (a bird may sing).
* So "No one is a student and a singer" gives "No student is a singer"; with "Bob is a student", "Bob is not a singer" by universal modus ponens; and "No one is a singer and a student" is "No singer is a student", in the order written. Likewise "someone": "Someone is a singer and a student" gives "Some student is a singer" by conversion.
* Still not "No one is a dog and a pet": neither noun names people only, and no person is a dog.

Tests:
* rules-r27-ordinary-test.js has 147 checks; the new one (section 37) fails on r27.162. Section 34's check no longer holds "a student and a singer" back.
* Take-one-out: each of the 2 changes is caught.
* No sentence in the corpus reads differently.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* Released with r27.164 and tested on that build: all 91 suites pass, and so does the public build's smoke test.

### October 28: "Bob left Mary a fortune" is "Bob left a fortune to Mary" again (r27.162)

The user, of r27.158 taking "leave" off the list: "Can you fix this?"

* "Bob left Mary a fortune" is "Bob left a fortune to Mary" again, by indirect object, and back; likewise "Bob left Mary the house".
* Not where what is left is a word for what one is left as: "The war left Mary a widow" does not give "The war left a widow to Mary", nor "The war left the boys orphans" "The war left orphans to the boys", nor "The crash left Bob a wreck" "The crash left a wreck to Bob". These are a noun for people, or a word on a short list ("orphan", "wreck", "millionaire", "prisoner" and others).
* A word for what one is left as that is on none of these lists is not caught: "The accident left Mary a quadriplegic" would give "The accident left a quadriplegic to Mary".

Tests:
* rules-r27-ordinary-test.js has 146 checks; the first of the two new ones (section 36) fails on r27.161, and the second guards "a widow", "orphans" and "a wreck".
* Take-one-out: each of the 2 changes is caught.
* No sentence in the corpus reads differently.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* Released with r27.164 and tested on that build: all 91 suites pass, and so does the public build's smoke test.

### October 28: "an after-image is not a physical space, but a brain process is": colors in their places (r27.161)

The user, of a map whose modus ponens had its colors two words off: "The coloring here isn't working as expected."

* "If an after-image is not a physical space, but a brain process is, then an after-image is not a brain process" and "An after-image is not a physical space, but a brain process is" give "An after-image is not a brain process" by modus ponens. In the "if" box, the colors had stood two words off: "an after-image" at the start lit as going on, and "then an after-image" lit as meeting the other box.
* The cause: "a brain process is" is read as "a brain process is a physical space", which is read as "is physical, and is a space". Joined to the clause before it, those two halves had become parts of the list on their own, with none of the box's words, so the colors were placed by guesswork. It happened with "a physical space" and not "a physical thing" (read as "physical", one part).
* Now a clause read so stays one part of the list, with its own words: "an after-image is not a physical space" meets the other box, so does "a brain process is", and "an after-image is not a brain process" goes on.
* In the steps tried (eighteen with such a clause in a list, and every suite), nothing the check takes or refuses changed. Conjunction elimination still takes a half of such a clause: "Bob is tall, but Al is a physical space" gives "Al is physical". A list's key is as before, so the same claims are the same claim. Within one verb phrase nothing changes: "Ravens are black and noisy birds" says "birds" once, as before.

Tests:
* rules-r27-ordinary-test.js has 144 checks; the first of the three new ones (section 35) fails on r27.160, and the other two guard conjunction elimination and the list's key.
* colors-r27-inference-test.js has 141 checks; the new one fails on r27.160.
* Take-one-out: each of the 3 changes is caught.
* No sentence in the corpus reads differently.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* Released with r27.164 and tested on that build: all 91 suites pass, and so does the public build's smoke test.

### October 27: "no one is a student and a teacher" is "no student is a teacher" (r27.160)

The user: "Go ahead and fix these."

* "No one is a student and a teacher" says what "No student is a teacher" says, as "Nothing is a dog and a cat" says what "No dog is a cat" says (r27.155), where each noun names people only, so that the "one" adds nothing. So "No one is a student and a teacher" gives "No teacher is a student" by conversion, and with "Bob is a student", "Bob is not a teacher" by universal modus ponens. Likewise "nobody".
* And "Someone is a student and a teacher" says what "Some student is a teacher" says, so that the two are still joined by quantifier negation: "It is not the case that someone is a student and a teacher" gives "No one is a student and a teacher". Likewise "somebody".
* Not where a noun may name more than people. "No one is a dog and a pet" is not "No dog is a pet": no person is a dog. "No one is a student and a singer" is not "No student is a singer": a bird may sing. These read as before.
* The swaps ("No one is a teacher and a student") are commutation, as before.

Tests:
* rules-r27-ordinary-test.js has 141 checks; the first of the two new ones (section 34) fails on r27.159, and the second guards what is read as before.
* Take-one-out: the one change is caught.
* No sentence in the corpus reads differently.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### October 27: the progressive in the other voice (r27.159)

The user: "Go ahead and fix these."

* "Bob is reading the book" is "The book is being read by Bob", by active and passive. Likewise "was reading" and "was being read", with "not", of many ("The boys are watching the dog"), and inside an "if".
* Not "is having lunch", "is going home" or "is being kind": verbs whose passive says another thing, or nothing. Not with the tense changed: "Bob is reading the book" does not give "The book is read by Bob". And, as in the other tenses, not "by the river", nor where "every" and "a" change places.

Tests:
* rules-r27-ordinary-test.js has 139 checks; the first of the two new ones (section 33) fails on r27.158, and the second guards the steps not taken.
* Take-one-out: each of the 6 changes is caught.
* No sentence in the corpus reads differently.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* Released with r27.160 and tested on that build: all 91 suites pass, and so does the public build's smoke test.

### October 27: "bought Mary a book" gives "bought a book for Mary" (r27.158)

The user: "Go ahead and fix these."

* "Bob bought Mary a book" gives "Bob bought a book for Mary", by indirect object. Likewise "baked", "built", "cooked", "got", "ordered", "poured" and others, in each tense, under "every", after "then", and in an "and" or an "or".
* One way only. "Bob bought a book for Mary" does not give "Bob bought Mary a book": "for Mary" may say on whose behalf, the book someone else's. ("Gave a book to Mary" and "gave Mary a book" are still one claim.)
* So only where the claim says it. Not after "not" or "never", nor after "no", "few" or "only", nor in what "if" puts first: "If Bob bought Mary a book, Al is glad" does not give "If Bob bought a book for Mary, Al is glad".
* Not "made", "found", "called", "kept" or "left", whose second phrase may say what the first is made or found to be: "Bob made Mary a star" is not "Bob made a star for Mary". Nor "saved", "spared", "played" or "rented" ("played Mary a trick").
* And two steps r27.153 took wrongly are refused. "The war left Mary a widow" had given "The war left a widow to Mary", and "Bob threw Mary a party" had given "Bob threw a party to Mary", both by indirect object. "Leave" is off the list, as its second phrase may say what the first is left as; so "Bob left Mary a fortune" no longer gives "Bob left a fortune to Mary" either. "Throw" stays, but not with "a party", "a fit", "a tantrum", "a look", "a glance" or "a punch": "Bob threw Mary the ball" still gives "Bob threw the ball to Mary".
* Colors: "Bob bought Mary a book" goes on to "Bob bought a book for Mary".

Tests:
* rules-r27-ordinary-test.js has 137 checks; the first and third of the three new ones (section 32) fail on r27.157, and the second guards the steps not taken.
* colors-r27-inference-test.js has 140 checks; the new one fails on r27.157.
* Take-one-out: each of the 5 changes is caught.
* No sentence in the corpus reads differently.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* Released with r27.160 and tested on that build: all 91 suites pass, and so does the public build's smoke test.

### October 27: "most" decided by "all" and "some" only where that is sure (r27.157)

The user: "Whatever you think is best and keeps the reasoning valid."

* r27.154 took a step that follows on "all" and on "some" to follow on "most" and "in general" too. That is not so in general. "Ravens are black" and "Black ravens are big" give "Ravens are big" on "all", and on "some" (the black raven that is big), but not on "most": of 100 ravens, 60 black and 31 of those big. The check does not read that step yet, so nothing wrong had passed; but a reading added later could have let such a step through.
* Now the check takes it so only where it is sure, by an argument that holds for every such step, not by trying some:
  * The plural is said only in premises: "most" says more than "some", so what follows on "some" follows on "most".
  * Or only in the box a support is for: "all" says more than "most", so what follows on "all" follows on "most".
  * Or in one premise and the box a support is for, each the whole of its box, in words that nothing else in the step uses ("Ravens are birds and black" to "Ravens are black"). Then, as the step follows on "all", each raven the premise is true of is one the box is true of: else a world where that raven is the only one makes the premise true of all ravens and the box not. So where the premise holds of most ravens, or of ravens in general, so does the box.
  * And in each, the plural is nowhere denied or put after "if", and the step is no objection whose box has the plural, and no weak one.
* Elsewhere the check asks, as it did before r27.154. "Ravens are birds that chase ravens" to "Ravens are birds" asks again: it follows, but not by these arguments ("ravens" is in the predicate too).
* Where it is sure, the step now follows, by its rule on "all". "Ravens are birds" and "Every bird is an animal" give "Ravens are animals" by universal syllogism; likewise "No bird is a fish" gives "Ravens are not fish". Since r27.154 these had been "not recognized": the question was gone, and the words as written give nothing.
* Counting "most" ("60 of 100 ravens are black") is left for later.

Tests:
* rules-r27-ordinary-test.js has 134 checks; the first and last of the three new ones (section 31) fail on r27.156 (the last because the function it checks is new), and the middle one guards "black ravens are big".
* logic-r27-english-test.js: "All black things are dark" and "Ravens are black" now give "Ravens are dark", by universal syllogism. Its check that a generic is never one thing a quantifier's case is about had this step follow by no rule; it now has it follow by universal syllogism, and still never by universal modus ponens. The changed check fails on r27.156.
* Take-one-out: each of the 4 changes is caught.
* No sentence in the corpus reads differently.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* Released with r27.160 and tested on that build: all 91 suites pass, and so does the public build's smoke test.

### October 27: four gaps closed (r27.156)

The user: "Let's fix these."

* With commutation switched off, the step from "Something is black and old" to "Something is old and black" was refused with no reason. Now the check says: "The two differ only in the order or grouping of their parts: commutation or association makes the one the other." Likewise "Nothing is a dog and a cat" to "Nothing is a cat and a dog", which had been said to follow "by quantifier negation".
* A pronoun inside a "who" clause, bound by its quantifier. "Every student who loves their mother is kind" and "Bob is a student who loves his mother" give "Bob is kind", by universal modus ponens. Likewise "her" ("every student who loves her mother"), and "they" after a verb there that takes a claim ("everyone who thinks they will win").
  * Before, the check said "their" had nothing to refer to.
  * Not someone else's mother: "Bob is a student who loves Al's mother" does not give it.
  * A pronoun past the clause is not bound this way: in "everyone who believes that the earth is flat loves her", "her" still has nothing to refer to.
* "Everyone who thinks they will win cheats" is read as "everyone who thinks they will win" doing the cheating. "They" can be no object of "thinks", so the claim "thinks" takes runs to its own verb. It had been read as "everyone who thinks they" doing "will win cheats".
* Colors:
  * "Every raven is a black bird" and "Poe is a raven" give "Poe is a black bird": "is a black bird" goes on. It had been dimmed, the box's "black bird" read whole and the conclusion's as "black" and "a bird".
  * "Every student who loves their mother" meets "is a student who loves his mother".

Tests:
* rules-r27-ordinary-test.js has 131 checks; three of the four new ones (section 30) fail on r27.155, and the fourth guards someone else's mother. Section 24's check now holds only "everyone who believes that the earth is flat loves her"; its other two sentences are bound since this release (section 30).
* colors-r27-inference-test.js has 139 checks; the new one fails on r27.155.
* Take-one-out: each of the 8 changes is caught.
* No sentence in the corpus reads differently.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### October 27: "nothing is a dog and a cat" is "no dog is a cat" (r27.155)

The user: "Sure", to the mirror image of r27.152.

* "Nothing is a dog and a cat" says what "No dog is a cat" says. They are one claim, so a step may use either wording: "If no dog is a cat, Bob is wrong" and "Nothing is a dog and a cat" give "Bob is wrong" by modus ponens. And "Nothing is a dog and a cat" with "Rex is a dog" gives "Rex is not a cat".
* Where both boxes spell out the "and", the swap is commutation: "Nothing is a dog and a cat" gives "Nothing is a cat and a dog". Where one box or neither does, it is conversion: "Nothing is a dog and a cat" gives "No cat is a dog" by conversion. So with conversion switched off, the spelled-out swap still passes.
* The step from "No dog is a cat" to "Nothing is a dog and a cat" is quantifier negation: "nothing is a dog and a cat" is "it is not the case that something is a dog and a cat".
* Only "nothing": "no one is a student and a singer" is read as before.

Tests:
* rules-r27-ordinary-test.js: two of the three new checks (section 29) fail on r27.154; the third guards the swap with conversion switched off.
* Take-one-out: each of the 3 changes is caught.
* No sentence in the corpus reads differently.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* Released with r27.156 and tested on that build: all 91 suites pass, and so does the public build's smoke test.

### October 27: "most" and "in general" decided by "all" and "some" (r27.154)

The user: "Sure".

* A bare plural ("ravens") may mean all of them, some, most, or what holds in general. The check reads the step's boxes each way, the same way in both, and asks only where the answer changes the verdict.
* It does not read "most" or "generally" at all. So the step from "Ravens are birds and black" to "Ravens are black" seemed to turn on the answer, and it asked, though half of an "and" follows on every reading. Likewise "Ravens are black and old" to "Ravens are black", and "Dogs bark and bite" to "Dogs bark".
* Now, where a step follows on both "all" and "some", it is taken to follow on "most" and "in general" too, and the check does not ask.
* It still asks where the readings differ: "Ravens are black" and "Poe is a raven" give "Poe is black" only on "all". It asks, too, wherever there is no "all" and "some" to decide by: "a student" after "if" (r27.145) still asks.

Tests:
* rules-r27-ordinary-test.js: the first of the two new checks (section 28) fails on r27.153; the second guards "Poe is black".
* Take-one-out: the one change is caught.
* No sentence in the corpus reads differently.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* Released with r27.156 and tested on that build: all 91 suites pass, and so does the public build's smoke test.

### October 27: active and passive, and the indirect object (r27.153)

The user: "Sure", to a named step for each, with each box keeping its wording.

* Two new replacement rules, on by default, under Replacement rules in the Logic panel:
  * **active and passive**: "Bob wrote the book" is "The book was written by Bob".
    * Likewise "Mary loves Bob" and "Bob is loved by Mary"; "has read" and "has been read"; "will read" and "will be read".
    * Also with "not" ("Bob did not write the book", "The book was not written by Bob") and with one "every" or "some" ("Bob read every book", "Every book was read by Bob").
  * **indirect object**: "Bob gave Mary a book" is "Bob gave a book to Mary"; likewise "send", "show", "tell", "offer", "lend", "sell" and the like.
  * Each works anywhere in a claim: "If the book was written by Bob, Al is wrong" gives "If Bob wrote the book, Al is wrong".
  * The verbs' forms ("wrote", "written") come from the word-form data the app already imports (language-data/verbs.json). build-morphology-data.js now keeps each irregular verb's past and participle.
* Each box keeps its wording. "If Bob wrote the book, Al is wrong" and "The book was written by Bob" do not give "Al is wrong" in one step. The check says: "“The book was written by Bob.” says what “Bob wrote the book” says, in the other voice: with “Bob wrote the book” as a box of its own, the premises would give “Al is wrong” by modus ponens."
* Not taken, and the check says why:
  * Where "by" may say where or how, not who: "The house was built by the river", "The letter was sent by mail", "The work was finished by noon".
  * Where two phrases like "some" and "every" change places: "Some student loves every teacher" and "Every teacher is loved by some student". One of them can be true when the other is false. ("Every student loves a teacher" already asks whether it means one teacher for everyone.)
* Not for "fits", "suits", "resembles", "costs", "weighs", "lacks", "means" or "married", whose passives say other things: "The dress fits Mary" is not "Mary is fitted by the dress".
* Colors: a clause said in the other voice goes on, as conversion's does. It had been dimmed.

Tests:
* rules-r27-ordinary-test.js has 122 checks; five of the six new ones fail on r27.152 (the sixth guards "fits" and "married").
* colors-r27-inference-test.js has 138 checks; the new one fails on r27.152.
* logic-r27-deductive-test.js: the two new rules among the Standard package's.
* Take-one-out: each of the 8 changes is caught.
* No sentence in the corpus reads differently.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### October 27: "something is a dog and a pet" is "some dog is a pet" (r27.152)

The user: "Sure".

* "Something is a dog and a pet" says what "Some dog is a pet" says, as "Something is a dog and barks" already said what "Some dog barks" says.
  * They are one claim, so a step may use either wording: "If some dog is a pet, Bob is wrong" and "Something is a dog and a pet" give "Bob is wrong" by modus ponens.
  * Likewise "Something is black and old" and "Some black thing is old".
* Where both boxes spell out the "and", the swap is commutation: "Something is a dog and a pet" gives "Something is a pet and a dog". Where one box or neither does, it is conversion: "Something is a dog and a pet" gives "Some pet is a dog" by conversion.
  * So with conversion switched off, a student can still show why conversion works, by spelling out the "and" in both boxes.
  * Before, "Something is a dog and a pet" gave "Some pet is a dog" as commutation even with conversion switched off: a back road r27.147 had missed.
* Only "something": "Someone is a student and a singer" is read as before.
* Colors: "some dog is a pet" meets "Something is a dog and a pet". Where "Something is a dog and a pet" gives "Something is a dog", only "and a pet" is dimmed.
* No sentence in the corpus reads differently.

Tests:
* rules-r27-ordinary-test.js has 116 checks; three of the four new ones fail on r27.151 (the fourth guards "someone").
* colors-r27-inference-test.js has 137 checks; the new one fails on r27.151.
* Take-one-out: both changes are caught.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### October 27: "is a bird and is black", "are birds and animals"; "Bob, who knows Mary, loves her" (r27.151)

Three readings found while checking r27.150.

* "Every raven is a bird and is black": the second "is" says the first again.
  * Under "every" and "some" it had been read into the predicate ("bird and is black").
  * So "Every raven is a bird and is black" and "Poe is a raven" did not even give "Poe is a bird and is black". Now they do, by universal modus ponens, and the box gives "Every raven is black" too.
  * With a name ("Bob is a dog and is a pet") the two halves were already read apart.
* "All ravens are birds and animals": after "are", each of the things joined is said of one, as "is a bird and an animal" says it.
  * "Birds" had stayed plural. So the box gave neither "All ravens are birds" nor "All ravens are animals", and "All ravens are birds and black" with "Poe is a raven" did not give "Poe is a bird and black".
  * "Some ravens are birds and black" likewise gives "Some ravens are black".
  * One side effect: the step from "Ravens are birds and black" (no "all" or "some") to "Ravens are black" now asks what "ravens" means, as the step from "Ravens are black and old" to "Ravens are black" always has. It had passed only because the "all" reading of "birds and black" was misread.
* "Bob, who knows Mary, loves her": the clause set off by commas says something of Bob, the subject of "loves", so "her" is not Bob. It is Mary (the user: "unless it said 'herself', wouldn't 'her' have to refer to Mary?"). It had asked "Bob or Mary?".
  * Likewise "Mary, who knows Bob, loves him".
  * "Bob, who knows Mary, thinks she is smart" still asks, rightly: there "she" may be either.
* No sentence in the corpus reads differently.

Tests:
* rules-r27-ordinary-test.js has 112 checks; the five new ones fail on r27.150.
* Take-one-out: each of the three changes is caught.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### October 27: a pronoun in a "who" clause, and the subject of its verb (r27.150)

A fix to r27.149, and an older mistake found with it.

* r27.149 took a pronoun after "every" as each one's own even where the "who" clause held the pronoun, or held the verb that takes a claim. So "every student who loves her mother is kind", "every student who knows Mary loves her" and "everyone who believes that the earth is flat loves her" kept the pronoun and said nothing. Before, they had said that "her" has nothing to refer to.
  * Now the pronoun is each one's own only after the whole phrase "every" opens, "who" clause and all. It still has to come after a verb there that takes a claim, or be "their", "his", "her" or "its" before a noun.
  * "Every student who loves her mother is kind" says again that "her" has nothing in the box to refer to. Reading "her" there as each student's own is not done yet.
* The subject of a verb is the whole phrase before it, "who" clause and all.
  * "Mary" in "the woman who met Mary loves her" had been taken for the subject of "loves her" and ruled out, so "her" was the woman. Now "her" is Mary.
  * Likewise "the man that Mary loves hates her" (Mary, not the man) and "the man who bought the car sold it" (the car; it had said "it" points to nothing).
  * "Every student who knows Mary loves her" and "Bob is a student who knows Mary" give "Bob loves Mary", by universal modus ponens.
* No sentence in the corpus reads differently.

Tests:
* rules-r27-ordinary-test.js has 107 checks; the three new ones fail on r27.149.
* Take-one-out: both edits are caught.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### October 27: a quantifier binds a pronoun in its own verb phrase (r27.149)

The next item of the queue: "Everyone who cheats thinks they will win".

* "Every student believes that they are smart" says of each student that they believe it of themselves. Said of Bob, it is "Bob believes that he is smart"; with "Bob is a student", that follows by universal modus ponens.
  * The check had said that "they" has nothing in the box to refer to.
  * Without "that" ("everyone thinks they are right"), and with "their" ("every student loves their mother"), it had kept the pronoun and said nothing, so no case of it followed.
* It holds for "every", "no", "everyone", "some" and "someone"; for "they", "he" and "she" opening a claim the verb takes; for "them", "him" and "her" inside that claim ("every student thinks Mary loves them"); and for "their", "his", "her" and "its" before a noun.
* Not where the box names what the pronoun is: in "every student who loves Mary thinks she is smart", "she" is Mary, as before. Not "everyone loves him", whose "him" is someone else.
* "Bob thinks he will win" and "Bob is a person" give "Someone thinks they will win", by expository syllogism.
* "Some student thinks they will win" and "Some student thinks that they will win" are one claim; the "that" had made them two.
* "Everyone who cheats | thinks Bob will win": the verb that takes the claim had been read into the subject ("everyone who cheats thinks Bob | will win"). Likewise "the man who left | says Bob will win". "People who eat meat | smoke" is read as before.
* Colors:
  * "Believes that they are smart" goes on as "believes that he is smart".
  * "Everyone who cheats" meets "is a person who cheats". The two had been dimmed, the kind spelled two ways.
* One of the 4,542 sentences in the corpus reads differently: "Every teacher loves her job", whose "her" is now each teacher's.

Tests:
* rules-r27-ordinary-test.js has 104 checks; the four new ones that test the change fail on r27.148.
* colors-r27-inference-test.js has 136 checks; the two new ones fail on r27.148.
* Take-one-out: every edit is caught.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### October 27: "Switch on" in Review mode too (r27.148)

The user, of showing the button in Review mode and hiding it only for view-only links: "Yes".

* Review mode freezes the boxes, not the Logic panel, and the button is the panel's own switch. It had been hidden in Review mode. Now it is there, from the step's tag and in the list of steps.
* On a map opened with a view-only link there is still no button, and the tag opens the list.
* The button names the switch as the panel does: "Switch on universal syllogism", "Switch on relations", "Switch on categorical syllogism". It had used the step's name, such as "converses ‘older than’ and ‘younger than’".

Tests:
* rules-r27-ordinary-test.js has 98 checks; the two new ones in section 22 fail on r27.147. Section 18's check of a read-only map now opens the map with a view-only link; it had used Review mode.
* Take-one-out: every edit is caught.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### October 27: a step belongs to the rule it is named for (r27.147)

The user, of "a step belongs to the rule it's named for": "Yes". They had asked which is more general, conversion or transposition under ∀. Neither contains the other: transposition under ∀ takes conversion's step for "no" and more besides, while conversion's step for "some" is commutation inside "some".

* The check names each step for the first rule that takes it. If that rule is switched off, the step is off, whatever other rule could take it, and the check names the switch.
* Five steps had come back by another rule:
  * Conversion off: "Some dogs are pets", so "some pets are dogs", had passed as commutation.
  * Universal syllogism off: Barbara and Celarent had passed as categorical syllogism. Existential syllogism off: Darii and Ferio, likewise.
  * Identity transitivity off: "Bob is Al" and "Al is Carl", so "Bob is Carl", had passed as identity substitution.
  * Negated Conditional off: its step had passed as material implication.
  * "Tautological consequence" switched on: any rule switched off had passed by it.
* A rule switched off blocks no other rule's own steps, and drags none down. With commutation off, conversion still converts. With conversion off, "Bob wins and Al loses" still gives "Al loses and Bob wins", and "every raven is black and old" still gives "every raven is black".
* A rule that is off from the start, as the catch-alls are, names no step.
* r27.143's check in the rule under a quantifier is gone; this does its work.
* The check names the switch as the Logic panel does: "With universal syllogism switched on in the Logic panel (Familiar steps), the premises would give “Every raven is an animal” by categorical syllogism (Barbara)." It had given the step's name, "categorical syllogism (Barbara)", as the switch's.
* No reading changes.

Tests:
* rules-r27-ordinary-test.js, section 21: the three checks that test the change fail on r27.146.
* Take-one-out: every edit is caught but one, the removal of r27.143's check, which this release makes redundant. No suite can tell it is gone.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### October 27: the existential fallacy says how to mend the step; "Bob is James" keeps the name (r27.146)

The user, of a sentence telling the student how to mend the existential fallacy: "Sure. I don't want the unsafe version."

* "Every raven is black", so "Some raven is black", is still refused. The check now ends with the box that would mend it: "… that is the existential fallacy (“every” does not say that there are any). Add “There are ravens” and it follows."
  * The same goes for "no": "No raven is white", so "Some raven is not white".
  * The box is said in the plural the reader takes back to the kind: "There are children", "There are old ravens".
  * The sentence appears only where the step with that box is one the check takes.
  * It does not appear for a kind with "that" or "who" ("every raven that sings"), for "everyone", or for two premises (Darapti, Barbari). There, the check does not take the mended step in one go.
* "Everything is physical", so "something is physical", is still subalternation. Nothing that goes from "all" to "some" of a kind with nothing in it is certified.
* The message quotes the premise's own word: "everyone", "everybody", "nobody", "no one". It had said "all".
* "Bob is James" keeps the name. A capitalized word on its own after "is" had been made singular ("Jame", "Clemen"), so "Bob is James" did not give "James is Bob". Now it does, by identity symmetry, and "Twain is Clemens" with "Twain wrote books" gives "Clemens wrote books" by identity substitution. "Bob and Al are Greeks" is a plural, as before.
* No sentence in the corpus reads differently.

Tests:
* rules-r27-ordinary-test.js has 91 checks; the four new ones that test the change fail on r27.145.
* hints-r27-test.js: the existential fallacy's message, word for word, now ends with the box that mends it.
* Take-one-out: every edit is caught.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### October 27: "the student" is the one "a student" speaks of; "a" inside a kind; names in capitals colored (r27.145)

The user chose to read "the student" as the one "a student" speaks of, over keeping it as one fixed thing: "B".

* "If a student cheats, the student will be caught" now says what "every student that cheats will be caught" says, as "that student" and "he" already did.
* As it does for those, the check asks whether "a student" after "if" means any student, students in general, or one particular student. Read as "every", a step with Bob follows by universal modus ponens.
* A conclusion's "the student" is the one a premise's "a student" speaks of: "Every student that cheats will be caught" and "A student cheats" give "The student will be caught" by universal modus ponens.
* That reading does not apply where two premises could be the one ("A dog barked", "A dog slept"), nor to another noun.
* The Extended Mind step of r27.119 changes with this:
  * "If an AI system is reliably and routinely consulted …, then the AI system functions as a cognitive extension" had been read about one fixed AI system, and the step had been modus ponens.
  * Now the box asks what "an AI system" after "if" means. Answered "any", it reads "Every AI system that is reliably and routinely consulted …", and the step follows by universal modus ponens.
* Inside a kind, "a" and "an" are dropped the way a verb phrase drops them. "Every tool that is used by a carpenter is sharp" and "The saw is a tool that is used by a carpenter" had named the kind differently by one "a", so universal modus ponens did not take the step; now it does.
* Five of the 4,542 sentences in the corpus read differently: four kinds with "a" inside ("a mental state of a subject"), and the AI-system conditional.
* Colors:
  * A name in capitals ("NASA", "an AI system") is now found among the box's words; it had gone uncolored.
  * "A student cheats", with "the student" in the conclusion, is colored as the thing that goes on, with "cheats" meeting the kind.
* The note for a bound "the AI system" keeps its capitals: "every AI system that is consulted".

Tests:
* rules-r27-ordinary-test.js has 82 checks; the four new ones that test the change fail on r27.144.
* colors-r27-inference-test.js has 134 checks; the two new ones fail on r27.144.
* extended-mind-r27-test.js: the r27.119 step asks its question, and once answered it is universal modus ponens, with its colors. The "any" reading now reads "every AI system that is consulted".
* anaphora-r27-test.js: "the student" is the one "a student" speaks of; "the teacher" is not.
* Take-one-out: every edit is caught.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### October 27: "Switch on", from the step's tag and from the list of steps (r27.144)

The user, of a "Switch on" button in the check's hint, after two mockups (in a window from the tag, or in the list of steps): "both".

* A step that a rule this map has switched off would certify now has a way to switch that rule on. The check already named the switch: "With conversion switched on in the Logic panel (Replacement rules), the premises would give …".
* Clicking the step's tag opens the check's words, a button "Switch on conversion for this map" and "Every step…". The tag's tip says what the click does.
* In the list of steps, a "Switch on" button follows the same words, and the list stays open with the row certified.
* The button works for contraries and contradictories, for metaphysical necessity, and for any axiom of its system.
* The switch is the Logic panel's own, saved with the map; the panel switches it off again.
* Where the map is read-only there is no button, and the tag opens the list as before.

Tests:
* rules-r27-ordinary-test.js has 76 checks. The new ones that test the button fail on r27.143; the read-only one holds on both.
* Take-one-out: all 12 edits of r27.143 and r27.144 are caught.
* No reading changes.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### October 27: a switched-off rule stays off, even inside "every"; syllogism names, a switch inside Familiar steps (r27.143)

The user, of the loophole: "sure, close the loophole". Of syllogism names: "If the rule has an ordinary name, keep it; if it doesn't, default to the syllogism name; toggle syllogism names ON for those that want to replace the ordinary with syllogism names, default OFF"; and of where the switch goes: "Inside 'Familiar steps'".

* A rule switched off no longer comes back through a rule used inside "every" or "some". With conversion off, "No dogs are cats", so "No cats are dogs", had still been certified as "transposition under ∀". It is not certified now, and the check names the switch. A rule under a quantifier still takes its own steps, as in "Every raven is black and old", so "every raven is black".
* "Syllogism names" is a switch at the bottom of the Familiar steps list, set apart by a line and off by default. With it on, Barbara and Celarent are named "categorical syllogism (Barbara)" and "(Celarent)" in place of "universal syllogism". Darii and Ferio are named "(Darii)" and "(Ferio)" in place of "existential syllogism".
* The other moods already had only their syllogism names. "Poe loves every raven", so "Poe loves every crow", keeps "universal syllogism", and universal modus ponens keeps its name too.
* The switch is saved with the map. It is not counted among the group's rules.

Tests:
* rules-r27-ordinary-test.js has 70 checks; the three that test the change fail on r27.142.
* Take-one-out: every edit is caught.
* No reading changes.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### October 26: "every raven is black and old" is "every raven is black and every raven is old"; technical steps off by default (r27.142)

The user, of the rules textbooks have and arguments rarely use: "Switch those to on-by-default that you think reflect ordinary reasoning. Tell me why for both those you turned on and those you turned off."

* Quantifier distribution over a kind, new; distribution had covered only "everything" and "something":
  * "Every raven is black and old" is "every raven is black and every raven is old".
  * "Some raven is black or white" is "some raven is black or some raven is white".
  * "No raven is black or white" is "no raven is black and no raven is white"; "nothing is black or white" works the same way.
* One way only:
  * "Some ravens are black and old" gives "some ravens are black and some ravens are old".
  * "Every raven is black or every raven is white" gives "every raven is black or white".
* Not certified: splitting "every raven is black or white", joining two "some"s, or splitting "no raven is black and old".
* A new group, Technical steps, off by default, holds six rules that had been on in Familiar steps, Order and grouping, and Quantifier equivalences: absorption, predicate congruence, Boolean absorption, the ⊥ laws, the rules of passage, and the vacuous quantifier anywhere. A step that needs one of them is "not recognized", and the check names the switch.
* Kept on, because ordinary reasoning uses them: resolution, change of bound variable, and quantifier distribution ("something is black or white", so "something is black or something is white").
* A map that used one of the six shows those steps as not recognized until the switch is turned on.

Tests:
* rules-r27-ordinary-test.js has 65 checks; the five new ones fail on r27.141.
* logic-r27-basis-test.js counts fifteen groups, ten lists of switches and twenty-two familiar rules. It checks that absorption, Boolean absorption, the ⊥ laws, predicate congruence and the vacuous ∃ are off by default, and that each still works when switched on.
* logic-r27-english-test.js, logic-r27-fol-test.js, logic-r27-stress-test.js and logical-theorem-r27-test.js switch the technical steps on where they test them. The proof map in logical-theorem uses absorption for its middle step, so that map switches absorption on.
* Take-one-out: all 7 edits are caught.
* No reading changes.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### October 26: dropping a "that" clause -- "Bob is glad that Mary left", so "Bob is glad"; "shorter" has two senses; colors for a subject said once and for dropped words (r27.141)

The user, of "Bob is glad that Mary left, so Bob is glad": "Shouldn't it certify? The 'that' part of the sentence just tells us what it is that is making Bob glad." And of "The rope is shorter than the cable" giving "The cable is taller than the rope": "Perhaps not, as it should give 'The cable is longer than the rope'."

* Dropping a "that" clause, a rule of word meaning in the modifiers group: "Bob is glad that Mary left" gives "Bob is glad", in any tense ("was glad"), and after "might be". The same holds for pleased, surprised, upset, grateful, relieved, worried, ashamed, angry and the like.
* The rule leaves out "happy", "content", "proud", "confident", "sorry", "afraid", "aware", "conscious", "satisfied", "anxious" and "positive", since each can say more on its own. The check says what: "On its own, ‘proud’ can mean “vain”, which ‘proud that …’ need not." "Bob is sorry that you feel that way" is no apology.
* Not under "not": Bob may not be glad that Mary left and still be glad.
* "Shorter", "lighter" and "thinner" each have two senses: less tall or less long, less heavy or less dark, less thick or less fat. A premise does not say which, so they give no converse. The check says so and shows how to say the sense meant: "The rope is shorter in length than the cable" gives "The cable is longer than the rope".
* A converse to these words still follows, because the premise's word gives the sense: "Bob is taller than Al", so "Al is shorter than Bob".
* New converse pairs:
  * "shorter in height than" and "taller than"; "shorter in length than" and "longer than"
  * "lighter in weight than" and "heavier than"; "lighter in color than" and "darker than"
  * "darker than" and "lighter than"; "fatter than" and "thinner than"
* "Less tall than" is the converse of "taller than", for any word: "less big" and "bigger", "less heavy" and "heavier", "less good" and "better".
* The colors for "Bob, who is rich, can pay", with "Bob can pay": "Bob" now goes on with "can pay". Since r27.139 the box reads "Bob is rich, and Bob can pay", and "Bob" had been dimmed along with "who is rich".
* A step that drops words lights the words kept and dims the words dropped. In "Bob ran quickly", "Bob ran" is lit and "quickly" dimmed; r27.137 had dimmed "ran quickly" whole. In "Bob is glad that Mary left", "that Mary left" is dimmed.

Tests:
* rules-r27-ordinary-test.js has 60 checks, twelve of them new. The pairs of converses now number 29, and a word of two senses gives none. The modifiers group now has two rules, so the switched-off check names its switch as one of two.
* colors-r27-inference-test.js has 132 checks; the three new ones fail on r27.140.
* logic-r27-deductive-test.js lists the new optional rule, and logic-r27-basis-test.js counts nine lists of switches.
* Take-one-out: all 16 edits are caught.
* No reading changes.
* Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit.
* All 91 suites pass, and so does the public build's smoke test.

### October 26: existential introduction from an object of a kind -- "Bob loves a raven", so "Bob loves something" (r27.140)

* "Bob loves a raven" gives "Bob loves something" (a raven is something) and "Something is a raven"; "Bob hit some poodle", "Bob hit something". "Bob loves Mary", so "Bob loves something", was there; an object of a kind was not.
* Not "Bob loves someone": a raven need not be a person. Not "every raven", of which there may be none; not another kind; not "almost hit"; not after a verb like "fears", whose object may be no real raven. "Does not love a raven" and "taller than a poodle" still ask which they mean, as before.

Tests. rules-r27-ordinary-test.js (48: two new, failing on r27.139). Take-one-out: both edits are caught. No reading changes. Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit. All 91 suites pass, and the public build's smoke test.

### October 26: a clause or a phrase set off by commas -- "Bob, who is rich, can pay" (r27.139)

The user's rule: commas settle grouping. A "who" or "which" clause, or a phrase naming what the thing is, set off by commas after a name or "the ...", says something of it, a claim of its own. These had been read as one claim, with the note "a comma inside the subject sets off a phrase".

* "Bob, who is rich, can pay" reads "Bob is rich, and Bob can pay"; "The dog, which barked, left" reads "The dog barked, and the dog left"; "Mark Twain, who wrote Huckleberry Finn, was born in Missouri" gives "Mark Twain wrote Huckleberry Finn".
* "Bob, a doctor, can pay" reads "Bob is a doctor, and Bob can pay"; "Paris, the capital of France, is big", "Physicalism, the view that everything is physical, is popular" the same way.
* Not "Bob, who I like, can pay", whose clause has a subject of its own; not a list ("Bob, the dog and the cat left"); not "Bob, however, can pay"; not inside an "if". A verb must follow the second comma, one the reader knows as a verb.
* The syntax tree shows the box as read: "[the match] was scheduled for noon, and the match is canceled" for "The match, which was scheduled for noon, is canceled".

Tests. syntax-r27-test.js (111: three new; the bracket of "The match, which was scheduled for noon, is canceled" is now the two claims). anaphora-r27-test.js: three checks had kept "Bob, the teacher,", "the dog, a terrier," and "Poe, which is a raven," read as one claim, guarding that the commas between adjectives (r27.87) and a "which" for what a clause says did not reach them; each is now two claims, and the "which" is still no clause's. Take-one-out: the one edit is caught. Of the 4,542 sentences from the suites, six read differently, each a clause or phrase set off by commas, now two claims. Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit. All 91 suites pass, and the public build's smoke test.

### October 26: overlapping rules made separate (r27.138)

The user, of rules that take each other's steps when one is switched off: "How about both? Those that should be separate rules with separate steps are made so, and those that necessarily overlap are put under one switch." These are the first kind: a rule no longer takes a step that a narrower rule takes.

* The constructive dilemma, not where both consequents are one claim: that is proof by cases. Switched off, proof by cases had handed its steps to the dilemma.
* Substitution of equivalents, only inside a larger claim: with "A if and only if B", "A" itself or "not A" is biconditional elimination's, which had handed them over when switched off.
* Double-negation replacement, not of a whole claim: "it is not the case that it is not the case that Bob left", so "Bob left", is double-negation elimination's.
* Contraposition, not of a conversion: "No dogs are cats", so "No cats are dogs", is conversion's, which had passed to contraposition when switched off.
* With these switched off, the check now names the switch (r27.135). Each rule still takes its own steps.
* Not yet: those that overlap of necessity -- identity transitivity, which is substitution into "b = c"; the syllogisms named both by figure ("universal syllogism") and by mood ("Barbara"); a rule under a quantifier that takes a step a rule switched off would ("transposition under ∀" for conversion). Their switches, and an "Advanced" group, are a change to the Logic panel, put to the user first.

Tests. rules-r27-ordinary-test.js (46: four new, three failing on r27.137). Take-one-out: each of the 4 edits is caught. No reading changes. Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit. All 91 suites pass, and the public build's smoke test.

### October 26: dropping a modifier (r27.137)

The user, of "Bob ran quickly to the store, so Bob ran to the store": "Where would this be? In the semantics option?" A group of its own in the Logic panel, "Word meaning: modifiers", after relations, on by default.

* A word of manner, time or degree left out: "Bob ran quickly" gives "Bob ran"; "Bob carefully opened the door", "Bob opened the door"; "Bob ran quickly to the store", "Bob ran to the store"; "Bob left yesterday", "Bob left"; "Bob is very tall", "Bob is tall". One or more at once ("Bob ran very quickly", "Bob ran").
* Not a word that says it may not be so: "almost", "nearly", "allegedly", "apparently", "supposedly", "possibly", "probably", "hardly", "rarely", "never" and the like. "Bob almost won" does not give "Bob won".
* Not under a denial: "Bob did not run quickly" does not give "Bob did not run".
* Not after a verb whose manner word completes it: "Bob behaved badly" does not give "Bob behaved", which says he behaved well; likewise "treat", "fare", "do", "go", "act", "word", "phrase".
* Not a noun in -ly ("Bob visited family"), nor a phrase ("Bob ran to the store" does not give "Bob ran": "to the store" may be what "ran" needs, as "on" is in "relies on"). A non-subsective adjective was already asked: "a former president need not be a president".

Tests. rules-r27-ordinary-test.js (42: four new). logic-r27-deductive-test.js: dropping a modifier among the optional rules. logic-r27-basis-test.js: fourteen groups. Take-one-out: each of the 4 edits is caught. No reading changes. Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit. All 91 suites pass, and the public build's smoke test.

### October 26: relations -- converses, symmetric, transitive, asymmetric (r27.136)

The user agreed to "a 'Word meaning: relations' group, built like the opposites one". It is a group of its own in the Logic panel, after "knows that", on by default, its steps named by their relation.

* Converses, 23 pairs: "Bob is taller than Al" gives "Al is shorter than Bob", and back; denied too ("Bob is not taller than Al", "Al is not shorter than Bob"). Older and younger, bigger or larger and smaller, heavier and lighter, faster and slower, richer and poorer, stronger and weaker, higher and lower, earlier and later, greater and less, better and worse, wider and narrower, thicker and thinner, deeper and shallower, louder and quieter, longer and shorter; "above" and "below", "before" and "after", "north of" and "south of", "east of" and "west of", "parent of" and "child of", "ancestor of" and "descendant of". "More famous than" and "less famous than", for any adjective. As with contraries, a word of two senses is read in the sense the other word gives it: "shorter" than the taller, or than the longer.
* Symmetric: "married to", "next to", "near", "beside", "adjacent to", "similar to", "equal to", "different from", "a sibling of", "a cousin of", "a spouse of", "a neighbor of"; the verbs "met" and "married". "Bob is married to Al" gives "Al is married to Bob".
* Transitive: every comparative ("taller than", "smarter than", "more famous than"), "above", "before", "north of", "an ancestor of", "part of", "equal to". "Bob is taller than Al" and "Al is taller than Cy" give "Bob is taller than Cy".
* Asymmetric: every comparative and every order, "parent of" and "child of". "Bob is taller than Al" gives "Al is not taller than Bob".
* Not "taller" both ways; not "similar to" or "parent of" passed along; not of "a man", which is no one thing; not "loves", which the list does not have; not "other than".

Tests. rules-r27-ordinary-test.js (38: eight new, for every pair both ways and denied, each kind, what does not follow, the panel and the switch). logic-r27-deductive-test.js: relations among the optional rules. logic-r27-basis-test.js: thirteen groups. Take-one-out: each of the 5 edits is caught. No reading changes. Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit. All 91 suites pass, and the public build's smoke test.

### October 26: the universal syllogism after a verb; "there are dogs"; every invalid syllogism named; a rule switched off says so (r27.135)

* The universal syllogism after a verb: "Poe loves every raven" and "Every crow is a raven" give "Poe loves every crow"; "Poe loves no raven" (or "does not love any raven") gives "Poe loves no crow". The existential one ("hit some poodle", so "hit some dog") was there; this is its twin, narrowing the object where that one widens it. Not after a verb like "fears", whose object may be no real raven, nor to a wider kind, nor from "every" to "no".
* "There are dogs" says what "some dogs exist" says: with "All dogs are mammals", it gives "Some dogs are mammals". Without it, that step is still the existential fallacy.
* Every categorical syllogism that is not valid is named by the first rule of the syllogism it breaks, in the tag and in the reason: the middle term not said of all of its kind in either premise (undistributed middle), a term said of all of its kind in the conclusion and not in its premise (illicit major, illicit minor), two denials (exclusive premises), an affirmative conclusion from a negative premise, a negative conclusion from affirmative premises, "some" from two "all"s (the existential fallacy). Only undistributed middle, the existential fallacy and the converse of "all" had been named; the rest were "? not recognized". "Some ravens are not black", so "Some black things are not ravens", is illicit conversion, as for "all".
* A rule a map has switched off: the check says which switch would give the step (the user: "for all inferences that are not validated by the base logic, ... the option to turn on the optional rule that would validate the inference"). "With modus tollens switched on in the Logic panel (Familiar steps), the premises would give “It does not rain”." Not for the catch-alls or the extra rule instances, which give whatever truth tables do, nor for order and grouping, which has its own reason ("the two differ only in the order or grouping of their parts"). Contraries, modal steps and "knows that" had said so already; "knows that" now says it as every rule does. A button that switches the rule on is a visual change, so it waits for a mockup.

Tests. rules-r27-ordinary-test.js (30: ten new, eight failing on r27.134; the expository syllogism switched off now names its switch, where it had said "takes two steps"). Take-one-out: 5 of the 6 edits are caught; the sixth removes a message the new hint leaves unreachable. No reading changes. Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit. All 91 suites pass, and the public build's smoke test.

### October 26: rules of ordinary reasoning -- factive verbs, the expository syllogism, "either way", existential introduction in either order; "glad that" read as a claim after it (r27.134)

The user asked that the app have "all the basic logical rules that we use in ordinary reasoning", and agreed to add the missing ones: "if expository syllogism is a known rule, we can add it to optional rules"; of factives, "Maybe the T axiom could be on by default"; of "either way", "we can add it as an optional rule".

* Factive verbs, a group of its own in the Logic panel, "Word meaning: “knows that”", on by default. "Bob knows that Mary left" gives "Mary left", whatever is known: "all men are mortal", "if it rains, the game is off", a denial, a compound. Likewise "realizes", "recognizes", "learned", "remembers", "understands", "noticed", "sees", "discovered", "regrets", "forgot", "proved", "showed", "established", "is aware that", "is glad that", "is sorry that", and "it is known that". Not "believes", "thinks", "says", "hopes", "is sure that": what is believed can be false. Not a denial: "Bob does not know that Mary left" gives nothing. Not a "that" inside the subject: "The man who knows that Mary left is sad". A step of two had said the checker had no rule for "know"; it now names the box to add. Switched off, the check says what would give the step.
* A soundness fix. "Bob is glad that Mary left" had been read as "Bob is glad, and Mary left Bob", a relative clause after "glad", so it gave "Mary left Bob" by conjunction elimination. "Glad", "sorry", "aware", "proud", "surprised" and the like now take a claim after "that", as "sure" and "certain" did. "A dog barked, and Bob is glad that dog left" is read as "... Bob knows that dog left" is: it had been one unread claim. "Bob is glad that Mary left" no longer gives "Bob is glad", which came only from the misreading; "Bob is sure that Mary left" never gave "Bob is sure".
* The expository syllogism, a familiar step beside universal modus tollens: "Bob is a student" and "Bob passed" give "Some student passed" in one step, where it had taken conjunction introduction and then existential introduction. Either order; denied ("Some student did not pass"); with "someone" ("Bob is a person", "Bob loves Mary", so "Someone loves Mary").
* "Either way", a familiar step beside the destructive dilemma: "If it rains, then the game is off" and "If it does not rain, then the game is off" give "The game is off". With "It rains or it does not rain" said too, proof by cases gave it already.
* Existential introduction in either order: "Socrates is wise and Socrates is a man" and "Poe is a black raven" give "Some man is wise" and "Some raven is black". English cannot say "a raven black", and conjunction does not care about order.

Tests. rules-r27-ordinary-test.js (new, 20 checks; 10 fail on r27.133, the others guard what must not follow). logic-r27-deductive-test.js: the two new familiar steps and factive verbs among the optional rules. logic-r27-basis-test.js: twelve groups; Familiar steps twenty-four rules. hints-r27-test.js: "Poe is a raven" and "Poe is black" give "Some raven is black" in one step now, so the two-step hint is checked with "Something is a black raven"; "we know that" and "have shown" give what is known or shown, and a step of two names the box to add (where it had said the checker had no rule). Take-one-out: each of the 15 edits is caught. Of the 4,542 sentences from the suites, none reads differently. Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit. All 91 suites pass, and the public build's smoke test.

### October 26: the highlighter -- a kind in its parts; "only"; words two clauses share; a kind going on denied (r27.133)

* "Whoever can vote is a citizen; Bob is a person; Bob can vote ∴ Bob is a citizen" had dimmed "Whoever can vote", "is a person" and "can vote", as if the step used none of them: the kind was matched whole, and no premise says "a person who can vote". A kind with parts that meets nothing whole is now taken in its parts: "whoever" meets "is a person" and "can vote" meets "can vote", each in its own color. Likewise "anyone who can vote", and "every raven that sings" beside "Poe is a raven" and "Poe sings".
* "Poe is a raven that sings", beside "Every raven that sings is black", had been dimmed. It now meets the kind whole.
* "Only citizens can vote", "None but citizens can vote" and "If something is a raven, then it is black" had gone uncolored in certified steps: their words are not in the order of their reading ("all who can vote are citizens"). Each part is now found by its own words: "can vote" meets, "citizens" goes on.
* Words two clauses share. "Bob and Mary left" is read as "Bob left" and "Mary left". The first had been found across all four words, so "Mary left" went unfound: with "∴ Mary left" the whole box was dimmed, and with "∴ Bob left" all of it went on. Each part is now found for itself, past the words another part has: for "Mary left", "Mary left" goes on and "Bob" is dimmed. A word two parts share takes the color of the part that goes on, else of the part that meets. Words between them that belong to neither are left plain: the "and", the "not both" of "Bob and Al did not both leave". Likewise "Bob sang and danced", "Bob is tall, rich and happy", "Bob, Al and Cy left", "Either Bob or Al is guilty" and "Neither Bob nor Al left".
* Universal modus tollens: "Every raven is black; Poe is not black ∴ Poe is not a raven" had left "Every raven" plain, though the conclusion denies it, while modus tollens underlines its "if" part. "Every raven" now goes on denied, with the red dashes, as "every raven" already did in "Poe loves every raven; Poe does not love Fido ∴ Fido is not a raven". So does "can vote" in "Only citizens can vote; Bob is not a citizen ∴ Bob cannot vote".
* Not changed: "No ravens are white; Poe is a raven ∴ Poe is not white" still underlines "are white" as going on denied, as agreed in r27.75. That is put to the user again, since the conclusion agrees with what the premise says of ravens.

Tests. colors-r27-inference-test.js (129: eleven new checks, each failing before). Take-one-out: 5 of the 6 edits are caught; the sixth removes a line the new code left unused. No reading changes: the highlighter reads nothing new. Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit. All 90 suites pass, and the public build's smoke test.

### October 26: the weather's "it" after "if", "unless", "when"; "it is Tuesday"; one sheep may be "it" (r27.132)

The user's rule (r27.125): "it is cold" after a thing is asked, the weather among its readings, written with the "it" clause first.

* "The game is cancelled unless it is sunny" had offered "the game is sunny" and "the fact that the game is cancelled is sunny", neither the one meant. The weather's reading had been written only after "and", or for "if A, then it is cold". Now its clause goes first after "if", "unless", "when" and the like: "Unless it is sunny, the game is cancelled", "If it is cold, the game is cancelled", "When it is sunny, the game is on".
* Read back, "Unless it is sunny, the game is cancelled" had read "it" as the game: the check that keeps a weather's "it" had its own, shorter list of the weather's words, without "sunny". The two lists are one now.
* A day of the week is the time's: "The street is wet and it is Tuesday" asks whether "it" is the street or the time.
* "The sheep is hungry and it is cold" had asked nothing: "the sheep" had been many only, so "it" could be nothing in the box but the weather. "The sheep is", one sheep, may now be "it", and so it is asked, as with "the dog". That changed an old check, "The sheep is hungry and it is noisy" read as the sheep: "noisy" is a word of the surroundings, and the sentence now asks. The check of a pronoun's number now uses "white", and a new one says the "noisy" sentence asks.

Tests. anaphora-r27-test.js (115: the weather after "if", "unless", "when"; the time; one sheep); warrant-r27-test.js (the number check with "white", and "noisy" asked). Take-one-out: each of the 5 edits is caught. Of the 4,542 sentences from the suites, only the sheep's reads differently. Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit. All 90 suites pass, and the public build's smoke test.

### October 26: "both" after a subject, "not both", and "not only ... but also" (r27.131)

The user: "parse language into its syntactical components correctly".

* "Bob and Mary both left" had kept "both" in what was said ("both left"), so "Bob left" did not follow. "Both" or "each" after the subject now says it of each, as "both Bob and Mary" does; so too "Bob and Mary have both left".
* "Bob and Al did not both leave" had been read as neither leaving, with a verb "bothed leave". "Not" before "both" now denies that both did, so with "Bob left" it gives "Al did not leave" (conjunctive syllogism). "Bob did not leave or Al did not leave" gives it by De Morgan's laws, and it gives neither denial alone. "Bob and Al both did not leave", "not" after "both", denies it of each.
* "Bob is not only rich but also happy" had asked whether Bob is "not both only rich and happy"; "Bob is not only rich, but he is also happy" had been read as a denial. "Not only ... but" now says both: "Bob is rich", "Bob is happy". "Not only is Bob rich, but ..." was read so already; "Bob is not only rich", with no "but", is as before.
* Found beside it: "Bob, Al and Cy each left" had been made "both Bob, Al and Cy left", and read as Bob's "al". A list of three or more takes no "both".

Tests. syntax-r27-test.js (108: "both" after a subject; "not only ... but also"). Take-one-out: each of the 4 edits is caught. The 4,542 sentences from the suites read as before. Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit. All 90 suites pass, and the public build's smoke test.

### October 26: "they" of one person, bound as "he" is; "that student" for a condition's "a student" (r27.130)

The user writes "they" of one person, and the students do. Of the fixes proposed: "I agree with you on everything."

* "If anyone cheats, they will be caught" had been "✗ no referent", and "If someone cheats, they will be caught" was read as one claim. With "he", both had been read as "everyone who cheats will be caught". Now "they" is bound as "he" is, said in the singular: "they lose" is "loses", "they are punished" is "is punished", "they will be caught" as it is.
* A denied consequent is read as "no one who ...": "If someone cheats, they do not win" says what "no one who cheats wins" says. It had been read as one claim, with "he" too, since "everyone who cheats does not win" asks which "not" is meant.
* "If a student cheats, that student will be caught" -- "that student", "this student" -- is the student of the condition, as "he" would be (every student that cheats will be caught). It had been read as one claim.
* Not "the student": "If an AI system is consulted, then the AI system is reliable" keeps its words, the same in each box, for the modus ponens r27.119 gave it. Binding it so had broken that step of the Extended Mind map, which its suite caught.

Tests. anaphora-r27-test.js (112: "they" of one person; "that student"). Take-one-out: each of the 6 edits is caught. The 4,542 sentences from the suites read as before. Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit. All 90 suites pass, and the public build's smoke test.

### October 26: the opposites list made sound -- a word of two senses, verbs of change, an outcome of nothing, a pair of persons only (r27.129)

The user asked for "a complete dictionary of English contraries and contradictories". Of the fixes proposed: "I agree with you on everything."

* Before growing the list, it had to stop certifying steps that do not follow. Each of these had been certified:
  - "Bob is dangerous", so "Bob is not safe" (a dangerous man in his bunker is safe);
  - "The stock rose today", so "The stock did not fall today" (it can do both before lunch);
  - "Prices increased this year", so "Prices did not decrease this year";
  - "Bob won", so "Bob did not lose" (two games);
  - "The rock is not guilty", so "The rock is innocent".
* Now:
  - "dangerous" and "safe" are no pair: "safe" may only say that a thing is not in danger.
  - "Rise" and "fall", "increase" and "decrease" are gone: one thing does both in a day.
  - An outcome is opposed only with what it is of: "Mary lost the race" gives "Mary did not win the race"; "Bob won" gives nothing.
  - "Guilty" and "innocent" deny each other of anything ("the man was guilty", so "not innocent"). But from "not guilty" to "innocent" takes a premise that it is a person: "The man was not guilty" and "The man is a person" give "The man was innocent". Without that premise, the hint says so: "‘guilty’ and ‘innocent’ are contradictories only of a person: “Socrates was not guilty” gives “Socrates was innocent” once it is shown that ‘Socrates is a person’." Where the step needs no such premise, a premise that gives it is not needed, as for any step.
* 75 pairs, 8 of them contradictories (78 before).

Tests. opposites-r27-test.js (29: a word of two senses, verbs of change, an outcome, a sort; the count and the "each one's denial gives the other" check, now with the sort premise where a pair has one). Take-one-out: each of the 7 edits is caught. The 4,542 sentences from the suites read as before. Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit. All 90 suites pass, and the public build's smoke test.

### October 26: a clause after "after", "before", "as" belongs to the verb, not the subject (r27.128)

The user: "parse language into its syntactical components correctly". Of the fixes proposed: "I agree with you on everything."

* "Mary left after Bob arrived" had been read "[Mary left after Bob] arrived". A participle's phrase after its noun ("swans seen so far") ran on past "after", so a thing called "Mary left after Bob" arrived. With "Everything that arrived was greeted", it was certified to give "Mary left after Bob was greeted", which does not follow: Bob arrives at one, Mary leaves at two, Bob is greeted at three. Likewise "Mary acted as Bob would act", so "Something would act".
* Now the words settle it where they can, past "after", "before", "since", "until", "till", "as" and "like":
  - A form that is only a participle says which thing is meant ("the man seen after the party | left early", "the book written before the war | sold well").
  - A name says no such thing ("Mary | left after Bob arrived").
  - Nor does a verb that takes no object ("the dog | died before the vet arrived").
  - A verb that must have an object, with none after it, is not the verb there ("the letters sent after the election | arrived late").
  - A word that opens the box alone, and that no list knows as a noun, is a name by its place.
* Where both groupings are English -- "The dog left after Bob arrived", "Every dog left after Bob arrived" -- it is asked where a step turns on it, as a generic is: '"left after Bob" may say which dog is meant, or what the dog did'. Its readings are "the dog that was left after Bob arrived" and "the dog left, after Bob arrived". Until it is answered, the box is read as its first reading says, word for word. So a step follows only where it follows on both ("if the dog left after Bob arrived, then Al cried").

Tests. syntax-r27-test.js (105: a clause after "after", "before", "as"). Take-one-out: each of the 8 edits is caught. Of 4,542 sentences gathered from the suites, the 14 this is about read differently, and the rest as before. Not run here: the student corpus, the fallacy corpus, the soundness sweep and the highlighter audit (dev-tools/ is not in this checkout). All 90 suites pass, and the public build's smoke test.

### October 24: a clause by the syntax tree, where the word lists do not know its verb (r27.127)

"Bob likes the cat and the dog and the dog likes Bob" was read as one claim. I had said "the dog likes" was taken for a noun; the user: "shouldn't the part of speech of each of these phrases be evaluated by the internal syntax tree? There's no way 'the dog likes' should be taken as a noun if the internal syntax tree works." It was not the tree's reading -- it reads "likes" there as the verb -- but the "and" splitter's.

* Asked whether a clause begins at "the dog", the tree had said it could not tell: "the dog and the dog likes" is no subject and its verb. The splitter then guessed, split after "the cat", found "the dog and the dog likes Bob" no clause, and glued the whole back into one. A verb in -s, like "is" (r27.125), takes no subject joined by "and": no clause begins there, and the sentence is "Bob likes the cat and the dog" and "the dog likes Bob".
* With verbs no word list knows -- "Bob feeds the cat and the dog and the dog adores Bob" -- the tree could only call "feeds" and "adores" words that may be verbs, and the splitter fell back on an older test, which found no clause in "Bob feeds the cat and the dog". The tree now takes a clause by its whole shape: a subject, a word that can be its verb, and an object that ends the clause. "The dog adores Bob" is a clause whatever the lists know; "the dog adores" alone may still be one noun phrase.
* Where the tree cannot tell a singular from a plural ("the dog adore Bob" passes, "the dog" being unmarked), "Bob likes Rex and the cat and the dog adore Bob" is asked, as a sentence with two groupings is.

Tests. syntax-r27-test.js (98: verbs in -s and verbs no list knows). Take-one-out: each edit is caught. The corpora read as before; none of the 118 fallacies is certified; the soundness sweep finds no false validity. All 90 suites pass, and the public build's smoke test.

### October 24: a comma before "and" divides clauses (r27.126)

The user: "Independent clauses in the same sentence should be divided by commas. And we can use 'both... and' and 'either... or' for disambiguation, no?" Of "Bob met Al and Cy, and Al met Dee": "I read: 'Bob met Al and Cy. Al met Dee.'"

* So it is now read. It had been "Bob met Al" and "Cy, and Al met Dee", "Cy, and Al" taken for one subject -- so "Al met Dee" did not follow from it. Two that a comma before "and" sets apart are no one subject; a list of three ("Al, Cy, and Dee") keeps its comma.
* With no comma -- "Bob met Al and Cy and Al met Dee" -- the "and" before "Cy" may join two clauses ("Cy and Al met Dee") or two names (whom Bob met), and the checker asks: "Bob met Al, and Cy and Al met Dee" or "Bob met Al and Cy, and Al met Dee", each reading with the comma that says which. Only where both are English: not "Mary left and Bob and Ann cried" (before "Bob", nothing for it to join), nor "Bob likes Al and Cy and Al likes Dee" ("Cy and Al likes" is no English).
* "Both ... and" and "either ... or" already group what they hold, and readings use them where a comma cannot say it ("both A and B, or C"). Here the comma says it; "both" would also have said "each" of a subject ("both Cy and Al met Dee"), which is asked on its own.

Tests. syntax-r27-test.js (95: a comma before "and"). Take-one-out: each edit is caught. The corpora read as before; none of the 118 fallacies is certified; the soundness sweep finds no false validity. All 90 suites pass, and the public build's smoke test.

### October 24: "it is cold" after a thing asked, the weather among its readings; how a step's boxes were read, on a step that follows too; joined words before "is" (r27.125)

Of two ways to read "The street is wet and it is cold" -- "it" as the weather by default, with a note, or a question -- the user first chose the default. Built, it read "If Poe is a stove, then it is hot" as the weather too, which an old test of the user's rule (competing readings block a certification) caught; and a question could after all be answered in the box's own words. Shown both, the user chose the question.

* "It is cold", "it is hot", "it is late", "it is dark" after a thing now ask whether "it" is that thing or the weather (or the time): "“it” may be “the street” or the weather". The weather's reading puts the "it" clause first -- "It is cold and the street is wet", "It is hot if Poe is a stove", "If it is cold and the street is wet, then Bob stays in" -- where nothing before "it" is a thing, and so it reads as the weather, in the box's own words. It had offered the street, or "the fact that the street is wet is cold", which no one means; that reading is gone where the weather's is offered. Where the clause cannot be moved in front ("Bob thinks that the street is wet and it is cold"), it asks as before. "It is spicy" is no weather. Read so, a conjunction's order changes: a step that needs it in the old order takes commutation too. And "In the old house, it is cold" no longer says that "it" has nothing to refer to.
* A step that follows now says, in its tag's tip and in the list of steps, how its boxes were read where their words left it open: "his" as "Otto", words cut short ("Otto's notebook can't" as "Otto's notebook can not automatically influence reasoning"), a pronoun bound by "every" or "someone", "each other" -- so that a wrong guess shows on a step that follows, too. Boxes read the same way are named together, the reading once. What the reader does not take apart ("while" read as one claim) is not said there: the step follows without it. It had been said only where a step did not follow.
* Found beside it: "Bob met Al and Cy, and Al is tall" had been read as "Bob met Al" and "Cy, and Al is tall", the second unread -- "Cy and Al" taken for the subject of "is" -- so "Al is tall" did not follow from it. Words joined by "and" take "are", not "is": the clause begins at "Al", and Al and Cy are whom Bob met. So too before "was", "has", "does", and "Bob likes the cat and the dog, and the dog is tall". Only where "and" joins them: "Socrates is wise" and "the news is good", which end in -s, keep their "is". Where the verb does not show its number ("... and Al met Dee"), the reading is as before.

Tests. anaphora-r27-test.js (107: the weather among the readings, the notes on a step that follows); syntax-r27-test.js (91: words joined by "and" before "is"). Take-one-out: each edit is caught. The corpora read as before; none of the 118 fallacies is certified; the soundness sweep finds no false validity. All 90 suites pass, and the public build's smoke test.

### October 24: "everything that is not black is not a raven", and the rules after a verb model-checked (r27.124)

The user: "If there's anything else in the mapper that needs to be added/deleted/edited, please do." And, of verbs like "dreams of": "I don't want to assume a specific ontology" -- a verb is read as a relation, which takes no stand on what there is.

* "Everything that is not black is not a raven" asks, rightly, whether it denies it of each one or denies that it holds of all ("all that glitters is not gold"). Its readings had taken out the wrong "not" -- the one in the kind, "that is not black" -- so that the first read "nothing that is black is not a raven", another claim, and neither could be written into the box. They are now "nothing that is not black is a raven" and "not everything that is not black is a raven"; "whatever ... not" has its "nothing that ...", and "it is not the case that whatever ...". Chosen, the first gives "All ravens are black", so the box, by contraposition.
* A reading keeps the box's capitals for its names only: "Not everything ...", not "Not Everything ...".
* The model checker that judges every certified first-order step now judges the rules r27.115-r27.120 added, the verb read as a relation: the kinds after a verb ("Poe loves some raven", "every raven is a crow", so "Poe loves some crow"; 300 steps with their look-alikes, 89 certified, none invalid), and "anything that is a part of a thing is smaller than that thing" with its case, with "a person ... that person" only once the step shows the one it names to be a person (42 certified, none invalid).

Tests. reading-r27-chooser-test.js (32); logic-r27-fol-test.js (33: the kinds after a verb, "a thing ... that thing"). Take-one-out: each edit is caught. The corpora read as before; none of the 118 fallacies is certified. All 90 suites pass, and the public build's smoke test.

### October 23: every premise of a certified step placed (r27.123)

The user: "is the proposition highlighter working for all types of propositions? I want to make sure that both are rigorous" -- and, of the fixes proposed, "Just the highlighter."

An audit: in a certified step every premise takes part, so the painter should find how each one does. Where it found none of a premise's clauses -- in the conclusion, or in another premise -- it had painted the premise whole, as if all of it went on. Of 244 certified steps in the student corpus and the user's saved maps, 15 had such a premise, and so did 14 kinds of step in a catalog of every rule: the painter matched whole clauses, and split one into what it is about and what it says only where the step had "all" or "some".

* Such a premise is now taken in pieces, matched coarsest first: what a claim is about, and what it says -- that in its parts ("a black raven": black, raven), as the name it gives ("is Samuel Clemens"), or as a verb and its object ("loves | every raven"); an identity's two names; each claim in a compound with no words of its own ("not both black and white").
  - "Mark Twain is Samuel Clemens", "Mark Twain wrote Huckleberry Finn", so "Samuel Clemens wrote Huckleberry Finn": "Mark Twain" meets in the two premises; "Samuel Clemens" and "wrote Huckleberry Finn" go on.
  - "Poe is a black raven", so "Poe is black": "Poe" and "black" go on, "raven" dimmed; so "there is a black raven": "Poe" dimmed.
  - "Poe loves every raven", "Fido is a raven", so "Poe loves Fido": "every raven" meets "is a raven"; "Poe loves" and "Fido" go on. Back by modus tollens, "every raven" goes on denied and "does not" is red against "loves"; "loves everything", so "loves Fido": "everything" goes on as "Fido".
  - "Bob is tall", so "Bob is not short": "tall" goes on as its contrary. An objection's word against its box ("have" against "lack") is red, as before.
  - In symbols, "a = b" and "F(a)" had no words to color: "a = b", "b = c", so "a = c" -- "b" meets, "a" and "c" go on.
* Painted whole now only where the premise is another wording of the conclusion: "Poe is not not black", so "Poe is black"; quantifier negation; "∀x ∀y", so "∀y ∀x".
* Nothing that was placed is painted otherwise: of 360 steps in the corpus and the saved maps, the 17 premises that had been painted whole are painted in pieces, and no other.

Tests. colors-r27-inference-test.js (118; section 10 new): every premise of 47 certified steps placed, a rule or two each, but another wording of the conclusion; the pieces above. Take-one-out: each edit is caught. All 90 suites pass, and the public build's smoke test.

### October 23: the reading chooser walks on (r27.122)

The user, of the Extended Mind map: "going with the recommended fixes infected other nodes with '? generic'. But maybe that's the point?" It is: a box means one thing in every step that uses it, and step 4's answers ("some") left step 3 and the rebuttal with "some" on one side and a bare plural on the other -- each had followed on any reading, its two plurals alike. Of three mockups (warn, include, walk on), the user chose the window that walks on, with the warnings, and rows shortened.

* After a rewrite, the window stays open on what now asks: the step itself, if it still does, and each step that uses a box just rewritten -- "✓ The step follows by existential syllogism", then "Other steps that use the boxes you changed now ask:" and their questions. The Extended Mind map: two presses, and every step certifies.
* Under a reading that gives the step, a note says what it would set off in another step that uses the same box, worked out on a copy of the map after the window opens: "Another step uses this box. It will then ask for “Anything that plays … as some mental states of a subject …”." Or that it would no longer follow.
* A row shows what its reading changes -- "…as some non-occurrent beliefs within his brain." -- with the box whole on hover; whole where little would be left out.

Tests. reading-r27-chooser-test.js (31; section 7 new); five suites that read a row's words read them whole, from its title. Take-one-out: each edit is caught. All 90 suites pass, and the public build's smoke test.

### October 23: the reading chooser, with several questions (r27.121)

The user, of the Extended Mind map: "it seems impossible to fix it using the suggestions in the ?generic window."

* The window had no limit to its height and could not scroll. Step 4's three questions, with the bridging premise taken out, made it 932 px tall; on a 768 px screen the third question's rows and its button were below the screen, out of reach. It now scrolls where it is taller than the screen.
* Each question had its own button, which wrote its one box and closed the window, though the readings that give the step are marked "with the others as marked". Where a window asks several questions, one button, kept in view at its foot, now writes every box a reading is chosen for -- "Rewrite the boxes this way" -- as one step to undo. A window with one question is as it was.

Step 4, its three marked readings chosen and the button pressed once, follows by existential syllogism. Steps 3 and the rebuttal then ask one question each ("some" in step 3's rule, "any" in the rebuttal's "then"); answered, every step in the map certifies.

Tests. reading-r27-chooser-test.js (24; section 6 new). Take-one-out: each edit is caught. All 90 suites pass, and the public build's smoke test.

### October 22, night: the kinds after a verb (r27.120)

The user, of step 4 of the Extended Mind map: "It says, 'All As are Bs', 'F plays the role of an A', so, 'F plays the role of a B', no?" And, of a rule that would read it so: "If it's strictly speaking ambiguous, then no. The ambiguity checker would need to be able to offer a suggestion."

* Existential syllogism with the kinds after the verb: "Bob hit a poodle" (or "some poodle") and "every poodle is a dog" give "Bob hit a dog", as "some F is G" and "every G is H" give "some F is H". A rule worded "a subject ... that subject" is said of the one the objects name: "... play the same causal/explanatory role as some non-occurrent beliefs within his brain" and "All non-occurrent beliefs within a subject's brain are mental states of that subject" give "... as some mental states of Otto". Not after "fears", "seeks" and their kin, a modal or "not"; not from a dog to a poodle; not with an adjective kept ("a large mouse" is no large animal); not what "is" says ("is a mental state of Otto" is a predicate, and that step is universal modus ponens, as before).
* Where an object can mean more than "some" of its kind, the step asks. A bare plural ("the same role as non-occurrent beliefs") may mean some of them, all of them, or what holds of them in general. "A" in a comparison ("taller than a poodle", "the same role as a belief") may mean some one or any one. After "not", "any" takes the place of "some". A step that follows on a reading and not as written waits, as one turning on "birds fly" does, and these questions are asked together with the generics the step turns on: step 4 as the map words it asks three -- of its premise, of the rule it uses, and of its conclusion -- and says the readings that give it. Each reading is the box's own words with "some", "all", "any" or "in general" put in, and choosing one writes it into the box. "Poe loves ravens", "Fido is a raven", so "Poe loves Fido" asks too, read as "all". A step that follows as written asks nothing: step 3, its two "mental states" alike, is as it was.
* A plural with a phrase or a clause after it is a generic, as "ravens are black" is: "Non-occurrent beliefs within a subject's brain are mental states of that subject", "Students who study pass" and "Ravens in the park are black" ask what they mean where a step turns on it. They had been read as one thing's name.
* "Beliefs within his brain" names the kind "belief within his brain", as "beliefs in his brain" does: "within", "inside", "beyond" and their kin start a phrase after a noun, and an object's "some" ends before them ("some beliefs within his brain" is "some belief within his brain").
* "Does not own any poodles" denies "owns some poodles": after "not" (or in a condition), "any" and a plural are read as "some" and it. The plural had been kept.
* Colors: the verb's words go on to the conclusion, the object meets the rule's kind, and the rule's predicate goes on as the conclusion's object.

The Extended Mind map. As the map stands, with the premise added for step 4, nothing changes. Without that premise, step 4 asks its three questions; answered ("some", "all", "some"), it follows by existential syllogism. Then step 3's rule asks for "some" too ("Anything that plays the same causal/explanatory role as some mental states of a subject ..."), and the rebuttal of step 4's first premise for "any" ("... do not play the same causal/explanatory role as any non-occurrent beliefs within Otto's brain"), each with the reading that gives it.

In the user's saved maps, no step or verdict changes.

Tests. extended-mind-r27-test.js (59; section 8 new). Take-one-out: each edit is caught. The corpora read as before; none of the 118 fallacies is certified; the soundness sweep finds no false validity. All 90 suites pass, and the public build's smoke test.

### October 22, evening: a presentation map's "ambiguous" step (r27.119)

The user, of a presentation map: "This map also has some issues, particularly with the part labeled "ambiguous". The colors aren't matching, the disambiguation is wrong, and it doesn't certify."

* "If an AI system is reliably and routinely consulted by a student as part of the student's thinking process, then the AI system functions as a cognitive extension", "An AI system is reliably and routinely consulted ..." and "The AI system functions as a cognitive extension": modus ponens, as written. It had waited on its question about "an AI system" after "if". The "any" reading that question offered was the sentence as written: "an ai system", looked for without its capitals' marks, was not found in words that have them, so "any" was never put in -- and on that reading the step followed, so it asked. The question now says "any AI system" and "AI systems in general", with the capitals.
* "Is reliably and routinely consulted" is one part: adverbs in -ly joined before the word they go with are no part of their own. "Is reliably" had been one claim and "is routinely consulted ..." another, which split the colors. Not "is not even or odd".
* An acronym before its noun names a kind with it -- "AI system", "US senator" -- so there is no question whether "AI" describes the system itself.
* A question about "a ..." or a bare plural says its words with their capitals ("an AI system", "big Norwegian ravens"), not with the marks the reader keeps.

In the user's saved maps, the presentation map's step certifies, and the three boxes above it are established. No other step or verdict changes.

Tests. extended-mind-r27-test.js (47; section 7 new). Take-one-out: each edit is caught. The corpora read as before; none of the 118 fallacies is certified; the soundness sweep finds no false validity. All 90 suites pass, and the public build's smoke test.

### October 22, afternoon: "a subject ... that subject" one step again; "can" red; "is" with what it says; a premise the step does not use (r27.118)

The user, of r27.117's two steps: "The idea is that you can put in any name for the subject. It's equivalent to 'For any entity, anything that is a mental state of that entity is a part of that entity's mind.' At least that's the reading I see. I don't see any other reading. And if that's what it's saying, then shouldn't it just be one step?" Of an objection: "The word "can" in the white conclusion ... should be red, no? It contradicts its parent on that predicate (can vs cannot)." And of the Extended Mind map: "The clause parsing ... isn't going quite right (e.g., "is", "are", "is itself", etc. breaking clauses) ... And none of the steps certify."

* One step. "Anything that is a mental state of a subject is a part of that subject's mind" and its case, "The records in Otto's notebook are mental states of Otto", give "The records in Otto's notebook are a part of his mind" by universal modus ponens: one general rule and one case, which gives each quantifier its thing, as "every raven that sings is black", "Fido is a raven" and "Fido sings" are one step. The two steps of "every man loves every woman" are for conditions nested one inside another, each with a case of its own; r27.117 had taken this rule for one of those.
* A noun that stands for anything at all -- "subject", "thing", "entity", "object", "individual", "item", "being" -- takes no premise that the thing is one (the user: "for any entity"); one given ("Otto is a subject") is used. A noun that limits the rule to its kind takes one in the same step -- "a person ... that person", with "Mary is a person" -- as "everyone" takes "Socrates is a person"; without it, the check says so: "“Anything that is a child of a person is loved by that person” would give “Bob is loved by Mary” once it is shown that ‘Mary is a person’." The rule said of Otto alone, given "Otto is a subject", is still a step of its own (r27.117).
* A premise the step does not use is named: "“Non-occurrent beliefs within a subject's brain are mental states of that subject” is not needed: the other premises give “The records in Otto's notebook play the same causal/explanatory role as mental states of Otto” by universal modus ponens, and a step uses every premise."
* Colors. What is said of a kind or a thing takes its "is": "is a part of that subject's mind", "are mental states of Otto", "is itself a mental state of that subject", "All ravens | are black". The copula had been dimmed between the parts, so a clause looked broken. And an objection's affirming word is red against a box that denies it however many denials both say: "can" against "cannot", which "non-occurrent" in both had left plain.

Of the 164 boxes in the user's saved maps, no verdict changes, nor does any of their 69 steps.

Tests. extended-mind-r27-test.js (39: the one step, a kind's premise, a premise not used, "can" red); colors-r27-inference-test.js (three updated: "All ravens | are black", "No ravens | are white", "are mortal" and "are humans"). Take-one-out: each edit is caught, a definition with what uses it; two take out only a comment and code no longer used. The student corpus reads as before; none of the 118 fallacies is certified; the soundness sweep finds no false validity. All 90 suites pass, and the public build's smoke test.

### October 22: "a subject ... that subject", one subject at a time (r27.117)

The user, of the step r27.115 had certified -- "Anything that is a mental state of a subject is a part of that subject's mind" and "The records in Otto's notebook are mental states of Otto", so "The records in Otto's notebook are a part of his mind": "Should it? I wasn't sure if what we did was valid, and a few steps might have been skipped. I was just using ordinary reasoning, but if we were to be logically precise, we might need to use additional steps to go from Otto to the subject."

* By the check's own standard, it should not. The step is valid, but it takes two steps and a premise the map does not have. "Every man loves every woman", "Bob is a man" and "Mary is a woman" take two steps to "Bob loves Mary", one quantifier at a time; and "Everyone loves Mary" gives "Socrates loves Mary" only once Socrates is shown to be a person. So the rule is said of Otto once Otto is shown to be a subject: with "Otto is a subject" it gives "Anything that is a mental state of Otto is a part of Otto's mind" by universal modus ponens, a step of its own, and that rule with "The records in Otto's notebook are mental states of Otto" gives "The records in Otto's notebook are a part of his mind". r27.115 had gone from the rule to the case at once, without "Otto is a subject".
* The step that goes to the case at once is no longer certified, and the check says what it takes: "Getting to “The records in Otto's notebook are a part of his mind” takes two steps, and a premise the map does not have, ‘Otto is a subject’. First, “Anything that is a mental state of a subject is a part of that subject's mind” and ‘Otto is a subject’ give ‘Anything that is a mental state of Otto is a part of Otto's mind’ by universal modus ponens. Then ... by universal modus ponens. Add ‘Anything that is a mental state of Otto is a part of Otto's mind’ as a box of its own, with ... under it." With "Otto is a subject" beside them it still takes two steps, and the check says so; words that differ in the second step ("role" and "roles") are named there.
* Not under "some", nor said of another subject than the one shown, nor of a person for a subject.

Of the 164 boxes in the user's saved maps, no verdict changes, nor does any of their 69 steps.

Tests. extended-mind-r27-test.js (36; its section 4 now the two steps). Take-one-out: each edit is caught, the rule together with its definition; one takes out only a comment and a variable no longer used. The student corpus reads as before; none of the 118 fallacies is certified; the soundness sweep finds no false validity. All 90 suites pass, and the public build's smoke test.

### October 21, night: named claims (r27.116)

The user: 'there are some nodes that involve naming a principle, like: "Ex nihilo principle: Nothing comes from nothing". I want the content of the principle to be counted, not the name of the principle. It's sort of doing double duty as a premise and a definition such that all instances of the ex nihilo principle refer to the definition. I want those to behave cleanly and as one would expect in the argument mapper.'

* A box "<name>: <claim>" says its claim, and names it. The name is a principle, a law, a thesis or one of their kin ("the problem of evil", "the law of identity"), an "-ism" ("Physicalism"), an acronym ("PSR"), or a name with its acronym ("The principle of sufficient reason (PSR)"). "Ex nihilo principle: Nothing comes from nothing" had been read as one claim, its name and all, which matched nothing. A kind of claim alone ("Definition:", "Thesis:") names nothing, and the box says its claim, as "Premise 1:" does. Not a clause before the colon ("There are two options: stay or go").
* Wherever the map says the name as a claim, it is read as the claim, as a premise link is: "the ex nihilo principle is true" (or "holds"), "... is false" (or "does not hold", "is mistaken"), "if the PSR, then ...", "physicalism implies that ...", the name alone. As a noun it stays a name: "Aquinas accepts the ex nihilo principle", "Physicalism, the view that ...", "theism and atheism".
* The colors put the claim's words where its name is: "the ex nihilo principle is true" takes the color of "Nothing comes from nothing" beside it. In the box that names it, the name is plain.
* A premise link to the box reads its claim without its name (so too a link to a box labelled "P1:"). A name inside a named claim is read too, no further than once round. A name the map gives two claims is read as neither, and the check says so: "“ex nihilo principle” names more than one claim on this map (“Nothing comes from nothing” and “Something cannot come from nothing”), so it is read as neither: give each its own name."
* Help says how to name a claim, in one sentence.

Of the 164 boxes in the user's saved maps, no verdict changes, nor does any of their 69 steps.

Tests. named-claims-r27-test.js (new, 20). Take-one-out: each edit is caught, the ones others build on together with them. The corpora read as before (583 sentences); none of the 118 fallacies is certified. All 90 suites pass, and the public build's smoke test.

### October 21, evening: an Extended Mind map (r27.115)

The user, of a student's map on Otto's notebook: "This file has what I think is valid reasoning throughout, but a lot of things get marked as unrecognized. Moreover, in color mode, some of the clauses aren't being colored as expected ... Make use of the internal syntax tree as well."

Of its eleven steps, two had been certified. Four more failed on misreadings, now fixed; five failed on the map's own words, which the check now points to.

* A clause cut short inside a condition: "If non-occurrent beliefs can automatically influence reasoning while Otto's notebook can't, then ...". The cut-short clause's subject had run back to the "if", so no subject was found and the "can't" was left unread; it now runs back to its own clause's start ("while"), and the box is read as it is alone. After "it's not the case that", the clause before is the one inside the that-clause, where only that one's helping verb is of the kind.
* "It's not the case that P while Q" denies "P while Q" whole: the that-clause runs on to the end. It had been read as one claim, "while Q, it is not the case that P", which denied nothing, so the objection to "P while Q" now follows.
* A "while" claim keeps its words as the box has them, for the colors: "P while Q" is the claim "while Q, P", whose words had been looked for in that order and not found, so a certified step's condition and premise were dimmed.
* Letters. A capital "A" inside a sentence is a letter, not the article: "belief set A changes ..." had read "A changes" as a noun phrase and "set" as its verb. By the syntax tree, a letter after a noun is its label ("belief set A", "person B"), and the subject runs on through it to its verb. Letters listed as a noun's labels, "belief sets B, C, D, and E", are one phrase after a noun of a subject or an object (not after the clause's verb: "Bob believes A, B, and C" lists sentence letters): their commas and their "and" join no claims, as a bracket's do not. The list had been read as four claims, "C", "D" and "E" sentence letters, and the condition "if belief set A changes belief sets B, C, D, and E, and if ..." as "if A changes B, then C, D, and E". The step now follows by modus ponens with its conditions together, and the list is one color. "All B are A", "Some B are A", "Bob believes A" and "Mary said that A is true" keep their "A", which had been dropped as an article ("all B are A" had been left unread).
* "Anything that is a mental state of a subject is a part of that subject's mind": "that subject" is the one "a subject" speaks of, any subject, as a second "every" says. The step is tried with the rule said of each subject the step's other claims name ("Otto"), so with "The records in Otto's notebook are mental states of Otto" it gives "The records in Otto's notebook are a part of his mind" by universal modus ponens. So too "a child of a person ... that person" (or "the person"), "every mental state of a subject", "a subject's brain", and universal modus tollens; not under "some", and not of another subject. The colors take the rule as said of Otto.
* "Is itself a mental state" says what "is a mental state" says ("is not himself today" keeps "himself"). "A child of a person" keeps its "person": the rule that makes "black things" read as "black" had made it "child of a". In "anything that plays the same role as mental states of a subject is ...", "states" after "as mental" is a plural noun, not the verb after the relative clause.
* What the check says. What a denial denies, in its own words: "influencing reasoning is a necessary function of ...", which had been shown as "influencing reasoning necessary function of ...", so the typo "fucntion" read as two differences. A near miss in words is "Worded the same way each time" ("the mind" and "minds"), not "Spelled". The premises of an objection or a rebuttal that give a claim that does not deny its box: "The premises give “The records in Otto's notebook do not have to perform all the relevant functions of non-occurrent beliefs” by modus ponens, which does not deny “The records in Otto's notebook cannot perform all the relevant functions of non-occurrent beliefs”" (r27.99 said this of supports only). "That subject" in a box with no subject before it, beside a box worded "a subject ... that subject": "“that subject” points back to nothing in this box, and each box is read alone: name the subject (“Otto”?)". A rule's case worded nearly as a premise words it is a near miss, as a claim is ("role" and "roles"); the near misses of a rule that then failed are no longer listed. A claim the check makes says its "is" ("Bob is loved by Mary"), and a copula's number is no difference in words. The verdict's reason ends with one full stop, not two.
* The map's own words, which the check now points to: the objection's "the mind extends into the world" against "Minds don't extend into the world" ("minds extend" follows); "that subject" with nothing before it in the box steps 3 and 4 share, and "role" and "roles", "mental states" and "a mental state" in step 3; step 4 takes a rule from "the same role as non-occurrent beliefs" to "the same role as mental states" (a premise "Anything that plays the same causal/explanatory role as non-occurrent beliefs within a subject's brain plays the same causal/explanatory role as mental states of that subject" gives it); "do not have to perform" does not deny "cannot perform"; "fucntion". With the words made alike, ten of the eleven steps certify; the eleventh does not follow.
* The colors follow the check's reading of each box, so that they show what the check matched. The syntax tree now decides more of that reading (a letter's label, a list of them, where a relative clause ends), and with the readings right, the colors were too.

Of the 164 boxes in the user's saved maps, no verdict changes. Of their 69 steps, two say more: an objection's premises give a claim that does not deny its box.

Tests. extended-mind-r27-test.js (new, 34); hints-r27-test.js (an objection's premises: what they give, and that it does not deny the box). Take-one-out: each of the 32 edits is caught, the one the "any subject" reading begins with together with the edits built on it. The student corpus reads as before (the same 82 of 258 steps uncertified); none of the 118 fallacies is certified; the soundness sweep (56,436 steps) finds no false validity. All 89 suites pass, and the public build's smoke test.

### October 21: an objection whose premise has lost its support fails (r27.114)

The user, of an Experience Machine map with every step certified and its contention unwarranted: "So, all the parts check now, but it says it's unwarranted. The initial supporting premises were successfully defended at the bottom, so, what gives?"

* A step that rests on a box whose every argument has been defeated fails with it. In the map, the objection to "Someone could rationally choose not to plug into the experience machine" rested on "Real experiences are not more valuable than fake ones in the world of the experience machine", whose one support fell when its premise "We are unable to say ..." was refuted. That objection had been left pending, neither standing nor defeated, so the box it attacked was contested, the support above it could not go through, and the contention was unwarranted. Now the objection fails: the box stands, the support holds, and the contention is warranted. A box never argued for is still assumed until challenged, and a box whose argument is still open (a weak rebuttal unsettled below it, say) still leaves the step resting on it pending.
* Of the 164 boxes in the user's saved maps, three verdicts change. In the Experience Machine, the contention goes from unwarranted to warranted, and the box the objection attacked from contested to standing. In the Chinese Room, the conditional at the top goes from contested to standing, but stays unwarranted: no objection succeeds, and it has no support of its own. There the objection's premise "Computers can't be minds" had lost its one argument to the rebuttal of "Minds are only semantic".

Tests. assessment-r27-test.js (an objection whose premise has lost every argument for it is fended off, and the contention is warranted; one whose premise is still argued over stays pending). All 88 suites pass, and the public build's smoke test.

### October 20, night: a toolbar above the keyboard (r27.113)

The user, of the menu that a finger's hold in a box being edited no longer opens (r27.111): "I wanted access to the right-click menu for mobile devices so they could insert links, switch the font, etc." Of three sketches -- a menu once words are selected, with a button for when none are; the button alone; a toolbar above the keyboard: "Option 3".

* On a touch screen, while a box is edited, a toolbar sits just above the keyboard with what the right-click menu has: B, I and U (bold, italic and underline, for the selected words or the word at the caret, as Ctrl+B does), "Link a premise" and "Link selection". Its buttons keep the box open and the keyboard up. It stays along the bottom of what is seen as the keyboard comes and goes, and goes when the box closes. With a mouse it never shows, and a right-click opens the menu as before.
* "Link selection" with no words selected says "Select words first".
* Linking a premise or a cross-reference on a touch screen, the hint says to tap the box, or the canvas to cancel: there is no Esc key to press there.

Tests. editexit-r27-press-test.js 24 (7: no toolbar with a mouse; by touch its five buttons, the box still edited; B bolds the selected words and keeps the box open; "Link a premise" and a cross-reference: tap, or the canvas to cancel; gone when the box closes; its look). Seen in a browser at a phone's size. Take-one-out: each edit is caught, except one that makes "Link selection" one function for the menu and the toolbar and changes nothing. All 88 suites pass, and the public build's smoke test.

### October 20, late: "would" and "could"; red words by the syntax tree, and in a denied part (r27.112)

The user, of "everyone would rationally choose to plug into the experience machine" against "someone could rationally choose not to plug into the experience machine": 'So, "Everyone would" is ∀x □P vs "Someone could not", ∃x ◇~P, and ∀x □P is equivalent to ~∃x ◇~P, and ~∃x ◇~P straightforwardly contradicts ∃x ◇~P.' Asked whether the duality belongs in Standard or behind a switch: "Let's add that as a switch but leave it on by default." Of a rebuttal's colors: 'it makes "never" red instead of "no", yet "no" is the words that contradicts, not "never" ("never" is in both)'; and "We could always try using the internal syntax tree to reveal it." Then: "I think we should always make the contradictory part of a red-underlined conclusion red (as in the modus tollens picture attached)", and "So there, 'is' would be red".

* "Would" and "could", a switch in the Logic panel under Modal logic, on unless a map switches it off. Said of a choice -- "choose", "decide", "opt", "elect" -- with its "not" plain, "would" and "could" are duals: "everyone would choose to stay" denies "someone could choose not to stay", "Bob would choose to stay" denies "Bob could choose not to stay", and "everyone would decide to leave" is "no one could decide not to leave". After "then", such a "would" is what is chosen, kept in the claim, and the conditional is no what-if. So the map's objection follows by modus ponens. Switched off, "would" after "then" makes a what-if claim, as before. A "would" not said of a choice ("the ground would be wet") is a what-if either way.
* The red word of a denial that contradicts is the outermost, by the phrases of the syntax tree: in the clause's own verb or an object of it, before one in a clause inside it ("that ...", "who ...", "not to ..."); then the first. In "learning that someone never really loved you gives you no genuine reason ...", against "... gives you a genuine reason ...", "no" is red, not "never". In "the dog that never barks is not old", "is not" (it had been "never", the first).
* In a part that goes on to the conclusion denied (its red dashes), what the conclusion contradicts is red: a denial the conclusion does not say, or, where the conclusion says one the part does not, the part's affirming word. In "If pleasure is the only good, then no one could ...", with "Pleasure is not the only good" concluded by modus tollens, "is" is red; in "it does not rain", against "it rains", "does not"; in "it is not the case that both it rains and it snows", against "it does not rain or it does not snow", "rains" and "snows". An attack's parts are read, as before, against the box it attacks.

Tests. modal-r27-test.js (7: the map's objection by modus ponens; modus tollens with "could choose not to"; "everyone would decide to leave" is "no one could decide not to leave", and "Bob would choose to stay" gives "Bob could not choose not to stay"; switched off, not certified; "the ground would be wet" a what-if as before; the panel row, on by default). colors-r27-inference-test.js 109 ("no", not "never"; "is not", not "never" in a relative clause; "is" and "does not" in parts that go on denied, and four checks of such parts brought up to date). language-r27-qualifier-test.js 55 (no what-if for "would rationally choose"; the adverb check moved to "would rationally leave"). logic-r27-basis-test.js (the panel's thirteenth row). Take-one-out: each edit is caught. All 88 suites pass, and the public build's smoke test. Of the corpora's 582 sentences, none reads or is noted differently; the student corpus is as before; no fallacy is certified; the soundness sweep finds no false validity.

### October 20, night: holding a finger in a box being edited; a claim in one color; "light" a noun by its phrase (r27.111)

The user: "Android users (probably Apple users as well): when they try to highlight text in a node while in text edit mode, the context menu comes up and they can't highlight text." Of a rebuttal's inference colors: '"learning that someone never really loved you" is treated as an independent clause when it's not.' And: "We should be able to just use the built-in syntax trees to parse the parts of speech so that 'light' only give 'not heavy' when it's an adjective."

* On a touch screen, pressing and holding in a box being edited selects its words, as the browser does, and opens no menu. After half a second the hold had opened the box's menu, on iPhones and iPads too; on Android it also opened the menu of bold, italic and links, and so the browser selected nothing. A right-click with a mouse still opens that menu.
* Inference colors: a claim none of whose parts meets anything is one color. Beside a claim about all or nothing of a kind ("there is nothing bad about learning that ..."), a step the check did not recognize had colored each claim's subject apart from what it says ("learning that someone never really loved you" in one color, "gives you a genuine reason ..." in another), as if they were two claims. The claim was read as one. The check did not certify the step because it is a rebuttal, and its premises give the box it attacks, not that box's denial; as a support, it follows by modus ponens.
* A word of a pair of opposites is a noun where it heads a phrase that a determiner opens, by the phrases of the syntax tree: "is a light", "is the right", "is my light". So "The lamp is a light" does not give "The lamp is not heavy", nor "Voting is the right" give "Voting is not wrong" (it had, with "the"). "Mary is a good person" still gives "Mary is not a bad person". (r27.110 had looked only for "a" or "an" before a last word.)

Tests. editexit-r27-press-test.js 17 (6: a finger held in the box being edited opens no menu and prevents nothing; a right-click opens its menu). colors-r27-inference-test.js 107 (the claim in one color beside "there is nothing bad about ..."; an "all" whose parts meet nothing, one color). opposites-r27-test.js 24 ("the right" and "my light" nouns; "a friend of Lee" still the pair). Take-one-out: each edit is caught. All 88 suites pass, and the public build's smoke test. Of the corpora's 582 sentences, none reads or is noted differently; the student corpus is as before; no fallacy is certified; the soundness sweep finds no false validity.

### October 20, later: "tall" and "short"; "in it" when its clause puts the same thing outside; "would rationally choose" (r27.110)

The user, of pairs whose other word says which meaning ("John is tall" giving "John is not short"): "Sounds good." Of an "it" that takes its container from its own clause: "is it always the case ...? I'm having a difficult time coming up with a counterexample, so, maybe it's safe." And of "If real experiences are not more valuable than fake ones in the world of the experience machine, then everyone would rationally choose to plug into the experience machine" against "Someone could rationally choose not to plug into the experience machine": "It feels like this should work, but it doesn't."

* Contraries: "tall" and "short", "long" and "short", "heavy" and "light", "dark" and "light", "soft" and "hard", "easy" and "hard". These are words of more than one meaning, listed where the other word of the pair says which. "John is tall" gives "John is not short"; "John is not short" does not give "John is tall", as one can be neither. The list now has 78 pairs. A small risk of equivocation is taken: a map that uses "light" of weight in one box and of color in another can be certified across the two.
* A word after "a" or "an" that ends what is said is a noun, not the adjective of a pair, though the two read alike. "The lamp is a light" does not give "The lamp is not heavy", nor "Free speech is a right" give "Free speech is not wrong" (it had, by contraries "right" and "wrong"). "Mary is a good person" still gives "Mary is not a bad person".
* "In it": the container in the pronoun's own clause is taken only where something else is placed there ("real experiences outside the experience machine ... fake ones in it"). Where the clause puts the same thing outside it, the check asks: in "If the cat is in the box, then the mouse, which is outside the house, is in it too", the box or the house. It had taken the house, which the mouse would then be both in and outside of.
* What follows from a "would" keeps its adverbs before the verb: "everyone rationally chooses to plug into the experience machine" (it had said "everyone rationallies choose"); "Bob was not really happy"; "the streets quickly flood".

The map's step does not follow, and is not certified: "everyone would rationally choose to plug in" is not the denial of "someone could rationally choose not to plug in". What everyone would choose leaves open what someone could choose. "No one could rationally choose not to plug into the experience machine" is the denial, and with it the step follows by modus ponens. The map's rebuttal of "Learning that someone never really loved you gives you a genuine reason ..." had lost its "does not"; with it, it follows by modus ponens.

Tests. opposites-r27-test.js 23 (78 pairs, each both ways; 5: "tall" and "short" and the rest; not "a light", "a right", "short of money"; the rule's note). anaphora-r27-test.js 97 (18: the mouse outside the house, asked). language-r27-qualifier-test.js 54 (what would follow, with adverbs before the verb). Take-one-out: each edit is caught, except a comment. All 88 suites pass, and the public build's smoke test. Of the corpora's 582 sentences, none reads or is noted differently; the student corpus is as before; no fallacy is certified; the soundness sweep finds no false validity.

### October 20: "Bob makes cakes and sells them"; the Experience Machine again (r27.109)

The user, of "Bob makes cakes and sells them", where "them" had been offered "bob makes": "Can you fix this?" And of the reading chooser on the Experience Machine's objection, both of its rows greyed out: "I can't select an option here." Then: 'is this ambiguous? I only see "Mary loves dogs and Mary feeds dogs."'; of the map's steps, "Currently, these steps aren't verifying for me"; and 'It says "it" is ambiguous between "the world" and "the experience machine", which seems wrong.'

* A plural after its verb or a preposition, with no determiner ("makes cakes", "talks about cakes", "likes cats and dogs"), is what a "they" or "them" may be, where nothing else before it is many. "Bob makes cakes and sells them" says "sells cakes"; "Mary loves dogs and feeds them", "feeds dogs". Not where a plural opens a clause ("Ravens eat worms and they fly" is the ravens, and the worms are not asked about), nor a verb ("feeds them"), nor "lots of".
* A plural that opens a clause has its verb after it, as a plural takes one. "Bob makes cakes" had been read as opening with a plural, "bob makes"; "sells them" with "sells", taken for the subject of its own clause, so "them" was offered Bob, who sells.
* A clause with no verb of its own is no subject: in "Bob likes the cats and the dogs and feeds them", "them" is the cats or the dogs, not Bob.
* A capital that opens a clause before its noun is no name: in "Black ravens fly and they caw" and "Computer programs are formal and they lack semantics", "they" had been asked about "Black" and "Computer". "Brown left" and "Young sings" keep their names.
* "Lack" is a verb the reader knows: "computer programs lack semantics" had been read with "programs" as its verb.
* "Bob, a baker, makes cakes": no verb among adjectives parted by commas ("a baker, makes" had been one phrase).
* The chooser: "someone couldn't" is answered in the box's place, its other words kept: "If pleasure is the only good, then there is someone who could not rationally choose ..." or "... then no one could rationally choose ...", which the step follows from by modus tollens. The rows had put the "then" clause alone for the whole box, not the same claim, so neither could be picked. One person's reading is worded "there is someone who could not ...", which asks nothing more ("cannot" for "can").

* "Mary loves dogs and feeds them" is two claims, "Mary feeds dogs" one of them. After a verb in -s, a word in -s with a bare plural after it is a verb and its object, though no list knows the verb ("feeds", "feeds hungry dogs"). It had been one claim, "dogs and feeds dogs" what Mary loves. Not "loves dogs and sports cars" or "pays income and sales taxes" (a short list of plurals that go before a noun), nor "eats apples and pears raw".
* "Being genuinely loved has more value than ...": after "being" or "having", a participle, past its adverbs, is the gerund's own. "Being" had been the subject and "genuinely loved has more value ..." what was said of it, so "being genuinely loved does not have more value ..." was not its denial, and the objection that gives that denial was not certified. It is now, by modus ponens. ("Being loved" had been read rightly.)
* "Fake ones in it": an "it" that things are in is what its own clause puts things in or out of ("outside the experience machine ... fake ones in it"), not one in another clause ("in the world of the experience machine", in the "if" before it), which had made it a question. Where it is asked, "the world of the experience machine" is offered whole, not "the world". The map's support step then follows by modus tollens with "would" for "should", as the check says.

Tests. anaphora-r27-test.js (17: "them" the cakes, and "sells cakes" follows; "feeds them" two claims, "sports cars" and "pears raw" one; "Bob sells them"; the cats or the dogs, not Bob; "black ravens", "computer programs"; "lack"; "Bob, a baker,"; and as before: the ravens, Brown, Young; "they sell well" asked. 18: "fake ones in it" the experience machine, modus tollens; "the world of the experience machine" whole). language-r27-qualifier-test.js 53 (the readings' words; the chooser's rows picked and the box rewritten, modus tollens; "cannot"; "being genuinely loved", its denial, and the objection by modus ponens). Take-one-out: each edit is caught, but a comment. All 88 suites pass, and the public build's smoke test. Of the corpora's 582 sentences none reads or notes differently; the student corpus as before; no fallacy is certified; the soundness sweep finds no false validity.

### October 15, evening: the Experience Machine (r27.108)

The user, of a map on the experience machine: 'It registers "it" as being ambiguous between "that someone" (the "that" should be interpreted as a conjunction rather than a demonstrative determiner). That's just one problem. There's a bunch of other things it gets wrong. Can we address them? This map seems absolutely unambiguous and valid to me.'

* "That" before "someone", "something", "everyone" and their kin, or after a word that takes a clause ("learning that", "knowing that", "told the boy that"), opens a clause. It is no "that" pointing ("that someone"), and no relative pronoun. "Nothing bad about learning that someone never really loved you" had been read as "nothing bad about learning", which someone never really loved; "Bob is sad about learning that someone never loved him" as two claims; "every student learning that Mary left" as a learning Mary left.
* "It". The deed a gerund names after its preposition ("about learning that someone never really loved you") is a thing an "it" may be. What a relative clause says something of is not that clause's own "it" ("the bad feeling it produces"). An "it" in or out of which things are ("fake ones in it") is what the box puts things in or out of ("outside the experience machine"), and not what a clause says. "Being" before a participle opens a clause ("the pleasure being loved gives you"), so an "it" may be "the pleasure", not "the pleasure being".
* "Ones" after an adjective stands for a plural after its own adjective earlier in the box, with no determiner: "what makes real experiences ... more valuable than fake ones", "big dogs and small ones". It had stood for nothing there, though "fake ones" beside a clause opening with "real experiences" stood for experiences, so the support's two boxes did not match. Not a verb ("the pleasure being loved gives you").
* "Never", "always" and their kin inside a clause taken whole ("learning that someone never loved you", "sad that Mary never sings") get no note: that clause is not read there either.
* A box read again with a pronoun's referent asks every question it asks. A clause the referent left alone had come back from memory without its question: "someone could not ..." beside "fake ones"; "we should conclude" beside "it".
* "Someone couldn't rationally choose not to plug in" may say that one person couldn't, or that no one could. Where a step turns on it, the step asks ("? ambiguous") and says what follows: read as "no one could ...", the objection follows by modus tollens and the rebuttal by modus ponens. Answered, the box says "no one could ...". "Someone didn't" and "someone could" are not asked about.
* What the check says is English. The denial of "someone could choose" is "no one could choose" (it had been "every person not could choose"); of "someone sings", "no one sings"; of "someone doesn't sing", "everyone sings"; of "some ravens can fly", "no raven can fly". And "learning that ... does not give you a reason", where it had been "not learning that ... gives you a reason".

What the map still asks, in its own words (the check matches claims worded alike): the support's antecedent, "real experiences outside the experience machine are more valuable than fake ones in machine", against the box it supports, "Real experiences are not more valuable than fake ones in the world of the experience machine" -- and its "should be able to say", which "We are unable to say" refutes neither as a hedge nor as an ought (the check says so: with "would", modus tollens); the rebuttal's "does not give you a reason" against "gives you a genuine reason"; and the three-premise objection, which takes two steps (modus ponens twice) where a step is one rule.

Tests. anaphora-r27-test.js (16: "learning that ..." and "it" the learning; "fake ones in it" the experience machine; "sad about learning that ...", one claim; "ones" after an adjective). language-r27-qualifier-test.js 49 (10 more: "someone couldn't" asked, "didn't" and "could" not; the step's question and its "? ambiguous" tag; with "no one could", modus tollens; a box read again still asks; denials as English; "that" after "learning"; "the pleasure being"; "never" in a clause taken whole). Take-one-out: each edit is caught, but two that make the new question a scope question everywhere the "any" and "can" questions are. All 88 suites pass, and the public build's smoke test. Of the corpora's 582 sentences none reads differently or notes differently; the student corpus as before; no fallacy is certified; the soundness sweep finds no false validity.

### October 15, later: a premise linked into another box of its own step; tints on dark boxes (r27.107)

The user, of the objection "Computers can't be minds." / "If O1, then not M1.", O1 a link to the box beside it: "In both color modes, the "not" in O2 doesn't turn red, and the conclusion doesn't validate, when I switch the antecedent from "computers can't be minds" to the link O1 (which has the same content)."

* Read with the links' words, "If (Computers can't be minds), then not (... the woman ... her ...)" offered "Computers" as what "her" may be: a capital after a bracket was taken for a name. The step waited on that question. A pronoun inside brackets now goes back to what they hold, where they hold something it can be, as a linked box's words are read as the box is alone (r27.89). A pronoun outside the brackets still goes back into them, and one inside with nothing there to be still goes back outside.
* The user: "In light mode, they're highlighted, so, they're relatively easy to identify. In dark mode, only the text is colored, so, they're more difficult to associate with the correct colors. And we can't even tell in the first color mode that S6 and S3 have the right [consequent]." Of four mockups: "Let's go with A, but the tints are a little difficult to distinguish between." On dark boxes each part now has a tint of its color behind it, as on light boxes, so a premise link (blue) shows its part. The hues are the light boxes' own, about twice as strong on the dark ground, so that they tell apart: teal, magenta, violet, amber, orange, blue. Colors 2's green has its tint too. What goes on to the conclusion in colors 1 stays plain, so the consequent link is the one without a tint.
* Then: "It's just a little hard to tell the blue and green highlights apart in dark mode when using premise links." Behind a link's short label the teal tint and colors 2's green, both dim blue-greens, had looked alike. On dark boxes colors 2's green is now a yellow green, a hue well away from teal, and its words and line are a shade lighter (#7fcf97) to read as well on it.

Tests. anaphora-r27-test.js (2 more: "her" in a linked box is its own "the woman"; a pronoun outside brackets goes back into them, and one inside with nothing there, outside). colors-r27-inference-test.js 106 (1 more: "If O1, then not M1", O1 the box beside it: certified, "not M1" green, "not" red; and the six dark colors and colors 2's yellow green each with its tint). All 88 suites pass, and the public build's smoke test. The corpora read as before (582 sentences), the student corpus as before, no fallacy is certified, and the soundness sweep finds no false validity.

### October 15: a part one piece with its red words; a later condition's "if"; "really"; "the butler did it"; "fails to" (r27.106)

The user, of the green line under "not S1" broken at the space between the red "not" and the link: "Still getting this gap (see attached)." Of two gaps found in r27.105 (the "if" of "if it rains, then the game is off" left uncolored where it goes on alone; "Socrates really is mortal" not read as "Socrates is mortal"): "Fix both." And: "add/delete/edit anything else to improve the app."

* A word that denies, in a part with a tint or a line, is a span inside the part's own, so the part is one piece, its tint and line unbroken. A space at the edge of a span had gone without the part's line in some browsers, between the red "not" and the link in "not S1". In a dimmed part a red word stays a span of its own, so that it is never dimmed. Pictures draw them as before.
* "If P, then if Q, then R", with P from another box: "if Q, then R" goes on to the conclusion with its "if" green; in "If P, then if Q, R" the one "then", P's, is no longer taken for R's.
* A single quotation mark, straight or curly, that opens words going on is green with them, as the closing one was: "'God exists' is false".
* "Really" and "truly" just before the verb stress the claim, as "indeed" does: "God really exists", "Socrates really is mortal", "Socrates truly is wise", "God does really exist", "Computers can really think". Not after "is" ("is really tall" may say "is very tall"), nor after "not" ("not really" may hedge). r27.105's report had said "God really exists" was read; it was not.
* "The butler did it": "do it", with nothing in the box that "it" can be, says the deed, as written. It had asked for a referent, and the textbook's modus ponens, modus tollens and disjunctive syllogism on it went unread.
* "Poe fails to fly" is read as "Poe does not fly", and in colors "fails to" is one denial. Not "has failed to", "will fail to", or "fails to be".
* Which "can" is asked once: a claim read again without a word that qualifies it ("Computers also can think", "Computers can indeed think") had asked twice, once of "Computers also".

Tests. colors-r27-inference-test.js 105 (6 more: "not S1" one piece; a red word in a dimmed part its own span; a later condition's "if"; quotation marks; "God really exists" against "God does not exist"; "fails to" red); its parts helper lists a red word inside its part as it did beside it. language-r27-qualifier-test.js 40 (5 more: "really" and "truly"; not after "is" or "not"; modus ponens on "God really exists"; which "can" asked once; the butler and "fails to"). Take-one-out: each edit is caught. All 88 suites pass, and the public build's smoke test. Of the corpora's 582 sentences one reads differently ("Poe fails to fly"); the student corpus certifies 8 more steps (the butler's seven, "fails to fly"), none fewer; no fallacy is certified; the soundness sweep finds no false validity.

### October 14, night: an attack's denial however worded; a plain claim against a denial; "S1 is false" (r27.105)

The user, of the objection "If computers can't be minds, then not S1." (S1 an if-then): "Maybe the negation should be shown in either the parent or the child conclusion that rejects it so it can be easy to see that one rejects the other. But then there's the problem that if the parent has the red negation... Maybe we just mark the predicate in the non-negated child red? E.g., in the attached image, I think "not" in "not S1" should be red. What do you suggest when we have a negated parent and a non-negated child?" Then: "We should probably give the same treatment to all the negation locutions ("it's not the case that", "is not the case", "is false", "is false that", etc.)."

* An objection's or a rebuttal's denial of its box is red where it denies the box whole, as well as clause by clause: "not" in "not S1", "it is false that" in "it is false that S1", with S1 an if-then or any box the reader takes apart. "Not S1" had stayed green.
* Each wording of a denial that the reader takes is one denial, red whole: "it's not the case that", "it isn't true that", "it is untrue that", "it is not so that"; and, after what it denies, "is false", "is untrue", "is not the case", "isn't true". "It's not the case that" had been only its "not", and "is false" no denial. "Is not false" is two.
* The reader: a premise link denied after it ("S1 is false", "S1 is not the case", "S1 is untrue", "S1 is not true"), or affirmed ("S1 is true"), is read as a letter or a quotation is, with the box's words its claim. These had gone unread.
* A claim with no denial against a box with one ("God exists" against "God does not exist"): the word stressed in saying it back is red, in the objection. That is its verb, or the first word of what it says of its subject ("exists"; "is" in "Socrates is mortal"; "can" in "computers can think"), past an adverb; or its quantifier ("some" against "No ravens are white"; "is" in "there is a God"). A word that opposes one of the box's still goes first ("have" against "lack"). Nothing is marked in a compound. The box attacked keeps its own colors: red there is its own step's.
* A pronoun: in "fool the investigator into identifying it", the investigator does the identifying, so "it" is not the investigator, and is read as "the computer" (it had been "the investigator"). "Talked the boss into hiring him": "him" is not the boss. "Investigator", "interrogator", "examiner", "experimenter", "observer", "interviewer", "researcher", "guard", "referee", "umpire" and "juror" are people.

Tests. colors-r27-inference-test.js 99 (6 more: the box denied whole, in each wording, before the link or after it; the stretch found by the box's own words; each wording written out red whole; "is not false" two denials; a plain claim's verb, first word or quantifier; nothing in a compound, "lack" against "don't lack"). premise-links-r27-test.js: a link denied after it is read (1 more). anaphora-r27-test.js: who does what a gerund says (3 more). Take-one-out: each edit is caught. All 88 suites pass, and the public build's smoke test. The corpora are read as before (582 sentences), the student corpus as before, no fallacy is certified, and the soundness sweep finds no false validity.

### October 14, evening: Ctrl+K again; an objection's denial in color; links blue; rich text on (r27.104)

The user, of Shift+L: "Oh, let's revert that. It should be Ctrl + whatever is most intuitive and available." And: "(1) Color negations red in green conclusions if they reject the parent premise/contention. Not sure what to do if they're non-negated and reject the parent premise/contention, however. (2) There's a strange space in-between green conclusion words and premise links in light mode (dark mode seems fine). (3) Keep blue lines underneath links (that's why we put the red dashed underline lower); lower green underlines to the same position as red dash underlines so that regular underlines and links can keep their underline positions without overlapping. (4) Keep links blue in all color modes. (5) Default to rich text on."

* Ctrl+K again, as in Word; Shift+L (r27.103) goes, and is Labels, as L is. While typing in a box, Ctrl+K links a premise at the caret; with a box selected, into it, where its caret was when typing in it was last finished (if its words are as they were; else after them), as Link a Premise on the box's menu does. The menu items and Help name Ctrl+K.
* An objection's or a rebuttal's denial of the box it attacks is red where it goes on to the conclusion: "it is not the case that" in "it is not the case that physicalism is false", "don't" in "pre-linguistic humans don't lack minds" -- as many denials as it says beyond the box's own, the outermost first. Where it denies the box with a word and no denial, that word is red: "have" against "lack", "true" against "false", "sad" against "happy". Where no word does the denying ("God exists" against "God does not exist"), nothing is. Not a weak objection's, which does not deny the box.
* Links keep their blue in every color mode, and their underline where links have it; so do words underlined. A part's green line, like its red dashes, runs below them. The lower place of a part's line had been inherited by the links inside it, so their own line fell on the green.
* Words and a premise link of one color are one piece: where two tints met at a fraction of a pixel, the light theme showed a faint line between them.
* Rich text is on to start with.

Tests. colors-r27-inference-test.js 93 (6 more: links blue and underlined where links are; red where an objection denies its box, by a denial or by a word; not a weak objection's, nor a support's; the same boxes told apart as an objection and a weak one; a link one piece with the words beside it). shortcuts-r27-link-test.js: Ctrl+K again (17 checks). negation-r27-test.js: rich text starts on. Take-one-out: each edit is caught. All 88 suites pass, and the public build's smoke test. The reader is unchanged.

### October 14, later: contraries and contradictories; Shift+L; the Given button (r27.103)

The user, of a dictionary of contraries and contradictories for (weak) negations: "Sure." Also: "switch Ctrl + K to Shift + L for premise link if possible", and "the green background of the Given button on the left panel seems darker than on the canvas (the canvas is good, the button is not)."

* Contraries and contradictories, a list of 72 pairs, in the Logic panel as "Word meaning: contraries and contradictories", on unless a map switches it off. Of a contrary pair both cannot be true, but both can be false ("unhappy" and "happy": one can be neither): "Mary is unhappy" gives "Mary is not happy", and that is all. Of a contradictory pair, one or the other is true of whatever both can be said of ("lack" and "have"): each gives the other's denial, and each's denial gives the other ("Pre-linguistic humans did not have minds" gives "Pre-linguistic humans lacked minds"). Eight pairs are contradictories: "lack" and "have" or "possess", "absent" and "present", "guilty" and "innocent", "married" and "unmarried", "distinct from" and "identical to" or "with", "different from" and "the same as". The 64 contraries include "unhappy", "immoral", "unjust", "irrational" and the like (left out of the denials "im-" and "in-" make, as one can be neither), "sad" and "happy", "good" and "bad" or "evil", "hot" and "cold", "dead" and "alive", "odd" and "even", "contingent" and "necessary", "friend of" and "enemy of", and the verbs "reject" and "accept", "lose" and "win", "fail" and "pass", "forget" and "remember", "forbid" and "allow". Not listed: words of more than one meaning ("light", "hard", "short"), and pairs whose opposition is a thesis, not a meaning ("free" and "determined", "mental" and "physical"), which a map states as a premise.
* A step of one pair is its own step, its tag naming the pair as the words come: "✓ contraries ‘unhappy’ and ‘happy’", "✓ contradictories ‘have’ and ‘lack’". In any tense ("lacked", "did not have", "was dead", "will be dead", "will lack", "forbade"), of all or some of a kind ("all zombies are dead" gives "no zombie is alive"), of an identity ("Kim is the same as Lee" is the denial of "Kim is different from Lee"), and against the box an objection attacks ("Pre-linguistic humans have minds" against "Pre-linguistic humans lack minds").
* Hints. Contraries taken for contradictories: "‘happy’ and ‘unhappy’ are contraries: one can be neither, so “Mary is not happy” does not give “Mary is unhappy”." With the group switched off: "With Word meaning: contraries and contradictories switched on in the Logic panel, the premises would give “Mary is not happy” by contraries ‘unhappy’ and ‘happy’." Two rules in one step, the claim between them in the box's own words: "Getting to “Zombies are not possible” takes two steps. First, “Pre-linguistic humans have minds” gives “Pre-linguistic humans do not lack minds” by contradictories ‘have’ and ‘lack’. Then ..."
* Shift+L, with a box selected, links a premise into it, as Link a Premise on its menu does: where its caret was when typing in it was last finished, if its words are as they were; else after them. To link while typing, press Enter to finish, then Shift+L (Shift+L in a box types an L). Ctrl+K goes, and is the browser's again. Help lists Shift+L beside Shift+R, and Link a Premise on the box's menu names it.
* The Given button: the same green as a given box, but on a panel as light as the green itself, where the canvas behind a box is darker, so it read darker. In the dark theme its green is lighter, by as much as the canvas is darker than the panel; the light theme is unchanged.

Tests. opposites-r27-test.js 19 (new): every pair both ways, by name; tenses, kinds, identity, objections; what is not taken; the hints; the panel. shortcuts-r27-link-test.js: Shift+L (18 checks). typecolors-r27-menu-test.js: the Given button. logic-r27-basis-test.js: the panel's twelfth group. logic-r27-deductive-test.js: the optional rules, with the new one. Take-one-out: each edit is caught, but for a comment. The soundness sweep and the fuzzers find no step certified that does not follow; the corpora are unchanged. All 88 suites pass, and the public build's smoke test.

### October 14: keys for linking, "pre-linguistic humans", colors on links, the picture as the canvas shows it (r27.102)

The user: "A few things. (1) A keyboard shortcut for premise linking would be useful. Maybe one for cross-referencing as well. (2) For some reason, "Pre-linguistic humans don't lack minds" is not considered the negation of "Pre-linguistic humans lack minds"; we need to fix that, I think. (3) In color mode, highlighting on linked premises doesn't work as well as you'd expect, especially if it's a negated conclusion (green with red dotted underline). (4) Colors from color mode aren't showing when saving as a PNG. Also, bracketed node names are showing instead of how they show on the canvas. The PNG (and other image types) should look identical to the canvas display save for the map, collapse, and cross-reference buttons (cross-references might need to have some other way of showing their content, e.g., "See NODE#")."

* Keys. Ctrl+K, while typing in a box, links a premise at the caret, as Word's Ctrl+K inserts a link: the box clicked next is linked there, as with Link a premise on the box's menu. Elsewhere it says what it is for. Shift+R, with a box selected, cross-references it: the box clicked next is the one it refers to. R alone is still Rebuttal. Help lists both, and the menu items name their keys.
* "Pre-linguistic humans lack minds" had been read with "humans" as its verb and "pre-linguistic" as its subject, so its denial was not recognized. An -s word after adjectives alone is the plural noun they go with, where a verb follows it ("conscious humans lack minds", "the conscious humans lack minds"). A hyphenated word is an adjective when its last part is one ("non-human"), or when a prefix (pre-, post-, non-, anti-, self-, ...) is on a word that ends as one ("pre-linguistic", "post-modern"); "self-esteem" is not. "Pre-linguistic humans don't lack minds" now denies it, and an objection that gives the denial is certified. The corpora read as before.
* Found beside it: "Free will exists" had been read with "will" as a helping verb ("free" its subject), so "If free will exists, then we are responsible" and "We are not responsible" gave "Free will not exists" by modus tollens, not "Free will does not exist". A helping verb is followed by a verb's plain form ("will exist"), never a finite one ("will exists", "will is"): before one, "will", "can", "may", "might" and "must" are nouns ("free will", "might makes right", "the can is empty"). The step is now certified, as is "Free will is an illusion; no illusion is real; so free will is not real". Two sentences of the student corpus read better ("Free will is necessary for moral responsibility"); no verdict changes.
* Colors. A premise link in a part has the part's color and lines (the conclusion's green and underline, a denied part's red dashes), not the link's blue and underline over them. An objection's step is colored against the denial of its box that the check matched ("it is not the case that physicalism is false"), not the first one it tried ("physicalism is true"); the premise that says it had been dimmed as unused. A part is marked as denied when it is not the conclusion's own claim. This is now decided by comparing the claims, not by counting their denials, which would have underlined "it is not the case that physicalism is false" in red.
* Pictures (PNG, JPEG, SVG, PDF). Each box's words are drawn as the canvas lays them out: each run of text where it stands, in its own color, weight, slant and opacity, with the tints behind words, underlines and lines through, links as their labels, code, and formulas, whose fonts are carried in the picture. So the inference colors, bold and italic show as on the canvas. A box's label is the small tag at its top left, not "[S1]" before its words. Where the canvas has a cross-reference's button, the picture says "See" and the labels of the boxes it points to ("See M2, S2"). Boxes have their shadows, and evaluation dots are drawn. Left out: the minimap, the collapse buttons, the cross-reference buttons, and the selection's ring. Also fixed: in the light theme the lines had the dark theme's colors (white on the light picture), and an objection's border was a darker red than the canvas's. The PDF's words, selectable as before, are measured in their own weight and slant.

Tests. shortcuts-r27-link-test.js 12 (new). picture-r27-test.js 32 (new), on a layout made up for the test: the words where they stand, their colors, tints and underlines; labels and "See"; the selection; the theme's colors; shadows; the math's fonts, from the page's own stylesheet in the public build or fetched for the source file; the PDF's words. syntax-r27-test.js: the readings (6 more). colors-r27-inference-test.js: links in parts, objections' conclusions (5 more). Take-one-out: each edit is caught, but for two that only removed code no longer used. Compared in a browser with the canvas, in both themes and both color modes. The soundness sweep and the fuzzers find no step certified that does not follow; the corpora's verdicts are unchanged. All 87 suites pass, and the public build's smoke test.

### October 13, night: metaphysical necessity (r27.101)

The user: "Okay, let's try adding some modal logics." Then: one kind of necessity at a time ("we shouldn't have one broad form of necessity and possibility, as those are ambiguous"), metaphysical first, in S5; its system from the cube of K and the axioms D, T (= M), 4, B and 5 (the Stanford Encyclopedia's "Diagram of Modal Logics", which the user sent), chosen by switching the axioms on.

* The Logic panel: under "Modal logic", "Metaphysical necessity", off until a map switches it on. On, it shows the axioms D, T, 4, B and 5 and the system they make -- T and 5 to start, which is S5, with D, 4 and B implied, ticked and grayed. Every choice is one of the cube's fifteen systems (K, D, T, K4, D4, S4, K5, D5, K45, D45, KB, DB, B, KB5, S5). The choice is the map's, saved with it. "Modal (later)" leaves the base-logic menu: modal logic is a group a map switches on.
* Read: "it is metaphysically necessary that P", "it is metaphysically possible that P", "it is metaphysically impossible that P", "it is not metaphysically necessary that P", "in every metaphysically possible world, P", "there is a metaphysically possible world in which P", and □ and ◇ (◻, ◊, ⋄, ♢; LaTeX's \Box and \Diamond). A denial is the dual: "it is not metaphysically possible that P" is "it is metaphysically necessary that not P". What follows "that" runs to the end of the sentence, unless a comma before "and", "or" or "but" ends it there.
* Steps of one rule each, named by the axiom, and certified only with the group on and the axiom in the system: axiom K ("necessarily, if A, then B" and "necessarily A" give "necessarily B"; with "possibly A", "possibly B"), axiom D ("necessarily A" gives "possibly A"), axiom T ("necessarily A" gives A, and A gives "possibly A"), axiom 4 ("necessarily A" gives "necessarily necessarily A"; "possibly possibly A" gives "possibly A"), axiom B (A gives "necessarily possibly A"; "possibly necessarily A" gives A), axiom 5 ("possibly A" gives "necessarily possibly A"; "possibly necessarily A" gives "necessarily A"), and modal duality. Nothing like "A, so necessarily A", which holds of theorems only. The claims inside are matched as strictly as any; the operator's words are logic, as a quantifier's are ("in every metaphysically possible world, P" is "it is metaphysically necessary that P"). To the other rules a modal claim is one claim: modus ponens on it, commutation, De Morgan. These rules are a list of their own, not Standard's.
* Necessity without its kind -- "necessarily, P", "it is necessary that P", "it is impossible that P", "in every possible world, P", and "possibly, P" (beside "for all we know") -- is asked, with the group on, which kind is meant: "it is metaphysically necessary that P", the answer written into the box. With the group off it is read as before. "Must", "can", "could" and "might" stay as they are.
* A step the map's system does not take says what would: "With Metaphysical necessity switched on in the Logic panel, the premises would give “God exists” by axiom T." "The premises would give “...” by axiom 5, which this map's system, T, does not have: switch on 5 in the Logic panel."
* Help: "For modal logic, switch on Metaphysical necessity in the Logic panel and choose its axioms (S5 to start). Boxes can then say it is metaphysically necessary that …, it is metaphysically possible that …, or use □ and ◇."

Tests. modal-r27-test.js 37 (new), with a Kripke model checker of its own: each axiom's steps in each of the fifteen systems are certified exactly where every frame of the system, up to three worlds, has them (210 of 210); all 32 choices of axioms are named from the cube, and each implication the closure draws is true of the frames. logic-r27-basis-test.js: the panel's eleventh group, and two base logics. Take-one-out: each edit is caught. A fuzzer of modal steps judged by Kripke frames, for every choice of axioms: in three runs, of 33,600 steps in symbols and 17,006 in English, 16,786 and 8,833 were certified, none that a frame refutes, and none of each axiom's own steps was missed. The soundness sweep and the fuzzers find no step certified that does not follow, as before; the student corpora are unchanged. All 85 suites pass, and the public build's smoke test.

### October 13, late: a fallacy's name is the step's tag; what someone knows or believes (r27.100)

The user, asked whether a named fallacy should change the tag itself ("✗ affirming the consequent" instead of "? not recognized"): "Yes." And: "Add/delete/edit anything that will improve the app."

* A step in the form of a common fallacy is tagged with its name, where it had been "? not recognized": "✗ affirming the consequent", "✗ denying the antecedent", "✗ converse", "✗ inverse", "✗ affirming a disjunct", "✗ undistributed middle", "✗ illicit major", "✗ illicit conversion", "✗ existential fallacy", "✗ some to all". So in the list of steps. So an objection or a rebuttal, against the denial of the box it attacks: "“All men are mortal” and “Socrates is mortal” do not give the denial of “Socrates is not a man”: that is the fallacy of undistributed middle." Not a weak objection, which would give only that a box has not been established. Help: "✗ and the name of a fallacy, such as ✗ affirming the consequent: the step has the form of a common fallacy, so its premises can be true and its conclusion false."
* The verdict takes such a step as invalid, as it takes one a counterexample shows invalid. An objection in the form of a fallacy is fended off: "no objection succeeds — the objection from ‘All men are mortal.’ and ‘Socrates is mortal.’ is invalid (undistributed middle)". A claim whose only support is a fallacy is "not established — the step from ‘All men are mortal.’ and ‘Socrates is mortal.’ is invalid (undistributed middle)", where the step "isn’t confirmed"; with an objection that stands, the claim is refuted, where it had been unresolved. "We cannot conclude that Socrates is a man from 'All men are mortal' and 'Socrates is mortal'" is warranted where the map makes that argument: it is invalid.
* Never where the step follows: a fallacy is named only of a step that can have true premises and a false conclusion, each of its claims not built of "not", "and", "or" or "if" taken as true or false. "If it rains, then both it rains and it is cold" and "It does not rain" do give "It is not the case that both it rains and it is cold", in the form of denying the antecedent though they are; r27.99 had named it.
* Letters again: "If Q, then R" and "R" to "Q" had shown "? not recognized" since r27.98 (the name had taken the place of the counterexample); it shows "✗ affirming the consequent".
* A quoted argument ("We cannot conclude that Socrates is a man from ...") is checked with the capitals the box gives it. Read as "socrates is a man", "socrates" had been a plural noun with a grammar slip, and the step waited on that.
* A premise that says what someone knows, shows or believes, where the check had said nothing: "With “All men are mortal” for “We know that all men are mortal”, the premises would give “Socrates is mortal” by universal modus ponens. But getting from the one to the other takes a rule for “know”, and the checker has none yet: such rules belong to epistemic logic." "“Mary believes that God exists” does not give “God exists”: what is believed can be false." So "everyone agrees that", "science shows that", "studies have shown that", "it is known that". Not "denies that", "nobody believes that", or "does not believe that". Nothing is certified that was not.

Tests. hints-r27-test.js 68 (16 new; the fallacy checks expect the tag). Take-one-out: each edit is caught, but one that a later edit builds on. Of the 118 student fallacies, 33 carry a fallacy's tag; none of the 258 student steps (each valid) does. In three fuzzer runs the check named 2,026 fallacies, objections among them, and the truth tables found every one of those steps invalid. The soundness sweep and the fuzzers find no step certified that does not follow, as before. All 84 suites pass, and the public build's smoke test.

### October 13, night: one action for several selected boxes, and steps the check said nothing about (r27.99)

The user: "Add/delete/edit anything that will improve the app."

From the user's notes: "Stretch goal: Selecting multiple nodes and performing an action on one performs it on all of them, e.g., resizing, collapsing tree (only two I could find)."

* Collapse or expand: the button on one of several selected boxes does every selected box that has children, to the state the clicked one goes to. Its tip says so: "Collapse the children of this premise and of the other selected boxes".
* Resize: the width one selected box is dragged to, every selected box takes.
* Reset the width (a double-click on the grip, or a double tap on a touch screen): of every selected box.
* A box outside the selection, or a selection of one, acts alone, as before. Each action is one step to undo.

Of the 90 student steps the check does not certify, 21 said nothing beyond "? not recognized". Now 17 do (of the 118 student fallacies, 43 where 49 did):

* An inference word after the claim, set off by a comma, is flagged as "Therefore, Socrates is mortal" is: "In “Socrates is mortal, then.”, “then” says the box follows from something. What it follows from is the boxes below it, so the word says nothing the check can use — and in a premise it makes the claim sound established. Leave it out." So "therefore", "thus", "hence", "consequently", "accordingly", "so", "as a result", "it follows". It had been read into the predicate ("mortal then"), or as a second claim ("Socrates is mortal, consequently": "Socrates is consequently"). Not "then" of time ("He was happy then"), "I think so", "two years hence", or "If it rains, then" with its claim still to come.
* "Poe must be black" to "Poe is black": "Getting from “Poe must be black” to “Poe is black” takes a rule for “must”, and the checker has none yet: such rules belong to modal logic." It had said nothing, and "All ravens must be black" to "All ravens are black" only that the claims differ. Not the other way round: "what is, must be" takes more than a rule for "must".
* Where the check has nothing else to say, it says what the premises do give, and by what rule: "The premises give “Socrates is mortal” by universal modus ponens, but not “Socrates will die”." With one premise, the box is named: "“Poe is not not black” gives “Poe is black” by double-negation elimination, but not “Poe is not black”." Not of an objection.
* A derived claim keeps the capitals the premises give a name: "Phosphorus is identical to Hesperus", where it had been "... to hesperus", in that message and when a conclusion is derived from a box.

Tests. multiselect-r27-test.js 13 (new); hints-r27-test.js 52 (9 new); locutions-r27-test.js 78 (3 new). Take-one-out: each of the 15 edits is caught. In three fuzzer runs the check said "the premises give" 681 times, and the truth tables found that every one of those claims follows. The soundness sweep (56,436 steps) and the fuzzers find no step certified that does not follow, as before. All 84 suites pass, and the public build's smoke test.

### October 13, evening: a fallacy is named (r27.98)

The user: "Add/delete/edit anything that will improve the app."

A step that is not certified had often been left without a word: of the 208 such steps in the student and fallacy corpora, 94 said nothing beyond "? not recognized", so a fallacy and a valid step the checker cannot read looked alike. Now a step in the form of a common fallacy says which, in the boxes' own words. The tag stays "? not recognized"; nothing is certified, or refused, that was not.

* "“If it rains, then the ground is wet” and “The ground is wet” do not give “It rains”: that is the fallacy of affirming the consequent." So denying the antecedent; a conditional's converse ("a conditional does not give its converse") and its inverse; affirming a disjunct ("“or” allows both"); undistributed middle ("All men are mortal" and "Socrates is mortal", to "Socrates is a man"; "All men are mortal" and "All dogs are mortal", to "All men are dogs"); illicit major ("All men are mortal" and "Fido is not a man", to "Fido is not mortal"); illicit conversion ("All men are mortal" to "All mortals are men"); the existential fallacy ("All unicorns are white" to "Some unicorns are white": "“all” does not say that there are any", or "“no” ..."); and "some" to "all" ("what holds of some need not hold of all").
* An "all" worded as a conditional is named as a conditional is: "If someone is a man, then he is mortal" and "Socrates is mortal", to "Socrates is a man", is affirming the consequent; "Being a man is sufficient for being mortal" and "Socrates is not a man", to "Socrates is not mortal", denying the antecedent.
* Never where a premise alone gives the conclusion: "Fido is wise if something is wise" and "Fido is wise" do give "Something is wise". A fuzzer found this one; it had been named affirming the consequent.
* On the map the tag's tip gives the fallacy alone, without "That is the limit of the check, not a verdict"; so does the list of steps.
* Help: "Hover over the tag (on a touch screen, press and hold it) to see what it found, such as a missing premise or a fallacy."
* Two notes name the box where they had said "this": "so the box says what “everyone who is a man is mortal” says".

Tests. hints-r27-test.js 43 (15 new). Of the 118 student fallacies, 29 are now named; none of the 258 student steps (each valid) is. Of the 1,617 steps the check named as fallacies in two fuzzer runs, the truth tables and models found every one invalid. Take-one-out: each of the 11 pieces, taken out, fails a test. All 83 suites pass, and the public build's smoke test.

### October 13, later: what the check says of a step that takes two rules (r27.97)

The user: "Add/delete/edit anything that will improve the app." Then, of the first wording of these hints: "I'm sorry. I don't understand this"; "What is 'this' in 'this would follow'?"

One rule per step stays (the user's rule, r27.84): the steps below are still not certified. What changes is what the check says of them, so that a student can see how to make each one a step of one rule. Every hint now names the box it is about where it had said "this", says "give" for what follows, and takes one step at a time.

* **Two rules in one step.** "Getting to “The game is off” takes two steps. First, “If it rains, then the ground is wet” and “It rains” give “The ground is wet” by modus ponens. Then “The ground is wet” and “If the ground is wet, then the game is off” give “The game is off” by modus ponens. Add “The ground is wet” as a box of its own, with “If it rains, then the ground is wet” and “It rains” under it." The claim between is put in the map's own words and read back, and both steps are checked as written; the second may use a premise again ("Poe is black" and "Poe is a raven" give "Poe is a black raven"). Up to three premises; a few dozen claims are tried.
* **A box that holds two claims.** "“Socrates is a man, and all men are mortal” holds two claims. As boxes side by side, “Socrates is a man” and “All men are mortal” would give “Socrates is mortal” by universal modus ponens."
* **"Someone" with no person shown.** "“Socrates is a person and Socrates is wise” would give “Someone is wise” by existential introduction, but the premises do not show that ‘Socrates is a person’." So for "some raven": "Poe is a raven". Only "every" and "all" had had a hint like this.
* **"Must", read as written** (r27.96): "The premises give “Socrates is mortal” by universal modus ponens, but not “Socrates must be mortal”: the checker has no rules for “must” yet, as they belong to modal logic." With "must" in a premise: "With “If Socrates is a man, then he is mortal” for “If Socrates is a man, then he must be mortal”, the premises would give “Socrates is mortal” by modus ponens. But the checker has no rules for “must” yet ..." Nothing is said where taking "must" out would only repeat the premise ("Socrates is mortal" to "Socrates must be mortal").
* **The older hints** name the box too: "Worded the same way each time, the premises would give “The ground is wet” by modus ponens, but ...", "Spelled the same way each time, ...", "With the parts of the claims in the same order and grouping, ...", "With “would” for “should”, ...", the "-able" hint, and "“Everyone loves Mary” would give “Socrates loves Mary” once it is shown that ‘Socrates is a person’." For an objection: "the denial of “...”"; for a weak objection: "that “...” has not been established".
* **A name in -s is one** in what the check says: ‘Socrates is a person’, where it had said ‘Socrates are people’.
* **"One" for a noun.** "All men are mortal, and Socrates is one" is read with "one" as "a man"; "Fido is a dog, and Rex is one too": "a dog"; "Poe is a black raven, and Edgar is a white one": "a white raven" -- a predicate's noun had not counted. Two nouns joined ("a dog and a cat") are asked about; the clause's own subject is not taken ("the answer is one" is a number).

Tests. hints-r27-test.js 28, new, in run-all-tests; anaphora-r27-test.js 74 (5 new); the suites that quote a hint, in its new words. Of the 258 student steps, 90 are still not certified, 8 of them now with one of these hints; of the 118 student fallacies, none is certified and none gets a two-step or two-claim hint; the hints some get say what the step lacks (‘The cat is a person’, ‘Tabby is a person’). Take-one-out: each of 10 pieces, taken out, fails a test; 3 more are needed by later ones; three that changed nothing were taken out. Fuzzers: English 11,210 reads, none misread, 4,505 steps, none unsound; names and identities 3,000 steps, none unsound; crashes 4,000, none. Time: 40 failing steps checked in 227 ms (166 before); the hardest about 10 ms more a step. All 83 suites pass, and the public build's smoke test.

### October 12–13: what students write (r27.96)

The user: "My students seem to be able to come up with all kinds of locutions that don't produce validities when they intuitively should. Add/delete/edit anything that will improve the app." And: "Also, I want to be sure not to accommodate things that seem valid when they actually aren't." Then, of a first version, the user's answers (October 13): no lone suppositions ("we require conditionals to be made of them typically"); "must" waits for the modal extensions ("Those kinds of inferences need to be built from an extension of the chosen logic"); "clearly" flagged; the people shortcut kept, with a note; "biconditional to conditional" a familiar step; a hint for "it rains" beside "it is raining".

Each change was tried on 258 steps students write and 118 fallacies they commit.

* **Words misread.** "We have free will" had been cut short at "will", as "so is Fido" is. "Socrates loves wisdom", "Descartes doubts everything": a name in -s that opens a box had been taken for a plural. "Every student read the book": after "every student", "read" is the past. "Every integer is even or odd" said nothing of seven: "even" was taken for the adverb. "Assuming Socrates is a man, he is mortal": "Assuming Socrates" had been one name, so "he" was "Assuming Socrates" (so "supposing", "provided", "granted", "considering").
* **Variables.** "For any x, if x is a man, then x is mortal" says what "everything that is a man is mortal" says; "for some x, x is wise" and "there is an x such that x is wise", that something is. "If x is a man, then x is mortal", with no "for any x", is asked: x may stand for anything, or name one thing.
* **People.** "Anyone who is a man", "whoever is a man" and "everyone who is a man" are every man, and the note says why: ""anyone who is a man" is read as every man: a man is a person". Only nouns said of people alone count (man, woman, philosopher, student, ...), not those that may name an animal or a thing ("a mother", "a friend", "a patient", "a king" in chess): "anyone" keeps its "person" there, and "anyone who is wise" is still a person who is wise, so "the cat is wise" gives nothing. "If someone is a man, then he is mortal" ("he", "she", "they", "that person") says what "everyone who is a man is mortal" says, and says so; it had been read as one claim.
* **Words around a claim.** "It is a fact that P", "the fact is that P" and "the truth is that P" say P; the first had been read as something said of "it". A box's label goes: "P1:", "Premise 2:", "C:", "Conclusion:", "Lemma:", "1.", "1)".
* **No lone supposition.** "Suppose that God exists" on its own is no claim: "✗ “suppose that” in a box" says what to write instead, "If God exists, then …"; so "assume that", "imagine that", "let us suppose, for the sake of argument, that". With what it leads to, a supposition makes a conditional, as "suppose that P, then Q" did: now "assume that P, then Q" and "let us suppose that P; then Q" too. A report of supposing is a claim ("we suppose that P", "Mary assumes that P"), not flagged and not P.
* **"Clearly", "obviously", "of course"** and "it is clear that" are flagged as "therefore" is: they say how sure the writer is, which the check cannot use, and in a premise they make the claim sound established. Not "clearly" of manner ("speaks clearly", "is clearly marked"), nor inside what someone thinks, nor "a matter of course". "We know that P" is a knowledge claim: read as one claim, as before, until an epistemic extension.
* **Necessary and sufficient conditions, said of nothing in particular.** "Being a man is sufficient for being mortal" (or "a sufficient condition for", "enough for"): everything that is a man is mortal. "Having free will is necessary for being responsible" (or "a necessary condition for", "required for", "needed for"): everything responsible has free will. "Being responsible requires having free will" (or "implies", "entails", "guarantees", "ensures"): the same. "Necessary and sufficient": both. Nouns that name no claim ("oxygen is necessary for fire") are still not read so.
* **Identity.** "The same as", "one and the same as", "identical with", "the same planet as" (and other kinds of thing) say an identity; "the same color as", a likeness, does not. "Hesperus is one and the same as Phosphorus" had been read as two claims joined by its "and". A pronoun is no name beside a name of two words either: "He is the same person as Samuel Clemens" is asked.
* **"Not not".** "Poe is not not black" is two denials, and double-negation elimination gives "Poe is black"; "not black" had been one word.
* **"Which means Socrates is mortal"** and "this shows Socrates is mortal": inference words without their "that", flagged as "this means that" is. Not "this means war".
* **Biconditional to conditional**, a familiar step, on, which the Logic panel can switch off: "A if and only if B" gives "if A, then B", and "if B, then A", in one step, where it had taken material equivalence and then conjunction elimination.
* **"It rains" and "it is raining"** are told apart where a step would follow but for them: "Worded the same way each time, this would follow by modus ponens, but ‘it is raining’ and ‘it rains’ differ: “is raining” in one where the other has “rains”." So for a denial, in modus tollens and disjunctive syllogism. Neither gives the other.
* **Held back for the modal extensions: "must".** Reading "Socrates must be mortal" as what follows is axiom T for a modality, a modal step: built and asked about in a first version, it was taken out before release. "Must" is read as written, as before, as are "necessarily" and "it is necessary that". The modal parts already in Standard stay until the modal extensions replace them: ab esse ad posse (in "Word meaning: “can” and “-able”"), the "can" question, and "should" read as "presumably".

Left as before: tense ("Socrates was a man"), word meanings ("dry" for "not wet", "unmarried" for "not married"), "always" and "never", "did it" with nothing named (flagged: the box names no deed), generics.

Tests. locutions-r27-test.js 75, in run-all-tests: each reading, with the fallacies it must not let through. Of the 258 student steps, 90 are not certified (113 on r27.95): most by design (inference words, tense, word meanings, lone suppositions, "clearly") or asked ("x"). Of the 118 student fallacies, none is certified. A sweep of 56,436 steps built from the new wordings and plain ones, each of the 2,880 certified checked against every model of up to three things: none certified falsely. Take-one-out: each of 29 pieces, taken out, fails a test; 6 more are needed by later ones. Fuzzers: English 11,241 reads, none misread, 4,516 steps, none unsound; names and identities 3,000 steps, none unsound; brackets 2,000, formulas 28,645 reads and 11,603 steps, five deep 15,581 and 6,031, nesting 1,500: none misread or unsound; crashes 4,000, none. All 82 suites pass, and the public build's smoke test.

### October 8: Save As on a phone or tablet asks the format first (r27.95)

The user: "Also, on mobile, when choosing 'Save As', is it possible to allow selecting the type of file? It seems to default to JSON, and I'm not sure how to allow mobile users to change that."

* **Why.** Since Chrome 132, Android's Chrome has the browser save screen that Save As uses on a computer, so Save As went straight to it. On a computer that screen lists the file types; Android's names a file and a folder only, so the first type, the map's own (JSON), was all it could save. On an iPhone or iPad there is no such screen, and Save As already showed its menu of formats.
* **The fix.** On a phone or tablet (where the main pointer is a finger), Save As shows the menu of formats first: the map, PNG, JPEG, SVG, PDF or a text outline. Then the save screen opens for that one, named with its ending, and the file is written in the format chosen, whatever name the screen hands back. The map saved so stays linked to its file, as on a computer. Where the save screen is refused, the format chosen is downloaded. Save to File's first save still offers the map alone, with no menu; computers are as before.

Tests. save-r27-formats-test.js 31 (6 new, on a phone or tablet: the menu first; SVG alone, written though the screen drops the ending; the map linked; Save to File unchanged; a refused screen downloads the format chosen), 4 of them failing on r27.94. Take-one-out: each of the four pieces, taken out, fails a test. All 81 suites pass, and the public build's smoke test.

### October 7, night: "implies" for a conditional in a condition; "→" twice is asked (r27.94)

The user, of r27.93: "the first formulation [W -> (X -> Y) -> Z] is ambiguous between what you gave and (W -> (X -> Y)) -> Z ... I think I had meant my corrected formulation rather than my non-well-formed formula"; and "I'm just barely able to read the 'If, if's. Maybe we should say, 'If X implies Y, then Z' rather than 'If, if', as almost no one talks like that ... 1. If W, then if X implies Y, then Z (or W implies that if X implies Y, then Z) 2. If W implies that X implies Y, then Z. I'm not sure if nesting multiples ifs in a row is grammatical. It might be. If it is, keep it, but definitely don't default to suggesting it as a disambiguation."

* **"→" twice with no brackets is asked.** "W → (X → Y) → Z" had been read as W → ((X → Y) → Z) without a word. Now each grouping is offered with its brackets, in the box's own arrows, the first "→" inside first: "(W → (X → Y)) → Z", "W → ((X → Y) → Z)". Four parts, five groupings; inside brackets and under a quantifier too. With brackets, nothing is asked.
* **"implies" twice, likewise.** "X implies Y implies Z" is asked ("if X implies Y, then Z" or "X implies that Y implies Z"); "X implies that Y implies Z" says which.
* **What the checker offers says "implies", not "if" twice.** The user's sentence, with a "then" too many: "If W implies that X implies Y, then Z" (the user's reading, first), "If W, then if X implies Y, then Z", "If W, then if X, then first Y and then Z". "If A, if B, then C": "if B implies that A, then C". Two conditions after a claim: "if it rains implies that Poe flies, then Mary sings". Derive Parent: "If it rains implies that Poe flies, then Bob dances". Two claims joined before "implies" take "both" or "either". Each wording is checked to read back as the reading it offers; where none does (a denial, a that-clause, "unless", a list of three before "implies"), it is "if it is the case that if ...", as for an "if" whose own condition is an "if". "If, if ..." and "if it is the case that if ..." are still read as before.
* **"and" and "or" before "implies"**, as before a condition's "if": "both A and B implies that C" is "if both A and B, then C" (so "either ... or", "neither ... nor"); "A, and B implies that C" keeps "implies" with B, as the user's comma does; "A and B implies that C" is asked. It had been read as "A, and B implies that C", unasked.
* **A denied conditional** is said "it is not the case that if A, then B": Derive Parent's modus tollens had found no wording for "If it rains implies that Poe flies, then Mary sings" with "Mary does not sing".
* **No condition after a claim holds a "then" with no "if" of its own**: "If it rains, then Poe flies, if Ann sings, then Bob dances" had read "Ann sings, then Bob dances" as one condition; that part is now left unread.
* **Help**: "So can both … and, either … or, implies (If A implies B, then C) and brackets."

Tests. nesting-r27-test.js 80 (from 62; 28 failing on r27.93): the readings said with "implies", the user's first, none with "if" twice in a row; "→" twice and "implies" twice asked; "and"/"or"/"neither" before "implies"; the wording that falls back; Derive Parent; the postposed condition. logic-r27-stress-test.js: its formulas bracket a "→" inside a "→", as a writer now must. Take-one-out: each of the 25 pieces, taken out, fails a test. Fuzzers: nesting (with "implies" now among its wordings), two seeds, 3,000 sentences read exactly, 1,000 with an "if" left out all asked with what was meant among the readings, none unsound; English 33,587 reads, none misread, 16,520 steps, none unsound; brackets, formulas (bracketed now where "→" nests) and five deep, none misread or unsound; crashes, none. All 81 suites pass, and the public build's smoke test.

### October 7, evening: each "if" with its own "then" (r27.93)

The user: "The logic checker seems to have trouble with nested if-thens, especially weird ones in natural language, e.g. 'If W, then if X, then Y, then Z', which to me reads as W -> (X -> Y) -> Z. Can we make sure that the logic checker is able to handle complex expressions, both formal and in natural language, that involve a lot of nesting?"

* **Formulas were already right.** "→" groups to the right ("W → (X → Y) → Z" is W → ((X → Y) → Z)), brackets nest to any depth, and modus ponens and modus tollens apply at each level. A fuzzer of formulas five deep found nothing misread.
* **Each "if" with its own "then".** In English the reader took the first "then" after an "if" as its own, so a condition that is itself an "if" ("If, if A, then B, then C"; "If it is the case that if A, then B, then C"; "If if A, then B, then C") was refused ("use brackets or quotes") or misread. Now the "then" that closes an "if" is the first after which each "if" inside its condition has had its own. Such conditions read at any depth, and beside denials ("if it is not the case that if ..."), "either ... or if ...", that-clauses ("If Mary believes that if ..., then ..., then ..."), "provided that", "only if" and "unless". A "then" that says when ("and then", "by then", "since then") closes none. "If if ..." with a "then" for each is no typing slip.
* **The user's sentence has a "then" with no "if" of its own** (two "if"s, three "then"s), so it is asked about, each reading written out: "If W, then if it is the case that if X, then Y, then Z" (W → ((X → Y) → Z), the user's reading, first: the second "if" meant twice), "If it is the case that if W, then if X, then Y, then Z" ((W → (X → Y)) → Z: the first "if" meant twice), and "If W, then if X, then first Y and then Z" (the last "then" as "and then"). Two "then"s too many: the "if"s meant three times. In the second of two conditionals ("If A, then B, and if C, then D, then E"), it is asked about that one, its readings placed in the whole sentence.
* **"If A, if B, then C" is asked**, as is "If A, if B, C": the second "if" may add a condition ("if A, then if B, then C") or put one on the first ("if A if B, then C"). They had been read, one each way, unasked. "If A, and if B, C" still reads as two conditions, unasked.
* **Two conditions after a claim.** A comma before the last sets it over all before it, as the user's commas do with two clauses: "Mary sings if Poe flies, if it rains" is "if it rains, then Mary sings if Poe flies" (it had been read the other way). A comma before the first only: the first takes in the second ("Mary sings, if Poe flies if it rains"). With none, asked. "Poe flies if, if it rains, then Mary sings" and "... only if, if ..." take a condition that is an "if"; "Poe flies if it rains, and if Mary sings, then Bob dances" is two conditionals.
* **Derive Parent** says a condition that is an "if" as "it is the case that if ...": "If it is the case that if it rains, then Poe flies, then Bob dances".
* **Met on the way.** "(it is not the case that A) and B" had been read as one denial running past its bracket. "; and", "; but", a full stop before "And", and "; or" had left an "and" in the claim ("Mary sings and"). In the inference colors, a formula's stretch that goes on takes in a bracket that pairs with one inside it ("W → ((X → Y) → Z)" goes on as "(X → Y) → Z"; its "(" had been left out).
* **Help**: "So can both … and, either … or, a then for each if (If, if A, then B, then C) and brackets."

Tests. nesting-r27-test.js (new, 62 checks: the user's example; each "if" with its own "then"; steps and Derive Parent; "If A, if B"; conditions after a claim; slips, semicolons, brackets; formulas and Help; the colors), 47 of them failing on r27.92 (the other 15 guard what already worked). Changed: language-r27-audit-test.js (an ungrouped nested conditional now reads as grouped; a "then" with no "if" of its own is still asked about, and certifies nothing), logic-r27-basis-test.js (the bare challenge's offer needs no brackets), logic-r27-english-test.js ("If it rains, if it is cold, it snows" out of the two-conditions group). Take-one-out: each piece of the change, taken out, fails a test; nine pieces that failed none were dropped. Fuzzers: a new one for nesting (fuzz-nesting.js, two seeds): 3,000 random nested sentences read exactly (45% had been refused), 1,000 with an "if" left out all asked with what was meant among the readings, 3,000 steps with none unsound; English 33,587 reads, none misread, 16,520 steps, none unsound; brackets 1,500, none misread (3 before: the bracketed denial); formulas 21,474 reads and 6,234 five deep, none misread or unsound; crashes, 4,000 cases, none. All 81 suites pass, and the public build's smoke test.

### October 7, later: the denial that does the contradicting (r27.92)

The user: "What about for quantifiers, e.g., modus tollens for 'If ravens are black, then some feather is black' and 'No feather is black'? Perhaps we need to highlight the negation or negative word that's doing the contradicting in such cases rather than just every instance of 'not'." (And, of an objection's "Poe is not a raven": its conclusion says the premise it attacks is false, so the "not" goes on to it and contradicts no premise -- not red, as r27.91 had it.)

* **Counted, not sought by kind.** A part contradicts another premise's part when it denies it and says more denials than it does; a word or phrase that denies counts one ("not", "didn't", "no", "never", "nothing", "it is not the case that"), and so does each denial symbol, a formula's too. r27.91 had looked for a denial made with "not", so "No feather is black" beside "some feather is black" -- the user's modus tollens -- showed no red, nor "Some ravens are not black" beside "All ravens are black".
* **Only the denial doing the contradicting.** As many of a part's denials are red as it says beyond what it denies, the outermost first: "It is not the case that Poe does not fly" beside "Poe does not fly" reddens "It is not the case that", not the "does not" both premises say. "No" in "No feather is black"; "are not" in "Some ravens are not black".

Tests. colors-r27-inference-test.js 83 (3 new: the user's modus tollens, its "No" red; a denial inside a denial, only the outer one red; "Some ravens are not black" beside "All ravens are black"), all three failing on r27.91. With the limit to the outermost taken out, or a formula's denials left uncounted, at least one fails. All 80 suites pass, and the public build's smoke test.

### October 7: a denial is red where it contradicts a premise (r27.91)

The user: "Also, I think I only want the negations to be turned to red when they're contradicting a premise that lacks the negation."

* **Red only where it contradicts.** The words that deny ("not", "didn't", "no", "it is not the case that", "~", "¬") are red and bold in the inference colors only inside a part that denies what another premise of the step says without them: "The dog didn't bark" beside "If the alarm went off, then the dog barked"; "It is not raining" beside "Either it is raining or it is snowing"; "Poe is not black" beside "All ravens are black". Elsewhere they take their part's color: a denial two premises share ("Syntax by itself is not sufficient for semantics", given and in the "if"), one that goes on to the conclusion, one that denies nothing another premise says ("No ravens are white" beside "Poe is a raven"), an objection's "Poe is not a raven".
* **Help** says so: "words that deny what another premise says, red".

Tests. colors-r27-inference-test.js 80 (2 new: the user's step, its "is not" not red; "Poe is not black" beside "All ravens are black", red; six checks that had a denial red that contradicts no premise now expect it plain, and a denial inside a green part is now one that contradicts a premise). All 80 suites pass, and the public build's smoke test.

### October 6, late night: a bracket keeps its part's color (r27.90)

The user, with S4 now "Computer programs are only formal (syntactic).": "It seems to be working, but if I put something in parentheses at the end, it cuts off the right parenthesis (dims it) for some reason."

* **Why.** A part is colored from its first word to its last, so the "(" between two of its words was colored and the ")" after its last word was not.
* **The fix.** A part's stretch now takes in a bracket or quotation mark that pairs with one inside it, and a pair that holds all of it: "only formal (syntactic)" keeps its ")", "(Poe is black)" both brackets, "Poe said "Fido barks" (loudly)" its quotes and brackets. The full stop after it is the sentence's, and stays as it was. Likewise for the stretch that goes on to the conclusion, underlined in colors 2.

Tests. colors-r27-inference-test.js 78 (1 new: a closing bracket at the end of a part; a premise held in brackets, its full stop apart), failing on r27.89. All 80 suites pass, and the public build's smoke test.

### October 6, night: a linked box is read as it is alone (r27.89)

The user, of a map with S4 "Computer programs are only formal", S5 "Syntax by itself is not sufficient for semantics" and S6 "If [S4], and if [S5], then computers lack semantics" under S1 "Computers lack semantics": "For whatever reason, this is coming out as not recognized. I have two ifs that are satisfied, the then part matches the conclusion, but the inference doesn't go through. Do I really have to combine the two ifs with conjunction introduction first? I also tried 'If S1 and S2, then...', and that didn't work either."

* **No: one step does it.** "Modus ponens, conditions together" (under Familiar steps, on by default) takes "if A, and if B, then C", or "if A and B, then C", with A and B given separately. The step failed for another reason: the check reads a link as its box's words in brackets, and the capital those words begin with was read as a name's, since it no longer began the sentence. "If (Computer programs are only formal), ..." was about something named Computer, not about computer programs, so it did not match S4.
* **The fix.** A capital just inside a bracket is the sentence's capital, as at the start of a box: a bracket opens a clause. A linked box is read in brackets as it is read alone, and so is a clause typed in brackets ("If (Computers think), then ..."). The words shown keep their capitals. The user's step now gives "✓ modus ponens, conditions together" -- with "and if", with "and", and with the "then" part a link to the conclusion -- and the colors match each condition to its box.

Tests. premise-links-r27-test.js 44 (2 new: the user's step in its three wordings; a clause typed in brackets), both failing on r27.88. The English fuzzers: 13,520 and 3,000 steps, none unsound; the crash fuzzer: 4,000 cases, no errors. All 80 suites pass, and the public build's smoke test.

### October 6, evening: the other anaphora (r27.88)

The user, after r27.87: "If there are any other anaphors that we haven't taken care of, we should probably tackle those, too." A survey of the reader found two misreads, and a list of words that point back that it did not read.

* **Two misreads.** "Bob and Mary love each other" was read as "both Bob and Mary love other" (the "each" of "each other" taken for "Bob and Mary each ..."), which certified "Bob loves other". Between two, it is now read as each to the other: "Bob loves Mary, and Mary loves Bob". Among three or more, which pairs it says is not settled, and it is not read, as before. "Poe is black, which surprises Mary" was read as "Poe surprises Mary" -- an adjective was taken to head the relative clause -- and "Poe is black, and it surprises Mary" was read with "it" as Poe, while its note said "it" was what "Poe is black" says. A pronoun the older reader resolved by the sentence's shape is now kept only where the pronoun reader agrees.
* **A clause cut short** is read with the clause before it in its box: "Bob left, and Mary did too" as "Mary left"; "so does Mary", "neither did Mary", "Mary can too", "Fido is not", "Fido isn't", "but evil does", "Mary did so" likewise. It takes the clause before's own words where the tense fits ("Mary left", "Mary has a car"), and the helping verb otherwise ("Mary does love Ann", "Mary did not leave"). In one box, "If Mary knows all the physical facts, then she knows what red looks like, and she does not" reads "she does not know what red looks like". With nothing before it in its box, after a helping verb of another kind ("Bob can swim, and Mary does too"), or in a comparison ("taller than Mary is"), it stays cut short, and says so.
* **"If so", "if not", "thinks so".** "Poe is a raven, and if so, Poe is black" reads "if Poe is a raven"; "if not", "if it is not the case that Poe is a raven". After "Poe may be a raven", "if so" is "if Poe is a raven". "Mary thinks so" is "Mary thinks that" the clause before, or what the clause before says someone thinks ("Bob thinks that Poe is black, and Mary thinks so too").
* **What a clause says.** ", which" after a whole clause, where the word before it names no thing ("is broken", "broke"), is what the clause says: "The vase is broken, which is sad" reads "the fact that the vase is broken is sad". After a noun it may be the thing too, and is asked about, as an "it" there is ("Bob bought a car, which surprised Mary": the car, or that Bob bought it). "This" or "that" opening a clause, with a verb after it, is read the same way. With nothing before it, "This shows that God exists" stands as written.
* **"The former", "the latter"**: the first or the second of the pair the box names last ("Bob and Mary walked to the castle, and the former cried": Bob, not the castle). **"Said road", "the aforementioned road"**, "the above road": as "that road" (r27.87); "said" as a verb is untouched. **"One"**: "Bob bought a red car, and Mary bought a blue one" reads "a blue car"; "white ones" after "black ravens" are "white ravens"; where it may be either of two nouns, it is asked about.
* **Reflexives.** "Bob praises himself" and "Bob praises Bob" are one claim, and "praises himself" is one predicate in a quantifier's terms too: "If Bob praises himself, then Bob is vain" and "Bob praises Bob" give "Bob is vain" by modus ponens. Not of many ("ravens love themselves" is not "ravens love ravens"), not in a possessive ("Bob's dog"), not in a clause after "that".
* **A full stop ends a clause** for the words that point back: "Poe is black. That surprises Mary."; "Poe is a raven. If so, Poe is black."
* **The colors** find a clause cut short in the box's words: "Mary did too", read as "Mary left", goes on to the conclusion.
* **Left as they were.** A pronoun or a clause cut short whose referent is in another box: each box stands alone (the user: "The nodes are supposed to be standalone, intelligible sentences whose pronouns only refer to referent within the node"). Also "there", "then", "such", and a plain "the road" (r27.87).

Tests. anaphora-r27-test.js 69 (38 new: "each other" between two, its possessive, among three, a floating "each"; "which", "it" and "this" for what a clause says, "which" after a car, set off inside a subject or inside an "if", a "that" opening a second sentence, "this" alone; nine ways of cutting a clause short, with the box's note, in the shape of modus tollens, one after another, "lies"; what stays cut short; "if so", "if not", after "may be", after a full stop, "thinks so", "thinks so too"; "the former", "the latter", "the former president"; "said road", "the aforementioned road", "said" as a verb; "one", "ones", "one" asked, "no one"; reflexives, their limits; the colors). 29 fail on r27.87. With any one of 26 parts of the change taken out, at least one fails. logic-r27-stress-test.js: "Poe is black, and so is Fido" now gives "Fido is black" (it had been left unread), and "If Poe is black, so is Fido" with "Poe is black" gives it by modus ponens. logic-r27-basis-test.js: "if Poe is black, so is Fido" and "The vase is broken, which is sad" as above. The English fuzzers: 13,520 and 3,000 steps, none unsound; the crash fuzzer: 4,000 cases, no errors. All 80 suites pass, and the public build's smoke test.

### October 6, later: "that road" points back; adjectives before one noun (r27.87)

The user: "I also need to be able to handle that-clauses that are anaphors, e.g., 'the long, dark, windy X...., and that (very) X...'. I'm not sure we have that functionality." It was not there: "that road" was a name of its own, and "the long, dark, windy road" was not read at all -- its commas made it "a phrase set off" in the subject, so the sentence was read as one claim.

* **A phrase that points back.** "That road", "that very road", "this road", "those ravens", "that same road" and "the same road" are read as the phrase they point back to in the box, by its noun -- as a pronoun is read as its referent. "The long, dark, windy road leads to the castle, and that road is dangerous" gives "the long, dark, windy road is dangerous" by conjunction elimination, and "If the long, dark, windy road leads to the castle, then that road is dangerous" gives it by modus ponens. The box says how it was read ("read with 'that road' as 'the long, dark, windy road', the one it can be in this box"). A word before the noun must be one the earlier phrase has: "that dark road" points back to it, "that short road" does not. It may be in a second sentence of the box ("The long road is long. That road is dangerous."), and where it begins one, the phrase written in has its capital.
* **The same rules as a pronoun.** Where it may be either of two ("the long road and the short road meet, and that road is dangerous"), it is asked about, where it matters. After "a road" it is one road, joined as "a teacher left and she cried" is: "A road leads to the castle and is dangerous". It may be what an "it" in the box is, too.
* **As written.** With nothing to point back to in an earlier clause of the box, "that road" stands as written: it may point at a road the box does not name. So does "that" after a word that takes a clause, where a verb follows ("we know that road is dangerous" says what is known; write "that that road" for the other), "the same road as Mary's", a phrase a relative clause says which, and "those ravens" after "ravens", which is said of a kind. A plain "the road" after "the long road" is its own phrase, as before: a box's "the road" may stand alone.
* **Adjectives before one noun.** Commas between adjectives set nothing off: "the long, dark, windy road" is the subject, where the sentence had been read as one claim ("Bob, the teacher," and "the dog, a terrier," still are phrases set off). "The long and winding road" and "the long, dark and windy road" are one road, where "the long and winding" had been asked about as two subjects, said of each or together. An "it" after "the long, dark, windy road" is offered the whole phrase (it had been "the long"), and a plain word that may be a verb after adjectives ("the windy road") is that phrase's noun.
* **The inference colors** find the part read with its referent in the words the box has: "that road is dangerous", and "she cried" read as "the teacher cried", go on to the conclusion (they had been left uncolored).

Tests. anaphora-r27-test.js 31 (new): the user's example, with "that road" and "that very road", in a conjunction, a conditional and an object, and in a second sentence; "this", "that same", "the same", a plural, someone, a modifier the phrase has, a phrase named twice; two it may be, asked; nothing before it, its own clause, after "know", "the same ... as", a kind, a modifier it lacks, a plain "the road"; after "a road", joined; adjectives parted by commas or joined by "and", a phrase set off still set off, an "it" offered the whole phrase; with an "it"; the colors. 18 fail on r27.86. With any one of 22 parts of the change taken out, at least one fails. The English fuzzers: 13,520 and 3,000 steps, none unsound; the crash fuzzer: 4,000 cases, no errors. All 80 suites pass, and the public build's smoke test.

### October 6: weak objections and rebuttals lettered WO and WR (r27.86)

The user: "Using 'minus' for weak rebuttals and objections is getting a little confusing when you link either such premise." Asked for the letters: "WO and WR unless you can think of another unambiguous 1-letter pair." No unambiguous one-letter pair was found.

* **The letters.** A weak objection is WO and a weak rebuttal WR: W for weak (the Weak Objection key) before the O or R it weakens. So M1S1-O1-R1 is now M1S1WO1WR1, and a separate weak rebuttal is WR1 ("WR1 @ +400,-200" under Positions). The map's labels (Simple and Complex), String Mode, the text file and premise links all use them.
* **Old names still read.** Text written with -O and -R (r27.71 to r27.85), or with Q and P (before that), still imports, and is written back with WO and WR. A premise link written as [-O1] says WO1 on the map, as any link says its box's name now, and is brought up to date when its box is opened for editing. A link to a box that is gone keeps the name it was written with; "-O1" there is still one name, not "not O1" (r27.72).

Tests. weak-r27-attack-test.js 115 (the labels as WO and WR; 1 new: a string written with WO and WR, a separate WR1 placed by name); stringmode-r26-label-test.js 33 (old -O and -R text written back with WO and WR; 1 new: WO and WR text back byte for byte); stringmode-r27-positions-test.js 44 (a separate weak tree as WR1: its name, Positions entry, cross-reference and premise link); premise-links-r27-test.js 42 (2 new: a link written as -O1 to a weak objection still there says WO1, M1S1WO1 with complex labels, and is brought up to date; the check reads it as the box's words). With any one of the four changes taken out (the letters, the Positions line, the label splitter, the letter-to-kind table), at least one of them fails. All 79 suites pass, and the public build's smoke test.

### October 5, late night: affirmations beside their denials; which "can"; ab esse ad posse; "any" anywhere (r27.85)

The user, on the same argument: "'We can't conclude that others think' was supposed to be a kind of alethic impossibility (or something like that), which is falsified by the existence of any possible world in which we do conclude that other think (in fact, it's this world)." And: "I'd like the 'We can know that X' extension that you proposed. Maybe there's a general rule that we can use instead of making sure we take care of every instance." And, of the "any" left unasked: "Build it."

* **An affirmation beside its own denial is its denial's denial: one rule for every phrasing.** "We know that P" denies "we don't know that P", "it has been shown that P" denies "it has not been shown that P", "we can conclude that P" denies "we can't conclude that P", and so on through every "not established" phrasing the reader knows: an affirmation is the sentence whose English denial ("not" after its helping verb, or "do not" before its verb) is one of them. As in r27.84, only where the denial is there too: in the step, or (new) in a step it shares a box with, so that a box reads one way in each. The skeptic's "If I know that I have hands, then I know that I am not a brain in a vat; I don't know that I am not a brain in a vat; so I don't know that I have hands" was not recognized; it is modus tollens. "We are not entitled to conclude that P" and "we are not in a position to know that P" say what "we can't conclude/know that P" says in this sense.
* **"Can't" may mean "not established" or "impossible for us".** On the second, what is actual refutes it. Which is meant is asked where it matters: where a step follows on "impossible for us" and not on "not established" (a weak objection's "we can't conclude that P" follows as before, and asks nothing). The answer rewrites the box: "we are not entitled to conclude that P", or "it is impossible for us to conclude that P" ("it is possible for us to conclude that P" for an affirmation), which the reader now reads.
* **Ab esse ad posse**, a new rule under Word meaning ("can" and "-able"), on by default: "We do conclude that P" gives "it is possible for us to conclude that P". "We do" is not itself the denial of "impossible for us": they are contraries, not contradictories (what we could do but don't makes both false), so "we can" comes from "we do" by this step of its own. The user: "'We can' is supported by 'We do'; a 1-premise step."
* **Plain "can": possible, able or allowed.** The user, of "Poe flies" and "Poe can fly": "Maybe it should. When 'can' is interpreted in an alethic manner, it follows that Poe can fly." The "can" of "possible for X" is dynamic modality: what the circumstances allow, or (ability) what X can do by choice; ab esse ad posse holds of the first, but one lucky success shows no ability (Kenny's darts player, 1976), and what is so need not be allowed. So "Poe can fly" is asked about where a step turns on it -- "Poe is able to fly", "it is possible for Poe to fly", "Poe is allowed to fly" (the user: "Possible, able, allowed") -- and ab esse ad posse applies on "possible" only. Read as ability otherwise, as before; "Poe is able to fly" says what "Poe can fly" says so read, and "it is possible for Poe to fly" is another claim.
* **"Any" anywhere in such a that-clause** is asked about where it matters, every one or at least one: as an object ("we can't conclude that Mary loves any raven"), as "anyone", "anything", "anybody", and in a belief ("if Mary believes that Poe loves any raven"), where it had been dropped. After "there is" ("there is any reason") only "at least one" makes sense, and nothing is asked.

The argument now runs: modus ponens to the middle conditional; under "We can conclude that others think", "We do conclude that others think", by ab esse ad posse once "can" there is answered "possible for us"; then modus tollens, once the middle box and C are answered the same way.

Tests. logic-r27-english-test.js 130 (18 new: the skeptic's modus tollens, "it has been shown", "we know" in a disjunctive syllogism; a marker beside a different denial still flagged; the argument as written, answered, and worded "possible for us"; "we do" not itself a denial; alone, "we can conclude that" still flagged; a weak objection asking nothing; "any" as an object, "anyone", "there is any reason", a belief's object; "Poe flies", so "Poe can fly", asked, and its three rewrites; "possible for" following; "can" in both boxes asking nothing; "possible" and "able" two claims; "is able to" one with "can"; a plural's "are"; 14 fail on r27.84). logic-r27-deductive-test.js and logic-r27-basis-test.js: ab esse ad posse among the optional rules, and Word meaning a group of two in the Logic panel (eight rule lists). The English fuzzers: 16,520 steps, none unsound; the crash fuzzer: 4,000 cases, no errors. All 79 suites pass, and the public build's smoke test.

### October 5, night: "we can conclude that" beside its denial; "any" in a that-clause; "not both" (r27.84)

The user, on an argument about the Turing test -- P1: the evidence we have that the machine thinks is the same kind we have about the people we meet; P2: "If we can't conclude that any machine that passes the Turing test can think, and if [P1], then we can't conclude that others think"; P3: "We do conclude what others think"; C: "We can conclude that any machine that passes the Turing test can think" -- asked: "The structure is a kind of P, (P & Q) -> R, ~R, therefore ~Q. Do we have to conclude ~(P & Q) first, and then get ~Q later?" Two steps, yes: one rule per step stays (the user: "Two steps, as now"). With P2's evidence condition first, modus ponens on P1 gives "If we can't conclude that any machine that passes the Turing test can think, then we can't conclude that others think", and modus tollens on that and P3 gives C. But the step had failed before any rule was tried:

* **"We can conclude that X" beside "we can't conclude that ..." is a claim.** At the head of a box it is an inference word, flagged and left out of the reading, so C had been read as "any machine that passes the Turing test can think", which nothing in P2 denies. In a step that also says "we can't conclude that ..." (or "can't infer", "are unable to conclude", "it can't be concluded that"), it is now the claim it is there: that X is established, the denial of "we can't conclude that X". The user: "we require at least 2 conclusion locutions (one's affirmation and one's denial) unless we flag it as an inference word." Alone, it is flagged as before.
* **"Any" in a that-clause under a denial or a condition is asked about where it matters.** "We can't conclude that any machine ... can think" may mean every machine or at least one. It had been read as every one on its own and as some one inside P2's if-clause, so P2 and C did not match even when worded alike. The user: "Ask when it matters." It is read as "every" until a step turns on it; then the step asks, and the box can be rewritten with "every" or "some". So too "If Mary believes that any raven is black, ...", whose "any" had been dropped ("believes that raven is black").
* **"It is not the case both that A and that B"** is "not both A and B"; it had been read as about "it". And **"both" holds its own "and"**: "Both we can't conclude that P and Q" is two claims; the that-clause had taken in "and Q".

P3 as written says something else: "conclude what others think" is about what they think, not that they think, and "do" is not "can" (we may conclude what we are not entitled to). As "We can conclude that others think", the second step asks about "any" and follows by modus tollens on "every".

Tests. logic-r27-english-test.js 112 (11 new: alone, "we can conclude that" still flagged; beside its denial, a claim, and the one-step argument not recognized; its modus ponens step; its modus tollens step asking about "any", certified with "every", and with both boxes worded alike nothing asked; the chooser rewriting "any" as "every" or "some"; "it is not the case both that"; "both" holding its "and"; a belief's "any" in a condition, asked, and said plainly, modus ponens; 7 fail on r27.80, the reader unchanged since). All 79 suites pass, and the public build's smoke test.

### October 5, small hours: formatting changes no reading; formulas colored as their English (r27.83)

The user: "When a literal is underlined by the user, it behaves differently. When it's bold or in italics, it's not affected. How do we stop underlining from affecting the literal? Also, I'm noticing when a negation is in front of an atomic (in its formal form) used in something like modus tollens, it doesn't become red like the negations in English do; can we make them turn red as well?" And: "the formal forms of the conditional don't change colors when they're used in the conclusion (unlike how they do in English, e.g., with a proof of a biconditional). Can we make sure their behavior is consistent with their English forms?"

* **An underlined letter is the letter.** A formula is read after its formatting is taken off, and that took off the marks of bold and italic (`*`) but not underline's `__`: "__P__ → Q" was no formula at all, so "P" and it gave no modus ponens. Underline's `__` and italic's `_` around words now go too; an `_` inside a word stays.
* **Formatting around "it" changes nothing.** "If **it rains**, then the ground is wet" and "If *it* rains, ..." asked what "it" refers to, where "If it rains, ..." does not: the word after "it" was read with its marks still on ("rains**"), so the weather's "it" went unseen. It is now read without them. Bold, italic and underline on a letter of a formula, on "it", on a name: every reading is as without them.
* **A denial in symbols is red**, in every spelling the reader takes: "¬", "~" and "∼" before a letter or a bracket, spaced or not; "!", "−" and "-" right before one. Not after a letter or a digit ("well-known", "x-1"), and not a dash with a space after it. A denial in symbols before a letter is part of the claim it denies, as "didn't" is part of "the dog didn't bark": "~Q" takes Q's color and, on light boxes, its tint behind the red "~" (the user: "Make sure that when it's in light mode that the highlight extends to the negations"). One before a bracket ("~(P & Q)") denies more than the letter after it, and stays as it was; so do the words "it is not the case that".
* **A formula in `$…$` is colored too** (the user: "Is it possible to color those as well?"). The colors had left math alone. They now read it as it is drawn: each letter and symbol is a span of its own there, so each takes its color inside it, as the same formula typed out would ("¬Q" one claim, its "¬" red); the copy of the math kept for screen readers is left alone.
* **No gaps in colored math** (asked by the user). The math spaces its symbols with margins, around an arrow and after a slanted letter, and neither a tint nor an underline covers a margin. Its letters and symbols also come in fonts of different heights. Between two symbols of one color, each margin now becomes padding of the same width after the first, so nothing moves. Each colored symbol's tint is as tall as the box's words', so a stretch of math has one even band, as typed symbols do. Colors 2's line under math is a strip of its own where the underline would be, reaching half a pixel into the next symbol's: separate underlines left a faint seam where two met. Sub- and superscripts keep their spacing. With colors off, the math is as KaTeX drew it.
* **A formula's connectives go as their English ones do.** Once a step is valid, the symbols between two parts that go on to the conclusion are part of the stretch: "P → Q" and "Q → P" for "P ↔ Q" are each one stretch, as their English is; "(P & R) → (Q ∨ S)" gives "Q ∨ S". In a chain of conditionals the arrow goes with the part that carries on: "P →" in the first, "→ R" in the second, as "If it rains" and "then the game is cancelled" do.

Tests. logic-r27-english-test.js 101 (1 new: bold, italic -- with "*" or "_" -- and underline on a letter of a formula in either premise, in modus tollens, on a weather "it" and on a name, each reading as without them; it fails on r27.82). colors-r27-inference-test.js 77 (20 new: a formula in `$…$` colored as the math draws it, the copy for screen readers not (both fail on r27.82); red denials in five spellings and none in "well-known"; "~Q" and "¬ Q" one claim, the tint behind the "~" on light boxes, not before a bracket; the arrows of a chain of conditionals; two conditionals one stretch each; "Q ∨ S"; an underlined letter; a bold "it rains"; math without gaps: the spacing between two symbols of one color as padding as wide, and only there, its margins kept and put back with colors off, painted once, each colored symbol's tint padded to the words' height, a line reaching back into typed words, sub- and superscripts left as they are, the line's strip (5 fail without the fix)). In Chrome: modus tollens with "~", a chain, a biconditional and an underlined letter, in both themes; colored math beside the same formula typed, before and after, at 100%, 204% and 300%, light and dark: one even band, no gaps, the line's joins read pixel by pixel. All 79 suites pass, and the public build's smoke test.

### October 5, later past midnight: what goes on to the conclusion, one stretch (r27.82)

The user, on a fourth sketch (a color per claim): "I think the parts that go into the conclusion (including the connectives, like 'the roads freeze or the game is off') should be a single color (the same in colors 2 and colors 3, perhaps the green used in colors 2) in all modes once there's a validity. We want to make it super obvious (but not obnoxiously so) to the user where the conclusion is coming from. Until the validity has been established, they can keep separate colors." Built so, with a colors 3 that also gave every other claim its own color; on a valid step that differed from colors 2 only in a part the step does not use. Then: "Let's just take the underlined portion of the conclusion from Colors 3 and put it into Colors 2. Then remove Colors 3."

* **Once a step is valid, what goes on to the conclusion is one stretch.** The words joining its parts go with them: "the roads freeze or the game is off", "If it rains, then the ground is wet" when both of its parts go on (as in a biconditional built from two ifs), "The sky is blue and grass is green" when both sides go on, and the spaces between pieces of it. In colors 1 it is plain, its joining words no longer dimmed. In colors 2 it is green and underlined, the line 1px, 3px below the words, in the same green under a red word too. Words that deny stay red inside it, and a part the conclusion denies keeps its red dashes. A step not yet valid keeps a color for each part, and nothing is underlined.
* **No colors 3:** the swatch and Shift+C go off, colors 1, colors 2, off, as in r27.81.
* **A claim read as two, whose pieces have no words of their own, is one part.** "Poe is a raven that lives in a city" is read as "Poe is a raven and Poe lives in a city", but only the whole is written; its pieces could not be found, and the box went uncolored. A premise is now taken apart only where every piece has words of its own.
* Help says how the two go.

Tests. colors-r27-inference-test.js 57 (11 new: one stretch for commutation, two ifs that both go on, "the roads freeze or the game is off" and a denied stretch, none for a step not valid; the "raven that lives in a city" box colored; colors 2's green line on dark and light boxes, the red dashes kept, no colors 3 left; colors 1's stretch undimmed; and the cycle back to off after colors 2). In Chrome: both versions on four steps, in both themes. All 79 suites pass, and the public build's smoke test. The reader is unchanged.

### October 5, past midnight: a box's menu in order, no ellipses; colors 1 and 2, Shift+C (r27.81)

The user: "If 'Open Reference Arguments' is the same thing as clicking the badge, we should probably put it below 'Add Cross-Reference'. We can also get rid of all the ellipses on the context menu, as those don't seem to serve any purpose. If none of the left panel ellipses are abbreviating anything, we can remove those, too. And maybe move the B, I, and U right below the Status group of the context menu. Beyond these, organize the context menu in whatever way you think makes the most sense." And: "if the grouped premises are defeated where they're imported from, do the grouped premises import that defeat? ... I lean toward 'should'." And: "let's not have color mode turn on deductive. And I'd like the color mode to be assigned to a key if there's one that's intuitive. ... I'd like to use that other one, and pressing color cycles through them (off, on v1, on v2). Maybe the colored bars inside could switch to indicate the version when it's activated."

* **A box's menu, in order:** Edit Text; Add Premise; Change Type; Status, now with Evaluation Notes; Text: B, I and U right below Status, then Left, Center, Right (the "Align Text" group it replaces), then Link a Premise and Link to Web Address; Add Cross-Reference, then Reference Arguments below it (what the box's ↗ badge opens, as its tip now says); the deductive check (Check This Step or Derive Parent, Deductive Check: All Steps); Select More (touch screens), Take Out of Branch, Cut, Copy, Delete, Paste as Child, Paste as Co-Premise; ↑ Forward and ↓ Backward.
* **No ellipses:** in any menu -- a box's, an open box's (Link a premise, Link selection), a web link's (Edit URL), the references panel's (Argument type, Add linked premise, Include children, Move to group, Add to group, Also use in group, Add reference) -- nor on the left panel's buttons: Save As, Open, Recent, Import Text. None abbreviated anything. Words that say something is under way ("Syncing…") and the hints in empty text boxes keep theirs. Help names them as they now read.
* **Reference Arguments works from the menu.** Chosen from a box's menu, or from a grouped argument's step in the Deductive Check list, it opened its panel, and the same click, reaching the page, closed it at once: only the badge opened it. A panel now lets the click that opened it pass; a later click elsewhere closes it as before. Help says what it is for.
* **A grouped premise brings its defeat with it -- as it already did.** It is judged where it lives: refuted there, the argument it is grouped into is defeated and cannot establish its box; contested there, the argument waits. On a map: the main box argued for only by such an argument is Warranted; with an undefeated objection to one of its premises where that premise lives, it is not established.
* **Colors 1 and 2.** The swatch, and now Shift+C (plain C is Re-Center, and H is kept free), go off, colors 1, colors 2, off. Colors 1 is r27.75's. Colors 2 is the second mockup's: what goes on to the conclusion green (#6fbf8b; on light boxes #17803a on a pale green tint), and nothing dimmed -- not the words around the parts, not a part the step does not use. Meeting colors, red denials and the dashed underline are the same in both, and so are the parts: only the look changes. On, the swatch's third bar says which, white for 1 and green for 2, and its tip says what each is.
* **The colors no longer need Deductive.** The swatch no longer turns it on, and turning Deductive off no longer turns them off: with it off they read every step and tag none.

Tests. New suite menus-r27-order-test.js (19 checks: a box's menu in order, the main box's too; Reference Arguments opening what the badge opens, staying open, closing on a later click, and opening from the Deductive Check list (both failed on r27.80); no ellipsis in seven menus, the items all there; the left panel's buttons; Help). colors-r27-inference-test.js 46 (its first section rewritten: the cycle by the swatch and by Shift+C, the third bar, Deductive left alone either way; colors 2's look on dark and light boxes, a red word inside a green part, nothing dimmed). Seven suites read the new labels: file-r27-open-link, placement-r27-snap-free, premise-links-r27, reference-menu-r27, save-r27-formats, shortcut-r27-save-present, theme-r27-light, touch-r27. In Chrome: both versions in both themes, the swatch's bars, the menu. All 79 suites pass, and the public build's smoke test. The reader is unchanged.

### October 5, third follow-up: display names that Object.prototype also has (r27.80)

The user: "the collaboration code keeps display-name leases in plain objects keyed by the name a user types, so names that are Object.prototype property names misbehave".

* **What went wrong.** Signing in as "__proto__" set the lease table's prototype instead of storing a lease, so none was kept (JSON dropped it) and anyone could take the name. A name the table inherits -- "constructor", "toString", "valueOf" -- read back as Object's own function where no one held it. A merge in which one side held such a name kept the function, which JSON drops: the lease left the shared map, the two windows wrote the map back and forth (four writes in two idle rounds, over Firebase too), and each could take the other's name.
* **Now** a lease is read only as the name's own entry, and written as one (defineProperty never calls the __proto__ setter), whether it is taken, renewed or released. The tables the merge and a window's first pull build have no prototype, nor has the copy the wire serializer makes for the server, which dropped "__proto__" as well. As with the reader's word tables in r27.76, "constructor" is a name like any other.
* **The JSON is unchanged.** A map without such a name is saved and shared byte for byte as before; "__proto__" is kept as an ordinary key, and Firebase and saved files read it back.
* **Checked, not changed:** _presence, _commentDeletions, _orphanComments, the version and deletion registries, and a room's invites and members are keyed by ids the app makes (client, comment and node ids, random tokens, Firebase uids), never by anything typed.

Tests. New suite collab-r27-name-keys-test.js (68 checks: signing in as "constructor", "__proto__", "toString", "hasOwnProperty" and "valueOf"; the lease through the browser's copy, a saved file and an open elsewhere, which then refuses the name; merges with such a name on one side, the other and both; the shared JSON byte for byte; two windows over the sync engine; a window's first pull). collab-r26-firebase-test.js 126 (7 new: a room owned by "__proto__" with an editor named "constructor": both leases reach its document, the clients settle, and a second "__proto__" account is refused the name). Without this change, 33 of the new checks fail, and 5 of the Firebase ones; collab-r27-name-lease-test.js passes as it did. Every suite passes but qualified-undercut-r27-test.js, which reads zombie-verdict-diagnostic.txt, a file not in the repository; the public build's smoke test passes. The reader is unchanged.

### October 5, second follow-up: a refused name switch keeps your name (r27.79)

Found while checking r27.78's release. The user: "Do this task here: 'Keep your name when a name switch is refused'".

* **What happened.** Signing in under a new name released the old one first, and only then asked whether the new one could be taken. Refused -- the name in use, or "used here before, from another browser" declined -- you stayed signed in under the old name with its lease released, so anyone could sign in under it, and edit or delete its notes. A typed name stayed free until you signed in again; a Google one until your next edit (r27.78).
* **The fix.** The old name is released only once the switch is certain, after both refusals. A switch that goes through, and signing out, release at once as before; a Google lease's release keeps its uid.

Tests. collab-r27-name-lease-test.js 42 (14 new, for a typed name and a Google sign-in alike: a switch to a name in use refused, the old lease untouched, and no one else able to take the name; a switch to a name used before declined, the lease untouched; a switch that goes through releasing at once). Six fail on r27.78. Released between the two refusals, the declined pair fails; not released at all, the switches and sign-outs that must still release fail. Every suite passes but qualified-undercut-r27-test.js, which reads zombie-verdict-diagnostic.txt, a file not in the repository.

### October 5 follow-up: the name stays held while either device uses it (r27.78)

Found after r27.77: with one Google account signed in on two devices, the lease went with whichever device signed in last. The user: "Do this task here: 'Renew name lease from either device of one account'".

* **What happened.** A lease names one holder, and only the holder's edits renewed it. Once the phone had signed in, the laptop's edits no longer did: ten minutes after the phone's last use the name was free, with Vera still at work on the laptop, and anyone could sign in under it -- and, since a note's rights go by its author's name, edit or delete her notes. Signing out on the phone freed the name the same way, the laptop still signed in.
* **The fix.** A lease taken through Google is the account's. Each device remembers which account vouched for its name, and one signed in with that account renews the lease as it edits, whichever of the account's devices took it last; it takes the lease back after another of them signed out, since a release now keeps the account's uid. Signing out still frees the name at once; until the other device's next edit it is free, as no device can know which of the others are still signed in.
* **Left alone.** A lease someone else took -- another account, or a typed name, once the account's devices had been quiet past ten minutes -- stays theirs. A typed name's lease is refreshed and released in its old shapes, with no uid.

Tests. collab-r27-name-lease-test.js 28 (13 new: the laptop renewing the lease the phone took, on the device and in the room's copy; eleven minutes on, a different account and the name typed both still turned away; the phone renewing it in turn; a sign-out on the phone, its release naming the account, and the laptop taking the lease back, so the name is not free; a lease taken fairly left alone; a typed name's release). Every device reads one clock, moved forward to age the leases. Seven fail on r27.77. With any one of the three changes taken out (the account remembered at sign-in, the renewal by the account, the uid on a release), at least two fail; a renewal that takes any lease fails the fair one. Every suite passes but qualified-undercut-r27-test.js, which reads zombie-verdict-diagnostic.txt, a file not in the repository.

### October 5, last: one Google account on two devices (r27.77)

The user: "the display-name lease refresh in `diffAndStamp` drops the verified Google uid from the signed-in user's claim, which defeats the 'same verified person on two devices' exemption in `applySignIn`."

* **What happened.** A name is leased while it is in use: signing in takes the lease, each real edit renews it, and for ten minutes anyone else signing in under that name is turned away. A Google sign-in writes the account's uid on the lease, so the same account on another device is let in (r26). The renewal wrote the lease again without the uid, so once the first device had made one edit, the second was told the name "is in use by someone else right now", for up to ten minutes.
* **The fix.** The renewal keeps the uid. A lease taken by typing a name has none and is renewed as before, with no uid key, so its saved form is unchanged. The sync fingerprint reads only a lease's time and holder, so it is unchanged either way.
* **Still turned away** while the lease runs: a different Google account under the same name, and the name typed with no account. A Google account cannot take a typed name's lease either.

Tests. collab-r27-name-lease-test.js 15, a new suite: two devices and the sync engine, the lease reaching the second device as the shared map does. Four fail on r27.76: the renewed lease's uid, on the device and in the room's copy; the second device's sign-in; and the lease it then holds. Every suite passes but qualified-undercut-r27-test.js, which reads zombie-verdict-diagnostic.txt, a file not in the repository.

### October 5, very late: "constructor" is a word like any other (r27.76)

The user: "Because these objects inherit from Object.prototype, an all-lowercase word that names an inherited property -- 'constructor' -- returns a function."

* **What went wrong.** The reader looks words up in tables -- spellings, plurals, pronouns, denials, contractions -- and a table made the usual way also answers to the names every object has. Only one of them is a word in small letters, "constructor", and each such table answered it with Object's constructor function. "The constructor is broken" was read as "the function Object() { [native code] } is broken", and steps with it went unrecognized ("If the constructor is broken, then we stop" and "The constructor is broken" gave no modus ponens); the map asked whether "constructor" was plural ("make the verb agree"); in "The constructor is broken, and it is old", "it" had nothing to refer to; and a box beginning "Constructor" ("Constructor theory is true") stopped the check: with Deductive on, no step on the map was tagged.
* **No prototype.** Every table the reader looks words up in is now made without one, as eleven already were (the irregular pasts and plurals among them), so "constructor" finds nothing there, like any word not listed: the generated word-form tables (build-morphology-data.js writes them so, and its check holds the app to it), and eighteen in the app -- contractions, pronouns, denials, verb number, quantifier words, LaTeX symbol names and the rest. Two are lists inside a function; one, the syntax tree's "both", "either" and "neither", would have read "Poe saw the bridge and constructor kits" as two claims once the rest was fixed. A name with capitals ("toString", "valueOf") never reached a table: the reader looks words up in small letters.
* **What changes.** Only a sentence with "constructor" in it, in any form ("Constructor", "constructors", "constructored"). Read every way the checker reads a sentence, in 140 sentences -- the word as a noun, a plural and a verb, first, before a noun, joined to another, with a pronoun for it -- and in 34 arguments, it now reads as "conductor" does; before, 344 of these readings differed.

Tests. logic-r27-english-test.js 100 (5 new, in a section of their own: "The constructor is broken" read as itself; its modus ponens on the map, nothing asked; a box beginning "Constructor" beside another tree, every step tagged; ten sentences read as with "conductor"; no word table with a prototype, 34 tables found by name in the app; and in the stress corpus three sets of sentences that say one thing, six arguments and two notes). Eight fail on r27.75. With any one table's change taken out, at least one fails, but for one: the "anyone" words of a denial, where "constructor" happened to come out as itself. All 76 suites pass, and the public build's smoke test.

### October 5, night: inference colors; B, I and U on whole boxes (r27.75)

The user: "I was wondering if we could come up with a option to turn on a coloring scheme that changed the color of the text inside the nodes to reflect which parts of an inference they correspond to ... the idea is to help users tell which parts of a node are combining with other parts (especially when they contain the same phrase) to derive the conclusion above." Settled over three mockups: colored words; normal text for what goes on, the rest dimmed; a red dashed underline, thinner than the mockup's, where the conclusion denies a part ("the "NOT" makes it look like its written as a part of the text when it's not"); in the light theme a tint behind, with denying words keeping it; the first "if" and the last "then" of a chain normal; a step not recognized, "each part its own color to make it explicit that nothing's connecting"; the button a swatch beside Deductive. Then: "I also need to add the B, U, and I for Bold, Italic, and Underline to the right-click / long-press context menu", and "B, I, U should affect all of the text in a node when the context menu is opened for the entire node. Also, we should probably add those to formatting in the left panel."

* **The colors button**, a swatch of three bars after Deductive. On, it turns Deductive on; Deductive off turns it off, and every box is as it was. In the side panel Evaluations, Deductive and the swatch are one row without their key letters (still in their tips), so the panel keeps its height (the View group 255 px before and after, in Chrome); in the top toolbar it sits after Deductive.
* **Each premise's words, by their part in its step.** Where premises meet -- a part in two premises that does not reach the conclusion -- a color, one for each part that meets, one claim one color (six colors, each theme its own; in the light theme darker, with a pale tint of the color behind). What goes on to the conclusion, normal text; a part the conclusion denies, underlined in red dashes, 1 px (modus tollens' "the alarm went off", "white" in "No ravens are white", "it snows" in "It is not the case that both it rains and it snows"). The rest -- "if", "then", "are", commas, a part the step does not use -- dimmed. Words that deny ("not", "didn't", "No", "It is not the case that", ¬), red and bold, never dimmed, keeping the color and tint of the part they are in. "All ravens" whole, quantifier and all; in a chain of ifs the first "if" and the last "then" normal. A step the check does not recognize: each part its own color, one part said twice one color, nothing normal.
* **How.** The parts come from the check's own reading of each premise: its clauses (if-parts, then-part, the sides of an "and" or an "or"), and where "all", "some" or "no" is in the step, the kinds, the things and what is said of them. Two parts meet when the check reads them as one claim or as each other's denial. The words are found in the box as the check reads them -- contractions, regional spellings ("cancelled"), a pronoun for its name ("he is black"), "does sing" for "sings", formatting, a premise link as its box's words -- by matching words in order, most of them needed. A formula is left as it is. Reference arguments and steps with premises missing are not colored.
* **Painted once.** The tags are redrawn after every layout; a box keeps a note of what it was painted with and is painted again only when its words or their parts change, and then the boxes are measured once more (bold words are wider). A box open for editing is left as it was under the editor until it closes.
* **B, I and U on whole boxes.** In a box's menu (right-click, or press and hold) they format all of the box -- all of each selected box, every box of a group selected whole: on unless every word has it already, then off; pressed when every word has it; one undo step; links and formulas kept. A box kept as typed (written with Rich text off) is formatted as it shows, its marks written so they still show. Put on, the mark is the outermost one: *If **Poe** sings*, not _If_ ***_Poe_*** ... In an open box its own menu formats the words selected, pressed when they have it. Formatting (under Advanced) starts with B, I and U, a row of their own in the side panel: the words selected in an open box (pressing them takes no focus from it), else the selected boxes. Ctrl+B, Ctrl+I and Ctrl+U with boxes selected and none open do the same; with none selected the keys are left to the browser. With Rich text off, a note says formatting is not kept.
* Help says what the colors mean, and that B, I and U format whole boxes.

Tests. New suite colors-r27-inference-test.js (38 checks: the button, its row and its tie to Deductive, the boxes exactly as they were after; modus ponens and tollens, disjunctive syllogism, universal modus ponens with "All" and "No", a chain of ifs, a part not used, proof by cases' two colors, a syllogism, an objection, a denied part affirmed, steps not recognized; words that deny, in English and in symbols; a pronoun, formatting, "does sing" and a premise link found; both themes' colors, tints, the underline and the dimming; painting once, again after a render and an edit, and not while a box is open; Help). editor-r27-wysiwyg-test.js 49 (13 new: an open box's menu; a box's menu on all of a box, on and off, pressed; links and formulas kept; one undo step each; several boxes and a whole group; a box kept as typed; Rich text off; Formatting's B, I, U with and without a box open; Ctrl+I). premise-links-r27-test.js: an open box's menu lists B, I, U first. In Chrome: the colors in both themes; the side panel's height, the top toolbar's row; the swatch, B, I and U as tall as the buttons beside them. All 76 suites pass, and the public build's smoke test. The reader is unchanged.

### October 5, evening: a box is edited as it shows -- Word's way (r27.74)

The user: "I'd like a way to have rich text and premise links to convert from their syntax once completed stay converted when editing, but once you start to delete them, you merely start deleting elements of the syntax. That is, I'd like their behavior to be more like it is in Word." Chosen with the user: a link or a formula is selected by the first Backspace and deleted by the second; a formula stays rendered and opens on a double-click; Ctrl+B, Ctrl+I and Ctrl+U format; a prototype first. After trying the prototype: "Everything looks good. Build it into the app."

* **A box is edited as it shows.** Its text field is gone: a box opens with its formatting applied, each premise link and each formula one piece, at the height it had. Its words are still kept as text with marks (node.texts); the renderer decides how any text looks, and with its new `annotate` option says what each piece was written as, so the editor can write it back. Without the option its HTML is as before.
* **What is typed converts once it is finished**: when the next character is typed, a line is started, or the box is closed -- so ** is not read as * on the way, nor \alph before its a. Ctrl+Z right after puts the marks back as typed and keeps them so (a ! before them, as the renderer has long allowed).
* **Deleting what is seen.** Backspace takes the letters of formatted words one at a time, the rest keeping its formatting. Next to a link or a formula, the first press selects it and the second deletes it; Delete the same forward; typing over a selected one replaces it.
* **A formula** opens on a double-click (or Enter while it is selected) and shows as a formula again once the cursor leaves it.
* **Ctrl+B, Ctrl+I, Ctrl+U** on the selection, or on the word the cursor is in. Not every mix of bold and italic inside a word can be written in the marks (the renderer reads them with patterns: *b****la* is not read as written), so the editor writes each italic with * or _, or nests it outside bold, until the text reads back as shown -- and a mix no text can show comes out at once as the nearest that can: the editor never shows what the box will not.
* **Paste and copy.** Pasted marks convert. Copied words go to other programs as plain words ("If S2 ..."), and to another box with their marks.
* **Closing** keeps text the renderer shows exactly as the editor did (checked on every close). A box opened and closed unchanged keeps its text exactly and adds no undo step; an edit is one undo step, as before. A click, double-click or double-tap opens a box with the cursor where it landed; Ctrl+click follows a link.
* **Rich text off:** only premise links convert, as only they show in such a box.
* The rest of the app treats the editor as it did the text field: picking a premise to link (offsets into the text), Save As, collaboration (an open box stays open through a collaborator's change, its cursor kept), keyboard shortcuts (none act while a box is open), present mode, a press elsewhere closing it, dragging (a press inside an open box selects words) and the touch double-tap.
* Help's formatting line says how marks convert and how links and formulas are deleted and edited.

Tests. New suite editor-r27-wysiwyg-test.js (36 checks: the renderer with and without `annotate`; opening and closing, the cursor where a click landed; converting, waiting and Ctrl+Z; selecting and deleting a link; Backspace in bold words; Ctrl+B, Ctrl+I, Ctrl+U; new lines; a formula; paste and copy; closing exactly as shown, over 120 boxes given random formatting; Esc; the selection as offsets; a link from the menu at the cursor; Rich text off; shortcuts while a box is open). The 13 suites that drove a box's textarea drive its editor (the edit-mode suite now checks that no height is written at all). In Chrome, with a real keyboard: typing converts, Ctrl+Z keeps the marks, Backspace selects then deletes a link, Enter saves one undo step, a box keeps its height when it opens, and a double-click puts the cursor in the word clicked. All 75 suites pass, and the public build’s smoke test. The reader is unchanged.

### October 5, later still: a note's time (r27.73)

The user: "I'd like to undo the note timestamp contrast change in light mode. Also, slightly increase note timestamp contrast in dark mode, please."

* **Light theme:** a note's time is #777 again, as before r27.70 (3.9:1 on the Evaluations panel). The other words r27.70 darkened stay as they are.
* **Dark theme:** a note's time is a step lighter, #888 for #777: 3.8:1 on the Evaluations panel, where it was 3.0:1, and 4.0:1 in the note popover. It stays a quiet gray beside the note's own white words.

Tests. theme-r27-light-test.js 41 (2 new: the light theme's #777 again, with the header color no longer on it; the dark theme's #888, lighter than #777 and under 4.5:1). All 74 suites pass, and the public build’s smoke test.

### October 5, later: a link read as its label is one name (r27.72)

The user, on r27.71's "-O1" read as "not O1": "We need to fix that. Any suggestions on how? For what it's worth, if it's a linked premise like -O1 and someone wants to negate it, the negation would be outside of the syntax for the linked -O1."

* **One name.** The deductive check reads a premise link as its box's words, and a link to a box that is gone, or back round a loop, as the box's label. That label is now one name however it is spelled: a link to weak objection -O1 is -O1, not "not O1". A negation goes outside the link -- "It is not the case that [-O1]", or "~[-O1]" in symbols. Typed without a link, "-O1" is still "not O1".
* **How.** A WORD JOINER (U+2060), the character that says "these are one word", goes before each hyphen of the label as the check reads it. The English reader already kept "-O1" one word in a sentence; the symbolic reader read a hyphen at the start of a word as "not", and one inside a word ("M1S1-O1") as "not" between two letters. It now reads a joined name as one sentence letter, spelled as the English reader spells it, so "[-O1] -> S4" and "[-O1]" give modus ponens. The joiner is invisible where the check shows the words, and never goes into a box.
* **Derive Parent** writes such a name back as its link. From "If it rains, then [-O1]" and "It rains", the new box says [-O1] (struck through while its box is gone), where it said "-O1", which reads as "not O1": the opposite of what was derived.
* **What changes.** With a deleted weak objection's link, "If S4, then O1" and "[-O1]" were certified by modus tollens; now the step is not recognized. A complex name in a formula ("[M1S1a-O1] -> S4" with "[M1S1a-O1]") was not recognized; now it is modus ponens. Labels without a hyphen read exactly as before.

Tests. premise-links-r27-test.js 40 (10 new: the deleted box's link beside "If S4, then O1"; a negation outside the link, in words and in symbols; "-O1" typed; a simple and a complex name in a formula; which hyphens are joined; a box that is only a link to itself; the list of steps; Derive Parent's box and its step). Five of them fail on r27.71: the four behaviors that changed, and the joining itself. With any one of the six changes taken out (joining, only inside a name, the symbolic reader's three, Derive Parent), at least one fails. Every suite passes but qualified-undercut-r27-test.js, which reads zombie-verdict-diagnostic.txt, a file not in the repository.

### October 5: weak objections and rebuttals lettered -O and -R (r27.71)

The user: "I need to switch the String Mode abbreviation for weak objections and weak rebuttals from Q and P to -O and -R."

* **The letters.** *(Changed in r27.86 to WO and WR: a minus in a linked name was confusing.)* A weak objection is -O and a weak rebuttal -R: an objection and a rebuttal, weakened. The letter names the box wherever a label does -- String Mode and the text file, the map's labels (Simple and Complex), and a premise link -- so M1S1Q1P1 is now M1S1-O1-R1, and a separate weak rebuttal is -R1 ("-R1 @ +400,-200" under Positions). They were Q and P from r27.20. Neither name is shared now: Q1 and Q2 are also the Hilbert basis's quantifier axioms, and P1 is the checker's usual name for a premise ("P from P1 and P2").
* **Reading them back.** The reader takes the hyphen as part of the letter. It used to stop at a hyphen, which would have dropped any line, Positions entry, cross-reference or premise link naming a weak box; and its splitter stepped over one, which would have read M1S1-O1 as M1S1O1, an objection. Text written with Q and P still imports, and is written back with -O and -R.
* **On one line.** A label on a box no longer breaks after its hyphen.
* **Left as it was.** *(Fixed in r27.72: such a label is one name. The English reader did keep "M1S1-O1" one word, but the symbolic reader read it as "M1S1", "not" and "O1".)* The deductive check reads a premise link as its box's words, and only a link back to its own box (or round a loop), or to a box that is gone, as its label. A weak box's simple label is then read as a denial: "-O1" as "not O1", since a leading hyphen is the checker's "not" ("-P"). A complex label is one word: "M1S1-O1".

Tests. stringmode-r26-label-test.js 32 (3 new: -O beside O, byte for byte; Q and P text read and written back with -O and -R); weak-r27-attack-test.js 114 (1 new: a label on one line); stringmode-r27-positions-test.js 44 (7 new: a separate weak tree's name, Positions entry, cross-reference and premise link, written and read, byte for byte). With any one fix taken out, at least one of them fails. Every suite passes but qualified-undercut-r27-test.js, which reads zombie-verdict-diagnostic.txt, a file not in the repository; it fails without this change too.

### October 1, morning: hover tips in the theme's colors; the smaller words darker; the grip on dark boxes (r27.70)

The user: "The hover tips in light mode should be consistent with the light mode theme. And yes, let's make all of the things you mentioned in the 3 bullets points darker" -- the three: "the 'Saved in browser…' line, note timestamps, and 'Basis: the axioms' in the Logic panel"; "the green 'the step follows by…' text in the reading chooser"; "in dark mode, the ⠿ grip, which is very faint".

* **Hover tips.** The tips were the browser's own, drawn in the system's colors (dark beside a light map), and a page cannot style them. The app now draws them, as it already did on a touch screen and for a note dot: in the light theme light (#f5f5f5, dark text, the light popups' border and shadow), in the dark theme dark. A tip shows after half a second's rest, below the pointer (above it near the bottom), and goes on leaving, a press or a key (or when its control is redrawn). While the pointer rests on a control its title is set aside, so the browser's tip does not show as well; it comes back on leaving -- at once on a key, since a shortcut may read it (the export reads each step tag's). A title the app changes meanwhile is the one kept. A touch shows none (pressing and holding does, as before). Checked in a real browser with a real mouse: the tip shows, one at a time, a click hides it and still clicks, and the title comes back.
* **Darker, in the light theme** (#555, the headers' color, about 6.5:1 where they were 3.2 to 4.5:1): "Saved in browser only …", note times, the Logic panel's "Basis: the axioms" and "always on", its notes, counts and arrows; and, of the same kind, Recent Maps' times and note, the note popover's "No notes yet.", the Depth labels and the reading chooser's own-words line. The note popover's ✕ is #666, as the other ✕s. The reading chooser's "the step follows by …" is a deeper shade of the certified green, #007a00: 5.1:1 on its panel, where the tags' #00a800 is 2.9:1 (the tags keep the green chosen for them).
* **The ⠿ grip on the dark theme's boxes** is #999: 4.8:1 on a box and 3.6:1 on a note, where it was #555, 1.8:1 (#888 on a note, 2.9:1). The light theme's grip is as it was, and a held grip still turns blue.

Measured again in Chrome, every panel and menu: in the dark theme no text is under 3:1; in the light theme nothing is under 4.5:1 but the shortcut hints in the buttons and the right-click menu (4.1 to 4.3:1), the step tags' green on the map (3.2:1), a disabled button, and small marks (the red ✕, the + and −, a note's grip, 3.3:1).

Tests. theme-r27-light-test.js 39 (18 new: the tooltip style in both themes; a tip's delay, place and words; leaving, a touch, a press, a key, a title changed meanwhile, an empty title, a control redrawn under the pointer; the darker words; the deeper green; the grip on dark boxes and notes, and the held grip's blue). All 74 suites pass, and the public build’s smoke test. The reader is unchanged.

### October 1, small hours: the light theme's contrast; File keeps its row (r27.69)

The user: "In light mode, when you open the cross-reference badge, the references are hard to read (contrast fix?). Also, the headers for all the buttons on the left panel and the headers on the right panel (e.g., Add Notes, View, Notes, Sort, etc.) are too light in light mode. The number and percent symbol on the zoom in light mode are also a little too light and should be made the same color as the headers. Also, when the left panel is switched to the top and horizontal, is there a way to make it so that there's enough space for the evaluation window to come in without pushing the File buttons to the bottom row of the panel? Maybe by reducing the width of some of the File buttons in horizontal mode by removing the 'JSON' portion of the Open button?"

* **The references were white on white.** A button's text is white unless a rule colors it, and the popover's references, its + and ×, and its right-click menu had none. They now take the popover's text color; the red ✕ stays red.
* **The same fault elsewhere**, found by measuring every text in every panel and menu against what is behind it, in Chrome: the search bar's buttons, Recent Maps' Remove, Collaborate's Copy address and Open (white on light gray, 1.4:1). In the light theme a button's text is now dark (#333) wherever no rule of its own colors it, and its hover light (#ccc, not the dark theme's #505050). Darker too (#666): the Recent Maps and Collaborate ✕, Collaborate's notes, the search count. Nothing in the light theme now reads under 3:1 but a disabled button and the reading chooser's "the step follows by …", in the certified green (2.9:1 on its panel). In the dark theme the only text under 3:1 is the ⠿ grip (#555 on a dark box), unchanged here.
* **Headers.** In the light theme the toolbar's (Add Nodes, Change Type, View, File, and Advanced's), the Evaluations panel's (Notes, Sort), the Logic panel's groups, the right-click menu's and the dialogs' (Collaborate's sections, "Evaluation notes") share one color, #555: about 6.5:1, where #999 was 2.5:1. The zoom percentage takes it too.
* **File keeps its row.** At 1920 px File sat beside Change Type until the Evaluations panel took 260 px; then it needed 898 px where 846 were left, and went to a fourth row. Open now says "Open…" (the "JSON" went: 31 px), and in the top toolbar File drops its shortcuts -- Ctrl+S, Ctrl+Shift+S, / (their tips keep them), as the side toolbar's File always has -- when that keeps it off a row of its own. Measured: at 1920 px with the panel open, File (743 px) stays beside Change Type, three rows as with the panel closed; at 2560 px it stays beside View, two rows where there were three. With the panel closed, 1680 px (without "JSON") and 1600 px (without the shortcuts) now have three rows, not four. Where dropping them does not help, File keeps them, on its own row, as before.

Tests. New suite theme-r27-light-test.js (21 checks: the header color on every header, and its contrast on every light panel; a light button's text and hover; the popover's buttons; the darker ✕s and notes; Open's label; File's packing, in five layouts and the side toolbar). All 74 suites pass, and the public build’s smoke test. The reader is unchanged.

### October 1: plain words throughout; a third sweep (r27.68)

The user: "Search for anything else we need to add/fix/remove. Also, can we clean up the Help section, all hover tips, and any parts of the UI that explain anything to be human-readable? They should be concise, use plain language, and only explain what's essential. If necessary, we can create a guide later that can fill in the finer details."

**Plain words** (the finer details are for that guide; the old wording is in git history):

* **Help** is a short overview: about 700 words, from about 2,800. The same sections: building an argument (with the color key), checking the logic (what each tag means, commas, ✓ Warranted and ✗ Unwarranted), reusing premises, arranging and annotating, touch screens, saving and sharing; then the shortcut table (rows merged, the Change Type keys added) and About, unchanged. Left for the guide: "and then", "would", pronouns, qualifiers, adjectives, the Hilbert basis and the like.
* **Hover tips** say what each control does, with its shortcut: "Add an objection to the selected box (Shift+Enter)". The add and change-type buttons no longer explain how the app picks objection or rebuttal, or which color a box takes: the button is drawn in it.
* **The Logic panel:** its groups and its rules in one plain sentence each, mostly an example -- "“if A, then B” and “not B” give “not A”" -- and "anywhere in a claim" for "as a whole premise, or a part of one".
* **The checker:** its verdicts in plain words ("an objection that stands", "has no support that holds up", "its premises contradict one another", "a counterexample: every premise true and the conclusion false"), and its questions and notes without "first-order", "counterfactual", "generic", "modal logic" or a citation ("may mean all of them, some, most, or what holds in general").
* **Dialogs and the Collaborate panel:** shorter, every privacy fact kept (what the others see when you join; that the app never sees your password, nor the others your email).
* Found while rewriting: the Collaborate panel still said "File → Download", "File → Save" and "New Map" (Save to File and New since r27.65).

Misreadings found by the sweep -- each now tested:

* **"Poe is black and flies" was "Poe is black, and Poe is a fly"**: the "is" was carried to the verb. A known verb in the subject's form after "is … and" is now the subject's own: Poe is black, and Poe flies. So "ravens are black and fly"; "is black and tired" and "are birds and singers" keep their "is".
* **"Every raven is black and flies" was one predicate**, "is black and fly", which the logic took apart as "is black" and "is a fly". Now: every raven is black, and every raven flies; some raven that is black flies; no raven that is black flies; with "or", every raven that is not black flies, some raven is black or some raven flies, no raven is black and no raven flies.
* **"Every raven is black and then flies" asked about "a black fly that is and then"**; it is read as one claim, as "every raven sings and then flies" is.
* **A pronoun's question offered the same words twice** -- "the raven" or "the raven" -- where the box says "the raven" twice. A name, or "the …", said twice is one thing (two of "a raven" may still be two).

Tests. The syntax suite 81 (4 new: a verb after "is … and", for names and plurals; under "every", "some" and "no"; "and then" after "is"; "the raven" said twice). Every suite that quotes a tip, Help, a verdict or a message follows the new words, each check keeping what it checked (25 suites). All 73 suites pass, and the public build’s smoke test. Fuzzers unchanged: English 0 unsound, 0 misread (20,280 instances, 91,376 steps, 27,345 certified); three-premise 0 unsound of 3,000; crash 0 errors in 4,000; Derive Parent 0 bad of 190; adversarial 145 of 145; pronouns 0 wrong of 261; "and then" 0 unsound; shared phrases 398 steps, 164 certified, 0 unsound. Of the tests’ 2,633 sentences, the readings that changed since r27.67 are the sweep’s own, above; 75 more changed only the wording of their question.

### September 30, night: a sweep (r27.67)

The user: "Search for anything else we need to add/fix/remove."

How: every box that asks a question always shown, checked for being read meanwhile as one of that question's own readings -- a reading chosen unasked (none, in the tests' 2,885 sentences and 4,036 made for the sweep, but typo questions, which read the fixed words meanwhile by design); every question's readings read back, as the reading chooser does; and the app tried in a browser, at desktop and phone widths, in both themes.

Misreadings fixed -- each now tested:

* **A pronoun after a that-clause could not be the clause's name.** "Mary said that Bob left, and he cried" read "he" as Mary, "the one it can be in this box"; so "Mary believes that Bob is late, and he is". A name just after "that" was taken for a word of a phrase (as "the Beatles" is); it opens the clause. Now asked: Mary or Bob.
* **Two sentences in one box were one predicate.** "Poe is black. Fido is white." said "black. fido is white" of Poe; "Mary is tired. Her work is done" likewise. Both sentences are now said, as a semicolon joins them. "So" after the full stop still marks an inference, and a title or an initial ("Dr. Jekyll", "J. S. Mill"), "etc." or "et al." ends no sentence.
* **A semicolon was read as a plain "and".** "If Poe is black, then Fido is white; Rex is old" put Rex inside the "then", unasked. A semicolon -- and so a full stop -- now parts clauses as ", and" does. What follows may still be said under the "if" ("If you are late, you miss the bus; you walk"), so that is asked, as with ", and". So "Poe flies; Fido sings or Rex barks" groups as with ", and".
* **The denial question's second reading was nonsense.** "It is not the case that Poe flies, and Fido sings" asks whether the denial takes in "Fido sings"; its reading "(1) it is not the case that Poe flies, and (2) Fido sings" was itself misread, so choosing it gave nothing usable. A numbered list with a denial in it is now read: the that-clause no longer swallows the bracketed claim after it. A that-clause still takes bracketed claims ("Mary knows that (Poe flies) and (Fido sings)").
* **Readings after "but" could not be chosen.** A question about part of a box -- "Poe flies, but dries the dishes, if it rains" -- had its readings greyed out in the chooser, since the part as read says "and" where the box says "but". They are now put in place: "Poe flies, and dries, the dishes, if it rains."

Added: Help's shortcut table lists Implicit, Main, Given and Note (I, U, G, N), and the Edit and Place toggles (Shift+E, Shift+F).

Removed: saveBlobAs, unused since r27.65's Save As, which does all it did (its tests now check saveMapAs); and an unused variable.

Checked, and nothing to change:

* The light theme's side toolbar, and the new Change Type row in it, look right. (My first screenshots, taken while the theme's transition ran, showed dark buttons that are not there.)
* On a phone, Change Type's rows scroll sideways -- Implicit just past the edge -- as they did before.
* The app runs its main actions with no script error at desktop and phone widths.
* Found, not changed: a reading of "generally" inside a condition, and a shared phrase's reading before a condition that the user's comma rule would change, cannot be written in place, so the chooser greys them out (104 of 5,619 readings in the sweep's sentences); such a box can be rewritten by hand.

Tests. The syntax suite 77 (6 new: the pronoun after a that-clause; two sentences; a semicolon or full stop after a conditional; numbered lists with a denial, and the denial question's reading; readings put in place after "but"; Help's shortcuts); export 36 (saveMapAs in saveBlobAs's place); the basis suite's two-sentence normalization. All 73 suites pass, and the public build’s smoke test. Fuzzers unchanged: English 0 unsound, 0 misread (20,280 instances, 91,376 steps, 27,345 certified); three-premise 0 unsound of 3,000; crash 0 errors in 4,000; Derive Parent 0 bad of 190; adversarial 145 of 145; pronouns 0 wrong of 261; "and then" 0 unsound; shared phrases 398 steps, 164 certified, 0 unsound. Twelve of the tests’ 2,619 sentences read differently than in r27.66: the sweep’s eight new ones, and four already in the tests -- "Mary is tired. Her work is done", "Poe is black. Fido is white." with and without its typo, and "(1) It is not the case that Mary left, and then (2) Bob cried", the "and then" denial question’s own reading, garbled the same way (now: Mary did not leave, and then Bob cried). Every question’s wordings in the tests’ 2,902 sentences: 151 do not read back; the one new, "He cried, and Mary said that Bob left", asks its own pronoun question first.

### September 30, last: the PDF's words selectable; one comma under one subject asks; a condition after two clauses; Change Type's last row; misreadings found beside it (r27.66)

The user, of r27.65's PDF: "Is it possible to make the text selectable in the PDF?" And of "Mary washes, and dries the dishes", which r27.65 read as the last verb alone: "That shouldn't count as a complete sentence. It's supposed to be two independent clauses, I think, i.e., 'Mary washes, and she dries the dishes.'" Then, answering the question below, and: "is it possible to place the Implicit button where the Note button is and have Main, Given, and Note be on the last row of Change Type together in that order from left to right?"

* **The PDF's words can be selected, searched and copied.** The page is still the map's picture, so it looks exactly as on screen; over it lies each line of its words as invisible text, as a scanned page is made searchable, at the line's place. Each letter is as wide as the one drawn -- the invisible font's widths are measured from the picture's own fonts, one for boxes and one for notes -- so a selection's highlight falls on the letters it covers: within half a pixel on a test map, where letters all of one width (as first written) had put it up to 11 pixels, a letter and a half, off. Each line is then stretched to its drawn width, for what kerning moves. Each character is its own code and reads back as itself, so "→", "∀", "◇" and any script copy correctly; no font is embedded (the text is never drawn), so the file stays small. Checked in headless Chrome and read back with pdf.js: each line of a map's boxes, where it is drawn ("Zombies are possible — ∀x", "(Zx → ◇Zx).", "If zombies are conceivable,", "then zombies are possible."). Help says so.
* **One comma between the verbs of one subject settles nothing.** "Mary washes, and dries the dishes" is asked, as "Mary washes and dries the dishes" is, with the same readings; so "Every raven washes, and dries the dishes", "Some raven washes, and dries the dishes", "Mary is kind, and loyal to Bob", "Mary sang, and danced in the hall" (meanwhile read as what both readings say) and "Poe flies, and sings if it rains" (its reading with the condition over both said without the stray comma: "If it rains, then Poe flies and sings"). Two clauses, each with its subject, still read the last alone ("Mary washes, and she dries the dishes"; "Mary runs, and Bob owns the bakery"), and a comma after the last verb as well still says each ("Mary washes, and dries, the dishes"; "Poe flies, and sings, if it rains"). Where the question cannot list its readings, its advice for the last alone is now "in two clauses, each with its subject", not "one comma before the 'and'"; Help says that one comma between the verbs of one subject "says neither, and is asked". r27.65's rule had also read "Some raven flies, and sings if it rains" as two ravens -- one that flies, and one that sings if it rains -- and so certified it from "Some raven flies" and "If it rains, then some raven sings"; it is now asked.
* **A condition after two clauses** (asked of the user, who answered: "If I'm not mistaken, the only (correct) reading with just one comma is that only the singing depends on rain. With two commas, the 'he' is redundant and should be removed, but both seem to depend on rain (I can't see another reading)"): "Poe flies, and he sings if it rains" is Poe flies, and if it rains, Poe sings; "Poe flies, and he sings, if it rains" is if it rains, Poe flies and Poe sings. So with "or", "unless" and "only if". Still asked: with no comma ("Poe flies and he sings if it rains"); with one comma under one subject ("Poe flies, and sings if it rains"); with a denial, "probably" or a that-clause in front; with three clauses. The redundant "he" is not flagged.
* **"But" keeps its comma.** It is read as "and", and its comma had been dropped with it, so the user's commas settled nothing after "but": "Poe flies, but Fido sings if it rains", "Mary runs, but Bob owns the bakery" and "Poe flies, but Fido sings or Rex barks" were asked. They now read as with ", and" -- so too ", yet" and ", whereas". The last follows the older rule for "and" beside "or": a comma before one of them marks the one that joins the whole ("Poe flies, and Fido sings or Rex barks": Poe flies, and either Fido sings or Rex barks; "Poe flies and Fido sings, or Rex barks": both Poe flies and Fido sings, or Rex barks; with no comma, or a comma before each, asked). Asked whether a comma is certain enough to settle it -- logicians rank "and" before "or", or rank them equally, and English ranks neither -- the user kept the rule ("I guess option 1"), as it matches their rule for two clauses. In symbols "&" still binds before "∨", as Help says.
* **Change Type:** Implicit takes Note's place, and Main, Given and Note share the last row, in that order -- in the side toolbar [Support | Objection] [Weak Objection | Implicit] [Main | Given | Note], and in the top toolbar the same order in its one row. Main's double ring keeps an even gap on both sides.

Misreadings found beside it -- each now tested:

* **"Poe flies, and if it rains, Poe sings"** was read as "if 'it rains, Poe sings', then 'Poe flies and'" (since r27.49 at least); so "Poe flies and if it rains, Poe sings", "Poe flies, but if it rains, Poe sings" and "Poe flies, or if it rains, Poe sings". A condition after "and", "but" or "or" is now its own clause's: Poe flies, and if it rains, Poe sings. So "Poe flies and, if it rains, sings", its subject said again ("every raven" too); under "some raven" it cannot be, and the sentence is not read. A condition the reader cannot read there ("and if so, Bob runs", "and if possible, sings") leaves the sentence unread, where it had been read as nonsense.
* **A list after such a condition was read one way while it asked.** From "Bob runs, and if Mary runs, then Bob runs, and Fido barks", "so Fido barks" passed by conjunction elimination -- though on one of the two readings the box itself offered, Fido barks only if Mary runs -- and the readings dropped "Bob runs". The box is now read no way until answered, and each reading is the whole box and reads back as itself: "Bob runs, and if Mary runs, then both Bob runs and Fido barks" or "(1) Bob runs, (2) if Mary runs, then Bob runs, and (3) Fido barks".
* **A denial, "probably" or a that-clause in front** of "..., and if ..., ..." was read as the first clause's alone -- with "then" as early as r27.63 ("It is not the case that Poe flies, and if it rains, then Poe sings": only "Poe flies" denied) -- where "It is not the case that Poe flies, and Fido sings" asks. It is asked now too, its readings not listed (the reader cannot yet write both): give each clause a box of its own, or say it another way.
* **Past verbs with a place after them were said of each outside the main clause.** r27.65 asked of "Mary sang and danced in the hall", but in a relative clause the place still went with each verb: "Some raven that sang and danced in the hall is black" gave "Some raven that sang in the hall is black". The phrase now stays whole there, as an object already did ("the raven that washed and dried the dishes"); so a step that needs the verbs apart is not recognized ("Every raven that sang and danced in the hall is black", with Poe a raven that sang in the hall and danced in the hall, so Poe is black).
* **"Mary sings, and dances, in the hall"** -- the user's commas for each -- was one predicate, "sing and dances in the hall"; it is now "Mary sings in the hall" and "Mary dances in the hall", as "Mary sang, and danced, in the hall" was.
* **A past verb is shown as written** in the check's explanations: "Poe sang and danced in the hall", not "Poe did sang and danced in the hall".

Tests. The syntax suite 71 (14 new: one comma asks, as with none; two clauses read the last alone; a condition after two clauses, with one comma and with two; so with "or", "unless" and "only if"; still asked without them; "but" keeps its comma; a condition after "and", "but", "or"; a denial, "probably" or a that-clause in front asks; "and, if ..., sings"; a list after the condition; "so Fido barks" asks; past verbs in a relative clause; the user's commas, present and past; past verbs shown as written -- and the r27.65 checks of one comma, the condition's readings and Help changed to match); save-r27-formats 25 (the PDF's words, invisible, each character read back as itself and as wide as the one drawn; Help's check follows its new words); type colors 52 (Change Type's order and last row). All 73 suites pass, and the public build’s smoke test. Fuzzers unchanged: English 0 unsound, 0 misread (20,280 instances, 91,376 steps, 27,345 certified); three-premise 0 unsound of 3,000; crash 0 errors in 4,000; Derive Parent 0 bad of 190; adversarial 145 of 145; pronouns 0 wrong of 261; "and then" 0 unsound. Shared phrases: 398 steps, 164 certified, 0 unsound (one step that follows is missed, as in r27.65: its conclusion, "every raven admires a bakery", asks whether it is one bakery). Every question’s wordings in the tests’ 2,885 sentences: 150 do not read back, where r27.65 had 152 -- the two gone are the list after a condition, whose readings now read back; none is new. Beside r27.65 (rebuilt without these changes), 33 of the tests' 2,602 sentences read differently: the seven with one comma under one subject, and 26 of the new tests' sentences, each as above -- no others.

### September 30, later: commas settle a shared phrase; places, times, clauses and conditions asked; "-able" words; Save As in every format; Edit and Place; the reference ✕ (r27.65)

The user's answers to r27.64's questions, and new requests the same day.

**What follows two joined verbs** (the user: "I think [ask in both], and the disambiguation can be performed with commas. 'Mary sang, and danced, in the the hall' means she did both in the hall; 'Mary sang, and she danced in the hall' means she only danced in the hall. 'Mary runs, and Bob owns, the bakery' means Mary runs the bakery, and Bob owns it; 'Mary runs, and Bob owns the bakery' doesn't mean that Mary runs the bakery; she just runs."):

* **Commas settle it.** A comma after the last verb as well, for both ("Mary sang, and danced, in the hall"; "Mary washes, and dries, the dishes"; "Mary runs, and Bob owns, the bakery"; "Mary is kind, and loyal, to Bob"); a comma before the "and" alone, for the last ("Mary runs, and Bob owns the bakery"; "Mary washes, and dries the dishes"; "Every raven washes, and dries the dishes"). The user's four examples read as the user said. (One comma before "and" under one subject -- "Mary washes, and dries the dishes" -- was my extension of the rule the user gave for two clauses. r27.66: the user, "That shouldn't count as a complete sentence", and it is asked.)
* **A place, a time or a manner** after two verbs is asked about too ("Mary sang and danced in the hall": in the hall for the singing too?), whatever the verbs -- "arrived and left on Monday" as well; so a time without a preposition ("left Monday"). Meanwhile, in a plain claim, the box reads as what both readings say ("Mary sang", "Mary danced in the hall"): so "so Mary sang" passes, and "so Mary sang in the hall" asks. Inside an "if" or a denial it reads no way until answered, as r27.64's "if" example showed it must: "If Mary sang and danced in the hall, then the party was fun" with "Mary sang, and Mary danced in the hall" asks, where it passed. So too a phrase that can take back what the verb says ("almost", "in her dreams", "if she was asked").
* **Two clauses** ("Mary runs and Bob owns the bakery") are asked about too: "so Bob owns the bakery" passes on every reading; "so Mary runs" asks. (r27.64 read each clause as it stood.)
* **A condition after two verbs** ("Poe flies and sings if it rains"): asked, as two clauses already were -- "if it rains, then Poe flies and sings" or "(1) Poe flies, and (2) Poe sings if it rains"; commas settle it ("Poe flies, and sings, if it rains": both; "Poe flies, and sings if it rains": the last -- r27.66: asked). Not for adjectives after "is" ("Rex is white or old only if some crows are old" is the whole, as before).
* **Asked only when a step needs it.** These questions show on a step only where one reading gives it and the other does not; a step that follows on every reading passes (claimEveryReadingRule), and one that follows on neither is "not recognized", as before. The readings are written in the user's commas ("Mary washes, and dries, the dishes"), or with the subject said again ("Mary washes, and Mary dries the dishes"); inside a longer box the reading is written in its place ("If Mary sang, and danced, in the hall, then the party was fun.").

**"-able" words** (the user: "If by 'a Logic panel extension' means it's an option we're adding, then yes, I prefer the one-way rule, own step route"): a new rule, *meaning of '-able'*, in its own Logic panel group (**Word meaning: "can" and "-able"**, on by default): "We can conceive of zombies" gives "Zombies are conceivable" and "Zombies can be conceived"; "Zombies can be conceived" and "Zombies are conceivable" give each other. Never back from "-able" to who can; not from "cannot"; only for "-able" words that mean "can be ...-ed" (conceivable, imaginable, knowable, provable, and 36 more; not readable, respectable, desirable, questionable, comparable). The two-premise shortcut ("if zombies are conceivable, then zombies are possible" with "we can conceive of zombies") is still no single step, but its explanation now names the box that is missing: "'We can conceive of zombies.' gives 'Zombies are conceivable' by the meaning of '-able': with that as a box of its own, this would follow by modus ponens." The panel notes that this rule, unlike the others, is one of word meaning, not derivable from the basis.

**Save As** (the user: "I'd like to have 'Save As...' allow PNG, SVG, JPG, JPEG, and whatever other forms you think are worth adding ... Then we can get rid of 'Export SVG' and 'Export PNG'"):

* Chrome and Edge's save dialog lists Argument map (.json), PNG, JPEG (.jpg or .jpeg), SVG, PDF and Text outline (.txt); the file's ending decides what is written. Only a .json file links the map (so Ctrl+S never writes the map into a picture); a picture saved afterwards leaves the link alone.
* Firefox and Safari have no save dialog: Save As opens a small menu of the six, and downloads the one chosen (on an iPhone or iPad, the share sheet). Escape closes it. Save to File (Ctrl+S) still saves the map at once, no menu.
* The PDF is one page with the map as a picture (its words are not selectable text; r27.66: they are): 96 pixels to the inch, the JPEG's bytes as its image. Checked in headless Chrome: each format's file has the right signature, and the PDF's cross-reference points at each of its objects.
* Export SVG, Export PNG and Export Text went; their group is now **Import / Options** (Import Text, String Mode, Autosave, Rich text).

**"Save now"** (the user: "What is the 'Save Now' button for? Is it redundant?" -- it saved to the browser's storage, which Autosave does within half a second when on): removed. Save to File, and Save As's map, now also refresh the browser's copy (Recent Maps), with Autosave off too.

**Edit and Place** (the user chose option A of three shown): the Editing and Placement buttons are **Edit: Double / Edit: Single** and **Place: Snap / Place: Free**, side by side at the end of View; in the side toolbar each takes half the row, and their shortcuts (Shift+E, Shift+F) are in their tooltips.

**The reference ✕** (the user: "allow cross-references to be deleted by pressing a red x on the right edge of the reference when you expand the badge. We used to have this"): each row of a badge's References ends in a red ✕ (as r27.21's did), which removes the link, or takes the premise out of its argument; undo brings it back; none while the map is locked for review. (r27.64's sweep had removed the old ✕'s styles as unused.)

Tests. New suite save-r27-formats-test.js (23 checks); the syntax suite 57 (14 new: commas, places, times, clauses, conditions, "-able"); references 59 (8 new, the ✕); placement, touch, shortcut, move-alone, premise-links, basis and deductive suites follow the new names and groups. All 73 suites pass, and the public build's smoke test. Fuzzers unchanged: English 0 unsound, 0 misread (20,280 instances, 91,376 steps, 27,345 certified); three-premise 0 unsound of 3,000; crash 0 errors in 4,000; Derive Parent 0 bad of 190; adversarial 145 of 145; pronouns 0 wrong of 261; "and then" 0 unsound. Targeted shared-object checks: 398 steps, 164 certified, 0 unsound. Every question's wordings in the tests' 2,840 sentences: 146 do not read back, as with r27.63 (test prose, most of them); of the new questions only two, where "it" asks a question of its own ("The vase broke and it helped Mary"). Beside r27.63, 54 of 2,563 sentences read differently, each as above or in r27.64.

### September 30: an object that may be shared is asked about; misreadings found beside it; a second sweep (r27.64)

The user, of r27.63 reading "Mary washes and dries the dishes" with the dishes washed too: "We shouldn't let anything that isn't certain become the only reading. It's still technically ambiguous." And again: "search for anything else we need to add/fix/remove."

* **An object that may be shared is asked about.** Verbs joined, the last with an object ("washes and dries the dishes"): the dishes may be washed too, or "washes" may stand alone. The box asks, with both readings written out -- "Mary washes the dishes and dries the dishes" and "Mary washes, and Mary dries the dishes" -- and is read no way until one is chosen (the reading chooser rewrites the box). So in the past ("washed and dried"), after "is" ("is washing and drying"), with a particle ("washes up and dries"), and under a quantifier: under "every" the subject is said again ("every raven washes, and every raven dries the dishes"); under "some", "no" or "a", where it cannot be, the first verb is said in a relative clause ("some raven that washes dries the dishes"). With "not", or three verbs, the question says what to choose and asks for the object to be written after each verb it goes with.
* **Not asked** where the verb before takes no object ("arrived and ate the cake": arrive, exist, sleep, die and 41 more, listed), or cannot stand without one ("likes and admires Bob": Bob is liked too; 38 listed), or where a place, a time or a manner follows ("sang and danced in the hall"): those change no verb's claim, as an object can ("runs a bakery" is not "runs"). (r27.65: a place, a time or a manner is asked about too.)
* **The same after "is"**, for adjectives and nouns with a phrase: "kind and loyal to Bob" (kind to Bob?), "a friend and admirer of Bob" (a friend of Bob?) -- asked where the word before takes such a phrase ("tired of", "proud of", "kind to", "a friend of": listed by the word that opens the phrase). "Tall and afraid of the dark" is not asked: "tall" takes none.
* **A step that follows on every reading is certified**, nothing chosen: "Mary sings and loves Bob", so "Mary loves Bob" (conjunction elimination either way). "So Mary sings" waits for the answer. Only these questions work so; the others wait for their answers as before.
* **Across two clauses** ("Mary sings and Bob hates the dishes") each clause is read as it stands, unless the first verb cannot stand alone ("Mary likes and Bob hates the dishes": the dishes are liked). A shared object across clauses is marked, by stress or by commas ("Mary likes, and Bob hates, the dishes"), and asking of every such pair asked whether the vase broke Mary ("the vase broke and the vase helped Mary"). A judgment call: it can be asked too. (r27.65: asked, the user chose; commas settle it.)
* This replaces r27.63's rule, which read "washes and dries the dishes" whole -- no reading, and no question -- and "sang and wrote a song" apart.

Misreadings found beside it -- each now tested:

* **"Mary loves music and dance" gave "Mary dances"**: unsound, since the joined verbs of r27.62. After a verb in -s a plain word is no verb, so "music and dance" is one object; so "fears change and hope", "loves Bob and fear". (After a plain verb -- "ravens love music and dance" -- it may be either, and is read whole.)
* **"Some raven sings and loves Mary"** was read as "some raven sings Mary" and "some loves Mary" (since r27.61's "some of each"). A quantifier's nouns are joined only where the "and" is inside its subject.
* **"The raven that washes and dries the dishes flies"** had two subjects, "the raven that washes" and "dries the dishes". After the "and" of a relative clause, an -s or past word with an object after it is that clause's verb.
* **"Every raven that sings dries the dishes"** read "dishes" as the verb, and "every raven that sees Mary dries the dishes" had been garbled since before the syntax tree. No verb comes just after "the", "a", "his".
* **"No series of lights and circuitry can produce consciousness"** was split at its "and" -- and so were the "no", "some" and "every" wordings of "A mere series of flashing lights and control circuitry can't produce consciousness". An "and" inside the subject's "of ..." joins no clauses.
* **A noun inside a term lost its number**: "a lover of cats" was "a lover of cat", "washing the dishes" "washing the dish" -- so "Mary is washing the dishes" gave "Mary is washing the dish". Only a term's head is made singular now; "all lovers of cats are kind" still meets "Poe is a lover of cats".
* **Joined predicates after "is" under a quantifier** with a phrase of their own ("every raven is tall and afraid of the dark") were never read apart; now they are, but not a relation's other object ("taller than Fido and Rex", "fond of cats and dogs").

The rest of the app:

* **Derive Parent** on a box that asks a question now says so, instead of "doesn't derive anything obvious".
* **A deleted box's comments** showed a premise link's markup in the Evaluations list; now its label.
* **Removed**: the styles of ten classes and ids the app no longer uses (an old notes field, the evaluation row's note, three color-key classes, two reference-panel classes, "logic in place", and the cross-reference popover's text and remove button).
* **Looked at and left**: no function the app defines goes unused (four are used only by the tests); every element the script looks up exists; Help's shortcut table lists the main keys and says the rest are on buttons and menus, which they are.

Tests. The syntax suite has 43 checks (16 new), the basis suite's "washed and dried" expectation is the question now; all 72 suites pass. A targeted check of shared objects on the map -- five subjects, seven first verbs of all three kinds, three objects, and the past, "is", adjectives, nouns, "or", "not" and clauses: 398 steps, 164 certified, 0 unsound (one missed: "every raven admires a bakery", which asks its own question of scope). Fuzzers unchanged: English 0 unsound and 0 misread (20,280 instances, 91,376 steps, 27,345 certified); three-premise 0 unsound of 3,000; crash 0 errors in 4,000; Derive Parent 0 bad of 190; adversarial 145 of 145; pronouns 0 wrong of 261; "and then" 0 unsound (1,677 steps). Every question's wordings in the tests' 2,778 sentences: the same 167 do not read back as in r27.63 (test prose, most of them), and all 28 new ones do. Beside r27.63, 35 of the 2,524 sentences in the tests read differently, each as above.

### September 29, very late: a sweep (r27.63)

The user: "search for anything else we need to add/fix/remove". Found and fixed:

* **⠿ stayed ✥** (the user found it): held until it turned, dragged away and dropped back where it began, the handle kept its ✥ -- nothing had moved, so nothing was drawn again. Every drag's end now turns it back.
* **Verbs joined under a quantifier.** "Every raven sings and loves Mary" now gives "every raven loves Mary" (conjunction elimination under ∀), as "Mary sings and loves Bob" gives "Mary loves Bob". Before, only one-word verbs ("flies and sings") and past verbs were read apart there.
* **A shared object** (replaced in r27.64, where it is asked about). Where a verb standing alone joins one with an object, the object may be both's: "Mary washes and dries the dishes" -- the dishes may be washed too. Such pieces now stay together for a name as well as under a quantifier, as they already did in the past tense; so "Mary washes" does not follow, and "Mary washed" did not before. A verb that is whole without an object (seventy of them: sing, dance, cry, leave, …) is read apart: "Mary sang and wrote a song" gives "Mary sang". What follows "is" is no object: "Poe thinks and is wise" is two claims, as before.
* **Premise links, where they were shown as written.**
  * Search looked at a link's markup: "box" matched every box with a link, and a label the map has now was not found. It now searches the words as shown.
  * Replace could break a link (its id, or "#box"). It now replaces only the words around links.
  * The Evaluations list showed a link's markup, and the SVG/PNG export and the references manager showed its label from when it was made. All three show the label as it is now.
* **Touch screens.** A reference row held in the references manager opened its menu and a tooltip over it; now only its menu. On an iPhone or iPad, a share sheet closed without saving no longer marks the map as saved.
* **"Those that were sheeps then".** Two messages made plurals by adding "s"; they now use the app's own plurals ("sheep", "people").
* **Removed:** an unused link helper (linkSelectionInBox) that nothing called.
* **Help:** "Link a Premise…" in a box's own menu is now mentioned beside the editor's.
* **Tests.** The touch, premise-links, move-alone and syntax suites check each fix above (each fails on the r27.62 build). All 72 suites pass. Fuzzers: English 0 unsound and 0 misread (20,280 instances, 91,376 steps); three-premise 0 unsound of 3,000; crash 0 errors in 4,000; Derive Parent 0 bad of 190; the adversarial corpus 145 of 145; the pronoun generator 0 wrong of 261; "and then" 0 unsound (1,677 steps). Beside the r27.62 build, 2,469 sentences (those quoted in the tests) read the same but for three: the message that now says "sheep", "Mary sang and wrote a song" (now two claims) and "Mary washes and dries the dishes" (now one).

### September 29, late night: forms from the tree, premise links, one-click editing, moving a box alone, touch screens (r27.62)

* **"The dog bites hurt", the third reading** (the user: "maybe not 'those who are hurt' but 'hurt' as a concept? Or as a common feeling? Kind of like, 'We're fighting poverty' ... I don't think 'The dog bites hurt' means that the dog bites those who are hurt"). The question now reads '"hurt" may say what the bites do, how the dog is when it bites, or what it bites', and its three wordings are "The dog's bites hurt.", "The hurt dog bites." and "Hurt is what the dog bites." Each reads back as its reading.
* **The syntax tree, stage three: forms built from the phrases** (the user: "you can move to stage three: building the logical forms from the tree").
  * **Verb phrases.** An "and" or "or" under one subject splits the verb phrase only where a verb group follows it. "Mary likes tea and coffee and hates milk" is two claims, liking tea and coffee and hating milk; "Mary likes cats and dogs" stays one. A that-clause, and a clause after a noun, run to the end and are not split.
  * **Joined subjects.** Where one whole noun phrase ends and the next begins:
    * "Poe, Fido and Rex fly" (with or without the second comma) is three claims. Since before r27.58 it had been read as "Poe fidos" and "Rex flies".
    * "The man who sings and dances and his wife left" is two who left, the man who sings and dances and his wife. The first "and" belongs to the relative clause.
    * An "and" inside a subject joins no clauses. A clause before an "and" still ends there: "R and it is not the case that Q", "The Senate closed, and then it reopened". A subject with both "and" and "or" is still asked about.
  * **Quantifiers.** The noun phrase after "every", "all", "some", "no" ends where the phrases end it. Before, it ended at the first plural or past word, which misread most relative clauses and every phrase after the noun. Each reading below is the kind, then what is said of it:

    | Sentence | Before | Now |
    |---|---|---|
    | Every man who loves Mary sings. | every *man who*: *loves Mary sings* | every *man who loves Mary*: *sings* |
    | All dogs in the park bark. | all *dogs*: *in the park bark* | all *dogs in the park*: *bark* |
    | Some students who took the test passed. | some *students*: *who took the test passed* | some *students who took the test*: *passed* |
    | Every cat Mary fed left. | every *cat Mary*: *fed left* | every *cat that Mary fed*: *left* |
    | All the books John wrote sold. | all *books*: *John wrote sold* | all *books that John wrote*: *sold* |
    | Some people who eat meat smoke. | *some people who eat*, as one individual: *meat smoke* | some *people who eat meat*: *smoke* |
    | Everyone Mary knows left. | every *person*: *Mary knows left* | every *person that Mary knows*: *left* |
    | Everything that Mary said is true. | every *thing that does "Mary said"*: *is true* | every *thing Mary said*: *is true* |

    Where the phrases leave two ends open, the quantifier's number decides: "every dog bite | hurts", not "every dog | bite hurts"; "each of the ravens | flies". Where they are not sure of the verb, the old test stands ("all city buses | stop here").

    What made that possible, in the phrases:
    * a relative clause without its "that": "the raven Mary saw", "everyone Mary knows";
    * a participle after its noun: "swans seen so far", "theories proposed by philosophers";
    * inside a relative clause, a clause of its own: "who reads books that Mary wrote", "who thinks that Poe is black";
    * the object of a relative clause's verb, before the main verb: "people who eat meat | smoke", "the woman who fears change | left".
  * **A quantifier's noun phrase names no one.** Since r27.59 (never released), a sentence the quantifier reader could not read, such as "Some women fear change" or "No student who failed passed", went to the predication reader, which read "some women" as one individual's name. Now such a phrase is never a name: the sentence is read as a quantifier's (as those two now are), or not at all.
* **Premise links** (the user: "Allow the user to link other premises as node content. Shorthand can point to premises, e.g., S7, and that link follows where the premise goes ... 'If S7 and S8, then S4' ... like a hyperlink that never turns purple ... Maybe a context menu option from a node that's currently text-editing, kind of like how cross-references work").
  * **Making one.** Right-click while editing a box and choose **Link a premise…**, then click the premise, as when adding a reference. Its label goes in at the caret (or in place of the selected words), and the box opens again to go on writing. Esc gives the box back as it was. Clicking a note links nothing: a note is no premise. Shift+right-click while editing gives the browser's own menu (spelling, paste).
  * **What it shows.** The label the premise has now: the simple label when labels are off, else the label the map shows. Links are blue and underlined, followed or not, and the premise's words show on hover. Clicking one goes to its premise and selects it. Right-clicking one offers **Go to** and **Convert to plain text**.
  * **Following the premise.** A link names its box by its id, not its label: it follows the box when the map is renumbered, moved or rearranged, when co-premises are added, removed or split off, when the box is copied along with the link's box (the copy links the copy), and through the text format and String Mode, where it is written by the box's complex label. A box that is gone shows its last label, struck through; undo brings it back.
  * **How it is written.** In the box's text, a link is `[S7](#box:1b9d6bcd)`, with the first eight or more characters of the box's id, and ".1", ".2" after the id for a later co-premise. While editing, the box shows this markup, with each label brought up to date.
  * **How the deductive check reads it.** As the premise's own words, in brackets: "If S7 and S8, then S4" is read as "If (P) and (Q), then (R)". A link back to its own box, or round a loop, is read as its label. Derive Parent reads links the same way. A reading chosen from a **?** tag is not written into a box with links, since the links would be lost: the chooser says to rewrite it by hand.
* **Editing: One click** (the user: "a button that switches between touching the boxes and going straight to text-editing vs the default where only a double-click text-edits"). A button under **View** switches between **Editing: Double-click** and **Editing: One click**, in which a click or tap on a box selects it and opens its text. **Shift+E** switches it too (E for Editing; plain E stays Evaluate, as Shift+F is Placement beside F for Focus). A Shift- or Ctrl-click, or a click on a drag handle, still only selects. A touch screen starts at One click, a mouse at Double-click (the user chose "One tap on touch screens"); a choice once made is kept in the browser.
* **Alt+Tab keeps the editor open** (the user: "make it so that Alt-tabbing (at least on chrome) doesn't exit you from text-editing on a node"). When another window or tab takes the focus, the browser blurs the box but keeps it the page's focused element, and focuses it again on return. That blur no longer ends the edit, and that return starts no new one: one undo still takes back the whole edit.
* **Moving a box alone** (the user: "what's the command for removing a node from a branch while not taking its children with it? ... There should probably be a way to do that on mobile devices as well").
  * The command was, and is, holding **Alt** (⌥ on a Mac) as the box is dropped: it moves alone, and its children stay where they are, as trees of their own. Help had not said so; it does now.
  * **Hold ⠿, then drag.** Held still on the ⠿ handle for half a second, the handle turns into ✥, and the drag that follows moves the box as an Alt-drop does. A quick drag still takes the branch along. It works by finger, pen or mouse; a finger held on ⠿ opens no menu, and may wander a little while it holds. Touch users get a one-time tip the first time they drag a branch from ⠿.
  * **Take Out of Branch**, in a box's menu (right-click, or press and hold on a touch screen): the box lifts out on its own, where it is drawn, and stays selected to be dragged where it goes; its children stay in place as trees of their own. It is what turning a box into a note does, without the note.
  * **How that was chosen.** A ✥ handle of its own was tried first -- the user picked the move arrows from three mockups, at the bottom left -- but it collided with the evaluation dot, and no placement pleased. The user chose these two ways instead, which need no new icon. The children stay put as their own trees (the user's choice over closing up the branch, which would make them support the parent's claim).
  * **The drag shows only what moves** (the user: "when you Alt-drag, it looks like the whole branch is being dragged with you rather than just the node until you drop it"). With ⠿ held, or Alt held, the drag shows the box alone -- or, with several boxes selected, the selected ones -- and its branch again when Alt is let go.
* **Touch screens** (the user: "As for the features that desktop has that touch screens don't (especially iOS), let's try figuring out how we could implement them. If it's impossible to implement them (like saving back to the same file on iOS), we can either implement a workaround or just note it somewhere").
  * **What a control does.** Pressed and held, a button or icon shows its tooltip, with its keyboard key left out, and the tap that ends the hold does nothing. Not ⠿ (held, it moves the box alone), a references badge (held, its manager), a link (held, its menu) or a box (held, its menu). The tooltips of Present, Focus, the evaluation dot and the Evaluations tab now say what each does, not only whether it is on.
  * **Resizing a box.** Touch screens draw no resize grip of their own, so a box has one for a finger at its bottom right: drag it to widen or narrow the box; double-tap it to reset the width, as a double-click does.
  * **Several boxes.** A box's menu on a touch screen has **Select More…**: each tap then adds a box to the selection or takes it out, as a Ctrl-click does, until **Done** (or Esc). A selection is dragged by any of its boxes' ⠿.
  * **Links.** iOS gives a text field no menu of the page's own, so the editor's right-click menu never opens there. A box's menu now has **Link a Premise…** and **Link to Web Address…**, which put the link where the box's text was last edited (the words last selected become a web link). Pressed and held, a link opens its menu (Go to or Open, Convert to plain text, Edit URL, Copy URL), and Safari's own link preview is turned off for it.
  * **Comments.** A comment's Reply, Edit and Delete appeared only on hover; where nothing hovers they stay shown.
  * **Saving on an iPhone or iPad.** No web page can write back to a file there. **Save to File** now opens the share sheet: **Save to Files** lets one pick the folder and replace the old copy, where a download had landed in Downloads under a new name each time. Other browsers are as before.
  * **What cannot be done, and is said in Help** (a new section, On a touch screen): saving back to a file on iOS (the share sheet instead); Full Screen on an iPhone, which no web page has there (hide the toolbar, or turn the phone sideways); keyboard shortcuts, which need a keyboard (an iPad with one has them).
  * **The Free drop button is gone** (the user: "I guess we don't need this now that we have the placement button"). It was a touch-only stand-in for Shift-drop; the **Placement** button sets how a drop lands.
* **Why Alt, and not Ctrl or Shift, moves a box alone** (the user asked): Shift-drop is already "drop without connecting", with the other placement. Ctrl-click is right-click on a Mac, so a Ctrl-drag cannot start there; Ctrl/⌘-click adds a box to the selection; and Ctrl-drag conventionally copies (in the references manager it reuses a premise). Alt (⌥) is the one key free on both.
* **Found in r27.62 and fixed** (the user: "Do all the other fixes that you noted"):
  * A plural before a phrase, a participle or a clause is made singular, as the last word already was: "all dogs in the park" and "every dog in the park" are one kind, as are "all swans seen so far" and "every swan seen so far", "all ravens observed", "all friends of Mary".
  * A relative clause inside the object of a relative clause is read with that object: "every student who reads books that Mary wrote" is a student who reads books-that-Mary-wrote. It had been one unanalyzed kind.
  * "All water flows downhill": where the phrases leave only one place for the verb, it is there, if only a possible verb ("all music soothes the soul"). Where they leave two, the old test still decides ("all city buses stop here"). Adverbs of place and direction (downhill, upstream, abroad, indoors, …) and some verbs (occupy, soothe, dissolve, …) were added to the lists.
  * **Cut and paste keeps a box's place.** The first paste after a cut takes over what named the cut boxes: premise links in other boxes, references to them, and argument premises. Later pastes are copies.
* **Tests.**
  * The syntax suite checks the new "hurt" wording and stage three: verb phrases, joined subjects, 13 quantified sentences, that a quantifier's noun phrase is never a name, and the three reader fixes above.
  * A new suite, premise-links-r27-test.js (27 checks), covers:
    * how links are shown, and relabeled;
    * following one, and making one from the editor's menu; Esc; notes;
    * links following their boxes: co-premises added, copies, the text format, cut and paste;
    * the check reading a link as its box's words (modus ponens), and loops;
    * one-click editing;
    * Alt+Tab.
  * A new suite, touch-r27-test.js (20 checks), covers press-and-hold tips (and the eaten tap; no box menu), a held link's menu (and the link not followed), comment buttons without hover, resizing by the touch grip and resetting by a double tap, Select More, links from a box's menu at the last caret, saving on an iPhone through the share sheet, the Free drop button gone, and Help.
  * A new suite, move-alone-r27-test.js (23 checks), covers holding ⠿ (by mouse and by touch: it turns, the drag shows and moves the box alone, one undo; a quick drag takes the branch; a hold let go changes nothing and opens no menu), Alt (held, let go, pressed mid-drag), Take Out of Branch, the Editing button under View with Shift+E, and One click as a touch screen's default.
  * All 72 suites pass. Fuzzers (run after the last change to the reader): English 0 unsound and 0 misread (20,280 instances, 91,376 steps); three-premise 0 unsound of 3,000; crash 0 errors in 4,000; Derive Parent 0 bad; the adversarial corpus 145 of 145; the pronoun generator 0 wrong of 261; "and then" 0 unsound (1,677 steps). Of the readings offered for sentences quoted in the tests, 166 of 593 do not read back (165 of 588 at r27.61). The new ones are new test sentences: compound nouns ("dog bite", "city bus") carrying the "read whole" note, and test names.

### September 29, night: four readings the user raised (r27.61)

* **"The dog bites hurt" is asked** (the user: "ambiguous between 'Things that hurt are the dog bites' ... and 'The dog hurts as it bites' ... a third reading, where 'hurt' is taken as a noun ... flag it and give the reader options to disambiguate"). It is always asked, with the three readings as one question. The user suggested asking first whether "hurt" is an adjective or a noun; one question with three answers asks the same thing in one step. "The dog bites hurt Mary" and "The government plans fail" are not asked. (r27.62 changed the third wording.)
* **The zombie map's premise is read, and my r27.60 note on it was wrong.** The user: "I think it's syntactically unambiguous." It is. Its "or" joins the two adjectives before one noun ("widely accepted, or independently motivated, reasons"), and the "and" of the that-clause after that noun is inside the clause. There is no question of scope for "cannot" to take. It is now read as one denied claim. With it, the step of the form "if we do not have ... reasons that ..., then we cannot conclude ..." certifies by modus ponens. What it took:
  * adjectives joined before their noun, and an adverb before an adjective, are one noun phrase;
  * an "and" or "or" inside a verb's object that runs to the end joins nothing: after a relative "that", "which" or "who" following a noun, or between adjectives before a noun;
  * after "do", "does" or "did", the next word is the verb, even "have": "do not have reasons";
  * an indefinite inside a that-clause in a condition is not asked about as a generic.
* **"The raven that Mary saw and the crow flew"** (the user could not parse it, taking its first part for a dependent clause). It is one sentence. Its subject is the noun phrase "the raven that Mary saw and the crow": "the raven" with the relative clause "that Mary saw", joined by "and" to "the crow". Both flew, and that is how it is read now. It had been flagged and left unread.
* **"Some ravens and crows are black"** (the user: "'Some ravens and crows' as the subject noun phrase, and 'are black' is the predicate, such that it follows that some ravens are black and some crows are black"). It now says both. "Some ravens or crows are black" says one or the other.
* **Tests.** The syntax suite checks all four. All suites pass; fuzzers as above; 165 of 588 readings do not read back.

### September 29, night: "the dog bites hurt", and the syntax tree, stage two -- coordination (r27.60)

* **"The dog bites hurt"** (the user: "Can you fix this?"). It now reads as the bites hurting.
  * Syntax alone cannot tell: "The dog bites hurt" and "The dog loves play" have one shape.
  * The words tell them apart. "Hurt", "ache", "fail", "heal" and "happen" stand without an object and are seldom a bare object noun. "Play", "change" and "work" are nouns as often as verbs.
  * So an -s word that may be a plural noun ends a longer subject when what follows it is a helping verb, a past, or one of those object-less verbs, and what comes after that is a verb's.
  * Read the new way: "The dog bites hurt", "The dog bites hurt Mary", "The dog bites often hurt", "The government plans fail".
  * Unchanged: "The dog loves play", "The woman fears change", "The dog bites the man", "W leaves support unchanged".
* **Coordination on the phrases** (stage two; the user: "go ahead to stage two: coordination"). The phrases decide whether an "and" or "or" joins two clauses or two phrases inside one:
  * A clause begins where a noun phrase and a sure verb group begin, looking at all that follows the "and", not only up to the next "and" as before.
  * A verb group, or a noun phrase with no verb of its own, continues the clause before.
  * Where the phrases cannot tell, the old tests decide.

  What that fixes:
  * "Mary left and Bob and Ann cried": Mary left; Bob and Ann cried. It had been "Mary left and Bob" and "Ann cried".
  * "Ravens fly and crows sing": two generics, each asked about. It had been ravens that "fly and crows sing".
  * "The man who sings and dances left": one subject; the "and" of a relative clause stays in it. It had been two subjects, "the man who sings" and "dances".
  * "Mary left and it surprised Bob": two clauses. It had been one predicate.
  * "Mary neither sang nor danced": neither. It had not been read.

  What stays together: "Mary sings and dances" (two verbs of one subject, read as before), "Mary fed the dog and the cat", "Mary likes tea and coffee".
* **Joined subjects.**
  * A verb alone is said of each, as r27.58 decided. That now includes a known verb in its plain form: "Mary and Bob sing", "Black ravens and white crows fly".
  * Joined plurals with no determiner name no individual, and the generic is asked about, as it is for "Ravens fly". "Ravens and crows fly" offers "All ravens and crows fly", "Some ravens fly and some crows fly", "Most ravens fly and most crows fly" and "Generally, ravens and crows fly", each read back as its reading. In r27.58 it had been read as ravens that "and crows fly".
* **Phrase fixes found on the way:**
  * A name is a word of a noun phrase only before its noun: "the Senate", but not "the vase Mary".
  * A past that is also an adjective is a verb before an object: "surprised Mary".
  * A sentence letter begins a clause: "P and Q".
* **Where a comma stands before the "and" or "or"**, the phrases decide only where they say a clause begins ("Mary left, and Bob and Ann cried"). Where they say the phrase goes on, the break the comma makes is kept, as before.
* **Found, not fixed** (all three fixed in r27.61):
  * **An "and" inside a that-clause after a verb can still split the sentence.** In the zombie map, one premise has the form "… cannot …, or …, that … and … cannot …", and it is misread now as before: the word after "or" is taken as a subject, and the that-clause is split at its "and". *Correction (r27.61): I also wrote here that a correct reading would ask whether "cannot" takes in both sides of the "or". That was wrong, as the user said: the "or" joins two adjectives before one noun, and the sentence has one reading.*
  * "The raven that Mary saw and the crow flew" is flagged and not read: a joined subject with a relative clause of more than four words.
  * "Some ravens and crows are black" is read as some one kind, "ravens and crow"; this is for the quantifier reader.
* **Tests.** The syntax suite now also checks "the dog bites hurt" against "the dog loves play", clauses joined and kept together, the relative clause's "and", "neither ... nor", and joined subjects with their generics. All 69 suites pass. Fuzzers: English 0 unsound and 0 misread (20,280 instances, 91,376 steps); three-premise 0 unsound of 3,000; crash 0 errors in 4,000; Derive Parent 0 bad of 190; the adversarial corpus 145 of 145; the pronoun generator 0 wrong of 261; "and then" 0 unsound of 282 certified (1,677 steps). Of the readings offered for sentences quoted in the tests, 165 do not read back (157 at r27.59). The only new sentence is "Ravens fly and crows sing", new to the tests: its two generic questions each offer wordings for one clause, which the corpus tool cannot write back into the whole box (the app writes them in place).

### September 29, later: the syntax tree, stage one -- parts of speech and phrases (r27.59)

* **What it is** (the user: "Maybe we need an internal syntax tree so the checker can disambiguate a little more easily, especially by telling different syntactical elements apart"; "Let's proceed to stage one of the syntax tree").
  * **Words.** Each word gets the parts of speech it can have, from the app's own lists and its ending. A closed word (a determiner, a preposition, "and", a helping verb) is only what it is. An open word may be a noun, a verb or an adjective.
  * **Noun phrases:**
    * a name, or a pronoun;
    * a determiner or quantifier with adjectives and nouns ("the black raven", "the Senate", "the rich");
    * a possessive ("Mary's dog");
    * with "of the house" or another phrase after it;
    * two joined ("Alice and Bob", "both the raven and the crow");
    * with a relative clause ("the dog that barked"; "the match, which was scheduled for noon,").
  * **Verb groups:** helping verbs, adverbs, and a verb.
  * **Noun or verb.** Where a word could be either, the phrase decides:
    * agreement: "the dog bites", "ravens fly";
    * a sure verb over a possible one: a helping verb, a past, a verb the lists know;
    * an -s word before "were" is a noun: "the price increases were large".
* **Measured before it was used.** It was run beside the old reader over the sentences in the logic and language tests, and on 1,150 subject boundaries they agreed. In each of the 16 real differences, the old reader had it wrong. For example:
  * "Mary told Alice she was late" had been about "Mary told Alice she";
  * "We all think that Mary is tired" about "we all think that Mary";
  * "The fact that the vase is broken surprised Mary" about "the fact that the vase".

  The rest were test names, not sentences.
* **Where it is used now:**
  * **The subject of a predication.** Where the phrases find one, it is theirs; else the old reading stands.
  * **Whether words make a clause.** A noun phrase with a sure verb group after it is a clause, where the old tests found none: "The black raven left and then the dog cried" and "The first raven left and the dog cried" are two claims each (r27.58's found, not fixed). A verb that is only possible does not count: "a mere series of flashing lights" is no clause.
  * **The pronoun analysis: where a noun phrase after a determiner ends.**
    * "The price increases were large, and they surprised Mary": "they" is the price increases (before, it had no referent).
    * "The Beatles broke up, and then they reunited": the Beatles, with no second candidate "Beatles".
    * "The Senate closed, and then it reopened": asked, the Senate or what the clause says. Before, it was read as "the fact that the Senate closed".
* **Not yet (stages two and three):**
  * Which "and" joins what, and the forms themselves, are still the old reader's.
  * An unknown word may be a noun or a verb; where both fit, the first sure verb wins.
* **Found, not fixed:** "The dog bites hurt" is read as what the dog does ("bites hurt"). The other reading, the bites hurt, would need a helping verb or a past to show it.
* **Tests.** A new suite, syntax-r27-test.js, checks:
  * parts of speech;
  * 23 subjects: names, pronouns, determiners and adjectives, possessives, "of", joined, relative clauses, and "increases were";
  * the reader's uses;
  * the pronoun cases.

  All 69 suites pass. Fuzzers: English 0 unsound and 0 misread (20,280 instances, 91,376 steps); three-premise 0 unsound of 3,000; crash 0 errors in 4,000; Derive Parent 0 bad of 190; the adversarial corpus 145 of 145; the pronoun generator 0 wrong of 261; "and then" 0 unsound of 282 certified (1,677 steps). Of the readings offered for sentences quoted in the tests, 157 do not read back (143 at r27.58): the new ones are test names in which the phrases now find a subject, such as "Notes stand alone: …", whose generic question the corpus tool cannot write back into a longer box (the app writes it in place).

### September 29: "and then" in words, verbs in order, three claims, and "each" without asking (r27.58)

* **The logical form of "A and then B"** (the user: "It's not A -> B but A & B? Or something else? If we use temporal logic ..., it's A & <F>B?").
  * Not A → B: a conditional asserts neither part.
  * The checker reads it as A ∧ B ∧ O, where O ("A's time is before B's") is a letter of its own that it does not analyze.
  * In tense logic, A ∧ ⟨F⟩B is the form of the claim made at the time of A: A now, B later. From it B follows only as "B will be".
  * Arguments mostly narrate in the past, where the whole is shifted back: "Mary left and then Bob cried" is P(B ∧ PA) in Prior's notation (Bob cried, and before that Mary had left). With events it is ∃e∃e′(leave(e, m) ∧ cry(e′, b) ∧ e before e′, both before now).
  * Each of these gives A and B, each in its own tense, and "A and B"; "A and B" gives none of them. The checker agrees on all of that, because each part keeps its tense in its words ("Bob cried" and "Bob will cry" are different claims).
  * What it does not do is reason about the order itself: "A and then B" and "B and then C" do not give "A and then C".
  * The present tense is read as it is in "Poe flies", not as "now". So "Mary leaves and then Bob cries" is taken as a narrative and gives "Bob cries"; said now, it would give only "Bob will cry". Left as is; the user may choose to have it asked.
* **English wordings, not brackets** (the user: "Weren't we avoiding brackets and using 'either... or' and 'both... and' to indicate parentheses?"; chose "Ask, with English wordings"). "And then" beside "or", "if", "unless" or a denial is asked about, as "and" is there, with both readings in words to write in:
  * "or": "Either A and then B, or C" and "A, and then either B or C"; the other way round, "Either A or B, and then C" and "Either A, or B and then C".
  * "if" or "unless" after: "C if first A and then B" and "(1) C if A, and then (2) B"; with the "and then" before, "If C, then A and then B" and "(1) A, and then (2) B if C".
  * A denial: "It is not the case that first A and then B" and "(1) It is not the case that A, and then (2) B".

  "First … and then" groups a sequence as "both … and" groups a list, where a clause begins ("that first …", "if first …"), not in "the first raven". A numbered list may end in "and then". Every wording reads back as its reading. Brackets still work.
* **Verbs under one subject keep their order** (the user, of "Mary left and then cried and laughed": "Mary's crying and laughing come after she left"). Nothing stands between "then" and the verbs after it, so it takes them all in:
  * "Mary left and then cried and laughed": she left, and then cried and laughed;
  * "Mary left and cried and then laughed": she left and cried, and then laughed;
  * a comma before a later "and" sets that verb apart: in "Mary left and then cried, and laughed", when she laughed is not said.

  Lists of clauses are still asked about (the user: "Keep asking"). There "then" stands inside its own clause ("and then Bob cried and Ann laughed").
* **"Alice and Bob left and then Carol cried"** (the user: "Should it be three claims?"). Yes: Alice left and Bob left, and then Carol cried. A clause with a subject of its own now ends the verb phrase of a joined subject, except inside a that-clause, which runs to the end. The same sentence with plain "and" had the same bug.
* **Said of each, without asking** (the user, of "Mary and her sister left": "This only has one reading, no?"; chose "Verbs alone, plural nouns"). The check now reads these as said of each of the two, with a note:
  * verbs with nothing after them: "left", "did not leave", "can swim", "left early", "left and cried";
  * "are" with a plural noun and no article or number before it: "are ravens", "are black ravens".

  Still asked:
  * adjectives: "are tall", "will be late";
  * verbs with objects: "ate the pizza", "met Carol";
  * numbers: "are two philosophers".

  Kin and company ("are brothers", "are classmates", "are strangers") join "are friends" as what two are to each other, said of the two together.
* **Verb lists with commas.**
  * "Mary left, cried, and laughed" had been read as "left cried" and "laughed", and "Mary left and cried, and laughed" as having "and" for a subject. Both are three verbs now.
  * "Mary washed and dried the dishes" is kept whole, as r27.55 decided.
* **The syntax tree** (the user: "Maybe we need an internal syntax tree so the checker can disambiguate a little more easily"; chose "After these fixes"). This is next, in stages, each checked against every suite and fuzzer:
  1. a tagger and chunker, used first for subject and verb-phrase boundaries and by the pronoun analysis;
  2. coordination built on it;
  3. the forms last.
* **Found, not fixed (for the tree):**
  * An article, a word the reader does not know as an adjective ("first", "black"), a noun and a verb are not read as a clause. So "The black raven left and then the dog cried", "The first raven left and the dog cried" and "Mary saw the first raven and Bob cried" are each one claim, with or without "then".
  * "The second cried" (a noun phrase with no noun) is not read.
* **Tests.** The basis test checks:
  * every English wording offered, and that each reads back as its reading;
  * "first … and then" and where it groups; numbered "and then";
  * verb lists in order and with commas;
  * the three claims of "Alice and Bob left and then Carol cried";
  * "each" without asking, with the questions that remain.

  The stress test and the adversarial corpus now expect "Poe and Fido are ravens" to give "Poe is a raven" (said of each), and "Poe and Fido are tall" to be asked. Fuzzers: English 0 unsound and 0 misread (20,280 instances, 91,376 steps); three-premise 0 unsound of 3,000; crash 0 errors in 4,000; Derive Parent 0 bad of 190; the adversarial corpus 145 of 145; the pronoun generator 0 wrong of 261; "and then" 0 unsound of 282 certified (1,677 steps, two seeds). Of the readings offered for sentences quoted in the tests, 143 do not read back (144 at r27.57); the one new sentence is new to the tests, "Alice and Bob said that Carol left and Dan cried", whose "both" wording does not read back, as with plain "and".

### September 28, late night: together without asking, "James", and "and then" (r27.57)

* **What only two can do together** (the user: "Read some predicates as 'together' without asking"). The check no longer asks "each, or together?" when only the together reading makes sense. It reads the predicate as said of the two together, and the box says so. There are two kinds:
  * **What takes two**, with nothing after it:
    * verbs: "met", "married", "collided", "agreed", "quarreled", "collaborated";
    * states: "are friends", "are alike", "are similar", "are equal", "are a couple".
  * **Using up a whole thing**: "ate the whole pizza", "drank all the wine", "spent the entire budget". A whole pizza is eaten once.

  So "Alice and Bob ate the whole pizza" no longer gives "Bob ate the whole pizza", and nothing is asked. "Alice and Bob ate the pizza", "Alice and Bob met Carol" and "Alice and Bob are tall" are still asked about.
* **"James left."** A name in -s that opens the box is read as a name, not as a generic, when:
  * the verb after it shows no number (a past, "will", "can");
  * and it is no plural of a noun the reader knows.

  "Socrates will die" and "Descartes doubted" ask nothing. "Ravens left" is still asked about as a generic.
* **"A and then B"** (the user: "Should it? I don't get the concern"). It should: B follows from "A and then B". The concern is only the other direction. "A and then B" says more than "A and B": it says the order too. So:
  * it gives A, B, and "A and B" (conjunction elimination);
  * none of these gives it, and neither do A and B as two premises;
  * "B and then A" is another claim;
  * its denial is no De Morgan: "it is not the case that (A and then B)" does not give "not A or not B".

  "A and then B" is now a claim of its own kind, and conjunction elimination is the only rule that takes it. Modus ponens and tollens take it whole, as a condition or a consequent. In a truth table it is A, B, and a letter of its own for the order.

  Before, "Mary left and then Bob cried" was read as one predicate ("left and then Bob cried", said of Mary), so nothing followed from it. "If A and then B, then C" was split at the first "then", as though the conditional's "then" came after "A and".
* **"And then" in lists.**
  * "A and then B and then C" is one chain.
  * Beside another "and", the commas say which joins the whole, as they do for "and" beside "or":
    * "A and then B, and C": the two, and C;
    * "A, and then B and C": A, and then the two;
    * with no commas, or commas on both, the box is marked ? ambiguous. Both groupings are offered, and either can be written in.
  * Beside "or", "if" or "it is not the case that", where the same words with "and" would be asked about, the box asks for brackets: "(A and then B) or C".
  * Brackets were not enough before: "(A and then B) or C" was asked about as if "and" and "or" were at the same level.
  * Inside what is read as one claim, "and then" stays in that claim's words, as "and" does. "Mary believes that Ann left and then Bob cried" is one belief.
* **"Mary and her sister left"** had been split after "Mary and her". A possessive now opens a noun phrase as "the" does: "Mary and her sister", "Mary and Bob's sister". Its question no longer shows a hidden name mark, and the together reading keeps the names' capitals.
* **Found, not fixed:**
  * "Mary left and then cried and laughed" reads "left and then cried" as one verb phrase. Nothing follows from that phrase alone, so no wrong step is certified.
  * "Alice and Bob left and then Carol cried" is read as one claim and asked about as each or together, as "Alice and Bob left and Carol cried" is.
  * The readings written in for "Mary and her sister left" say "Mary's sister" where the box said "her sister". The reading is the same; the words are not.
* **Tests.** The basis test checks the together-only predicates, "James", "A and then B" (what it gives and what does not give it), its lists, groupings and brackets, and the possessive subjects. The r27.56 each/together test now uses "Alice and Bob ate the pizza". Fuzzers: English 0 unsound and 0 misread (20,280 instances, 91,376 steps); three-premise 0 unsound of 3,000; crash 0 errors in 4,000; Derive Parent 0 bad of 190; the adversarial corpus 144 of 144; the pronoun generator 0 wrong of 261. A new "and then" fuzzer checks each certified step against a truth table in which "A and then B" is A, B and a letter of its own for the order: 0 unsound of 282 certified (1,677 steps, two seeds). Of the readings offered for sentences quoted in the tests, 144 do not read back when written in, against 173 at the last commit; the two new ones are test names, not arguments.

### September 28, night: each or together, and a sweep (r27.56)

* **"Alice and Bob ate the whole pizza."** The user: in the ordinary sense it does not follow that Bob ate the whole pizza, and the inference should not go through. It did not go through before either: the check asks whether what is said of "Alice and Bob" is said of each or of the two together, and certifies nothing until that is answered. But neither answer could be written into the box:
  * "Alice and Bob, each, ate the whole pizza" was read as two claims, "Alice" and "Bob, each, ate the whole pizza";
  * "Alice and Bob, together, ate …" read as a different claim from the together reading it was meant to give.

  Now "X and Y each …" is read as "both X and Y …" (said of each), and "together" (after the subject, before "are", or at the end) is one wording of the one claim about the two. The chooser offers "Both Alice and Bob ate the whole pizza" and "Alice and Bob together ate the whole pizza", and either can be written in.
* **The linguistics, for the record.** A subject of two joined names can take its predicate of each (distributively: "Alice and Bob slept") or of the two as one (collectively: "Alice and Bob met"). "Together" makes the collective reading explicit, but the reading is there without it. What rules out "each" for the pizza is the predicate: a single whole pizza can be eaten only once. The check does not yet know such predicates; the user is asked (below).
* **What a sweep of the test sentences found, and fixed:**
  * "Jones is late and Jones cried": a name ending in -s that opens a joined clause was read as a verb continuing the phrase before ("Jones is [late and Jones cried]"). This affects philosophers' names too: Descartes, Hobbes, Socrates.
  * The weather's "it" in "it is cloudy" and "it had been cold" was flagged by the reader: where the analysis finds no pronoun wanting a referent, nothing is flagged.
  * In "Mary left and then she hurt her", "her" had been read as Mary. "She" is Mary, so "her" has no referent.
  * In "Mary said he loves her", the reason given is now that "he" and "her" are two people and the box names only Mary, not that "her" is Mary.
  * "The storm hit Mary" is no thing: a noun phrase ends before a name or an unchanged past ("hit").
  * "It is not the case that …": "the case" is no referent.
  * A binder must be of the pronoun's kind: "a poem" does not bind "her" in "Poe wrote a poem about her".
  * A plural that opens a clause may be what "they" is ("Ravens are black and they fly"); "English" is no name.
  * A box the reader has already read ("Ravens are black and they fly") keeps that reading, and only says how its pronouns were read.
* **Found, not fixed:**
  * "James left": a name ending in -s that opens the box loses its capital when read, and is asked about as a generic ("all, some, or most?"). "James is late" is not asked, since "is" shows it is one.
  * "A and then B": the second part keeps its "then", so "B" alone does not follow.
  * "Mary and her sister left" is split in the wrong place.
* **Tests.** The basis test checks the each/together readings, written in and read back, and "each" as "both"; and each fix above. Fuzzers: English 0 unsound and 0 misread (20,280 instances, 91,376 steps); three-premise 0 unsound of 3,000; crash 0 errors in 4,000; Derive Parent 0 bad of 190; the adversarial corpus 144 of 144; the pronoun generator 0 wrong of 261.

### September 28, evening: what is believed, "again", and past verbs joined (r27.55)

* **A pronoun in what somebody believes or says reads as any other.** The user: "In 'Mary believes that she is late', if that's all the content we have, then 'she' refers to 'Mary'." Since r27.38 such a pronoun had been kept as written wherever the believer might be its referent, to keep Castañeda's she* apart. That was the check's own rule, not the user's; r27.54 had wrongly called it their decision. Now:
  * "Mary believes that she is late" is read as "Mary believes that Mary is late", and the box says so;
  * "Mary told Ann that she is late" asks which;
  * "The teacher said that she praised her" has no referent for "her", since "she" is the teacher;
  * what "I", "we", "you" or "they" believe gives no "she", as before ("We conclude that she is surprised").

  A pronoun that a quantifier or "a …" earlier in its own clause binds is settled there: "Every teacher loves her job", "A teacher loves her job".
* **"Again" keeps the roles** (the user asked for the check). "Again" says the same thing happened before, with the same participants in the same places. So where a clause with "again" has the verb of an earlier clause, its subject pronoun is that clause's subject, and its object pronoun that clause's object. "Mary praised Ann, and then she praised her again" is read as "… then Mary praised Ann again". Without "again" ("… then she praised her"), it is still asked, since Ann may have praised Mary back. With another verb ("… she thanked her again"), the earlier thanking is not in the box, so it is asked too.
* **Past verbs joined are each said of the subject** (the user asked for the fix). "Some teacher left and cried" now gives "Some teacher cried" by conjunction elimination under ∃, as "sings and dances" did. "Mary left and cried" gives "Mary cried", and "left the room and cried" works too. Not split:
  * "Mary bought bread and milk", since "milk" is no past-tense verb there;
  * "Mary washed and dried the dishes", since the dishes were washed too, and "Mary washed" alone would lose that.

  "Some teacher left" and "Some teacher cried" still do not give "Some teacher left and cried": it need not be the same teacher.
* **Found on the way:** the name reader took the "that" of "said that the dog …" for a determiner, so "the dog" kept "her" from being Mary. "The sheep" can be many, so "If the sheep are hungry, then they are noisy" reads "they" as the sheep.
* **Tests.** The basis test checks "again" with and without it; the pronoun in a belief read in, asked about, or missing; binding in its own clause; past verbs joined and what stays whole. The she* tests now assert the user's rule. Fuzzers: English 0 unsound and 0 misread (20,280 instances, 91,376 steps); three-premise 0 unsound of 3,000; crash 0 errors in 4,000; Derive Parent 0 bad of 190; the adversarial corpus 144 of 144; the pronoun generator 0 wrong of 261.

### September 28, later: one referent is the referent, and what a clause can be the subject of (r27.54)

* **A pronoun that can be one thing only is that thing, with no question.** The user, of "? pronoun" (r27.53): "Mustn't 'she' in the teacher sentence refer to the teacher, as that's the only available referent? Granted, someone might have meant 'she' was someone else, but they'd need to fix that themselves. The sentences are supposed to be analyzed as standalone sentences." They were right; "? pronoun" is gone. The box is read with the referent in, and a note says how ("read with “she” as “the teacher”"). Two cases need care:
  * **After "a teacher" or "someone"**, writing "the teacher" in would lose the link once the box is split: "A teacher left and the teacher cried" is two claims, and the second may be about another teacher. So the pronoun that opens the next clause is dropped instead: "A teacher left and she cried" is read as "A teacher left and cried", one claim about one teacher (whether every, some, or in general is still asked). Where the pronoun cannot be dropped ("A teacher left and Bob praised her"), the box is read as one claim.
  * **A pronoun kept for the believer's sake is not read in** ("Mary believes that she is late", Castañeda's she*), and neither is one the warrant reader already flags as naming no premises or conclusion ("its conclusion").

  "According to the teacher, she left" now says that "she" has no referent: the phrase in front says in whose view the rest holds, and names no referent (r27.50's rule for claims kept whole). An unquoted name there still counts ("In Hamlet, … she" may be Hamlet, as the user pointed out).
* **"It" is what a clause says only where a clause could be the subject.** The user: "If Poe is a raven, then it is black" should have "it" refer to Poe, "Analogously for the cat sentence. If there's a general rule for this, that would be great". There is one, and it is syntactic in the sense that matters. Whether a predicate can take a clause as its subject is a fact about the predicate:
  * "That the vase is broken surprised Mary" is English;
  * "That Poe is a raven is black" is not, nor "that the cat bit Mary bit her again".

  So an "it" before a predicate no clause can be the subject of is a thing. The same goes for an object "it" of a verb no clause can be the object of ("dropped it"). This covers colours, sizes, shapes, weights, materials and textures, bodily states, what bodies do, and what only the living do (see, meet, praise, love). A predicate not on those lists leaves the question the user chose in r27.53. A fact can surprise, show, help, give, tell, cost or be a problem, so those are left out on purpose.

  The user had suggested the first clause's shape: an adjective after "is" in the vase sentence, a noun phrase in the raven sentence. That does not settle it. "Poe is a raven, and it surprised Mary" can be about the fact. "The vase is broken and it is heavy" cannot. What decides is what is said of "it".
* **The cat sentence.** "The cat bit Mary and then it bit her again": "it" is the cat, and "her" is Mary. The user's point about "again" is right: a repetition keeps the first event's roles. The rules the user adopted give the same answer without it, though. A name is someone unless the box says otherwise, so "it" is not Mary. An object is not its own clause's subject, so "her" is not the cat. Only where the box made Mary a cat too would "again" be what decides.
* **Tests.** The basis test and the warrant test check the following:
  * a pronoun read in, including "A teacher left and cried" and the one-claim case;
  * Poe, the cat, "the book is heavy" and "dropped the vase";
  * the vase and "Poe … surprised Mary" still asked;
  * "According to the teacher", and "In Hamlet" still asked;
  * she* left alone;
  * the warrant reader's unnamed conclusion.

  Fuzzers: English 0 unsound and 0 misread (20,280 instances, 91,376 steps); three-premise 0 unsound of 3,000; crash 0 errors in 4,000; Derive Parent 0 bad of 190; the adversarial corpus 144 of 144; the pronoun generator 0 wrong of 261.

### September 28: nothing to ask, "it" after a clause, and typos (r27.53)

* **Where a pronoun can be nothing in its box, the step says so; it does not ask.** The user: "In 'Every teacher left and she cried', 'she' has no referent, so, there's nothing to ask rather than to inform the user of the missing referent." There are now three outcomes, from one analysis of what each open pronoun in the box may be:
  * **✗ no referent**, when there is nothing to choose. The step says why and offers nothing:
    * "every teacher" reaches no pronoun outside its own clause;
    * "The teacher is tired and he cried and she laughed": "he" and "she" are two people and the box names one, so one of them is missing a referent, as the user pointed out;
    * "The teacher is tired and the teacher praised her": "her" is not the subject of its own clause ("that would be 'herself'", in the user's words);
    * "After the storm, she left": nothing before it is someone;
    * "Mary chased it" and "The cat chased it": what comes before it is someone, or is its own clause's subject.
  * **? ambiguous**, when it may be two or more things. The note names them ("“she” may be “Mary” or “Mary’s dog”"), and the chooser offers each.
  * **? pronoun**, when it can be one thing only, but the check does not read it in as the box stands. "A teacher left and she cried" offers "A teacher left and the teacher cried"; "someone" is offered as "the person".

  An offer gives every open pronoun its referent at once. It also writes in the names the check already reads for pronouns, so each offer is the box as the check reads it, and every pronoun offer in the test corpus reads back.
* **An "it" after a whole clause is asked about** (the user's choice (a)). It may be the thing, or what the clause says: "The vase is broken and it surprised Mary" offers "… and the vase surprised Mary" and "… and the fact that the vase is broken surprised Mary". The same goes for "The book is old and it is heavy", "If the vase is broken, then it is worthless", "When the vase broke, it surprised Mary" and "The cat bit Mary and then it bit her again". Where nothing before it is a thing, the fact is the one reading ("Mary left and it surprised Bob": "? pronoun"). Not asked about:
  * an "it" that stands for nothing: weather ("it rains", "it doesn't rain", "it is cold" where nothing before it is a thing); "it is clear that …"; "it is not the case that …"; "it is not warranted to conclude that …"; "it does not follow that …";
  * an "it" a quantifier binds ("If a raven sings, then it is black");
  * "its" with a noun before it, as decided in r27.51 for the user's Mary step;
  * an object whose own clause has another subject ("The box is so heavy that Bob cannot lift it": the box).
* **Typos, fixed with a button** (the user: "if it detects double spaces or any other algorithmically detectable errors that are fixable, have it suggest the fix and allow the user to press a button to okay it"). Placed like "? grammar" (the user's choice from three mockups) and tagged **✗ typo?** (the user: "maybe keep extra spaces under an '✗ typo?' tag"). What counts as a typo:
  * two spaces or more between words, or a tab;
  * a space before a comma, semicolon, colon or stop;
  * no space after a comma or semicolon between words, or after a sentence's stop ("left.Mary");
  * a small word twice ("the the"), a comma or semicolon twice, or a stop twice.

  Quotations, `code`, formulas, link targets, an ellipsis, numbers ("1,000"), "e.g.", "had had" and symbolic boxes are left alone. The step waits until the box is fixed. The box is read as fixed meanwhile, so the chooser can say what the fixed box gives ("Poe is black. — the step follows by modus ponens") and "Fix the box" writes it in. The chooser shows the box as typed, spaces kept. The old "✗ extra space" near miss is "✗ typo?" too, and Derive Parent says "Without the typo, …". Not done: "a"/"an" (in this app "a is F" uses "a" as a name) and misspellings (no dictionary).
* **Two clauses read as things.** Both are older, and both came up in this audit:
  * "That the vase is broken surprised Mary" was split into "that the vase is broken", "that the vase is surprised" and "that the vase is Mary". A clause as the subject is now one claim, as "the fact that …" already was.
  * "The vase is broken, which is sad" gave "the vase is sad". No noun comes before "which", so it is what the clause says; the sentence is kept whole. After a noun ("Poe is a raven, which is black") it is still a relative clause.
* **The user's question: should a "that" clause that could stand alone as a sentence be read the same way everywhere?** Yes: a relative clause always has a gap, a missing subject or object that "that", "which" or "who" stands for ("the book that Mary read _"). A complement clause is whole ("clear that it's raining": "it's raining" stands alone). "Who" and "which" clauses always have the gap, so they are never complements. On the surface, though, the test cannot tell a gap from a verb used without an object: "Mary read" stands alone, yet "the book that Mary read" is a relative clause. So the check applies it through the word before "that":
  * an adjective or a participle ("clear", "known") takes only a whole clause;
  * a plain noun ("book", "raven") takes only a relative clause;
  * a content noun ("claim", "fact") takes either ("the claim that Mary made" and "the claim that Mary left"). The check keeps these whole and matches them as written.
* **Tests.** The basis test checks the three outcomes and their reasons, the offers and their read-back, (a) and what it leaves alone, the two clause readings, and the typo check with what it leaves alone. The English test asserts "✗ typo?" with its fix. A browser session opens "✗ typo?" on "Poe  is black.", and "Fix the box" gives modus ponens. Fuzzers: English 0 unsound and 0 misread (20,280 instances, 91,376 steps); three-premise 0 unsound of 3,000; crash 0 errors in 4,000; Derive Parent 0 bad of 190; the adversarial corpus passes 144 of 144; the pronoun generator 0 wrong of 261.

### September 25, late night: pronouns after any clause, the "it" of "it is clear that", and a cleanup (r27.52)

The user asked for a search for "anything else we need to add/fix/remove". What it found:

* **A "he" or "she" after any clause goes back to the one someone before it.** "The teacher is tired and she cried" read "she" as the teacher, but "The teacher left and she cried" was asked about: only a clause with "is" gave a referent. Now the subject of any earlier clause does ("the teacher", "my mother", "this student"), provided the words before the pronoun in the box give no one else. Still asked about:
  * "The teacher praised the student and she cried" (two people);
  * "Every teacher left and she cried" (a quantifier does not reach across "and");
  * "A teacher left and she cried";
  * "The storm raged and she left" (no one).

  So "The teacher left and she cried" gives "The teacher cried" by conjunction elimination, and "If the teacher left, then she cried" with "The teacher left" gives it by modus ponens. An animal counts, as it already did after "is": in "The dog barked and she ran", "she" is the dog.
* **One someone is not both a "he" and a "she".** "The teacher is tired and he cried and she laughed" had read both as the teacher. It is asked about now, as it already was with a name ("Mary left and he cried and she laughed").
* **An object pronoun is not the subject of its own clause, wherever the box names that subject.** "The teacher is tired and the teacher praised her" (and "… and she praised her") read "her" as the teacher of the first clause, and passed. English would say "herself", so it is asked about now. A pronoun subject's gender also settles the other gender: in "The teacher is tired and she told the boy that he left", "she" is the teacher, so "he" is the boy.
* **The "it" of "it is clear that" stands for what follows.** "It is clear that the cat bit Mary", "Bob left and it is obvious that Mary cried", "… it is hard to say whether …" and "… it is a fact that …" were asked about, as if the "it" were a pronoun with no referent. Worse, "clear that Mary cried" was read as a relative clause, "it is clear, and Mary cried it", which the flag hid. Now:
  * a "that" after an adjective or a participle ("clear", "known", "hard to say whether"), after a content noun ("the fact that", "the claim that"), or in "so … that" and "such … that" begins no relative clause. The words are kept whole and matched as written; "a raven that Mary loves" still is a relative clause;
  * the "it" of "it is clear / obvious / known / hard to say … that, whether, if, why …", and of "it is a fact / a pity / a mystery … that", stands for what follows. It asks for no referent, and it is no earlier thing: "The book is old and it is clear that Mary cried" says nothing of the book;
  * what follows is read as any clause is: "It is clear that she left" asks who she is, and so does "It seems that she left", which had not been checked. An "it" there that stands for nothing asks for no referent ("It seems that it rained"; "It is clear that it rained" had been asked about); "It seems that it broke" asks what broke;
  * "It is a claim that Mary made" and "It is hard to read" keep an "it" that is a thing, and ask what it is.

  "It is clear that P" is not read as P, as "It is known that P" is not: the check does not use what "clear" says.
* **A pronoun subject's predicate sees the earlier clauses**, as every other predicate has since r27.51: in "The box is heavy and it is so heavy that Bob cannot lift it", both are the box.
* **The chooser settles every pronoun at once.** "Lenore admired Poe and she praised him" offered "… Lenore praised him" and "… Poe praised him". Each still had a pronoun, so both were greyed out ("put it in your own words"). Now each offer gives every open pronoun its someone, with a "he" and a "she" as two people and an object other than its clause's subject: "… Lenore praised Poe" and "… Poe praised Lenore". Where no one in the box can be the pronoun, nothing is offered ("Poe wrote his poem and she read it": "his" is Poe, so "she" is no one). "That the cat" (from "it is clear that the cat bit Mary …") is no longer offered as a someone. Every pronoun offer in the test corpus now reads back.
* **Help** says what the pronoun rules are now: a box stands alone; a pronoun is its one name or its one someone; "? ambiguous" offers the box with each someone in place; the "it" of "it is clear that" stands for what follows.
* **Removed.** The color key's hide toggle and its CSS: the button went in r27.20, Help shows the legend always, and only a test called the toggle. Also five names nothing used: `claimInAttitude`, `targetBottomRel`, `CLAIM_PAST_OF`, `CLAIM_SAME_IN_PAST`, and a rectangle measured for the + buttons.
* **A question put to the user.** After a clause, "it" may be the fact that clause states. "The vase is broken and it surprised Mary" reads "it" as the vase, so it gives "The vase surprised Mary", though what surprised Mary is more likely that the vase is broken ("The claim is false and it shows that Mary lied" too). After a clause without "is", "it" stays as written ("The vase fell and it surprised Mary": the vase or its falling), so no step goes through it.
* **Tests.** The basis test checks the following:
  * the someone after any clause, and what stays asked;
  * "he" and "she" as two people;
  * the object pronoun and its subject named earlier;
  * the "it" of "it is clear that", what follows it, and the "it" that is a thing;
  * the "that" that begins no relative clause;
  * the offers that settle every pronoun.

  The color key test asserts that nothing hides the legend. A browser session opens the chooser on "Lenore admired Poe and she praised him", picks "… Lenore praised Poe", and the step becomes conjunction elimination. Fuzzers: English 0 unsound and 0 misread (20,280 instances, 91,376 steps); three-premise 0 unsound of 3,000; crash 0 errors in 4,000; Derive Parent 0 bad of 190; the adversarial corpus passes 144 of 144.

### September 25, night: an emphatic "do", "at all", and the light theme's pill (r27.51)

* **An emphatic "do" says no more than the plain verb.** The user, of "We do conclude that she is surprised when she leaves the room": "'do' isn't fundamentally changing anything here." The reader now takes "We do conclude that P" as "we conclude that P", "Poe does sing" as "Poe sings", and "Poe did sing" as "Poe sang", in a claim kept whole too. The key had read them so already, but the words had not, so "Poe does sing" had been "spelled differently" from "Poe sings". Some uses stay as written:
  * "do" with an object, which is the verb "do" ("does the dishes", "did well", "do so");
  * a question ("Do we conclude that P?");
  * a "did" that alone says the tense, where the past is spelled as the present ("did beat") or is also a present verb ("did wind", "did bear").

  "Does quiz" is written "quizzes" (the third person now doubles a "z" after one vowel).
* **"At all" only stresses a claim.** "Mary is not at all surprised" is "Mary is not surprised"; "if she is at all surprised" is "if she is surprised" (to any degree). It stays where it says "every": "at all times", "at all costs".
* **"No longer" does not hide the one who concludes.** In "we would no longer conclude that she is surprised", the one who concludes is "we": "no", "longer", "any more", "even", "just", "ever", "again", "always" and the like now stand between a believer and the verb, as "not" and "would" do. So the "she" is read as the box's name, where it had been kept as written. What "no longer" itself says is a question put to the user (below).
* **The Unwarranted pill in the light theme.** It had kept the dark theme's pale amber, about 1.9:1 against a white box. It now takes the light theme's dark amber, #8a6100 (about 5.6:1), which its ambiguous tags use already.
* **"Would no longer" is "would not" in what a "would" conditional says would follow** (the user's choice). "No longer X" says two things: X is not so, and it was so before. Readings differ only on where "before" is: in how things actually are, or earlier in the imagined case. The check uses only the first part, which every reading shares; the note says so and commits to neither. The user asked whether this forces one disambiguation over another. It does not, since everything drawn from it holds on every reading:
  * modus ponens gives "we would not conclude X", which either reading entails;
  * modus tollens goes from "We do conclude X", which contradicts the "not X" that either reading asserts.

  The one assumption is the one the check makes for every "would" conditional since r27.46: the then-part speaks of the same time as the premise it meets. A change still to come ("we would eventually no longer conclude X", "would soon no longer ...") is not read as "not", so modus tollens is not recognized there. Elsewhere "no longer" stays as written: "We no longer conclude X" is not "We do not conclude X", since it also says that once we did (and from "we do not conclude X" nothing gives "we no longer conclude X"). The user's step as written now passes: "If …, then we would no longer conclude that she is at all surprised when she leaves the room" with "We do conclude that Mary is surprised when she leaves the room" gives modus tollens. Its second box needs the name: a "she" there names no one in its box (r27.50).
* **A gendered pronoun and a neutral one** (the user's rule, which they chose to adopt). Their rule: "when there are two pronouns and two referents, if one pronoun is gendered and the other is neutral, and if the two possible referents are such that one is gendered and the other is not, then the gendered pronoun goes to the gendered referent, and the neutral pronoun goes to the neutral referent." It rests on three constraints English applies:
  * "it" is never a person, and a personal name names a person unless the box says otherwise;
  * a subject and an object of one clause are two things unless the pronoun is reflexive;
  * in one sentence a thing keeps one pronoun, so what the box calls "it" it does not also call "she".

  So an animal the box calls "it" -- the one thing a referential "it" or "its" there can be -- competes with no name for "he" or "she", and that "it" is not asked about. "The cat bit Mary and then it bit her again": "her" is Mary. The pronoun is still asked about where the box does not say what it calls the animal ("Mary's dog barked and she ran"), or where its "it" may be two things ("Mary's dog chased the ball and she caught it").
* **A pronoun asked about offers its referents** (the user's suggestion: "incorporate the user's chosen suggested disambiguation into the node"). The reading chooser already wrote a chosen reading into its box, but a pronoun asked about had no readings. It now offers the box with each someone the pronoun may be put in its place: the names before it, and the people and animals ("Mary's dog barked and Mary ran" or "Mary's dog barked and Mary's dog ran"; "a teacher" becomes "the teacher"). Each reading is marked where it gives the step, and "Rewrite the box this way" writes it in. A reading reads back though the box keeps a question it had anyway and does not block with ("when" may say when or why).
* **A possessive opens a subject.** "Mary's dog barked", "my dog barked" and "that dog barked" had been read as one claim each: with a plain verb, a subject could begin only with "a", "an" or "the". So "Mary's dog barked and Mary ran" is now two claims, and gives "Mary ran" by conjunction elimination. "This gives you no reason" keeps "this" as its subject.
* **A pronoun in a predicate** may go back to the claim's own subject ("The teacher loves her job"; "The cat chased its tail") or to someone in an earlier clause ("The teacher left and the student praised her": the teacher). An object cannot go back to the subject of its own clause: "The teacher praised her" is asked about, since English would say "herself".
* **Tests.** The basis test checks the following:
  * the emphatic "do" and where it stays;
  * "at all" and where it stays;
  * the user's step as written, and that "no longer" alone is no denial;
  * the pronoun rule and what it leaves asked;
  * the pronoun's offered readings and their read-back;
  * possessive subjects;
  * pronouns in predicates;
  * the pill's colour.

  A browser session opens the chooser on "Mary's dog barked and she ran", picks "…and Mary ran", and the step becomes conjunction elimination.

### September 25, evening: a pronoun tracks its referent (r27.50)

* **Inside what "we" conclude, "she" is the box's name.** The user's step against S5: "If while in the room, Mary has acquired all the physical facts …, then we would not conclude that she is surprised when she leaves the room" with "We conclude that Mary is surprised when she leaves the room" was "? not recognized". The user: "Pronouns should track referent in the node so that each unambiguous use of the pronoun is linked as interchangeable with the referent." A pronoun inside what somebody believes, concludes or says had never been read as the box's name (r27.38). That rule protects the de se reading: "Mary believes that she is late" may be about Mary as she thinks of herself (Castañeda's she*). But that reading needs the believer to be the referent. Now the pronoun is kept as written only where the believer may be its referent ("Mary believes that she …", "Bob said that she …", "Mary thinks that we believe that she …"). Where the believer is "I", "we", "you" or "they", the pronoun reads as the box's one name, like any other. So both boxes say "Mary is surprised when Mary leaves the room", and the step is modus tollens.
* **A pronoun with nothing to go back to is asked about, in a claim kept whole too.** With "she" in both boxes, the step had passed, because the two were matched as written, and the second box names nobody. Its "she" is now asked about ("a pronoun has no uniquely determined referent in this premise; name its referent explicitly"). This holds inside what "we" conclude, and in a claim the reader keeps whole ("She is surprised when she leaves the room", "In the story, she is surprised"), which had never been checked.
* **A "he" or "she" goes back only to someone in its box.** The user: "The nodes are supposed to be standalone, intelligible sentences whose pronouns only refer to referent within the node." So "After the storm, she left" is asked about, since "the storm" is no one. A "he" or "she" needs exactly one of the following before it in its clause: the box's one name (read for it); "someone", "everyone", "no one" and the like; or a noun phrase whose noun is a person or an animal ("When the teacher arrives, she opens the door"; "If a student cheats, he fails"; "We believe that every mother loves her child"; "When the dog barks, he wags his tail"). A believer who may be its referent also keeps it as written. A phrase in front that says in what story, place or view the rest holds ("in the story") is no referent.
* **Another person or animal before it makes it ambiguous.** "Mary's mother left, and she cried", "Mary saw the teacher, and she smiled" and "Mary's dog barked and she ran" are no longer read as Mary: "she" may be the other person, or the dog. The user, of the dog: "Do you think that is unambiguous?" It is not. The sentence had been an r27.33 test of the possessive ending ("Mary's" names Mary), which now uses "Mary's car stalled and she ran". Two things compete with no one:
  * a noun after "is", which says what someone is ("Mary is a teacher, and she is tired" is Mary);
  * the subject of an object pronoun's own clause, which English would refer to with "herself" ("Mary left because the teacher scolded her" and "Mary left because the dog bit her" are Mary).
* **A name in quotation marks is mentioned, not used.** The user: "In 'Hamlet', Ophelia is mad, and she drowns" -- "she" could only refer to the used name "Ophelia" (in single, double or curly quotation marks). A quoted pronoun is no pronoun either ("Byron wrote 'She Walks in Beauty'"). Unquoted, "In Hamlet, …" could suggest that Ophelia is inside Hamlet, as the user pointed out, and it gives two names: its pronoun is asked about, with a note saying to put the title in quotation marks.
* **"Apparently" is no name.** "Apparently, she is late" had read "she" as "Apparently", the capitalized first word. A hedge, a frame or an empty word in front ("Apparently", "Usually", "Moreover") is no longer counted as a name.
* **Tests.** The basis test checks the following: the user's step (as written: modus tollens; with a lone "she": asked); the believer rule; "the storm"; the rival person and its exceptions; quoted titles and pronouns; and "Apparently". The fuzzers are unchanged: English 0 unsound and 0 misread of 20,280 steps, three-premise 0 of 3,000, crash 0 errors in 4,000; the adversarial corpus passes 144 of 144.

### September 25, later: nothing to rebut, and narrow mode's vertical spacing (r27.49)

* **Narrow mode, as the user specified it.** The spacing between co-premises is minimized. The tallest co-premise sets the minimal vertical distance to the children of the group. Where first cousins must share horizontal space, more weight goes to the side with more co-premises; otherwise each parent is centered above its children. Vertical spacing is minimized, and so is the horizontal spacing between siblings that are not co-premises. The minimal parent-to-child gap is 50px; each extra routing channel adds 14px.
* **A lone line no longer pushes its row down.** In the user's Mary's Room map, the objections sat 184px below the S5/S6/S7 row instead of 50px, which broke "vertical spacing is minimized". The cause was a routing rule from the r23–r25 layout work: a line that is its box's only child bends at the exact midpoint between that box and the child. O3's line runs to S6, which is 137px shorter than the implicit S7, and its stem rises 7.5px from S7's edge. So the midpoint cleared S7 only when the whole row dropped (O1 dropped with it, as one group's children share a row). The user chose (from a mockup) that the midpoint gives way. A lone line still bends at its midpoint wherever that is clear. Where a taller co-premise of its own parent stands there, it bends as near the midpoint as the clearances allow, just below that box, and the row keeps the minimal gap below the tallest co-premise. Wide mode is unchanged on this map (its objections hang straight). The routing checks R8f, R8h and R8j now assert the new rule; every collision and clearance test passes, and switching narrow ↔ wide with Depth on or off holds the gap with no routing errors.

* **A bare denial needs no answer.** The user: "A bare 'not P' doesn't need to be rejected, as it's not a valid counterargument. There's no premise for the rebuttal to attack if all the objection is is a denial of P without argument." So a rebuttal of a bare denial or a bare challenge (one that nothing argues for below its box) is marked "✗ nothing to rebut". An objection to a restatement is marked "✗ nothing to object to". Neither carries any force, and neither argues for the contention: r27.48's indirect proof through a bare denial is withdrawn. The message says what to do instead: "If these premises argue for “P”, make them a support of it." Once the bare box is argued for below it ("✓ argued below"), it has reasons to answer, and an attack on it is an ordinary step.
* **Tests.** The indirect-warrant fixture's objection now argues below its box, and that argument is itself refuted, so the rebuttal decides. A rebuttal of a bare denial is checked to prove nothing. The basis test checks the three cases (under a bare denial, a bare challenge, a restatement), and that an attack on a box argued for below it is an ordinary step.

### September 25: a challenge is an argument, the that-clause convention, the layout as it was (r27.48)

* **A challenge needs reasons.** The user: "a weak objection needs to be an argument. You can't just say, 'We can't conclude X'. On what basis? … if you still feel like asking for support should be enough, you can always do that indirectly with modus ponens." A weak objection whose one premise only says that its box has not been established ("It has not been shown that Poe is black", "We can't conclude that Poe is black", "Probably, Poe is not black") is marked "✗ bare challenge". Like a bare denial, it carries no force in the verdicts. Its message offers premises that do argue the challenge: "If we lack reasons to think that Poe is black, then we can't conclude that Poe is black" and "We lack reasons to think that Poe is black", which give it by modus ponens. The offer is checked before it is made. A conditional box is bracketed in it ("… that (if Poe is a raven, then Poe is black), then …"), and where no wording passes, none is offered. A hedge brought by a reason still challenges: "If Poe is a crow, then Poe is probably not black" with "Poe is a crow". "Possibly, Poe is not black" is still asked about ("for all we know", or "it could be so"); read as "for all we know", it is a bare challenge, and the diagnosis says so.
* **A bare step whose box is argued for below it is an argument.** Many maps argue this way: an objection box says only "Physicalism is false", and its reasons sit under it as supports. Such a step is now marked "✓ argued below", and it stands or falls with the argument under its box. The same holds for a bare challenge or a restatement. Without that argument, none of them has any force.
* **A rebuttal of a bare denial still argues for the contention.** *(Withdrawn in r27.49: a bare denial needs no answer, so such a rebuttal has nothing to rebut.)* Take "P", objected to by "not P", rebutted by "If Q, then P" and "Q". The rebuttal is an argument for P, so the contention is warranted by it, as before. The bare denial is only passed through, never credited.
* **A bare step is one however it is spelled.** "It has not been shown that God Exists" against "God exists" is a bare challenge, capitals aside: correcting the spelling would not make it an argument. Where spelling does stand between a step and its rule, the hint names only the word that differs ("'Exists' and 'exists' differ in capital letters"). It had also named the sentence-initial "God".
* **The that-clause convention, in the readings.** The user: "Yes, adopt the that-clause convention for readings." Some readings must show how far a belief, "necessarily" or an "iff" reaches. Such a reading puts the grouped clause last, introduced by "it is the case that", which takes all that follows it: to the end of the sentence, or to the "then" of its if-clause. For example:
  * "Bob believes that it is the case that Mary sings iff Ann dances" against "Ann dances iff Bob believes that Mary sings";
  * "Necessarily, it is the case that Bob sings iff Mary dances" against "Mary dances iff it is necessary that Bob sings";
  * "Bob sings iff it is the case that Mary dances iff Ann runs" against "Bob sings iff Mary dances, and Mary dances iff Ann runs";
  * "If Bob sings, then it is the case that Mary dances iff Ann runs" against "Ann runs iff it is the case that if Bob sings, then Mary dances".

  The reader reads these words the same way, so every reading can be written into the box and reads back as itself. Brackets the user writes still group. The grouping words are read as brackets round what they group, so whatever reads the words again sees the grouping too. As a result, "If Bob believes that it is the case that Mary sings iff Ann dances, then Tom walks" is no longer asked about (its if-clause had lost the grouping), and in "S knows that it is the case that p iff S believes that p, p is true, and S is justified" the "and" is part of what S knows. Similarly, in "Bob thinks that Poe is black, and Fido is white", the reading on which "Fido is white" is a claim of its own is offered as "Fido is white, and Bob thinks that Poe is black". It had been "…, and, as a claim of its own, Fido is white", which could not be written into the box. Written as "Bob thinks that it is the case that Poe is black, and Fido is white", the "and" is part of what Bob thinks.

  **Not adopted: the convention as a rule for reading every that-clause** (that a that-clause always runs to the end). Under that rule, "S knows that p iff (1) S believes that p, (2) p is true, and (3) S is justified" would silently read as "S knows that (p iff …)", though it is the standard way of stating a definition. So a that-clause the user writes before an "iff", without "it is the case that", is still asked about.
* **The layout raise is reverted.** The user: "let's revert the layout changes. A few things seem to have broken or just don't look right when switching between wide and narrow modes." Fans start below the tallest box of their parent's group again (r27.47's fourth point is withdrawn), pending a diagnosis of what the wide/narrow switch needs.
* **Tests.** The test maps' bare challenges now argue ("If E, then it has not been shown that Q" and "E"), and a weak move against one challenges its evidence, E. The hard cases' "challenge" expectations are now "bare". New checks cover the following: the bare challenge and its checked offer; "argued below"; a bare step spelled differently; the spelling hint; the grouping words read as brackets; and the attitude reading written back. The fuzzers are clean: English 0 unsound of 20,280 steps, three-premise 0 of 3,000, derive 0 bad of 190, crash 0 errors in 4,000; the adversarial corpus passes 144 of 144.

### September 24, late: generics asked where they matter, no restatements, fans under their own box (r27.47)

* **A generic is asked about only where its answer decides the step.** The user: "only mark the inferences as generic if it plays a role in the inference. The instances of modus ponens in the Mary argument didn't seem to depend on disambiguating the generics." Every box of a step is read the same way for each generic subject -- all, some, most, in general, as the question offers them -- and the step is tried on each. Where it follows on every reading, or on none, nothing is asked: "If color sensations are non-physical events, then physicalism is false" with "Color sensations are non-physical events" gives modus ponens, whatever the generic means, so long as it means the same in both. Where it follows on some readings and not others, the step waits for the answer and names the readings that give it: "Mosquitoes carry malaria" with "Bob is a mosquito" gives "Bob carries malaria" only read as "all mosquitoes"; "If a raven sings, it is black" gives universal modus ponens read as "every raven that sings is black", not read "in general". This replaces r27.46's asking every generic outright, and its exemption of modals, which is no longer needed ("a mere series of flashing lights can produce consciousness" asks nothing in the zombie map, where it means the same in both boxes).
* **A restatement is no argument.** A support whose one premise is its box ("same claim") is not certified: "✗ restates its box" -- a claim is no reason for itself. A conditional that restates ("P → P", "(P ∧ Q) → (P ∧ Q)") is still no rule instance. A premise that says its box in other words by a rule (quantifier negation, renamed bound variables) is that rule's step, as before.
* **A challenge is not an inference.** *(Superseded in r27.48: a challenge needs reasons, and one without them is a "✗ bare challenge" with no force.)* A weak objection that says its box has not been established is tagged "⚑ challenge" (it was "✓ direct challenge") and is not counted among the certified steps. It keeps its part in the verdicts: a challenge asks for support and needs none, and the map's warrant claims ("we can't conclude C from P1 and P2") rest on challenges to premises. Whether a challenge should need reasons too is the user's to decide.
* **A fan hangs just below its own box.** *(Reverted in r27.48.)* Children used to start below the tallest box of their parent's group; now each fan under a shorter box rises, with its whole branch, to the gap its own lines need below that box -- as far as nothing is in the way: every box above a box of the branch (or above the corridors of the branch's own lines) keeps that gap, and no box enters a neighbouring fan's corridor. Where another box reaches into the band its lines cross -- a taller co-premise over part of the fan -- the fan keeps its row, since the row's gap is what routes its lines clear of that box. A group of level boxes keeps its row, and depth mode keeps all rows. In the user's Mary's Room map, O1 and O2 now sit just below S5; O3 and O4 keep their row, as O4 is under S7. The routing tests' simulated page now spreads a Wide-mode group's boxes by their margins, as the page does; it had drawn them at the plain gap.

### September 24, night: bare denials, questions a box asks, "would" in a conditional, Mary's Room (r27.46)

* **A bare denial is no argument.** An objection whose one premise only states the denial of the box it objects to -- "Poe is not black" against "Poe is black" -- was certified as "direct denial". It is not an argument: nothing is given for the denial. Its tag now says "✗ bare denial", and why: give the reasons for the denial as the objection's premises. Where the denial holds only on one reading of an ambiguous box ("We can't leave" against "We should be able to leave", on the hedge reading of "should"), the diagnosis says so. In the verdicts a bare denial counts as no valid objection. "Same claim" (a support that repeats its box) and "direct challenge" (a weak objection saying its box has not been established) are unchanged, pending a decision.
* **Slips of agreement are asked, not passed over.** "Conscious mental occurrences causes physical effects E" had been read as a clause despite the slip (r27.45). A plural subject with a singular verb, or a singular one with a plural verb, now marks the box "? grammar" and offers the fixes to choose from: the verb made to agree ("Conscious mental occurrences cause ...") or the noun ("A conscious mental occurrence causes ..."); "Physical effects E is a physical effect" offers "Physical effects E are physical effects". No step with such a box is certified until it is answered. Where the words leave it open, nothing is said: a capitalized word is a name ("Socrates is mortal", "The Beatles is a band"), unless it opens the box with a common noun's ending ("Arguments is valid"); a relative "that" does not begin a clause ("Everything that flies is a bird"); verbs joined in a relative clause are verbs ("Every bird that sings or dances is happy"); a plural noun that modifies another is no subject ("Sports cars go fast"); nouns of either number are either ("sheep", "species", "the data", "the police"); and after a plural noun only a known verb in -s counts ("occurrences causes", not "arms races").
* **Generics are asked.** "Mosquitoes carry malaria" is not true of even half of all mosquitoes. A bare plural subject without "all", or "a raven" as a subject, marks the box "? generic" with the readings all (or every), some, most, and "generally, ..." -- the last read as one claim, true with exceptions. The chooser writes the answer into the box ("All mosquitoes carry malaria"), in place inside a longer box ("If all mosquitoes carry malaria, ..."). The subject may be a noun compound ("Color sensations are non-physical events") and the predicate may split ("non-physical events": not physical, and events). Not asked: what is said of a kind ("Zombies are possible", "Dodos are extinct", "Ravens exist"), and not outright under a modal ("A mere series of flashing lights can produce consciousness"), where the question is raised only if a reading would decide a step.
* **An indefinite in an if-clause is asked too.** The user's first thought was that "If a raven sings, it is black" is simply universal; asked for a reason it might not be, there are standard ones: the generic reading, true with exceptions ("If a mosquito bites you, you get malaria"); the specific reading, about one thing in particular (Fodor and Sag's "If a friend of mine from Texas had died in the fire, I would have inherited a fortune"); and the weak reading of donkey sentences ("If I have a dime in my pocket, I'll put it in the meter" -- not every dime). The question is the conditional's, in whole sentences: "Every raven that sings is black" or "Generally, if a raven sings, it is black".
* **In a conditional with "would", the "would" belongs to the "if".** The user: "It's a kind of entailment. 'If she has this property, then it follows that she won't be surprised', 'She is surprised', so, 'She doesn't have that property.'" So "If ..., then she would not be surprised" has "she is not surprised" for its consequent, and modus tollens with "She is surprised" certifies; modus ponens gives the plain claim. The if-clause is read back from the past the "would" puts it in: "if she knew everything" is the present ("if she knew everything now"), "if she had known everything" the past ("she knew everything"), "if she were rich" "she is rich"; "would have been surprised" is "was surprised". Where the past tense may mean the past, that reading is offered ("if Mary had known everything, ..."), and named in the diagnosis where it is the one that gives the step. Said alone, "She would not be surprised" keeps its "would": it is not "She is not surprised". Counterfactuals still do not chain, transpose, export or turn material. With "should" in its place ("then she should not be surprised") the step is not certified -- "should" hedges ("presumably") or says what ought to be, and what is so refutes neither -- and the diagnosis says that with "would" it would follow.
* **"When" that says when lets a "not" through.** "Mary is not surprised when she leaves the room" is the denial of "Mary is surprised when she leaves the room": a "when" that names one time is transparent to the "not" in its clause. And "She does not learn X", said without the time, denies "When E, she learns X": what is so at no time is not so then. The note that "when" may mean "if" or "whenever" stays, and on that reading the two are no denials.
* **The Mary's Room steps pass in their own words.** "If while in the room, Mary has acquired all the physical facts ..., then she would not be surprised when she leaves the room" with "Mary is surprised when she leaves the room", against S5: modus tollens. "If Mary acquires knowledge-how when she exits the room and sees a ripe red tomato, then she does not learn a new fact about the sensation of seeing red, namely its subjective character" with its antecedent, against S6: modus ponens. S5, S6, and "If, while in the room, ..., and when Mary exits the room and sees a ripe red tomato, she learns ..., then there are non-physical facts about color sensations": modus ponens with the conditions together, without an extra "if". The fixes: a verb in -s with "a" or "the" after it continues the phrase before its "and" ("... when she exits the room and sees a ripe red tomato"), and after a "when" clause it stays in that clause; a name and a verb make a clause at any length; "When P, Q" is a clause, so "if A, and when B, C, then D" has two conditions; a front frame ("while in the room,") does not reach past a later part with a frame of its own; and a pronoun in a predicate with a noun phrase before it in its clause ("the sensation of seeing red, namely its subjective character") is matched as written. A pronoun with nothing before it ("Mary eats it"; "she" in a box that names nobody) is still asked about.
* **Parentheses in the chooser (a note on r27.45).** *(Superseded in r27.48: the readings below now use the that-clause convention, not brackets.)* Readings use "both ... and", "either ... or" and "neither ... nor" as English's own brackets. Brackets remain only where English has no grouping word: around an "iff" ("Bob sings iff (Mary dances iff Ann runs)"); for how far "necessarily" reaches ("Necessarily, (Bob sings iff Mary dances)" against "(Necessarily, Bob sings) iff Mary dances"); and for how far a belief reaches ("Bob believes that (Mary sings iff Ann dances)" against "(Bob believes that Mary sings) iff Ann dances").
* **The Evaluation Overview.** "Go to" and "Delete" are gone from its entries: clicking a note (not the text entry box) shows its box on the map, as "Go to" did; a note is deleted by the trash can beside reply and edit, which replaces the X.
* **A box moved among its co-premises takes its branch.** Children with no target of their own stand on the first box; the reorder had left them at the first slot, so the co-premise moved there inherited them. Every child now goes with its box.

### September 24, evening: grouping words, conditions together, "given that", letters as shorthand (r27.45)

* **"Both … and", "either … or" and "neither … nor" group, as brackets do.** Each opens a group that holds its own "and", "or" or "nor", and runs on to a comma with a connective after it, or to the end; a group inside another's first part ends at the other's own word. So "Bob sings, and both Mary dances and Ann runs" is Bob sings and (Mary dances and Ann runs) -- it had read "both Mary dances" as a claim; "Either Bob sings or Mary dances, and Ann runs" is (A or B) and C -- it had been A or (B and C); "Neither Bob sings nor Mary dances, and Ann runs" keeps Ann out of the "neither"; "Bob sings and either Mary dances or Ann runs" and "Tom walks if both Bob sings and Mary dances" are no longer flagged, the words having settled them; "Bob loves both Mary and Ann, and Tom sings" is two claims, not one long verb phrase.
* **The chooser's readings use them.** Where two plain claims are grouped, a reading says "both A and B" or "either A or B"; a list, or a claim set apart from the rest, is numbered -- "(1) If Bob sings, then both Mary dances and Ann runs, and (2) Tom walks" -- with (i), (ii) inside a numbered list; brackets stay only where English has no grouping word (around an "iff", or the reach of "necessarily" or of a belief). A "not" in a verb phrase is offered as whole sentences, "Poe is not either black or white" and "Poe is either not black or white" (it had been two fragments, which could not be written into the box). "It is not the case that P if Q" offers "It is not the case that if Q, then P". Every reading can still be written into the box and reads back as itself.
* **Conditions together, given one by one.** "If Q and imagination is a non-physical event, then R", with "Q" and "Imagination is a non-physical event" as premises, was not certified: the reader takes "a non-physical event" as two claims (not physical; an event), so the condition had three conjuncts and the premises two. Modus ponens with the conditions together now takes a premise that is itself a conjunction as a run of the conjuncts, in its own order, as conjunction introduction already did. In another order ("small and black" for "black and small") it is still not certified.
* **Condition lists.** "If A and B and C, then D", "If A, and if B, and if C, then D" and "If A, B, and C, then D" now all certify with A, B and C given. The first and the last failed when a clause had a slip of agreement ("Conscious mental occurrences causes physical effects E"), which did not look like a clause and was glued to the one before it; a plural subject of up to four words and a verb is now a clause, "of" in the subject still making a noun phrase ("a series of lights"). The second was read as two conditionals side by side, the first ending "…, and if B": a consequent does not begin with "and", "or" or "if". Clauses in a comma list are a clause too, so "Mary dances, Ann runs, Tom walks, and Sue swims" is four claims (with four it had been one predication of Mary).
* **"Given that" is flagged, and asks.** It may give a reason, as "because" does, or a condition, as "if" does, and the words do not always say which: the box offers "Because P, Q" (which the inference-word flag then asks to split into two boxes) and "If P, then Q"; after its claim, "Q because P" and "Q if P".
* **A letter after a plural is a shorthand.** "Physical effects E are fully caused by purely physical events" had been about one thing named "physical effects E", so with "All physical effects are fully caused by purely physical events" and "Physical effects E is a physical effect" -- a premise as empty as "x = x" -- it was certified by universal modus ponens, though the universal only restates it. A capital letter after a plural noun (at the start, or after a determiner or a known adjective) is now read as a shorthand for the phrase, and the box says so: the claim is about physical effects. From the universal alone the step is flagged -- read with "all", it is the same claim. "Bob sees E", "The mind causes E" and "the students A and B" keep their letters; "the ravens" is read as before.
* **The checker's own words agree in number.** A case it asks for or supplies of a plural term reads "The ravens are ravens", not "The ravens is a raven"; and a reading's words take the box's capitals for names only ("all physical effects", not "all Physical effects", where the box began "Physical effects ...").
* **The Logic panel folds from a button that looks like one** -- the chevron beside "Logic" in the Evaluation Overview, now outlined, with a tooltip saying "Collapse the Logic panel" or "Expand the Logic panel". The panel remembers which it was.

### September 24, later: inference words flagged, numbered lists (r27.44)

* **A box with an inference word is flagged, and no step with it is certified.** A box holds one claim: its reasons are the boxes below it, what it is a reason for is the box above. So "because", "since", "therefore", "thus", "hence", "so" and their like either put a parent and a child in one node or make a premise sound established. The step's tag names the word -- "✗ “because” in a box" -- and says what to do:
  * *A reason inside the box* -- "because", "since", "seeing that", "inasmuch as", "on the grounds that", "the reason is that", "as a result of", "∵": "put “it rains” in a box of its own under “The ground is wet”".
  * *A whole inference* -- a conclusion word between two clauses ("It rains, so the ground is wet"; "It rains; therefore the ground is wet"; "P ∴ Q"): "put “It rains” in a box of its own under “the ground is wet”".
  * *A claim that says it was inferred* -- "Therefore, the soul is immortal", "The soul is therefore immortal", "It follows that ...", "In conclusion, ...", "As a result, ...", "Hence ...": what it follows from is the boxes below it, so the word says nothing the check can use, and in a premise it makes the claim sound established: leave it out. (The reader had silently dropped a leading "therefore", "so" or "it follows that", and read "in conclusion" as a word that adds nothing.)
  * Not flagged: words inside quotation marks, which are mentioned ('the argument "P because Q" is invalid'); "since" of time ("since 1990", "ever since", "since the war"); "so long as", "so that", "so is Fido", "so far", "if so"; "thus far"; "accordingly" of manner ("Bob acted accordingly"); and phrases that do not begin a clause -- "it is not warranted to conclude that P", "there is no reason to conclude that P" are weak objections, not conclusions. "Given that" keeps its own flag, which offers the reading "if".
  * Such a box gets no "✓ AXIOM" tag, and Derive Parent derives nothing from it; it says why.
* **Lists of three or more after "then" and "iff" stay flagged, and the user chooses** -- now among three readings, each written as a numbered list: the whole list ("If P, then (1) A, (2) B, and (3) C"), a list whose first item is the conditional ("(1) If P, then A, (2) B, and (3) C"), or all but the last ("(1) If P, then (A and B) and (2) C"). "S knows that p iff S believes that p, p is true, and S is justified" asks two things at once -- whether "knows that" takes in the "iff", and which list follows it -- and one choice among four readings now settles both.
* **Numbered lists.** Numbering says where a list begins: "(1) A, (2) B, and (3) C", "(i) ...", "(a) ...", "1) ...". The list is one part of the sentence at the place its numbering begins, and each item is one claim, read on its own (so "(1) S believes that p" does not take in "(2) p is true"). A list after "if" ends at its "then": "If (1) A, (2) B, and (3) C, then D". The numbering must start at 1, i or a and go on in order, each item must be a clause, and "and" and "or" may not be mixed. The chooser writes its numbered readings into the box in the same form.
* **Numbers in brackets that make no list refer to other claims**: "(1) and (2) entail (3)", "Premise (1) is false" are read as one claim, and say so. The first had been read as the claims "1" and "(2) entail (3)", and gave the second on its own.
* **Bracketed claims joined are read as a junction first** ("(S believes that p), (p is true), and (S is justified)"): the belief reader had taken the whole as one belief. And "(A), (B)" -- bracketed claims in a list -- counts as a clause, as "A, B" does.

### September 24: "iff" with its scope, brackets that group, very long boxes (r27.43)

* **"If and only if" is read with its scope.** The reader had split a sentence at its first "iff", wherever it stood, and read the rest as it came. It now finds the connective at the top of the sentence only, and where the sentence has another connective too, the words settle which takes in which or the box is flagged with each reading:
  * *Settled by the words.* "P iff Q, and Q iff R" is two biconditionals -- it had been read "P iff ((Q and Q) iff R)", which with "not Q" and "not R" certified "P". "If P iff Q, then R" has the biconditional as its condition (it had been two nonsense claims); "If and only if P, Q" is "Q if and only if P"; "(P iff Q) iff R" groups as bracketed. "P iff Q and R" keeps "Q and R" together, as "if P, then Q and R" does.
  * *Flagged, each reading offered.* A run -- "P iff Q iff R" says that each is equivalent to the next (as in mathematics), or groups them, "P iff (Q iff R)", and the two say different things; "P iff Q and R iff S" may also be two. A condition in front with the "iff" after it ("if P, then Q iff R"). "Necessarily", "probably", "according to Bob", "it has not been shown that" or somebody's belief in front ("Bob believes that P iff Q"): the whole biconditional, or its first side. An "and" or "or" after a comma ("P iff Q, and R"), as a conditional's is. An "if" or "unless" on either side ("P iff Q if R").
  * *Not flagged:* a denial in front. "It is not the case that P iff Q" may deny the whole or its first side, but not-(P iff Q) is (not-P) iff Q, so either reading says the same; it keeps its old one.
  * So "S knows that p iff S believes that p, p is true, and S is justified" is now flagged -- whether "knows that" takes in the "iff" is a question the words leave open -- and the chooser writes it "(S knows that p) iff S believes that p, p is true, and S is justified".
* **Brackets group in English as they do in symbols.** The reader found connectives in a copy of the sentence with its brackets blanked to spaces, and its searches took those spaces as part of the gap around a connective. So "if Bob sings, then (Mary dances and Ann runs)" lost its consequent and was not read; "(P or Q) and R", "either (P and Q) or R" and the chooser's own "(if P, then Q), and R" were not read; "(Bob sings) and (Mary dances)" was a claim about "(bob". Several readers also matched their connective in the raw words, so "(P) and (God exists if and only if God exists)" was cut at the "only if" inside the bracket. The blank is now a character no search takes for a space, every connective is found at the top level, and a bracketed part is one clause. A bracketed fuzzer (random "and", "or", "not", "if", "iff" over English clauses, every compound part bracketed) reads 20,000 sentences as they say, and of 20,000 steps shaped like rules and fallacies, with brackets inside, certifies 12,122 -- every rule instance -- and nothing invalid. Quoted clauses joined by connectives ("“Bob sings” or “Mary dances”") are read as the clauses joined.
* **Conditionals side by side, however many.** "If it rains, then the ground is wet, and if it snows, then the roads are icy, and if it hails, then the crops fail" had been read with "it snows then the roads" as a subject: two conditionals were taken apart, three were not.
* **"Because" and "since" anywhere make the whole sentence one claim.** "P iff Q because R" and "if P, then Q because R" had been split first, leaving only the part with "because" unread -- under a note that said the sentence was not read. "So is Fido" is still a clause cut short, not an inference. (Since r27.44 such a box is also flagged, and no step with it is certified: see above.)
* **A scope flag stays in its clause.** "Poe is not white and each raven is white" was flagged as a "not ... each" ambiguity -- the "not" of one conjunct with the "each" of the other -- and "it is not the case that each owl is white" as one too, though a sentential denial is not ambiguous. And after a relative clause, "or everything is an owl" is a claim of its own ("there is a crow that is not black or everything is an owl"), as "or Bob sings" was; "a crow that the owl saw or the bird heard" still continues the "that".
* **The dilemmas give their literal instances.** "Either the ground is wet or the ground is wet" from "it rains or it snows" and a conditional from each to "the ground is wet" is constructive dilemma (proof by cases also gives "the ground is wet"); "either it does not rain or it does not rain" is destructive dilemma where both conditionals begin "if it rains".
* **Every reading the chooser offers can be written into the box.** Its words had kept the reader's mark on a name ("There is a raven that Poe does not love" was offered with an invisible mark before "Poe"), and "(none)" after "does not love any raven"; bracketed readings of "necessarily" and "believes that" did not read back as themselves. All the flagged constructions now round-trip.
* **Very long boxes.** A box too long or involved to take apart -- more than 400 parts, or more than 600 part-readings to try -- is read as one claim, matched as written, and says so: "this box is too long for the check to take apart ... split it into boxes to check its steps". Within one sentence each part is read once (the reader had re-read the same words by one route and then another: twelve conditionals took 15,627 readings, and a run of thirty-two "iff"s filled the page's memory). A step whose boxes run past 1,500 characters gets no near-miss hints, which re-run the check under looser matching; certification is unchanged. Realistic sentences take one to forty part-readings, and a thousand-character paragraph about fifty milliseconds.

### September 22: the basis and its extensions, one rule per step, scope flagged, misreadings fixed

* **The basis is Hilbert's** (September 22). Eight axiom schemas, every universal closure of them, and one rule:

  | | schema | | schema |
  |---|---|---|---|
  | H1 | A → (B → A) | Q1 | ∀x A → A[t/x] |
  | H2 | (A → (B → C)) → ((A → B) → (A → C)) | Q2 | ∀x (A → B) → (∀x A → ∀x B) |
  | H3 | ¬¬A → A | Q3 | A → ∀x A, x not free in A |
  | E1 | t = t | E2 | t = s → (A → A′), A atomic |

  The other connectives are abbreviations, and a map writes them as themselves, so what they abbreviate is an axiom too, both ways round: "¬A" is "A → ⊥", "A ∧ B" is "¬(A → ¬B)", "A ∨ B" is "¬A → B", "A ↔ B" is "(A → B) ∧ (B → A)", "∃x A" is "¬∀x ¬A". **The one rule is modus ponens.**

  Every rule the check offers -- conjunction introduction and elimination, the dilemma, reductio, hypothetical syllogism, exportation, universal elimination, existential introduction and elimination, the identity rules -- is a step in the **Intro and elimination** group, on by default, and each is derived from the axioms: Kleene's ten axioms, `⊥ → A`, `A → A`, both ↔ rules, `A(t) → ∃x A`, and identity's symmetry, transitivity and compound substitution, 5,625 lines in all, every line checked in the app (`logic-r27-hilbert-test.js`). A supposition is discharged by the deduction theorem, which H1 and H2 give; a map still holds none.

  **Rule instances**, on by default, keep the uncurried conditionals a map is used to: "(A ∧ ¬A) → ⊥" states Contradiction's step, "((A → B) ∧ A) → B" modus ponens'. The axioms themselves are curried, as Hilbert's are -- that is what lets modus ponens be the only rule -- and a box that matches one is tagged "✓ AXIOM".
* **Pronouns** (September 23, a reported bug; r27.34 for the rest). "When Mary exits the room and sees a ripe red tomato, she learns a new fact about the sensation of seeing red" was flagged ambiguous for "she", which held back every step it appeared in. Two things changed:
  * **"he", "she", "him", "his" and "her" take the one name their own claim gives.** "Poe wrote a poem and his raven is black" is about Poe's raven; "Mary studied color and her knowledge is complete" about Mary's knowledge. Only that claim counts -- a name in another box never supplies a referent -- and the name must come first. With two names ("Mary told Alice she was late") the pronoun is left as written and flagged, as before. Where the pronoun is the object of the name's own clause it is somebody else -- English would say "herself" there -- so "Bob praised her" is left as written and flagged; across a clause boundary the two may be one, as in "Mary left because the dog bit her". "Mary's dog barked and she ran" names Mary, not "Mary's", and "it bit her again" reads "her" as the one bitten, since an adverb is not something owned. Two genders of pronoun are two people, and a claim that gives one name cannot say which of them it names: "Mary said he loves her" is left as written, while "He left and Mary arrived and she smiled" still reads "she". An object pronoun is measured from the last reading of the name, not only from the name: "Mary left and then she hurt her" leaves "her" alone, since the one who hurt is Mary already, while "Mary is a doctor and her patients trust her" reads both, a possessive being no such reading. And a pronoun may come first where the claim opens with a clause that waits for its main one -- "Before she left, Mary called", "When she exits the room, Mary learns a new fact" -- though nowhere else: "She met Mary" is still left as written.

  **Not inside what somebody believes, says or knows** (r27.38). "Mary believes that she is late" is no longer read as "Mary believes that Mary is late": the "she" may be Mary as she thinks of herself, and she can believe the one without the other -- Castañeda's "she*", Perry's shopper with the torn sack. In a report of what was said, the pronoun may not be Mary at all. So a pronoun after "believes", "thinks", "says", "hopes", "doubts" and the like, or after "knows that", "learns that", "sees that", "told Bob that", is kept as written, and the clause is matched as written, like any clause the reader keeps whole -- which also means the box is no longer flagged for it ("Bob believes that it rains" used to be). A pronoun outside such a clause still reads: "When Mary exits the room, she learns a new fact" is about Mary.

  **Why a pronoun is read at all.** Gender is never consulted, which is what makes this safe where names do not follow it: a gender-neutral name, or a name used outside its usual gender, is read exactly as any other. What the reading rests on is the node: a pronoun must find its referent among the words of its own box, there must be exactly one name to find, and the pronouns that look for it must want the same person. Where any of that fails -- no name, two names, two genders, or a place where English would have said "herself" -- nothing is read and the box is flagged as before. And the reading is never silent: the box says which name was used, so a wrong one can be seen and the name written out instead. The reading says what it did: *"she" is read as "Mary", the one name this claim gives*, so a wrong guess is visible. So "Mary sings and she dances" gives "Mary dances" by conjunction elimination, and a premise saying "she" matches a condition saying "Mary".
  * **A pronoun inside a claim the reader leaves whole no longer flags it.** Nothing looks inside such a claim -- it is matched as written -- so the pronoun settles nothing. A pronoun the reading does depend on, the subject of a predication ("She is happy") or an object in one, is still flagged. "They" is left alone throughout: the check's own wordings use it ("given A and B, they do not establish C").
* **Pairs of negations inside a rule instance** (September 23). While double-negation replacement is on, a conditional that states a rule's step up to pairs of negations states that step: "¬¬(P ∧ Q) → P" and "(P ∧ Q) → ¬¬P" are conjunction elimination's, "((A → B) ∧ ¬¬A) → B" modus ponens'. The explanation says a pair was taken out or put in. Switched off, the conditional must state the step exactly. A restatement ("P → P") is still no instance, and order is still content: "¬(P ∨ ¬P) → (P ∧ ¬P)" is a commutation beyond De Morgan's.
* **Names with capitals inside them** (r27.42). "H2O", "DNA", "McDonald" and "Au" are names on the right of "is" as elsewhere, so "Water is H2O" is an identity: with "Water is wet" it gives "H2O is wet" -- though still not "Necessarily, H2O is wet" from "Necessarily, water is wet". The note names each side as the box writes it ("H2O", "Dr. Jekyll"). A capitalized name with "the" in front ("the Evening Star") is still a description, as the rule for descriptions says.
* **Derive Parent reaches what the check certifies** (r27.41). It now takes a case spread over several premises ("every raven that sings is black", "Fido is a raven", "Fido sings" give "Fido is black" -- before, only a case in one box), the quantifier-bound "it", one alternative of a kind, and substitution of equivalents ("Bob runs if and only if Mary runs" and "Bob runs and Ann sings" give "Mary runs and Ann sings"). It still derives nothing from an ambiguous box.
* **Names of more than one word** (r27.40). "Clark Kent", "Mark Twain", "Samuel Clemens" and "John Stuart Mill" are each one name: as the subject of a verb ("Clark Kent wears glasses" was not read at all), on either side of an identity ("Clark Kent is Superman", "Superman is Clark Kent", "Mark Twain is the same person as Samuel Clemens"), in either place of a relation ("Lois loves Clark Kent" gives "Lois loves Superman"), and for a pronoun to take ("Clark Kent is tired and he is late"). So "Clark Kent is Superman" and "Clark Kent wears glasses" give "Superman wears glasses", while "Lois believes that Clark Kent is a reporter" still gives nothing of Superman. A part of a name is not the name ("Kent wears glasses" gives nothing), a common word before a name is no part of it ("Today Mary sings"), and the last word of a name keeps its letters -- "Clemens" had been read as the plural of "clemen", and in "Samuel Clemens wrote a novel" as a verb. A capitalized plural of a kind of people is still a plural ("All Greeks are mortal"). A title or an initial with a full stop is part of the name too (r27.41): "Dr. Jekyll is Mr. Hyde" and "Dr. Jekyll is a doctor" give "Mr. Hyde is a doctor"; "J. S. Mill", "St. Augustine", "Martin Luther King Jr." are each one name, and a pronoun takes the whole of one. The full stop ends no sentence there (Dr., Mr., Mrs., Ms., St., Prof., Rev., Jr., Sr. and the like, and a single capital), and it is kept in the words the checker writes back. A step that uses part of a name an identity gives whole asks about it -- *Did you mean ‘Dr. Jekyll’ where it says ‘Jekyll’? The identity is about Dr. Jekyll; if Jekyll is someone else, it says nothing about them.* -- since "Jekyll" may be another Jekyll.
* **A universal short of its case says what is missing** (r27.39). "Every raven is black" and nothing else, with "Fido is black" to show: the step explains *"Every raven is black" would give this once it is shown that ‘Fido is a raven’*. So with "Every raven is black if it sings" and "Fido is a raven" (‘Fido sings’ is missing), and with a kind whose alternatives a premise does not supply (‘Tweety is black or white’).
* **"Only Bob runs" and "even if" are flagged, with their readings** (r27.39, asked for). Each has two readings in a live dispute, and the box is now marked ambiguous and says what they are:
  * "Only Bob runs": *everything that runs is Bob*, or *Bob runs, and everything that runs is Bob* -- whether "only" asserts, presupposes or merely implicates its prejacent is Horn's question;
  * "Even if Mary runs, Bob runs" (or "Bob runs even if Mary runs"): *Bob runs, and if Mary runs, then Bob runs* -- the concessive reading most accounts give -- or *if Mary runs, then Bob runs*.

  A step that needs one of the readings says so: *Read as "Bob runs, and everything that runs is Bob", the step follows by conjunction elimination.* Until a reading is chosen the box derives nothing.

  **Choosing a reading** (r27.39, asked for). Click the step's **? AMBIGUOUS** tag: a small panel names the box and what is ambiguous in it, lists its readings written out as sentences -- the one the step needs says *the step follows by ...* -- and **Rewrite the box this way** replaces the box's words with the reading you pick, so the map says what it means; undo puts the old words back. It works for every ambiguity the checker raises, not only these two ("All ravens are not white" offers *No ravens are white* and *Not all ravens are white*). A reading the checker would not read back as itself cannot be written in; the panel says to put it in your own words. In review mode, or on a map shared read-only, the readings are shown but nothing is written. **Every step...** at the bottom opens the list of steps, which is what the tag used to do.

  To make the concessive reading writable, "Bob runs, and if Mary runs, then Bob runs" is now read as a claim and a conditional joined -- before, the conditional was taken as the end of the first claim's verb phrase.
* **"Anyone" in the object's place, and "everyone who ..."** (r27.38). "Bob loves anyone" and "Mary is a person" give "Bob loves Mary"; so do "Bob loves everyone who sings", "Mary is a person" and "Mary sings", and "Bob loves everything that sings" with "Fido sings". Before, only "every raven" and "everyone" were read there -- in the subject's place all of these already worked. "Anyone" is "everyone" only in a plain clause: after a denial ("does not love anyone") it is "someone", read as before, and in a condition ("if Bob loves anyone") it is not taken as universal. No existential import: "Bob loves anyone" does not give "Bob loves someone". And a quantifier word is no longer treated as a name when a sentence is put into symbols ("Bob loves anyone" had been read as a relation between Bob and something called "anyone"; nothing unsound followed from it, but the reading was wrong).
* **"Just in case" says so** (r27.38). "P just in case Q" is read as "P if and only if Q", its sense in philosophy, and the box now says so -- in everyday English it is a precaution ("bring an umbrella just in case it rains"), which says no such thing.
* **A description says so** (r27.37, asked for). "Ada is the winner", "Hesperus is the evening star", "Water is the liquid that fills the oceans": the box now says *"the winner" is a description, not a second name: this says what Ada is, so nothing said of Ada is carried over to it, or back*. Nothing about the checking changed -- a description never was a term here, and the identity rules never reached it -- but the silence was easy to mistake for an oversight. "Ada is the F" is covered too, where the reader keeps only the noun.

  Why it stays that way: a description is not a singular term. On Russell's reading "a = ιxF(x)" says that exactly one thing is F and a is it, so swapping one for the other is not identity's business but a definitional expansion -- and the expansion has a scope, which the words of one box do not settle. Nor is this only a matter of opaque contexts: since a description may fail to denote, even a denial divides the readings ("the king of France is not bald" is true if the quantifier goes inside the denial and false if it goes outside). A map that wants the Russellian conclusion can write the expansion out, and the basis takes it from there with ordinary identity substitution -- in a few boxes rather than one, which puts the scope decision where a reader can object to it. An ι shorthand, if it is ever wanted, belongs with the modal packages, as an expansion with an explicit scope marker rather than as a substitution rule.

  Identity locutions are untouched: "Ada is the same person as Bea" is still an identity, and "Poe is Edgar" still reads as one.
* **A pronoun the quantifier binds** (r27.36, asked for). "Every raven is black if it sings" and "If a raven sings, it is black" both say what "every raven that sings is black" says, and the checker now reads them that way: with "Fido is a raven" and "Fido sings" they give "Fido is black" by universal modus ponens. So do "everything is black if it is a raven", "no raven is black if it sings" and "every bird is happy if it sings or dances". Before, the pronoun had no referent the checker would accept and the box took part in nothing. The reading is shown: *"it" is read as what the quantifier speaks of: this says what "every raven that sings is black" says*.

  Three things it is not. The "it" of "it rains", "it is cold", "it seems that ..." stands for nothing, and those are left as conditionals -- the same list that already guarded "if something is a raven, then it is black". "Some raven is black if it sings" says something weaker than a universal, so it is not read this way; the determiner must be one that speaks of each such thing ("every", "each", "all", "any", "no", "everything", and in a condition "a", "an", "any", "something"). And a whole claim in the condition binds nothing: "if every raven sings, it is black" is left alone.
* **A restrictor that offers alternatives** (r27.36, asked for). "Every bird that is black or white is happy", with "Tweety is a bird" and "Tweety is black or white", gives "Tweety is happy" -- the relative clause's "or" is now read of an adjective as it always was of a verb ("that sings or dances"). One alternative on its own is enough (r27.39, asked for): "Every bird that is black or white is happy", "Tweety is a bird" and "Tweety is black" give "Tweety is happy" in one step. That is the same allowance the rule has always made for a list -- "every bird that sings and dances" is shown of Tweety by "Tweety sings" and "Tweety dances" in separate boxes -- made for alternatives: a part of the kind that offers alternatives is shown by any one of them. No switch is needed, since nothing about it depends on order or on anything contested. An alternative the kind does not offer shows nothing ("Tweety is red"). Both words at once leaves the grouping open ("that is black and old or white") and is not read.
* **Substitution of equivalents** (r27.36, asked for; a familiar step, on by default). A biconditional lets either side stand for the other inside another claim: "P if and only if Q" and "P and R" give "Q and R", and "R only if P" gives "R only if Q". It reaches only what the words lay open, which is what keeps Lois out of trouble: "Lois thinks that Clark is not Superman" is a claim the checker keeps whole, so nothing is put into it, and she is not made to think that Superman is not Superman. Nor is a counterfactual's supposition rewritten, where a claim with the same truth value is not the same supposition.

  For the same reason a name no longer goes into a modal predicate: "Ada might be tall", "must be tall", "could have been tall", "would be tall" keep the name they were given, as "is necessarily tall" already did. Names are rigid, so Kripke would allow the substitution; the checker refuses it because English "might" is also read of how things are said ("the teacher of Alexander might not have been the teacher of Alexander"), and because it cannot tell which reading a box intends. Say the word if you would rather have the Kripkean rule as a switch.
* **Instances up to the replacements** (r27.35, asked for). A step applies one rule, so a conditional that needs a rule *and then* a replacement states neither: "¬(P ∨ ¬P) → (P ∧ ¬P)" is De Morgan's and a commutation, and by default it needs support. Switch on **instances up to the replacements** (under *Extra rule instances*) and the replacements that are on may be taken on the way: that conditional is then De Morgan's, so is "¬(P ∧ Q) → (¬Q ∨ ¬P)", and "((P ∧ Q) ∧ R) → (R ∧ (Q ∧ P))" is commutation. The explanation says the order or grouping was changed. Only what the replacements allow: with commutation switched off the order is content again, and nothing invalid follows -- "(P ∨ Q) → (Q ∧ P)" and "¬(P ∨ Q) → (¬P ∨ ¬Q)" stay out, as does a restatement.
* **"Poe is Edgar" is an identity** (September 23). "Is" and a name, rather than "is" and a property: so identity symmetry, transitivity and substitution reach it, as they always did "a = b". The reader still builds it as a predication, so "every raven other than Fido" is still matched by "Bob is not Fido".

  Capitalized and still no name: what somebody is of a nation, a faith, a party, a school or a period. "Bob is Greek", "Bob is Bavarian", "Bob is Republican", "Bob is Martian" and "Bob is Portuguese" say what Bob is like, so none of them gives "Republican is tall" from "Bob is tall"; the endings *-ist* and *-ese* belong to no given name and are taken as well. "Poe is a raven" keeps its article and stays a predication. No list of words can be complete, so the reading says what it did: *"Edgar" is read as a name: this says Poe and Edgar are one thing, not what Poe is like*.

  **A name goes into what is said of a thing, whatever the words are.** "Poe is Edgar" and "Poe sings" give "Edgar sings", as do "Poe wrote a poem", "Poe did not sing" and "Poe wants a raven" -- before, only a property the check had parsed into symbols went through. What is said of the *name* does not: "Poe has four letters", "Poe rhymes with doe", "Poe was believed to be dead" and "Poe has been called Eddy" keep the name they were given, since Giorgione is so called because of his size and Barbarelli is not. The one who believes is not read through what is believed: "Bob is Robert" and "Bob believes that Mary is happy" give "Robert believes that Mary is happy", while "Bob believes that Poe is a poet" does not give it of Edgar.

  The name goes into the other place of an open relation as well: "Mary is taller than Poe", "Mary admires Poe" and "Mary is a friend of Poe" are about Edgar as much. Not where what is wanted may be wanted under a name -- "Mary worships Zeus", "is afraid of Zeus", "looks for Zeus", "wants Zeus" -- nor into a clause of its own, which says how somebody put it ("Mary said that Poe sings", "heard that Poe sings"). The check's own lists of intensional verbs and attitude adjectives draw that line. What is necessary or possible of a thing, and what is so in a story, keep their name too ("Ada is necessarily tall", "Ada is a fictional character"). Derive Parent offers the substitution in the map's own words.
* **A rule instance follows the rules that are on** (September 23). A conditional that states a step needs no support while that step's rule is switched on: "¬(P ∨ ¬P) → (¬P ∧ ¬¬P)" states De Morgan's, "((P ∨ Q) ∧ ¬P) → Q" disjunctive syllogism's. Before, only the core steps counted. Switch the rule off and the conditional needs support again. Two license nothing: tautological consequence, which would make every tautology need no support, and a claim restated, which applies no rule.
* **Two dilemmas, named apart** (September 23). "A or B", "if A then C", "if B then C" give C: that is **proof by cases**, which is what a map has in place of ∨ elimination, and it is a core step. "If A then B", "if C then D", "A or C" give "B or D": that is the **constructive dilemma** proper, a familiar step. The names now match the textbooks, as do **double-negation elimination** ("¬¬A gives A") and **double-negation replacement** (a pair added or removed at any depth) -- "negation elimination" belongs to deriving ⊥ from A and ¬A.
* **One reductio.** The basis takes the form with two conditionals: a claim that implies both something and its denial is false. Its other forms are familiar steps, each switchable on its own: **negation introduction** ("if A, then ⊥" gives "not A"), **indirect proof** ("if not A, then ⊥" gives A) and **consequentia mirabilis** ("if A, then not A" gives "not A"). They are derivable from the basis one -- "(A → ⊥) → ¬A" takes nine lines -- but not the other way round: the ⊥ form never uses its condition twice, and a map has no subproof in which to. In Łukasiewicz's three values every other basis rule holds while the two-conditional form fails, which is the same reason absorption fails there.
* **One rule per step, with nothing done silently.**
  * **Rule instances.** A rule instance is a conditional whose antecedent is the rule's premises, conjoined, and whose consequent is the rule's conclusion. "(A ∧ ¬A) → ⊥" is Contradiction's instance. "A → (¬A → ⊥)" is none: that form is exportation's work. Only the basis gives rule instances.
  * **Closures.** "∀x (B(x) → ∃y B(y))" is the closure of the instance "B(a) → ∃y B(y)", for a name found nowhere else. It is marked as a closure, not as an instance of the rule.
  * **Conditionals.** A conditional is read by its written main condition. "If A, and if B, then C" is "if A, then if B, then C". Modus ponens discharges one condition, the first; discharging the second first takes commutation too. Modus tollens, hypothetical syllogism, reductio and the dilemmas read each conditional the same way.
  * **Several conditions at once.** "If A, and if B, then C" says what "if A and B, then C" says (exportation), and the familiar step **modus ponens, conditions together** (on by default) takes them that way: give the conditions one by one, or give the conjuncts of a single "and" condition, and the step is one. Switched off, each condition takes its own modus ponens, and a conjunction its own conjunction introduction. Rule instances stay with the basis either way: "((A → B) ∧ A) → B" is one, "((A → (B → C)) ∧ A ∧ B) → C" is not.
  * **Biconditionals.** A biconditional is its own claim. "P ↔ Q" is not "(P → Q) ∧ (Q → P)"; material equivalence takes the one to the other, and conjunction elimination does not apply to a biconditional.
  * **Quantified denials in symbols.** In symbols, a quantified claim is denied as written. "¬∀x F(x)" is not "∃x ¬F(x)"; quantifier negation takes the one to the other, in one named step, as it does for "not all ravens are black" and "some raven is not black".
  * **Quantifier distribution and the vacuous quantifier** apply, in the basis, to a whole formula, and in their ∀ forms only: "∀x (A → B)" gives "∀x A → ∀x B" (Enderton's third axiom), and P gives "∀x P" (his fourth). Their ∃ forms -- "∃x A → ∃x B", and "∃x P" gives P -- follow from existential elimination, and, with their use inside a formula, are the extensions "quantifier distribution, anywhere" and "vacuous quantifier, anywhere" (both on by default).
* **Extensions.** Every other rule is derivable from the basis. The extensions come in groups that a map switches on and off in the Logic panel:
  * **Intro and elimination steps** (on): conjunction introduction and elimination, disjunction introduction, the constructive dilemma, both biconditional rules, reductio, ¬¬ elimination, Contradiction, explosion, universal elimination, existential introduction and elimination, the identity rules, hypothetical syllogism, exportation, quantifier distribution, the vacuous quantifier -- and rule instances. These were the basis until September 22; each is derived from the axioms now.
  * **Familiar steps** (on): modus ponens with its conditions together, modus tollens, disjunctive and conjunctive syllogism, the constructive and destructive dilemmas, resolution, absorption, negation introduction, indirect proof, consequentia mirabilis, universal modus ponens and tollens, the universal, existential and categorical syllogisms, subalternation, identity symmetry and transitivity, and predicate congruence.
  * **Replacement rules** (on): De Morgan, transposition, material implication and equivalence, negated conditional and biconditional, conversion, contraposition, and double-negation replacement (a pair of negations added or removed, at any depth). A rule's own result could always lose a pair, so "¬(P ∨ ¬P)" gives "¬P ∧ P" by De Morgan whatever that switch says; what the switch adds is putting a pair in, and taking one out on its own.
  * **Order and grouping** (on): commutation, association, idempotence, distribution, Boolean absorption ("A and (A or B)" is A) and the ⊥ laws ("A or ⊥" is A; "A and ⊥" is ⊥; "A and not A" is ⊥).
  * **Quantifier equivalences** (on): change of bound variable, quantifier negation, quantifier commutation, the rules of passage, and quantifier distribution and the vacuous quantifier, anywhere.
  * **Rules inside quantifiers** (on): a rule applied to what a quantifier says ("conjunction elimination under ∃").
  * **Negations anywhere** (off): double-negation elimination anywhere in a formula, in any positive even number.
  * **Extra rule instances** (off): "P → P", "P ∨ ¬P" and "not (P and not P)".
  * **Catch-all steps** (off): **tautological consequence** -- the conclusion true on every row of the truth table where the premises are, with every part that is not ∧ ∨ ¬ → ↔ ⊥ counted as a letter -- and **equivalence replacement**, one part swapped for a part that says the same by truth tables, at any depth. They are tried after every named rule, so a step that has a name keeps it. Together they cover every truth-functional step and every propositional equivalence, named or not.
* **Change of bound variable.** "∃x B(x)" and "∃y B(y)" are, in the end, one claim, and a map can show it. With change of bound variable on (the default), they are the same claim: a step from one to the other is certified by that rule, and "∃x B(x) → ∃y B(y)" is its rule instance. With it off, and whenever the basis alone is checked, bound variables are part of a formula, and the one is derived from the other.
* **The Logic panel** sits at the bottom of the Evaluation Overview and takes at most a third of it. It shows the base logic (Standard; intuitionistic and modal logics are listed for later), the basis, and the groups. Each group has a switch, and opening it shows a switch for each rule. The settings are saved with the map and shared with its collaborators; the newest change wins. They are settings, not edits: undo leaves them alone, so undoing one's own edit never reverts a collaborator's switch. Changing one re-checks the map.
* **Order and grouping are part of a claim.** "Alice sings and Bob dances" and "Bob dances and Alice sings" are different claims. So are "if P, and if Q, then R" and "if Q, and if P, then R", and "A and (B and C)" and "(A and B) and C". Commutation, association and idempotence make the one the other in one step. With them off, the long way still works: each part by conjunction elimination, then conjunction introduction in the new order.
* **Derivations from the basis alone**, with every extension off:
  * ¬¬A from A. "(A ∧ ¬A) → ⊥" is a rule instance (Contradiction). Exportation gives "A → (¬A → ⊥)", modus ponens "¬A → ⊥", and reductio "¬¬A".
  * ∃y B(y) from ∃x B(x), in three lines. "∀x (B(x) → ∃y B(y))" is the closure of an existential introduction instance; existential elimination detaches "∃y B(y)".
  * ∀y P(y) from ∀x P(x), in five lines. "∀y ((∀x P(x)) → P(y))" is the closure of a universal elimination instance; quantifier distribution gives "(∀y ∀x P(x)) → ∀y P(y)"; the vacuous quantifier takes the premise to "∀y ∀x P(x)"; modus ponens ends it. This is what the vacuous quantifier is for: it puts a premise that says nothing about y under a "∀y", where distribution can reach it.
  * ∀x (F → H) from ∀x (F → G) and ∀x (G → H), in ten lines. The steps are closures of a hypothetical syllogism instance and an exportation instance, then quantifier distribution and modus ponens.
  * P → P, in fourteen lines: "(P ∧ ¬P) → ⊥" (Contradiction), exportation, the derived "(¬P → ⊥) → ¬¬P", hypothetical syllogism, "¬¬P → P" (Negation Elimination), hypothetical syllogism.
  * P → (P ∧ P), in thirty-three lines, which is absorption's own work. "(P ∧ P) → (P ∧ P)" is proved as above; exportation gives "P → (P → (P ∧ P))"; and the reductio that joins two conditions -- supposing "P ∧ ¬(P ∧ P)" as a condition -- gives "P → (P ∧ P)".
  * P ∨ ¬P, in thirty-nine lines. With N for ¬(P ∨ ¬P), "N → ¬P", so "N → (P ∨ ¬P)" and "N → ¬N"; reductio gives ¬N, and Negation Elimination gives P ∨ ¬P (`logical-theorem-r27-test.js`).
* **Rules inside quantifiers, in English.** English claims have first-order forms, so a rule applies to what a quantifier says. For example:
  * "Some raven is black" gives "Something is black";
  * "Every raven is black" and "Every raven is old" give "Every raven is black and old";
  * "Every raven is a black bird" gives "Every raven is black";
  * "Some philosopher is wise" and "Every philosopher is a person" give "Some person is wise".

  "Everything is black" gives "Every raven is black" in two steps: disjunction introduction under ∀ ("Everything is a non-raven or black"), then material implication under ∀.
* **People, and things: no existential import.** "Everyone loves Fido" is "∀x (person(x) → x loves Fido)", true if there are no people, so it does not give "Someone loves Fido". The same holds of every kind: "Every raven is black" does not give "Some raven is black". With a person named it goes through: "Everyone loves Fido" and "Fido is a person" give "Fido loves Fido" (universal modus ponens), and "Fido is a person and Fido loves Fido" gives "Someone loves Fido". "Everything is black" gives "Something is black" only the standard way, through a name: "(∀x F(x)) → F(a)" (universal elimination) and "F(a) → ∃x F(x)" (existential introduction), hypothetical syllogism, modus ponens. The other way round, "everything" does give "everyone": "Everything is black" gives "Everyone is black" in the two steps that take it to "Every raven is black" -- disjunction introduction under ∀, then material implication. Where the predicate is a verb phrase ("Everything loves Fido"), the middle line ("Everything is a non-person or loves Fido") is not read as one predicate, so that route stops in English while it still works in symbols.
* **Exceptions.** "Every raven except Fido is black" (or "but Fido", "except for Fido", "everyone except Fido") is read "every raven other than Fido is black". So "Every raven except Fido is black", "Bob is a raven" and "Bob is not Fido" give "Bob is black". Von Fintel (1993) holds that it also says Fido is a raven and is not black; that reading is flagged and named.
* **Denials in the object.** "A raven that Poe does not love" and "every raven that Poe loves" are read with the object left open. "Every raven that Poe loves is black", "Fido is a raven" and "Poe loves Fido" give "Fido is black". Quantifier negation relates two pairs:
  * "Poe does not love every raven" and "There is a raven that Poe does not love";
  * "Poe loves no raven" and "There is no raven that Poe loves".
* **Verbs joined in a relative clause.** "Every bird that sings or dances is happy" is about each bird that sings or dances. With "Fido is a bird" and "Fido sings or dances" it gives "Fido is happy". Each side must be a single verb for the "or" to be split. In "every bird that loves ravens or crows" the "or" may join the objects, or join "loves ravens" with "crows" read as a verb, so that phrase is left whole.
* **"Person" is a kind** (soundness fix). "Every person that sings is happy" and "Fido sings" gave "Fido is happy", because "person" was read as "thing". The step now needs "Fido is a person", and "all who sing" is about persons.
* **Scope is flagged, not settled.** On September 21, "it is not the case that A and B" was read as denying all of it, which guessed the wide scope. Each of these is now flagged:
  * "It is not the case that A and B" (or "A or B") may deny all of it, or only A.
  * "It is not the case that Q if P" may deny the conditional, or only Q.
  * "Poe does not love each raven" may mean not every raven, or none.
  * "Poe does not love a raven" may mean that he loves none, or that there is one he does not love. The same holds after a modal ("Poe cannot beat a player"). "Poe does not love a single raven" says the first. A predicate noun is no object ("Poe is not a raven").
  * "Bob does not think that P" may mean that Bob has no such thought, or that he thinks it is not so. This covers think, believe, suppose, expect, imagine, reckon and feel.
  * "Poe does not love Fido and Bob" may mean not both, or neither.

  The flag names both readings and says which one would make the step follow. "Both", "either" and "neither" settle the scope: "it is not the case that both A and B". A flagged clause is left whole, so a step that holds of it whatever it means, such as modus tollens on it as it stands, is still certified.
* **What a denial in a word takes in** (soundness fix). A denial in a phrase's first word ("non-raven", "impossible") reached past an "and" or "or", and into a relative clause. "Everything is a non-raven or black" was read "nothing is a raven or black", and "a non-raven that is black" was read "not a raven that is black". Two invalid steps were certified as a result:
  * "Everything is a non-raven or black ⊢ Nothing is a raven or black";
  * "Every non-raven that is black is a crow; Fido is not a raven that is black ⊢ Fido is a crow".

  The denial now reaches as far as the word's own complement and no further: "impossible to know", "unaware of the danger", "a non-member of the club".
* **A junction after a relative clause** (soundness fix). "Everything that is a raven or black is a crow" was split at the "or" into "everything that is a raven" and "black is a crow". "Fido is a bird that is black or white" was read as "Fido is a black bird, or Fido is white". So "Black is a crow ⊢ Everything that is a raven or black is a crow" and "Fido is white ⊢ Fido is a bird that is black or white" were certified. Three rules now apply:
  * A quantifier phrase says something only with a verb after its relative clause.
  * A junction after an open relative clause joins claims only when what follows has a subject of its own.
  * "Or" after an open relative clause in a predicate is flagged, with both readings named.
* **"Or" and "and" in a predicate, said of one thing.** "Every raven is black or white" and "Fido is a raven" now give "Fido is black or white" by universal modus ponens. Universal elimination and universal modus tollens work the same way: "Fido is neither black nor white" gives "Fido is not a raven".
* **Tests.** `logic-r27-basis-test.js` checks all of the above, and the Logic panel. With every extension off, the first-order suite checks 24,413 lines of derivations of tautologies, sequents, closures and quantifier negation, each certified by one basis rule or a basis rule instance. On the final code, fuzzing found no unsound step and no misreading:
  * first-order: 20,000 steps and 825 rule instances;
  * symbolic: 120,000 steps and 20,000 rule instances;
  * English: 84,000 steps, and 12,000 more with a known outcome;
  * Derive Parent: 902 premise groups, and none of its 398 conclusions is invalid;
  * the adversarial corpus: 143 of 143 cases as expected.

### September 21: qualifiers, positions, quantified objects, adjectives, plurals, first-order coverage

* **Qualifiers are never dropped or folded into a subject.** Before this pass, "I think that Poe is a raven" and "All ravens are black" gave "I think that Poe is black" by universal modus ponens. "I think that Poe is black" gave "Something is black". The same was true of "probably", "it seems that", "supposedly", "allegedly" and "according to Bob". The reader now distinguishes:
  * **Probability hedges.** "Probably", "presumably", "likely", "it is likely that", "chances are", "there is a good chance that", "it might be that" and "in all likelihood" say that P's denial has not been established, as "perhaps" does. "Unlikely" says that P has not been. They serve as weak challenges.
  * **Possibility.** "Possibly" and "it is possible that" may be epistemic or about what could be, and are flagged.
  * **Speaker and frame words.** "Apparently", "allegedly", "clearly", "certainly", "usually" and "necessarily" in front, and phrases like "according to Bob", "in Hamlet", "in functionalism" and "on Kant's view", make the sentence one claim.
  * **Attitude verbs.** "Bob thinks (that) P", "it seems that P" and "Bob told Ann that P" say something of Bob or of "it". The thought is part of the predicate: "everyone thinks that P" and "Bob is a person" give "Bob thinks that P". An "and" inside what is thought is never split off; with a comma it is flagged.
  * **Possible conditions and contrasts.** "When", "given that", "in case", "while" and "only when" are flagged, not read as "if" or "and".
  * **Quotations.** Quotations that no reading takes up make the sentence one claim.
  * **One argument.** "The argument with premises “A” and “B” is unsound" is read as a claim about that argument; before, it was split at the "and".
* **Position.** A qualifier, frame or attitude stands for the same claim wherever it sits: "P, probably" is "probably P"; "P, according to Bob" is "according to Bob, P"; "P, Bob thinks" and "Poe, Bob thinks, is black" are "Bob thinks that P". Different words are still different claims ("likely" is not "probable"). `language-r27-qualifier-test.js` checks 165 phrasings in their classes. The scratch harness checked 410.
* **Quantifier words are logic.** "All ravens are black", "every raven is black", "each raven is black" and "whatever is a raven is black" are one claim, so modus ponens accepts one where the other is written. Terms keep their spelling and capitals. Different quantifiers ("some" against "all") stay different, and a generic ("Ravens are black") is still flagged. A step whose wordings differ by a denial ("not all ravens are black" / "some raven is not black") is still named quantifier negation.
* **Quantified objects.** Quantifier words inside a predicate are logic too. "Loves every raven", "loves all (the) ravens", "loves each raven", "loves each and every raven", "loves every single raven" and free-choice "loves any raven" are one predicate. "Loves some raven", "loves a raven" and "loves at least one raven" are another. "Everyone", "everybody", "all people" and "every person" are one, and so are "someone", "somebody", "some person" and "a person"; likewise the "-thing" words. These stay distinct:
  * "every" and "some";
  * "the ravens" and bare "ravens" (not "every raven");
  * "not every" and "no";
  * a verb that can take its object together ("gathered all the sheep", "outnumbers all the ravens"), which keeps "all": there it can mean all at once.

  Denials hold: "loves no raven" denies "loves some raven", and "does not love any raven" denies "loves a raven". A floating-quantifier misread was fixed: "Poe loves all ravens" had been read as "all Poes love ravens".
* **Objects as relations.** A quantified object gives its case, by the rules that give a subject's, with the case in the object's place:
  * universal modus ponens: "Poe loves every raven" and "Fido is a raven" give "Poe loves Fido"; "Poe loves no raven" and "Fido is a raven" give "Poe does not love Fido";
  * universal modus tollens: "Poe loves every raven" and "Poe does not love Fido" give "Fido is not a raven";
  * existential introduction: "Poe loves Fido and Fido is a raven" gives "Poe loves a raven" (the case goes in as one conjunction, as for a subject);
  * universal elimination: "Poe loves everything" gives "Poe loves Fido";
  * under a subject's quantifier: "Every philosopher loves every raven" and "Fido is a raven" give "Every philosopher loves Fido" (*universal modus ponens under ∀*), and likewise "no philosopher loves any raven" and "some philosopher loves every raven".

  This holds of a verb's object ("gives every raven a worm"), and of the object of "is" and a preposition ("is taller than", "is a friend of", "is loved by"). "Is afraid of all ravens" is now read as "is afraid of every raven". Derive Parent offers the case in the map's words ("Poe loves Fido").

  A relative clause is part of the kind. "Poe loves every raven that sings" and "Fido is a raven that sings" (or "Fido is a raven and Fido sings") give "Poe loves Fido". "Fido is a raven" alone does not, and "all ravens that sing are black" works the same way for a subject. After "to" and a verb that says the act was done ("manage", "happen", "bother", "dare", "remember", "get"), the object passes through: "Poe manages to love every raven" gives "Poe manages to love Fido".

  Where the case holds on one reading only, the step is flagged as ambiguous. The flag names the reading ("said of each raven there is") and says the step follows by universal modus ponens on it:
  * after a modal ("must love every raven": of each raven there is, it must be loved, or it must be that all ravens are?);
  * in the past or perfect ("fed every raven", "has read every book": the ravens then, or the ravens now?);
  * with a verb of wanting, seeking, fearing or depicting, or an adjective of attitude ("seeks every unicorn", "wants to meet every raven", "is afraid of every raven": the object may be taken under a description);
  * after a noun and "of" ("the mother of every raven": one mother of them all, or each raven's own?).

  Verbs of saying and believing with a that-clause ("Poe says every raven is black") are not read into, and the case is not given. The case is also not given after a denial ("does not love every raven"), with "almost" ("almost every raven") or with an exception ("every raven but Fido"), as these give no case on any reading.

  "Every philosopher loves a raven" is still flagged for its quantifier order (one raven for all, or one each?), as before.
* **Adjectives.** Following Kamp and Partee (1995) and Partee (2010), an adjective splits only when it says something of the thing itself (intersective). "Poe is a black raven" is "Poe is black and Poe is a raven". So is "Poe is a raven that is black": a relative clause always splits. The phrase gives each part by conjunction elimination and follows from them by conjunction introduction. A universal's subject or predicate is matched by its parts, so "all black ravens are birds" is "all ravens that are black are birds", and "every raven is a black bird" gives "Poe is a black bird" of a raven. The other kinds:
  * **Subsective.** "A good pianist" is a pianist, but may be good only as a pianist. This covers gradable words ("a small elephant"), relational ones ("a moral philosopher", "a criminal lawyer", "a Greek teacher"), traits of a doer ("a careful driver"), "true" of anything but a claim ("a true friend") and non-predicative words ("a total stranger", "the main reason"). The noun holds; the adjective alone is flagged.
  * **Privative and non-subsective.** For "a fake gun", "an alleged thief", "a former president", "a possible murderer" and "a false dilemma", neither the noun nor the adjective holds, and both are flagged.
  * **Materials.** "A stone lion" may be a likeness of a lion. It is treated as privative.
  * **Idioms.** "A black hole", "a white lie", "a red herring" and "a hot dog" are read whole, and flagged.
  * **Unknown words.** A word the lists do not know is read whole and flagged. Such words are often nouns: "a zombie argument", "a police dog".

  A flag names the reading that would make the step follow ("Read as “a pianist that is good”, the step follows by conjunction elimination"). The lists hold about 970 adjectives and 100 idioms. There are more non-intersective adjectives than any list holds, so an unknown word is flagged rather than split.
* **Adjective misreads fixed.**
  * "Poe is a non-black raven" was read as "Poe is not a black raven". "The argument is not a valid argument" was read as "The argument is an invalid argument". "All non-black ravens are albinos" was read as being about everything that is not a black raven. A denial word before a noun now denies the adjective only.
  * "Black ravens fly" was read as a thing called "black" that "ravens fly". "Some black ravens fly" and "Ravens are black and noisy birds" were misread in the same way. A known adjective now marks the noun phrase. "Evil exists" and "evil causes suffering" still have "evil" as the subject.
  * "A good and faithful servant" was read with "good" detached from "servant". Adjectives joined before one noun now say the noun once ("a black and white raven": black, white, and a raven).
  * A definite description ("Poe is the black raven") is not split, since uniqueness is more than "black and a raven". The past ("Poe was a black raven") is not split either, since "was black" and "was a raven" may be true at different times.
* **No "tautology" replacement rule.** Each direction of it is another rule:
  * P ∧ P gives P by conjunction elimination.
  * P, taken twice, gives P ∧ P by conjunction introduction.
  * P gives P ∨ P by disjunction introduction.
  * P ∨ P gives P by constructive dilemma on "P → P", taken twice.

  Since September 22, idempotence is a rule too, in the Order and grouping extension (on by default). The routes above are the basis's. "P → P" is not a rule instance. It is proved from the basis in six lines: "(P ∧ ¬P) → ⊥", exportation, "(¬P → ⊥) → ¬¬P", hypothetical syllogism, "¬¬P → P", hypothetical syllogism. "P ∨ ¬P" follows from it by material implication, a replacement rule; from the basis alone it takes 17 lines. The derivations still go through, line by line.
* **Absorption with a conjunction.** "If A, then B and C" now gives "if A, then A, B and C". The conjunction is read flat, as English lists are. The symbolic fuzzer had found this gap (seed 7). Split adjectives make it common: "if Poe is a raven, then Poe is a black bird".
* **Tests.** `language-r27-adjective-test.js` checks the splits and the flags, what stays apart, and the readings. It also runs a soundness fuzz: 2,000 steps shaped like the rules, judged by the same three meanings (split, noun and whole, whole). None of the 447 certified is invalid. `language-r27-qualifier-test.js` covers quantified objects.
* **Speed.** Normalized text and terms are cached, and the quoted-warrant patterns are built once and skipped when a sentence has no quotation. The wording-near-miss pass compares only claims that share enough words. The benchmark of 580 uncached steps went from 2.5 s to 1.0 s, and the slowest step from 119 ms to 49 ms.
* **Plurals.** Nouns ending in a vowel and -s (trees, horses, cases, ideas, photos, premises) did not singularize before this pass, so "All trees are plants" and "Oscar is a tree" did not certify. The -ze, -che and -o endings (sizes, caches, shoes) were also mishandled. The rules are now one set for reading and for writing conclusions, with short lists of exceptions:
  * singulars ending as plurals do (gas, atlas, herpes, cosmos);
  * plurals ending as singulars do (taxis, menus);
  * -che and -sse nouns (caches, posses);
  * -o nouns taking -es (mosquitoes);
  * the -sis family (prostheses).

  Verbs follow the same rules ("freezes" freeze, "aches" ache, "tiptoes" tiptoe, "goes" go). "Do" with an object is the verb, not the auxiliary: "Poe did not do the dishes" denies "Poe did the dishes".
* **Textbook forms.** These now read:
  * "only if P is Q" (inverted);
  * "P, otherwise Q";
  * "ravens are all black" (but not "the ravens are all black");
  * "the only Fs are Gs" and "Gs are the only Fs";
  * gerunds as propositions ("Poe's being a raven implies that Poe is black", "... is sufficient for Poe being black", "... is equivalent to ...");
  * "suppose P; then Q".
* **Wording.** A step that would follow if two claims were worded alike now says which words differ. The screenshot's case is covered: "Worded the same way each time, this would follow by modus ponens, but ‘... flashing lights can not produce consciousness’ and ‘... flashing lights and control circuitry can not produce consciousness’ differ: “and control circuitry” is in one and not the other."
* **Rules added.** Categorical syllogism (the fifteen valid moods, named by mood), conjunctive syllogism, biconditional introduction, identity introduction, vacuous quantifier, rules of passage, and quantifier distribution. Beyond those:
  * any rule under a shared quantifier;
  * quantified rule instances;
  * replacement inside quantifiers;
  * substitution into any first-order formula;
  * all four forms of quantifier negation.

  Conversion and contraposition now come before the propositional replacements, so they keep their names. See `COMPLETENESS-r27.md` for the completeness argument and the tests.

### September 20 follow-up

The new `language-r27-audit-test.js` checks actual inference recognition as well as parsing. It exercises front/trailing conditionals, necessary/sufficient condition direction, negation wrappers, contraction and quotation variants, epistemic phrase position, source-backed past alternatives, every imported noun's universal instance, and rejection of existential import.

* `P is sufficient for Q`, `P is a sufficient condition for Q`, and `A sufficient condition for Q is P` now work with proposition letters as well as quoted clauses. Necessary conditions reverse the direction; necessary-and-sufficient conditions retain both directions. Ordinary noun phrases such as `oxygen is necessary for life` are not treated as named propositions.
* `In the case that P, Q` and `Q in the case that P` share the conditional reading. `In case`, causal claims and reports of someone's supposition are not automatically equated with material implication.
* Delimited `P is untrue` and `P is not untrue` preserve their polarity. Matching now compares the operands of negation rather than requiring identical wording for the negation wrapper.
* Passive hedges such as `It cannot be established that P` and `That P cannot be established` match. This includes the registered passive verbs, contractions, `has yet to be ...`, `remains to be ...`, and unestablished/unproved/undetermined status forms. `We are unable/not able to establish that P` matches `We cannot establish that P`. Different speakers, `not yet shown` versus `cannot be shown`, and inability to rule out versus inability to conclude remain distinct.
* Conditional boundaries now respect parentheses and quotations, including British single quotation marks. A nested antecedent such as `If (it cannot be established that if P, then Q), then R` can be used in modus ponens. An ungrouped embedded conditional with ambiguous `then` attachment is flagged instead of silently split at the first `then`. This is a specific boundary repair, not a complete solution to English scope.
* Eight additional past-tense families are verified against the pinned verb snapshot: mislearn, misspell, outleap, overspill, plead, relearn, relight and rewake. Reviewed past alternatives also match in actual conditional inferences; present/perfect distinctions and participant names remain significant. All 281 automatically imported noun mappings are tested in universal modus ponens and for the absence of existential import.
* Four explicit dictionary-backed noun mappings supplement the snapshot: octopi→octopus, dwarves→dwarf, zeros→zero and zeroes→zero. Their individual source URLs are retained in `language-data/reviewed-variants.json`. The audit also checks 28 already-supported alternate or invariant plural forms. This does not settle which sense of a noun a user intends.
* Explosion now accepts a single `⊥` premise, in addition to a claim and its negation. The existing warrant assessment still rejects contradiction-based support. Biconditional introduction is already covered by conjunction introduction because the parser represents it as the two converse conditionals. Reductio is used by the explicit excluded-middle proof and is retained. No registered rule was removed, and no duplicate biconditional rule or unrestricted assumption-discharge rule was added.

References rechecked: [Ginger's irregular verbs](https://www.gingersoftware.com/content/grammar-rules/verbs/list-of-irregular-verbs), [the irregular-plurals source](https://github.com/sindresorhus/irregular-plurals/blob/main/irregular-plurals.json), [Cambridge's conditional expressions](https://dictionary.cambridge.org/uk/grammar/british-grammar/conditionals-other), and [forall x's basic classical rules](https://forallx.openlogicproject.org/html/Ch17.html). The licensed, pinned datasets remain the reproducible import sources; see `language-data/sources.json` for commits and hashes. No finite dictionary or suite covers all English expressions or disambiguates all word senses.

Negation-distribution policy: a named replacement may be followed by removal of any number of negation pairs anywhere in its resulting formula. Partial simplification on independent branches is allowed; introducing extra pairs is not. This applies to De Morgan, Negated Conditional, Negated Biconditional, transposition, material implication/equivalence, contraposition, and quantifier negation. The quantifier replacement preserves bindings and swaps universal/existential quantifiers; it does not also distribute the resulting negation through another connective in the same step. Opaque warrant reports are not rewritten internally.

For Negated Conditional, the expanded result of `~(P -> ~Q)` is `~~P & ~~Q`. All four choices that leave either or both pairs in place are accepted with the same label; adding four negations to P or Q is not. Negated Biconditional uses the exclusive-disjunction form `(P & ~Q) or (~P & Q)`, with the same optional pair-removal policy. Partial De Morgan simplifications work on longer conjunctions/disjunctions as well, without enumerating every combination in advance.

Negation Elimination is double negation elimination (September 21): `~~A` gives `A` when the two negations are the main connective, as a step and as a rule instance. It only removes. `~~~~P` gives `~~P`, not `P`; a pair inside a part (`~~P or Q`) is not removed; and `A` does not give `~~A` by it. The double negation replacement rule (one pair added or removed anywhere) and the earlier Negation Elimination (any even number removed anywhere) are now the Negations anywhere extension, off by default. They give no rule instances. `~~A` is derived from `A` by the basis alone:
  1. `(A & ~A) -> ⊥` is a rule instance (Contradiction).
  2. Exportation gives `A -> (~A -> ⊥)`. (That conditional is no rule instance itself: from `A`, `~A -> ⊥` follows by no one rule.)
  3. With `A`, modus ponens gives `~A -> ⊥`.
  4. Reductio gives `~~A`.

Constructive Dilemma already covers shared-consequent proof-by-cases arguments; there is no separate Proof by Cases rule to remove.

Material Implication retains the literal new negation when converting a disjunction to a conditional, and also permits removing even pairs: both `~~P v (~P v Q)` and `~~~~P v (~P v Q)` give `~~~P -> (~P v Q)`.

Recognized classical rule instances written as conditionals can be verified without assuming their antecedents. A conjunction in the antecedent can provide a rule's joint premises. A restatement such as `P -> P` is not a rule instance, because "same claim" is not a rule of the package, and it is proved in the map. The rule instance `P -> (P v P)` (disjunction introduction) gives `P -> (P & (P v P))` by absorption. The rule instance `(P & (P v P)) -> P` (conjunction elimination) then gives `P -> P` by hypothetical syllogism. Only the basis gives rule instances (September 22), so `~(P -> P) -> (P & ~P)`, a negated conditional, is not one. Nor is `P -> ~~P`, since double negation is an extension; it is proved from `(P & ~P) -> ⊥` (Contradiction) by exportation, then `(~P -> ⊥) -> ~~P` (reductio) and hypothetical syllogism. A standalone tautology that isn't a conditional, such as Excluded Middle (`P v ~P`), needs support like any claim. It follows from `P -> P` in one step by material implication, a replacement rule (on by default), and from the basis alone in 17 lines. This is a conservative rule-instance check, not a complete theorem prover; modal/warrant claims and ambiguous readings are not automatically certified. Verified formulas receive a green Rule Instance tag centered across the bottom border while Deductive is active, including in image exports. Recognition is recalculated from the text, not stored as a user-controlled axiom flag. Verified rule instances supply warrant, subject to the map's existing challenge assessment.

`⊥` (also `\bot`) is the contradiction constant. Contradiction derives it from `P` and `~P`, or from `P & ~P`. Reductio accepts `~C -> ⊥` as a route to `C`. `(P & ~P) -> ⊥` is a verified rule instance. Since September 22 `~(P v ~P) -> (P & ~P)` is not, because only the basis gives rule instances. `~(P v ~P) -> ⊥` is derived from the basis, and it supports `P v ~P` by reductio.

Rich Text is off by default for new edits. Existing saved formatting is preserved. Runs of logical tildes are protected from strikethrough interpretation in both rendering and logical text cleanup; ordinary paired `~~strikethrough~~` still works when formatting is enabled.

Conditional markers now share a vocabulary across leading and trailing positions: if, provided (that), providing (that), as long as, so long as, on (the) condition that, in the event that, on the assumption that, assuming (that), supposing (that), and whenever. Leading forms accept an optional then; trailing forms accept a separating comma. In particular, `Q, so long as P` is not mistaken for `P, so Q`. Ambiguous attachment still produces an ambiguity flag. Moving words arbitrarily is not meaning-preserving: only-if direction, quantifier scope, negation, and anaphora remain significant.

`Q unless P` and `Unless P, Q` mean inclusive `Q or P`. Logical tilde negation now survives English text cleanup; only paired Markdown strikethrough is removed. Symbolic subclauses are recognized inside English connectives, including `~P`, `¬P`, and `\neg P`. Thus `Q unless ~P` with `P` gives Q, whereas the same unless claim with `~P` does not. The latter has counterexample P=false, Q=false. A symbolic operator or explicit grouping is required when parsing a symbolic subclause, so ordinary names such as Poe are not mistaken for compact predicate notation P(o,e).

Added single-step classical resolution: `P or Q`, `not P or R` entail `Q or R`. Only one complementary pair is removed; remaining disjuncts must be preserved. Derive Parent can suggest this conclusion. Added explosion from a claim and its outright negation; an epistemic hedge does not qualify as a negation. Explosion certifies validity only: contradictory premises cannot jointly supply warrant, and Derive Parent does not invent arbitrary conclusions from them.

Reductio is retained and tested: `P → Q` and `P → ¬Q` give `¬P`; `P → ¬P` gives `¬P`. No rules were removed. Existing rules already cover modus ponens/tollens, hypothetical syllogism, both dilemmas (including shared-conclusion cases), conjunction/disjunction rules, biconditional elimination, double negation, equivalence transformations, identity substitution, quantifier instances, and categorical syllogisms. These are a finite set of single-step patterns, not a complete natural-deduction proof editor. General assumption discharge, arbitrary-object universal introduction, fresh-witness existential elimination, and proofs beyond the recognized premise-free rule instances still require explicit proof-context support; tree ancestry alone is not a discharged supposition. (Since September 21–22, rule instances with hypothetical syllogism, absorption, exportation, quantifier distribution and the vacuous quantifier do this work without suppositions; see `COMPLETENESS-r27.md`.)

The morphology audit checks every entry in the pinned upstream lists (363 verb bases and 419 noun entries), imported mappings, reviewed spelling alternatives, participles, and exclusions. The upstream noun list was also inspected online; this pass does not replace the pinned snapshots or claim that all English senses are covered. The lists remain those from [RosaeNLG](https://github.com/RosaeNLG/rosaenlg/tree/master/packages/english-verbs-irregular) and [irregular-plurals](https://github.com/sindresorhus/irregular-plurals). Rule review uses the [Open Logic Project's classical natural-deduction presentation](https://forallx.openlogicproject.org/html/Ch17.html).

`language-r27-position-rules-test.js` adds positional equivalence and fallacy checks, hedge contractions with conclude/infer/establish/determine, resolution and explosion examples, Reductio retention, a map-level explosion warrant check, and all eight truth assignments for 216 small resolution instances. Existing language, warrant, quantifier, identity, and randomized semantic-oracle tests supply broader coverage. No finite test corpus guarantees correct interpretation of every natural-language sentence.

## Additional constructions

Truth wrappers are transparent in Standard classical mode: `it is true that P`, `it is the case that P`, and `it is not false that P` express P; `it is false that P`, `it is not true that P`, and `it is not the case that P` express its denial. Contractions are supported. Suffix forms such as `P is true`, `P is the case`, and `P is not false` work for proposition letters, quoted statements, explicitly named propositions, and parenthesized symbolic formulas. These readings work in both front and trailing conditions. Undelimited complex suffix operands are not automatically stripped, because their scope can be unclear.

`Provided (that)`, `providing (that)`, and `supposing (that)` remain supported conditional markers. Reports such as `we suppose P`, `one supposes P`, `P is supposed`, `it is supposed that P`, and the corresponding `take/takes/taken ... to be true/the case` forms are not reduced to P. Supposing or accepting a statement does not entail its truth. Putting such a report after `if` does not make it equivalent to `if P`; use `supposing that P, Q` for the intended hypothetical conditional.

`conditional-truth-r27-test.js` checks truth polarity, both conditional positions, contractions, quoted and parenthesized scope, non-equivalent attitude reports, and the symbolic precedence documented briefly in Help.

The expanded corpus covers necessary and sufficient conditions, biconditionals, conjunctions, inclusive disjunctions, negation, truth wrappers, universal and existential quantification. It is independent of the warrant-claim corpus.

Examples, with P and Q replaced by complete clauses:

* `“P” is a sufficient condition for “Q”`: P implies Q.
* `“P” is a necessary condition for “Q”`: Q implies P.
* `“P” is a necessary and sufficient condition for “Q”`: both directions.
* `On the assumption that P, Q` and `Supposing that P, Q`: conditional constructions.
* `Both “P” and “Q” are true`: conjunction.
* `Both “P” and “Q” are false`: conjunction of denials, not merely denial of their conjunction.
* `P or Q, or both` and `At least one of “P” and “Q” is true`: inclusive disjunction.
* `It isn't so that P`, `The proposition that P is false`, and `“P” is false`: denial of P, preserving the scope of any.
* `It is the case that P` and `It is true that P`: transparent truth wrappers. So are `It is a fact that P`, `The fact is that P` and `The truth is that P` (r27.96). Knowledge and necessity wrappers are not transparent.
* `Being F is sufficient for being G`: everything that is F is G; `necessary`, the other way; `Being G requires being F`: everything that is G is F (r27.96).
* `Every single one of the ravens is black` and `Each and every one of the ravens is black`: universal quantification.
* `No single raven is white` and `There does not exist any raven that is white`: negative existential / universal denial.

The tests include wrong-direction conditionals, affirming the consequent, exclusive versus inclusive disjunction, exceptions to universal claims, exactly-one versus at-least-one, and modal qualifiers. Unknown constructions are not evidence that an argument is invalid. English scope, temporal readings and word senses still require care.

Classical interpretation references consulted: [OpenStax logical statements](https://openstax.org/books/introduction-philosophy/pages/5-2-logical-statements), [OpenStax compound statements](https://openstax.org/books/contemporary-mathematics/pages/2-2-compound-statements), and [Stanford introduction to propositional logic](https://logic.stanford.edu/intrologic/chapters/chapter_02.html).

## Tests and sources

### Commutation of like quantifiers

Quantifier Commutation exchanges one adjacent pair of universal quantifiers or one adjacent pair of existential quantifiers, including within a larger formula. It preserves the body and its variable bindings. Mixed quantifiers are not interchangeable. This is an established derived equivalence, as described in [Cohen's multiple-quantifier notes](https://faculty.washington.edu/smcohen/120/Chapter11.pdf), not an additional logical axiom.

The checker accepts the direct replacement and a conditional expressing it as a Rule Instance. Quantified subformulas retain their syntax trees, so universal elimination and existential introduction can also be recognized in conditional Rule Instances. Written conditional boundaries are checked before equivalent flattened forms. Standalone tautologies and mere repetition are still not automatically licensed. Automatic parent generation does not propose quantifier rearrangements.

`quantifier-commutation-r27-test.js` checks direct and conditional forms, alpha-renaming, nested replacements, rejection of mixed swaps and changed bindings, and an independent exhaustive check of binary relations on a two-element domain. No assumption/scope nodes are introduced.

The reviewed supplement in `language-data/reviewed-variants.json` adds explicit British/American spellings (including inflected forms), six selected alternate past-tense families from the verb snapshot, and eight compound plurals. Regional spellings match during checking; original box text is not rewritten, and generated conclusions retain the first corresponding spelling found in the premises. Capital-marked names remain distinct. This is a finite list, not a general suffix substitution. In particular, `analyses` normalizes as a verb but remains the plural of `analysis` as a noun. `licence/license` and `metre/meter` are deliberately not globally equated.

Additional qualification tests cover `we aren't sure that P`, `one is not certain that P`, and `we cannot rule out (the possibility) that P` / `it cannot be ruled out that P`. The latter challenges establishment of not-P, not establishment of P. Negation and conjunction inside P retain their scope. Tense/aspect differences and reversal of participants remain distinct; active/passive conversion is not added by this supplement.

Remaining audit work includes sense-sensitive alternate forms, accented nouns outside the present token grammar, and contextual interpretation of bare homographs. The source-import exclusions do not override earlier curated mappings: bare `found`, `fell`, and similar forms are not yet fully disambiguated by subject/context. Explicit `did find` versus `did found` is tested as distinct. These limitations must not be described as complete word-sense coverage.

`logical-locutions-r27.json` is the independently written phrasing corpus. `language-r27-expanded-test.js` checks these phrasings, inference direction, all automatically imported word-form mappings, source participles, and snapshot integrity. Existing deductive, English and randomized stress suites remain in use. See `language-data/README.md` for source snapshots and import exclusions, and `WARRANT-LANGUAGE-r27.md` for argument-warrant constructions.
