# High-Level Design

## Overview

High5 (`✋ High5`) is a client-only, Hebrew-first single-page PWA
(React 18 + Vite + TypeScript) that teaches English to Hebrew speakers. The UI
is right-to-left Hebrew. A Workbox service worker (via `vite-plugin-pwa`)
precachees the app shell and runtime-caches per-level content chunks.

There is no backend of its own. The app runs in two persistence modes:

- **Local mode (default):** all state lives in the browser (`localStorage`) and
  every AI call goes directly from the browser to the chosen provider's REST
  API. No account, no server, no env vars required. Optional JSON export/import
  covers cross-device backup without Google.
- **Drive sync (optional):** with `VITE_GOOGLE_CLIENT_ID` set, the learner can
  connect their own Google Drive. Progress syncs to Drive's hidden
  `appDataFolder`, one file per device, straight from the browser; no High5
  server holds a copy. Local mode always remains the offline cache.
- **Web-push reminders (optional):** with `VITE_FIREBASE_*` set, a browser can
  opt in to an evening reminder. The server keeps only a push token, a
  timezone and two dates per install (see "Data flow (reminders)").

The same build also ships as an **Android app**: a Capacitor shell around the
web build, with native Google sign-in for Drive, OS-scheduled reminders that
need no server, and the device's own speech engines (see "Android app").

The learning surface is organised as feature "pillars" — Daily Lesson,
Vocabulary, Dialogue Coach, Practice Quiz, Spaced-Repetition Review, Reading,
Listening, Speaking, Daily Missions, and Mission Calendar. Lessons / vocab /
quizzes / speaking can use AI when a key is set (else bundled offline JSON).
Reading and Listening always use bundled offline content. Only the Dialogue
Coach *requires* a live key.

Above those pillars sits the **daily contract**: five operations on the language
(see / listen / talk / read / understand), tracked on the "חמש ביום" screen, plus
the day's vocabulary in a box of its own above them — what the learner takes in,
as opposed to the five ways of using the language. Each operation maps to one
pillar *and* to an external path — the learner can do it in another app
(YouTube, Spotify, a news site, an AI assistant) and mark it done with the title
of what they used, which is stored in `DailyMissionsState.externalNotes` and
shown on the calendar.

The word rhythm is a **calendar week** (`utils/cycle.ts`): Sunday through
Thursday are learning days, five new words each (25 for the week); Friday and
Saturday are **review days**, where the whole week's 25 words come back for
recall practice instead of new ones arriving (`screens/Memorize.tsx`).

*Which* lessons come is not calendar-driven: each level is a course, and the
lesson shown is the number of lessons finished so far (`utils/course.ts`), so a
learner can start or pause whenever they like. The calendar only decides on
which days a lesson can be finished.

```
┌──────────────────────────────────────────────────────────────────────┐
│                              Browser (SPA, RTL)                        │
│                                                                        │
│  ┌─────────────┐     ┌──────────────────┐     ┌────────────────────┐   │
│  │  Screens    │────▶│  LingoProvider   │────▶│    localStorage     │   │
│  │ (React UI:  │     │ (React Context:  │     │ high5.progress /    │   │
│  │  13 screens)│◀────│  state + points  │     │ saved_words / chat /│   │
│  └──────┬──────┘     │  + streak + SRS) │     │ quiz_history + prefs│   │
│         │            └────────┬─────────┘     │ + AI config keys    │   │
│         │                     │               └────────────────────┘   │
│         │                     │ (per-record diff, when linked)          │
│         │                     ▼                                         │
│         │            ┌──────────────────┐   HTTPS   ┌───────────────┐   │
│         │            │  driveSync.ts    │──────────▶│ Google Drive  │   │
│         │            │ (GIS token,      │           │ appDataFolder │   │
│         │            │  own file/device)│           └───────────────┘   │
│         ▼                                                               │
│  ┌─────────────┐     ┌──────────────────┐                              │
│  │ content.ts  │────▶│     ai.ts        │                              │
│  │ (prompts,   │     │ complete(prompt) │                              │
│  │  per pillar)│     │  provider switch │                              │
│  └──────┬──────┘     └────────┬─────────┘                              │
│         │ no key / any failure │ HTTPS                                  │
│         ▼                      ▼                                        │
│  ┌───────────────────┐  ┌──────────────────────────────────────────┐  │
│  │ offline.ts /       │  │ Gemini / Groq / OpenAI / Anthropic /      │  │
│  │ extras.ts          │  │ Ollama (local)                            │  │
│  │ (generated JSON,   │  └──────────────────────────────────────────┘  │
│  │  code-split chunks)│                                                 │
│  └───────────────────┘  Web platform: Web Speech (TTS/ASR), PWA install │
└──────────────────────────────────────────────────────────────────────┘
```

