# Content audit

What learners get at each CEFR level, checked against open reference word
lists. Everything between the markers below is written by
`npm run content:audit` (`scripts/audit-content.mjs`); edit the prose outside
them, never the numbers.

CI (`.github/workflows/docs.yml`) runs `npm run content:audit -- --check`. It
fails when this report no longer matches the content, so every content change
shows its effect here in the pull request. It also fails when a rule under
"Rules CI enforces" breaks. The other sections are information to act on, not
gates.

**How to fix content:** edit the source in `scripts/content/` (word banks in
`banks.mjs` and `wordbank-extra*.mjs`, passages in `passages*.mjs`), then run
`npm run content`, `npm run content:audit` and `npm test`, and commit the
source, the regenerated `src/data/offline/` files and this report together.
The CEFR lists are a guide, not a verdict: a word one level off is normal, and
a word in neither list may simply be British spelling or a phrase.

**Will the app show a new passage?** The audit does not say. The app only shows a
hand-written reading or listening when few of its words fall outside the level's
word cards (`CURATED_TOLERANCE` in `src/services/content.ts`; names and past-tense
forms count). After `npm run content`, run `node scripts/check-curated.mjs A1
--from <first new index>`; it exits 1 and lists the unknown words of every item the
app would skip. A unit test (`scripts/check-curated.test.mjs`) applies the same rule to
every A1 reading and listening and fails if one would be skipped or two readings share a
title. Spellings follow the word cards (color, mom, gray, center). Track topics in
`docs/CONTENT-TOPICS.md`.

**A1 and A2 passages follow the weeks.** `alignToWeeks` in `scripts/content-align.mjs` reorders the
A1 and A2 reading and listening pools so that, for each course week, the five passages that use the
most of that week's 25 words come first (the order in `a1-order.mjs`, `a2-order.mjs` or `b1-order.mjs` decides the week's
words). Nothing is added or removed, and the pick rule is unchanged: day N still reads item N.

**A1 speaking scripts.** `A1_SPEAKING` in `scripts/content/a1-speaking.mjs` holds one round of
four sentences for each course day, practising the structure of that day's grammar lesson. It
replaces the sentence-chunked curated speaking pool at A1, so the pool index is the course day.

**A1 word order.** The A1 cards are taught in the themed order of
`scripts/content/a1-order.mjs` (greetings, family, numbers, time, home, food, body,
clothes, … five words a day, 25 a week), not in bank order. The generator
(`applyCurriculumOrder` in `scripts/content-order.mjs`) fails when a bank word is
missing from that file, listed twice, or not in the bank, so adding an A1 word
means adding it to a theme there too.

**A1 grammar syllabus.** The A1 daily lesson is written, not generated, for the
course days covered by `A1_GRAMMAR` in `scripts/content/a1-grammar.mjs`: one lesson
per learning day, five a week, following the 35 weekly foci in `A1_GRAMMAR_WEEKS`.
All 35 weeks are written (175 lessons); a learner who goes on past day 175 gets the generated rotation. The app
shows the first lesson whose words are all known, so a lesson with a word outside
the A1 cards (a misspelt answer option counts, and so does an apostrophe used as a
Hebrew quotation mark) would be skipped and the order would break;
`node scripts/check-curated.mjs A1 --lessons` fails on any such lesson.

**A2 grammar syllabus.** The A2 daily lesson is written the same way, in
`A2_GRAMMAR` in `scripts/content/a2-grammar.mjs`: 43 weekly foci in `A2_GRAMMAR_WEEKS`
(215 lessons, covering the whole 215-day A2 course), using only A1/A2 card words and
starter words. The weeks follow the A2 items of the CEFR-J Grammar Profile and the usual
A2 syllabus. From A2 up, the starter words include the past forms of irregular verbs
(`IRREGULAR_FORMS` in `src/data/starter-words.ts`), which the stemmer can't trace to
their base forms, and the negative short forms the lessons teach (haven't, mustn't). `node scripts/check-curated.mjs A2 --lessons` fails on any lesson the
app would skip.

**Daily quiz kinds.** Each word in the daily quiz gets one of three kinds of question, and the
kind changes each time the word comes back (`QUIZ_KINDS` in `scripts/generate-content.mjs`):
a gap in a real sentence, "What does X mean?" with Hebrew options, or "Which word means …?"
with English options. A word met two or three times a year is asked about differently each time.

