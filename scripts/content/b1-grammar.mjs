// The B1 grammar syllabus: one lesson per learning day, five a week.
//
// It follows the A1 and A2 syllabi (a1-grammar.mjs, a2-grammar.mjs) in shape and
// rules. The app shows `lessons[courseDay]` (see src/utils/course.ts), so lesson N
// here is what a B1 learner meets on their Nth finished day. Every learner-visible
// English word is an A1, A2 or B1 card word or a starter word
// (`node scripts/check-curated.mjs B1 --lessons` checks it), so each lesson can be
// shown in order.
//
// Each lesson: a Hebrew explanation with English examples, then 3 questions.
// The 43 weekly foci are listed below, and every week has its five lessons.

const gap = (sentence, options, correctIndex, explanation) => ({
  question: sentence,
  questionHe: `השלימו: ${sentence}`,
  options,
  optionsHe: options,
  correctIndex,
  explanation,
});
const pick = (question, questionHe, options, correctIndex, explanation) => ({
  question,
  questionHe,
  options,
  optionsHe: options,
  correctIndex,
  explanation,
});
const lesson = (title, explanation, questions) => ({ title, explanation, questions });

/** The 43 weekly foci, in teaching order (the last week has five lessons: 215 days). */
export const B1_GRAMMAR_WEEKS = [
  { week: 1, title: "Review: past and present perfect", titleHe: "חזרה: עבר והווה מושלם" },
  { week: 2, title: "Present perfect continuous", titleHe: "הווה מושלם ממושך" },
  { week: 3, title: "Present perfect continuous or simple", titleHe: "הווה מושלם ממושך או פשוט" },
  { week: 4, title: "Past perfect", titleHe: "עבר מושלם" },
  { week: 5, title: "Past perfect or past simple", titleHe: "עבר מושלם או עבר פשוט" },
  { week: 6, title: "Past tenses in a story", titleHe: "זמני עבר בסיפור" },
  { week: 7, title: "Future continuous and future perfect", titleHe: "עתיד ממושך ועתיד מושלם" },
  { week: 8, title: "Talking about the future", titleHe: "דרכים לדבר על העתיד" },
  { week: 9, title: "Second conditional", titleHe: "תנאי שני" },
  { week: 10, title: "Wish and if only", titleHe: "wish ו-if only" },
  { week: 11, title: "Third conditional", titleHe: "תנאי שלישי" },
  { week: 12, title: "If, unless, as long as", titleHe: "if, unless, as long as" },
  { week: 13, title: "Review: conditionals", titleHe: "חזרה: משפטי תנאי" },
  { week: 14, title: "The passive: present and past", titleHe: "סביל: הווה ועבר" },
  { week: 15, title: "The passive: perfect, future and modals", titleHe: "סביל: מושלם, עתיד ומודלים" },
  { week: 16, title: "Have something done", titleHe: "have something done" },
  { week: 17, title: "Defining relative clauses", titleHe: "משפטי זיקה מגדירים" },
  { week: 18, title: "Non-defining relative clauses", titleHe: "משפטי זיקה לא מגדירים" },
  { week: 19, title: "Relative clauses with prepositions", titleHe: "משפטי זיקה עם מילות יחס" },
  { week: 20, title: "Reported speech: statements", titleHe: "דיבור עקיף: משפטים" },
  { week: 21, title: "Reported speech: questions and orders", titleHe: "דיבור עקיף: שאלות ופקודות" },
  { week: 22, title: "Reporting verbs", titleHe: "פעלי דיווח" },
  { week: 23, title: "Indirect and complex questions", titleHe: "שאלות עקיפות ומורכבות" },
  { week: 24, title: "Gerund and infinitive 1", titleHe: "gerund ו-infinitive 1" },
  { week: 25, title: "Gerund and infinitive 2", titleHe: "gerund ו-infinitive 2" },
  { week: 26, title: "Modals of deduction", titleHe: "מודלים של הסקה" },
  { week: 27, title: "Modals in the past", titleHe: "מודלים בעבר" },
  { week: 28, title: "Must, have to, need to, needn't", titleHe: "חובה וצורך" },
  { week: 29, title: "Used to, would, get used to", titleHe: "used to, would ו-get used to" },
  { week: 30, title: "Quantifiers", titleHe: "מילות כמות" },
  { week: 31, title: "Too, enough, so, such", titleHe: "too, enough, so, such" },
  { week: 32, title: "Comparing", titleHe: "השוואה" },
  { week: 33, title: "Adjectives and adverbs", titleHe: "תארים ותוארי פועל" },
  { week: 34, title: "Prepositions after words", titleHe: "מילות יחס אחרי מילים" },
  { week: 35, title: "Phrasal verbs 1", titleHe: "פעלים מורכבים 1" },
  { week: 36, title: "Phrasal verbs 2", titleHe: "פעלים מורכבים 2" },
  { week: 37, title: "Linking: contrast and reason", titleHe: "קישור: ניגוד וסיבה" },
  { week: 38, title: "Linking: result, purpose and time", titleHe: "קישור: תוצאה, מטרה וזמן" },
  { week: 39, title: "Writing and linking ideas", titleHe: "כתיבה וחיבור רעיונות" },
  { week: 40, title: "Emphasis and word order", titleHe: "הדגשה וסדר מילים" },
  { week: 41, title: "Question tags and short answers", titleHe: "question tags ותשובות קצרות" },
  { week: 42, title: "Review: tenses and modals", titleHe: "חזרה: זמנים ומודלים" },
  { week: 43, title: "Review: everything together", titleHe: "חזרה כללית" },
];