## Major components

| Component | Responsibility |
|---|---|
| `src/screens/*` | One React component per `Screen` — onboarding, dashboard, daily lesson, daily missions, vocabulary, dialogue coach, practice quiz, spaced-repetition review, reading, listening, speaking, saved words, progress, calendar, settings. |
| `src/App.tsx` | Shell + hash routing (`#/missions`, etc.): gates on onboarding, switches on the active `Screen`, top bar (points/streak/level), 5-item bottom nav, offline banner, SW update prompt. |
| `src/store/useLingo.tsx` | App state (`UserProgress`, saved words, chat, quizzes, mission log, daily missions checklist) as a React Context, persisted to `localStorage`. Owns points, streak, SRS, mission auto-complete, export/import. |
| `src/store/useCloudSync.ts` | Decides when to pull from and push to Drive: diffs every state change, records pending ids, uploads only after this session's pull. |
| `src/services/ai.ts` | Multi-provider AI client — a thin wrapper over the shared [`@joka-7/modeldispatcher-browser-agent`](https://github.com/joka-7/ModelDispatcher/tree/main/clients/browser-agent) package (also used by JobFlowTracker/KanDOne/StepByLearn). Stores provider/key/model in `localStorage` and exposes `complete(prompt, systemInstruction)`. |
| `src/services/content.ts` | Generators per pillar with vocabulary-safe offline fallbacks. Reading/Listening always pick bundled content; other pillars try AI then fall back. |
| `src/services/driveSync.ts` | Google Drive `appDataFolder` sync, ported from KanDOne: one file per device, newest entry wins per record, tombstones, clock guard, Web Locks, paginated listing, idle-file compaction, delete-all. `services/cloud.ts` is its composition root. |
| `src/services/firebase.ts` | Firebase web config, used only for web-push (FCM). Env-var config only (no hardcoded project). |
| `src/services/push.ts` | Web-push opt-in: registers the messaging SW in its own scope, registers the install with `api/reminder-register`, reports seen/done days. |
| `api/*` | Vercel functions: `reminder-register` and `reminder` (per-install records with a hashed write key), and the hourly `mission-reminder` sender. |
| `src/services/prefs.ts` | Theme, speech speed, and local reminder prefs. |
| `src/services/reminders.ts` | Local reminders: a Notification while the browser tab is open, or on Android the OS-scheduled reminders (`syncNativeReminders`). |
| `src/services/nativeReminders.ts` | Android: keeps the next week of reminders scheduled with `@capacitor/local-notifications`. |
| `src/services/nativeGoogleAuth.ts` | Android: Drive access token from Android's own Google sign-in (`@capgo/capacitor-social-login`), ported from KanDOne. |
| `src/services/platform.ts` | `isNativeApp()`: the one check for the Android app vs a browser. |
| `src/services/errors.ts` | `reportError` — console always; optional Sentry when `VITE_SENTRY_DSN` is set. |
| `src/services/tts.ts` / `asr.ts` | Web Speech API wrappers; on Android, the device's TTS engine and speech recognizer. |
| `src/services/pwa.ts` | Install prompt + SW update registration (`virtual:pwa-register`); skipped in the Android app. |
| `android/` | Capacitor Android project; built and signed by `.github/workflows/android.yml`. |
| `src/data/offline.ts` + `extras.ts` | Per-CEFR-level offline loaders (lessons/vocab/quizzes + reading/listening/speaking pools). |
| `src/data/videos.ts` | Level-tagged curated YouTube list for the daily video mission. |
| `src/data/placement.ts` / `topics.ts` | Placement test + rotating daily topics / dialogue scenarios. |
| `src/utils/*` | Pure helpers: `json`, `aiSchemas`, `srs`, `score`, `missions`, `cycle` (the Sun–Thu / Fri–Sat week), `levelProgress`, `routing`, `progressCharts`, `backup`, `dailyCache`, `cloudMerge` (state ↔ Drive records, merge rules), `pendingSync`, `reminderLogic`. |
| `scripts/generate-content.mjs` | Build-time generator for offline JSON banks. |

## Key design decisions

- **Client-only, offline-first.** Settings are in-app. A service worker
  precaches the shell; content chunks cache on first use. AI-backed features
  (lesson/vocab/quiz/speaking) degrade to bundled JSON; Reading/Listening are
  offline-only by design; Dialogue Coach requires a live key.
- **Private by design.** The operator can't read anyone's learning data: it
  lives on the device and, optionally, in the learner's own Drive. Sync is
  opt-in and gated on `VITE_GOOGLE_CLIENT_ID`. Firestore rules deny all
  client access; only the reminder functions use it, through the Admin SDK.
- **Optional error monitoring.** `reportError` logs always; Sentry loads only
  when `VITE_SENTRY_DSN` is set.
- **Hash routing.** Screens are bookmarkable (`#/reading`) without a router
  library; browser back/forward follow the hash.
- **Daily Missions + Calendar.** Five operations (video, talk, reading,
  listening, speaking/grammar) as the checklist, with the words box outside it,
  and auto-complete where possible; calendar shows completed mission history.
- **Level progression.** Learned/mastered vocabulary thresholds can auto-promote
  CEFR level (`utils/levelProgress.ts`).
- **Provider abstraction.** Five providers share one `complete()` entry point;
  Gemini key is sent via header (not query string).
- **Code-split content.** Per-level offline packs are dynamic-`import()` chunks
  under `assets/content/`, excluded from the SW precache.

## Data flow (example: Daily Lesson)

1. `DailyLesson` screen calls `generateDailyLesson(level, topicForToday(...))`.
2. If no provider is configured (`isAIReady()` false) → pull a random lesson
   from `loadOfflineContent(level).lessons` (dynamically imported for that
   level).
3. Otherwise, build the prompt (verbatim from the original app) and call
   `complete()`, which dispatches to the configured provider's REST API.
4. Parse the JSON response (`parseJson`, with fence-stripping) and check its
   shape (`asLesson` in `src/utils/aiSchemas.ts`); on a parse, shape or
   network failure, fall back to offline content rather than showing an error.
5. Render the lesson explanation, then the 3-question quiz via the shared
   `QuizRunner` component.
6. On completion, `useLingo().completeLesson(correct)` awards points (+50
   once/day + 20/correct) and updates `localStorage`.
7. With Drive connected, `useCloudSync` diffs the change and uploads the changed records.

## Data flow (example: Speaking practice)

1. `Speaking` screen calls `generateSpeaking(level, topic)` (AI or offline
   fallback via `pickExtra`).
2. The learner reads a sentence aloud; `recognizeOnce()` (Web Speech ASR)
   returns a transcript.
3. `scoreSpeaking(target, heard)` computes an order-insensitive word-match
   percentage.
4. `addPoints` / `awardSpeakingPoints` awards speaking credit (full for the
   first round of the day, reduced after to prevent farming).
5. Browsers without speech recognition still see the sentence + model audio
   (graceful degradation).

## Daily Missions

`DailyMissions` shows a **five-item** checklist — the operations from
`data/operations.ts` — with the day's vocabulary in a separate box above it, so
"חמש ביום" really is five. Manual: video (embedded curated YouTube by level) and
talk. Auto: reading / listening (via `quizHistory` topics), speaking (via
`missionLog`), grammar (`dailyLessonCompletedText`). The words box is auto too —
5 saves today on a learning day, the memorization round on a review day — and
still awards +30 like the five, it just isn't one of them. `Calendar` aggregates
`missionLog` + quiz history by local `dateKeyFromTs`.

## Data flow (Drive sync)

1. The learner taps "חיבור ל-Google Drive". Google Identity Services opens its
   popup inside the click (the script is preloaded) and returns a
   `drive.appdata` token.
2. `useCloudSync` pulls: every `high5-*.json` file in the appDataFolder is
   read and merged (`mergeDeviceDocuments`). `mergePull` then merges that
   into local state. Records with a pending local edit keep the local copy;
   pending local deletes are replayed; local data from a different account is
   discarded. The merged state is applied, and whatever Drive lacks is
   uploaded.
3. From then on every state change is fingerprint-diffed (`diffForUpload`),
   recorded as pending, and written to this device's own file. Bursts are
   coalesced into one upload, and a landed write clears its pending ids.
4. A pull also runs on retry and when the tab returns to view (at most once a
   minute). On sign-out the device is cleared; "delete my data" removes every
   file and revokes access.

## Data flow (reminders)

1. Opting in registers the messaging SW (own scope) and gets an FCM token.
   `POST /api/reminder-register` validates it with a dry-run send and stores
   `{ pushToken, timezone, doneDate: null, seenDate: null, writeKeyHash }`. It
   returns `{ installId, writeKey }`, which the browser keeps.
2. The browser reports `seenDate` when the app opens and `doneDate` when every
   mission is done (`POST /api/reminder`, at most once per day each).
3. Hourly, `api/mission-reminder` pages through `reminders`, sends where it is
   18:00 locally and neither date is today, and removes installs whose token
   FCM reports dead.

## Android app

The Android app is the web build inside a Capacitor 8 WebView
(`capacitor.config.json`, `android/`). Every platform branch asks
`services/platform.ts`:

| Concern | Browser | Android app |
|---|---|---|
| Drive sign-in | Google Identity Services popup | `nativeGoogleAuth.ts`; Google refuses OAuth inside a WebView |
| Reminders | Web push through the reminder server | `nativeReminders.ts`: local notifications at the chosen hour; the server sees nothing |
| Speech | Web Speech API | `@capacitor-community/text-to-speech` and `speech-recognition`; the WebView has neither API |
| Offline | Workbox service worker | Files ship in the APK; no service worker |
| Install | PWA install prompt; Android browsers also get the APK link | — |

Reminders are rebuilt on every open and whenever the day's missions or the
reminder setting change: the next seven days are scheduled, with today dropped
once every mission is done. They are inexact alarms, so Android never asks for
the exact-alarm permission.

`.github/workflows/android.yml` has two jobs. `build` lints, type-checks and
tests, builds the web app, runs `cap sync` and builds the unsigned release APK,
with a read-only token and no secrets. On each push to `main`, `release`
downloads that APK, signs it with the permanent key (alias `high5`) and
publishes it as a release, which the website links to on Android. It runs no
repo or npm code, so the build's dependencies never see the key.

## Testing strategy

| Layer | Tool | Covers |
|---|---|---|
| Unit | Vitest | Pure logic + store (`useLingo`) + content offline/AI-fallback paths + coverage floors. |
| Integration | Vitest + RTL | Screens wired to `LingoProvider` (Settings, onboarding → dashboard). |
| E2E | Playwright | Desktop + mobile: onboarding, quiz, lesson, save-word, hash deep-link, dark mode. |
| Security / size | CI | `npm audit --omit=dev`, shell-bundle size gate, Dependabot. |
| Android build | `android.yml` | Gradle release build on every PR and push to `main`, signing on `main`; nothing on-device (see LLD, Android app). |

CI (`.github/workflows/ci.yml`) runs audit → lint → typecheck → coverage tests →
build → bundle gate, then Playwright E2E on Chromium (desktop + Pixel 5).

## Build-time content generation

`src/data/offline/*.json` are generated artifacts, not hand-written. Running
`node scripts/generate-content.mjs` expands the curated banks in
`scripts/content/*` into a deterministic (seeded RNG) year of daily
vocabulary / lessons / quizzes plus Reading / Listening / Speaking pools per
CEFR level. Grammar questions are built correct-by-construction from verified
conjugation/article/comparative tables, so every `correctIndex` is correct by
construction. Generated questions are drafted once into `scripts/content/questions/`
and then stay fixed; `content:check` fails on any wording that is not in
`scripts/content/approved/` (see `docs/CONTENT.md`). These files must exist for the build and `offline.test.ts` to
pass.

### The A1 course

A1 is a course of 175 lessons (875 words, five a day), not a year of calendar content. The
learner's position is `contentDay` in `utils/course.ts`; every A1 daily item is indexed by it.
All five operations of a course day are written, not generated:

| Operation | Source | Order |
| --- | --- | --- |
| Words | `scripts/content/a1-order.mjs` | 35 themes of 25 words, applied by `content-order.mjs` |
| Grammar | `scripts/content/a1-grammar.mjs` | 35 weekly foci, one lesson per day |
| Speaking | `scripts/content/a1-speaking.mjs` | round N practises grammar lesson N |
| Reading, listening | `scripts/content/passages*.mjs` | reordered by `content-align.mjs` so each week follows its words |

A2 follows the same course model for grammar and speaking: `scripts/content/a2-grammar.mjs`
holds 43 weekly foci, one lesson per course day (215 lessons for the 215-day course), and
`scripts/content/a2-speaking.mjs` one speaking round per lesson. A2 has 215 hand-written
readings and 215 listenings (the last 129 of each in `scripts/content/passages-extra16.mjs`),
one per course day. Its word bank adds 84 everyday A2 words that the CEFR-J list has and the
earlier rounds missed (`scripts/content/wordbank-extra17.mjs`, the last word round).

B1 is being extended the same way, to a 215-day course. Its word bank adds 653 B1 words that the
CEFR-J list has and no level taught yet (`scripts/content/wordbank-extra18.mjs` to
`wordbank-extra22.mjs`: verbs and adverbs, adjectives, then nouns). The B1 grammar syllabus
(`scripts/content/b1-grammar.mjs`) is written for all 215 days, five lessons a week over
43 weeks, and each lesson uses only words a B1 learner knows (`check-curated.mjs B1 --lessons`).
The 215 speaking rounds (`b1-speaking.mjs`, one per grammar lesson) are written too, and B1 has
216 hand-written readings and 216 listenings (the last 179 of each in
`scripts/content/passages-extra17.mjs` to `passages-extra22.mjs`), so every course day has its own
passage. One older B1 reading (the old harbor, in `passages-2026.mjs`) is above the B1 vocabulary
gate, so the app skips it for the generated text.

B2 is being extended the same way. Its word bank adds 765 B2 words that the CEFR-J list has and no
level taught yet (`scripts/content/wordbank-extra23.mjs` to `wordbank-extra27.mjs`: verbs,
adjectives, adverbs and nouns), so the B2 course grows from 53 to 206 days. They are taught in the
themed order of `scripts/content/b2-order.mjs`.
The B2 grammar syllabus (`scripts/content/b2-grammar.mjs`) is written for 205 days, five lessons a
week over 41 weeks, using only words a B2 learner knows (`check-curated.mjs B2 --lessons`);
`wordbank-extra28.mjs` adds the twenty everyday and grammar-term words those lessons needed.
The 205 B2 speaking rounds (`b2-speaking.mjs`, one per grammar lesson) are written too. Reading and listening pools hold 206 passages each (`passages-extra23`–`29`).

The C1 grammar syllabus (`scripts/content/c1-grammar.mjs`) is written for 205 days, five lessons a
week over 41 weeks, using only words a C1 learner knows (`check-curated.mjs C1 --lessons`).
The 205 C1 speaking rounds (`c1-speaking.mjs`, one per grammar lesson) are written too.

C1 is built the same way. CEFR-J has no C1 list, so `scripts/content/wordbank-extra29.mjs`
holds 772 C1 words written for the level (formal and academic verbs, adjectives, nouns and adverbs
that no earlier level teaches). With the 258 words C1 already had, the C1 course grows from 52 to
206 days, taught in the order of `scripts/content/c1-order.mjs`.
The C1 readings and listenings are `scripts/content/passages-extra30.mjs` to `passages-extra38.mjs`
(207 readings and 209 listenings, one list per round, wired into `READING_ROUNDS` and
`LISTENING_ROUNDS` in `generate-content.mjs`).

C2 is the top level. `scripts/content/wordbank-extra30.mjs` to `wordbank-extra33.mjs` add 362 C2 words
(599 in total), so the C2 course runs 120 days in the order of `scripts/content/c2-order.mjs`.
The C2 grammar syllabus (`c2-grammar.mjs`, 24 weeks of five lessons) and the 120 speaking rounds
(`c2-speaking.mjs`) use only words a C2 learner knows (`check-curated.mjs C2 --lessons`).
The C2 readings and listenings are `passages-extra39.mjs` to `passages-extra43.mjs` (119 readings
and 119 listenings). C2 has no level test, since there is no level above it.

A1, A2, B1, B2 and C1 end with a level test (`screens/LevelTest.tsx`, reached from the progress screen):
20 questions written by `buildLevelTest` in `scripts/generate-content.mjs` into
`offline/level-test.json`, 12 grammar questions spread over the written syllabus and 8 word
questions. 16 right answers (`LEVEL_TEST_PASS_RATIO` in `data/levelTest.ts`) move the learner
up a level through `passLevelTest`, with the same notice and points as the automatic promotion.

`scripts/check-curated.mjs` and `scripts/check-curated.test.mjs` check that the app's vocabulary
gate shows every one of them. Past day 175 the generated rotation takes over.

See `docs/LLD.md` for module-level detail.