**A2 word order.** The A2 cards are taught in the themed order of `A2_ORDER` in
`scripts/content/a2-order.mjs` (31 themes, 1075 words), applied by `applyCurriculumOrder`
in `scripts/content-order.mjs`, which fails if the order and the word bank disagree.

**B1 word order.** The B1 cards are taught in the themed order of `B1_ORDER` in
`scripts/content/b1-order.mjs` (32 themes, 1073 words), applied by `applyCurriculumOrder`,
which fails if the order and the word bank disagree.

**A2 speaking scripts.** `A2_SPEAKING` in `scripts/content/a2-speaking.mjs` holds one round of
four sentences for each A2 course day, practising the structure of that day's grammar lesson,
as A1 does. It replaces the sentence-chunked curated speaking pool at A2, so the pool index is
the course day.

**Question and word quality rules (A1 and A2).** `scripts/content-audit.mjs` also fails CI
when a cloze answer does not fit its blank's number (`clozeMisfits`), when a Hebrew-labelled
distractor shares a comma- or slash-separated meaning with the answer
(`overlappingDistractors`), when a day, month or acronym such as `OK`, `CD` or `DVD` is
written in the wrong case (`capitalizationIssues`), when a British spelling appears (`britishSpellings`; all content is American English), when a word's example has fewer than
three words (`fragmentExamples`), and when a day's reading and listening share most of their
content words (`overlappingDays`). Words whose definition only repeats the translation
(`tautologicalWords`) are listed under "For review" and not gated. The generator avoids the
same cases: cloze answers keep the form used in the sentence, distractors are of the same part
of speech and inflected the same way, and the sixth question of a daily quiz only tests words
already taught, alternating with a review of a taught word.

<!-- BEGIN GENERATED: npm run content:audit -->
## Summary

A year is 365 days: 1,825 word slots (five a day) and 1,825 quiz questions per level.

| Level | Unique words | Each word shown | Grammar topics | Unique quiz questions | Unique daily readings | Readings shown / written | Listenings shown / written | Speaking sentences shown / written |
|---|---|---|---|---|---|---|---|---|
| A1 | 868 | 2.1× | 182 | 1830 | 365 / 365 | 260 / 260 | 260 / 260 | 40 / 42 |
| A2 | 1074 | 1.7× | 222 | 1881 | 365 / 365 | 215 / 215 | 215 / 215 | 40 / 42 |
| B1 | 1069 | 1.7× | 221 | 1878 | 365 / 365 | 216 / 216 | 216 / 216 | 40 / 42 |
| B2 | 1049 | 1.7× | 212 | 1879 | 365 / 365 | 207 / 207 | 206 / 206 | 40 / 42 |
| C1 | 1030 | 1.8× | 216 | 1796 | 365 / 365 | 207 / 207 | 209 / 209 | 40 / 42 |
| C2 | 599 | 3× | 124 | 1762 | 365 / 365 | 149 / 149 | 149 / 149 | 40 / 42 |

Hand-written items are only shown once they have a Hebrew translation (`textHe` / `transcriptHe`, `questionHe` on every question; speaking sentences in full rounds of four).

## Words against the CEFR lists

Reference: CEFR-J 1.5 (A1–B2) and Octanove C1/C2 1.0 (`scripts/content/cefr/`), with the app's reviewed exceptions in `scripts/content/level-overrides.mjs`. One level off is within the lists' own uncertainty.

| Level | Same level | One level off | 2+ harder | 2+ easier | In neither list |
|---|---|---|---|---|---|
| A1 | 797 | 46 | 0 | 0 | 25 |
| A2 | 827 | 227 | 0 | 0 | 20 |
| B1 | 823 | 197 | 0 | 21 | 28 |
| B2 | 839 | 120 | 0 | 18 | 72 |
| C1 | 133 | 229 | 0 | 74 | 594 |
| C2 | 69 | 26 | 0 | 10 | 494 |

### A1

- **Two or more levels harder:** none
- **Two or more levels easier:** none
- **In neither list:** goodbye, excuse me, cell phone, lace, snowman, wake up, blow out, pick up, of course, a bit, at all, at least, by the wall, cross the street, find out, go on a trip, in fact, in front of, in the end, interested in, lie down, on my own, the same, wait for, teddy bear

### A2

