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
// The 43 weekly foci are listed below; their lessons are written week by week, and
// days after the written ones keep the generated rotation.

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
    "הווה מושלם (have/has + צורה שלישית) מדבר על חוויה או על משהו שחשוב עכשיו, בלי לומר מתי: I have seen that film. עבר פשוט מדבר על זמן מסוים בעבר: I saw that film last week.",
    [
      gap("I ___ that film last week.", ["saw", "have seen", "see", "has seen"], 0, "last week הוא זמן מסוים, לכן עבר פשוט: saw."),
      gap("She ___ to the sea three times.", ["has been", "was", "is", "went"], 0, "אין זמן מסוים, ויש מספר פעמים, לכן הווה מושלם: has been."),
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
    "עם הווה מושלם משתמשים במילים שמדברות על תקופה שעוד נמשכת: so far (עד עכשיו), recently (לאחרונה), this week (השבוע), today (היום). I have seen three films this week.",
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
    "בסיפור על ההווה המורחב משתמשים בהווה מושלם, ובסיפור על זמן מסוים בעבר משתמשים בעבר פשוט: I have lived here for ten years. I moved here in 2015.",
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
      gap("They ___ been playing since morning.", ["have", "has", "had", "are"], 0, "עם they: have been playing."),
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
      gap("How ___ have you been reading?", ["long", "many", "much", "far"], 0, "שואלים על זמן: How long?"),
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
    "עבר מושלם בנוי מ-had + צורה שלישית. הוא מדבר על פעולה שקרתה לפני פעולה אחרת בעבר: When I arrived, the film had started. הוא זהה לכל הגופים: I had, she had, they had.",
    [
      gap("When I arrived, the film ___ started.", ["had", "has", "have", "was"], 0, "פעולה מוקדמת בעבר: had started."),
      gap("She ___ already left when I called.", ["had", "has", "have", "is"], 0, "had already left."),
      gap("They had ___ dinner before we came.", ["finished", "finish", "finishing", "finishes"], 0, "אחרי had בא past participle: finished."),
    ],
  ),
  lesson(
    "The earlier event (הפעולה המוקדמת)",
    "אם שני דברים קרו בעבר, הראשון בעבר מושלם והשני בעבר פשוט: The train had left (קודם) when we got to the station (אחר כך).",
    [
      gap("The train ___ when we got to the station.", ["had left", "left", "leaves", "has left"], 0, "הרכבת עזבה קודם, לכן had left."),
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
      gap("___ the time he came, we had eaten.", ["By", "On", "At", "In"], 0, "By the time = עד שהוא הגיע."),
    ],
  ),
  lesson(
    "Negatives and questions (שלילה ושאלות)",
    "בשלילה hadn't (had not): I hadn't seen him before. בשאלה had בא לפני הנושא: Had you finished? Had she met him before? תשובה קצרה: Yes, I had. No, I hadn't.",
    [
      gap("I ___ seen that film before.", ["hadn't", "haven't", "didn't", "wasn't"], 0, "שלילה בעבר מושלם: hadn't."),
      gap("___ you finished when I called?", ["Had", "Have", "Did", "Were"], 0, "שאלה בעבר מושלם: Had you finished?"),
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
      pick("Which sentence means the film started first?", "איזה משפט אומר שהסרט התחיל קודם?", ["When I arrived, the film had started.", "When I arrived, the film started.", "When I arrive, the film starts.", "When I arrived, the film starts."], 0, "had started אומר שהסרט כבר התחיל."),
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
      gap("The birds ___ singing in the trees.", ["were", "was", "had", "are"], 0, "birds הוא רבים: were singing."),
      gap("Suddenly, the door ___.", ["opened", "was opening", "had opened", "opens"], 0, "אירוע פתאומי: opened."),
    ],
  ),
  lesson(
    "Interrupted: when and while",
    "פעולה קצרה (עבר פשוט) קוטעת פעולה ארוכה (עבר ממושך): I was walking home when I saw an accident. While I was walking, I saw an accident.",
    [
      gap("I was walking home when I ___ an accident.", ["saw", "was seeing", "had seen", "see"], 0, "הפעולה הקצרה: saw."),
      gap("While she ___ TV, the phone rang.", ["was watching", "watched", "had watched", "watches"], 0, "הפעולה הארוכה: was watching."),
      gap("They were playing football ___ it started to rain.", ["when", "while", "because", "so"], 0, "פעולה קצרה אחרי when: when it started."),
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
    "עתיד ממושך משמש לשאול בנימוס על תוכניות: Will you be using the car tonight? (אני צריך אותה). It sounds more polite than Are you going to use the car?",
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
      gap("I will be working ___ six o'clock.", ["until", "by", "since", "for"], 0, "הפעולה נמשכת עד שש: until."),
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
];