export const B1_GRAMMAR = [
  // --- Week 1: review of past and present perfect -----------------------------
  lesson(
    "Present perfect or past simple? (חזרה)",
    "הווה מושלם (have/has + צורה שלישית) מדבר על חוויה או על משהו שחשוב עכשיו, בלי לומר מתי: I have seen that movie. עבר פשוט מדבר על זמן מסוים בעבר: I saw that movie last week.",
    [
      gap("I ___ that movie last week.", ["saw", "have seen", "see", "has seen"], 0, "last week הוא זמן מסוים, לכן עבר פשוט: saw."),
      gap("She ___ to the sea three times.", ["has been", "was", "is", "go"], 0, "אין זמן מסוים, ויש מספר פעמים, לכן הווה מושלם: has been."),
      gap("When ___ you buy this bag?", ["did", "have", "do", "has"], 0, "שאלה עם when דורשת עבר פשוט: did."),
    ],
  ),
  lesson(
    "Past participles review (צורה שלישית)",
    "בפעלים לא סדירים צריך לזכור את הצורה השלישית: write → written, take → taken, give → given, break → broken, speak → spoken, choose → chosen. בפעלים רגילים היא זהה לעבר: worked.",
    [
      pick("What is the third form of break?", "מהי הצורה השלישית של break?", ["broken", "broke", "breaked", "breaking"], 0, "הצורה השלישית של break היא broken."),
      gap("I have never ___ a horse.", ["ridden", "rode", "ride", "riding"], 0, "אחרי have never בא past participle: ridden."),
      gap("She has already ___ the letter.", ["written", "wrote", "write", "writing"], 0, "אחרי has already בא past participle: written."),
    ],
  ),
  lesson(
    "So far, recently, this week (מילות זמן)",
    "עם הווה מושלם משתמשים במילים שמדברות על תקופה שעוד נמשכת: so far (עד עכשיו), recently (לאחרונה), this week (השבוע), today (היום). I have seen three movies this week.",
    [
      gap("I have read two books ___ this month.", ["so far", "last year", "yesterday", "ago"], 0, "so far מתאים להווה מושלם: עד עכשיו."),
      gap("We have had a lot of rain ___.", ["recently", "last week", "in 2010", "yesterday"], 0, "recently מתאים להווה מושלם."),
      gap("He has called me three times ___.", ["today", "yesterday", "last night", "ago"], 0, "today הוא עדיין חלק מהיום, לכן הווה מושלם."),
    ],
  ),
  lesson(
    "Ever, never, already, yet (חזרה)",
    "ever בשאלות (Have you ever…?), never בשלילה (I have never…), already בחיוב (I have already…), ו-yet בסוף שאלה או שלילה (Have you finished yet? I haven't finished yet).",
    [
      gap("Have you ___ been to the sea?", ["ever", "since", "ago", "for"], 0, "בשאלה אומרים ever."),
      gap("She has ___ finished her homework. She is free now.", ["already", "yet", "ever", "never"], 0, "כבר סיימה: already."),
      gap("I haven't read the news ___.", ["yet", "already", "ever", "never"], 0, "בשלילה, בסוף המשפט: yet."),
    ],
  ),
  lesson(
    "Review: a short story (סיפור קצר)",
    "כשמספרים על משהו שנמשך עד עכשיו משתמשים בהווה מושלם, ובסיפור על זמן מסוים בעבר משתמשים בעבר פשוט: I have lived here for ten years. I moved here in 2015.",
    [
      gap("I have lived here ___ ten years.", ["for", "since", "ago", "yet"], 0, "ten years הוא פרק זמן, לכן for."),
      gap("I moved here ___ 2015.", ["in", "for", "since", "ago"], 0, "עם שנה בעבר, in 2015."),
      gap("She has worked in this office ___ she was twenty.", ["since", "for", "ago", "yet"], 0, "since she was twenty: מאז."),
    ],
  ),

  // --- Week 2: present perfect continuous -------------------------------------
  lesson(
    "I have been working (הווה מושלם ממושך)",
    "הווה מושלם ממושך בנוי מ-have/has + been + פועל עם ing. הוא מדבר על פעולה שהתחילה בעבר ונמשכת עד עכשיו: I have been waiting for an hour. She has been studying all day.",
    [
      gap("I have ___ waiting for an hour.", ["been", "be", "being", "was"], 0, "המבנה: have been + ing."),
      gap("She has been ___ all day.", ["studying", "study", "studied", "studies"], 0, "אחרי been בא הפועל עם ing: studying."),
      gap("They ___ been playing since morning.", ["have", "has", "do", "are"], 0, "עם they: have been playing."),
    ],
  ),
  lesson(
    "How long? For and since (כמה זמן)",
    "הווה מושלם ממושך הולך עם for (פרק זמן) ו-since (נקודת התחלה): I have been living here for two years. He has been working since eight. שואלים: How long have you been waiting?",
    [
      gap("How ___ have you been waiting?", ["long", "many", "much", "often"], 0, "שואלים על זמן: How long?"),
      gap("I have been learning to swim ___ three years.", ["for", "since", "ago", "yet"], 0, "three years הוא פרק זמן: for."),
      gap("He has been working here ___ 2020.", ["since", "for", "ago", "yet"], 0, "2020 היא נקודת התחלה: since."),
    ],
  ),
  lesson(
    "Recently and lately (לאחרונה)",
    "משתמשים בהווה מושלם ממושך גם לתיאור משהו שקורה בזמן האחרון: I have been feeling tired lately. It has been raining a lot recently.",
    [
      gap("I have been feeling tired ___.", ["lately", "yesterday", "last year", "ago"], 0, "lately מתאים להווה מושלם ממושך."),
      gap("It has been ___ a lot recently.", ["raining", "rain", "rained", "rains"], 0, "אחרי been בא הפועל עם ing: raining."),
      gap("She has been ___ a lot of coffee lately.", ["drinking", "drank", "drink", "drinks"], 0, "has been + ing: drinking."),
    ],
  ),
  lesson(
    "Questions and negatives (שאלות ושלילה)",
    "בשאלה have/has בא לפני הנושא: Have you been running? Has she been working? בשלילה: I haven't been sleeping well. He hasn't been eating much.",
    [
      gap("___ you been running?", ["Have", "Has", "Did", "Are"], 0, "עם you: Have you been running?"),
      gap("She ___ been eating much.", ["hasn't", "haven't", "didn't", "isn't"], 0, "עם she בשלילה: hasn't been eating."),
      gap("What have you been ___?", ["doing", "do", "did", "does"], 0, "אחרי been בא הפועל עם ing: doing."),
    ],
  ),
  lesson(
    "Result you can see now (תוצאה שרואים עכשיו)",
    "הווה מושלם ממושך מסביר מצב שרואים עכשיו: Your eyes are red. Have you been crying? The floor is wet. It has been raining.",
    [
      gap("You look tired. ___ you been working all night?", ["Have", "Did", "Are", "Do"], 0, "מסבירים את המצב עכשיו: Have you been working?"),
      gap("The grass is wet. It has been ___.", ["raining", "rain", "rained", "rains"], 0, "has been + ing: raining."),
      gap("He is very tired. He has been ___.", ["running", "run", "ran", "runs"], 0, "has been + ing: running."),
    ],
  ),

  // --- Week 3: present perfect continuous or simple --------------------------
  lesson(
    "Continuing action or finished result",
    "הווה מושלם ממושך מדגיש את הפעולה והזמן: I have been painting the kitchen (עדיין לא סיימתי). הווה מושלם פשוט מדגיש את התוצאה: I have painted the kitchen (סיימתי).",
    [
      gap("I have ___ the kitchen. It looks great now.", ["painted", "been painting", "paint", "painting"], 0, "הפעולה גמורה והתוצאה נראית: painted."),
      gap("She is still working. She has been ___ all day.", ["working", "worked", "work", "works"], 0, "הפעולה נמשכת: been working."),
      gap("I have ___ three emails this morning.", ["written", "been writing", "write", "writing"], 0, "כשסופרים תוצאות, הווה מושלם פשוט: written."),
    ],
  ),
  lesson(
    "How many or how long? (כמה או כמה זמן)",
    "How long? עם הווה מושלם ממושך (על הזמן): How long have you been reading? How many? עם הווה מושלם פשוט (על הכמות): How many pages have you read?",
    [
      gap("How ___ pages have you read?", ["many", "long", "much", "often"], 0, "שואלים על כמות עם הווה מושלם פשוט: How many?"),
      gap("How ___ have you been reading?", ["long", "many", "old", "far"], 0, "שואלים על זמן: How long?"),
      gap("I have been ___ for two hours, and I have written ten pages.", ["writing", "written", "write", "wrote"], 0, "הזמן הוא פרק זמן שנמשך: been writing."),
    ],
  ),
  lesson(
    "Verbs we don't use with -ing (פעלי מצב)",
    "פעלים שמתארים מצב, כמו know, like, love, want, have (להחזיק) ו-be, לא באים בצורה ממושכת: I have known him for years. לא: I have been knowing him.",
    [
      gap("I have ___ her for five years.", ["known", "been knowing", "knew", "know"], 0, "know הוא פועל מצב: have known."),
      gap("I have ___ the answer since yesterday.", ["known", "been knowing", "know", "knowing"], 0, "know הוא פועל מצב, לכן בהווה מושלם פשוט: have known."),
      gap("She has ___ this phone for two years.", ["had", "been having", "have", "has"], 0, "have במובן של להחזיק הוא פועל מצב: has had."),
    ],
  ),
  lesson(
    "For and since review (for ו-since)",
    "for בא עם פרק זמן (for two weeks) ו-since עם נקודת התחלה (since Monday). שניהם הולכים עם הווה מושלם פשוט או ממושך.",
    [
      gap("We have been friends ___ ten years.", ["for", "since", "ago", "yet"], 0, "ten years הוא פרק זמן."),
      gap("It has been snowing ___ this morning.", ["since", "for", "ago", "yet"], 0, "this morning היא נקודת התחלה."),
      gap("He has not called ___ last week.", ["since", "for", "ago", "yet"], 0, "last week היא נקודת התחלה."),
    ],
  ),
  lesson(
    "Review: which one? (חזרה)",
    "חזרה: ממושך לפעולה שנמשכת או תיאור זמן (have been working), פשוט לתוצאה, כמות או פעלי מצב (have finished, have known).",
    [
      gap("I have ___ the book. Now I can give it back.", ["finished", "been finishing", "finish", "finishing"], 0, "התוצאה: have finished."),
      gap("She has been ___ for her keys for ten minutes.", ["looking", "looked", "look", "looks"], 0, "הפעולה נמשכת: been looking."),
      gap("How long ___ you known him?", ["have", "did", "do", "are"], 0, "know הוא פועל מצב: How long have you known him?"),
    ],
  ),

  // --- Week 4: past perfect ---------------------------------------------------
  lesson(
    "Had + past participle (עבר מושלם)",
    "עבר מושלם בנוי מ-had + צורה שלישית. הוא מדבר על פעולה שקרתה לפני פעולה אחרת בעבר: When I arrived, the movie had started. הוא זהה לכל הגופים: I had, she had, they had.",
    [
      gap("When I arrived, the movie ___ started.", ["had", "has", "have", "was"], 0, "פעולה מוקדמת בעבר: had started."),
      gap("She ___ already left when I called.", ["had", "has", "have", "is"], 0, "had already left."),
      gap("They had ___ dinner before we came.", ["finished", "finish", "finishing", "finishes"], 0, "אחרי had בא past participle: finished."),
    ],
  ),
  lesson(
    "The earlier event (הפעולה המוקדמת)",
    "אם שני דברים קרו בעבר, הראשון בעבר מושלם והשני בעבר פשוט: The train had left (קודם) when we got to the station (אחר כך).",
    [
      gap("We missed the train. It ___ before we got to the station.", ["had left", "leaving", "leaves", "has left"], 0, "הרכבת עזבה קודם, לכן had left."),
      gap("When she got home, her brother ___ the dinner.", ["had made", "makes", "has made", "is making"], 0, "האחות הגיעה אחרי שאחיה הכין: had made."),
      gap("I was sad because my friend ___ moved away.", ["had", "has", "have", "is"], 0, "הסיבה הקודמת: had moved."),
    ],
  ),
  lesson(
    "Already, just, by the time",
    "עם עבר מושלם משתמשים ב-already (כבר), just (הרגע) וב-by the time (עד ש): By the time we arrived, the shop had closed. I had just sat down when the phone rang.",
    [
      gap("By the time we arrived, the shop had ___ closed.", ["already", "ever", "never", "yet"], 0, "already בא אחרי had."),
      gap("I had just ___ down when the phone rang.", ["sat", "sit", "sitting", "sits"], 0, "אחרי had just בא past participle: sat."),
      gap("___ the time he came, we had eaten.", ["By", "On", "For", "In"], 0, "By the time he came = עד שהוא הגיע."),
    ],
  ),
  lesson(
    "Negatives and questions (שלילה ושאלות)",
    "בשלילה hadn't (had not): I hadn't seen him before. בשאלה had בא לפני הנושא: Had you finished? Had she met him before? תשובה קצרה: Yes, I had. No, I hadn't.",
    [
      gap("Last night I watched a movie that I ___ seen before.", ["hadn't", "hasn't", "didn't", "wasn't"], 0, "שלילה בעבר מושלם: hadn't."),
      gap("___ you finished when I called?", ["Had", "Have", "Did", "Do"], 0, "שאלה בעבר מושלם: Had you finished?"),
      gap("Had she met him before? No, she ___.", ["hadn't", "didn't", "wasn't", "hasn't"], 0, "תשובה קצרה: No, she hadn't."),
    ],
  ),
  lesson(
    "After and before (אחרי ולפני)",
    "אחרי after אפשר לומר after + had + צורה שלישית: After I had eaten, I went out. עם before, הפעולה המוקדמת יכולה להיות בעבר פשוט: I ate before I went out.",
    [
      gap("After he ___ his homework, he watched TV.", ["had finished", "finishes", "finishing", "finish"], 0, "הפעולה המוקדמת: had finished."),
      gap("She left before I ___.", ["arrived", "arrive", "have arrived", "arriving"], 0, "אחרי before בעבר: arrived."),
      gap("We went out after it ___ raining.", ["had stopped", "stops", "stopping", "stop"], 0, "הגשם הפסיק קודם: had stopped."),
    ],
  ),

  // --- Week 5: past perfect or past simple -----------------------------------
  lesson(
    "Order of events (סדר אירועים)",
    "אם הסדר ברור מהמילים (first, then, after that), עבר פשוט מספיק: I ate, then I left. אם רוצים להדגיש שפעולה אחת קרתה קודם, משתמשים בעבר מושלם: I had eaten when she called.",
    [
      gap("First I ate, then I ___.", ["left", "had left", "leave", "leaving"], 0, "הסדר ברור, לכן עבר פשוט: left."),
      gap("I ___ eaten when she called.", ["had", "have", "has", "was"], 0, "הדגשת פעולה מוקדמת: had eaten."),
      gap("When I woke up, my mother ___ already left.", ["had", "has", "have", "is"], 0, "היא עזבה לפני שהתעוררתי: had left."),
    ],
  ),
  lesson(
    "Because (סיבה)",
    "עבר מושלם מסביר סיבה שקרתה קודם: I was late because I had missed the bus. She was happy because she had won the game.",
    [
      gap("I was late because I ___ missed the bus.", ["had", "have", "has", "was"], 0, "הסיבה קרתה קודם: had missed."),
      gap("She was happy because she had ___ the game.", ["won", "win", "winning", "wins"], 0, "had won."),
      gap("He was tired because he ___ not slept.", ["had", "has", "have", "did"], 0, "had not slept."),
    ],
  ),
  lesson(
    "When and after with the past perfect",
    "אחרי when אפשר לשים עבר פשוט או עבר מושלם לפי מה שקרה קודם: When I got home, they had gone (הם הלכו לפני). When I got home, they went (הם הלכו אחרי).",
    [
      gap("When I got to the party, my friends ___ gone.", ["had", "has", "have", "are"], 0, "הם הלכו לפני שהגעתי: had gone."),
      pick("Which sentence means the movie started first?", "איזה משפט אומר שהסרט התחיל קודם?", ["When I arrived, the movie had started.", "When I arrived, the movie started.", "When I arrive, the movie starts.", "When I arrived, the movie starts."], 0, "had started אומר שהסרט כבר התחיל."),
      gap("When she called, I ___ my work.", ["had finished", "finish", "finishes", "finishing"], 0, "סיימתי קודם: had finished."),
    ],
  ),
  lesson(
    "Past perfect or present perfect? (עבר מושלם או הווה מושלם)",
    "הווה מושלם מדבר על עכשיו (I have lost my keys, ואני עדיין בלי מפתחות). עבר מושלם מדבר על הקשר לעבר (I had lost my keys, so I couldn't get in).",
    [
      gap("I couldn't get in because I ___ lost my keys.", ["had", "have", "has", "was"], 0, "הסיפור בעבר: had lost."),
      gap("I can't get in. I ___ lost my keys.", ["have", "had", "has", "was"], 0, "המצב עכשיו: have lost."),
      gap("She was sad because she ___ forgotten his birthday.", ["had", "has", "have", "is"], 0, "הסיפור בעבר: had forgotten."),
    ],
  ),
  lesson(
    "Review: a story in the past (סיפור בעבר)",
    "בסיפור: עבר פשוט לאירועים (I opened the door), ועבר מושלם למה שקרה קודם (someone had broken the window).",
    [
      gap("I opened the door and saw that someone ___ broken the window.", ["had", "has", "have", "is"], 0, "השבירה קרתה קודם: had broken."),
      gap("She ___ the door and went in.", ["opened", "had opened", "opens", "open"], 0, "אירוע בסיפור: opened."),
      gap("They were hungry because they ___ not eaten all day.", ["had", "have", "has", "did"], 0, "had not eaten."),
    ],
  ),

  // --- Week 6: past tenses in a story ----------------------------------------
  lesson(
    "Background: was doing (רקע)",
    "עבר ממושך מתאר את הרקע של הסיפור: It was raining and the wind was blowing. עבר פשוט מתאר את מה שקרה: Suddenly the door opened.",
    [
      gap("It ___ raining when we left.", ["was", "were", "is", "had"], 0, "רקע: was raining."),
      gap("The birds ___ singing in the trees when I woke up.", ["were", "was", "had", "are"], 0, "birds הוא רבים: were singing."),
      gap("We were talking. Suddenly, the door ___.", ["opened", "was opening", "had opened", "open"], 0, "אירוע פתאומי: opened."),
    ],
  ),
  lesson(
    "Interrupted: when and while",
    "פעולה קצרה (עבר פשוט) קוטעת פעולה ארוכה (עבר ממושך): I was walking home when I saw an accident. While I was walking, I saw an accident.",
    [
      gap("I was walking home when I ___ an accident.", ["saw", "was seeing", "had seen", "see"], 0, "הפעולה הקצרה: saw."),
      gap("While she ___ TV, the phone rang.", ["was watching", "is watching", "had watched", "watches"], 0, "הפעולה הארוכה: was watching."),
      gap("They were playing soccer ___ it started to rain.", ["when", "while", "because", "so"], 0, "פעולה קצרה אחרי when: when it started."),
    ],
  ),
  lesson(
    "Continuous or perfect? (ממושך או מושלם)",
    "עבר ממושך: מה היה בתהליך (I was cooking). עבר מושלם: מה כבר נגמר קודם (I had cooked). When he arrived, I was cooking dinner. When he arrived, I had cooked dinner.",
    [
      pick("Which sentence means dinner was ready?", "איזה משפט אומר שהארוחה כבר מוכנה?", ["When he came, I had cooked dinner.", "When he came, I was cooking dinner.", "When he came, I cooked dinner.", "When he came, I am cooking dinner."], 0, "had cooked: הבישול הסתיים קודם."),
      pick("Which sentence means I was in the middle of cooking?", "איזה משפט אומר שהייתי באמצע הבישול?", ["When he came, I was cooking dinner.", "When he came, I had cooked dinner.", "When he came, I will cook dinner.", "When he came, I have cooked dinner."], 0, "was cooking: באמצע הפעולה."),
      gap("It was dark because the sun ___ gone down.", ["had", "has", "have", "was"], 0, "הסיבה קרתה קודם: had gone down."),
    ],
  ),
  lesson(
    "Narrative tenses together (זמנים בסיפור)",
    "סיפור טוב משלב שלושה זמנים: עבר ממושך לרקע (it was snowing), עבר פשוט לאירועים (I opened the door) ועבר מושלם למה שקרה קודם (I had forgotten my key).",
    [
      gap("It ___ snowing when I left home.", ["was", "had", "has", "is"], 0, "רקע: was snowing."),
      gap("I saw that I ___ forgotten my key.", ["had", "has", "have", "was"], 0, "מה שקרה קודם: had forgotten."),
      gap("I turned around and ___ back.", ["went", "had gone", "go", "going"], 0, "אירוע: went."),
    ],
  ),
  lesson(
    "Review: past tenses (חזרה)",
    "חזרה על זמני העבר: פשוט לאירוע (I called), ממושך לרקע או לפעולה שנמשכה (I was calling), מושלם למה שקרה קודם (I had called).",
    [
      gap("When I arrived, the match ___ already started.", ["had", "has", "have", "was"], 0, "had already started."),
      gap("She was reading when someone ___ at the door.", ["knocked", "was knocking", "had knocked", "knocks"], 0, "פעולה קצרה: knocked."),
      gap("We ___ playing cards when the lights went out.", ["were", "was", "had", "are"], 0, "פעולה ארוכה: were playing."),
    ],
  ),

  // --- Week 7: future continuous and future perfect --------------------------
  lesson(
    "Will be doing (עתיד ממושך)",
    "עתיד ממושך (will be + ing) מדבר על פעולה שתהיה באמצע בזמן מסוים בעתיד: This time tomorrow, I will be flying to the sea. At eight, she will be cooking.",
    [
      gap("This time tomorrow, I ___ be flying to the sea.", ["will", "am", "was", "have"], 0, "will be flying."),
      gap("At eight tonight, she will be ___ dinner.", ["cooking", "cook", "cooked", "cooks"], 0, "will be + ing: cooking."),
      gap("They ___ be sleeping at midnight.", ["will", "are", "were", "had"], 0, "will be sleeping."),
    ],
  ),
  lesson(
    "Polite questions about plans (שאלות מנומסות)",
    "עתיד ממושך משמש לשאול בנימוס על תוכניות: Will you be using the car tonight? (אני צריך אותה). זה נשמע מנומס יותר מ־ Are you going to use the car?",
    [
      gap("___ you be using the car tonight?", ["Will", "Did", "Have", "Are"], 0, "שאלה מנומסת: Will you be using."),
      gap("Will you be ___ the computer this afternoon?", ["using", "use", "used", "uses"], 0, "will be + ing: using."),
      gap("___ she be coming to the party?", ["Will", "Does", "Did", "Is"], 0, "שאלה על העתיד: Will she be coming?"),
    ],
  ),
  lesson(
    "Will have done (עתיד מושלם)",
    "עתיד מושלם (will have + צורה שלישית) מדבר על פעולה שתהיה גמורה עד זמן מסוים בעתיד: By Friday, I will have finished the work. By 2030, she will have graduated.",
    [
      gap("By Friday, I will have ___ the work.", ["finished", "finish", "finishing", "finishes"], 0, "will have + past participle: finished."),
      gap("She ___ have graduated by next year.", ["will", "has", "had", "is"], 0, "will have graduated."),
      gap("By the time you come, we will ___ eaten.", ["have", "had", "has", "be"], 0, "will have eaten."),
    ],
  ),
  lesson(
    "By and until (עד)",
    "by מציין דד־ליין: I will finish by six (לא יאוחר משש). until מציין עד מתי הפעולה נמשכת: I will work until six (ועוד לא אפסיק).",
    [
      gap("I will have finished ___ six o'clock.", ["by", "until", "since", "for"], 0, "דד־ליין: by."),
      gap("I will be working ___ six o'clock.", ["until", "ago", "since", "for"], 0, "הפעולה נמשכת עד שש: until."),
      gap("She will have left ___ the time you get here.", ["by", "until", "since", "for"], 0, "by the time."),
    ],
  ),
  lesson(
    "Review: future forms (חזרה)",
    "חזרה: will do (החלטה), will be doing (באמצע פעולה בעתיד), will have done (גמור עד זמן בעתיד).",
    [
      gap("Next year, I ___ be studying at university.", ["will", "have", "had", "did"], 0, "will be studying."),
      gap("By next month, they will have ___ the house.", ["built", "build", "building", "builds"], 0, "will have + built."),
      gap("Don't call at nine. I ___ be sleeping.", ["will", "am", "had", "was"], 0, "will be sleeping."),
    ],
  ),

  // --- Week 8: talking about the future --------------------------------------
  lesson(
    "Timetables: present simple for the future",
    "הווה פשוט משמש לעתיד כשמדברים על לוח זמנים קבוע: The train leaves at six. The shop opens at nine tomorrow. The movie starts at eight.",
    [
      gap("The train ___ at six tomorrow.", ["leaves", "will leaving", "left", "leaving"], 0, "לוח זמנים: הווה פשוט leaves."),
      gap("The shop ___ at nine next Monday.", ["opens", "opened", "opening", "will opening"], 0, "לוח זמנים: opens."),
      gap("What time ___ the movie start tonight?", ["does", "did", "is", "do"], 0, "שאלה בהווה פשוט: What time does the movie start?"),
    ],
  ),
  lesson(
    "About to (עומד ל)",
    "be about to + פועל אומר שמשהו עומד לקרות ממש עכשיו: Hurry up! The bus is about to leave. I was about to call you when you came.",
    [
      gap("Hurry up! The movie is about ___ start.", ["to", "for", "of", "at"], 0, "המבנה: about to start."),
      gap("I was about ___ call you when you came in.", ["to", "for", "of", "at"], 0, "was about to call."),
      gap("Be quiet! The class is ___ to begin.", ["about", "gone", "will", "just"], 0, "is about to begin."),
    ],
  ),
  lesson(
    "Will, going to and the present continuous",
    "will להחלטה ברגע הדיבור או להבטחה, going to לתוכנית או לסימן, והווה ממושך לתוכנית שכבר נקבעה עם זמן: I'll help you. I'm going to learn to swim. I'm meeting my teacher at five.",
    [
      gap("I ___ meeting my teacher at five tomorrow.", ["am", "will", "did", "have"], 0, "תוכנית שכבר נקבעה: am meeting."),
      gap("Look at those clouds! It is going ___ rain.", ["to", "for", "at", "will"], 0, "סימן עכשיו: going to rain."),
      gap("There is no milk. I ___ buy some.", ["will", "am going", "have", "did"], 0, "החלטה ברגע הדיבור: will."),
    ],
  ),
  lesson(
    "Probably, maybe, might (אולי)",
    "probably (כנראה) בא אחרי will: I will probably be late. maybe בתחילת משפט: Maybe it will rain. might + פועל: It might rain. כולם מדברים על אפשרות בעתיד.",
    [
      gap("I will ___ be late tonight.", ["probably", "maybe", "yet", "ago"], 0, "probably בא אחרי will."),
      gap("___ it will rain tomorrow.", ["Maybe", "Already", "Yet", "Ago"], 0, "maybe פותח את המשפט."),
      gap("It ___ rain later, so take an umbrella.", ["might", "might to", "is might", "mights"], 0, "might + פועל בסיס."),
    ],
  ),
  lesson(
    "Review: the future (חזרה)",
    "חזרה: הווה פשוט ללוח זמנים, about to לדבר שעומד לקרות ממש עכשיו, will להחלטה, going to לתוכנית, והווה ממושך לתוכנית שכבר נקבעה.",
    [
      gap("The bus ___ at seven in the morning.", ["leaves", "is leave", "leaving", "will leaving"], 0, "לוח זמנים."),
      gap("I think she ___ win the game.", ["will", "is", "does", "has"], 0, "ניחוש: will win."),
      gap("We ___ going to visit my aunt next week.", ["are", "will", "do", "have"], 0, "תוכנית: are going to."),
    ],
  ),

  // --- Week 9: second conditional ---------------------------------------------
  lesson(
    "If I had… I would… (תנאי שני)",
    "תנאי שני מדבר על מצב דמיוני בהווה או בעתיד: if + עבר פשוט, would + פועל בסיס. If I had a lot of money, I would travel the world.",
    [
      gap("If I ___ a lot of money, I would travel.", ["had", "have", "will have", "would have"], 0, "if + עבר פשוט: had."),
      gap("If she knew the answer, she ___ tell us.", ["would", "will", "did", "has"], 0, "תוצאה: would tell."),
      gap("I ___ buy a big house if I won the lottery.", ["would", "will", "did", "have"], 0, "would buy."),
    ],
  ),
  lesson(
    "Real or imaginary? (אמיתי או דמיוני)",
    "תנאי ראשון מדבר על מצב אפשרי: If it rains, I will stay home. תנאי שני מדבר על מצב לא סביר או דמיוני: If I were a bird, I would fly.",
    [
      gap("If it ___ tomorrow, I will stay home.", ["rains", "rained", "would rain", "rain"], 0, "אפשרי: if + הווה פשוט: rains."),
      gap("If I ___ a bird, I would fly over the sea.", ["were", "am", "will be", "would be"], 0, "דמיוני: were."),
      pick("Which sentence is about a dream, not a real plan?", "איזה משפט מתאר חלום ולא תוכנית אמיתית?", ["If I won a lot of money, I would buy a boat.", "If I win, I will buy a boat.", "If I win a lot of money, I buy a boat.", "If I will win, I buy a boat."], 0, "if + עבר פשוט + would הוא תנאי שני."),
    ],
  ),
  lesson(
    "What would you do if…? (שאלות)",
    "בשאלה would בא לפני הנושא: What would you do if you saw a snake? Would you tell the police? התשובה הקצרה: Yes, I would. No, I wouldn't.",
    [
      gap("What ___ you do if you saw a snake?", ["would", "will", "did", "do"], 0, "שאלת תנאי שני: What would you do."),
      gap("Would you help him? Yes, I ___.", ["would", "will", "did", "do"], 0, "תשובה קצרה: Yes, I would."),
      gap("What would she say if she ___ the truth?", ["knew", "knows", "will know", "would know"], 0, "if + עבר פשוט: knew."),
    ],
  ),
  lesson(
    "If I were you (אם הייתי במקומך)",
    "בתנאי שני אומרים was או were עם I, he ו-she, ובעצות אומרים If I were you, I would…: If I were you, I would talk to him. If she were here, she would help.",
    [
      gap("If I ___ you, I would talk to him.", ["were", "be", "am", "will be"], 0, "בעצה: If I were you."),
      gap("If she ___ here, she would help us.", ["were", "is", "will be", "has been"], 0, "דמיוני: were."),
      gap("I wouldn't do that if I ___ you.", ["were", "am", "have been", "will be"], 0, "If I were you."),
    ],
  ),
  lesson(
    "Review: first or second? (ראשון או שני)",
    "חזרה: if + הווה פשוט + will לאפשרי (If I see her, I will tell her), ו-if + עבר פשוט + would לדמיוני (If I saw her, I would tell her).",
    [
      gap("If I see her tomorrow, I ___ tell her.", ["will", "would", "did", "have"], 0, "אפשרי: will."),
      gap("If I saw a ghost, I ___ run away.", ["would", "will", "did", "have"], 0, "דמיוני: would."),
      gap("If they ___ more money, they would buy a new car.", ["had", "have", "will have", "have had"], 0, "דמיוני: if + עבר פשוט: had."),
    ],
  ),

  // --- Week 10: wish and if only -----------------------------------------------
  lesson(
    "I wish I had (הלוואי)",
    "wish + עבר פשוט מדבר על משהו שאנחנו רוצים שיהיה אחרת עכשיו: I wish I had a bigger house (אין לי). I wish I were taller. אחרי wish אומרים were גם עם I.",
    [
      gap("I wish I ___ a bigger house.", ["had", "have", "will have", "would have"], 0, "wish + עבר פשוט: had."),
      gap("She wishes she ___ taller.", ["were", "is", "will be", "has been"], 0, "wish + were."),
      gap("I wish I ___ swim very fast.", ["could", "can", "will", "do"], 0, "wish + could."),
    ],
  ),
  lesson(
    "I wish you would (הלוואי שהיית)",
    "wish + would מבטא תסכול ממשהו שמישהו עושה, או רצון שישתנה: I wish you would stop talking. I wish it would stop raining.",
    [
      gap("I wish you ___ stop talking.", ["would", "will", "did", "had"], 0, "wish + would: תסכול."),
      gap("I wish it ___ stop raining.", ["would", "will", "does", "is"], 0, "wish it would."),
      gap("She wishes her brother ___ clean his room.", ["would", "will", "did", "has"], 0, "wish + would."),
    ],
  ),
  lesson(
    "I wish I had done (חרטה על העבר)",
    "wish + עבר מושלם מדבר על חרטה על העבר: I wish I had studied more (לא למדתי). She wishes she hadn't said that.",
    [
      gap("I wish I ___ studied more.", ["had", "have", "would", "did"], 0, "חרטה על העבר: had studied."),
      gap("She wishes she ___ said that.", ["hadn't", "didn't", "wouldn't", "hasn't"], 0, "wish + hadn't said."),
      gap("They wish they had ___ early.", ["left", "leave", "leaving", "leaves"], 0, "אחרי had בא past participle: left."),
    ],
  ),
  lesson(
    "If only (הלוואי!)",
    "if only חזק מ-wish ומשמש כמו wish: If only I had more time! If only I hadn't lost my phone! If only he would listen!",
    [
      gap("If only I ___ more time!", ["had", "have", "would have", "will have"], 0, "if only + עבר פשוט."),
      gap("If only I hadn't ___ my phone!", ["lost", "lose", "losing", "loses"], 0, "hadn't + past participle: lost."),
      gap("If only he ___ listen to me!", ["would", "will", "did", "has"], 0, "if only + would."),
    ],
  ),
  lesson(
    "Review: wish (חזרה)",
    "חזרה: wish + עבר פשוט להווה (I wish I had), wish + would לתסכול, ו-wish + עבר מושלם לחרטה על העבר (I wish I had known).",
    [
      gap("I wish I ___ known about the party.", ["had", "have", "would", "did"], 0, "חרטה על העבר."),
      gap("I wish I ___ a car, but I don't.", ["had", "have", "would have", "will have"], 0, "wish + עבר פשוט."),
      gap("I wish the neighbors ___ be quieter.", ["would", "will", "are", "do"], 0, "wish + would."),
    ],
  ),

  // --- Week 11: third conditional --------------------------------------------
  lesson(
    "If I had known… (תנאי שלישי)",
    "תנאי שלישי מדבר על מצב דמיוני בעבר: if + עבר מושלם, would have + צורה שלישית. If I had known, I would have come.",
    [
      gap("If I had known, I ___ have come.", ["would", "will", "did", "had"], 0, "תוצאה: would have come."),
      gap("If she ___ studied, she would have won.", ["had", "has", "would", "did"], 0, "if + had studied."),
      gap("They would have won if they ___ played better.", ["had", "have", "would", "did"], 0, "if + had played."),
    ],
  ),
  lesson(
    "Regrets (חרטות)",
    "בתנאי שלישי מדברים על מה שהיה יכול לקרות, אבל לא קרה: If I hadn't missed the bus, I wouldn't have been late. הוא מתאר חרטה.",
    [
      gap("If I hadn't missed the bus, I ___ have been late.", ["wouldn't", "won't", "didn't", "hadn't"], 0, "wouldn't have been."),
      gap("If it hadn't rained, we ___ have gone to the beach.", ["would", "will", "did", "had"], 0, "would have gone."),
      gap("If he ___ eaten so much, he wouldn't have felt sick.", ["hadn't", "didn't", "wouldn't", "hasn't"], 0, "if + hadn't eaten."),
    ],
  ),
  lesson(
    "Could have and might have",
    "במקום would have אפשר could have (יכולתי) או might have (אולי): If I had left early, I could have caught the train. We might have won if we had tried harder.",
    [
      gap("If I had left early, I ___ have caught the train.", ["could", "can", "will", "do"], 0, "could have caught."),
      gap("We ___ have won if we had tried harder.", ["might", "must", "can", "will"], 0, "might have won."),
      gap("She could have ___ the train, but she took the bus.", ["taken", "took", "taking", "takes"], 0, "could have + past participle: taken."),
    ],
  ),
  lesson(
    "Third conditional questions (שאלות ושלילה)",
    "בשאלה: What would you have done if you had seen him? Would you have helped? תשובה קצרה: Yes, I would have. No, I wouldn't have.",
    [
      gap("What ___ you have done if you had seen him?", ["would", "will", "did", "do"], 0, "שאלת תנאי שלישי: would."),
      gap("Would you have helped? Yes, I would ___.", ["have", "had", "has", "do"], 0, "תשובה קצרה: Yes, I would have."),
      gap("If I had known, I ___ have said that.", ["wouldn't", "won't", "don't", "hadn't"], 0, "שלילה: wouldn't have said."),
    ],
  ),
  lesson(
    "Second or third? (שני או שלישי)",
    "תנאי שני: if + עבר פשוט + would (דמיוני בהווה). תנאי שלישי: if + עבר מושלם + would have (דמיוני בעבר). If I were rich, I would help. If I had been rich, I would have helped.",
    [
      gap("If I ___ rich, I would buy a house now.", ["were", "had been", "would be", "am"], 0, "דמיוני בהווה: were."),
      gap("If I ___ rich then, I would have bought a house.", ["had been", "were", "was being", "am"], 0, "דמיוני בעבר: had been."),
      gap("If he had come, we ___ have been happy.", ["would", "will", "did", "do"], 0, "תנאי שלישי: would have."),
    ],
  ),

  // --- Week 12: if, unless, as long as ---------------------------------------
  lesson(
    "Unless (אלא אם כן)",
    "unless פירושו אם לא: Unless you hurry, you will be late = If you don't hurry, you will be late. אחרי unless אין שלילה נוספת.",
    [
      gap("___ you hurry, you will be late.", ["Unless", "If", "When", "Because"], 0, "unless = אם לא."),
      gap("I don't like going alone. I won't go ___ you come with me.", ["unless", "if", "when", "because"], 0, "אלא אם כן: unless."),
      gap("She will not win ___ she tries.", ["unless", "if", "because", "while"], 0, "אלא אם כן היא תנסה."),
    ],
  ),
  lesson(
    "As long as and provided",
    "as long as ו-provided (that) פירושם בתנאי ש: You can go out as long as you are home by ten. I will lend you the book provided you give it back.",
    [
      gap("You can go out ___ you are home by ten.", ["as long as", "unless", "so", "because"], 0, "בתנאי ש: as long as."),
      gap("I will lend you the book ___ you give it back.", ["provided", "unless", "although", "while"], 0, "בתנאי ש: provided."),
      gap("We can play outside as long as it ___ rain.", ["doesn't", "won't", "didn't", "isn't"], 0, "אחרי as long as בהווה פשוט: doesn't rain."),
    ],
  ),
  lesson(
    "In case (למקרה ש)",
    "in case פירושו למקרה ש: Take an umbrella in case it rains. הוא לא אומר ש-it will rain, אלא שהפעולה היא הכנה. אחריו הווה פשוט.",
    [
      gap("Take an umbrella ___ it rains.", ["in case", "unless", "so", "because of"], 0, "למקרה ש: in case."),
      gap("I will write it down in case I ___.", ["forget", "will forget", "forgot", "forgetting"], 0, "אחרי in case הווה פשוט: forget."),
      gap("She took a map in case she ___ lost.", ["got", "gets", "will get", "getting"], 0, "בעבר: got."),
    ],
  ),
  lesson(
    "Zero conditional (תנאי אפס)",
    "תנאי אפס מדבר על עובדות כלליות: if + הווה פשוט, הווה פשוט. If you heat ice, it melts. If I drink coffee at night, I can't sleep.",
    [
      gap("If you heat ice, it ___.", ["melts", "will melted", "melting", "melt"], 0, "עובדה כללית: melts."),
      gap("If I ___ coffee at night, I can't sleep.", ["drink", "drank", "will drink", "drunk"], 0, "תנאי אפס: drink."),
      gap("If water gets very cold, it ___ ice.", ["becomes", "become", "became", "will became"], 0, "becomes."),
    ],
  ),
  lesson(
    "Review: types of conditionals (חזרה)",
    "חזרה: אפס (עובדה), ראשון (אפשרי בעתיד), שני (דמיוני בהווה), שלישי (דמיוני בעבר).",
    [
      gap("If you mix red and blue, you ___ purple.", ["get", "will got", "would get", "got"], 0, "עובדה: get."),
      gap("If I ___ you, I would call him.", ["were", "am", "will be", "had been"], 0, "דמיוני."),
      gap("If we hadn't hurried, we ___ have missed the train.", ["would", "will", "did", "had"], 0, "תנאי שלישי: would have."),
    ],
  ),

  // --- Week 13: review of conditionals ------------------------------------------
  lesson(
    "Choose the right form 1 (בחרו צורה 1)",
    "חזרה מעורבת: אפשרי בעתיד (if + הווה, will), דמיוני בהווה (if + עבר, would), דמיוני בעבר (if + had, would have).",
    [
      gap("If the weather is nice, we ___ go to the beach.", ["will", "would", "would have", "did"], 0, "אפשרי בעתיד: will."),
      gap("If I had a car, I ___ drive to work.", ["would", "will", "would have", "did"], 0, "דמיוני בהווה: would."),
      gap("If I had seen you, I ___ have said hello.", ["would", "will", "did", "had"], 0, "דמיוני בעבר: would have."),
    ],
  ),
  lesson(
    "Choose the right form 2 (בחרו צורה 2)",
    "חזרה מעורבת: if + was/were, unless, as long as, in case. בכל אחד מהם יש כלל משלו.",
    [
      gap("I will help you ___ you tell me the truth.", ["as long as", "unless", "although", "while"], 0, "בתנאי ש: as long as."),
      gap("He is shy. ___ you ask him, he won't tell you anything.", ["Unless", "Despite", "During", "So"], 0, "אלא אם כן: Unless."),
      gap("Take your phone in case you ___ help.", ["need", "will need", "needed", "needing"], 0, "אחרי in case: need."),
    ],
  ),
  lesson(
    "Mixed conditionals (תנאים מעורבים)",
    "לפעמים התנאי בעבר והתוצאה בהווה: If I had studied harder, I would be a doctor now. התנאי: had studied (עבר מושלם). התוצאה: would be (עכשיו).",
    [
      gap("If I had studied harder, I ___ be a doctor now.", ["would", "will", "would have", "had"], 0, "התוצאה בהווה: would be."),
      gap("If she had taken the job, she ___ be rich now.", ["would", "will", "would have", "did"], 0, "התוצאה בהווה: would be."),
      gap("If we had left early, we ___ be at home now.", ["would", "will", "would have", "had"], 0, "התוצאה בהווה: would be."),
    ],
  ),
  lesson(
    "Wishes and conditionals (משאלות ותנאים)",
    "wish ו-if only הולכים עם אותם זמנים כמו תנאי שני ושלישי: I wish I had more time. I wish I had left early. If I had more time, I would learn to dance.",
    [
      gap("If I had more time, I ___ learn to dance.", ["would", "will", "did", "had"], 0, "תנאי שני."),
      gap("I wish I ___ left early.", ["had", "have", "would", "did"], 0, "חרטה על העבר."),
      gap("If only I ___ a bigger house!", ["had", "have", "would", "did"], 0, "if only + עבר פשוט."),
    ],
  ),
  lesson(
    "Review: all the conditionals (חזרה כללית)",
    "חזרה על כל המבנים: if + הווה פשוט (עובדה או אפשרי), if + עבר פשוט + would (דמיוני), if + עבר מושלם + would have (עבר), unless, as long as ו-in case.",
    [
      gap("Unless it ___, we will play outside.", ["rains", "rained", "will rain", "rain"], 0, "אחרי unless הווה פשוט: rains."),
      gap("If I had known you were ill, I ___ have come.", ["would", "will", "did", "had"], 0, "תנאי שלישי."),
      gap("What ___ you do if you won a prize?", ["would", "will", "did", "have"], 0, "תנאי שני בשאלה."),
    ],
  ),

  // --- Week 14: the passive: present and past ---------------------------------
  lesson(
    "Is made, are made (סביל בהווה)",
    "בסביל הנושא לא עושה את הפעולה, אלא מקבל אותה. הצורה: am/is/are + צורה שלישית. Rice is grown here. These shoes are made in a big factory. מעניין מה נעשה, לא מי עשה.",
    [
      gap("Today, rice ___ grown in many countries.", ["is", "are", "was", "does"], 0, "סביל בהווה: is grown."),
      gap("These cars ___ made in a big factory.", ["are", "is", "was", "do"], 0, "cars הוא רבים: are made."),
      gap("Bread is ___ in a bakery.", ["made", "make", "making", "makes"], 0, "אחרי is בא past participle: made."),
    ],
  ),
  lesson(
    "Was made, were made (סביל בעבר)",
    "סביל בעבר: was/were + צורה שלישית. The bridge was built in 1990. The windows were broken last night.",
    [
      gap("The bridge ___ built in 1990.", ["was", "were", "is", "did"], 0, "סביל בעבר: was built."),
      gap("The windows ___ broken last night.", ["were", "was", "are", "did"], 0, "windows הוא רבים: were broken."),
      gap("My phone was ___ yesterday.", ["stolen", "steal", "stealing", "stole"], 0, "אחרי was בא past participle: stolen."),
    ],
  ),
  lesson(
    "By: who did it? (מי עשה)",
    "אם חשוב מי עשה את הפעולה, מוסיפים by: The book was written by a famous poet. The cake was made by my sister. בדרך כלל לא צריך by אם לא חשוב מי עשה.",
    [
      gap("The book was written ___ a famous poet.", ["by", "from", "of", "at"], 0, "מי עשה: by."),
      gap("The cake was made ___ my sister.", ["by", "on", "to", "at"], 0, "by my sister."),
      gap("This song was sung ___ a very young girl.", ["by", "of", "in", "on"], 0, "by + מי עשה."),
    ],
  ),
  lesson(
    "Passive questions (שאלות ושלילה)",
    "בשאלה is/are/was/were בא לפני הנושא: Was the window broken? Where is it made? בשלילה: It isn't made here. They weren't invited.",
    [
      gap("___ the window broken last night?", ["Was", "Did", "Has", "Were"], 0, "שאלה בסביל עבר: Was."),
      gap("Where ___ these shoes made?", ["are", "do", "did", "does"], 0, "שאלה בסביל הווה: are."),
      gap("They ___ invited to the party last week.", ["weren't", "didn't", "haven't", "aren't"], 0, "שלילה בעבר: weren't."),
    ],
  ),
  lesson(
    "Active or passive? (פעיל או סביל)",
    "משפט פעיל: The boy broke the window. משפט סביל: The window was broken by the boy. בוחרים סביל כשהפעולה או התוצאה חשובות יותר ממי שעשה.",
    [
      pick("Which sentence is passive?", "איזה משפט הוא סביל?", ["The window was broken.", "The boy broke the window.", "The boy is breaking the window.", "The boy has broken the window."], 0, "was broken הוא סביל."),
      gap("My car ___ repaired last week.", ["was", "is", "has", "did"], 0, "סביל בעבר: was repaired."),
      gap("Many books ___ sold every year.", ["are", "is", "was", "did"], 0, "סביל בהווה: are sold."),
    ],
  ),
  // --- Week 15: the passive: perfect, future and modals ------------------------
  lesson(
    "Present perfect passive (הווה מושלם סביל)",
    "הווה מושלם בסביל: have/has been + צורה שלישית. The room has been cleaned. The tickets have been sold. משתמשים בו כשהתוצאה חשובה עכשיו.",
    [
      gap("The room ___ cleaned, so you can go in now.", ["has been", "have", "has", "have been"], 0, "הנושא יחיד וההווה המושלם סביל: has been cleaned."),
      gap("All the tickets ___ sold.", ["have been", "has been", "are been", "were been"], 0, "נושא רבים: have been sold."),
      gap("My phone ___ stolen!", ["has been", "have been", "is been", "was been"], 0, "הנושא יחיד: has been stolen."),
    ],
  ),
  lesson(
    "Future passive: will be (עתיד סביל)",
    "עתיד בסביל: will be + צורה שלישית. The new bridge will be built next year. Dinner will be served at eight.",
    [
      gap("The new bridge ___ built next year.", ["will be", "will", "has", "is been"], 0, "עתיד סביל: will be built."),
      gap("Dinner ___ served at eight.", ["will be", "will been", "would been", "has"], 0, "will be served."),
      gap("The results ___ announced tomorrow.", ["will be", "will been", "are been", "were"], 0, "will be announced."),
    ],
  ),
  lesson(
    "Modals in the passive (מודלים בסביל)",
    "אחרי מודל (can, must, should, may) הסביל הוא be + צורה שלישית: This door must be closed. Mistakes can be fixed. The homework should be finished today.",
    [
      gap("This door must ___ closed.", ["be", "been", "being", "is"], 0, "אחרי must בא be: must be closed."),
      gap("The homework should ___ finished today.", ["be", "been", "is", "being"], 0, "should be finished."),
      gap("Mistakes can ___ fixed.", ["be", "been", "being", "to be"], 0, "can be fixed."),
    ],
  ),
  lesson(
    "Going to in the passive (going to בסביל)",
    "going to בסביל: is/are going to be + צורה שלישית. The old house is going to be sold. These flowers are going to be planted tomorrow.",
    [
      gap("The old house is going to ___ sold.", ["be", "been", "being", "is"], 0, "is going to be sold."),
      gap("A new school ___ going to be built here.", ["is", "are", "were", "has"], 0, "הנושא יחיד: is going to be built."),
      gap("These flowers ___ going to be planted tomorrow.", ["are", "is", "was", "been"], 0, "נושא רבים: are going to be planted."),
    ],
  ),
  lesson(
    "Review: the passive in all tenses (חזרה)",
    "סביל = be + צורה שלישית. הווה: is made. עבר: was made. הווה מושלם: has been made. עתיד: will be made. מודל: can be made. הזמן נקבע לפי צורת be.",
    [
      pick("Which sentence is in the future?", "איזה משפט הוא בעתיד?", ["The cake will be eaten.", "The cake was eaten.", "The cake is eaten.", "The cake has been eaten."], 0, "will be eaten הוא עתיד."),
      gap("The letter ___ written last night.", ["was", "has been", "will be", "is"], 0, "last night הוא עבר פשוט: was written."),
      gap("The work ___ finished, so we can go home.", ["has been", "will be", "was being", "is been"], 0, "התוצאה חשובה עכשיו: has been finished."),
    ],
  ),

  // --- Week 16: have something done -------------------------------------------
  lesson(
    "Have something done (מישהו אחר עושה בשבילנו)",
    "כשמישהו אחר עושה בשבילנו משהו, אומרים have + חפץ + צורה שלישית: I had my hair cut. (גזרו לי את השיער - לא גזרתי בעצמי.)",
    [
      gap("I ___ my hair cut yesterday.", ["had", "have", "has", "am"], 0, "yesterday הוא עבר: had my hair cut."),
      gap("We ___ our windows cleaned last week.", ["had", "have", "were", "did"], 0, "last week הוא עבר: had our windows cleaned."),
      pick("Who cut her hair? She had her hair cut.", "מי גזר לה את השיער?", ["Someone else", "She did it herself", "Nobody", "Her hair did"], 0, "have + צורה שלישית אומר שמישהו אחר עשה את זה."),
    ],
  ),
  lesson(
    "Have it done: present and future (הווה ועתיד)",
    "בהווה: She has her car washed every week. בעתיד: I'm going to have my car checked. אחרי have בא החפץ ואז צורה שלישית, לא צורה בסיסית.",
    [
      gap("She ___ her car washed every week.", ["has", "have", "is", "does"], 0, "הנושא she: has her car washed."),
      gap("I'm going to have my car ___.", ["checked", "check", "checking", "to check"], 0, "have + חפץ + צורה שלישית: checked."),
      gap("They ___ their house painted next month.", ["are going to have", "are going", "have been", "will had"], 0, "are going to have their house painted."),
    ],
  ),
  lesson(
    "Have something done: questions (שאלות ושלילה)",
    "בשאלה ובשלילה משתמשים ב-do/does/did: Did you have your phone fixed? I didn't have the window repaired. Where do you have your hair cut?",
    [
      gap("___ you have your car checked last year?", ["Did", "Do", "Have", "Were"], 0, "שאלה בעבר: Did you have…?"),
      gap("I didn't have the window ___.", ["repaired", "repair", "repairing", "to repair"], 0, "צורה שלישית אחרי החפץ: repaired."),
      gap("Where do you ___ your hair cut?", ["have", "has", "had", "having"], 0, "אחרי do בא have בצורה בסיסית."),
    ],
  ),
  lesson(
    "Get something done (get במקום have)",
    "בדיבור יומיומי אפשר לומר get במקום have: I need to get my bike fixed. She got her hair cut. המשמעות זהה.",
    [
      gap("I need to get my bike ___.", ["fixed", "fix", "fixing", "to fix"], 0, "get + חפץ + צורה שלישית: fixed."),
      gap("She ___ her phone repaired yesterday.", ["got", "get", "gets", "getting"], 0, "yesterday הוא עבר: got."),
      gap("We must get the car ___ before the trip.", ["checked", "check", "checking", "to check"], 0, "get the car checked."),
    ],
  ),
  lesson(
    "Do it yourself or have it done? (בעצמך או אצל אחר)",
    "I painted the wall = אני צבעתי. I had the wall painted = מישהו אחר צבע. ההבדל הוא בצורה שלישית אחרי have.",
    [
      pick("Which sentence means someone else painted the house?", "איזה משפט אומר שמישהו אחר צבע את הבית?", ["We had the house painted.", "We painted the house.", "We are painting the house.", "We will paint the house."], 0, "had the house painted: מישהו אחר עשה."),
      gap("I cut my own hair. = I didn't ___ it cut.", ["have", "had", "has", "having"], 0, "אחרי didn't בא have."),
      gap("He ___ his coat made in a small shop.", ["had", "makes", "made", "was"], 0, "had his coat made: מישהו אחר עשה אותו."),
    ],
  ),

  // --- Week 17: defining relative clauses -------------------------------------
  lesson(
    "Who for people (who לאנשים)",
    "who מחבר משפט שמסביר איזה אדם: The woman who lives next door is a nurse. I know a boy who plays the violin.",
    [
      gap("The woman ___ lives next door is a nurse.", ["who", "which", "where", "whose"], 0, "מדובר באדם: who."),
      gap("I have a friend ___ speaks four languages.", ["who", "which", "where", "what"], 0, "who לאדם."),
      gap("The man ___ called you is my uncle.", ["who", "which", "where", "when"], 0, "who לאדם."),
    ],
  ),
  lesson(
    "Which and that for things (which ו-that לחפצים)",
    "לחפצים משתמשים ב-which או ב-that: The book which I read was great. The bike that I bought is red. אפשר גם that לאנשים.",
    [
      gap("The bag ___ I bought is red.", ["which", "who", "where", "whose"], 0, "חפץ: which או that."),
      gap("This is the song ___ I love most.", ["that", "who", "where", "whose"], 0, "חפץ: that."),
      gap("The girl ___ sits next to me is my cousin.", ["that", "which", "where", "what"], 0, "that מתאים גם לאדם."),
    ],
  ),
  lesson(
    "Leaving out who, which or that (השמטה)",
    "כשהכינוי הוא המושא של המשפט, אפשר להשמיט אותו: The book (that) I read was great. כשהוא הנושא אסור להשמיט: The man who lives here is kind.",
    [
      pick("In which sentence can we leave out 'that'?", "באיזה משפט אפשר להשמיט את that?", ["The bag that I bought is red.", "The man that lives here is kind.", "The dog that barks is mine.", "The girl that sings is my sister."], 0, "ב-that I bought, that הוא מושא ואפשר להשמיט."),
      gap("The movie ___ was funny. (without that)", ["we saw", "saw we", "what we saw", "where we saw"], 0, "משמיטים את that: The movie we saw."),
      pick("In which sentence must we keep 'who'?", "באיזה משפט חייבים להשאיר את who?", ["The woman who lives here is kind.", "The woman who I met is kind.", "The woman who we know is kind.", "The woman who you saw is kind."], 0, "who הוא הנושא ולכן חייב להישאר."),
    ],
  ),
  lesson(
    "Whose (של מי)",
    "whose מחבר ומראה בעלות: That is the girl whose bag was lost. I know a man whose son is a doctor.",
    [
      gap("That is the girl ___ bag was lost.", ["whose", "who", "which", "who's"], 0, "בעלות: whose bag."),
      gap("I met a man ___ son is a doctor.", ["whose", "who", "which", "that"], 0, "whose son."),
      gap("The boy ___ phone rang left the room.", ["whose", "who", "which", "where"], 0, "whose phone."),
    ],
  ),
  lesson(
    "Where and when (where ו-when)",
    "where אחרי מקום: This is the town where I grew up. when אחרי זמן: I remember the day when we met.",
    [
      gap("This is the town ___ I grew up.", ["where", "when", "who", "which"], 0, "מקום: where."),
      gap("I remember the day ___ we met.", ["when", "where", "which", "who"], 0, "זמן: when."),
      gap("That is the cafe ___ we met.", ["where", "when", "whose", "who"], 0, "מקום: where."),
    ],
  ),

  // --- Week 18: non-defining relative clauses ---------------------------------
  lesson(
    "Extra information with commas (מידע נוסף בפסיקים)",
    "משפט זיקה לא מגדיר נותן מידע נוסף ונכתב בין פסיקים: My brother, who lives far away, is a doctor. אפשר להוריד אותו והמשפט נשאר ברור.",
    [
      gap("My brother, ___ lives far away, is a doctor.", ["who", "that", "which", "whose"], 0, "אדם עם פסיקים: who."),
      pick("Which sentence has extra information?", "באיזה משפט יש מידע נוסף?", ["My mother, who is a teacher, is here.", "The woman who is a teacher is here.", "The woman I know is here.", "The teacher that you like is here."], 0, "הפסיקים מסמנים מידע נוסף."),
      gap("The city, ___ is very big, is by the sea.", ["which", "that", "who", "where"], 0, "חפץ או מקום עם פסיקים: which."),
    ],
  ),
  lesson(
    "Which in non-defining clauses (which עם פסיקים)",
    "במשפט לא מגדיר לא משתמשים ב-that: The lake, which is very big, is near the town. My bike, which is old, still works.",
    [
      gap("My bike, ___ is old, still works.", ["which", "that", "who", "what"], 0, "עם פסיקים לא משתמשים ב-that."),
      gap("The museum, ___ opened last year, is very big.", ["which", "that", "who", "whose"], 0, "which עם פסיקים."),
      gap("My phone, ___ I bought last week, is broken.", ["which", "that", "who", "where"], 0, "which עם פסיקים."),
    ],
  ),
  lesson(
    "Defining or non-defining? (מגדיר או לא מגדיר)",
    "מגדיר: אומר איזה אחד - בלי פסיקים. לא מגדיר: מוסיף מידע - עם פסיקים. My sister who lives far away = יש לי כמה אחיות. My sister, who lives far away = יש לי אחות אחת.",
    [
      pick("Which sentence means I have only one sister?", "איזה משפט אומר שיש לי רק אחות אחת?", ["My sister, who lives far away, is a nurse.", "My sister who lives far away is a nurse.", "A sister who lives far away is a nurse.", "Sisters who live far away are nurses."], 0, "הפסיקים מוסיפים מידע על אחות שכבר ברור מי היא."),
      pick("Which sentence is written correctly?", "איזה משפט כתוב נכון?", ["Our teacher, who is very kind, is here.", "Our teacher who, is very kind is here.", "Our teacher who is very, kind is here.", "Our, teacher who is very kind is here."], 0, "שני פסיקים סביב המידע הנוסף."),
      gap("My grandfather, ___ is eighty, still works.", ["who", "that", "which", "whose"], 0, "אדם עם פסיקים: who."),
    ],
  ),
  lesson(
    "Which about a whole idea (which על משפט שלם)",
    "which יכול להתייחס לכל המשפט שלפניו: He won the game, which surprised everyone. She was late, which made me angry.",
    [
      gap("He won the game, ___ made his parents happy.", ["which", "who", "what", "that"], 0, "which מתייחס לכל המשפט."),
      gap("It rained all day, ___ was bad for the picnic.", ["which", "who", "what", "where"], 0, "which על כל המשפט."),
      gap("She was late again, ___ made me angry.", ["which", "who", "what", "that"], 0, "which על כל המשפט."),
    ],
  ),
  lesson(
    "Writing extra information (פסיקים)",
    "במשפט לא מגדיר שמים פסיק לפני ואחרי: My uncle, who lives abroad, is coming. אם המשפט נגמר, שמים פסיק אחד לפניו ונקודה בסוף.",
    [
      pick("Which sentence is written correctly?", "איזה משפט כתוב נכון?", ["My uncle, who lives abroad, is coming.", "My uncle who lives abroad, is coming.", "My uncle, who lives abroad is coming.", "My uncle who, lives abroad is coming."], 0, "שני פסיקים סביב המידע הנוסף."),
      pick("Which sentence about a city is written correctly?", "איזה משפט על עיר כתוב נכון?", ["I live in my hometown, which is by the sea.", "I live in my hometown which, is by the sea.", "I live in, my hometown which is by the sea.", "I live in my hometown which is, by the sea."], 0, "פסיק לפני which."),
      gap("Our teacher, ___ is very kind, helps everyone.", ["who", "that", "which", "whose"], 0, "who עם פסיקים."),
    ],
  ),

  // --- Week 19: relative clauses with prepositions ----------------------------
  lesson(
    "A preposition at the end (מילת יחס בסוף)",
    "בדיבור מילת היחס נשארת בסוף המשפט: The man I waited for never came. The girl I gave the book to is my cousin.",
    [
      gap("The man I waited ___ never came.", ["for", "to", "at", "with"], 0, "wait for."),
      gap("The girl I gave the book ___ is my cousin.", ["to", "for", "at", "of"], 0, "give to."),
      gap("This is the pen I write ___.", ["with", "to", "for", "at"], 0, "write with a pen."),
    ],
  ),
  lesson(
    "Which and who with prepositions (עם מילת יחס)",
    "אפשר להוסיף which או who: This is the house which I grew up in. That is the friend who I talked about. בדיבור אפשר גם להשמיט: the house I grew up in.",
    [
      gap("This is the house ___ I grew up in.", ["which", "who", "whose", "where"], 0, "חפץ: which."),
      gap("She is the teacher ___ I talked about.", ["who", "which", "whose", "where"], 0, "אדם: who."),
      gap("This is the box I put my keys ___.", ["in", "of", "at", "for"], 0, "put in the box."),
    ],
  ),
  lesson(
    "In which, to whom (סגנון רשמי)",
    "בכתיבה רשמית מעבירים את מילת היחס לפני: This is the house in which I grew up. The man to whom I spoke was kind. בדיבור זה נשמע רשמי מאוד.",
    [
      pick("Which sentence is best in careful writing?", "איזה משפט רשמי יותר?", ["This is the house in which I grew up.", "This is the house I grew up in.", "This is the house that I grew up in.", "This is the house which I grew up in."], 0, "מילת היחס לפני which (in which) היא סגנון רשמי."),
      gap("The man to ___ I spoke was very kind. (in careful writing)", ["whom", "who", "which", "whose"], 0, "אחרי to בסגנון רשמי: whom."),
      gap("The reason for ___ I called is simple. (in careful writing)", ["which", "who", "whom", "where"], 0, "אחרי for על דבר: which."),
    ],
  ),
  lesson(
    "Object of a verb (whom)",
    "whom הוא המושא הרשמי של who: The man whom I met was kind. בדיבור אומרים: The man I met was kind. אחרי מילת יחס בכתיבה רשמית חייבים whom.",
    [
      gap("The man ___ I met was kind. (in careful writing)", ["whom", "whose", "which", "where"], 0, "מושא אדם בסגנון רשמי: whom."),
      gap("The woman with ___ I work is very nice. (in careful writing)", ["whom", "who", "which", "whose"], 0, "אחרי with: whom."),
      pick("Which is the most natural in speech?", "מה הכי טבעי בדיבור?", ["The man I met was kind.", "The man whom I met was kind.", "The man to whom I met was kind.", "The man which I met was kind."], 0, "בדיבור משמיטים את הכינוי."),
    ],
  ),
  lesson(
    "Review: relative clauses (חזרה)",
    "who לאנשים, which/that לחפצים, whose לבעלות, where למקום, when לזמן. עם פסיקים: מידע נוסף. אפשר להשמיט את הכינוי כשהוא המושא.",
    [
      gap("I met a girl ___ father is a pilot.", ["whose", "who", "which", "that"], 0, "בעלות: whose."),
      gap("The city ___ I grew up is by the sea.", ["where", "when", "who", "whose"], 0, "מקום: where."),
      gap("My dog, ___ is two years old, loves swimming.", ["which", "that", "where", "whose"], 0, "עם פסיקים לא משתמשים ב-that."),
    ],
  ),
  // --- Week 20: reported speech: statements -----------------------------------
  lesson(
    "Said that: one step back (said that)",
    "כשמדווחים על מה שמישהו אמר בעבר, זמן הפועל חוזר צעד אחורה: 'I am tired' → He said he was tired. am/is → was, are → were.",
    [
      gap("She said, “I am hungry.” = She said she ___ hungry.", ["was", "are", "be", "were"], 0, "הווה של to be הופך לעבר: was."),
      gap("They said, “We are late.” = They said they ___ late.", ["were", "is", "was", "be"], 0, "are → were."),
      gap("He said, “I am ready.” = He said he ___ ready.", ["was", "are", "were", "be"], 0, "am → was."),
    ],
  ),
  lesson(
    "Present simple to past simple (הווה פשוט לעבר פשוט)",
    "הווה פשוט בדיבור ישיר הופך לעבר פשוט בדיבור עקיף: “I like pizza.” → He said he liked pizza. “We live here.” → They said they lived there.",
    [
      gap("“I like pizza.” = He said he ___ pizza.", ["liked", "to like", "like", "liking"], 0, "like → liked."),
      gap("“We work here.” = They said they ___ there.", ["worked", "to work", "works", "working"], 0, "work → worked."),
      gap("“She plays the piano.” = He said she ___ the piano.", ["played", "to play", "play", "playing"], 0, "plays → played."),
    ],
  ),
  lesson(
    "Past simple to past perfect (עבר פשוט לעבר מושלם)",
    "עבר פשוט בדיבור ישיר הופך לעבר מושלם: “I lost my key.” → He said he had lost his key. “We saw a movie.” → They said they had seen a movie.",
    [
      gap("“I lost my key.” = He said he ___ his key.", ["had lost", "have lost", "loses", "is losing"], 0, "עבר → had + צורה שלישית."),
      gap("“We saw a movie.” = They said they ___ a movie.", ["had seen", "has seen", "see", "saw have"], 0, "saw → had seen."),
      gap("“I called you.” = She said she ___ me.", ["had called", "have called", "calls", "will call"], 0, "called → had called."),
    ],
  ),
  lesson(
    "Will, can, must in reported speech (will, can, must)",
    "will הופך ל-would, can הופך ל-could: “I will help you.” → She said she would help me. “I can swim.” → He said he could swim. must הופך ל-had to: “I must go.” → He said he had to go.",
    [
      gap("“I will help you.” = She said she ___ help me.", ["would", "does", "can", "did"], 0, "will → would."),
      gap("“I can swim.” = He said he ___ swim.", ["could", "does", "would", "did"], 0, "can → could."),
      gap("“We will come.” = They said they ___ come.", ["would", "do", "could", "did"], 0, "will → would."),
    ],
  ),
  lesson(
    "Time and place words (מילות זמן ומקום)",
    "מילות זמן ומקום משתנות: today → that day, tomorrow → the next day, yesterday → the day before, now → then, here → there.",
    [
      gap("“I will come tomorrow.” = He said he would come ___.", ["the next day", "the day before", "yesterday", "now"], 0, "tomorrow → the next day."),
      gap("“I am here now.” = She said she was ___ then.", ["there", "that", "now", "this"], 0, "here → there."),
      gap("“I saw him yesterday.” = He said he had seen him ___.", ["the day before", "now", "tomorrow", "today"], 0, "yesterday → the day before."),
    ],
  ),

  // --- Week 21: reported speech: questions and orders -------------------------
  lesson(
    "Yes/no questions: if (שאלות כן/לא)",
    "שאלת כן/לא בדיבור עקיף מתחילה ב-if או whether, וסדר המילים כמו במשפט רגיל: “Are you tired?” → He asked if I was tired.",
    [
      gap("“Are you tired?” = He asked ___ I was tired.", ["if", "that", "what", "do"], 0, "שאלת כן/לא: if."),
      gap("“Do you like tea?” = She asked ___ I liked tea.", ["if", "that", "what", "did"], 0, "if + סדר רגיל."),
      gap("“Can you swim?” = He asked me ___ I could swim.", ["whether", "that", "what", "do"], 0, "whether כמו if."),
    ],
  ),
  lesson(
    "Question words in reported speech (מילות שאלה)",
    "עם מילת שאלה משאירים את המילה ומחזירים סדר רגיל, בלי do/does/did: “Where do you live?” → She asked where I lived.",
    [
      gap("“Where do you live?” = She asked where I ___.", ["lived", "did I live", "do I live", "I lived"], 0, "בלי do: where I lived."),
      gap("“What is your name?” = He asked what my name ___.", ["was", "is it", "did", "were"], 0, "סדר רגיל: what my name was."),
      gap("“When does the bus leave?” = She asked when the bus ___.", ["left", "did leave", "does leave", "leaves it"], 0, "בלי does: when the bus left."),
    ],
  ),
  lesson(
    "Orders: told me to (פקודות)",
    "פקודה בדיבור עקיף: told + אדם + to + פועל. “Be quiet!” → The teacher told us to be quiet. “Open the door.” → She told me to open the door.",
    [
      gap("The teacher told us ___ quiet.", ["to be", "be", "being", "that be"], 0, "told us to be."),
      gap("My mother told me ___ my room.", ["to clean", "clean", "cleaning", "cleaned"], 0, "told me to clean."),
      gap("He told them ___ the door.", ["to open", "open", "opening", "opened"], 0, "told them to open."),
    ],
  ),
  lesson(
    "Negative orders: told me not to (פקודות שליליות)",
    "פקודה שלילית: told + אדם + not to + פועל. “Don't run!” → She told him not to run. “Don't touch it.” → He told me not to touch it.",
    [
      gap("She told him ___ run.", ["not to", "don't", "no", "not"], 0, "told him not to run."),
      gap("The doctor told me ___ eat sugar.", ["not to", "don't", "no", "not"], 0, "told me not to eat."),
      gap("“Don't open the window.” = He told us ___ open the window.", ["not to", "don't", "no", "not"], 0, "told us not to open."),
    ],
  ),
  lesson(
    "Say, tell or ask? (say, tell או ask)",
    "say בלי אדם: He said that he was tired. tell עם אדם: He told me that he was tired. ask לשאלות: He asked me where I lived.",
    [
      gap("She ___ me that she was busy.", ["told", "said", "asked", "spoke"], 0, "אחרי me אומרים told."),
      gap("He ___ that he was busy.", ["said", "told", "asked me", "spoke me"], 0, "בלי אדם: said."),
      gap("“Where do you live?” = They ___ me where I lived.", ["asked", "said", "told", "spoke"], 0, "שאלה: asked."),
    ],
  ),

  // --- Week 22: reporting verbs -----------------------------------------------
  lesson(
    "Promise, offer, refuse + to (promise, offer, refuse)",
    "אחרי promise, offer, refuse, agree בא to + פועל: He promised to call me. She offered to help. They refused to leave.",
    [
      gap("He promised ___ me tomorrow.", ["to call", "calling", "call", "that call"], 0, "promise to call."),
      gap("She offered ___ me with my bag.", ["to help", "helping", "help", "helped"], 0, "offer to help."),
      gap("They refused ___ the room.", ["to leave", "leaving", "leave", "left"], 0, "refuse to leave."),
    ],
  ),
  lesson(
    "Suggest + -ing (suggest)",
    "אחרי suggest בא פועל + ing: She suggested going to the beach. אחרי suggest לא משתמשים ב-to.",
    [
      gap("She suggested ___ to the beach.", ["going", "to go", "go", "went"], 0, "suggest + ing."),
      gap("He suggested ___ a movie.", ["watching", "to watch", "watch", "watched"], 0, "suggest + ing."),
      gap("They suggested ___ early.", ["leaving", "to leave", "leave", "left"], 0, "suggest + ing."),
    ],
  ),
  lesson(
    "Advise, warn, remind + person + to (advise, warn, remind)",
    "אחרי advise, warn, remind, invite בא אדם ואז to + פועל: The doctor advised me to drink more water. She reminded him to call.",
    [
      gap("The doctor advised me ___ more water.", ["to drink", "drink", "drinking", "drank"], 0, "advise + אדם + to."),
      gap("She reminded him ___ his mother.", ["to call", "calling", "call", "called"], 0, "remind + אדם + to."),
      gap("They warned us ___ the water.", ["not to touch", "don't touch", "no touch", "to not touching"], 0, "warn + אדם + not to."),
    ],
  ),
  lesson(
    "Admit, deny + -ing (admit, deny)",
    "אחרי admit ו-deny בא פועל + ing: He admitted breaking the window. She denied taking the money.",
    [
      gap("He denied ___ the window.", ["breaking", "to break", "break", "broke"], 0, "deny + ing."),
      gap("She admitted ___ the cake.", ["eating", "to eat", "eat", "ate"], 0, "admit + ing."),
      gap("They denied ___ late.", ["being", "to be", "be", "were"], 0, "deny + ing."),
    ],
  ),
  lesson(
    "Review: reporting verbs (חזרה)",
    "to + פועל: promise, offer, refuse. פועל + ing: suggest, admit, deny. אדם + to: advise, warn, remind, tell, ask.",
    [
      gap("He refused ___ me the answer.", ["to give", "giving", "give", "gave"], 0, "refuse to."),
      gap("She suggested ___ a taxi.", ["taking", "to take", "take", "took"], 0, "suggest + ing."),
      gap("My dad told me ___ careful.", ["to be", "be", "being", "that be"], 0, "told me to be."),
    ],
  ),

  // --- Week 23: indirect and complex questions --------------------------------
  lesson(
    "Do you know where...? (Do you know where...)",
    "שאלה מנומסת בתוך שאלה: Do you know where the station is? אחרי where בא סדר רגיל של משפט, לא סדר של שאלה.",
    [
      gap("Do you know where the station ___?", ["is", "does", "is it", "it is"], 0, "סדר רגיל: where the station is."),
      gap("Can you tell me where the bank ___?", ["is", "is it", "does", "are it"], 0, "where the bank is."),
      gap("Do you know who ___ the window?", ["broke", "did broke", "does break", "breaks it"], 0, "who הוא הנושא, לכן אין do."),
    ],
  ),
  lesson(
    "Could you tell me...? (Could you tell me...)",
    "כדי להיות מנומס אומרים Could you tell me…? אחרי what time, how much, how far בא סדר רגיל: Could you tell me what time the bank opens?",
    [
      gap("Could you tell me what time the bank ___?", ["opens", "does open", "open does", "it opens"], 0, "בלי does: the bank opens."),
      gap("Could you tell me how much this ___?", ["costs", "does cost", "cost does", "it costs"], 0, "this costs."),
      gap("Could you tell me how far the beach ___?", ["is", "is it", "does", "it is"], 0, "the beach is."),
    ],
  ),
  lesson(
    "I wonder if... (I wonder if...)",
    "I wonder, I don't know, I'm not sure, Do you know + if/whether כשאין מילת שאלה: I wonder if he will come. I'm not sure whether it is open.",
    [
      gap("I wonder ___ he will come.", ["if", "what", "who", "how many"], 0, "אין מילת שאלה: if."),
      gap("I'm not sure ___ the shop is open.", ["whether", "what", "who", "how many"], 0, "whether."),
      gap("Do you know ___ it is raining?", ["if", "what", "who", "how many"], 0, "שאלת כן/לא בתוך שאלה: if."),
    ],
  ),
  lesson(
    "No do, does or did (בלי do, does, did)",
    "בשאלה עקיפה אין do/does/did: Where does he live? → Do you know where he lives? When did she go? → I don't know when she went.",
    [
      pick("Which sentence is correct?", "איזה משפט נכון?", ["Do you know where he lives?", "Do you know where does he live?", "Do you know where he does live?", "Do you know where lives he?"], 0, "אחרי where בא סדר רגיל, בלי does."),
      pick("Which sentence about the past is correct?", "איזה משפט על העבר נכון?", ["I don't know when she went.", "I don't know when did she go.", "I don't know when she did go.", "I don't know when went she."], 0, "אחרי when בא סדר רגיל, בלי did."),
      gap("Can you tell me what he ___?", ["wants", "does want", "wants he", "he does want"], 0, "what he wants."),
    ],
  ),
  lesson(
    "Review: indirect questions (חזרה)",
    "פותחים בביטוי מנומס ואחריו סדר רגיל: Could you tell me…, Do you know…, I wonder if… אף פעם לא אחרי מילת השאלה do/does/did.",
    [
      gap("Do you know where she ___?", ["lives", "does live", "does she live", "live she"], 0, "where she lives."),
      gap("I wonder ___ it will rain tomorrow.", ["if", "what", "who", "how many"], 0, "I wonder if."),
      pick("Which is the most polite?", "מה הכי מנומס?", ["Could you tell me where the post office is?", "Where is the post office?", "Tell me where is the post office.", "Where the post office is?"], 0, "Could you tell me… הוא הנימוסי."),
    ],
  ),

  // --- Week 24: gerund and infinitive 1 ---------------------------------------
  lesson(
    "Verbs followed by -ing (פעלים + ing)",
    "אחרי enjoy, finish, mind, avoid, keep בא פועל + ing: I enjoy reading. She finished cleaning. Do you mind waiting?",
    [
      gap("I enjoy ___ in the sea.", ["swimming", "to swim", "swim", "swam"], 0, "enjoy + ing."),
      gap("She finished ___ at six.", ["cleaning", "to clean", "clean", "cleaned"], 0, "finish + ing."),
      gap("Do you mind ___ for a minute?", ["waiting", "to wait", "wait", "waited"], 0, "mind + ing."),
    ],
  ),
  lesson(
    "Verbs followed by to (פעלים + to)",
    "אחרי want, decide, hope, plan, agree, learn בא to + פועל: I want to go. They decided to stay. We hope to see you.",
    [
      gap("They decided ___ at home.", ["to stay", "staying", "stay", "stayed"], 0, "decide + to."),
      gap("We hope ___ you soon.", ["to see", "seeing", "see", "saw"], 0, "hope + to."),
      gap("She plans ___ a new bike.", ["to buy", "buying", "buy", "bought"], 0, "plan + to."),
    ],
  ),
  lesson(
    "Verbs followed by either (פעלים עם שתי האפשרויות)",
    "אחרי love, like, hate, start, begin אפשר גם to וגם ing, כמעט בלי הבדל: I like swimming. I like to swim. It started raining. It started to rain.",
    [
      gap("It started ___ at noon.", ["raining", "rain", "rained", "rains"], 0, "אחרי started בא ing (או to + פועל)."),
      gap("I love ___ books.", ["reading", "read", "reads", "are read"], 0, "love + ing."),
      pick("Which sentence is wrong?", "איזה משפט שגוי?", ["I started to raining.", "I started to read.", "I started reading.", "I like reading."], 0, "אחרי started to בא פועל בסיסי, לא ing."),
    ],
  ),
  lesson(
    "Prepositions + -ing (מילת יחס + ing)",
    "אחרי מילת יחס תמיד בא ing: He is good at playing chess. She is interested in learning new words. Thank you for helping me.",
    [
      gap("He is good at ___ chess.", ["playing", "to play", "play", "played"], 0, "at + ing."),
      gap("She is interested in ___ new words.", ["learning", "to learn", "learn", "learned"], 0, "in + ing."),
      gap("Thank you for ___ me.", ["helping", "to help", "help", "helped"], 0, "for + ing."),
    ],
  ),
  lesson(
    "Review: gerund or infinitive? (חזרה)",
    "ing אחרי enjoy, finish, mind, avoid ואחרי מילת יחס. to אחרי want, decide, hope, plan, agree. אחרי love, like, start שניהם בסדר.",
    [
      gap("We decided ___ early.", ["to leave", "leaving", "leave", "left"], 0, "decide + to."),
      gap("I avoid ___ late at night.", ["eating", "to eat", "eat", "ate"], 0, "avoid + ing."),
      gap("She is tired of ___ the same song.", ["hearing", "to hear", "hear", "heard"], 0, "of + ing."),
    ],
  ),
  // --- Week 25: gerund and infinitive 2 ---------------------------------------
  lesson(
    "Remember, forget, stop: to or -ing? (remember, forget, stop)",
    "remember to + פועל = לא לשכוח לעשות: Remember to lock the door. remember + ing = לזכור משהו שקרה: I remember hearing this song. stop + ing = להפסיק את הפעולה: He stopped walking.",
    [
      gap("Remember ___ the door before you leave.", ["to lock", "locking", "lock", "locked"], 0, "לא לשכוח לעשות: remember to lock."),
      gap("I remember ___ this song when I was small.", ["hearing", "to hear", "hear", "heard"], 0, "זיכרון מהעבר: remember + ing."),
      gap("He stopped ___ and sat down because he was tired.", ["walking", "to walk", "walk", "walked"], 0, "הפסיק ללכת: stop + ing."),
    ],
  ),
  lesson(
    "Stop to do (stop to)",
    "stop + to + פועל = לעצור כדי לעשות משהו אחר: We stopped to have a rest. stop + ing = להפסיק לעשות: Please stop talking.",
    [
      gap("We were tired, so we stopped ___ a rest.", ["to have", "having", "have", "had"], 0, "עצרנו כדי לנוח: stop to have."),
      gap("Please stop ___. I can't hear the teacher.", ["talking", "to talk", "talk", "talked"], 0, "להפסיק לדבר: stop + ing."),
      gap("She was driving, but she stopped ___ a picture of the sea.", ["to take", "taking", "take", "took"], 0, "עצרה כדי לצלם: stop to take."),
    ],
  ),
  lesson(
    "Try to or try -ing? (try)",
    "try to + פועל = לנסות לעשות משהו קשה: I tried to open the door. try + ing = לנסות משהו כניסוי: If you can't sleep, try drinking warm milk.",
    [
      gap("I tried ___ the door, but it was locked.", ["to open", "opens", "open", "opened"], 0, "ניסיון קשה: try to open."),
      gap("If you can't sleep, try ___ warm milk.", ["drinking", "drinks", "drink", "drank"], 0, "רעיון לנסות: try + ing."),
      gap("He tried ___ the heavy box, but he couldn't.", ["to lift", "lifts", "lift", "lifted"], 0, "ניסיון קשה: try to lift."),
    ],
  ),
  lesson(
    "Want, ask, allow + person + to (פועל + אדם + to)",
    "אחרי want, ask, tell, allow, invite בא אדם ואז to + פועל: My parents want me to come home early. They allowed us to enter the park.",
    [
      gap("My parents want me ___ home early.", ["to come", "come", "coming", "came"], 0, "want + אדם + to."),
      gap("They allowed us ___ the park.", ["to enter", "enter", "entering", "entered"], 0, "allow + אדם + to."),
      gap("She asked him ___ the window.", ["to close", "close", "closing", "closed"], 0, "ask + אדם + to."),
    ],
  ),
  lesson(
    "Let and make: no to (let ו-make)",
    "אחרי let ו-make בא פועל בסיסי בלי to: My mom let me stay up late. The movie made me cry. They made him clean his room.",
    [
      gap("My mom let me ___ up late.", ["stay", "to stay", "staying", "stayed"], 0, "let + אדם + פועל בסיסי."),
      gap("The movie made me ___.", ["cry", "to cry", "crying", "cried"], 0, "make + אדם + פועל בסיסי."),
      gap("They made him ___ his room.", ["clean", "to clean", "cleaning", "cleaned"], 0, "make + אדם + פועל בסיסי."),
    ],
  ),

  // --- Week 26: modals of deduction -------------------------------------------
  lesson(
    "Must be: I am sure (must be)",
    "כשאנחנו בטוחים שמשהו נכון אומרים must be: She has been working for twelve hours. She must be tired. (אני בטוח שהיא עייפה.)",
    [
      gap("She has been working for twelve hours. She ___ tired.", ["must be", "can't be", "isn't", "won't be"], 0, "בטוחים שזה נכון: must be."),
      gap("He lives in a very big house. He ___ rich.", ["must be", "can't be", "isn't", "won't be"], 0, "מסיקים מהעובדות: must be."),
      gap("They have been running all day. They ___ hungry.", ["must be", "can't be", "isn't", "won't be"], 0, "must be."),
    ],
  ),
  lesson(
    "Can't be: I am sure it is not true (can't be)",
    "כשאנחנו בטוחים שמשהו לא נכון אומרים can't be: He just ate a big lunch. He can't be hungry. (לא ייתכן שהוא רעב.)",
    [
      gap("He just ate a big lunch. He ___ hungry.", ["can't be", "must be", "should be", "will be"], 0, "בטוחים שזה לא נכון: can't be."),
      gap("She is only five. She ___ a doctor.", ["can't be", "must be", "should be", "will be"], 0, "can't be."),
      gap("That ___ the right answer. It makes no sense.", ["can't be", "must be", "should be", "will be"], 0, "can't be."),
    ],
  ),
  lesson(
    "Might, may, could: perhaps (might, may, could)",
    "כשלא בטוחים אומרים might, may או could + be: I don't know where he is. He might be at home. She may be late. It could be true.",
    [
      gap("I'm not sure where he is. He ___ at home.", ["might be", "must be", "can't be", "has been"], 0, "לא בטוחים: might be."),
      gap("She isn't here yet. She ___ late.", ["may be", "may", "can't be", "may being"], 0, "אולי: may be."),
      gap("It ___ true, but I'm not sure.", ["could be", "must be", "can't be", "will be"], 0, "אולי: could be."),
    ],
  ),
  lesson(
    "Deduction with -ing (must be doing)",
    "כשאנחנו מסיקים על משהו שקורה עכשיו: must be + ing. I hear music. Somebody must be playing the piano.",
    [
      gap("I hear music. Somebody ___ playing the piano.", ["must be", "must", "can", "might"], 0, "מסיקים על משהו שקורה עכשיו: must be playing."),
      gap("The lights are on. They ___ watching TV.", ["must be", "must", "can", "might"], 0, "must be watching."),
      gap("She isn't answering. She ___ sleeping.", ["must be", "must", "can", "might"], 0, "must be sleeping."),
    ],
  ),
  lesson(
    "How sure am I? (עד כמה בטוח)",
    "100% בטוח שכן: must. 100% בטוח שלא: can't. אולי: might, may, could. בוחרים לפי כמה אנחנו בטוחים.",
    [
      pick("Which sentence means I am sure it is true?", "איזה משפט אומר שאני בטוח שזה נכון?", ["He must be at home.", "He might be at home.", "He may be at home.", "He could be at home."], 0, "must = בטוח."),
      pick("Which sentence means I am sure it is not true?", "איזה משפט אומר שאני בטוח שזה לא נכון?", ["He can't be at home.", "He might be at home.", "He may be at home.", "He must be at home."], 0, "can't = בטוח שלא."),
      pick("Which sentence means perhaps?", "איזה משפט אומר אולי?", ["He might be at home.", "He must be at home.", "He can't be at home.", "He is at home now."], 0, "might = אולי."),
    ],
  ),

  // --- Week 27: modals in the past --------------------------------------------
  lesson(
    "Must have: I am sure it happened (must have)",
    "אנחנו בטוחים שמשהו קרה בעבר: must have + צורה שלישית. The road is wet. It must have rained last night.",
    [
      gap("The road is wet. It ___ rained last night.", ["must have", "must", "should", "can have"], 0, "בטוחים שזה קרה: must have rained."),
      gap("She isn't here. She ___ forgotten about the party.", ["must have", "must", "should", "can have"], 0, "must have forgotten."),
      gap("The window is open. Someone ___ come in.", ["must have", "must", "should", "can have"], 0, "must have come."),
    ],
  ),
  lesson(
    "Can't have: I am sure it did not happen (can't have)",
    "אנחנו בטוחים שמשהו לא קרה: can't have + צורה שלישית. He can't have seen me. He wasn't there.",
    [
      gap("He ___ seen me. He wasn't there.", ["can't have", "must have", "should have", "might"], 0, "בטוחים שלא קרה: can't have seen."),
      gap("She ___ eaten the cake. It is still on the table.", ["can't have", "must have", "should have", "might"], 0, "can't have eaten."),
      gap("They ___ arrived yet. The door is still closed.", ["can't have", "must have", "should have", "might"], 0, "can't have arrived."),
    ],
  ),
  lesson(
    "Might have, could have: perhaps it happened (might have)",
    "אנחנו לא בטוחים שמשהו קרה: might have או could have + צורה שלישית. She might have missed the bus.",
    [
      gap("I don't know why she is late. She ___ missed the bus.", ["might have", "must", "should", "can't"], 0, "אולי קרה: might have missed."),
      gap("He isn't answering. He ___ lost his phone.", ["could have", "must", "should", "can't"], 0, "אולי: could have lost."),
      gap("They aren't here. They ___ forgotten the time.", ["may have", "must", "should", "can't"], 0, "אולי: may have forgotten."),
    ],
  ),
  lesson(
    "Should have: it was a mistake (should have)",
    "should have + צורה שלישית אומר שהיה צריך לעשות משהו ולא עשינו: You look sick. You should have stayed home. shouldn't have = לא היה צריך לעשות.",
    [
      gap("You look sick. You ___ stayed home.", ["should have", "should", "must", "can have"], 0, "היה צריך להישאר: should have stayed."),
      gap("I'm hungry. I ___ eaten breakfast.", ["should have", "should", "must", "can have"], 0, "should have eaten."),
      gap("It was a bad idea. We ___ gone there.", ["shouldn't have", "mustn't", "can't", "needn't"], 0, "לא היה צריך ללכת: shouldn't have gone."),
    ],
  ),
  lesson(
    "Review: modals in the past (חזרה)",
    "בטוח שקרה: must have. בטוח שלא קרה: can't have. אולי קרה: might/could have. היה צריך: should have. כולם עם צורה שלישית.",
    [
      pick("Which sentence means I am sure it happened?", "איזה משפט אומר שאני בטוח שזה קרה?", ["She must have left.", "She might have left.", "She can't have left.", "She should have left."], 0, "must have = בטוח שקרה."),
      pick("Which sentence means it was a mistake not to do it?", "איזה משפט אומר שזו הייתה טעות לא לעשות?", ["You should have called.", "You must have called.", "You can't have called.", "You might have called."], 0, "should have = היה צריך."),
      gap("I don't know. He ___ taken the key.", ["might have", "must", "should", "can't"], 0, "אולי: might have taken."),
    ],
  ),

  // --- Week 28: must, have to, need to, needn't -------------------------------
  lesson(
    "Must: my opinion (must)",
    "must אומר שאני חושב שזה חשוב מאוד: You must see this movie. It's great! I must call my mom.",
    [
      gap("You ___ see this movie. It's great!", ["must", "have", "should to", "need"], 0, "דעה אישית: must."),
      gap("I ___ call my mom. I miss her.", ["must", "have", "should to", "need"], 0, "must call."),
      gap("We ___ visit the old city. It is beautiful.", ["must", "have", "should to", "need"], 0, "must visit."),
    ],
  ),
  lesson(
    "Have to: a rule (have to)",
    "have to אומר שיש חוק או חובה מבחוץ: Students have to wear a uniform. בעבר: had to. בעתיד: will have to.",
    [
      gap("Yesterday I ___ get up early.", ["had to", "have to", "must", "will have to"], 0, "אתמול: had to."),
      gap("Next week she ___ work on Saturday.", ["will have to", "had to", "must to", "has"], 0, "בעתיד: will have to."),
      gap("My brother ___ wear a uniform at work.", ["has to", "have to", "must to", "has"], 0, "הנושא יחיד: has to."),
    ],
  ),
  lesson(
    "Mustn't or don't have to? (mustn't או don't have to)",
    "mustn't = אסור: You mustn't run near the pool. don't have to = אפשר אבל לא חייבים: It's Sunday, so we don't have to go to school.",
    [
      gap("You ___ run near the pool. It's dangerous.", ["mustn't", "don't have to", "needn't", "haven't to"], 0, "אסור: mustn't."),
      gap("It's Sunday, so we ___ go to school.", ["don't have to", "mustn't", "can't to", "needn't to"], 0, "לא חייבים: don't have to."),
      pick("Which sentence means it is not allowed?", "איזה משפט אומר שזה אסור?", ["You mustn't run here.", "You don't have to run here.", "You needn't run here.", "You may run here."], 0, "mustn't = אסור."),
    ],
  ),
  lesson(
    "Need to and needn't (need to ו-needn't)",
    "need to = צריך: I need to buy milk. needn't או don't need to = לא צריך: You needn't bring food. We have plenty.",
    [
      gap("You ___ bring food. We have plenty.", ["needn't", "mustn't", "can't", "don't must"], 0, "לא צריך: needn't."),
      gap("I ___ to buy some milk.", ["need", "needn't", "mustn't", "must"], 0, "צריך: need to."),
      gap("She doesn't ___ to come early.", ["need", "needn't", "must", "should"], 0, "אחרי doesn't בא need to."),
    ],
  ),
  lesson(
    "Needn't have (needn't have + צורה שלישית)",
    "needn't have + צורה שלישית: עשיתי משהו, אבל לא היה צורך. I needn't have taken an umbrella. It didn't rain.",
    [
      pick("Which sentence means I took an umbrella, but it was not necessary?", "איזה משפט אומר שלקחתי מטריה אבל לא היה צורך?", ["I needn't have taken an umbrella.", "I mustn't have taken an umbrella.", "I can't have taken an umbrella.", "I should have taken an umbrella."], 0, "needn't have = עשיתי, אבל לא היה צורך."),
      gap("We ___ have hurried. The train was late.", ["needn't", "mustn't", "haven't", "don't"], 0, "לא היה צורך למהר: needn't have hurried."),
      gap("She ___ have cooked so much food. Nobody was hungry.", ["needn't", "hasn't", "don't", "doesn't"], 0, "needn't have cooked."),
    ],
  ),

  // --- Week 29: used to, would, get used to -----------------------------------
  lesson(
    "Used to: past habits (used to)",
    "used to + פועל מדבר על הרגל או מצב שהיה בעבר ולא קיים היום: I used to play soccer every day. She used to be shy.",
    [
      gap("I ___ play soccer every day when I was a boy.", ["used to", "use to", "am used to", "would to"], 0, "הרגל בעבר: used to play."),
      gap("She ___ be shy, but now she loves to talk.", ["used to", "use to", "is used to", "would to"], 0, "מצב בעבר: used to be."),
      gap("Did you ___ to have a dog?", ["use", "used", "would", "using"], 0, "בשאלה עם did: use to."),
    ],
  ),
  lesson(
    "Would for repeated past actions (would)",
    "would מתאים לפעולה שחזרה על עצמה בעבר: When I was small, we would visit my grandma every Sunday. לא משתמשים ב-would למצב: I would have a bike - שגוי.",
    [
      gap("When I was small, we ___ visit my grandma every Sunday.", ["would", "used", "are used", "will"], 0, "פעולה חוזרת בעבר: would visit."),
      pick("Which sentence is wrong?", "איזה משפט שגוי?", ["I would have a bike when I was ten.", "I used to have a bike when I was ten.", "I had a bike when I was ten.", "We would ride bikes every day."], 0, "have הוא מצב, ולכן אי אפשר would."),
      gap("Every morning he ___ get up at five and go for a run.", ["would", "used", "is used", "will to"], 0, "would get up."),
    ],
  ),
  lesson(
    "Be used to: it is normal for me (be used to)",
    "be used to + ing אומר שאני רגיל למשהו: I am used to getting up early. He is used to the noise.",
    [
      gap("I am used to ___ up early.", ["getting", "get", "got", "gets"], 0, "be used to + ing."),
      gap("He ___ to the noise now. He doesn't mind it.", ["is used", "used", "gets use", "would be"], 0, "is used to the noise."),
      gap("They are used to ___ in a big city.", ["living", "live", "lived", "lives"], 0, "be used to + ing."),
    ],
  ),
  lesson(
    "Get used to: becoming normal (get used to)",
    "get used to + ing אומר שאני מתרגל: It was hard at first, but now I am getting used to living here. בעבר: I got used to it.",
    [
      gap("It was hard at first, but now I am getting used to ___ here.", ["living", "live", "to live", "lived"], 0, "get used to + ing."),
      gap("You will soon get used to ___ the bus.", ["taking", "take", "took", "takes"], 0, "get used to + ing."),
      gap("After a week she ___ used to the cold.", ["got", "get", "gets", "getting"], 0, "אחרי a week: got used to."),
    ],
  ),
  lesson(
    "Review: used to, would, be used to (חזרה)",
    "used to + פועל = הרגל או מצב בעבר. would + פועל = פעולה חוזרת בעבר. be/get used to + ing = להיות רגיל או להתרגל.",
    [
      pick("Which sentence means I am now comfortable with it?", "איזה משפט אומר שאני רגיל לזה עכשיו?", ["I am used to the cold.", "I used to cold.", "I would the cold.", "I use to the cold."], 0, "be used to = רגיל."),
      pick("Which sentence is about a past habit that stopped?", "איזה משפט הוא על הרגל מהעבר שנפסק?", ["I used to swim every day.", "I am used to swim every day.", "I am getting swim every day.", "I used to swimming."], 0, "used to + פועל בסיסי."),
      gap("We ___ to live near the sea, but now we live in the city.", ["used", "use", "are used", "would"], 0, "used to live."),
    ],
  ),
  // --- Week 30: quantifiers ---------------------------------------------------
  lesson(
    "Much, many, a lot of (much, many, a lot of)",
    "many עם דברים שסופרים, much עם דברים שלא סופרים, a lot of עם שניהם. בדרך כלל much ו-many בשאלות ובשלילה: There isn't much milk. How many people came?",
    [
      gap("There isn't ___ milk left.", ["much", "many", "a few", "few"], 0, "milk לא סופרים: much."),
      gap("How ___ people came to the party?", ["many", "much", "a little", "little"], 0, "people סופרים: many."),
      gap("We have ___ time. Let's go slowly.", ["a lot of", "many", "a few", "few"], 0, "a lot of מתאים לכל סוג."),
    ],
  ),
  lesson(
    "Few, a few, little, a little (few, a few, little, a little)",
    "a few ו-a little = יש קצת (חיובי). few ו-little בלי a = כמעט אין (שלילי). few וגם a few עם דברים שסופרים, little וגם a little עם דברים שלא סופרים.",
    [
      gap("I have ___ friends here. I feel lonely.", ["few", "a few", "a little", "little"], 0, "כמעט אין: few."),
      gap("I have ___ friends here, so I am happy.", ["a few", "few", "a little", "little"], 0, "יש כמה: a few."),
      gap("There is ___ milk in the fridge. Let's buy more.", ["little", "a little", "few", "a few"], 0, "כמעט אין חלב: little."),
    ],
  ),
  lesson(
    "Some, any, no, none (some, any, no, none)",
    "some בחיוב, any בשאלה ובשלילה, no לפני שם עצם = אין, none לבד = אף אחד: I have no money. How many books do you have? None.",
    [
      gap("I have ___ money, so I can't buy it.", ["no", "any", "none", "not"], 0, "no + שם עצם: no money."),
      gap("How many books do you have? ___.", ["None", "No", "Any", "Not"], 0, "תשובה לבד: None."),
      gap("There aren't ___ eggs.", ["any", "no", "none", "some"], 0, "בשלילה: any."),
    ],
  ),
  lesson(
    "All, most, some, none of (all of, most of)",
    "all of = כולם, most of = רובם, some of = חלקם, none of = אף אחד: All of the students came. Most of the kids like pizza.",
    [
      gap("___ of the students came. (100%)", ["All", "None", "Few", "Little"], 0, "כולם: All of."),
      gap("Most of the kids ___ pizza.", ["like", "likes", "is liking", "liking"], 0, "kids ברבים: like."),
      gap("___ of my friends came. They all stayed home.", ["None", "All", "Most", "Some"], 0, "אף אחד: None of."),
    ],
  ),
  lesson(
    "Each, every, both, neither (each, every, both, neither)",
    "every ו-each + יחיד: Every student has a book. both + רבים: Both of my brothers are tall. neither of = אף אחד משניים: Neither of the bags is red.",
    [
      gap("Both of my brothers ___ tall.", ["are", "is", "be", "am"], 0, "both + רבים: are."),
      gap("___ student has a book.", ["Every", "Both", "All", "Many"], 0, "every + יחיד."),
      gap("___ of the two bags is red. They are both blue.", ["Neither", "Both", "All", "Each"], 0, "אף אחד משניים: Neither of."),
    ],
  ),

  // --- Week 31: too, enough, so, such -----------------------------------------
  lesson(
    "Too + adjective (too + תואר)",
    "too אומר יותר מדי, ובדרך כלל זה בעיה: The soup is too hot to eat. He is too young to drive. too + תואר + to + פועל.",
    [
      gap("The soup is ___ hot to eat.", ["too", "enough", "a lot", "much"], 0, "יותר מדי חם: too hot."),
      gap("He is ___ young to drive.", ["too", "enough", "a lot", "much"], 0, "too young."),
      gap("She is ___ tired to walk.", ["too", "enough", "a lot", "much"], 0, "too tired."),
    ],
  ),
  lesson(
    "Enough (enough)",
    "אחרי תואר: He isn't old enough to drive. לפני שם עצם: We have enough chairs. enough = מספיק.",
    [
      gap("He isn't old ___ to drive.", ["enough", "too", "so", "very"], 0, "אחרי תואר: old enough."),
      gap("We have ___ chairs for everyone.", ["enough", "too", "so", "very"], 0, "לפני שם עצם: enough chairs."),
      gap("Is the water warm ___?", ["enough", "such", "so", "much"], 0, "אחרי תואר: warm enough."),
    ],
  ),
  lesson(
    "Too much, too many (too much, too many)",
    "too many עם דברים שסופרים, too much עם דברים שלא סופרים: There are too many cars on the road. I ate too much food.",
    [
      gap("There are ___ cars on the road today.", ["too many", "too much", "much too", "very much"], 0, "cars סופרים: too many."),
      gap("I ate ___ food and now I feel sick.", ["too much", "too many", "many too", "very"], 0, "food לא סופרים: too much."),
      gap("We have ___ homework this week.", ["too much", "too many", "too", "very"], 0, "homework לא סופרים: too much."),
    ],
  ),
  lesson(
    "So and such (so ו-such)",
    "so + תואר: The movie was so funny. such a + תואר + שם עצם: It was such a funny movie. such + תואר + רבים: They are such nice people.",
    [
      gap("The movie was ___ funny that we laughed.", ["so", "such", "too", "enough"], 0, "so + תואר."),
      gap("It was ___ a funny movie.", ["such", "so", "too", "enough"], 0, "such a + שם עצם."),
      gap("They are ___ nice people.", ["such", "so", "too", "enough"], 0, "such + רבים."),
    ],
  ),
  lesson(
    "So and such ... that (so ... that, such ... that)",
    "משתמשים בהם כדי להראות תוצאה: It was so hot that we stayed inside. It was such a hot day that we stayed inside.",
    [
      gap("It was ___ hot that we stayed inside.", ["so", "such", "too", "enough"], 0, "so + תואר + that."),
      gap("It was ___ a hot day that we stayed inside.", ["such", "so", "too", "enough"], 0, "such a + שם עצם + that."),
      gap("She speaks ___ fast that I can't follow.", ["so", "such", "too", "enough"], 0, "so + תואר פועל + that."),
    ],
  ),

  // --- Week 32: comparing -----------------------------------------------------
  lesson(
    "As ... as (as ... as)",
    "as + תואר + as אומר שהשניים דומים: My bag is as big as yours. בשלילה not as ... as: She is not as tall as her sister.",
    [
      gap("My bag is as big ___ yours.", ["as", "than", "like", "that"], 0, "as big as."),
      gap("She is not as tall ___ her sister.", ["as", "than", "like", "so"], 0, "not as tall as."),
      gap("Tea is as ___ as coffee here.", ["expensive", "more expensive", "most expensive", "expensively"], 0, "בין as ל-as בא התואר הרגיל."),
    ],
  ),
  lesson(
    "Much, a bit, far with comparatives (much, a bit, far)",
    "כדי להגיד כמה יותר: much bigger, far bigger = הרבה יותר. a bit bigger = קצת יותר. לא אומרים very bigger.",
    [
      gap("This room is ___ bigger than the old one.", ["much", "very", "most", "more"], 0, "הרבה יותר: much bigger."),
      gap("My bag is a bit ___ than yours.", ["bigger", "big", "biggest", "more big"], 0, "a bit + השוואה."),
      gap("Her house is far ___ than ours.", ["bigger", "big", "biggest", "more big"], 0, "far + השוואה."),
    ],
  ),
  lesson(
    "The more, the better (the ... the ...)",
    "כשדבר אחד משתנה ומשפיע על אחר: The more you practice, the better you get. The more you sleep, the better you feel.",
    [
      gap("The more you practice, the ___ you get.", ["better", "best", "good", "well"], 0, "the more ..., the better."),
      gap("The more you sleep, the ___ you feel.", ["better", "best", "good", "well"], 0, "the more ..., the better."),
      gap("The ___ the weather is, the better I feel.", ["warmer", "warm", "warmest", "more warm"], 0, "the warmer ..., the better."),
    ],
  ),
  lesson(
    "Superlatives: ever, in, of (ever, in, of)",
    "אחרי superlative אומרים in + מקום או קבוצה: the tallest girl in the class. of + רבים: the most expensive of all the shops. ever: the best movie I have ever seen.",
    [
      gap("It is the best movie I have ___ seen.", ["ever", "never", "yet", "already"], 0, "the best ... I have ever seen."),
      gap("She is the tallest girl ___ the class.", ["in", "of", "from", "at"], 0, "in + קבוצה: in the class."),
      gap("This is the most expensive of ___ the shops.", ["all", "every", "each", "any"], 0, "of all the shops."),
    ],
  ),
  lesson(
    "Same, different, similar, like (same, different, similar)",
    "the same as, different from, similar to, like: My shoes are the same as yours. She is different from her sister. Your bag is similar to mine.",
    [
      gap("My shoes are the same ___ yours.", ["as", "like", "than", "to"], 0, "the same as."),
      gap("She is different ___ her sister.", ["from", "with", "like", "as"], 0, "different from."),
      gap("Your bag is similar ___ mine.", ["to", "as", "than", "from"], 0, "similar to."),
    ],
  ),

  // --- Week 33: adjectives and adverbs ----------------------------------------
  lesson(
    "Order of adjectives (סדר התארים)",
    "כשיש כמה תארים, בדרך כלל הסדר: דעה, גודל, גיל, צבע. a nice big old brown house. two big brown dogs.",
    [
      pick("Which phrase is correct? (car)", "איזו צורה נכונה?", ["a small red car", "a red small car", "red a small car", "a car small red"], 0, "גודל לפני צבע."),
      pick("Which phrase is correct? (house)", "איזו צורה נכונה?", ["a nice old house", "an old nice house", "a house old nice", "old a nice house"], 0, "דעה לפני גיל."),
      pick("Which phrase is correct? (dogs)", "איזו צורה נכונה?", ["two big brown dogs", "two brown big dogs", "big two brown dogs", "two dogs big brown"], 0, "גודל לפני צבע."),
    ],
  ),
  lesson(
    "Feelings and causes (תארי רגש)",
    "-ed מתאר איך אני מרגיש: I was surprised. -ing מתאר את הדבר שגורם לרגש: The news was surprising. The movie was boring, so I was bored.",
    [
      gap("I was ___ by the news.", ["surprised", "surprising", "surprise", "surprises"], 0, "רגש שלי: surprised."),
      gap("The movie was very ___.", ["boring", "bored", "bore", "bores"], 0, "הסרט גורם לשעמום: boring."),
      gap("She is ___ in music.", ["interested", "interesting", "interest", "interests"], 0, "רגש שלה: interested."),
    ],
  ),
  lesson(
    "Adverbs of manner (תוארי פועל של אופן)",
    "תואר פועל מתאר איך עושים משהו: carefully, quickly, slowly. well הוא תואר הפועל של good: She sings well. fast ו-hard נשארים כמו שהם.",
    [
      gap("He drives very ___.", ["carefully", "careful", "care", "more care"], 0, "איך הוא נוהג: carefully."),
      gap("She sings ___.", ["well", "good", "goodly", "nice"], 0, "well."),
      gap("My brother runs very ___.", ["fast", "fastly", "faster", "fasting"], 0, "fast לא משתנה."),
    ],
  ),
  lesson(
    "Adverbs of degree (very, quite, extremely)",
    "אלה מילים שאומרות עד כמה: very, quite, really, fairly, extremely. The soup is extremely hot. I'm really tired.",
    [
      gap("The soup is ___ hot, so be careful.", ["extremely", "enough", "a lot", "much"], 0, "extremely hot."),
      gap("I'm ___ tired. I need to sleep.", ["really", "real", "realize", "enough"], 0, "really tired."),
      gap("The test was ___ easy, so everyone finished early.", ["quite", "much", "a lot", "enough"], 0, "quite easy."),
    ],
  ),
  lesson(
    "Where does the adverb go? (מיקום תואר הפועל)",
    "תואר פועל של אופן בא בסוף אחרי המושא: He reads the book quickly. תדירות (often, always) בא לפני הפועל הראשי: She often goes to the beach.",
    [
      pick("Which sentence is correct? (quickly)", "איזה משפט נכון?", ["He reads the book quickly.", "He reads quickly the book.", "He reads the quickly book.", "Quickly he the book reads."], 0, "אופן בא אחרי המושא."),
      pick("Which sentence is correct? (often)", "איזה משפט נכון?", ["She often goes to the beach.", "She goes to the often beach.", "Often she to the beach goes.", "She goes to often the beach."], 0, "often לפני הפועל."),
      pick("Which sentence is correct? (always)", "איזה משפט נכון?", ["They always eat lunch together.", "They eat always lunch together.", "They eat lunch always together.", "Always they lunch eat together."], 0, "always לפני הפועל."),
    ],
  ),

  // --- Week 34: prepositions after words --------------------------------------
  lesson(
    "Adjective + preposition (תואר + מילת יחס)",
    "לתארים יש מילת יחס קבועה: afraid of, good at, interested in, tired of, angry with, proud of.",
    [
      gap("She is afraid ___ dogs.", ["of", "at", "in", "to"], 0, "afraid of."),
      gap("He is good ___ playing soccer.", ["at", "of", "in", "for"], 0, "good at."),
      gap("We are interested ___ art.", ["in", "at", "of", "on"], 0, "interested in."),
    ],
  ),
  lesson(
    "Verb + preposition (פועל + מילת יחס)",
    "לפעלים רבים יש מילת יחס קבועה: wait for, listen to, look at, ask for, depend on, think about.",
    [
      gap("Please wait ___ me.", ["for", "to", "at", "of"], 0, "wait for."),
      gap("I listen ___ music every day.", ["to", "at", "for", "in"], 0, "listen to."),
      gap("It depends ___ the weather.", ["on", "of", "in", "at"], 0, "depend on."),
    ],
  ),
  lesson(
    "Noun + preposition (שם עצם + מילת יחס)",
    "גם לשמות עצם יש מילת יחס קבועה: the answer to a question, a picture of my family, a reason for this, the key to the door.",
    [
      gap("What is the answer ___ this question?", ["to", "of", "for", "at"], 0, "the answer to."),
      gap("This is a picture ___ my family. My parents are on the left.", ["of", "to", "in", "at"], 0, "a picture of."),
      gap("There is no reason ___ this.", ["for", "of", "to", "in"], 0, "a reason for."),
    ],
  ),
  lesson(
    "Preposition + -ing (מילת יחס + ing)",
    "אחרי מילת יחס בא פועל + ing: I'm thinking about buying a new bike. She is good at drawing pictures. He apologized for being late.",
    [
      gap("I'm thinking ___ buying a new bike.", ["about", "for", "at", "to"], 0, "think about + ing."),
      gap("She is good at ___ pictures.", ["drawing", "draw", "to draw", "draws"], 0, "at + ing."),
      gap("He apologized for ___ late.", ["being", "be", "to be", "been"], 0, "for + ing."),
    ],
  ),
  lesson(
    "Review: prepositions after words (חזרה)",
    "כדאי ללמוד את המילה יחד עם מילת היחס שלה: afraid of, good at, wait for, listen to, answer to, think about.",
    [
      pick("Which sentence is correct? (afraid)", "איזה משפט נכון?", ["She is afraid of spiders.", "She is afraid at spiders.", "She is afraid in spiders.", "She is afraid to spiders."], 0, "afraid of."),
      pick("Which sentence is correct? (listen)", "איזה משפט נכון?", ["We listened to the teacher.", "We listened the teacher.", "We listened at the teacher.", "We listened for to the teacher."], 0, "listen to."),
      gap("I'm tired ___ waiting. Let's go.", ["of", "at", "to", "on"], 0, "tired of + ing."),
    ],
  ),
  // --- Week 35: phrasal verbs 1 -----------------------------------------------
  lesson(
    "Phrasal verbs with an object (פעלים מורכבים עם מושא)",
    "בחלק מהפעלים המורכבים אפשר להפריד: Turn the light off. Turn it off. כשהמושא הוא it, him, her, them חייבים להפריד: Turn it off. (לא Turn off it.)",
    [
      pick("Which sentence is correct? (it)", "איזה משפט נכון?", ["Turn it off.", "Turn off it.", "Turn off it off.", "Off turn it."], 0, "עם it חייבים להפריד: Turn it off."),
      pick("Which sentence is correct? (the light)", "איזה משפט נכון?", ["Turn off the light.", "Turn the light off it.", "Off turn the light.", "Turn off the it light."], 0, "אפשר Turn off the light וגם Turn the light off."),
      pick("Which sentence is correct? (them)", "איזה משפט נכון?", ["Pick them up.", "Pick up them.", "Up pick them.", "Pick up them up."], 0, "עם them חייבים להפריד: Pick them up."),
    ],
  ),
  lesson(
    "Phrasal verbs that stay together (פעלים שלא מפרידים)",
    "בפעלים כמו look after, look for, get on, run into אי אפשר להפריד: She looks after her sister. I'm looking for my keys.",
    [
      gap("Who will look ___ the baby? (take care of)", ["after", "up", "on", "off"], 0, "look after = לטפל."),
      gap("I'm looking ___ my keys. I can't find them.", ["for", "after", "up", "out"], 0, "look for = לחפש."),
      pick("Which sentence is correct?", "איזה משפט נכון?", ["I look after my dog.", "I look my dog after.", "I look after it my dog.", "I after look my dog."], 0, "look after לא מופרד."),
    ],
  ),
  lesson(
    "Give up, find out, work out (give up, find out)",
    "give up = להפסיק או לוותר: Don't give up! find out = לגלות: I want to find out the answer. work out = לפתור או להתאמן.",
    [
      gap("Don't give ___. Try again!", ["up", "out", "at", "by"], 0, "give up = לוותר."),
      gap("I want to find ___ the answer.", ["out", "up", "off", "on"], 0, "find out = לגלות."),
      gap("He gave ___ eating candy. (he stopped)", ["up", "out", "at", "by"], 0, "give up = להפסיק."),
    ],
  ),
  lesson(
    "Look up, put on, take off (look up, put on, take off)",
    "look up = לחפש מידע במילון: Look up the word. put on = ללבוש: Put on your coat. take off = להוריד (בגד) או להמריא: Take off your shoes.",
    [
      gap("Can you help me ___ this word? (find it in a dictionary)", ["look up", "look at", "look after", "look like"], 0, "look up = לחפש מידע."),
      gap("It's cold. ___ on your coat.", ["Put", "Take", "Give", "Look"], 0, "put on = ללבוש."),
      gap("Please ___ off your shoes at the door.", ["take", "put", "turn", "find"], 0, "take off = להוריד."),
    ],
  ),
  lesson(
    "Review: phrasal verbs 1 (חזרה)",
    "פעלים מורכבים הם פועל + מילה קטנה, והמשמעות משתנה: give up, find out, look after, look for, put on, take off, turn on.",
    [
      pick("Which means to stop trying?", "איזה אומר להפסיק לנסות?", ["give up", "give in to it", "give out", "give it"], 0, "give up = לוותר."),
      pick("Which means to take care of?", "איזה אומר לטפל ב?", ["look after", "look for", "look up", "look at"], 0, "look after = לטפל."),
      gap("Please turn the TV ___. I want to sleep.", ["off", "on", "up", "in"], 0, "turn off = לכבות."),
    ],
  ),

  // --- Week 36: phrasal verbs 2 -----------------------------------------------
  lesson(
    "Run out of (כשמשהו נגמר)",
    "run out of = כשמשהו נגמר לנו: We have run out of milk. The car ran out of gas.",
    [
      gap("We have run ___ of milk.", ["out", "off", "up", "away"], 0, "run out of = נגמר לנו משהו."),
      gap("The car ran ___ of gas.", ["out", "off", "up", "away"], 0, "run out of."),
      gap("I'm sorry, we ran ___ of time.", ["out", "off", "up", "away"], 0, "run out of."),
    ],
  ),
  lesson(
    "Get along with, get on with (get along with)",
    "get along with = להסתדר עם אדם: I get along with my cousin. get on with = להמשיך: Let's get on with the work.",
    [
      gap("I get along ___ my cousin.", ["with", "to", "at", "by"], 0, "get along with."),
      gap("Do you get ___ with your new teacher?", ["along", "away", "off", "out"], 0, "get along with."),
      gap("We must get ___ with the work.", ["on", "out", "off", "away"], 0, "get on with = להמשיך."),
    ],
  ),
  lesson(
    "Put off, carry on (put off, carry on)",
    "put off = לדחות: Don't put off your homework. carry on = להמשיך: Please carry on with your work.",
    [
      gap("Do your homework now. Don't put it ___ until tomorrow.", ["off", "on", "out", "up"], 0, "put off = לדחות."),
      gap("Please carry ___ with your work.", ["on", "off", "up", "in"], 0, "carry on = להמשיך."),
      gap("The meeting was put ___ until Monday.", ["off", "on", "out", "away"], 0, "put off."),
    ],
  ),
  lesson(
    "Break down, turn up, come across (break down, turn up)",
    "break down = להתקלקל: My car broke down. turn up = להופיע: He didn't turn up. come across = למצוא במקרה: I came across an old photo.",
    [
      gap("My car broke ___ on the way.", ["down", "up", "off", "in"], 0, "break down = להתקלקל."),
      gap("He didn't turn ___ at the party. (he didn't come)", ["up", "on", "off", "over"], 0, "turn up = להופיע."),
      gap("I came ___ an old photo in a box.", ["across", "over", "through", "along"], 0, "come across = למצוא במקרה."),
    ],
  ),
  lesson(
    "Review: phrasal verbs 2 (חזרה)",
    "run out of = להישאר בלי משהו, get along with = להסתדר, put off = לדחות, carry on = להמשיך, break down = להתקלקל, turn up = להופיע.",
    [
      pick("Which means to do something at a later time?", "איזה אומר לדחות?", ["put off", "put on", "put away", "put in"], 0, "put off = לדחות."),
      pick("Which means to stop working? (a machine)", "איזה אומר להתקלקל?", ["break down", "break up", "break in", "break off"], 0, "break down = להתקלקל."),
      gap("We have no sugar. We ran ___ of it.", ["out", "off", "up", "away"], 0, "run out of."),
    ],
  ),

  // --- Week 37: linking: contrast and reason ----------------------------------
  lesson(
    "Although and though (although, though)",
    "although ו-though פותחים משפט שמראה ניגוד: Although it was raining, we went out. אחרי although בא משפט שלם, ואין but במשפט השני.",
    [
      gap("___ it was raining, we went out.", ["Although", "Because", "So", "Despite"], 0, "ניגוד עם משפט שלם: Although."),
      gap("___ he was tired, he kept working.", ["Although", "Because", "So", "Despite"], 0, "Although + משפט."),
      pick("Which sentence is correct?", "איזה משפט נכון?", ["Although I was hungry, I didn't eat.", "Although I was hungry, but I didn't eat.", "Although hungry I was, but I didn't eat.", "Although I hungry, I didn't eat."], 0, "בלי but אחרי although."),
    ],
  ),
  lesson(
    "Despite (despite)",
    "despite אומר אותו דבר כמו although, אבל אחריו בא שם עצם או ing: Despite the rain, we played soccer. She went to work despite being sick.",
    [
      gap("___ the rain, we played soccer.", ["Despite", "Although", "Because", "However"], 0, "Despite + שם עצם."),
      gap("She went to work despite ___ sick.", ["being", "be", "she", "to be"], 0, "despite + ing."),
      gap("___ it was cold, we played soccer.", ["Although", "Despite", "Because of", "During"], 0, "אחרי it was בא Although."),
    ],
  ),
  lesson(
    "However and whereas (however, whereas)",
    "However מתחיל משפט חדש ומראה ניגוד: It was cold. However, we went swimming. whereas מחבר שני משפטים שונים: She is rich, whereas he is poor.",
    [
      gap("It was cold. ___, we went swimming.", ["However", "Because", "So", "Despite"], 0, "משפט חדש עם ניגוד: However."),
      gap("She is rich, ___ he is poor.", ["whereas", "because", "so", "despite"], 0, "ניגוד בין שניים: whereas."),
      gap("I like tea, ___ my brother likes coffee.", ["whereas", "because", "so", "despite"], 0, "whereas."),
    ],
  ),
  lesson(
    "Because, since, as, because of (because, since, as)",
    "because, since ו-as + משפט: Since it was late, we went home. because of + שם עצם: We stayed home because of the rain.",
    [
      gap("We stayed home ___ the rain.", ["because of", "because", "although", "so"], 0, "because of + שם עצם."),
      gap("___ it was late, we went home.", ["Since", "Although", "Despite", "However"], 0, "סיבה: Since."),
      gap("He was late for work ___ he missed the bus.", ["because", "because of", "despite", "although"], 0, "because + משפט."),
    ],
  ),
  lesson(
    "Review: contrast and reason (חזרה)",
    "ניגוד: although, though, despite, however, whereas. סיבה: because, since, as, because of.",
    [
      pick("Which word shows contrast?", "איזו מילה מראה ניגוד?", ["although", "because", "since", "so"], 0, "although = ניגוד."),
      pick("Which word shows a reason?", "איזו מילה מראה סיבה?", ["because", "although", "however", "whereas"], 0, "because = סיבה."),
      gap("___ the cold, he went out without a coat.", ["Despite", "Because", "Since", "So"], 0, "Despite + שם עצם."),
    ],
  ),

  // --- Week 38: linking: result, purpose and time -----------------------------
  lesson(
    "So, therefore, as a result (so, therefore)",
    "so, therefore ו-as a result מראים תוצאה: It was late. Therefore, we went home. He studied hard, so he did well.",
    [
      gap("It was late. ___, we went home.", ["Therefore", "Because", "Although", "Despite"], 0, "תוצאה: Therefore."),
      gap("He studied hard, ___ he did well.", ["so", "because", "although", "despite"], 0, "תוצאה: so."),
      gap("It rained all day. As a ___, the match was stopped.", ["result", "reason", "cause", "because"], 0, "As a result = כתוצאה מכך."),
    ],
  ),
  lesson(
    "Purpose: to, in order to, so that (to, in order to, so that)",
    "מטרה: to + פועל: I went to the shop to buy bread. in order to + פועל: He saved money in order to buy a bike. so that + משפט: She spoke slowly so that everyone could understand.",
    [
      gap("I went to the shop ___ buy bread.", ["to", "for", "so", "that"], 0, "מטרה: to + פועל."),
      gap("She spoke slowly so ___ everyone could understand.", ["that", "to", "for", "as"], 0, "so that + משפט."),
      gap("He saved money in order ___ buy a bike.", ["to", "for", "that", "so"], 0, "in order to."),
    ],
  ),
  lesson(
    "Time: when, while, as soon as (when, while, as soon as)",
    "when = כאשר, while = בזמן ש, as soon as = ברגע ש, until = עד ש: Call me as soon as you arrive. I will wait until you come back. אחרי מילות זמן עתיד בא הווה: when I arrive.",
    [
      gap("Call me ___ you arrive.", ["as soon as", "until", "while", "since"], 0, "ברגע ש: as soon as."),
      gap("I will wait ___ you come back.", ["until", "by", "since", "for"], 0, "עד ש: until."),
      gap("I read a book ___ I was waiting.", ["while", "during", "for", "until"], 0, "בזמן ש: while + משפט."),
    ],
  ),
  lesson(
    "During, while, before, after (during, while)",
    "during + שם עצם: During the movie, we ate popcorn. while + משפט: While we watched the movie, we ate popcorn. before/after + ing: After eating, we left.",
    [
      gap("___ the movie, we ate popcorn.", ["During", "While", "Since", "Until"], 0, "during + שם עצם."),
      gap("First we ate, and then we went out. ___ eating, we went out.", ["After", "During", "While", "Since"], 0, "after + ing."),
      gap("Wash your hands ___ eating.", ["before", "during", "since", "until"], 0, "before + ing."),
    ],
  ),
  lesson(
    "Review: result, purpose and time (חזרה)",
    "תוצאה: so, therefore. מטרה: to, in order to, so that. זמן: when, while, as soon as, until, during, before, after.",
    [
      pick("Which word shows purpose?", "איזו מילה מראה מטרה?", ["in order to", "therefore", "although", "since"], 0, "in order to = כדי."),
      pick("Which word shows result?", "איזו מילה מראה תוצאה?", ["therefore", "in order to", "during", "while"], 0, "therefore = לכן."),
      gap("I will call you ___ I get home.", ["as soon as", "during", "although", "because of"], 0, "ברגע ש: as soon as."),
    ],
  ),

  // --- Week 39: writing and linking ideas -------------------------------------
  lesson(
    "First, next, after that, finally (first, next, finally)",
    "כשמספרים סדר פעולות משתמשים ב-first (קודם), next או then (אחר כך), after that (אחרי זה) ו-finally (לבסוף).",
    [
      pick("Which word starts a list?", "איזו מילה פותחת רשימה?", ["First", "Finally", "In conclusion", "Then"], 0, "First פותח."),
      pick("Which word ends a list?", "איזו מילה סוגרת רשימה?", ["Finally", "First", "Next", "Also"], 0, "Finally סוגר."),
      gap("First, mix the eggs. ___, add the milk. Then bake the cake.", ["Next", "Although", "However", "Because"], 0, "השלב הבא: Next."),
    ],
  ),
  lesson(
    "Adding ideas: also, in addition (also, in addition)",
    "כדי להוסיף רעיון: also, as well, in addition, moreover. The hotel is cheap. In addition, it is near the beach.",
    [
      gap("I like swimming. ___, I like running.", ["Also", "However", "Because", "Although"], 0, "להוסיף: Also."),
      gap("The hotel is cheap. In ___, it is near the beach.", ["addition", "conclusion", "short", "opinion"], 0, "In addition."),
      gap("She sings, and she plays the piano ___.", ["as well", "so", "because", "although"], 0, "as well בסוף משפט."),
    ],
  ),
  lesson(
    "Giving an opinion (להביע דעה)",
    "כדי להגיד מה אני חושב: In my opinion, I think, I believe. In my opinion, this is a good idea.",
    [
      gap("___ my opinion, this is a good idea.", ["In", "On", "At", "By"], 0, "In my opinion."),
      gap("I ___ that exercise is important.", ["believe", "tell", "ask", "speak"], 0, "I believe that."),
      gap("I ___ we should go now.", ["think", "tell", "ask", "speak"], 0, "I think we should."),
    ],
  ),
  lesson(
    "Contrast and conclusion (ניגוד וסיכום)",
    "כדי להראות צד שני: on the other hand. כדי לסיים: in conclusion, to sum up. On the one hand it is cheap. On the other hand it is far.",
    [
      gap("It is cheap. On the other ___, it is far.", ["hand", "side", "way", "part"], 0, "On the other hand."),
      gap("In ___, I think the trip was great.", ["conclusion", "end", "opinion", "hand"], 0, "In conclusion = לסיכום."),
      pick("Which words end a text?", "אילו מילים מסיימות טקסט?", ["In conclusion", "First of all", "For example", "On the other hand"], 0, "In conclusion מסיים."),
    ],
  ),
  lesson(
    "Review: writing and linking (חזרה)",
    "טקסט טוב מחבר רעיונות: first, next, finally (סדר); also, in addition (להוסיף); however, on the other hand (ניגוד); because, so (סיבה ותוצאה); in conclusion (סיכום).",
    [
      pick("Which word adds an idea?", "איזו מילה מוסיפה רעיון?", ["In addition", "However", "Finally", "Although"], 0, "In addition = בנוסף."),
      pick("Which word shows a different idea?", "איזו מילה מראה רעיון שונה?", ["However", "Also", "First", "In addition"], 0, "However = ניגוד."),
      gap("The food was good. ___, the service was slow.", ["However", "Also", "Because", "So"], 0, "ניגוד: However."),
    ],
  ),
  // --- Week 40: emphasis and word order ---------------------------------------
  lesson(
    "Do for emphasis (do להדגשה)",
    "כדי להדגיש משתמשים ב-do/does/did לפני הפועל: I do want to come, but I can't. She does look tired today. He did say sorry. I heard him.",
    [
      gap("I ___ want to come, but I can't.", ["do", "does", "did to", "am"], 0, "do להדגשה."),
      gap("She ___ look tired today.", ["does", "do", "is", "did to"], 0, "she → does."),
      gap("He ___ say sorry. I heard him.", ["did", "does", "do", "was"], 0, "עבר: did."),
    ],
  ),
  lesson(
    "It was ... that (It was ... who)",
    "כדי להדגיש חלק מהמשפט: It was my brother who broke the window. It was yesterday that we met. It is the music that I love.",
    [
      gap("It was my brother ___ broke the window.", ["who", "which", "where", "whose"], 0, "מדגישים אדם: who."),
      gap("It was yesterday ___ we met.", ["that", "who", "where", "whose"], 0, "מדגישים זמן: that."),
      gap("It is the music ___ I love.", ["that", "who", "where", "whose"], 0, "מדגישים דבר: that."),
    ],
  ),
  lesson(
    "Word order in statements (סדר מילים במשפט)",
    "הסדר הרגיל: נושא, פועל, מושא, מקום, זמן: I went to the park yesterday. מקום בא לפני זמן.",
    [
      pick("Which sentence is correct? (place and time)", "איזה משפט נכון?", ["I went to the park yesterday.", "I went yesterday to the park.", "Yesterday I to the park went.", "I yesterday went to the park."], 0, "מקום לפני זמן."),
      pick("Which sentence is correct? (object)", "איזה משפט נכון?", ["She eats an apple every day.", "She eats every day an apple.", "She every day eats an apple.", "She an apple eats every day."], 0, "מושא לפני זמן."),
      pick("Which sentence is correct? (place)", "איזה משפט נכון?", ["We live in a small town.", "We in a small town live.", "We live a small town in.", "In a small town we live in."], 0, "נושא + פועל + מקום."),
    ],
  ),
  lesson(
    "Word order in questions (סדר מילים בשאלה)",
    "בשאלה: מילת שאלה, עזר, נושא, פועל: What did you do? Where does she live? כשמילת השאלה היא הנושא אין עזר: Who called you?",
    [
      pick("Which question is correct? (do)", "איזו שאלה נכונה?", ["What did you do?", "What you did?", "What did you did?", "What do you did?"], 0, "What did you do?"),
      pick("Which question is correct? (live)", "איזו שאלה נכונה?", ["Where does she live?", "Where she lives?", "Where does she lives?", "Where lives she?"], 0, "Where does she live?"),
      pick("Which question is correct? (who)", "איזו שאלה נכונה?", ["Who called you?", "Who did call you?", "Who does called you?", "Who you called?"], 0, "who הוא הנושא, בלי עזר."),
    ],
  ),
  lesson(
    "Review: emphasis and word order (חזרה)",
    "do להדגשה: I do like it. It was ... who/that להדגשה. סדר: נושא, פועל, מושא, מקום, זמן. בשאלה: מילת שאלה, עזר, נושא, פועל.",
    [
      gap("I ___ like this song! It's my favorite.", ["do", "does", "am", "did to"], 0, "do להדגשה."),
      pick("Which sentence is correct?", "איזה משפט נכון?", ["They play soccer in the park on Sundays.", "They play on Sundays soccer in the park.", "They on Sundays play soccer in the park.", "They play in the park soccer on Sundays."], 0, "מקום לפני זמן."),
      gap("It was my sister ___ called me.", ["who", "which", "where", "whose"], 0, "who מדגיש אדם."),
    ],
  ),

  // --- Week 41: question tags and short answers -------------------------------
  lesson(
    "Positive sentence, negative tag (משפט חיובי, זנב שלילי)",
    "אחרי משפט חיובי מוסיפים זנב שלילי: It's cold, isn't it? You like pizza, don't you? הזנב משתמש באותו פועל עזר.",
    [
      gap("You like pizza, ___?", ["don't you", "do you", "aren't you", "isn't it"], 0, "like → don't you."),
      gap("It's cold today, ___?", ["isn't it", "is it", "doesn't it", "don't it"], 0, "is → isn't it."),
      gap("They are late, ___?", ["aren't they", "are they", "don't they", "isn't it"], 0, "are → aren't they."),
    ],
  ),
  lesson(
    "Negative sentence, positive tag (משפט שלילי, זנב חיובי)",
    "אחרי משפט שלילי מוסיפים זנב חיובי: She isn't here, is she? You don't eat meat, do you? הקול עולה בסוף כששואלים באמת, ויורד כשרק מבקשים אישור.",
    [
      gap("She isn't here, ___?", ["is she", "isn't she", "does she", "is it"], 0, "isn't → is she."),
      gap("You don't like fish, ___?", ["do you", "don't you", "are you", "did you"], 0, "don't → do you."),
      gap("They can't swim, ___?", ["can they", "can't they", "do they", "are they"], 0, "can't → can they."),
    ],
  ),
  lesson(
    "Tags with modals and past (זנב עם מודלים ועבר)",
    "הזנב חוזר על הפועל העזר: You can swim, can't you? He went home, didn't he? She has finished, hasn't she? I am right, aren't I?",
    [
      gap("You can swim, ___?", ["can't you", "don't you", "aren't you", "couldn't you"], 0, "can → can't you."),
      gap("He went home, ___?", ["didn't he", "wasn't he", "hasn't he", "doesn't he"], 0, "went → didn't he."),
      gap("She has finished, ___?", ["hasn't she", "doesn't she", "didn't she", "isn't she"], 0, "has → hasn't she."),
    ],
  ),
  lesson(
    "Short answers (תשובות קצרות)",
    "עונים עם פועל העזר: Have you finished? Yes, I have. Is she at home? No, she isn't. Can he swim? Yes, he can. Do you like tea? Yes, I do.",
    [
      gap("Have you finished? Yes, I ___.", ["have", "do", "am", "did"], 0, "have → Yes, I have."),
      gap("Is she at home? No, she ___.", ["isn't", "doesn't", "hasn't", "didn't"], 0, "is → No, she isn't."),
      gap("Can he swim? Yes, he ___.", ["can", "does", "is", "do"], 0, "can → Yes, he can."),
    ],
  ),
  lesson(
    "So do I, neither do I (גם אני)",
    "כדי להגיד גם אני: So + עזר + I אחרי משפט חיובי: I like tea. So do I. Neither + עזר + I אחרי משפט שלילי: I don't like cold weather. Neither do I.",
    [
      gap("I like tea. — So ___ I.", ["do", "am", "did", "have"], 0, "like → So do I."),
      gap("I don't like cold weather. — Neither ___ I.", ["do", "am", "did", "have"], 0, "don't → Neither do I."),
      gap("I am tired. — So ___ I.", ["am", "do", "did", "have"], 0, "am → So am I."),
    ],
  ),

  // --- Week 42: review: tenses and modals -------------------------------------
  lesson(
    "Review: past tenses (חזרה: זמני עבר)",
    "עבר פשוט: פעולה שנגמרה. עבר ממושך: פעולה שהייתה באמצע. עבר מושלם: פעולה שקרתה לפני פעולה אחרת בעבר.",
    [
      gap("I was cooking when the phone ___.", ["rang", "was ringing", "has rung", "rings"], 0, "פעולה קצרה שהפריעה: rang."),
      gap("She had already left when I ___.", ["arrived", "was arriving", "have arrived", "arrive"], 0, "עבר פשוט אחרי עבר מושלם: arrived."),
      gap("While we ___ TV, the lights went out.", ["were watching", "are watching", "have watched", "watch"], 0, "פעולה באמצע: were watching."),
    ],
  ),
  lesson(
    "Review: present perfect (חזרה: הווה מושלם)",
    "הווה מושלם: have/has + צורה שלישית, לחוויה, לתוצאה ולזמן שנמשך: I have lived here for ten years. I have just finished.",
    [
      gap("I ___ here for ten years, and I don't want to move.", ["have lived", "living", "am living", "live"], 0, "תקופה עד עכשיו: have lived."),
      gap("She has ___ finished her homework.", ["just", "yesterday", "ago", "last"], 0, "just עם הווה מושלם."),
      gap("Have you ___ been to the sea?", ["ever", "ago", "yesterday", "last"], 0, "ever עם הווה מושלם."),
    ],
  ),
  lesson(
    "Review: the future (חזרה: עתיד)",
    "will: החלטה ברגע או דעה. going to: תוכנית או משהו שרואים. הווה ממושך: תוכנית שכבר נקבעה. Look at the clouds! It is going to rain.",
    [
      gap("Look at the clouds! It ___ rain.", ["is going to", "is going", "would", "did"], 0, "רואים סימנים: is going to."),
      gap("I ___ my friend at six. We planned it.", ["am meeting", "meet", "meets", "meeting"], 0, "תוכנית שכבר נקבעה: am meeting."),
      gap("I think it ___ be a good day tomorrow.", ["will", "is going", "did", "has"], 0, "דעה: will."),
    ],
  ),
  lesson(
    "Review: conditionals (חזרה: תנאים)",
    "אפס: If you heat ice, it melts. ראשון: If it rains, we will stay. שני: If I were rich, I would travel. שלישי: If I had known, I would have come.",
    [
      gap("If I ___ rich, I would travel around the world.", ["were", "am", "will be", "would be"], 0, "תנאי שני: were."),
      gap("If you heat ice, it ___.", ["melts", "melted", "will melting", "would melt"], 0, "תנאי אפס: melts."),
      gap("If I had known, I ___ come.", ["would have", "would", "will have", "had"], 0, "תנאי שלישי: would have come."),
    ],
  ),
  lesson(
    "Review: modals (חזרה: מודלים)",
    "must: חובה. needn't: לא צריך. might: אולי. should: עצה. must have + צורה שלישית: בטוח שקרה. should have: היה צריך.",
    [
      gap("You ___ wear a seat belt. It's the law.", ["must", "might", "needn't", "may"], 0, "חוק: must."),
      gap("It's not far. You ___ take a taxi.", ["needn't", "mustn't", "can't", "don't to"], 0, "לא צריך: needn't."),
      gap("He isn't answering. He ___ be sleeping.", ["might", "is", "has", "does"], 0, "אולי: might be sleeping."),
    ],
  ),

  // --- Week 43: review: everything together -----------------------------------
  lesson(
    "Final review: verb forms (חזרה: צורות פועל)",
    "ing אחרי enjoy, finish, avoid ומילת יחס. to אחרי want, decide, hope. stop to = לעצור כדי. stop + ing = להפסיק.",
    [
      gap("I enjoy ___ to music.", ["listening", "to listen", "listen", "listened"], 0, "enjoy + ing."),
      gap("She decided ___ a new job.", ["to find", "finding", "find", "found"], 0, "decide + to."),
      gap("We stopped ___ some bread at the shop.", ["to buy", "buying", "buy", "bought"], 0, "עצרנו כדי לקנות: stop to buy."),
    ],
  ),
  lesson(
    "Final review: relative clauses (חזרה: משפטי זיקה)",
    "who לאדם, which או that לחפץ, whose לבעלות, where למקום. עם פסיקים: מידע נוסף.",
    [
      gap("The girl ___ sits next to me is my cousin.", ["who", "which", "where", "whose"], 0, "אדם: who."),
      gap("That is the man ___ car was stolen.", ["whose", "who", "which", "where"], 0, "בעלות: whose."),
      gap("This is the town ___ I grew up.", ["where", "when", "who", "whose"], 0, "מקום: where."),
    ],
  ),
  lesson(
    "Final review: linking (חזרה: קישור)",
    "although, despite: ניגוד. because, since, because of: סיבה. so, therefore: תוצאה. to, in order to: מטרה.",
    [
      gap("___ he was tired, he went to the party.", ["Although", "Because", "So", "Despite"], 0, "ניגוד עם משפט: Although."),
      gap("I studied hard, ___ I got a good grade.", ["so", "because", "although", "despite"], 0, "תוצאה: so."),
      gap("We went home early ___ the rain.", ["because of", "because", "although", "so"], 0, "because of + שם עצם."),
    ],
  ),
  lesson(
    "Final review: quantity and comparing (חזרה: כמות והשוואה)",
    "enough, too, so, such. as ... as, bigger than, the biggest, the best I have ever seen.",
    [
      gap("There aren't ___ chairs. Let's bring more.", ["enough", "too", "so", "much"], 0, "לא מספיק: enough chairs."),
      gap("This is the ___ movie I have ever seen.", ["best", "better", "good", "most good"], 0, "superlative: the best."),
      gap("She is as tall ___ her brother.", ["as", "than", "like", "that"], 0, "as tall as."),
    ],
  ),
  lesson(
    "Final challenge (אתגר סיום)",
    "כל מה שלמדת בקורס הזה: זמנים, סביל, דיבור עקיף, תנאים, מודלים, משפטי זיקה, קישור והדגשה. כל הכבוד!",
    [
      gap("The window ___ broken yesterday.", ["was", "is", "has", "did"], 0, "סביל בעבר: was broken."),
      gap("You haven't seen it, ___?", ["have you", "haven't you", "do you", "did you"], 0, "שלילי → חיובי: have you."),
      gap("“I will come tomorrow.” = He said he ___ come the next day.", ["would", "does", "can", "did"], 0, "will → would בדיבור עקיף."),
    ],
  ),
];