- **Two or more levels harder:** none
- **Two or more levels easier:** none
- **In neither list:** allergy, chore, by accident, on purpose, supposed to, willing to, break down, look after, look forward to, make a difference, in charge of, carry on, carry out, deal with, depend on, fill in, get rid of, quite a while, can't stand, play a trick on

### B1

- **Two or more levels harder:** none
- **Two or more levels easier:** discuss (A1), focus (A1), imagine (A1), celebrate (A1), collect (A1), feed (A1), greet (A1), strict (A1), learned (A1), successful (A1), social (A1), result (A1), reason (A1), goal (A1), skill (A1), culture (A1), pollution (A1), technology (A1), contest (A1), living (A1), bank (A1)
- **In neither list:** in that case, on the other hand, strangely enough, take into account, give away, situated, blow up, burst into tears, check out, don't ask, get away with, hang out, mix up, on board, see off, shake your head, show you around, split up, stay up, take a risk, take out, expecting a baby, tired of, painless, authentic, pregnancy, boundary, robber

### B2

- **Two or more levels harder:** none
- **Two or more levels easier:** load (A2), lack (A2), trade (A2), establish (A2), indicate (A2), release (A2), reveal (A2), worldwide (A2), significant (A2), appropriate (A2), consequence (A2), context (A2), pass (A2), children (A1), film (A2), shall (A2), smoke (A1), million (A2)
- **In neither list:** allocate, terminate, validate, verify, comprehend, accommodate, amend, ascertain, augment, confer, consolidate, counteract, devise, differentiate, affirm, bolster, deviate, accelerate, designate, deter, disclose, dispose, distort, incorporate, inhibit, negate, postulate, supersede, warrant, underpin, optimize, streamline, pinpoint, commence, condense, curb, deploy, equate, iterate, notably, distinct, adjacent, analogous, brisk, consecutive, contingent, discrete, accountable, optimal, rigorous, conclusive, exhaustive, framework, variable, domain, bias, ratio, autonomy, rationale, surplus, spectrum, hierarchy, infrastructure, magnitude, criterion, benchmark, breach, counterpart, inception, rub out, earlier, ought

### C1

