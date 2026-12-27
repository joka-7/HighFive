# Learning content

How the learning content is built, ordered and checked.

**How to change content:** edit the source in `scripts/content/` (word banks in
`banks.mjs` and `wordbank-extra*.mjs`, grammar lessons in `*-grammar.mjs`, passages in
`passages*.mjs`), then run `npm run content:draft`, have the changed items read (below), run
`npm run content:check` and `npm test`, and commit the source together with the question
lists, the approved lists and the regenerated `src/data/offline/` files.

**Quiz questions are a fixed list.** `scripts/content/questions/<level>.json` holds every daily
quiz question about a word and every practice lesson after the written syllabus. `npm run
content` only spreads them over the days and fails when one is missing. `npm run content:draft`
writes the questions a new or edited word card is missing, replaces those that no longer
agree with the cards or break an option rule, and leaves all others as they are
(`scripts/question-bank.mjs`). To improve one question, edit its line in the list.

**Nothing ships unread.** `scripts/content/approved/<level>.txt` holds a fingerprint of every
word card, lesson, lesson, quiz or level test question, and written passage (reading, listening
or speaking, with its questions) that was read in its current wording
(`scripts/content-approval.mjs`). Changing any text a learner sees changes the fingerprint, so
`npm run content:check` fails until the item is read again:

1. `npm run -s content:unread -- B1 > unread.txt` lists the unread items of a level.
2. Someone other than the author reads them. What is wrong gets fixed in the source, and is
   then unread again.
3. `npm run content:approve -- B1 read.txt` marks the items listed in `read.txt` as read.

The list shows that a wording was read, not that it is perfect. It does not cover the
readings and listenings the generator assembles from the day's word examples (the app falls
back to them); the word cards they are built from are covered.

```mermaid
flowchart LR
  cards[Word cards, lessons and passages] --> draft[content:draft]
  draft --> list[questions/level.json]
  list --> offline[src/data/offline]
  offline --> unread[content:unread]
  unread --> reader{A reader who is not the author}
  reader -->|wrong| cards
  reader -->|right| approved[approved/level.txt]
  approved --> check[content:check in CI]
  offline --> check
```

**What the check does.** `npm run content:check` (`scripts/check-content.mjs`, run by
`.github/workflows/docs.yml`) reads the generated content, prints every broken rule and
every unread item, and exits 1 when there is one. It can't judge meaning: whether a Hebrew translation is
right, or whether two answers to a written question are both correct, needs a reader.

**Will the app show a new passage?** The check does not say. The app only shows a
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

**Rules at every level** (`scripts/content-rules.mjs`). Every word has a part of speech,
definition, example and translation, and its example uses it (`incompleteWords`,
`exampleHasWord`). The check also fails when a cloze answer does not fit its blank's number
(`clozeMisfits`), when a Hebrew-labelled distractor shares a comma- or slash-separated
meaning with the answer (`overlappingDistractors`), when the answer is the only option
with a capital letter (`capitalGiveaways`) or the only one that fits the "a" or "an" before
the blank (`articleGiveaways`), when the sentence shows the answer (`shownAnswers`), when a
wrong option is a synonym of the answer (`synonymDistractors`, with the groups in
`scripts/content/synonyms.mjs`; add one whenever a reader finds two right answers), when a day, month or acronym such as
`OK`, `CD` or `DVD` is written in the wrong case (`capitalizationIssues`), when a British
spelling appears (`britishSpellings`; all content is American English), and when a word's
example is not a full sentence (`fragmentExamples`).

**Further rules at A1 and A2.** Every English sentence a learner sees uses only words at or
below the level, words already taught, or (in a reading) words in its glossary
(`aboveLevelWords`). Word levels come from the lists in `scripts/content/cefr/`, with the
reviewed exceptions in `scripts/content/level-overrides.mjs`. British everyday words such as
"flat" fail (`britishEverydayWords`), and so does a day whose reading and listening share
most of their content words (`overlappingDays`).

**What the generator avoids.** Cloze answers keep the form used in the sentence, distractors
are of the same part of speech and inflected the same way, and the sixth question of a daily
quiz only tests words already taught, alternating with a review of a taught word.
