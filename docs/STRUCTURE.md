# Repository structure

Every file in this repo and what is inside it. The tree below is **generated** —
run `python .ai/skills/repo_tree/gen_tree.py --project . --output docs/STRUCTURE.md`
to refresh it, and never edit between the markers by hand.

<!-- BEGIN GENERATED TREE (depth=all entries=all) -->
```text
HighFive/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug.yml
│   │   └── feature.yml
│   ├── workflows/
│   │   ├── android.yml
│   │   ├── ci.yml
│   │   ├── docs.yml
│   │   ├── mission-reminder.yml
│   │   └── security.yml
│   ├── copilot-instructions.md                   # Copilot's copy of AGENTS.md (generated)
│   └── dependabot.yml
├── android/                                      # Capacitor Android project wrapping the web build (see LLD, Android app)
│   ├── app/
│   │   ├── src/
│   │   │   └── main/
│   │   │       ├── java/
│   │   │       │   └── io/
│   │   │       │       └── github/
│   │   │       │           └── joka7/
│   │   │       │               └── highfive/
│   │   │       │                   └── MainActivity.java  # Hands Google's Drive-consent result back to the sign-in plugin
│   │   │       ├── res/
│   │   │       │   ├── drawable/
│   │   │       │   │   └── splash.png
│   │   │       │   ├── drawable-land-hdpi/
│   │   │       │   │   └── splash.png
│   │   │       │   ├── drawable-land-mdpi/
│   │   │       │   │   └── splash.png
│   │   │       │   ├── drawable-land-xhdpi/
│   │   │       │   │   └── splash.png
│   │   │       │   ├── drawable-land-xxhdpi/
│   │   │       │   │   └── splash.png
│   │   │       │   ├── drawable-land-xxxhdpi/
│   │   │       │   │   └── splash.png
│   │   │       │   ├── drawable-port-hdpi/
│   │   │       │   │   └── splash.png
│   │   │       │   ├── drawable-port-mdpi/
│   │   │       │   │   └── splash.png
│   │   │       │   ├── drawable-port-xhdpi/
│   │   │       │   │   └── splash.png
│   │   │       │   ├── drawable-port-xxhdpi/
│   │   │       │   │   └── splash.png
│   │   │       │   ├── drawable-port-xxxhdpi/
│   │   │       │   │   └── splash.png
│   │   │       │   ├── layout/
│   │   │       │   │   └── activity_main.xml
│   │   │       │   ├── mipmap-anydpi-v26/
│   │   │       │   │   ├── ic_launcher.xml
│   │   │       │   │   └── ic_launcher_round.xml
│   │   │       │   ├── mipmap-hdpi/
│   │   │       │   │   ├── ic_launcher.png
│   │   │       │   │   ├── ic_launcher_background.png
│   │   │       │   │   ├── ic_launcher_foreground.png
│   │   │       │   │   └── ic_launcher_round.png
│   │   │       │   ├── mipmap-mdpi/
│   │   │       │   │   ├── ic_launcher.png
│   │   │       │   │   ├── ic_launcher_background.png
│   │   │       │   │   ├── ic_launcher_foreground.png
│   │   │       │   │   └── ic_launcher_round.png
│   │   │       │   ├── mipmap-xhdpi/
│   │   │       │   │   ├── ic_launcher.png
│   │   │       │   │   ├── ic_launcher_background.png
│   │   │       │   │   ├── ic_launcher_foreground.png
│   │   │       │   │   └── ic_launcher_round.png
│   │   │       │   ├── mipmap-xxhdpi/
│   │   │       │   │   ├── ic_launcher.png
│   │   │       │   │   ├── ic_launcher_background.png
│   │   │       │   │   ├── ic_launcher_foreground.png
│   │   │       │   │   └── ic_launcher_round.png
│   │   │       │   ├── mipmap-xxxhdpi/
│   │   │       │   │   ├── ic_launcher.png
│   │   │       │   │   ├── ic_launcher_background.png
│   │   │       │   │   ├── ic_launcher_foreground.png
│   │   │       │   │   └── ic_launcher_round.png
│   │   │       │   ├── values/
│   │   │       │   │   ├── strings.xml
│   │   │       │   │   └── styles.xml
│   │   │       │   └── xml/
│   │   │       │       └── file_paths.xml
│   │   │       └── AndroidManifest.xml
│   │   ├── .gitignore
│   │   ├── build.gradle
│   │   ├── capacitor.build.gradle
│   │   └── proguard-rules.pro
│   ├── gradle/
│   │   └── wrapper/
│   │       ├── gradle-wrapper.jar
│   │       └── gradle-wrapper.properties
│   ├── .gitignore
│   ├── build.gradle
│   ├── capacitor.settings.gradle
│   ├── gradle.properties
│   ├── gradlew
│   ├── gradlew.bat
│   ├── settings.gradle
│   └── variables.gradle
├── api/                                          # Vercel Serverless Functions — built independently of the Vite app,…
│   ├── _lib/                                     # Helpers shared by the functions; Vercel skips underscore paths, so these are…
│   │   ├── cronAuth.test.ts
│   │   ├── cronAuth.ts
│   │   ├── firebaseAdmin.ts
│   │   ├── http.test.ts
│   │   ├── http.ts
│   │   ├── reminderApi.test.ts
│   │   └── reminderApi.ts
│   ├── mission-reminder.ts                       # Hourly push-reminder sender over reminders/{installId}; who is due is…
│   ├── reminder-register.test.ts
│   ├── reminder-register.ts                      # POST: registers a browser install for push reminders (token + timezone only)
│   ├── reminder.test.ts
│   └── reminder.ts                               # POST: reports seen/done days for an install; DELETE: opts it out
├── docs/
│   ├── screenshots/
│   │   ├── daily-lesson.png
│   │   ├── daily-missions.png
│   │   ├── dashboard.png
│   │   ├── listening.png
│   │   ├── onboarding-level.png
│   │   ├── practice-quiz.png
│   │   ├── progress.png
│   │   ├── reading.png
│   │   ├── settings.png
│   │   └── vocabulary.png
│   ├── .structure-notes.toml
│   ├── CONTENT-TOPICS.md                         # Hand-written passage topics
│   ├── CONTENT.md                                # Learning content
│   ├── HLD.md                                    # High-Level Design
│   ├── LLD.md                                    # Low-Level Design
│   └── STRUCTURE.md                              # Repository structure
├── e2e/                                          # Playwright end-to-end specs, run via `npm run test:e2e`
│   ├── onboarding.spec.ts
│   ├── privacy.spec.ts
│   └── screenshots.spec.ts
├── public/                                       # Static assets + PWA manifest/service worker, served as-is by Vite
│   ├── fonts/
│   │   ├── heebo-hebrew.woff2
│   │   ├── heebo-latin.woff2
│   │   └── plus-jakarta-sans-latin.woff2
│   ├── apple-touch-icon.png
│   ├── favicon-32.png
│   ├── firebase-messaging-sw.js
│   ├── icon-192.png
│   ├── icon-512.png
│   ├── manifest.webmanifest
│   └── privacy.html
├── scripts/                                      # Content generation (`npm run content` rebuilds src/data/offline/*.json), the…
│   ├── content/                                  # Source word banks/passages the content generator reads
│   │   ├── approved/                             # Per level: the fingerprints of the wordings that were read
│   │   │   ├── a1.txt
│   │   │   ├── a2.txt
│   │   │   ├── b1.txt
│   │   │   ├── b2.txt
│   │   │   ├── c1.txt
│   │   │   └── c2.txt
│   │   ├── cefr/                                 # Open CEFR reference word lists (CEFR-J A1–B2, Octanove C1/C2) used only by…
│   │   │   ├── README.md                         # CEFR reference word lists
│   │   │   ├── cefrj-vocabulary-profile-1.5.csv
│   │   │   └── octanove-vocabulary-profile-c1c2-1.0.csv
│   │   ├── questions/                            # Per level: the fixed list of generated quiz questions and practice lessons
│   │   │   ├── a1.json
│   │   │   ├── a2.json
│   │   │   ├── b1.json
│   │   │   ├── b2.json
│   │   │   ├── c1.json
│   │   │   └── c2.json
│   │   ├── a1-grammar.mjs
│   │   ├── a1-grammar.test.mjs
│   │   ├── a1-order.mjs
│   │   ├── a1-speaking.mjs
│   │   ├── a1-speaking.test.mjs
│   │   ├── a2-grammar.mjs
│   │   ├── a2-grammar.test.mjs
│   │   ├── a2-order.mjs
│   │   ├── a2-speaking.mjs
│   │   ├── a2-speaking.test.mjs
│   │   ├── b1-grammar.mjs
│   │   ├── b1-grammar.test.mjs
│   │   ├── b1-order.mjs
│   │   ├── b1-speaking.mjs
│   │   ├── b1-speaking.test.mjs
│   │   ├── b2-grammar.mjs
│   │   ├── b2-grammar.test.mjs
│   │   ├── b2-order.mjs
│   │   ├── b2-speaking.mjs
│   │   ├── b2-speaking.test.mjs
│   │   ├── banks.mjs
│   │   ├── c1-grammar.mjs
│   │   ├── c1-grammar.test.mjs
│   │   ├── c1-order.mjs
│   │   ├── c1-speaking.mjs
│   │   ├── c1-speaking.test.mjs
│   │   ├── c2-grammar.mjs
│   │   ├── c2-grammar.test.mjs
│   │   ├── c2-order.mjs
│   │   ├── c2-speaking.mjs
│   │   ├── c2-speaking.test.mjs
│   │   ├── example-he.mjs
│   │   ├── exercises-2026.mjs                    # 2026 B2–C1 grammar items and A1–B2 skill quiz questions (second meanings,…
│   │   ├── level-overrides.mjs
│   │   ├── passages-2026.mjs                     # Two bilingual 2026 reading passages built on the new Band III words
│   │   ├── passages-extra.mjs
│   │   ├── passages-extra10.mjs
│   │   ├── passages-extra11.mjs
│   │   ├── passages-extra12.mjs
│   │   ├── passages-extra13.mjs
│   │   ├── passages-extra14.mjs
│   │   ├── passages-extra15.mjs
│   │   ├── passages-extra16.mjs
│   │   ├── passages-extra17.mjs
│   │   ├── passages-extra18.mjs
│   │   ├── passages-extra19.mjs
│   │   ├── passages-extra2.mjs
│   │   ├── passages-extra20.mjs
│   │   ├── passages-extra21.mjs
│   │   ├── passages-extra22.mjs
│   │   ├── passages-extra23.mjs
│   │   ├── passages-extra24.mjs
│   │   ├── passages-extra25.mjs
│   │   ├── passages-extra26.mjs
│   │   ├── passages-extra27.mjs
│   │   ├── passages-extra28.mjs
│   │   ├── passages-extra29.mjs
│   │   ├── passages-extra3.mjs
│   │   ├── passages-extra30.mjs
│   │   ├── passages-extra31.mjs
│   │   ├── passages-extra32.mjs
│   │   ├── passages-extra33.mjs
│   │   ├── passages-extra34.mjs
│   │   ├── passages-extra35.mjs
│   │   ├── passages-extra36.mjs
│   │   ├── passages-extra37.mjs
│   │   ├── passages-extra38.mjs
│   │   ├── passages-extra39.mjs
│   │   ├── passages-extra4.mjs
│   │   ├── passages-extra40.mjs
│   │   ├── passages-extra41.mjs
│   │   ├── passages-extra42.mjs
│   │   ├── passages-extra43.mjs
│   │   ├── passages-extra5.mjs
│   │   ├── passages-extra6.mjs
│   │   ├── passages-extra7.mjs
│   │   ├── passages-extra8.mjs
│   │   ├── passages-extra9.mjs
│   │   ├── passages.mjs
│   │   ├── speaking-gender.test.mjs
│   │   ├── synonyms.mjs                          # Groups of words too close in meaning to be options of one question
│   │   ├── wordbank-2026.mjs                     # Ministry of Education 2026 bagrut lists: Band I/II/III words and curriculum…
│   │   ├── wordbank-extra.mjs
│   │   ├── wordbank-extra10.mjs
│   │   ├── wordbank-extra11.mjs
│   │   ├── wordbank-extra12.mjs
│   │   ├── wordbank-extra13.mjs
│   │   ├── wordbank-extra14.mjs
│   │   ├── wordbank-extra15.mjs
│   │   ├── wordbank-extra16.mjs
│   │   ├── wordbank-extra17.mjs
│   │   ├── wordbank-extra18.mjs
│   │   ├── wordbank-extra19.mjs
│   │   ├── wordbank-extra2.mjs
│   │   ├── wordbank-extra20.mjs
│   │   ├── wordbank-extra21.mjs
│   │   ├── wordbank-extra22.mjs
│   │   ├── wordbank-extra23.mjs
│   │   ├── wordbank-extra24.mjs
│   │   ├── wordbank-extra25.mjs
│   │   ├── wordbank-extra26.mjs
│   │   ├── wordbank-extra27.mjs
│   │   ├── wordbank-extra28.mjs
│   │   ├── wordbank-extra29.mjs
│   │   ├── wordbank-extra3.mjs
│   │   ├── wordbank-extra30.mjs
│   │   ├── wordbank-extra31.mjs
│   │   ├── wordbank-extra32.mjs
│   │   ├── wordbank-extra33.mjs
│   │   ├── wordbank-extra4.mjs
│   │   ├── wordbank-extra5.mjs
│   │   ├── wordbank-extra6.mjs
│   │   ├── wordbank-extra7.mjs
│   │   ├── wordbank-extra8.mjs
│   │   ├── wordbank-extra9.mjs
│   │   └── wordbank-level-moves.mjs
│   ├── approve-content.mjs                       # `npm run content:unread` / `content:approve`: lists the unread items of a…
│   ├── check-content.mjs                         # `npm run content:check`: checks the shipped content against the content…
│   ├── check-curated.mjs
│   ├── check-curated.test.mjs
│   ├── content-align.mjs
│   ├── content-align.test.mjs
│   ├── content-approval.mjs                      # Fingerprints of the shipped words, lessons, questions and passages, and which…
│   ├── content-approval.test.mjs
│   ├── content-order.mjs
│   ├── content-order.test.mjs
│   ├── content-questions.mjs                     # Seeded reordering of hand-written quiz options, so the right answer isn't…
│   ├── content-questions.test.mjs
│   ├── content-rules.mjs                         # The pure content rules: CEFR list parsing, inflection-aware word levels,…
│   ├── content-rules.test.mjs
│   ├── content-schedule.mjs                      # Which bank words each day teaches (wordIndicesForDay), so day sets don't…
│   ├── content-schedule.test.mjs
│   ├── content-text.mjs                          # Finds a taught word or phrase inside its example sentence, for quiz blanks
│   ├── content-text.test.mjs
│   ├── gen-android-icons.mjs                     # Renders the Android launcher icons and splash screens from public/icon-512.png
│   ├── generate-content.mjs
│   ├── question-bank.mjs                         # Looks questions up in the fixed list; writes missing ones only when drafting
│   ├── question-bank.test.mjs
│   └── shipped-content.mjs                       # Reads the shipped content and the approved lists for the content checks
├── src/                                          # The Vite app: screens, components, state (useLingo), and content/offline…
│   ├── components/                               # Shared UI: cards, quiz runner, error boundary
│   │   ├── AppUpdateCard.test.tsx
│   │   ├── AppUpdateCard.tsx
│   │   ├── Card.tsx
│   │   ├── ErrorBoundary.test.tsx
│   │   ├── ErrorBoundary.tsx
│   │   ├── GithubIcon.tsx
│   │   ├── HandBoard.test.tsx
│   │   ├── HandBoard.tsx
│   │   ├── MiniBarChart.tsx
│   │   ├── QuizRunner.test.tsx
│   │   ├── QuizRunner.tsx
│   │   ├── Spinner.tsx
│   │   ├── Tile.tsx
│   │   ├── WordCard.test.tsx
│   │   └── WordCard.tsx
│   ├── data/                                     # Curriculum data (word banks, topics, videos) and the bundled offline content…
│   │   ├── offline/                              # Bundled per-level (A1-C2) quiz/listening/reading/speaking content, used…
│   │   │   ├── a1.listening.curated.json
│   │   │   ├── a1.listening.q1.json
│   │   │   ├── a1.listening.q2.json
│   │   │   ├── a1.listening.q3.json
│   │   │   ├── a1.listening.q4.json
│   │   │   ├── a1.q1.json
│   │   │   ├── a1.q2.json
│   │   │   ├── a1.q3.json
│   │   │   ├── a1.q4.json
│   │   │   ├── a1.reading.curated.json
│   │   │   ├── a1.reading.q1.json
│   │   │   ├── a1.reading.q2.json
│   │   │   ├── a1.reading.q3.json
│   │   │   ├── a1.reading.q4.json
│   │   │   ├── a1.speaking.curated.json
│   │   │   ├── a1.speaking.q1.json
│   │   │   ├── a1.speaking.q2.json
│   │   │   ├── a1.speaking.q3.json
│   │   │   ├── a1.speaking.q4.json
│   │   │   ├── a2.listening.curated.json
│   │   │   ├── a2.listening.q1.json
│   │   │   ├── a2.listening.q2.json
│   │   │   ├── a2.listening.q3.json
│   │   │   ├── a2.listening.q4.json
│   │   │   ├── a2.q1.json
│   │   │   ├── a2.q2.json
│   │   │   ├── a2.q3.json
│   │   │   ├── a2.q4.json
│   │   │   ├── a2.reading.curated.json
│   │   │   ├── a2.reading.q1.json
│   │   │   ├── a2.reading.q2.json
│   │   │   ├── a2.reading.q3.json
│   │   │   ├── a2.reading.q4.json
│   │   │   ├── a2.speaking.curated.json
│   │   │   ├── a2.speaking.q1.json
│   │   │   ├── a2.speaking.q2.json
│   │   │   ├── a2.speaking.q3.json
│   │   │   ├── a2.speaking.q4.json
│   │   │   ├── b1.listening.curated.json
│   │   │   ├── b1.listening.q1.json
│   │   │   ├── b1.listening.q2.json
│   │   │   ├── b1.listening.q3.json
│   │   │   ├── b1.listening.q4.json
│   │   │   ├── b1.q1.json
│   │   │   ├── b1.q2.json
│   │   │   ├── b1.q3.json
│   │   │   ├── b1.q4.json
│   │   │   ├── b1.reading.curated.json
│   │   │   ├── b1.reading.q1.json
│   │   │   ├── b1.reading.q2.json
│   │   │   ├── b1.reading.q3.json
│   │   │   ├── b1.reading.q4.json
│   │   │   ├── b1.speaking.curated.json
│   │   │   ├── b1.speaking.q1.json
│   │   │   ├── b1.speaking.q2.json
│   │   │   ├── b1.speaking.q3.json
│   │   │   ├── b1.speaking.q4.json
│   │   │   ├── b2.listening.curated.json
│   │   │   ├── b2.listening.q1.json
│   │   │   ├── b2.listening.q2.json
│   │   │   ├── b2.listening.q3.json
│   │   │   ├── b2.listening.q4.json
│   │   │   ├── b2.q1.json
│   │   │   ├── b2.q2.json
│   │   │   ├── b2.q3.json
│   │   │   ├── b2.q4.json
│   │   │   ├── b2.reading.curated.json
│   │   │   ├── b2.reading.q1.json
│   │   │   ├── b2.reading.q2.json
│   │   │   ├── b2.reading.q3.json
│   │   │   ├── b2.reading.q4.json
│   │   │   ├── b2.speaking.curated.json
│   │   │   ├── b2.speaking.q1.json
│   │   │   ├── b2.speaking.q2.json
│   │   │   ├── b2.speaking.q3.json
│   │   │   ├── b2.speaking.q4.json
│   │   │   ├── c1.listening.curated.json
│   │   │   ├── c1.listening.q1.json
│   │   │   ├── c1.listening.q2.json
│   │   │   ├── c1.listening.q3.json
│   │   │   ├── c1.listening.q4.json
│   │   │   ├── c1.q1.json
│   │   │   ├── c1.q2.json
│   │   │   ├── c1.q3.json
│   │   │   ├── c1.q4.json
│   │   │   ├── c1.reading.curated.json
│   │   │   ├── c1.reading.q1.json
│   │   │   ├── c1.reading.q2.json
│   │   │   ├── c1.reading.q3.json
│   │   │   ├── c1.reading.q4.json
│   │   │   ├── c1.speaking.curated.json
│   │   │   ├── c1.speaking.q1.json
│   │   │   ├── c1.speaking.q2.json
│   │   │   ├── c1.speaking.q3.json
│   │   │   ├── c1.speaking.q4.json
│   │   │   ├── c2.listening.curated.json
│   │   │   ├── c2.listening.q1.json
│   │   │   ├── c2.listening.q2.json
│   │   │   ├── c2.listening.q3.json
│   │   │   ├── c2.listening.q4.json
│   │   │   ├── c2.q1.json
│   │   │   ├── c2.q2.json
│   │   │   ├── c2.q3.json
│   │   │   ├── c2.q4.json
│   │   │   ├── c2.reading.curated.json
│   │   │   ├── c2.reading.q1.json
│   │   │   ├── c2.reading.q2.json
│   │   │   ├── c2.reading.q3.json
│   │   │   ├── c2.reading.q4.json
│   │   │   ├── c2.speaking.curated.json
│   │   │   ├── c2.speaking.q1.json
│   │   │   ├── c2.speaking.q2.json
│   │   │   ├── c2.speaking.q3.json
│   │   │   ├── c2.speaking.q4.json
│   │   │   ├── course-length.json
│   │   │   ├── level-test.json
│   │   │   └── vocab-index.json
│   │   ├── course-length.ts
│   │   ├── extras.ts
│   │   ├── level-vocabulary.ts
│   │   ├── levelTest.test.ts
│   │   ├── levelTest.ts
│   │   ├── offline.test.ts
│   │   ├── offline.ts
│   │   ├── operations.test.ts
│   │   ├── operations.ts
│   │   ├── placement.test.ts
│   │   ├── placement.ts
│   │   ├── starter-words.ts
│   │   ├── todays-words.ts
│   │   ├── topics.test.ts
│   │   ├── topics.ts
│   │   └── videos.ts
│   ├── hooks/                                    # Small reusable React hooks (local reminders, online-status)
│   │   ├── useLocalReminder.test.tsx
│   │   ├── useLocalReminder.ts
│   │   ├── useOnlineStatus.ts
│   │   ├── useReminderReports.test.tsx
│   │   └── useReminderReports.ts
│   ├── screens/                                  # One file per app screen/route
│   │   ├── Calendar.tsx
│   │   ├── DailyLesson.tsx
│   │   ├── DailyMissions.test.tsx
│   │   ├── DailyMissions.tsx
│   │   ├── Dashboard.tsx
│   │   ├── DialogueCoach.test.tsx
│   │   ├── DialogueCoach.tsx
│   │   ├── ExamWords.test.tsx
│   │   ├── ExamWords.tsx
│   │   ├── LevelTest.test.tsx
│   │   ├── LevelTest.tsx
│   │   ├── Listening.tsx
│   │   ├── Memorize.tsx
│   │   ├── Onboarding.tsx
│   │   ├── PracticeQuiz.tsx
│   │   ├── Progress.tsx
│   │   ├── Reading.tsx
│   │   ├── Review.tsx
│   │   ├── SavedWords.test.tsx
│   │   ├── SavedWords.tsx
│   │   ├── Settings.integration.test.tsx
│   │   ├── Settings.modelPicker.test.tsx
│   │   ├── Settings.tsx
│   │   ├── Speaking.tsx
│   │   └── Vocabulary.tsx
│   ├── services/                                 # External integrations: AI provider, Drive sync, TTS/ASR, push and Android…
│   │   ├── ai.test.ts
│   │   ├── ai.ts
│   │   ├── appLifecycle.ts
│   │   ├── appUpdate.test.ts
│   │   ├── appUpdate.ts
│   │   ├── asr.test.ts
│   │   ├── asr.ts
│   │   ├── cloud.ts
│   │   ├── content.test.ts
│   │   ├── content.ts
│   │   ├── driveSync.test.ts
│   │   ├── driveSync.ts
│   │   ├── errors.test.ts
│   │   ├── errors.ts
│   │   ├── firebase.ts
│   │   ├── nativeGoogleAuth.test.ts
│   │   ├── nativeGoogleAuth.ts
│   │   ├── nativeReminders.test.ts
│   │   ├── nativeReminders.ts
│   │   ├── platform.ts
│   │   ├── prefs.test.ts
│   │   ├── prefs.ts
│   │   ├── push.test.ts
│   │   ├── push.ts
│   │   ├── pwa.test.ts
│   │   ├── pwa.ts
│   │   ├── reminders.test.ts
│   │   ├── reminders.ts
│   │   ├── tts.test.ts
│   │   └── tts.ts
│   ├── store/                                    # UseLingo — the app's central state/context provider
│   │   ├── useCloudSync.test.tsx
│   │   ├── useCloudSync.ts
│   │   ├── useLingo.test.tsx
│   │   └── useLingo.tsx
│   ├── utils/                                    # Pure logic: spaced-repetition (SRS), scoring, cycles, missions, backup/restore
│   │   ├── aiSchemas.test.ts
│   │   ├── aiSchemas.ts
│   │   ├── androidApk.test.ts
│   │   ├── androidApk.ts
│   │   ├── backup.test.ts
│   │   ├── backup.ts
│   │   ├── cloudMerge.test.ts
│   │   ├── cloudMerge.ts
│   │   ├── course.test.ts
│   │   ├── course.ts
│   │   ├── cycle.test.ts
│   │   ├── cycle.ts
│   │   ├── daily.test.ts
│   │   ├── daily.ts
│   │   ├── dailyCache.test.ts
│   │   ├── dailyCache.ts
│   │   ├── examDate.test.ts
│   │   ├── examDate.ts
│   │   ├── json.test.ts
│   │   ├── json.ts
│   │   ├── levelProgress.test.ts
│   │   ├── levelProgress.ts
│   │   ├── memorize.test.ts
│   │   ├── memorize.ts
│   │   ├── missions.test.ts
│   │   ├── missions.ts
│   │   ├── pendingSync.test.ts
│   │   ├── pendingSync.ts
│   │   ├── progressCharts.test.ts
│   │   ├── progressCharts.ts
│   │   ├── reminderLogic.test.ts
│   │   ├── reminderLogic.ts
│   │   ├── routing.test.ts
│   │   ├── routing.ts
│   │   ├── score.test.ts
│   │   ├── score.ts
│   │   ├── srs.test.ts
│   │   ├── srs.ts
│   │   ├── vocabulary.test.ts
│   │   └── vocabulary.ts
│   ├── App.integration.test.tsx
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   ├── modeldispatcher.config.ts
│   ├── test-setup.ts
│   └── types.ts
├── .ai                                           # Ogen-ai submodule — the shared source of rules, skills and the ai-sync…
├── .ai-sync-state.json                           # Which generated files ai-sync owns, so a re-run never overwrites a…
├── .env.example
├── .gitignore
├── .gitleaksignore
├── .gitmodules
├── AGENTS.md                                     # The compiled coding rules every AI assistant reads — generated, do not…
├── CLAUDE.md                                     # Claude Code's copy of AGENTS.md (generated)
├── GEMINI.md                                     # Gemini CLI's copy of AGENTS.md (generated)
├── LICENSE
├── README.md                                     # High5 ✋
├── SECURITY.md                                   # Security Policy
├── ai-config.toml                                # Which rule fragments and target tools ai-sync compiles for this repo
├── capacitor.config.json                         # Capacitor app id, name and web build folder for the Android app
├── eslint.config.js
├── firestore.rules
├── index.html
├── package-lock.json
├── package.json
├── playwright.config.ts
├── stitch-prompt.md                              # Google Stitch Prompt
├── tsconfig.api.json                             # Strict type-check for api/ (Node), run by `npm run typecheck`
├── tsconfig.json
├── vercel.json
├── vite-env.d.ts
└── vite.config.ts
```
<!-- END GENERATED TREE -->