- **Two or more levels harder:** none
- **Two or more levels easier:** constitute (B1), compound (B1), complement (B1), deprive (B1), dissolve (B1), enrich (B1), govern (B1), harness (B1), illuminate (B1), impair (B1), modify (B1), negotiate (B1), oppress (B1), proclaim (B1), promote (B1), pursue (A2), reproduce (B1), restore (B1), safeguard (B1), secure (B1), trigger (B1), unify (B1), harbor (B1), mourn (B1), outweigh (B1), wither (B1), vague (B1), prominent (B1), inevitable (B1), diligent (B1), notorious (B1), overwhelming (B1), precise (A2), thorough (B1), tremendous (B1), dogged (A1), mere (B1), vivid (B1), nevertheless (B1), nonetheless (B1), briefly (B1), extensively (B1), intentionally (B1), largely (B1), merely (B1), normally (B1), occasionally (B1), primarily (B1), roughly (A2), simultaneously (B1), supposedly (B1), appetite (B1), avenue (B1), burden (B1), consumption (B1), curriculum (B1), democracy (B1), devotion (B1), ecosystem (B1), essence (B1), formula (B1), glimpse (B1), harmony (A2), insight (B1), invasion (B1), limitation (B1), misery (B1), motive (B1), narrative (B1), oppression (B1), prejudice (B1), significance (B1), strategy (A2), syndrome (B1)
- **In neither list:** undermine, advocate, mitigate, deteriorate, discern, exemplify, culminate, curtail, exacerbate, entail, erode, foster, gauge, manifest, offset, preclude, presume, circumvent, contend, debunk, deplete, deride, divulge, elicit, abate, abstain, acquiesce, appease, assuage, attune, condescend, confound, contemplate, accentuate, admonish, appraise, ascribe, delineate, extrapolate, instigate, necessitate, supplant, amass, avert, belie, coerce, constrain, converge, covet, decry, capitalize, catalyze, configure, convene, diagnose, dictate, enact, escalate, forge, impart, inflict, infuse, initiate, intensify, intervene, legitimize, marginalize, mobilize, nurture, orchestrate, overhaul, pervade, pledge, preside, procure, propagate, propel, rectify, redefine, reiterate, rescind, restrain, revoke, segregate, simulate, sever, stagnate, subdue, surpass, sway, synthesize, thrive, uphold, waive, withhold, withstand, arbitrate, decipher, decode, dwindle, empower, enlighten, entrench, fortify, ignite, incite, infiltrate, inundate, meander, nullify, obstruct, precipitate, predispose, pry, quell, recoup, regress, reinstate, relish, reprimand, retaliate, smother, spearhead, stifle, subvert, surmount, swindle, thwart, tout, transcend, usurp, vilify, whittle, wield, wrestle, aggravate, berate, concoct, cower, debilitate, decimate, defer, deplore, dispel, eavesdrop, emanate, encroach, endow, ensue, enthrall, eradicate, evade, exasperate, flaunt, foil, forgo, frustrate, gloat, grapple, hoard, impinge, impoverish, inaugurate, ingrain, intercept, intimidate, lurk, meddle, misconstrue, obliterate, ostracize, pacify, pamper, partake, pester, plunder, prune, ratify, rekindle, renounce, rummage, savor, scavenge, sidestep, slander, smolder, snub, stunt, subjugate, tamper, tarnish, unearth, unleash, vanquish, vex, wade, waver, prevalent, viable, underlying, intricate, explicit, predominant, subsequent, arbitrary, cumbersome, feasible, futile, mundane, obsolete, stark, tangible, unprecedented, ambivalent, conducive, discreet, nuanced, scrupulous, adamant, akin, astute, bleak, cohesive, conspicuous, contentious, copious, imminent, lucid, pragmatic, implicit, incremental, irrespective, overt, poignant, reciprocal, aloof, amenable, belated, covert, culpable, despondent, equitable, affable, amiable, cordial, cumulative, empirical, erratic, exemplary, discernible, staunch, tenable, unwarranted, verbose, blatant, caustic, chronic, abrupt, blunt, boisterous, brittle, charismatic, complacent, concise, cryptic, dormant, dubious, enigmatic, equivalent, erroneous, eventual, extravagant, fallacious, fertile, flagrant, frail, gratuitous, gregarious, gullible, illicit, immune, impending, implausible, inadvertent, incessant, incidental, incompatible, inconsistent, indigenous, inept, infamous, inhibited, innocuous, insatiable, insolent, intangible, intermittent, interminable, invaluable, irrelevant, jovial, judicious, lavish, lenient, lethal, literate, lofty, lukewarm, miserly, momentous, nominal, oblivious, obstinate, ominous, outspoken, parallel, perennial, perilous, pivotal, prudent, quaint, rampant, random, replete, reputable, restrained, reticent, rigid, skeptical, shrewd, sluggish, solemn, sparse, sporadic, sturdy, subjective, succinct, supreme, susceptible, tentative, unanimous, undeniable, unruly, unwieldy, urbane, vehement, vigilant, volatile, vulnerable, whimsical, wholesome, wretched, zealous, acrimonious, ailing, ambient, amicable, ardent, arid, audible, baffling, brazen, buoyant, cavalier, complicit, defiant, dejected, deplorable, destitute, devout, dexterous, diffident, dire, drastic, emphatic, exasperated, flamboyant, forthright, genial, glib, jubilant, mischievous, nimble, onerous, pensive, pristine, profuse, prosaic, resolute, rustic, savage, sinister, slender, sublime, sumptuous, venerable, albeit, arguably, chiefly, decidedly, explicitly, fundamentally, implicitly, inevitably, markedly, namely, objectively, overwhelmingly, partially, predominantly, purely, reportedly, respectively, seemingly, solely, strikingly, subsequently, undeniably, whereby, discrepancy, threshold, prerequisite, disparity, juncture, onset, affinity, ambivalence, antecedent, apathy, arbiter, discord, affront, aftermath, caveat, leverage, influx, shortfall, accolade, anecdote, apex, backlash, censure, contingency, corollary, allegiance, amendment, anarchy, asset, atrocity, audacity, backdrop, blueprint, censorship, charisma, clemency, cliche, clout, collateral, consortium, contention, convergence, critique, crux, deadlock, decadence, deception, delegation, delusion, denial, dependency, deterioration, dialect, diplomacy, discretion, dissent, doctrine, dominance, echelon, efficacy, embargo, empathy, entity, epidemic, erosion, espionage, expertise, facade, fervour, fiasco, fidelity, finesse, flair, flux, foresight, frenzy, friction, homage, hurdle, illusion, immunity, impasse, impetus, implementation, imprint, incidence, inclination, indicator, inequality, inertia, inhibition, integrity, intrigue, inventory, justification, kinship, legitimacy, liability, literacy, loophole, mandate, maxim, memoir, mentality, milestone, mindset, momentum, monopoly, morale, oasis, omission, opportunism, orthodoxy, oversight, patronage, peril, persona, pitfall, plight, pluralism, populace, prerogative, pretext, proficiency, prognosis, propensity, prowess, quandary, quota, rebuttal, rehabilitation, relevance, reliance, remnant, renaissance, reprieve, repercussion, reservoir, restraint, retribution, ripple, rivalry, sanction, scarcity, schism, solidarity, sovereignty, stagnation, stakeholder, standpoint, stigma, stimulus, successor, supremacy, sustenance, symmetry, synergy, tangent, tenant, tenure, trajectory, tribute, trivia, tumult, ultimatum, vanguard, velocity, viability, vigilance, void, vulnerability, wariness, whim, workload, zenith

### C2

- **Two or more levels harder:** none
- **Two or more levels easier:** bewilder (B2), heed (A1), muse (B2), stem (B1), usher (B2), temperate (B2), eloquence (B2), benevolence (B2), diligence (B1), haven (B1)
- **In neither list:** juxtapose, obfuscate, espouse, eschew, ameliorate, burgeon, capitulate, denigrate, placate, elucidate, galvanize, cajole, disabuse, enervate, equivocate, extol, abscond, connive, exonerate, abrogate, adumbrate, arrogate, castigate, coalesce, excoriate, expiate, foment, gainsay, inveigh, obviate, promulgate, repudiate, vacillate, assail, beguile, conflate, countenance, demur, abdicate, adjudicate, aggrandize, annihilate, arraign, attenuate, belittle, consecrate, contravene, corroborate, efface, encapsulate, enunciate, exculpate, exhort, expunge, forestall, garner, harangue, languish, lambast, loathe, malign, mollify, palliate, pander, perpetrate, propitiate, recant, redress, satiate, transgress, truncate, whet, wrest, abet, accost, allay, apportion, chastise, deluge, dissuade, ensnare, impugn, inculcate, mar, pillage, begrudge, vitiate, chafe, cleave, deign, disgorge, embellish, entreat, expound, fathom, implore, lacerate, malinger, peruse, pervert, rejuvenate, shun, trivialize, underscore, winnow, writhe, ubiquitous, esoteric, quintessential, tenuous, salient, pernicious, sanguine, perfunctory, equivocal, intransigent, laconic, vicarious, untenable, circumspect, acerbic, capricious, clandestine, disparate, ebullient, egregious, erudite, fastidious, garrulous, impetuous, ineffable, pejorative, pithy, recalcitrant, vociferous, abstruse, obstreperous, recondite, vitriolic, apocryphal, bellicose, bombastic, churlish, contrite, fatuous, insidious, intractable, mendacious, obdurate, nebulous, ostentatious, precarious, parsimonious, lugubrious, auspicious, banal, cursory, dogmatic, fervent, furtive, hackneyed, idyllic, assiduous, bourgeois, bucolic, cantankerous, cognizant, effusive, facetious, fortuitous, grandiloquent, adroit, affluent, aggrieved, ascetic, beleaguered, blithe, callow, decorous, expedient, abstemious, diaphanous, grandiose, inimical, insipid, mercurial, munificent, perspicacious, pusillanimous, querulous, sanctimonious, truculent, turgid, vapid, convivial, deleterious, desultory, draconian, endemic, evanescent, germane, anachronistic, audacious, beneficent, censorious, circuitous, cloying, corpulent, craven, dauntless, deferential, dilatory, disingenuous, efficacious, equanimous, fecund, felicitous, feral, fickle, florid, guileless, hedonistic, immutable, impassive, impecunious, implacable, importunate, impudent, inane, intrepid, inveterate, irascible, lackadaisical, licentious, limpid, loquacious, meretricious, morose, nefarious, obsequious, pallid, pellucid, penurious, petulant, phlegmatic, plaintive, pliant, prescient, prodigal, prolix, propitious, puerile, pugnacious, quixotic, redolent, sagacious, salubrious, sardonic, scurrilous, sedulous, servile, soporific, stoic, strident, sycophantic, torpid, tractable, unctuous, venal, vexatious, wanton, wily, mawkish, noxious, paltry, peremptory, polemical, pompous, portentous, pretentious, prodigious, profligate, pungent, rancid, raucous, reverent, scant, sheepish, slovenly, staid, sullen, tangential, trite, undulating, veracious, vindictive, virulent, waspish, winsome, xenophobic, ineluctably, vicariously, perfunctorily, stridently, ruthlessly, assiduously, ardently, stoically, obliquely, cursorily, grudgingly, unabashedly, pointedly, forthwith, heretofore, ostentatiously, sporadically, tangibly, ubiquitously, vehemently, wholeheartedly, apathetically, paradigm, nuance, anomaly, dichotomy, acumen, antipathy, cacophony, camaraderie, enigma, hegemony, iconoclast, nadir, panacea, sycophant, ennui, aplomb, effrontery, proclivity, quagmire, iniquity, candour, dearth, debacle, decorum, deference, diatribe, enmity, epitome, equanimity, acrimony, alacrity, anathema, conflagration, denouement, dilettante, acclaim, aspersion, avarice, bane, dogma, duplicity, epiphany, approbation, asperity, calumny, chicanery, obloquy, opprobrium, pariah, penchant, perfidy, platitude, rectitude, sagacity, veracity, zeal, aphorism, apotheosis, bulwark, catharsis, chagrin, charlatan, conundrum, dissonance, gravitas, hubris, animosity, aversion, bigotry, bravado, candor, caprice, cogency, complicity, credulity, fervor, fortitude, futility, gist, guise, idyll, insolence, largesse, levity, malaise, mettle, misnomer, nemesis, nonchalance, oblivion, obscurity, paragon, paucity, plethora, polemic, probity, provenance, rancor, reverie, rigor, serendipity, sinecure, solace, squalor, subterfuge, tenet, tirade, torpor, travesty, vagary, vestige, vicissitude, vitriol, adage, bastion, behemoth, cabal, cognoscenti, doyen, dross, fiat, foible, harbinger, hiatus, juggernaut, lacuna, leitmotif, modicum, oeuvre, parlance, pecuniary, raconteur, sobriquet, stalemate, veneer, zeitgeist, umbrage, abyss, allure, bedlam, boon, cadence, chasm, conclave, cornucopia, demeanor, fanfare, fervency, gamut, hallmark, heyday, inkling, linchpin, mainstay, mantle, mire, naivete, onslaught, pageantry, pittance, precept, purview, retinue, scourge, skepticism, surfeit, tapestry, tribulation, trepidation, vendetta, vigil, wrath


## Hand-written passages

All hand-written readings and listening transcripts, shown or not. "Above level" counts word tokens the lists put above the passage's level; "in neither list" is mostly names and forms the checker can't trace to a dictionary word.

| Level | Passages | Words per sentence | Above level | In neither list |
|---|---|---|---|---|
| A1 | 520 | 6.8 | 1.8% | 0.7% |
| A2 | 430 | 10 | 1.2% | 1.2% |
| B1 | 432 | 12.8 | 1% | 1.1% |
| B2 | 413 | 14 | 0.2% | 1.8% |
| C1 | 416 | 15.2 | 0.1% | 2.3% |
| C2 | 298 | 14.9 | 0% | 2.8% |

## Words above the learner's level

Every sentence a learner sees, checked word by word: a word counts when the lists put it above the level and it is not taught at or below the level (question terms such as "plural", names, and reading glossaries pass). Word levels follow the lists, with the app's own decisions in `scripts/content/level-overrides.mjs`. A1 and A2 must be clean (see the rules below); higher levels are information.

| Level | Part of the app | Items | Items with a word above level | Most common such words |
|---|---|---|---|---|
| A1 | word example | 868 | 0 | none |
| A1 | daily quiz | 2015 | 0 | none |
| A1 | grammar question | 1051 | 0 | none |
| A1 | reading | 625 | 0 | none |
| A1 | listening | 625 | 0 | none |
| A1 | speaking | 1509 | 0 | none |
| A2 | word example | 1074 | 0 | none |
| A2 | daily quiz | 2016 | 0 | none |
| A2 | grammar question | 1048 | 0 | none |
| A2 | reading | 580 | 0 | none |
| A2 | listening | 580 | 0 | none |
| A2 | speaking | 1870 | 0 | none |
| B1 | word example | 1069 | 8 | cables (1), calmly (1), erupted (1), media (1), peaches (1), plaster (1), ramp (1), scar (1) |
| B1 | daily quiz | 2017 | 7 | cables (1), calmly (1), explodes (1), exploding (1), explosive (1), media (1), plaster (1), project (1) |
| B1 | grammar question | 1038 | 5 | whereas (3), neither (2) |
| B1 | reading | 581 | 38 | recipe (4), lower (3), cables (2), decades (2), neither (2), concrete (1), conductor (1), corridors (1) |
| B1 | listening | 581 | 67 | reminder (4), calmly (3), skip (3), clap (2), clapped (2), client (2), decades (2), erupted (2) |
| B1 | speaking | 1853 | 13 | neither (3), whereas (2), cables (1), calmly (1), erupted (1), media (1), peaches (1), plaster (1) |
| B2 | word example | 1049 | 1 | carpenter (1) |
| B2 | daily quiz | 2015 | 0 | none |
| B2 | grammar question | 1040 | 0 | none |
| B2 | reading | 572 | 8 | conditional (1), crumb (1), ego (1), indefinitely (1), limitless (1), remotely (1), resent (1), scrolling (1) |
| B2 | listening | 571 | 15 | carpenter (2), unplug (2), blisters (1), descent (1), enormously (1), expire (1), gadgets (1), norms (1) |
| B2 | speaking | 1800 | 2 | carpenter (1), conditional (1) |
| C1 | word example | 1030 | 0 | none |
| C1 | daily quiz | 1825 | 0 | none |
| C1 | grammar question | 1057 | 0 | none |
| C1 | reading | 572 | 5 | allotments (1), automating (1), echo (1), paradoxically (1), practitioners (1) |
| C1 | listening | 574 | 4 | automate (1), automated (1), chronology (1), curator (1), scroll (1) |
| C1 | speaking | 1792 | 0 | none |
| C2 | word example | 599 | 0 | none |
| C2 | daily quiz | 1825 | 0 | none |
| C2 | grammar question | 1051 | 0 | none |
| C2 | reading | 514 | 0 | none |
| C2 | listening | 514 | 0 | none |
| C2 | speaking | 1059 | 0 | none |

## Words taught at more than one level

- achieve: A2, B1
- afraid: A1, A2
- airport: A1, A2
- always: A1, A2
- angry: A1, A2
- apologize: A2, B1
- beach: A1, A2
- book: A1, A2
- bored: A1, A2
- carry: A1, A2
- celebrate: A2, B1
- cheap: A1, A2
- compare: A2, B1
- complain: A2, B1
- consequence: B1, B2
- cook: A1, A2
- delicious: A1, A2
- drop: A1, A2
- excited: A1, A2
- explain: A2, B1
- favorite: A1, A2
- feed: A1, B1
- free: A1, A2
- full: A1, A2
- funny: A1, A2
- healthy: A1, A2
- heavy: A1, A2
- holiday: A1, A2
- hug: A1, A2
- hungry: A1, A2
- improve: A2, B1
- laugh: A1, A2
- lose: A1, A2
- money: A1, A2
- notice: A2, B1
- quiet: A1, A2
- realize: A2, B1
- recommend: A2, B1
- restaurant: A1, A2
- river: A1, A2
- share: A1, A2
- sick: A1, A2
- station: A1, A2
- strong: A1, A2
- suggest: A2, B1
- surprised: A1, A2
- sweet: A1, A2
- thirsty: A1, A2
- throw: A1, A2
- ticket: A1, A2
- together: A1, A2
- worried: A1, A2

## Hand-written passages not shown (missing Hebrew)

None.

## For review

Words whose definition only repeats the translation. Quiz explanations leave the definition out for these, so they are information, not a gate.

| Level | Definition repeats translation |
|---|---|
| A1 | 190 |
| A2 | 414 |
| B1 | 115 |
| B2 | 69 |
| C1 | 143 |
| C2 | 69 |

## Rules CI enforces

Every word entry has a word, part of speech, definition, example and translation, and its example uses the word. At A1 and A2, every word card example, quiz, grammar question, reading, listening and speaking sentence uses only words at or below the level, words already taught at or below it, or (in a reading) words in its glossary.

All pass.
<!-- END GENERATED -->
