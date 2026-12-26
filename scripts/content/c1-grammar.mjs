// The C1 grammar syllabus: one lesson per learning day, five a week.
//
// It follows the A1, A2, B1 and B2 syllabi (a1-grammar.mjs … b2-grammar.mjs) in shape
// and rules. The app shows `lessons[courseDay]` (see src/utils/course.ts), so lesson N
// here is what a C1 learner meets on their Nth finished day. Every learner-visible
// English word is an A1, A2, B1, B2 or C1 card word or a starter word
// (`node scripts/check-curated.mjs C1 --lessons` checks it), so each lesson can be
// shown in order.
//
// Each lesson: a Hebrew explanation with English examples, then 3 questions.
// The 41 weekly foci are listed below, and every week has its five lessons. The
// C1 course has 207 days; the last two days keep the generated rotation.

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

/** The 41 weekly foci, in teaching order (41 weeks of five lessons: 205 days). */
export const C1_GRAMMAR_WEEKS = [
  { week: 1, title: "Review: tenses and aspect", titleHe: "חזרה: זמנים והיבטים" },
  { week: 2, title: "Review: conditionals and wishes", titleHe: "חזרה: תנאים ומשאלות" },
  { week: 3, title: "Inversion after negative adverbials", titleHe: "היפוך אחרי מילים שליליות" },
  { week: 4, title: "Inversion in conditions and comparisons", titleHe: "היפוך בתנאים ובהשוואות" },
  { week: 5, title: "Cleft sentences", titleHe: "משפטי הדגשה (cleft)" },
  { week: 6, title: "Fronting and emphasis", titleHe: "הקדמה והדגשה" },
  { week: 7, title: "The passive: advanced uses", titleHe: "סביל: שימושים מתקדמים" },
  { week: 8, title: "The subjunctive and formal should", titleHe: "subjunctive ו-should רשמי" },
  { week: 9, title: "Participle clauses", titleHe: "משפטי participle" },
  { week: 10, title: "Reduced and absolute clauses", titleHe: "משפטים מקוצרים" },
  { week: 11, title: "Modals of speculation and the perfect modals", titleHe: "מודלים של הסקה ו-perfect" },
  { week: 12, title: "Modals for hedging and softening", titleHe: "מודלים לריכוך ולזהירות" },
  { week: 13, title: "The future: advanced forms", titleHe: "עתיד: צורות מתקדמות" },
  { week: 14, title: "Narrative tenses and style", titleHe: "זמני סיפור וסגנון" },
  { week: 15, title: "Reporting verbs and structures", titleHe: "פעלי דיווח ומבנים" },
  { week: 16, title: "Reporting with the passive", titleHe: "דיווח בסביל" },
  { week: 17, title: "Gerund or infinitive: a change of meaning", titleHe: "gerund או infinitive: שינוי משמעות" },
  { week: 18, title: "Verbs and prepositions", titleHe: "פעלים ומילות יחס" },
  { week: 19, title: "Phrasal verbs 1", titleHe: "פעלים עם מילית 1" },
  { week: 20, title: "Phrasal verbs 2", titleHe: "פעלים עם מילית 2" },
  { week: 21, title: "Advanced relative clauses", titleHe: "משפטי זיקה מתקדמים" },
  { week: 22, title: "Sentence relatives and non-defining clauses", titleHe: "משפטי זיקה לכל המשפט" },
  { week: 23, title: "Nominalization", titleHe: "הפיכה לשם עצם" },
  { week: 24, title: "Complex noun phrases", titleHe: "צירופי שם מורכבים" },
  { week: 25, title: "Articles and determiners: the finer points", titleHe: "תווית ידיעה: הניואנסים" },
  { week: 26, title: "Quantifiers and agreement", titleHe: "מילות כמות והתאמה" },
  { week: 27, title: "Comparisons and correlatives", titleHe: "השוואות ומבנים מקבילים" },
  { week: 28, title: "Adverbs: position and meaning", titleHe: "תארי פועל: מיקום ומשמעות" },
  { week: 29, title: "Contrast and concession", titleHe: "ניגוד וויתור" },
  { week: 30, title: "Cause, result and purpose", titleHe: "סיבה, תוצאה ומטרה" },
  { week: 31, title: "Addition, sequence and summary", titleHe: "הוספה, רצף וסיכום" },
  { week: 32, title: "Hedging and stance", titleHe: "זהירות בניסוח ועמדה" },
  { week: 33, title: "Register: formal and informal", titleHe: "משלב: רשמי ולא רשמי" },
  { week: 34, title: "Collocations 1: verbs and nouns", titleHe: "צירופים 1: פעלים ושמות" },
  { week: 35, title: "Collocations 2: adjectives and adverbs", titleHe: "צירופים 2: תארים ותארי פועל" },
  { week: 36, title: "Idioms and fixed expressions", titleHe: "ניבים וביטויים קבועים" },
  { week: 37, title: "Word formation: prefixes and suffixes", titleHe: "בניית מילים: תחיליות וסופיות" },
  { week: 38, title: "Word formation: conversion and compounds", titleHe: "בניית מילים: המרה ומורכבות" },
  { week: 39, title: "Ellipsis and substitution", titleHe: "השמטה והחלפה" },
  { week: 40, title: "Questions, tags and rhetorical devices", titleHe: "שאלות, תגיות וכלים רטוריים" },
  { week: 41, title: "Final review", titleHe: "חזרה סופית" },
];

export const C1_GRAMMAR = [
  // --- Week 1: review of tenses and aspect -----------------------------------
  lesson(
    "Present simple and continuous: beyond the basics (הווה: מעבר ליסודות)",
    "הווה פשוט מתאר הרגלים ועובדות, והווה ממושך מתאר פעולה זמנית או מתפתחת: Prices are rising. עם always הווה ממושך מבטא ביקורת: He is always complaining. פעלי מצב כמו know ו-believe לא באים בדרך כלל בצורה הממושכת.",
    [
      gap("Prices ___ faster than wages at the moment.", ["are rising", "rise", "have rise", "rose"], 0, "שינוי שמתרחש עכשיו: הווה ממושך."),
      gap("He ___ complaining about the noise!", ["is always", "is always be", "does always", "has always"], 0, "always עם הווה ממושך מבטא ביקורת."),
      gap("I ___ that this is a mistake.", ["believe", "am believing", "have believed", "was believe"], 0, "believe הוא פועל מצב ולכן בהווה פשוט."),
    ],
  ),
  lesson(
    "Past simple, past continuous and used to (עבר: שלוש צורות)",
    "עבר פשוט מתאר אירוע שהסתיים, עבר ממושך מתאר רקע (I was walking home when it started to rain), ו-used to / would מתארים הרגלים בעבר. would לא בא עם פעלי מצב: I used to live there, לא I would live there.",
    [
      gap("I ___ home when it started to rain.", ["was walking", "walk", "have walked", "am walking"], 0, "פעולת רקע שנקטעה: עבר ממושך."),
      gap("We ___ live in a small village when I was a child.", ["used to", "would to", "use to", "were use to"], 0, "פועל מצב בעבר: used to."),
      gap("Every summer, we ___ swim in the lake.", ["would", "were", "have", "use to"], 0, "הרגל חוזר בעבר: would."),
    ],
  ),
  lesson(
    "Present perfect: result, experience and duration (הווה מושלם)",
    "הווה מושלם מחבר עבר להווה. תוצאה: She has lost her keys. חוויה: I have never seen snow. משך: We have lived here since 2015. עם זמן מסוים בעבר (yesterday, in 2019) משתמשים בעבר פשוט.",
    [
      gap("We ___ here since 2015.", ["have lived", "lived", "live", "are living"], 0, "since עם משך עד עכשיו: הווה מושלם."),
      gap("I ___ never ___ snow in my life.", ["have / seen", "was / seen", "did / see", "am / seeing"], 0, "חוויה עד עכשיו: have never seen."),
      gap("She ___ the report yesterday.", ["finished", "has finished", "have finished", "had finished"], 0, "yesterday הוא זמן מסוים: עבר פשוט."),
    ],
  ),
  lesson(
    "Perfect continuous and past perfect (מושלם ממושך ועבר מושלם)",
    "הווה מושלם ממושך מדגיש משך או הסבר למצב עכשווי: You look tired. Have you been working? עבר מושלם מתאר פעולה שקדמה לעבר אחר: By the time we arrived, the film had started. עבר מושלם ממושך מדגיש משך לפני אירוע בעבר.",
    [
      gap("By the time we arrived, the film ___.", ["had started", "has started", "was start", "starts"], 0, "הסרט התחיל לפני ההגעה: עבר מושלם."),
      gap("You look exhausted. ___ you been working all night?", ["Have", "Did", "Are", "Do"], 0, "Have you been working: הסבר למצב עכשווי."),
      gap("She was tired because she ___ for hours.", ["had been working", "has been working", "works", "was work"], 0, "משך לפני מצב בעבר: עבר מושלם ממושך."),
    ],
  ),
  lesson(
    "Review: choose the tense (חזרה: בחירת זמן)",
    "בכל משפט חפשו רמז: מילת זמן (since, by the time, yesterday), אם הפעולה הסתיימה או נמשכת, ומה קדם למה. טעות נפוצה היא עבר פשוט עם since או הווה מושלם עם yesterday.",
    [
      gap("They ___ married for twenty years by next June.", ["will have been", "are", "have been", "were"], 0, "עד מועד עתידי: עתיד מושלם."),
      gap("I ___ him since last year.", ["haven't seen", "didn't see", "don't see", "wasn't seeing"], 0, "since מבקש הווה מושלם."),
      pick("Which sentence is correct?", "איזה משפט נכון?", ["I have known her for ten years.", "I know her for ten years.", "I am knowing her for ten years.", "I knew her for ten years now."], 0, "know עם for: הווה מושלם."),
    ],
  ),

  // --- Week 2: review of conditionals and wishes -----------------------------
  lesson(
    "Zero, first and second conditional (תנאי אפס, ראשון ושני)",
    "תנאי אפס: עובדה (If you heat ice, it melts). תנאי ראשון: אפשרות אמיתית (If it rains, we will stay in). תנאי שני: מצב דמיוני בהווה (If I had more time, I would learn a new language). בחלק של if לא משתמשים ב-will.",
    [
      gap("If you heat ice, it ___.", ["melts", "melting", "would melt", "melted"], 0, "עובדה כללית: הווה פשוט."),
      gap("If I ___ more time, I would learn another language.", ["had", "have", "will have", "would have"], 0, "תנאי שני: עבר פשוט בחלק של if."),
      gap("If it rains tomorrow, we ___ at home.", ["will stay", "would stay", "stayed", "stay to"], 0, "אפשרות אמיתית: will."),
    ],
  ),
  lesson(
    "Third and mixed conditionals (תנאי שלישי ומעורב)",
    "תנאי שלישי: עבר דמיוני (If I had left earlier, I would have caught the train). תנאי מעורב: סיבה בעבר ותוצאה בהווה (If I had studied medicine, I would be a doctor now) או להפך (If I weren't so shy, I would have asked).",
    [
      gap("If I had left earlier, I ___ the train.", ["would have caught", "would catch", "will catch", "had caught"], 0, "תנאי שלישי: would have + צורה שלישית."),
      gap("If she had taken the job, she ___ rich now.", ["would be", "would have been", "will be", "is"], 0, "סיבה בעבר ותוצאה בהווה: תנאי מעורב."),
      gap("If I ___ so shy, I would have spoken to him.", ["weren't", "haven't been", "am not", "won't be"], 0, "תכונה כללית: weren't."),
    ],
  ),
  lesson(
    "Wish and if only (משאלות)",
    "wish + עבר פשוט: משאלה על ההווה (I wish I lived near the sea). wish + עבר מושלם: חרטה על העבר (I wish I had listened). wish + would: תסכול מהתנהגות של אחרים (I wish you would stop talking).",
    [
      gap("I wish I ___ near the sea now.", ["lived", "live", "had lived", "would live"], 0, "משאלה על ההווה: עבר פשוט."),
      gap("I wish I ___ her advice last year.", ["had followed", "followed", "would follow", "follow"], 0, "חרטה על העבר: עבר מושלם."),
      gap("I wish you ___ stop interrupting me.", ["would", "did", "had", "will"], 0, "תסכול מהתנהגות: wish + would."),
    ],
  ),
  lesson(
    "It's time, would rather and suppose (זמן, העדפה והנחה)",
    "It's time + עבר פשוט: הגיע הזמן (It's time we left). would rather + עבר פשוט: העדפה לגבי אחר (I'd rather you stayed). Suppose / what if + עבר: מצב דמיוני (Suppose you lost your job).",
    [
      gap("It's time we ___ home.", ["went", "going", "will go", "had gone"], 0, "it's time + עבר פשוט."),
      gap("I'd rather you ___ here.", ["stayed", "to stay", "will stay", "staying"], 0, "העדפה לגבי אדם אחר: עבר פשוט."),
      gap("What if you ___ your job tomorrow?", ["lost", "losing", "will lose", "had lost"], 0, "מצב דמיוני: עבר פשוט."),
    ],
  ),
  lesson(
    "Conditions with unless, provided and as long as (תנאים מיוחדים)",
    "unless = if not: We won't go unless it stops raining. provided that / as long as / so long as מציבים תנאי: You can borrow it as long as you return it. אחרי כולם משתמשים בהווה לעתיד.",
    [
      gap("The rain is terrible. We won't go ___ it stops raining.", ["unless", "if", "although", "while"], 0, "unless = if not."),
      gap("You can borrow it ___ you return it tomorrow.", ["as long as", "although", "unless", "whereas"], 0, "תנאי: as long as."),
      gap("I'll help you ___ that you ask politely.", ["provided", "unless", "instead", "despite"], 0, "provided that + תנאי."),
    ],
  ),

  // --- Week 3: inversion after negative adverbials ---------------------------
  lesson(
    "Never, rarely and seldom with inversion (היפוך אחרי never)",
    "בכתיבה רשמית פותחים במילה שלילית או מגבילה ואז הופכים סדר: Never have I seen such a view. Rarely does he complain. אחרי המילה בא פועל עזר ואז הנושא.",
    [
      gap("Never ___ I seen such a beautiful view.", ["have", "I have", "did", "had to"], 0, "Never have I seen: היפוך."),
      gap("Rarely ___ he complain about anything.", ["does", "he does", "is", "do"], 0, "Rarely does he complain."),
      pick("Which sentence is correct?", "איזה משפט נכון?", ["Seldom do they argue.", "Seldom they argue.", "Seldom argue they do.", "Seldom they do argue."], 0, "אחרי seldom בא פועל עזר ואז נושא."),
    ],
  ),
  lesson(
    "Not only … but also (לא רק … אלא גם)",
    "Not only בתחילת משפט גורם להיפוך: Not only did she win, but she also broke the record. בחלק השני של המשפט אין היפוך אחרי but also.",
    [
      gap("Not only ___ she win, but she also broke the record.", ["did", "she did", "has", "was"], 0, "Not only did she win."),
      gap("Not only is the house old, ___ it is also damp.", ["but", "and", "so", "or"], 0, "but also."),
      gap("Not only ___ he lose his job, but he lost his home too.", ["did", "had", "was", "does"], 0, "עבר פשוט: did + צורת בסיס."),
    ],
  ),
  lesson(
    "No sooner and hardly (מיד כש-)",
    "No sooner … than ו-Hardly … when מתארים שני אירועים קרובים בזמן, והראשון בעבר מושלם עם היפוך: No sooner had we arrived than it started to rain. Hardly had we sat down when the phone rang.",
    [
      gap("No sooner had we arrived ___ it started to rain.", ["than", "when", "that", "as"], 0, "No sooner … than."),
      gap("Hardly had we sat down ___ the phone rang.", ["when", "than", "that", "then"], 0, "Hardly … when."),
      gap("No sooner ___ she left than the guests arrived.", ["had", "has", "did", "was"], 0, "No sooner had she left."),
    ],
  ),
  lesson(
    "Under no circumstances and on no account (בשום מקרה)",
    "ביטויים שליליים של איסור גורמים להיפוך: Under no circumstances should you open this door. On no account must the system be turned off. At no time did I feel afraid.",
    [
      gap("Under no circumstances ___ you open this door.", ["should", "you should", "would to", "can to"], 0, "Under no circumstances should you."),
      gap("On no account ___ the system be turned off.", ["must", "it must", "is", "do"], 0, "On no account must."),
      gap("At no time ___ I feel afraid.", ["did", "I did", "was", "had"], 0, "At no time did I feel."),
    ],
  ),
  lesson(
    "Only, little and so with inversion (only, little ו-so)",
    "Only after / only when / only then גורמים להיפוך: Only then did I understand. Little did I know that it was a mistake. So + תואר בתחילת משפט: So tired was he that he fell asleep.",
    [
      gap("Only then ___ I understand the problem.", ["did", "I did", "had to", "was"], 0, "Only then did I understand."),
      gap("Little ___ I know that it was a mistake.", ["did", "I did", "had", "was"], 0, "Little did I know."),
      gap("So tired ___ he that he fell asleep at once.", ["was", "he was", "did", "had"], 0, "So tired was he."),
    ],
  ),

  // --- Week 4: inversion in conditions and comparisons -----------------------
  lesson(
    "Had, were and should in place of if (היפוך במקום if)",
    "בכתיבה רשמית מוותרים על if והופכים את הסדר: Had I known, I would have helped (= If I had known). Were she here, she would agree. Should you need help, call me.",
    [
      gap("___ I known, I would have helped.", ["Had", "If", "Have", "Did"], 0, "Had I known = If I had known."),
      gap("___ she here, she would agree with us.", ["Were", "Is", "Had", "Did"], 0, "Were she here = If she were here."),
      gap("___ you need help, please call me.", ["Should", "Would", "Did", "Will"], 0, "Should you need = If you need."),
    ],
  ),
  lesson(
    "Inversion with so and neither (גם אני, וגם אני לא)",
    "so + פועל עזר + נושא מבטא הסכמה חיובית: I love music. So do I. neither + פועל עזר + נושא מבטא הסכמה שלילית: I can't swim. Neither can I. פועל העזר מתאים לזמן במשפט הראשון.",
    [
      gap("“I love music.” “So ___ I.”", ["do", "am", "have", "will"], 0, "love הוא הווה פשוט: so do I."),
      gap("“I can't swim.” “Neither ___ I.”", ["can", "do", "am", "have"], 0, "can't: neither can I."),
      gap("“She has finished.” “So ___ he.”", ["has", "does", "is", "will"], 0, "has finished: so has he."),
    ],
  ),
  lesson(
    "Inversion after as and than (היפוך בהשוואות)",
    "בכתיבה רשמית אפשר להפוך אחרי as ו-than: She was late, as were most of the guests. He earns more than does his brother. ההיפוך נשמע רשמי ונדיר בדיבור.",
    [
      gap("She was late, as ___ most of the guests.", ["were", "was", "have", "did"], 0, "as were most of the guests."),
      gap("He earns more than ___ his brother.", ["does", "is", "has", "will"], 0, "than does his brother."),
      pick("Which sentence sounds formal and is correct?", "איזה משפט רשמי ונכון?", ["The roads were closed, as were the bridges.", "The roads were closed, as the bridges were closed it.", "The roads closed, as the bridges are.", "The roads were closed as were bridges they."], 0, "as were the bridges."),
    ],
  ),
  lesson(
    "Inversion with place and direction words (היפוך עם מקום)",
    "בספרות ובתיאור הופכים אחרי מילת מקום או כיוון: Here comes the bus. Down the hill ran the dog. On the table stood a vase. עם כינוי נושא אין היפוך: Here it comes.",
    [
      gap("Here ___ the bus!", ["comes", "come it", "does come", "it comes"], 0, "Here comes the bus."),
      gap("Down the hill ___ the dog.", ["ran", "the ran", "did run", "was run"], 0, "Down the hill ran the dog."),
      gap("Here ___ comes.", ["it", "does", "is", "did"], 0, "עם כינוי אין היפוך: Here it comes."),
    ],
  ),
  lesson(
    "Review: inversion (חזרה: היפוך)",
    "סיכום: אחרי never, rarely, not only, no sooner, under no circumstances, only then, little ובתנאי רשמי (Had I, Were she, Should you) הפועל העזר בא לפני הנושא. אם אין פועל עזר, מוסיפים do / does / did.",
    [
      gap("Rarely ___ we eat out.", ["do", "we do", "are", "have to"], 0, "Rarely do we eat out."),
      gap("___ I been there, I would have told you.", ["Had", "If", "Have", "Would"], 0, "Had I been = If I had been."),
      gap("Not only ___ he rude, but he was also late.", ["was", "he was", "did", "is to"], 0, "Not only was he rude."),
    ],
  ),

  // --- Week 5: cleft sentences ------------------------------------------------
  lesson(
    "It-clefts: it was … that (משפטי it)",
    "משפט הדגשה בונים עם It is / was + החלק המודגש + that / who: It was my sister who found the answer. It was in March that we met. כך מדגישים מי, מתי או איפה.",
    [
      gap("It was my sister ___ found the answer.", ["who", "which", "what", "whom"], 0, "It was … who: מדגיש את האדם."),
      gap("It was in March ___ we first met.", ["that", "what", "who", "when it"], 0, "It was in March that."),
      gap("It is the noise ___ annoys me, not the heat.", ["that", "what", "who", "whose"], 0, "It is … that."),
    ],
  ),
  lesson(
    "Wh-clefts: what I need is (משפטי what)",
    "משפט what מדגיש את מה שבא אחרי is: What I need is a long vacation. What surprised me was his calm. אפשר גם להפוך: A long vacation is what I need.",
    [
      gap("___ I need is a long vacation.", ["What", "That", "Which", "It"], 0, "What I need is."),
      gap("What surprised me ___ his calm.", ["was", "were", "did", "had"], 0, "What surprised me was."),
      gap("A long vacation is ___ I need.", ["what", "that", "which", "who"], 0, "אפשר להפוך: is what I need."),
    ],
  ),
  lesson(
    "All, the thing and the reason (all, the thing, the reason)",
    "דרכים נוספות להדגיש: All I want is some peace. The thing that annoys me is the delay. The reason why I left is simple. All + נושא + פועל + is.",
    [
      gap("___ I want is some peace and quiet.", ["All", "Every", "Whole", "Each"], 0, "All I want is."),
      gap("The thing that annoys me ___ the delay.", ["is", "are", "do", "does"], 0, "The thing that annoys me is."),
      gap("The reason ___ I left is simple.", ["why", "what", "who", "whose"], 0, "The reason why."),
    ],
  ),
  lesson(
    "Cleft sentences with place and time (הדגשת מקום וזמן)",
    "אפשר להדגיש מקום וזמן: It was in this room that the decision was made. It was not until midnight that the lights came back. אחרי It was not until … that אין היפוך.",
    [
      gap("It was in this room ___ the decision was made.", ["that", "what", "who", "where it"], 0, "It was in this room that."),
      gap("It was not until midnight ___ the lights came back.", ["that", "who", "what", "which"], 0, "It was not until … that."),
      gap("It was last year ___ we moved.", ["that", "who", "what", "which"], 0, "הדגשת זמן: that."),
    ],
  ),
  lesson(
    "Review: emphasis with clefts (חזרה: הדגשה)",
    "אפשר לבחור את החלק שרוצים להדגיש: It was my brother who broke it. What my brother did was break it. It was the vase that my brother broke. בחרו את המבנה לפי מה שחשוב לכם לומר.",
    [
      pick("Which sentence emphasizes the person?", "איזה משפט מדגיש את האדם?", ["It was my brother who broke it.", "What my brother did was break it.", "My brother broke it yesterday.", "The vase was broken."], 0, "It was … who מדגיש אדם."),
      gap("___ she said was true, but nobody believed her.", ["What", "That", "Who", "It"], 0, "What she said."),
      gap("It was the manager ___ gave the final approval.", ["who", "what", "which", "whom"], 0, "It was … who."),
    ],
  ),

  // --- Week 6: fronting and emphasis -----------------------------------------
  lesson(
    "Fronting an object or complement (הקדמת מושא)",
    "כדי להדגיש אפשר להקדים חלק מהמשפט לתחילתו: This I can't accept. Strange though it seems, he never complained. Such was his anger that he left. הסדר הרגיל מופר בכוונה.",
    [
      gap("This I ___ accept.", ["can't", "not can", "do can", "am not"], 0, "This I can't accept: הקדמת מושא."),
      gap("Such ___ his anger that he left the room.", ["was", "were", "has", "did"], 0, "Such was his anger that."),
      gap("Strange ___ it seems, he never complained.", ["though", "if", "because", "so"], 0, "Strange though it seems."),
    ],
  ),
  lesson(
    "Emphatic do and stress (do להדגשה)",
    "do / does / did לפני פועל בסיס מדגישים שהדבר נכון, לעיתים בניגוד לציפייה: I do like your idea. She did warn us. מדגישים את do בהגייה.",
    [
      gap("I ___ like your idea, but it costs too much.", ["do", "am", "have", "will"], 0, "do like: הדגשה."),
      gap("She ___ warn us about the risk yesterday.", ["did", "had", "was", "does"], 0, "did warn: היא באמת הזהירה."),
      gap("He ___ try to help, but nobody listened.", ["did", "done", "does", "do"], 0, "עבר: did + פועל בסיס."),
    ],
  ),
  lesson(
    "Emphasizing with reflexives and own (הדגשה עם myself ו-own)",
    "כינוי רפלקסיבי מדגיש מי עשה: I built it myself. The manager himself apologized. own מדגיש בעלות: She has her own office. on my own = לבד.",
    [
      gap("I built the shelf ___.", ["myself", "me", "my", "mine"], 0, "myself מדגיש שאני עשיתי."),
      gap("She has ___ own office.", ["her", "hers", "she", "herself"], 0, "her own."),
      gap("He lives on his ___.", ["own", "only", "alone", "single"], 0, "on his own = לבד."),
    ],
  ),
  lesson(
    "Adding emphasis with adverbs (הדגשה עם תארי פועל)",
    "תארי פועל כמו absolutely, entirely, simply, totally מחזקים תואר שאי אפשר לדרג: absolutely essential, totally wrong. very לא בא עם תארים כאלה: לא very essential.",
    [
      gap("The plan is ___ essential.", ["absolutely", "very", "more", "quite of"], 0, "absolutely עם תואר מוחלט."),
      gap("It was a ___ wrong idea.", ["totally", "very much", "more", "most of"], 0, "totally wrong."),
      gap("The room was ___ empty.", ["entirely", "very", "more", "much"], 0, "entirely empty."),
    ],
  ),
  lesson(
    "Review: how to emphasize (חזרה: הדגשה)",
    "סיכום: היפוך, משפטי it ו-what, do מדגיש, הקדמה, כינויים רפלקסיביים ותארי פועל חזקים. הכי טוב לבחור בשיטה אחת בכל משפט ולא להפריז.",
    [
      gap("It was the price ___ made me wait.", ["that", "what", "who", "whom"], 0, "It was … that."),
      gap("I ___ understand your point, but I disagree.", ["do", "am", "have", "will"], 0, "do understand: הדגשה."),
      gap("Never ___ she lied to me.", ["had", "have", "she had", "was"], 0, "Never had she lied."),
    ],
  ),

  // --- Week 7: the passive, advanced uses ------------------------------------
  lesson(
    "Passive with modals and perfect forms (סביל עם מודלים)",
    "סביל עם מודל: The work must be finished today. עם perfect: The bridge should have been repaired. עם continuous: The road is being repaired. הצורה: be + צורה שלישית.",
    [
      gap("The work must ___ finished today.", ["be", "been", "being", "is"], 0, "must be finished."),
      gap("The bridge should have ___ repaired years ago.", ["been", "be", "being", "was"], 0, "should have been repaired."),
      gap("The road ___ repaired at the moment.", ["is being", "has been being", "is be", "was be"], 0, "סביל ממושך: is being repaired."),
    ],
  ),
  lesson(
    "Choosing the passive (מתי לבחור סביל)",
    "בוחרים בסביל כשהעושה לא ידוע או לא חשוב (My bike was stolen), כשרוצים להדגיש את התוצאה, או בכתיבה רשמית ומדעית: The results were tested twice. עם by מזכירים את העושה רק כשהוא חשוב.",
    [
      gap("My bike ___ stolen last night.", ["was", "is", "has", "did"], 0, "העושה לא ידוע: סביל."),
      gap("The results ___ tested twice.", ["were", "was", "had", "did"], 0, "סגנון מדעי: סביל."),
      gap("The poem was written ___ a young soldier.", ["by", "from", "with", "of"], 0, "העושה חשוב: by."),
    ],
  ),
  lesson(
    "Passive with two objects (סביל עם שני מושאים)",
    "לפעלים כמו give, send, show, offer שני מושאים, ואפשר לעשות סביל לכל אחד: She was given a prize. A prize was given to her. הצורה הראשונה נפוצה יותר.",
    [
      gap("She ___ given a prize for her work.", ["was", "has", "did", "is to"], 0, "She was given a prize."),
      gap("A prize was given ___ her.", ["to", "for", "by to", "at"], 0, "was given to her."),
      gap("We ___ offered a better deal.", ["were", "was", "have being", "did"], 0, "We were offered."),
    ],
  ),
  lesson(
    "Get-passive and have something done (get ו-have)",
    "get + צורה שלישית מדבר על דבר שקרה, לעיתים לא נעים או בלתי צפוי: He got fired. have something done מתאר שירות: We had the roof repaired. אפשר גם להשתמש ב-get: I got my hair cut.",
    [
      gap("He ___ fired last week.", ["got", "had", "did", "made"], 0, "got fired: דבר שקרה לו."),
      gap("We ___ the roof repaired last year.", ["had", "did", "made", "were"], 0, "had the roof repaired: שירות."),
      gap("I need to get my car ___.", ["serviced", "service", "servicing", "to service"], 0, "get + מושא + צורה שלישית."),
    ],
  ),
  lesson(
    "Review: the passive (חזרה: סביל)",
    "בדקו: מי עושה ומי מקבל? סביל = be + צורה שלישית, עם זמן מתאים. השתמשו ב-by רק כשהעושה חשוב. get ו-have something done לשירותים ולמקרים.",
    [
      gap("The documents ___ signed yesterday.", ["were", "are", "have", "had to"], 0, "יום אתמול: סביל בעבר."),
      gap("This problem ___ solved soon.", ["will be", "will have", "was", "has"], 0, "עתיד סביל: will be solved."),
      gap("I had my phone ___.", ["repaired", "repair", "repairing", "to repair"], 0, "have + מושא + צורה שלישית."),
    ],
  ),

  // --- Week 8: the subjunctive and formal should -----------------------------
  lesson(
    "Verbs of demand and suggestion (פעלי דרישה והמלצה)",
    "אחרי פעלים של דרישה והמלצה (demand, insist, suggest, recommend, propose) ואחרי ביטויים כמו it is essential, משתמשים בצורת הבסיס גם בגוף שלישי: The manager insisted that he leave. It is vital that she be present.",
    [
      gap("The manager insisted that he ___ immediately.", ["leave", "to leave", "leaving", "will leaves"], 0, "אחרי insist: צורת בסיס."),
      gap("It is vital that she ___ present.", ["be", "been", "was", "being"], 0, "it is vital that she be."),
      gap("They recommended that he ___ a doctor.", ["see", "to see", "seeing", "seen"], 0, "recommended that he see."),
    ],
  ),
  lesson(
    "Should as an alternative (should כחלופה)",
    "באנגלית בריטית אפשר להשתמש ב-should במקום: The manager insisted that he should leave. Suggest ו-recommend עם should או צורת בסיס. אחרי suggest אפשר גם צורת ing: She suggested leaving early.",
    [
      gap("The teacher suggested that we ___ read more.", ["should", "shall to", "would to", "must to"], 0, "suggested that we should read."),
      gap("She suggested ___ early.", ["leaving", "to leave", "leave", "left"], 0, "suggest + צורת ing."),
      gap("It is important that everyone ___ the rules.", ["follow", "to follow", "followed", "following"], 0, "it is important that: צורת בסיס."),
    ],
  ),
  lesson(
    "Fixed formal expressions (ביטויים קבועים)",
    "יש ביטויים קבועים: Be that as it may, we must continue. If need be, we will call. So be it. Far be it from me to complain.",
    [
      gap("If need ___, we will call you.", ["be", "is", "was", "being"], 0, "if need be."),
      gap("___ that as it may, we must continue.", ["Be", "Is", "Being", "To be"], 0, "Be that as it may."),
      gap("___ it from me to criticize.", ["Far be", "Far is", "Far was", "Far being"], 0, "Far be it from me."),
    ],
  ),
  lesson(
    "As if and as though (כאילו)",
    "אחרי as if / as though משתמשים בעבר לדבר דמיוני בהווה, ובעבר מושלם לעבר דמיוני: He talks as if he knew everything. She looked as though she had seen a ghost. If I were / was: אפשר were ברשמי.",
    [
      gap("He talks as if he ___ everything.", ["knew", "knowing", "to know", "be knowing"], 0, "דמיוני בהווה: עבר."),
      gap("She looked as though she ___ a ghost.", ["had seen", "sees", "saw it", "has seen"], 0, "עבר דמיוני: עבר מושלם."),
      gap("It looks as if it ___ rain soon.", ["is going to", "went to", "had to", "was to"], 0, "אם סביר: is going to."),
    ],
  ),
  lesson(
    "Review: formal and hypothetical forms (חזרה: צורות רשמיות)",
    "סיכום: צורת בסיס אחרי דרישה והמלצה, should בבריטית, ביטויים קבועים, as if עם עבר, ו-were בתנאי רשמי. בכתיבה רשמית הצורות האלה מראות שליטה.",
    [
      gap("The judge demanded that the witness ___ the truth.", ["tell", "to tell", "telling", "told"], 0, "demand that: צורת בסיס."),
      gap("If I ___ you, I would accept the offer.", ["were", "be", "am", "had been"], 0, "if I were you."),
      gap("He behaves as though he ___ the owner.", ["were", "be", "to be", "being"], 0, "as though + were."),
    ],
  ),

  // --- Week 9: participle clauses --------------------------------------------
  lesson(
    "Present participle clauses (ing בתחילת משפט)",
    "פסוקית עם ing מקצרת משפט ויש לה אותו נושא כמו המשפט הראשי: Walking home, I met an old friend. Feeling tired, she went to bed. הנושא של הפסוקית הוא הנושא של המשפט.",
    [
      gap("___ home, I met an old friend.", ["Walking", "Walked", "To walk", "Walk"], 0, "פעולה בו זמנית: Walking."),
      gap("___ tired, she went to bed early.", ["Feeling", "Felt", "Feel", "To feel"], 0, "Feeling tired: סיבה."),
      gap("___ the news, he called his mother.", ["Hearing", "Heard", "Hear", "Hears"], 0, "Hearing the news."),
    ],
  ),
  lesson(
    "Perfect participle clauses (having + צורה שלישית)",
    "having + צורה שלישית מראה שהפעולה קדמה לפעולה הראשית: Having finished the report, she went home. Not having eaten all day, he was very hungry. שלילה: not לפני having.",
    [
      gap("___ the report, she went home.", ["Having finished", "Finish", "Finished to", "Have finished"], 0, "פעולה שקדמה: Having finished."),
      gap("___ eaten all day, he was very hungry.", ["Not having", "Having not to", "Not to have", "Don't having"], 0, "Not having eaten."),
      gap("___ the film before, I knew the ending.", ["Having seen", "Seeing", "Seen to", "Saw"], 0, "Having seen the film before."),
    ],
  ),
  lesson(
    "Past participle clauses (צורה שלישית בתחילת משפט)",
    "צורה שלישית בתחילת משפט נותנת משמעות סבילה: Built in 1900, the house is still strong. Asked about the plan, she refused to answer. Surprised by the noise, he looked up.",
    [
      gap("___ in 1900, the house is still strong.", ["Built", "Building", "Having build", "To build"], 0, "הבית נבנה: צורה שלישית."),
      gap("___ about the plan, she refused to answer.", ["Asked", "Asking", "To ask", "Ask"], 0, "היא נשאלה: Asked."),
      gap("___ by the noise, he looked up.", ["Surprised", "Surprising", "To surprise", "Surprise"], 0, "הוא הופתע: Surprised."),
    ],
  ),
  lesson(
    "Participle clauses after conjunctions (אחרי מילות קישור)",
    "אחרי while, when, before, after, since, although אפשר להשאיר ing: Before leaving, check the doors. While waiting, she read a book. Although tired, he kept working.",
    [
      gap("Before ___, check all the doors.", ["leaving", "leave", "left", "to leave"], 0, "before + ing."),
      gap("While ___ for the bus, she read a book.", ["waiting", "wait", "waited", "to wait"], 0, "while + ing."),
      gap("Although ___, he kept working.", ["tired", "tiredly", "tire", "to tire"], 0, "although + תואר."),
    ],
  ),
  lesson(
    "Review: participle clauses (חזרה: participle)",
    "חשוב: הנושא של הפסוקית הוא נושא המשפט. Walking down the street, the rain started (שגוי: הגשם לא הלך). נכון: Walking down the street, I felt the rain start.",
    [
      pick("Which sentence is correct?", "איזה משפט נכון?", ["Walking down the street, I saw a fire.", "Walking down the street, a fire started.", "Walked down the street, I saw a fire.", "Walking down the street, saw I a fire."], 0, "הנושא הוא I, שהלך."),
      gap("___ the instructions, he started the machine.", ["Having read", "Reading it", "Read to", "Have read"], 0, "קרא קודם: Having read."),
      gap("___ by the news, she sat down.", ["Shocked", "Shocking", "Shock", "To shock"], 0, "היא הזדעזעה: Shocked."),
    ],
  ),

  // --- Week 10: reduced and absolute clauses ---------------------------------
  lesson(
    "Absolute clauses with their own subject (נושא משלהם)",
    "פסוקית עם נושא משלה ו-ing או צורה שלישית: The weather being bad, we stayed in. All the work done, they went home. אפשר גם with: With the sun setting, we left the beach.",
    [
      gap("The weather ___ bad, we stayed at home.", ["being", "been", "was", "is"], 0, "The weather being bad."),
      gap("All the work ___, they went home.", ["done", "doing", "do", "did"], 0, "All the work done."),
      gap("___ the sun setting, we left the beach.", ["With", "By", "Of", "On"], 0, "With the sun setting."),
    ],
  ),
  lesson(
    "Reduced adverb clauses (פסוקיות זמן וסיבה מקוצרות)",
    "אפשר לקצר פסוקית כשהנושא זהה: When asked, he refused (= When he was asked). Once cleaned, the room looked new. יש גם ביטויים קבועים שבהם מושמט it is: If necessary, call me. Where possible, use public transport.",
    [
      gap("When ___, he refused to answer.", ["asked", "asking", "ask", "to ask"], 0, "When asked = When he was asked."),
      gap("If ___, call me at any time.", ["necessary", "necessity", "needing", "need to"], 0, "If necessary."),
      gap("Where ___, use public transport.", ["possible", "possibly", "possibility", "able"], 0, "Where possible."),
    ],
  ),
  lesson(
    "Infinitive clauses of purpose and result (infinitive כמטרה)",
    "to / in order to / so as to מציינים מטרה: She saved money to buy a house. In order not to be late, he left early. אחרי enough ו-too: She is old enough to vote. He was too tired to continue.",
    [
      gap("She saved money ___ buy a house.", ["to", "for to", "in order for", "so"], 0, "to + פועל: מטרה."),
      gap("___ not to be late, he left early.", ["In order", "For", "To order", "So as for"], 0, "In order not to be late."),
      gap("He was ___ tired to continue.", ["too", "very", "enough", "so"], 0, "too tired to continue."),
    ],
  ),
  lesson(
    "Verbless and elliptical clauses (בלי פועל)",
    "אפשר להשמיט נושא ופועל be אחרי מילות קישור: Though tired, she kept going. While at school, he learned to play the guitar. Unless told otherwise, assume the answer is yes.",
    [
      gap("___ tired, she kept going.", ["Though", "Because of", "In spite", "Despite of"], 0, "Though tired."),
      gap("While ___ school, he learned to play the guitar.", ["at", "in at", "to", "for"], 0, "While at school."),
      gap("___ told otherwise, assume the answer is yes.", ["Unless", "Despite", "Because", "During"], 0, "Unless told otherwise."),
    ],
  ),
  lesson(
    "Review: shorter clauses (חזרה: פסוקיות מקוצרות)",
    "סיכום: ing לפעולה בו זמנית, having + צורה שלישית לפעולה קודמת, צורה שלישית לסביל, with לתיאור, ו-to למטרה. שימו לב שהנושא ברור.",
    [
      gap("___ the door, he found the room empty.", ["Opening", "Opened", "To opened", "Open"], 0, "פעולה בו זמנית: Opening."),
      gap("The meeting ___ over, everyone went home.", ["being", "was", "been", "to be"], 0, "פסוקית עם נושא משלה."),
      gap("She is old enough ___ drive.", ["to", "for", "that", "so"], 0, "enough to."),
    ],
  ),

  // --- Week 11: modals of speculation and the perfect modals -----------------
  lesson(
    "Degrees of certainty now (מידת ביטחון בהווה)",
    "must = כמעט בטוח (He must be at work), can't = כמעט בטוח שלא (She can't be home), may / might / could = אפשרי (It might rain). כמעט לא משתמשים ב-mustn't להסקה.",
    [
      gap("His car is outside the office. He ___ be at work.", ["must", "can't", "shouldn't", "won't"], 0, "כמעט בטוח: must."),
      gap("She left an hour ago. She ___ be home yet.", ["can't", "must", "should to", "has"], 0, "כמעט בטוח שלא: can't."),
      gap("The sky is dark. It ___ rain later.", ["might", "can't", "mustn't", "won't"], 0, "אפשרות: might."),
    ],
  ),
  lesson(
    "Deduction about the past (הסקה על העבר)",
    "must have + צורה שלישית: בטוח שקרה. can't have: בטוח שלא קרה. might / may / could have: אולי קרה. The road is wet. It must have rained. He can't have known about it.",
    [
      gap("The road is wet. It ___ rained.", ["must have", "can't have", "should to", "must"], 0, "הסקה על העבר: must have."),
      gap("He ___ known about it. He was completely surprised.", ["can't have", "must have", "should be", "will have"], 0, "בטוח שלא ידע: can't have."),
      gap("She isn't here. She ___ have missed the train.", ["might", "can", "may to", "shall"], 0, "אפשרות בעבר: might have."),
    ],
  ),
  lesson(
    "Should have, ought to have and needn't have (ביקורת וחרטה)",
    "should have / ought to have + צורה שלישית: היה צריך (ולא קרה). You should have called. shouldn't have: לא היה צריך. needn't have: עשה דבר מיותר. We needn't have hurried: the train was late.",
    [
      gap("You ___ called me earlier.", ["should have", "should", "must", "might be"], 0, "היה צריך להתקשר."),
      gap("I ___ said that. I'm sorry.", ["shouldn't have", "mustn't", "can't", "won't have"], 0, "לא היה צריך לומר."),
      gap("We ___ hurried: the train was late.", ["needn't have", "mustn't have", "can't have", "won't have"], 0, "מיהרנו לשווא: needn't have."),
    ],
  ),
  lesson(
    "Could have and would have (could have ו-would have)",
    "could have + צורה שלישית: היכולת הייתה אבל לא נעשה: I could have won, but I made a mistake. would have: מה היה קורה: I would have helped if you had asked. couldn't have: לא היה אפשר.",
    [
      gap("I ___ won, but I made a mistake.", ["could have", "can have", "must", "will have"], 0, "יכולתי לנצח ולא ניצחתי."),
      gap("I ___ helped you if you had asked.", ["would have", "will have", "could", "should"], 0, "תנאי שלישי: would have."),
      gap("It ___ have been worse.", ["couldn't", "mustn't", "needn't", "can"], 0, "It couldn't have been worse."),
    ],
  ),
  lesson(
    "Review: modals of speculation (חזרה: הסקה)",
    "בחרו לפי הביטחון שלכם: must (בטוח), can't (בטוח שלא), might (אולי). לעבר הוסיפו have + צורה שלישית. should have = היה צריך לעשות, אבל לא נעשה. needn't have = נעשה, אבל לא היה צורך.",
    [
      gap("The lights are on. They ___ be at home.", ["must", "can't", "needn't", "won't"], 0, "ביטחון גבוה."),
      gap("She ___ have taken my keys. They are in her bag.", ["must", "can't", "needn't", "wouldn't"], 0, "המפתחות אצלה: must have taken."),
      gap("Why did you wait? You ___ have told me earlier.", ["should", "can't", "needn't", "might to"], 0, "should have told: ביקורת."),
    ],
  ),

  // --- Week 12: modals for hedging and softening ------------------------------
  lesson(
    "Softening requests (בקשות מנומסות)",
    "לבקשה מנומסת משתמשים ב-could, would או might: Could you possibly send me the file? Would you mind waiting? I was wondering if you could help me. ככל שהבקשה ארוכה יותר היא מנומסת יותר.",
    [
      gap("___ you possibly send me the file?", ["Could", "Do", "Are", "Shall"], 0, "בקשה מנומסת: Could you possibly."),
      gap("Would you mind ___ a moment?", ["waiting", "wait", "to wait", "waited"], 0, "would you mind + ing."),
      gap("I was ___ if you could help me.", ["wondering", "wonder", "wondered", "wanting"], 0, "I was wondering if."),
    ],
  ),
  lesson(
    "Softening opinions with modals (ריכוך דעה)",
    "כדי לא להישמע חד: It might be better to wait. That would seem a good idea. I would say it is too early. You may want to check again. אלה דרכים מנומסות להמליץ.",
    [
      gap("It ___ be better to wait a little.", ["might", "must to", "may to", "can to"], 0, "ריכוך: might."),
      gap("I ___ say that it is too early to decide.", ["would", "would to", "am", "had"], 0, "I would say: ריכוך."),
      gap("You may ___ to check the numbers again.", ["want", "wish for", "need of", "wanting"], 0, "You may want to."),
    ],
  ),
  lesson(
    "Seem, appear and tend (נראה ונוטה)",
    "פעלים כמו seem, appear, tend ו-happen מרככים טענה: The plan seems to work. Prices tend to rise in summer. It appears that nobody noticed. בדרך כלל לא בא אחריהם ing אלא to + פועל.",
    [
      gap("The plan ___ to be working.", ["seems", "feels like", "makes", "looks like to"], 0, "seems to be working."),
      gap("Prices tend ___ rise in summer.", ["to", "for", "that", "of"], 0, "tend to rise."),
      gap("It ___ that nobody noticed the mistake.", ["appears", "feels", "is made", "does"], 0, "It appears that."),
    ],
  ),
  lesson(
    "Probability expressions (ביטויי הסתברות)",
    "ביטויים כמו be likely to, be certain to, be sure to, be due to מבטאים הסתברות: She is likely to win. It is certain to happen. The train is due to arrive at six. unlikely = לא סביר.",
    [
      gap("She is ___ to win the race.", ["likely", "possibly", "probably", "sure of"], 0, "be likely to."),
      gap("It is ___ to happen sooner or later.", ["certain", "certainly", "certainty", "sure of"], 0, "be certain to."),
      gap("The train is ___ to arrive at six.", ["due", "dues", "paying", "come"], 0, "be due to."),
    ],
  ),
  lesson(
    "Review: hedging with modals (חזרה: ריכוך)",
    "סיכום: could ו-would לבקשות, might ו-would say לדעות, seem ו-tend לטענות, ו-likely / certain לסבירות. הם עוזרים להישמע זהיר ומנומס.",
    [
      gap("___ you mind closing the window?", ["Would", "Are", "Will to", "Have"], 0, "Would you mind."),
      gap("Prices ___ to rise in the summer.", ["tend", "tends", "tending", "tended to"], 0, "tend to rise."),
      gap("The meeting is ___ to start late.", ["likely", "possibly", "probably to", "maybe"], 0, "be likely to."),
    ],
  ),

  // --- Week 13: the future, advanced forms ------------------------------------
  lesson(
    "Will, going to and the present continuous (שלוש צורות עתיד)",
    "will להחלטה ברגע הדיבור ולחיזוי; going to לתוכנית או לחיזוי לפי סימנים (Look at those clouds! It's going to rain); הווה ממושך לסידור שכבר נקבע: We are meeting at six.",
    [
      gap("Look at those clouds! It ___ rain.", ["is going to", "will to", "is to", "would"], 0, "סימנים ברורים: going to."),
      gap("We ___ at six tomorrow.", ["are meeting", "will meet to", "meet to", "going meet"], 0, "סידור שכבר נקבע: הווה ממושך."),
      gap("“The phone is ringing.” “I ___ get it.”", ["will", "am going to", "would", "shall to"], 0, "החלטה ברגע הדיבור: will."),
    ],
  ),
  lesson(
    "Future continuous and future perfect (עתיד ממושך ומושלם)",
    "עתיד ממושך (will be + ing): פעולה שתתרחש בזמן מסוים: This time tomorrow I will be flying. עתיד מושלם (will have + צורה שלישית): פעולה שתסתיים עד זמן מסוים: By Friday I will have finished.",
    [
      gap("This time tomorrow I ___ flying to the coast.", ["will be", "will have", "am", "have been"], 0, "פעולה שתתרחש בזמן מסוים."),
      gap("By Friday I ___ the report.", ["will have finished", "will finish to", "am finishing", "have finished"], 0, "עד Friday: עתיד מושלם."),
      gap("By next year, they ___ here for ten years.", ["will have lived", "will live", "have lived", "are living"], 0, "עד שנה הבאה: עתיד מושלם."),
    ],
  ),
  lesson(
    "Be to, be about to and be due to (צורות רשמיות לעתיד)",
    "be to + פועל מתאר תוכנית רשמית: The president is to visit next week. be about to: בדיוק עכשיו: The film is about to start. be due to: מתוכנן: The train is due at six.",
    [
      gap("The president ___ to visit the city next week.", ["is", "does", "will to", "have"], 0, "be to: תוכנית רשמית."),
      gap("Hurry up! The film is ___ to start.", ["about", "at", "near", "just"], 0, "be about to."),
      gap("The train is ___ at six.", ["due", "will", "going to", "to due"], 0, "be due at six."),
    ],
  ),
  lesson(
    "Future in time clauses (עתיד במשפטי זמן)",
    "אחרי when, as soon as, until, before, after ו-once לא משתמשים ב-will: I will call you when I arrive. She will leave as soon as the rain stops. אפשר גם הווה מושלם: Once you have finished, let me know.",
    [
      gap("I will call you when I ___.", ["arrive", "will arrive", "arrived", "am arriving to"], 0, "אחרי when: הווה."),
      gap("She will leave as soon as the rain ___.", ["stops", "will stop", "stopped", "is stop"], 0, "as soon as + הווה."),
      gap("Once you ___ finished, let me know.", ["have", "will have", "has", "had to"], 0, "Once you have finished."),
    ],
  ),
  lesson(
    "Review: talking about the future (חזרה: עתיד)",
    "סיכום: will, going to, הווה ממושך, עתיד ממושך ומושלם, be to ו-be about to. בחרו לפי הסיטואציה: החלטה, תוכנית, סימנים או סידור רשמי.",
    [
      gap("I think it ___ rain tomorrow.", ["will", "is going", "is raining", "would to"], 0, "חיזוי אישי: will."),
      gap("By the end of the year, I ___ saved enough.", ["will have", "will be", "have been", "am"], 0, "עד סוף השנה: will have saved."),
      gap("Don't go yet! The show is ___ to begin.", ["about", "at", "near", "just"], 0, "be about to."),
    ],
  ),

  // --- Week 14: narrative tenses and style -----------------------------------
  lesson(
    "Building a story with past tenses (בניית סיפור)",
    "בסיפור משלבים עבר פשוט לאירועים, עבר ממושך לרקע, ועבר מושלם למה שקרה קודם: It was raining when I arrived. I had forgotten my keys, so I waited outside. המעבר בין הזמנים מוביל את הקורא.",
    [
      gap("It ___ hard when I arrived.", ["was raining", "rain", "has rained", "rains"], 0, "רקע: עבר ממושך."),
      gap("I ___ my keys, so I waited outside.", ["had forgotten", "forgot to", "have forgotten", "was forgetting"], 0, "פעולה קודמת: עבר מושלם."),
      gap("While she was cooking, the phone ___.", ["rang", "was ringing to", "has rung", "rings"], 0, "אירוע שקטע את הרקע: עבר פשוט."),
    ],
  ),
  lesson(
    "Past perfect continuous in stories (עבר מושלם ממושך)",
    "had been + ing מתאר פעולה ממושכת שהתרחשה לפני אירוע בעבר ולעיתים מסבירה אותו: She was exhausted: she had been working since morning. When he arrived, we had been waiting for an hour.",
    [
      gap("She was exhausted: she ___ since morning.", ["had been working", "was work", "has worked", "worked to"], 0, "משך לפני מצב בעבר."),
      gap("When he arrived, we ___ for an hour.", ["had been waiting", "have waited", "were wait", "waited to"], 0, "had been waiting."),
      gap("The ground was wet because it ___ all night.", ["had been raining", "rained to", "was rain", "has rained"], 0, "הסבר למצב בעבר."),
    ],
  ),
  lesson(
    "Used to, would and be used to (used to ו-would)",
    "used to ו-would מתארים הרגלים בעבר (would רק לפעולות). be used to + ing / שם עצם = רגיל ל: I am used to getting up early. get used to = להתרגל: She got used to the noise.",
    [
      gap("I am used to ___ up early.", ["getting", "get", "got", "to get"], 0, "be used to + ing."),
      gap("She soon got used ___ the noise.", ["to", "for", "with", "at"], 0, "get used to."),
      gap("We ___ spend every summer at the beach.", ["would", "are used", "got used", "have"], 0, "הרגל חוזר בעבר."),
    ],
  ),
  lesson(
    "Present tenses for storytelling (הווה בסיפור)",
    "בבדיחות ובהסברים מספרים לפעמים בהווה: So this man walks into a shop and asks for a hammer. הווה מושלם ממושך מוסיף זווית: I have been thinking about it. הצורה מקרבת את האירוע לשומע.",
    [
      gap("So this man ___ into a shop and asks for a hammer.", ["walks", "walked", "has walked", "was walk"], 0, "סיפור בהווה."),
      gap("I ___ about your offer all week.", ["have been thinking", "think", "thinks", "am think"], 0, "משך עד עכשיו."),
      gap("In the film, a young girl ___ her home and sets off.", ["leaves", "left", "has left", "leaving"], 0, "תיאור עלילה בהווה."),
    ],
  ),
  lesson(
    "Review: telling stories (חזרה: סיפור)",
    "סיכום: עבר פשוט לאירועים, עבר ממושך לרקע, עבר מושלם לפעולה קודמת, would ו-used to להרגלים. היזהרו מערבוב שגוי בין עבר להווה באותה פסקה.",
    [
      gap("When I got home, my sister ___ dinner.", ["had cooked", "cooks", "has cooked", "cooking"], 0, "פעולה קודמת."),
      gap("He ___ to smoke, but he gave it up.", ["used", "would", "was", "has"], 0, "used to."),
      gap("They ___ walking for hours when it began to snow.", ["had been", "have been", "were been", "are"], 0, "had been walking."),
    ],
  ),

  // --- Week 15: reporting verbs and structures -------------------------------
  lesson(
    "Reporting verbs + that (פעלי דיווח עם that)",
    "פעלים כמו admit, claim, explain, insist, point out ו-warn באים עם that: She admitted that she had made a mistake. He claimed that he had not seen it. אחרי הפועל משנים זמן אחורה לפי הצורך.",
    [
      gap("She admitted that she ___ a mistake.", ["had made", "makes", "will make", "makes to"], 0, "עבר מושלם בדיווח."),
      gap("He claimed ___ he had not seen the letter.", ["that", "to", "of", "for"], 0, "claim + that."),
      gap("The teacher pointed ___ that the answer was wrong.", ["out", "up", "at", "in"], 0, "point out that."),
    ],
  ),
  lesson(
    "Reporting verbs + person + infinitive (פועל + אדם + to)",
    "פעלים כמו advise, warn, remind, persuade, invite באים עם אדם ו-to: She advised him to rest. They warned us not to go. He reminded me to call her. שלילה: not to.",
    [
      gap("She advised him ___ rest for a few days.", ["to", "that", "for", "of"], 0, "advise + אדם + to."),
      gap("They warned us ___ to go near the river.", ["not", "no", "don't", "never to"], 0, "warn + אדם + not to."),
      gap("He reminded me ___ call her back.", ["to", "of", "that", "for"], 0, "remind + אדם + to."),
    ],
  ),
  lesson(
    "Reporting verbs + gerund (פועל + ing)",
    "פעלים כמו admit, deny, suggest, recommend, regret ו-mention באים עם ing: He denied taking the money. She suggested going by train. He admitted breaking the window.",
    [
      gap("He denied ___ the money.", ["taking", "to take", "take", "took"], 0, "deny + ing."),
      gap("She suggested ___ by train.", ["going", "to go", "go", "went"], 0, "suggest + ing."),
      gap("He admitted ___ the window.", ["breaking", "to break", "break", "broke"], 0, "admit + ing."),
    ],
  ),
  lesson(
    "Reporting verbs + preposition + gerund (פועל + מילית + ing)",
    "יש פעלים שדורשים מילית: She apologized for being late. He accused her of cheating. They congratulated him on winning. She insisted on paying. אחרי מילית תמיד ing.",
    [
      gap("She apologized ___ being late.", ["for", "of", "to", "about to"], 0, "apologize for."),
      gap("He accused her ___ cheating.", ["of", "for", "to", "about"], 0, "accuse someone of."),
      gap("They congratulated him ___ winning the prize.", ["on", "for of", "about of", "at"], 0, "congratulate on."),
    ],
  ),
  lesson(
    "Review: reporting verbs (חזרה: פעלי דיווח)",
    "בחרו את המבנה לפי הפועל: that + משפט, אדם + to, ing, או מילית + ing. הפעלים suggest ו-recommend לא באים עם אדם ו-to: She suggested that I leave, ולא She suggested me to leave.",
    [
      gap("She ___ going out for dinner.", ["suggested", "persuaded", "reminded", "warned"], 0, "suggest + ing."),
      gap("He persuaded me ___ the offer.", ["to accept", "accepting", "that accept", "of accept"], 0, "persuade + אדם + to."),
      gap("They accused him ___ the money.", ["of stealing", "for stealing", "to steal", "stealing of"], 0, "accuse of + ing."),
    ],
  ),

  // --- Week 16: reporting with the passive ------------------------------------
  lesson(
    "It is said that … (נאמר ש)",
    "אפשר לדווח בצורה נטולת מקור: It is said that the house is very old. It is believed that he left the country. It is reported that prices will rise. הצורה נפוצה בעיתונים.",
    [
      gap("It is ___ that the house is very old.", ["said", "say", "saying", "to say"], 0, "It is said that."),
      gap("It is ___ that he left the country.", ["believed", "believe", "believing", "to believe"], 0, "It is believed that."),
      gap("It is ___ that prices will rise.", ["reported", "report", "reporting", "to report"], 0, "It is reported that."),
    ],
  ),
  lesson(
    "He is said to … (הנושא + to)",
    "אפשר לעבור לנושא האדם: He is said to be very rich. She is believed to have left. They are thought to be in danger. עם perfect: to have + צורה שלישית לעבר.",
    [
      gap("He is said ___ be very rich.", ["to", "that", "for", "of"], 0, "is said to be."),
      gap("She is believed ___ left the country.", ["to have", "to has", "have", "that have"], 0, "to have left: עבר."),
      gap("They are thought ___ in danger.", ["to be", "being to", "to being", "that be"], 0, "is thought to be."),
    ],
  ),
  lesson(
    "Be supposed to and be expected to (be supposed to)",
    "be supposed to מתאר ציפייה או חובה: You are supposed to arrive at nine. be expected to: The new law is expected to pass. בעבר הוא רומז שזה לא קרה: He was supposed to call me.",
    [
      gap("You are ___ to arrive at nine.", ["supposed", "suppose", "supposing", "supposes"], 0, "be supposed to."),
      gap("The new law is ___ to pass soon.", ["expected", "expect", "expecting", "expects"], 0, "be expected to."),
      gap("He was supposed ___ call me, but he didn't.", ["to", "for", "that", "of"], 0, "was supposed to."),
    ],
  ),
  lesson(
    "Passive reporting in the news (דיווח בעיתון)",
    "בעיתונות משתמשים הרבה ב-is said / is reported / is thought: Two people are reported to have been injured. The suspect is believed to be abroad. הם מסתירים את המקור.",
    [
      gap("Two people are ___ to have been injured.", ["reported", "report", "reporting", "reports"], 0, "are reported to have been."),
      gap("The suspect is ___ to be abroad.", ["believed", "believe", "believes", "believing"], 0, "is believed to be."),
      gap("The mayor is ___ to resign soon.", ["expected", "expect", "expecting", "expects"], 0, "is expected to resign."),
    ],
  ),
  lesson(
    "Review: passive reporting (חזרה: דיווח בסביל)",
    "סיכום: It is said that …, He is said to …, be supposed to, be expected to. חשוב: to be לאותו זמן, to have + צורה שלישית לעבר. אלה צורות רשמיות ונפוצות מאוד בחדשות.",
    [
      gap("It is ___ that the company will close.", ["reported", "report", "reporting", "reports"], 0, "It is reported that."),
      gap("The old man is ___ to have lived there for years.", ["said", "say", "says", "saying"], 0, "is said to have lived."),
      gap("We are ___ to meet at noon.", ["supposed", "suppose", "supposing", "supposes"], 0, "be supposed to."),
    ],
  ),

  // --- Week 17: gerund or infinitive, a change of meaning --------------------
  lesson(
    "Remember, forget and regret (זוכר, שוכח ומצטער)",
    "remember + ing: זוכר שעשה (I remember locking the door). remember + to: זוכר לעשות (Remember to lock the door). forget ו-regret דומים: I regret to say that you failed (לדווח), I regret saying that (על משהו שכבר נאמר).",
    [
      gap("I remember ___ the door, so it is safe.", ["locking", "to lock", "lock", "locked to"], 0, "זוכר שעשה: ing."),
      gap("Remember ___ the door when you leave.", ["to lock", "locking", "lock", "locked"], 0, "זוכר לעשות: to."),
      gap("I regret ___ you that the flight is canceled.", ["to tell", "tells", "tell", "told"], 0, "מצטער לבשר: to."),
    ],
  ),
  lesson(
    "Stop, try and go on (עוצר, מנסה וממשיך)",
    "stop + ing: מפסיק (He stopped smoking). stop + to: עוצר כדי (He stopped to smoke). try + ing: מנסה כניסוי (Try adding salt). try + to: משתדל (I tried to open it). go on + ing: ממשיך; go on + to: עובר לדבר אחר.",
    [
      gap("He stopped ___ ten years ago.", ["smoking", "to smoke", "smoke", "smoked"], 0, "הפסיק: ing."),
      gap("We stopped ___ some coffee on the way.", ["to buy", "buying", "buy", "bought"], 0, "עצרנו כדי: to."),
      gap("If it tastes weak, try ___ some salt.", ["adding", "adds", "add", "added"], 0, "ניסוי: ing."),
    ],
  ),
  lesson(
    "Like, love, hate and prefer (אוהב, שונא ומעדיף)",
    "like / love / hate / prefer עם ing מתארים העדפה כללית: I like swimming. עם to מתארים בחירה או הרגל מסוים: I like to swim early. would like / would prefer תמיד עם to: I would like to go.",
    [
      gap("I would like ___ home now.", ["to go", "going", "go", "went"], 0, "would like + to."),
      gap("She hates ___ in crowded places.", ["being", "be", "been", "to being"], 0, "העדפה כללית: ing."),
      gap("I would prefer ___ here.", ["to stay", "staying", "stay", "stayed"], 0, "would prefer + to."),
    ],
  ),
  lesson(
    "Need, want and require (צריך ודורש)",
    "need + ing משמעותו סביל: The car needs washing (= to be washed). need to + פועל: צריך לעשות. require / deserve באים גם עם ing סבילי: The room requires cleaning. The plan deserves testing.",
    [
      gap("The car needs ___.", ["washing", "wash", "to washing", "washed to"], 0, "need + ing = סביל."),
      gap("I need ___ the report by Friday.", ["to finish", "finishing", "finish", "finished"], 0, "need to + פועל."),
      gap("The old house requires ___.", ["repairing", "repair to", "to repairing", "repaired"], 0, "require + ing."),
    ],
  ),
  lesson(
    "Review: gerund or infinitive (חזרה: ing או to)",
    "סיכום: זיכרון והפסקה משנים משמעות לפי המבנה, ו-would like תמיד עם to. כשאין כלל, חפשו את הרמז: מטרה או כוונה (to) מול פעולה שקרתה או כללית (ing).",
    [
      gap("I forgot ___ the letter, so it is still on my desk.", ["to send", "sending", "send", "sent"], 0, "שכחתי לשלוח: to."),
      gap("She avoids ___ in public.", ["speaking", "to speak", "speak", "spoke"], 0, "avoid + ing."),
      gap("They decided ___ the plan.", ["to change", "changing", "change", "changed"], 0, "decide + to."),
    ],
  ),

  // --- Week 18: verbs and prepositions ----------------------------------------
  lesson(
    "Verbs with to and for (פעלים עם to ו-for)",
    "יש פעלים שדורשים מילית קבועה: apply for a job, look for a solution, wait for a reply, pay for a meal, but belong to a club, object to a plan, lead to a problem. לומדים את הצירוף כיחידה.",
    [
      gap("She applied ___ a job at the bank.", ["for", "to", "at", "with"], 0, "apply for."),
      gap("This road leads ___ the old town.", ["to", "for", "at", "in"], 0, "lead to."),
      gap("I object ___ the new plan.", ["to", "for", "at", "of"], 0, "object to."),
    ],
  ),
  lesson(
    "Verbs with of, on and in (פעלים עם of, on ו-in)",
    "consist of, think of, approve of, depend on, rely on, insist on, concentrate on, succeed in, believe in, result in. אחרי המילית בא שם עצם או ing: She succeeded in finishing the test.",
    [
      gap("The team consists ___ ten players.", ["of", "on", "in", "from"], 0, "consist of."),
      gap("It depends ___ the weather.", ["on", "of", "from", "at"], 0, "depend on."),
      gap("She succeeded ___ finishing the test.", ["in", "on", "at", "to"], 0, "succeed in."),
    ],
  ),
  lesson(
    "Verbs with from, with and about (פעלים עם from, with ו-about)",
    "suffer from, protect from, deal with, agree with, cope with, argue about, worry about, complain about. ההבדל: agree with a person, agree to a plan, agree on a price.",
    [
      gap("He suffers ___ headaches.", ["from", "of", "at", "to"], 0, "suffer from."),
      gap("We must deal ___ this problem now.", ["with", "of", "on", "to"], 0, "deal with."),
      gap("They argued ___ money all evening.", ["about", "on of", "from", "at"], 0, "argue about."),
    ],
  ),
  lesson(
    "Adjectives with prepositions (תארים עם מילית)",
    "תארים רבים באים עם מילית: be afraid of, be proud of, be keen on, be good at, be interested in, be responsible for, be aware of, be similar to, be different from. אחרי המילית בא שם עצם או ing.",
    [
      gap("She is very proud ___ her daughter.", ["of", "for", "on", "with"], 0, "proud of."),
      gap("He is not aware ___ the danger.", ["of", "for", "to", "on"], 0, "aware of."),
      gap("Our method is different ___ yours.", ["from", "of", "at", "in"], 0, "different from."),
    ],
  ),
  lesson(
    "Review: verbs and prepositions (חזרה: פעלים ומילות יחס)",
    "המילית היא חלק מהצירוף. כשאתם לומדים פועל חדש, למדו גם את המילית שלו ואת מה שבא אחריה (שם עצם, ing). טעות נפוצה היא להשתמש ב-to במקום for או of.",
    [
      gap("He is responsible ___ the whole project.", ["for", "of", "to", "at"], 0, "responsible for."),
      gap("I look forward ___ seeing you.", ["to", "for", "at", "of"], 0, "look forward to + ing."),
      gap("They insisted ___ paying for the meal.", ["on", "of", "to", "for"], 0, "insist on."),
    ],
  ),

  // --- Week 19: phrasal verbs 1 -----------------------------------------------
  lesson(
    "Separable phrasal verbs (פעלים עם מילית: ניתנים להפרדה)",
    "בפעלים כמו turn off, pick up, put off, look up, אפשר לשים מושא באמצע או אחרי: turn off the light / turn the light off. כשהמושא כינוי חייבים באמצע: turn it off, לא turn off it.",
    [
      gap("Please ___ the light off.", ["turn", "make", "do", "get"], 0, "turn the light off."),
      gap("I need to look it ___.", ["up", "to", "for", "at"], 0, "look it up."),
      pick("Which sentence is correct?", "איזה משפט נכון?", ["She picked it up.", "She picked up it.", "She up picked it.", "She picked up to it."], 0, "כינוי באמצע."),
    ],
  ),
  lesson(
    "Inseparable phrasal verbs (פעלים שלא מפרידים)",
    "בפעלים כמו look after, run into, get over, come across, deal with המושא תמיד אחרי המילית: She looks after her grandmother. I ran into an old friend. אי אפשר: look her after.",
    [
      gap("She ___ after her grandmother.", ["looks", "puts", "turns", "gets up"], 0, "look after."),
      gap("I ran ___ an old friend yesterday.", ["into", "off", "away", "to up"], 0, "run into: פגשתי במקרה."),
      pick("Which sentence is correct?", "איזה משפט נכון?", ["She looks after him.", "She looks him after.", "She after looks him.", "She looks after to him."], 0, "המושא אחרי המילית."),
    ],
  ),
  lesson(
    "Phrasal verbs for work and study (עבודה ולימודים)",
    "פעלים שימושיים: carry out a study, set up a company, take on a task, hand in an essay, fill in a form, catch up with work, drop out of school, look into a problem. הם נפוצים בכתיבה ובדיבור.",
    [
      gap("Scientists ___ out a study on sleep.", ["carried", "turned", "made", "went"], 0, "carry out."),
      gap("Please ___ in your essay by Friday.", ["hand", "make", "look", "take"], 0, "hand in."),
      gap("I must ___ up with my work.", ["catch", "take", "make", "do"], 0, "catch up with."),
    ],
  ),
  lesson(
    "Phrasal verbs for feelings and relationships (רגשות ויחסים)",
    "פעלים כמו get along with, fall out with, make up, put up with, look up to, let down, cheer up, calm down, break up מתארים יחסים: We fell out last year but made up. I can't put up with this noise.",
    [
      gap("We fell ___ last year, but we made up.", ["out", "off", "in", "away"], 0, "fall out: להתקוטט."),
      gap("I can't put ___ with this noise.", ["up", "on", "off", "out"], 0, "put up with: לסבול."),
      gap("She really looks ___ to her teacher.", ["up", "over", "after", "for"], 0, "look up to: להעריץ."),
    ],
  ),
  lesson(
    "Review: phrasal verbs 1 (חזרה: פעלים עם מילית 1)",
    "זכרו: משמעות הצירוף שונה ממשמעות הפועל לבד. בדקו אם הפועל ניתן להפרדה, ואל תשכחו כינוי באמצע: turn it off, put it on.",
    [
      gap("Can you ___ the music down? It's too loud.", ["turn", "take", "make", "give"], 0, "turn down."),
      gap("They set ___ a small company last year.", ["up", "off", "on", "in"], 0, "set up."),
      gap("I need to fill ___ this form.", ["in", "off", "up to", "at"], 0, "fill in."),
    ],
  ),

  // --- Week 20: phrasal verbs 2 -----------------------------------------------
  lesson(
    "Three-part phrasal verbs (פעלים עם שתי מיליות)",
    "יש פעלים עם שתי מיליות: look forward to, get on with, put up with, come up with, run out of, catch up with, face up to. המושא בא אחרי: We ran out of milk. She came up with a great idea.",
    [
      gap("We have run ___ of milk.", ["out", "up", "off", "away"], 0, "run out of."),
      gap("She came ___ with a great idea.", ["up", "on", "off", "at"], 0, "come up with."),
      gap("Let's get on ___ the work.", ["with", "at", "for", "of"], 0, "get on with."),
    ],
  ),
  lesson(
    "Phrasal verbs for travel and daily life (נסיעות ויומיום)",
    "פעלים: set off, check in, check out, take off, get on, get off, pick up, drop off, turn up, show up, see off. The plane took off on time. We set off early. She dropped me off at school.",
    [
      gap("The plane took ___ on time.", ["off", "up", "away", "over"], 0, "take off."),
      gap("We set ___ at six in the morning.", ["off", "away", "over", "down"], 0, "set off: יצאנו."),
      gap("She dropped me ___ at the station.", ["off", "away", "out", "in"], 0, "drop off."),
    ],
  ),
  lesson(
    "Phrasal verbs about change and progress (שינוי והתקדמות)",
    "פעלים: bring about change, carry on working, give up smoking, go on, turn out well, work out, point out, sort out, set back, break down, speed up, slow down, cut down on. Things turned out well in the end.",
    [
      gap("Things ___ out well in the end.", ["turned", "went", "made", "took"], 0, "turn out: התברר."),
      gap("He gave ___ smoking last year.", ["up", "over", "away", "out"], 0, "give up."),
      gap("Please carry ___ working while I'm away.", ["on", "off", "to", "away"], 0, "carry on."),
    ],
  ),
  lesson(
    "Phrasal verbs with several meanings (כמה משמעויות)",
    "לחלק מהפעלים כמה משמעויות: take off (להמריא, להוריד בגד), pick up (להרים, ללמוד, לאסוף), come across (למצוא במקרה, להיראות), get over (להתגבר, לעבור מעל). ההקשר מראה את המשמעות.",
    [
      gap("She picked ___ some words while traveling.", ["up", "off", "on", "away"], 0, "pick up: ללמוד."),
      gap("I came ___ an old photo in a drawer.", ["across", "up", "off", "away"], 0, "come across: למצוא במקרה."),
      gap("It took him a month to get ___ the flu.", ["over", "up", "off", "away"], 0, "get over: להתאושש."),
    ],
  ),
  lesson(
    "Review: phrasal verbs 2 (חזרה: פעלים עם מילית 2)",
    "לצירוף בעל כמה מילים אותו כלל: לומדים אותו כיחידה עם דוגמה. חזרה על פעלים בהקשר עוזרת יותר מרשימות.",
    [
      gap("We are running ___ of time.", ["out", "up", "off", "away"], 0, "run out of."),
      gap("The meeting turned ___ to be useful.", ["out", "up", "off", "in"], 0, "turn out to be."),
      gap("I'm looking forward ___ the holiday.", ["to", "for", "at", "on"], 0, "look forward to."),
    ],
  ),

  // --- Week 21: advanced relative clauses -------------------------------------
  lesson(
    "Defining relative clauses: review (חזרה: משפטי זיקה מגדירים)",
    "who לאדם, which לדבר, that לשניהם, whose לבעלות. אפשר להשמיט את הכינוי כשהוא מושא: The book (that) I read was long. אי אפשר כשהוא נושא: The man who called is here.",
    [
      gap("The book ___ I read last week was very long.", ["that", "who", "whose", "what"], 0, "that אפשר להשמיט כשהוא מושא."),
      gap("The man ___ called yesterday is here.", ["who", "whose", "which", "what"], 0, "אדם נושא: who."),
      gap("She is the woman ___ car was stolen.", ["whose", "who", "which", "that"], 0, "בעלות: whose."),
    ],
  ),
  lesson(
    "Prepositions in relative clauses (מילית במשפט זיקה)",
    "מילית יכולה לבוא לפני הכינוי (רשמי) או בסוף (לא רשמי): The house in which we live is old. The house which we live in is old. אחרי מילית לפני הכינוי אי אפשר להשתמש ב-that.",
    [
      gap("The house in ___ we live is old.", ["which", "that", "what", "who"], 0, "מילית + which."),
      gap("The man to ___ I spoke was polite.", ["whom", "who", "which", "that"], 0, "to whom."),
      gap("The girl I was talking ___ is my cousin.", ["to", "for", "with of", "at"], 0, "מילית בסוף: talking to."),
    ],
  ),
  lesson(
    "Where, when and why in relative clauses (where, when ו-why)",
    "where למקום, when לזמן, why לסיבה: This is the town where I grew up. I remember the day when we met. The reason why he left is clear. אפשר להשמיט את when ואת why (the day we met), אבל לא את where.",
    [
      gap("This is the town ___ I grew up.", ["where", "which", "when", "who"], 0, "מקום: where."),
      gap("I remember the day ___ we first met.", ["when", "where", "why", "which"], 0, "זמן: when."),
      gap("The reason ___ he left is clear.", ["why", "which", "when", "where"], 0, "סיבה: why."),
    ],
  ),
  lesson(
    "Relative clauses with quantifiers (עם מילות כמות)",
    "אפשר לשלב מילת כמות עם of + whom / which: She has three sons, all of whom live abroad. There were many books, some of which were old. Many of the guests, most of whom I knew, had left.",
    [
      gap("She has three sons, all of ___ live abroad.", ["whom", "who", "which", "them"], 0, "all of whom."),
      gap("There were many books, some of ___ were very old.", ["which", "whom", "what", "that"], 0, "some of which."),
      gap("The guests, most of ___ I knew, had left.", ["whom", "who", "which", "them"], 0, "most of whom."),
    ],
  ),
  lesson(
    "Review: advanced relative clauses (חזרה: זיקה מתקדמת)",
    "סיכום: בחרו who, which, that, whose, where, when או why לפי המילה שהיא מתארת. מילית אפשר לפני הכינוי ברשמי. מילות כמות עם of whom / of which מוסיפות פרטים.",
    [
      gap("The company, ___ founder lives abroad, is growing.", ["whose", "who", "which", "that"], 0, "בעלות: whose."),
      gap("The room in ___ we met was cold.", ["which", "that", "what", "where"], 0, "in which."),
      gap("I have two brothers, both of ___ are doctors.", ["whom", "who", "which", "them"], 0, "both of whom."),
    ],
  ),

  // --- Week 22: sentence relatives and non-defining clauses -------------------
  lesson(
    "Non-defining relative clauses (משפטי זיקה לא מגדירים)",
    "משפט לא מגדיר מוסיף מידע נוסף ומופרד בפסיקים: My brother, who lives abroad, is a doctor. אי אפשר להשתמש ב-that ואי אפשר להשמיט את הכינוי. בלי פסיקים המשמעות משתנה.",
    [
      gap("My brother, ___ lives abroad, is a doctor.", ["who", "that", "what", "whose he"], 0, "לא מגדיר: who ולא that."),
      gap("The tower, ___ was built in 1900, is closed today.", ["which", "that", "what", "who"], 0, "לא מגדיר: which."),
      pick("In which sentence is the clause needed to know who is meant?", "באיזה משפט הפסוקית הכרחית?", ["The man who called is my uncle.", "My uncle, who called, is a doctor.", "The city, which I love, is big.", "My son, who is tall, is here."], 0, "מגדיר: בלי פסיקים."),
    ],
  ),
  lesson(
    "Sentence relatives with which (which על כל המשפט)",
    "which יכול להתייחס לכל המשפט הקודם: He passed the exam, which surprised everyone. The train was late, which made us miss the meeting. לפניו תמיד פסיק.",
    [
      gap("He passed the exam, ___ surprised everyone.", ["which", "that", "what", "who"], 0, "which על כל המשפט."),
      gap("The train was late, ___ made us miss the meeting.", ["which", "what", "that", "it"], 0, "which על כל המשפט."),
      gap("She never complains, ___ I admire.", ["which", "what", "that", "who"], 0, "which = העובדה שהיא לא מתלוננת."),
    ],
  ),
  lesson(
    "What, whatever and whoever (what, whatever ו-whoever)",
    "what = הדבר ש: I don't understand what you mean. whatever = כל דבר ש: Do whatever you like. whoever = מי ש: Whoever finishes first wins. wherever, whenever, however דומים.",
    [
      gap("I don't understand ___ you mean.", ["what", "that", "which", "who"], 0, "what = הדבר ש."),
      gap("Do ___ you like; I don't mind.", ["whatever", "whose", "which of", "what of"], 0, "whatever = כל דבר."),
      gap("___ finishes first wins the prize.", ["Whoever", "Whatever", "Whenever", "However"], 0, "whoever = מי ש."),
    ],
  ),
  lesson(
    "Wherever, whenever and however (wherever ועוד)",
    "wherever = בכל מקום ש: Sit wherever you like. whenever = בכל פעם ש. however + תואר: However hard I try, I fail.",
    [
      gap("Call me ___ you need help.", ["whenever", "whoever", "whose", "which of"], 0, "whenever = בכל פעם ש."),
      gap("Sit ___ you like.", ["wherever", "whoever", "whose", "which of"], 0, "wherever = בכל מקום."),
      gap("___ hard I try, I can't open it.", ["However", "Whenever", "Whoever", "Wherever"], 0, "However hard = לא משנה כמה קשה."),
    ],
  ),
  lesson(
    "Review: relative clauses (חזרה: משפטי זיקה)",
    "סיכום: מגדיר בלי פסיקים, לא מגדיר עם פסיקים, which על כל המשפט, what ו-whatever לדברים כלליים. ב-who ו-which בחרו לפי הסוג וההקשר.",
    [
      gap("She won the race, ___ made her proud.", ["which", "what", "that", "who"], 0, "which על כל המשפט."),
      gap("I'll go ___ you go.", ["wherever", "whoever", "whatever", "whose"], 0, "wherever."),
      gap("This is exactly ___ I wanted.", ["what", "which", "who", "whom"], 0, "what I wanted."),
    ],
  ),

  // --- Week 23: nominalization ------------------------------------------------
  lesson(
    "From verbs to nouns (מפועל לשם עצם)",
    "בכתיבה רשמית הופכים פעולה לשם עצם: decide → decision, arrive → arrival, develop → development, fail → failure. כך המשפט נשמע מקצועי: The decision surprised us, ולא We decided suddenly and it surprised us.",
    [
      gap("The ___ of the new manager surprised us.", ["arrival", "arrive", "arriving", "arrived"], 0, "arrival = שם עצם."),
      gap("Their ___ to act caused the problem.", ["failure", "fail", "fails", "failed"], 0, "failure to act."),
      gap("This ___ will help the whole country.", ["development", "develop", "developing", "developed"], 0, "development."),
    ],
  ),
  lesson(
    "From adjectives to nouns (מתואר לשם עצם)",
    "תארים הופכים לשמות עצם: important → importance, able → ability, safe → safety, strong → strength. We understand the importance of sleep.",
    [
      gap("We understand the ___ of good sleep.", ["importance", "important", "importantly", "import"], 0, "importance."),
      gap("The ___ of the bridge worries me.", ["safety", "safe", "safely", "saves"], 0, "safety."),
      gap("She was admired for her ___ and courage.", ["strength", "strong", "strongly", "stronger"], 0, "strength."),
    ],
  ),
  lesson(
    "Noun phrases that replace clauses (צירוף שם במקום פסוקית)",
    "במקום פסוקית אפשר לכתוב צירוף שם: Because prices rose, people bought less → The rise in prices made people buy less. הצורה קצרה ואקדמית.",
    [
      gap("The ___ in prices made people buy less.", ["rise", "rising", "rose", "raise"], 0, "The rise in prices."),
      gap("The ___ of the road caused delays.", ["closure", "closing it", "closed", "close"], 0, "closure."),
      pick("Which sentence is more formal?", "איזה משפט רשמי יותר?", ["The increase in demand caused higher prices.", "Demand went up so prices went up.", "People wanted more so it cost more.", "It cost more as they wanted it."], 0, "שם עצם = סגנון רשמי."),
    ],
  ),
  lesson(
    "Verb + noun collocations from nominalization (פועל + שם)",
    "עם שמות עצם אלה משתמשים בפעלים: make a decision, reach an agreement, give an explanation, take action, show improvement. הם חלק מהסגנון הרשמי.",
    [
      gap("The committee will ___ a decision tomorrow.", ["make", "do", "set", "put"], 0, "make a decision."),
      gap("They finally ___ an agreement.", ["reached", "made up", "did", "took"], 0, "reach an agreement."),
      gap("We must ___ action now.", ["take", "make", "do", "give"], 0, "take action."),
    ],
  ),
  lesson(
    "Review: nominalization (חזרה: שמות עצם)",
    "הפיכה לשם עצם נותנת סגנון רשמי וקצר. אל תפריזו: שני שמות עצם רצופים עלולים להיות כבדים. תמיד בדקו שהמשפט עדיין ברור.",
    [
      gap("The ___ of the project was a surprise.", ["success", "succeed", "successful", "successfully"], 0, "success = שם עצם."),
      gap("There was a sharp ___ in sales.", ["increase", "increasing", "increased", "increases"], 0, "an increase."),
      gap("Their ___ with the plan was clear.", ["disagreement", "disagree", "disagreeing", "disagreed"], 0, "disagreement."),
    ],
  ),

  // --- Week 24: complex noun phrases ------------------------------------------
  lesson(
    "Order of adjectives (סדר התארים)",
    "סדר רגיל: דעה, גודל, גיל, צורה, צבע, מוצא, חומר, מטרה + שם: a beautiful small old round red wooden table. בדרך כלל לא משתמשים ביותר משלושה.",
    [
      pick("Which phrase is in the correct order?", "איזה צירוף בסדר נכון?", ["a lovely old wooden house", "a wooden old lovely house", "an old lovely wooden house", "a wooden lovely old house"], 0, "דעה, גיל, חומר."),
      pick("Which phrase is correct? (car)", "איזה צירוף נכון?", ["a small red car", "a red small car", "a car small red", "a red car small"], 0, "גודל לפני צבע."),
      pick("Which phrase is correct? (table)", "איזה צירוף נכון?", ["a large round table", "a round large table", "a table large round", "a round table large"], 0, "גודל לפני צורה."),
    ],
  ),
  lesson(
    "Noun + noun and compound nouns (צירופי שם עם שם)",
    "שם עצם יכול לתאר שם אחר: a school bus, a bus driver, a stone wall, a three-hour meeting. אחרי מספר כצירוף המילה בלי s: a ten-minute walk, ולא a ten-minutes walk.",
    [
      gap("It was a three-___ meeting.", ["hour", "hours", "hour's", "houring"], 0, "three-hour: בלי s."),
      gap("We took a ten-___ walk.", ["minute", "minutes", "minute's", "minuting"], 0, "ten-minute walk."),
      gap("He is a bus ___.", ["driver", "drive", "driving", "drove"], 0, "bus driver."),
    ],
  ),
  lesson(
    "Post-modification: prepositional phrases and clauses (תיאור אחרי שם)",
    "אפשר להוסיף מידע אחרי שם עצם: the woman in the red coat, the books on the table, the people waiting outside, the plan agreed last week. כך מתארים בלי משפט שלם.",
    [
      gap("The woman ___ the red coat is my aunt.", ["in", "at", "of", "with in"], 0, "in the red coat."),
      gap("The people ___ outside look tired.", ["waiting", "wait", "waited", "to waiting"], 0, "waiting outside."),
      gap("The plan ___ last week was changed.", ["agreed", "agreeing", "agree", "to agree"], 0, "agreed last week."),
    ],
  ),
  lesson(
    "Showing ownership (שייכות)",
    "'s לאדם או בעל חיים: my friend's car. of לדברים: the door of the room. אפשר גם: a friend of mine. Sunday's meeting לזמן ו-the company's profits לארגון.",
    [
      gap("A friend ___ mine called yesterday.", ["of", "from", "to", "with"], 0, "a friend of mine."),
      gap("The ___ report was clear.", ["company's", "companys", "companies", "of company"], 0, "the company's report."),
      gap("I can't remember the name ___.", ["of the hotel", "hotel's", "hotels", "of hotel"], 0, "of לדבר."),
    ],
  ),
  lesson(
    "Review: noun phrases (חזרה: צירופי שם)",
    "בנו צירוף בהדרגה: מגדיר, תיאור לפני, שם, תיאור אחרי. אל תוסיפו יותר מדי: משפט ברור עדיף על צירוף ארוך מאוד.",
    [
      pick("Which phrase is correct?", "איזה צירוף נכון?", ["a beautiful old stone bridge", "a stone old beautiful bridge", "an old beautiful stone bridge", "a bridge stone old beautiful"], 0, "דעה, גיל, חומר."),
      gap("It was a two-___ journey.", ["day", "days", "day's", "dayed"], 0, "two-day journey."),
      gap("The students ___ the test were happy.", ["who passed", "passed it were", "pass the", "passing that"], 0, "who passed the test."),
    ],
  ),

  // --- Week 25: articles and determiners: finer points ------------------------
  lesson(
    "A, an and the: first and second mention (a ו-the)",
    "a / an כשמזכירים לראשונה, the כשמזכירים שוב או כשהדבר ידוע: I saw a man. The man was carrying a bag. the גם כשיש רק אחד: the sun, the moon, the government.",
    [
      gap("I saw a man. ___ man was carrying a bag.", ["The", "A", "An", "Some"], 0, "הזכרה שנייה: the."),
      gap("___ sun rises in the east.", ["The", "A", "An", "Some"], 0, "יחיד בעולם: the."),
      gap("She bought ___ umbrella and a hat.", ["an", "a", "any", "some of"], 0, "an לפני תנועה."),
    ],
  ),
  lesson(
    "No article: general ideas (בלי תווית)",
    "בלי תווית מדברים בכלל: Life is hard. Children need love. I like music. עם תווית מדברים על דבר מסוים: The music at the party was loud. בלי the גם בשמות מקומות רבים ובארוחות.",
    [
      gap("All over the world, ___ children need love and attention.", ["—", "Every", "A", "An"], 0, "כלל: בלי תווית."),
      gap("___ music at the party was too loud.", ["The", "A", "An", "Many"], 0, "מסוים: the."),
      gap("We had ___ dinner at eight.", ["—", "the", "a", "an"], 0, "ארוחות: בלי תווית."),
    ],
  ),
  lesson(
    "The with groups and unique things (the עם קבוצות)",
    "the עם דברים יחידים בעולם וקבוצות: the sun, the moon, the rich, the elderly, the police. בלי the עם רוב השמות הכלליים: Life is hard. I like cats.",
    [
      gap("___ moon is very bright tonight.", ["The", "A", "An", "—"], 0, "יחיד בעולם: the moon."),
      gap("___ rich should help the poor.", ["The", "A", "—", "An"], 0, "the + תואר = קבוצה."),
      gap("She works with ___ elderly.", ["the", "a", "an", "—"], 0, "the elderly = קבוצה."),
    ],
  ),
  lesson(
    "Determiners: this, that, such and what (מגדירים)",
    "this / that / these / those מצביעים. such + שם: such a good idea. what + שם: What a surprise! quite a / rather a: quite a long way. such מדגיש: She is such a kind person.",
    [
      gap("She is ___ a kind person.", ["such", "so", "very", "too"], 0, "such a kind person."),
      gap("___ a surprise to see you here!", ["What", "How", "Such of", "So"], 0, "What a surprise!"),
      gap("It was quite ___ long way.", ["a", "an", "the", "some"], 0, "quite a long way."),
    ],
  ),
  lesson(
    "Review: articles and determiners (חזרה)",
    "בדקו: האם הדבר ידוע לשומע? האם מדובר בכלל או במסוים? האם שם הוא יחיד בעולם? לפי זה בחרו a, the או כלום.",
    [
      gap("I'd like ___ glass of water, please.", ["a", "any", "an", "some of"], 0, "הזכרה ראשונה."),
      gap("He plays ___ guitar very well.", ["the", "an", "some", "any"], 0, "נגינה: the guitar."),
      gap("___ life is full of surprises.", ["—", "The", "A", "An"], 0, "כללי: בלי תווית."),
    ],
  ),

  // --- Week 26: quantifiers and agreement -------------------------------------
  lesson(
    "Much, many, a lot of and plenty of (הרבה)",
    "much עם שם בלתי ניתן לספירה (בשאלות ושלילה), many עם ניתן לספירה, a lot of ו-plenty of בשניהם. a great deal of ו-a large number of רשמיים: a great deal of money, a large number of people.",
    [
      gap("There isn't ___ time left.", ["much", "many", "a few", "few"], 0, "time: לא ניתן לספירה."),
      gap("A large ___ of people attended.", ["number", "amount", "deal", "piece"], 0, "a large number of."),
      gap("She spent a great ___ of money.", ["deal", "number", "piece", "many"], 0, "a great deal of money."),
    ],
  ),
  lesson(
    "Few, little, a few and a little (מעט)",
    "a few / a little = יש מעט (חיובי): I have a few friends. few / little = כמעט אין (שלילי): Few people came. little time. fewer עם ניתן לספירה, less עם לא ניתן לספירה.",
    [
      gap("I have ___ friends here, so I'm happy.", ["a few", "few", "little", "a little"], 0, "a few = יש מעט."),
      gap("___ people came to the show; it was nearly empty.", ["Few", "Little", "A little", "Many"], 0, "few = כמעט אין."),
      gap("We need ___ time to finish.", ["less", "fewer", "a few", "many"], 0, "less + לא ניתן לספירה."),
    ],
  ),
  lesson(
    "Agreement with collective nouns (התאמה עם שמות קבוצה)",
    "שמות כמו team, family, government, committee מקבלים פועל יחיד (הקבוצה כיחידה) או רבים (חברים בנפרד, בעיקר בבריטית): The team is ready. The team are arguing. שתי הצורות מותרות, ובאמריקאית מעדיפים יחיד.",
    [
      gap("The committee ___ made its decision.", ["has", "have to", "having", "are having"], 0, "יחיד: has."),
      gap("The police ___ looking for him.", ["are", "is", "was", "has"], 0, "police = רבים."),
      gap("The news ___ good.", ["is", "are", "were", "have"], 0, "news = יחיד."),
    ],
  ),
  lesson(
    "Agreement with either, neither and each (either, neither ו-each)",
    "each, every, either, neither + פועל יחיד: Each student has a book. Neither of them was late. either … or: הפועל מתאים לקרוב: Either the teacher or the students were ready.",
    [
      gap("Each student ___ a book.", ["has", "have", "are having", "having"], 0, "each + יחיד."),
      gap("Neither of them ___ late.", ["was", "were", "are", "have been"], 0, "neither of + יחיד."),
      gap("Either the teacher or the students ___ ready.", ["were", "was", "is", "has been"], 0, "הפועל מתאים לקרוב."),
    ],
  ),
  lesson(
    "Review: quantifiers and agreement (חזרה)",
    "הרבה, מעט, חלק: בחרו לפי סוג השם (ספירה או לא). בהתאמה בדקו את הנושא האמיתי, לא את המילה שלידו: The box of apples is heavy.",
    [
      gap("The box of apples ___ heavy.", ["is", "are", "were", "have"], 0, "הנושא box."),
      gap("There are ___ people here than I expected.", ["fewer", "less", "little", "much"], 0, "fewer people."),
      gap("Everyone ___ to leave early.", ["wants", "want", "wanting", "are wanting"], 0, "everyone + יחיד."),
    ],
  ),

  // --- Week 27: comparisons and correlatives ----------------------------------
  lesson(
    "Comparatives with modifiers (השוואה עם מילות חיזוק)",
    "אפשר לחזק או להחליש השוואה: much / far / a lot bigger, slightly / a bit smaller, nowhere near as good. כך מדגישים את גודל ההבדל.",
    [
      gap("This phone is ___ better than the old one.", ["much", "very", "more", "most"], 0, "much better."),
      gap("The new road is only ___ shorter.", ["slightly", "very much", "far", "a lot of"], 0, "slightly shorter: הבדל קטן."),
      gap("Her second film was nowhere ___ as good as her first.", ["near", "close", "like", "same"], 0, "nowhere near as good as."),
    ],
  ),
  lesson(
    "The more … the more (ככל ש… כך)",
    "ככל ש… כך: The more you practice, the better you get. The sooner, the better. The harder he worked, the more tired he felt. בשני החלקים באה צורת ההשוואה.",
    [
      gap("The more you practice, the ___ you get.", ["better", "best", "good", "more good"], 0, "the more …, the better."),
      gap("The sooner we leave, the ___ we arrive.", ["earlier", "early", "soonest", "more early"], 0, "the sooner …, the earlier."),
      gap("The harder he worked, the ___ tired he felt.", ["more", "most", "much", "very"], 0, "the harder …, the more tired."),
    ],
  ),
  lesson(
    "As … as and the same as (as … as ו-the same as)",
    "as + תואר + as מבטא שוויון: She is as tall as her brother. not as … as = פחות. the same as, similar to, different from: Your bag is the same as mine. twice as much as: He earns twice as much as I do.",
    [
      gap("She is as tall ___ her brother.", ["as", "than", "like", "that"], 0, "as … as."),
      gap("Your bag is the same ___ mine.", ["as", "than", "like", "that"], 0, "the same as."),
      gap("He earns twice as ___ as I do.", ["much", "more", "many", "most"], 0, "twice as much as."),
    ],
  ),
  lesson(
    "Superlatives and by far (הכי)",
    "superlative עם the: the most important. אפשר לחזק: by far the best, easily the biggest, one of the best. the second / third + superlative: the second largest city.",
    [
      gap("This is by far ___ best restaurant in town.", ["the", "a", "an", "most"], 0, "by far the best."),
      gap("It is one of the ___ films I have ever seen.", ["best", "better", "good", "most good"], 0, "one of the best."),
      gap("It is the second ___ city in the country.", ["largest", "larger", "large", "most large"], 0, "the second largest."),
    ],
  ),
  lesson(
    "Review: comparisons (חזרה: השוואות)",
    "סיכום: much / slightly עם השוואה, the more … the more, as … as, the same as, by far the best. בדקו שהצורה מתאימה: השוואה לשני דברים, ו-the + צורת שיא לכמה.",
    [
      gap("This test was ___ worse than the last one.", ["much", "very", "most", "more of"], 0, "much worse."),
      gap("The longer I wait, the ___ I feel.", ["worse", "worst", "bad", "more bad"], 0, "the longer …, the worse."),
      gap("He is not as old ___ he looks.", ["as", "than", "like", "so"], 0, "not as old as."),
    ],
  ),

  // --- Week 28: adverbs, position and meaning ---------------------------------
  lesson(
    "Adverbs of frequency and their position (תארי תדירות)",
    "תארי תדירות באים לפני הפועל הראשי ואחרי be: She always arrives early. He is never late. I have often seen him. באנגלית רשמית אפשר: Occasionally, we meet for lunch.",
    [
      gap("She ___ arrives early.", ["always", "always is", "is always", "are always"], 0, "לפני הפועל הראשי."),
      gap("He is ___ late.", ["never", "never is", "does never", "no"], 0, "אחרי be."),
      gap("I have ___ seen him there.", ["often", "seen often", "been often", "often to"], 0, "after have: often seen."),
    ],
  ),
  lesson(
    "Adverbs that change meaning with position (מיקום משנה משמעות)",
    "only, just, even, almost ממוקמים ליד המילה שהם מתארים: I ate only bread (לא אכלתי דבר אחר). Only I ate bread (אף אחד אחר לא אכל לחם). Even he was surprised. Almost everyone came.",
    [
      pick("Which sentence means: only one person came?", "איזה משפט: רק אדם אחד הגיע?", ["Only I came.", "I only came.", "I came only.", "Came only I."], 0, "only לפני I."),
      gap("___ everyone came to the party.", ["Almost", "Most of", "Nearly of", "Mostly of"], 0, "almost everyone."),
      gap("___ the teacher was surprised by the result.", ["Even", "Ever", "Else", "Yet"], 0, "even = אפילו."),
    ],
  ),
  lesson(
    "Adverbs of degree: quite, rather, fairly and pretty (מידה)",
    "fairly = די (חיובי), quite = די / ממש, rather = יותר מהצפוי (לרוב שלילי), pretty = די (לא רשמי). The film was rather long. It was a fairly good book. אחרי quite אפשר a: quite a long way.",
    [
      gap("The film was ___ long; I got bored.", ["rather", "much", "enough", "a little of"], 0, "rather = יותר מהצפוי."),
      gap("It was a ___ good book, but not great.", ["fairly", "rather of", "much", "very of"], 0, "fairly = די."),
      gap("We walked ___ a long way.", ["quite", "fairly", "pretty", "rather of"], 0, "quite a long way."),
    ],
  ),
  lesson(
    "Sentence adverbs (תארי פועל למשפט)",
    "unfortunately, fortunately, obviously, apparently, surprisingly, clearly מתייחסים לכל המשפט ובאים בתחילתו, עם פסיק: Unfortunately, the flight was canceled. Apparently, he left early.",
    [
      gap("___, the flight was canceled.", ["Unfortunately", "Unfortunate", "Unhappy", "Unlucky"], 0, "תואר פועל למשפט."),
      gap("___, he left early; nobody saw him go.", ["Apparently", "Apparent", "Appears", "Appearing"], 0, "apparently = כנראה."),
      gap("___, nobody was hurt in the accident.", ["Fortunately", "Fortunate", "Fortune", "Fortunes"], 0, "fortunately."),
    ],
  ),
  lesson(
    "Review: adverbs (חזרה: תארי פועל)",
    "סיכום: מיקום תדירות, only / even ליד המילה, מידה, ותארי פועל למשפט. מיקום שונה יכול לשנות את המשמעות.",
    [
      gap("He is ___ on time; he is very reliable.", ["always", "always to", "never of", "ever"], 0, "always."),
      gap("It was ___ a difficult exam.", ["quite", "very of", "much", "too of"], 0, "quite a difficult exam."),
      gap("___, the road was closed, so we turned back.", ["Obviously", "Obvious", "Clear", "Clearer"], 0, "obviously."),
    ],
  ),

  // --- Week 29: contrast and concession ---------------------------------------
  lesson(
    "Although, though and even though (למרות ש)",
    "although / though / even though + משפט: Although it rained, we went out. even though חזק יותר. though גם בסוף משפט: It was cheap. I didn't buy it, though. אחריהם לא באה but.",
    [
      gap("___ it rained, we went out.", ["Although", "Despite", "However", "But"], 0, "although + משפט."),
      gap("___ though he was tired, he kept working.", ["Even", "Ever", "Else", "Yet"], 0, "even though."),
      gap("It was cheap. I didn't buy it, ___.", ["though", "despite", "although", "but"], 0, "though בסוף משפט."),
    ],
  ),
  lesson(
    "Despite and in spite of (למרות)",
    "despite / in spite of + שם עצם או ing: Despite the rain, we went out. In spite of being tired, he kept going. אפשר גם despite the fact that + משפט.",
    [
      gap("___ the rain, we went out.", ["Despite", "Although", "However", "Even though"], 0, "despite + שם."),
      gap("In ___ of being tired, he kept going.", ["spite", "despite", "case", "fact"], 0, "in spite of."),
      gap("Despite the ___ that he was ill, he came.", ["fact", "case", "point", "thing"], 0, "despite the fact that."),
    ],
  ),
  lesson(
    "However, nevertheless and on the other hand (אולם)",
    "however, nevertheless, nonetheless, on the other hand פותחים משפט ומבטאים ניגוד: The plan is risky. However, it could work. הם באים אחרי נקודה או נקודה פסיק, עם פסיק אחריהם.",
    [
      gap("The plan is risky. ___, it could work.", ["However", "Although", "Despite", "Because"], 0, "However = אולם."),
      gap("It was expensive. ___, we bought it.", ["Nevertheless", "Because", "Although", "Despite"], 0, "nevertheless."),
      gap("The job pays well. On the other ___, it is stressful.", ["hand", "side", "way", "time"], 0, "on the other hand."),
    ],
  ),
  lesson(
    "While, whereas and but (בעוד ש)",
    "while / whereas מנגידים שני דברים: Some people prefer cities, whereas others like villages. He is quiet, while his sister is loud. but ו-yet פשוטים יותר. תואר + as + נושא: Tired as he was, he kept going.",
    [
      gap("Some people like cities, ___ others like villages.", ["whereas", "despite", "so", "because"], 0, "whereas = בעוד ש."),
      gap("He is quiet, ___ his sister is very loud.", ["while", "unless", "during", "despite"], 0, "while = בעוד ש."),
      gap("Tired ___ he was, he kept going.", ["as", "so", "than", "like"], 0, "Tired as he was."),
    ],
  ),
  lesson(
    "Review: contrast (חזרה: ניגוד)",
    "סיכום: although + משפט, despite + שם / ing, however בתחילת משפט, whereas / while להשוואה. אל תשלבו although ו-but באותו משפט.",
    [
      pick("Which sentence is correct?", "איזה משפט נכון?", ["Although it was late, we kept working.", "Although it was late, but we kept working.", "Despite it was late, we kept working.", "In spite it was late, we kept working."], 0, "although בלי but."),
      gap("___ his age, he runs every day.", ["Despite", "Although", "Even though", "While"], 0, "despite + שם."),
      gap("The first test was easy; ___, the second was hard.", ["however", "although", "despite", "because"], 0, "however."),
    ],
  ),

  // --- Week 30: cause, result and purpose -------------------------------------
  lesson(
    "Because, since, as and for (כי)",
    "because הכי נפוץ, since / as כשהסיבה ידועה: Since it was late, we left. for רשמי וספרותי: He was tired, for he had worked all day. because of / due to / + שם.",
    [
      gap("___ it was late, we went home to bed.", ["Since", "Despite", "Because of", "However"], 0, "since = מכיוון ש."),
      gap("The match was canceled ___ of the weather.", ["because", "due", "since", "as"], 0, "because of."),
      gap("He was tired, ___ he had worked all day.", ["for", "of", "so", "about"], 0, "for = כי (רשמי)."),
    ],
  ),
  lesson(
    "Therefore, consequently and as a result (לכן)",
    "therefore, consequently, as a result, thus, hence מציינים תוצאה: Prices rose. As a result, fewer people bought cars. Therefore, the company lost money. הם באים בתחילת משפט, עם פסיק.",
    [
      gap("Prices rose. As a ___, fewer people bought cars.", ["result", "reason", "cause", "result of"], 0, "as a result."),
      gap("He did not train. ___, he lost the race.", ["Consequently", "Although", "Despite", "Since"], 0, "consequently = כתוצאה."),
      gap("The shop was closed; ___, we went home.", ["therefore", "although", "because", "despite"], 0, "therefore = לכן."),
    ],
  ),
  lesson(
    "So … that and such … that (כל כך ש)",
    "so + תואר + that: The film was so long that I fell asleep. such + (תואר) + שם + that: It was such a long film that I fell asleep. so much / so many + that.",
    [
      gap("The film was ___ long that I fell asleep.", ["so", "such", "too", "very of"], 0, "so + תואר."),
      gap("It was ___ a long film that I fell asleep.", ["such", "so", "too", "very"], 0, "such a + שם."),
      gap("There were so ___ people that we could not move.", ["many", "much", "more", "most"], 0, "so many people."),
    ],
  ),
  lesson(
    "Purpose: in order to, so that and lest (מטרה)",
    "to / in order to / so as to + פועל; so that + משפט: I left early so that I wouldn't be late. אחרי so that מודל: can / could / will / would. for + ing לתפקיד כללי: This tool is for cutting.",
    [
      gap("I left early so ___ I wouldn't be late.", ["that", "to", "for", "as"], 0, "so that + משפט."),
      gap("She spoke slowly ___ order to be understood.", ["in", "for", "of", "at"], 0, "in order to."),
      gap("This tool is ___ cutting wood.", ["for", "to", "so", "in"], 0, "for + ing."),
    ],
  ),
  lesson(
    "Review: cause, result and purpose (חזרה)",
    "סיכום: because / since / as לסיבה; therefore / as a result לתוצאה; so … that / such … that לדרגה; to / so that למטרה. התאימו את מילת הקישור למשלב.",
    [
      gap("___ the heavy rain, the match was canceled.", ["Because of", "Because", "Although", "As"], 0, "because of + שם."),
      gap("It was ___ a hot day that we stayed inside.", ["such", "so", "too", "very"], 0, "such a hot day."),
      gap("We saved money so ___ we could travel.", ["that", "to", "for", "in"], 0, "so that we could."),
    ],
  ),

  // --- Week 31: addition, sequence and summary --------------------------------
  lesson(
    "Addition: moreover, furthermore and besides (בנוסף)",
    "moreover, in addition, besides, what is more מוסיפים נקודה חזקה: The plan is cheap. Moreover, it is fast. in addition to + שם / ing.",
    [
      gap("The plan is cheap. ___, it is fast.", ["Moreover", "Despite", "Although", "Unless"], 0, "Moreover = יתרה מזו."),
      gap("In ___ to his salary, he gets a bonus.", ["addition", "adding", "add", "added"], 0, "in addition to."),
      gap("I'm too tired. ___, it is late.", ["Besides", "Despite", "Although", "Whereas"], 0, "besides = חוץ מזה."),
    ],
  ),
  lesson(
    "Sequence: first, then and finally (רצף)",
    "firstly, secondly, next, then, after that, finally, lastly מסדרים רעיונות או שלבים: First, open the box. Next, check the parts. Finally, press the button. at first = בהתחלה.",
    [
      gap("___, open the box. Next, check the parts.", ["First", "Finally", "Lastly", "Next"], 0, "First."),
      gap("You are nearly done. ___, press the button and wait.", ["Finally", "Firstly", "At first", "In first"], 0, "Finally."),
      gap("At ___, I did not like the job; now I love it.", ["first", "end", "last of", "once of"], 0, "at first."),
    ],
  ),
  lesson(
    "Giving examples (לתת דוגמאות)",
    "for example, for instance, such as, like, in particular, namely: Many animals, such as dogs, are friendly. Some fruits, for example apples, are cheap. in particular = במיוחד.",
    [
      gap("Many fruits, ___ apples, are cheap.", ["such as", "so as", "as such", "like of"], 0, "such as."),
      gap("I like sports, in ___ swimming.", ["particular", "special", "single", "mind"], 0, "in particular."),
      gap("Some jobs, for ___, need a degree.", ["example", "idea", "case", "cases"], 0, "for example."),
    ],
  ),
  lesson(
    "Summing up (לסכם)",
    "in conclusion, to sum up, in short, in general, all in all מסכמים: In short, the plan failed. In general, the results were good. כך מסיימים חיבור או מצגת.",
    [
      gap("___ sum up, the plan was a success.", ["To", "For", "In", "At"], 0, "to sum up."),
      gap("___, the results were good.", ["In general", "In generally", "Generals", "Generally of"], 0, "in general = בסך הכול."),
      gap("In ___, the idea is simple and cheap.", ["short", "long", "small", "end of"], 0, "in short."),
    ],
  ),
  lesson(
    "Review: linking words (חזרה: מילות קישור)",
    "סיכום: תוספת, רצף, דוגמאות וסיכום. מילות קישור טובות עוזרות לקורא לעקוב אחרי הרעיונות, אבל אל תכתבו יותר מדי מהן.",
    [
      gap("The idea is good. ___, the plan has one problem.", ["However", "Moreover", "Besides", "For example"], 0, "ניגוד."),
      gap("Finally, ___ the end of the test, hand in your paper.", ["at", "on", "to", "by of"], 0, "at the end of."),
      gap("Some animals, ___ ducks, like water.", ["such as", "so as", "like of", "for"], 0, "such as."),
    ],
  ),

  // --- Week 32: hedging and stance --------------------------------------------
  lesson(
    "Hedging verbs and adverbs (ריכוך בפעלים ובתארי פועל)",
    "כדי לא לקבוע בביטחון מלא: This suggests that…, It seems that…, The results may indicate…, perhaps, possibly, probably, generally. מתאים לכתיבה אקדמית.",
    [
      gap("The results ___ that the method works.", ["suggest", "suggests", "say of", "insist"], 0, "suggest = ריכוך."),
      gap("This is ___ the best solution.", ["probably", "probable", "certainly of", "definitely of"], 0, "probably = ריכוך."),
      gap("It ___ that prices will fall.", ["seems", "knows", "looks", "says to"], 0, "It seems that."),
    ],
  ),
  lesson(
    "Expressing opinion (להביע דעה)",
    "In my opinion, From my point of view, I would argue that, As far as I am concerned, It seems to me that. כדי להישמע מנומס: I tend to think that…",
    [
      gap("In my ___, the plan is too expensive.", ["opinion", "think", "view of", "mind of"], 0, "in my opinion."),
      gap("As far as I am ___, the idea is good.", ["concerned", "concern", "concerning of", "worried"], 0, "as far as I am concerned."),
      gap("I would ___ that the plan is a mistake.", ["argue", "fight", "say of", "speak"], 0, "I would argue that."),
    ],
  ),
  lesson(
    "Agreeing and disagreeing politely (להסכים ולהתנגד בנימוס)",
    "הסכמה: I completely agree, That's a good point. הסתייגות: I see what you mean, but…, I'm afraid I can't agree, That may be true, however… כך מתנגדים בלי להעליב.",
    [
      gap("I see what you ___, but I disagree.", ["mean", "say of", "tell", "think of"], 0, "I see what you mean, but."),
      gap("I'm ___ I can't agree with you.", ["afraid", "worried", "scared of", "sorry of"], 0, "I'm afraid I can't agree."),
      gap("That is a good ___, but there is another side.", ["point", "pointing", "pointed", "points of"], 0, "a good point."),
    ],
  ),
  lesson(
    "Stance adverbs and attitude (עמדה)",
    "תארים ותארי פועל מביעים עמדה: surprisingly, sadly, luckily, clearly, honestly. Honestly, I think it is a mistake. Luckily, nobody was hurt. הם מראים מה אנחנו חושבים.",
    [
      gap("___, I think it is a mistake.", ["Honestly", "Honest", "Honestly of", "Honesty"], 0, "honestly."),
      gap("___, nobody was hurt.", ["Luckily", "Lucky", "Luck", "Lucks"], 0, "luckily."),
      gap("___, the result was a surprise to everyone.", ["Clearly", "Clear", "Clearer", "Clears"], 0, "clearly."),
    ],
  ),
  lesson(
    "Review: hedging and stance (חזרה: ריכוך ועמדה)",
    "סיכום: ריכוך (suggest, seem, probably), הבעת דעה (in my opinion, I would argue) והסתייגות מנומסת (I see what you mean, but). שימוש נכון מראה כתיבה בוגרת.",
    [
      gap("The study ___ that sleep matters.", ["suggests", "suggest", "says of", "insist"], 0, "suggests = ריכוך."),
      gap("I'm afraid I can't ___ with you.", ["agree", "agrees", "agreed", "agreeing"], 0, "can't agree."),
      gap("To my ___, the plan is risky.", ["mind", "think", "idea of", "view of"], 0, "to my mind."),
    ],
  ),

  // --- Week 33: register, formal and informal ---------------------------------
  lesson(
    "Formal and informal verbs (פעלים רשמיים ולא רשמיים)",
    "ברשמי: purchase, request, inform, require, attend, assist. בלא רשמי: buy, ask, tell, need, go to, help. בחרו לפי הקורא: מכתב רשמי או הודעה לחבר.",
    [
      pick("Which verb is more formal?", "איזה פועל רשמי יותר?", ["purchase", "buy", "get", "pick up"], 0, "purchase = רשמי."),
      gap("We would like to ___ you of the change.", ["inform", "tell off", "say", "get"], 0, "inform = רשמי."),
      gap("Please ___ the meeting on Friday.", ["attend", "go to to", "turn up of", "show off"], 0, "attend."),
    ],
  ),
  lesson(
    "Contractions and full forms (קיצורים)",
    "בדיבור וכתיבה לא רשמית: don't, can't, it's. בכתיבה רשמית: do not, it is. הקפידו על סגנון אחד לאורך הטקסט.",
    [
      pick("Which sentence is more formal?", "איזה משפט רשמי יותר?", ["We do not accept late work.", "We don't take late stuff.", "We don't accept late work.", "We can't take late work."], 0, "ללא קיצורים."),
      gap("I ___ not able to attend the meeting.", ["am", "are", "is", "be"], 0, "I am not able to."),
      gap("It ___ not possible to refund the money.", ["is", "are", "am", "be"], 0, "It is not possible."),
    ],
  ),
  lesson(
    "Polite and formal requests in writing (בקשות בכתב)",
    "במייל רשמי: I would be grateful if you could…, Could you please let me know…, I am writing to ask about… הימנעו מ-Can you give me…? אם אינכם מכירים את הנמען.",
    [
      gap("I would be ___ if you could send the report.", ["grateful", "thank", "thankful of", "happy of"], 0, "I would be grateful if."),
      gap("I am ___ to ask about the job.", ["writing", "write", "wrote", "written"], 0, "I am writing to."),
      gap("Could you please ___ me know the date?", ["let", "make", "say", "tell to"], 0, "let me know."),
    ],
  ),
  lesson(
    "Idioms and slang: when to avoid (ניבים וסלנג)",
    "ניבים כמו a piece of cake או it's raining cats and dogs מתאימים לדיבור. בכתיבה אקדמית עדיפה שפה ישירה: The task was easy, ולא The task was a piece of cake.",
    [
      pick("Which sentence is better in a formal report?", "איזה משפט מתאים לדוח רשמי?", ["The task was easy.", "The task was a piece of cake.", "The task was a breeze.", "The task was super easy."], 0, "שפה ישירה."),
      gap("Informal: kids. Formal: ___.", ["children", "kids", "babies", "boys"], 0, "children."),
      gap("Informal: a lot of. Formal: a great ___ of.", ["deal", "much", "many", "pile"], 0, "a great deal of."),
    ],
  ),
  lesson(
    "Review: register (חזרה: משלב)",
    "לפני שכותבים שאלו: למי זה מיועד? אם הנמען לא מוכר או הכתיבה רשמית, השתמשו בפעלים רשמיים, בלי קיצורים ובלי ניבים.",
    [
      gap("Informal: ask for. Formal: ___.", ["request", "ask", "want", "need"], 0, "request."),
      gap("Informal: get. Formal: ___.", ["obtain", "gets", "got", "catch"], 0, "obtain."),
      gap("We ___ to inform you that the office is closed.", ["regret", "like", "enjoy", "mind"], 0, "We regret to inform you."),
    ],
  ),

  // --- Week 34: collocations 1, verbs and nouns --------------------------------
  lesson(
    "Make and do (make ו-do)",
    "make: make a decision, make a mistake, make progress, make an effort, make money. do: do homework, do business, do research, do damage, do the cleaning. הצירופים צריך לזכור.",
    [
      gap("Everyone can ___ a mistake.", ["make", "do", "take", "have"], 0, "make a mistake."),
      gap("She is ___ research on sleep.", ["doing", "making", "taking", "having"], 0, "do research."),
      gap("We have ___ great progress this year.", ["made", "done", "taken", "had"], 0, "make progress."),
    ],
  ),
  lesson(
    "Take, give and have (take, give ו-have)",
    "take: take a break, take a risk, take advantage of, take place. give: give advice, give a speech, give an answer. have: have a look, have a chat, have a rest. take place = להתקיים.",
    [
      gap("The meeting will ___ place on Friday.", ["take", "make", "do", "give"], 0, "take place."),
      gap("Let's ___ a short break.", ["take", "do", "give", "put"], 0, "take a break."),
      gap("She ___ a speech at the end.", ["gave", "did", "made of", "took"], 0, "give a speech."),
    ],
  ),
  lesson(
    "Verb + noun in work and business (בעסקים)",
    "meet a deadline, run a business, reach a goal, hold a meeting, sign a contract, raise a question, solve a problem, pay attention. כל צירוף נלמד כיחידה.",
    [
      gap("We must ___ the deadline.", ["meet", "do", "reach of", "hit up"], 0, "meet a deadline."),
      gap("He ___ a small business.", ["runs", "does", "goes", "walks"], 0, "run a business."),
      gap("They will ___ a contract tomorrow.", ["sign", "do", "write down of", "give up"], 0, "sign a contract."),
    ],
  ),
  lesson(
    "Verb + noun with feelings and thinking (רגשות וחשיבה)",
    "express an opinion, hold a belief, reach a conclusion, draw attention to, raise money, pay a compliment, show interest, lose track of time, keep a secret. They reached a conclusion.",
    [
      gap("They finally ___ a conclusion.", ["reached", "made up", "did", "gave"], 0, "reach a conclusion."),
      gap("She likes to ___ a secret.", ["keep", "hold in", "do", "make"], 0, "keep a secret."),
      gap("The group will ___ money for the school.", ["raise", "rise", "pick", "put"], 0, "raise money."),
    ],
  ),
  lesson(
    "Review: verb and noun collocations (חזרה: צירופי פועל ושם)",
    "השתמשו בצירופים נכונים: make a decision (לא do a decision), take a risk (לא make a risk), reach a conclusion. כשיש ספק, בדקו במילון.",
    [
      gap("We must ___ a decision soon.", ["make", "do", "take of", "put"], 0, "make a decision."),
      gap("It is time to ___ a risk.", ["take", "make", "do", "give"], 0, "take a risk."),
      gap("She paid close ___ to the details.", ["attention", "care of", "look", "mind"], 0, "pay attention."),
    ],
  ),

  // --- Week 35: collocations 2, adjectives and adverbs ------------------------
  lesson(
    "Adjective + noun collocations (תואר + שם)",
    "heavy rain (לא strong rain), strong coffee, deep sleep, fast food, high hopes, big problem, bitter disappointment, close friend. לא כל תואר דומה מתאים, ולכן כדאי ללמוד את הצירוף כיחידה.",
    [
      gap("We had ___ rain all day.", ["heavy", "strong", "big", "high"], 0, "heavy rain."),
      gap("I need a cup of ___ coffee.", ["strong", "heavy", "high", "big"], 0, "strong coffee."),
      gap("He is a very ___ friend of mine.", ["close", "near of", "tight", "deep"], 0, "close friend."),
    ],
  ),
  lesson(
    "Adverb + adjective collocations (תואר פועל + תואר)",
    "deeply grateful, highly successful, completely wrong, fully aware, bitterly cold, painfully slow, perfectly clear, extremely hard. במקום very אפשר להשתמש בתואר פועל חזק ומדויק יותר.",
    [
      gap("She is ___ aware of the risks.", ["fully", "much", "high", "heavy"], 0, "fully aware."),
      gap("It was a ___ successful project.", ["highly", "deeply", "strongly", "much"], 0, "highly successful."),
      gap("The line moved ___ slowly.", ["painfully", "highly", "fully", "deeply"], 0, "painfully slow."),
    ],
  ),
  lesson(
    "Adverb + verb collocations (תואר פועל + פועל)",
    "strongly recommend, deeply regret, closely follow, fully understand, seriously consider, highly doubt. I strongly recommend this book.",
    [
      gap("I ___ recommend this book.", ["strongly", "highly of", "much", "heavy"], 0, "strongly recommend."),
      gap("They ___ believe in the project.", ["really", "high", "heavy", "large"], 0, "really believe."),
      gap("Please ___ consider my offer.", ["seriously", "serious", "hardly", "mainly of"], 0, "seriously consider."),
    ],
  ),
  lesson(
    "Strong adjectives (תארים חזקים)",
    "תארים חזקים כמו huge, tiny, terrible, wonderful, fascinating, exhausted לא באים עם very: very huge שגוי. נאמר absolutely huge, really tiny, completely exhausted.",
    [
      gap("The room was ___ huge.", ["absolutely", "very", "more", "so of"], 0, "absolutely huge."),
      gap("I was ___ exhausted after the trip.", ["completely", "very", "more", "much"], 0, "completely exhausted."),
      gap("The view was ___ wonderful.", ["really", "very much", "more", "quite of"], 0, "really wonderful."),
    ],
  ),
  lesson(
    "Review: collocations 2 (חזרה: צירופים 2)",
    "תארים ותארי פועל באים בזוגות קבועים. כשלומדים מילה, למדו איתה שותפים טבעיים. זה משפר שפה ומשמעות.",
    [
      gap("There was ___ traffic this morning.", ["heavy", "strong", "big", "high"], 0, "heavy traffic."),
      gap("She was ___ grateful for the help.", ["deeply", "highly", "very much", "much"], 0, "deeply grateful."),
      gap("It is a ___ important decision.", ["highly", "deeply of", "strongly", "much"], 0, "highly important."),
    ],
  ),

  // --- Week 36: idioms and fixed expressions ----------------------------------
  lesson(
    "Idioms with body parts (ניבים עם איברי גוף)",
    "keep an eye on = לשמור על, give someone a hand = לעזור, cost an arm and a leg = יקר מאוד, pull someone's leg = לעבוד על מישהו בצחוק, off the top of my head = מהזיכרון. She gave me a hand.",
    [
      gap("Could you keep an ___ on my bag?", ["eye", "arm", "hand", "foot"], 0, "keep an eye on."),
      gap("That car must have cost an arm and a ___.", ["leg", "hand", "eye", "foot"], 0, "an arm and a leg."),
      gap("Don't believe him; he is pulling your ___.", ["leg", "arm", "head", "hand"], 0, "pull someone's leg."),
    ],
  ),
  lesson(
    "Idioms about time and money (זמן וכסף)",
    "in the long run = לטווח ארוך, once in a blue moon = לעיתים נדירות, time is money, break the bank = לבזבז הרבה, save for a rainy day = לחסוך לעת צרה, on the spot = מיד.",
    [
      gap("Once in a blue ___, we eat out.", ["moon", "sun", "year", "day"], 0, "once in a blue moon."),
      gap("In the long ___, saving is wise.", ["run", "walk", "way", "time"], 0, "in the long run."),
      gap("It won't break the ___; it's cheap.", ["bank", "table", "wallet of", "shop"], 0, "break the bank."),
    ],
  ),
  lesson(
    "Idioms about difficulty and success (קושי והצלחה)",
    "a piece of cake = קל מאוד, hit the nail on the head = לקלוע בול, in the same boat = באותה סירה, back to square one = חזרה להתחלה, the last straw = הטיפה האחרונה.",
    [
      gap("The test was a piece of ___.", ["cake", "bread", "milk", "fruit"], 0, "a piece of cake."),
      gap("You hit the nail on the ___.", ["head", "hand", "wall", "foot"], 0, "hit the nail on the head."),
      gap("Nobody has any money this month; we are all in the same ___.", ["boat", "plate", "ship of", "train"], 0, "in the same boat."),
    ],
  ),
  lesson(
    "Fixed pairs and expressions (זוגות קבועים)",
    "יש זוגות שהסדר שלהם קבוע: black and white, salt and pepper, ups and downs, more or less, sooner or later, here and there, now and then. הסדר כמעט לא משתנה.",
    [
      gap("Sooner or ___, you must decide.", ["later", "never", "after", "last"], 0, "sooner or later."),
      gap("Life has its ups and ___.", ["downs", "ins", "outs", "lows"], 0, "ups and downs."),
      gap("It is more or ___ finished.", ["less", "most", "fewer", "much"], 0, "more or less."),
    ],
  ),
  lesson(
    "Review: idioms (חזרה: ניבים)",
    "ניבים מוסיפים צבע, אבל אל תפריזו. למדו אותם בהקשר, בדקו את המשמעות והשתמשו בהם בדיבור לא רשמי.",
    [
      gap("It rains once in a blue ___ here.", ["moon", "day", "year of", "week"], 0, "once in a blue moon."),
      gap("Back to square ___: we must start again.", ["one", "two", "first", "last"], 0, "back to square one."),
      gap("That was the last ___; I quit.", ["straw", "stick", "hair", "leaf"], 0, "the last straw."),
    ],
  ),

  // --- Week 37: word formation, prefixes and suffixes -------------------------
  lesson(
    "Negative prefixes (תחיליות שלילה)",
    "תחילית הופכת את המשמעות: unhappy, unfair, dislike, disagree, impossible, incorrect, illegal. כך נוצרת המילה ההפוכה, וצריך לזכור איזו תחילית מתאימה לכל מילה.",
    [
      gap("There is far too much work, so it is ___ to finish it today.", ["impossible", "possible", "likely", "easy"], 0, "impossible = לא אפשרי."),
      gap("Driving without a license is against the law; it is ___.", ["illegal", "legal", "normal", "common"], 0, "illegal = לא חוקי."),
      gap("No, that is wrong. I ___ with your opinion.", ["disagree", "agree", "think", "believe"], 0, "disagree."),
    ],
  ),
  lesson(
    "Other prefixes (תחיליות נוספות)",
    "עוד התחלות נפוצות: האותיות re בתחילת המילה = שוב או בחזרה (repeat, return), ו-over = יותר מדי (overweight). כך אפשר להבין מילים חדשות.",
    [
      gap("I did not hear you. Please ___ the answer.", ["repeat","overweight","prepare","cooperate"], 0, "repeat = לומר שוב."),
      gap("The box is ___ and I am not able to lift it.", ["overweight", "light", "small", "empty"], 0, "overweight = כבד מדי."),
      gap("Both teams will ___ and finish the work together.", ["cooperate", "compete", "cooperation", "cooperative"], 0, "cooperate = לשתף פעולה."),
    ],
  ),
  lesson(
    "Noun suffixes (סופיות של שמות עצם)",
    "הסופית יוצרת שם עצם: friend → friendship, child → childhood, agree → agreement, happy → happiness, able → ability, act → action, different → difference.",
    [
      gap("Their ___ lasted for many years.", ["friendship", "friend", "friendly", "friends"], 0, "friend + ship."),
      gap("They reached an ___ after a long talk.", ["agreement", "agree", "agreed", "agreeing"], 0, "agree + ment."),
      gap("She enjoyed her ___ in a small village.", ["childhood", "child", "children", "childish"], 0, "child + hood."),
    ],
  ),
  lesson(
    "Adjective and verb suffixes (סופיות של תארים ופעלים)",
    "תארים: help → helpful, care → careful, fame → famous, act → active. בתואר כמו helpful הסופית פירושה \"מלא ב-\". פעלים: wide → widen.",
    [
      gap("The map was very ___; we found the way easily.", ["helpful", "helping", "helper", "helped"], 0, "helpful = מועיל."),
      gap("Please be ___ with the glass.", ["careful", "care", "caring", "cared"], 0, "careful = זהיר."),
      gap("They want to ___ the road because traffic is heavy.", ["widen", "wide", "width", "widely"], 0, "wide + en = להרחיב."),
    ],
  ),
  lesson(
    "Review: prefixes and suffixes (חזרה: תחיליות וסופיות)",
    "כשרואים מילה חדשה, חלקו אותה: תחילית, שורש וסופית. כך אפשר לנחש את המשמעות ואת סוג המילה (שם עצם, תואר או פועל).",
    [
      gap("He gave a clear ___ of the problem.", ["explanation", "explain", "explained", "explaining"], 0, "explain → explanation."),
      gap("She is a very ___ person who always thinks of others.", ["thoughtful", "thinking", "thought", "thinks"], 0, "thoughtful = מתחשב."),
      gap("I made a ___ and took the wrong bus.", ["mistake", "mistakes", "mistaking", "mistaked"], 0, "make a mistake."),
    ],
  ),

  // --- Week 38: word formation, conversion and compounds -----------------------
  lesson(
    "Conversion: same word, different class (המרה)",
    "מילים רבות הן גם שם עצם וגם פועל: a look / to look, a walk / to walk, a visit / to visit, a plan / to plan. המקום במשפט מראה את סוג המילה.",
    [
      pick("In which sentence is 'walk' a noun?", "באיזה משפט walk הוא שם עצם?", ["We went for a walk.", "We walk to school.", "They walk fast.", "I will walk home."], 0, "a walk = שם עצם."),
      pick("In which sentence is 'plan' a verb?", "באיזה משפט plan הוא פועל?", ["We plan to leave early.", "That is a good plan.", "The plan is ready.", "She has a plan."], 0, "plan to = פועל."),
      gap("Can I have a ___ at your phone?", ["look", "looked", "looking", "looks"], 0, "have a look."),
    ],
  ),
  lesson(
    "Compound nouns (שמות עצם מורכבים)",
    "שם עצם מורכב: a toothbrush, a sunrise, a bus stop, a living room, a washing machine. לפעמים מילה אחת, לפעמים שתיים. בודקים במילון.",
    [
      gap("We waited at the bus ___.", ["stop", "stopping", "stopped", "stops"], 0, "bus stop."),
      gap("The washing ___ is broken.", ["machine", "machines", "machined", "machining"], 0, "washing machine."),
      gap("We sat in the living ___.", ["room", "rooms", "rooming", "roomed"], 0, "living room."),
    ],
  ),
  lesson(
    "Compound adjectives (תארים מורכבים)",
    "תואר מורכב עם מקף: a well-known actor, a part-time job, a long-term plan, a two-year contract. השם אחרי מספר בלי s: a two-year contract.",
    [
      gap("She is a ___ actor.", ["well-known", "good-known", "known-well", "well-knowing"], 0, "well-known."),
      gap("He found a ___ job at the cafe.", ["part-time", "time-part", "part-times", "parting-time"], 0, "part-time."),
      gap("They signed a ___ contract.", ["two-year", "two-years", "years-two", "two year's"], 0, "two-year."),
    ],
  ),
  lesson(
    "Nouns from phrasal verbs (שם עצם מפועל עם מילית)",
    "מפעלים עם מילית נבנים שמות עצם: set back → a setback, come out → outcome. הדגש במילה הראשונה.",
    [
      gap("The ___ of the vote was a surprise.", ["outcome", "come out", "coming out", "came out"], 0, "come out → outcome."),
      gap("The ___ of the game was a surprise.", ["outcome", "income", "outside", "output"], 0, "outcome = תוצאה."),
      gap("Losing the first game was a big ___.", ["setback", "set", "back", "setting"], 0, "setback = נסיגה."),
    ],
  ),
  lesson(
    "Review: word formation (חזרה: בניית מילים)",
    "בנו מילים בשלושה כלים: תחיליות וסופיות, המרה בין סוגים ומילים מורכבות. כל כלי מרחיב את אוצר המילים בלי ללמוד מילה חדשה לגמרי.",
    [
      gap("It was a ___ decision.", ["well-planned", "plan-well", "well-plan", "planning-well"], 0, "well-planned."),
      gap("We took a ___ at the end of the trip.", ["break", "breaking", "broke", "broken"], 0, "take a break."),
      gap("The ___ of the test was good.", ["result", "resulting", "resulted", "results"], 0, "result."),
    ],
  ),

  // --- Week 39: ellipsis and substitution --------------------------------------
  lesson(
    "Ellipsis after and, but and or (השמטה אחרי and ו-but)",
    "אפשר להשמיט מילים שחוזרות: She opened the door and (she) walked in. He can sing but (he) can't dance. We bought apples and (we bought) oranges. ההשמטה מקצרת ומחליקה.",
    [
      gap("She opened the door and ___ in.", ["walked", "she was walk", "to walk it", "walking it to"], 0, "השמטת הנושא."),
      gap("He can sing but ___ dance.", ["can't", "he can't to", "can him", "doesn't to"], 0, "השמטת הנושא."),
      gap("I like tea and he ___ coffee.", ["likes", "like", "does likes", "is like"], 0, "likes = שומרים על הפועל."),
    ],
  ),
  lesson(
    "Substitution: do so, one and ones (החלפה)",
    "במקום לחזור על מילה: I need a pen. Do you have one? These shoes are old; I need new ones. do so = לעשות את זה: He asked me to wait, and I did so. so אחרי think / hope: I think so. I hope not.",
    [
      gap("I need a pen. Do you have ___?", ["one", "it", "ones", "any of"], 0, "one = pen."),
      gap("These shoes are old; I need new ___.", ["ones", "one", "it", "them of"], 0, "ones = shoes."),
      gap("“Will it rain?” “I think ___.”", ["so", "it", "yes of", "that"], 0, "I think so."),
    ],
  ),
  lesson(
    "Short answers and tags (תשובות קצרות)",
    "תשובות קצרות בלי להחזיר את כל המשפט: “Can you swim?” “Yes, I can.” “Have you finished?” “Not yet.” “Do you mind?” “Not at all.” אפשר גם לדלג: “Coffee?” “Yes, please.”",
    [
      gap("“Have you finished?” “___ yet.”", ["Not", "No", "Never of", "Don't"], 0, "Not yet."),
      gap("“Do you mind?” “___ at all.”", ["Not", "No of", "Never", "None"], 0, "Not at all."),
      gap("“Can she drive?” “Yes, she ___.”", ["can", "is", "does", "has"], 0, "Yes, she can."),
    ],
  ),
  lesson(
    "Leaving out the verb after to, and that (השמטת הפועל אחרי to והשמטת that)",
    "אפשר להשמיט את הפועל אחרי want to / would like to כשהפעולה ברורה, אבל to נשאר: “Are you coming?” “I'd love to.” אפשר להשמיט that: I think (that) he is right. He said (that) he would come.",
    [
      gap("“Are you coming?” “I'd love ___.”", ["to", "it", "so to", "for"], 0, "I'd love to."),
      gap("I think ___ he is right.", ["that", "what", "who", "where of"], 0, "that אפשרי."),
      gap("He said he ___ come.", ["would", "will to", "can to", "is"], 0, "דיווח."),
    ],
  ),
  lesson(
    "Review: ellipsis and substitution (חזרה)",
    "השמטה והחלפה מונעות חזרות: and / but, one / ones, do so, I think so, ו-to לבד. אבל וודאו שהמשפט נשאר ברור.",
    [
      gap("“Did he pass?” “I hope ___.”", ["so", "it", "yes", "that of"], 0, "I hope so."),
      gap("I lost my bag; I must buy a new ___.", ["one", "it", "ones", "any"], 0, "a new one."),
      gap("He promised to call and ___.", ["did", "done", "doing it", "does"], 0, "השמטה."),
    ],
  ),

  // --- Week 40: questions, tags and rhetorical devices ------------------------
  lesson(
    "Question tags (שאלות זנב)",
    "משפט חיובי + זנב שלילי ולהפך: You are tired, aren't you? She can't swim, can she? I am late, aren't I? Let's go, shall we? Open the door, will you? אינטונציה עולה = שאלה אמיתית.",
    [
      gap("You are tired, ___ you?", ["aren't", "don't", "isn't", "are"], 0, "are → aren't."),
      gap("She can't swim, ___ she?", ["can", "can't", "does", "is"], 0, "שלילי → חיובי."),
      gap("I am late, ___ I?", ["aren't", "am not", "isn't", "don't"], 0, "I am → aren't I."),
    ],
  ),
  lesson(
    "Indirect questions (שאלות עקיפות)",
    "לשאלה מנומסת: Could you tell me where the station is? Do you know what time it starts? I wonder if she is coming. סדר רגיל, בלי do: where the station is, ולא where is the station.",
    [
      gap("Could you tell me where the station ___?", ["is", "is it", "does", "are it"], 0, "סדר רגיל."),
      gap("Do you know what time it ___?", ["starts", "does start", "start", "is start"], 0, "סדר רגיל."),
      gap("I wonder ___ she is coming.", ["if", "that", "what", "do"], 0, "I wonder if."),
    ],
  ),
  lesson(
    "Negative questions and rhetorical questions (שאלות שליליות ורטוריות)",
    "שאלה שלילית מבטאת הפתעה או ציפייה: Don't you like it? Isn't it strange? שאלה רטורית לא מחכה לתשובה: Who knows? What is the point? Who cares? How many times do I have to say it?",
    [
      gap("___ you like the food?", ["Don't", "Not", "Haven't", "Isn't"], 0, "Don't you like it?"),
      gap("What is the ___ of arguing?", ["point", "pointing", "pointed", "pointless"], 0, "What is the point?"),
      gap("___ you think it is strange?", ["Don't", "Not", "Aren't", "Isn't"], 0, "Don't you think."),
    ],
  ),
  lesson(
    "Rhetorical devices (כלים רטוריים)",
    "בכתיבה משכנעת: חזרה (We will fight, we will win), רשימת שלושה (fast, cheap and easy), ניגוד (not only … but also), שאלה רטורית. מבנה משולש נשמע ברור וזכיר.",
    [
      gap("It is fast, cheap ___ easy.", ["and", "but", "so", "or"], 0, "רשימת שלושה."),
      gap("We will try, we will learn, ___ we will win.", ["and", "but", "then of", "for"], 0, "חזרה."),
      gap("Who ___ if we fail?", ["cares", "care", "caring", "cared of"], 0, "who cares?"),
    ],
  ),
  lesson(
    "Review: questions and devices (חזרה: שאלות וכלים)",
    "שאלות זנב מבקשות אישור, שאלות עקיפות מנומסות, שאלות רטוריות משכנעות. בחרו לפי המטרה: לשאול, לבקש בנימוס או להשפיע.",
    [
      gap("It is a nice day, ___ it?", ["isn't", "is", "doesn't", "wasn't"], 0, "isn't it."),
      gap("Do you know ___ she lives?", ["where", "where does", "where is", "does where"], 0, "סדר רגיל."),
      gap("Let's start now, ___ we?", ["shall", "will", "do", "can"], 0, "Let's … shall we?"),
    ],
  ),

  // --- Week 41: final review ---------------------------------------------------
  lesson(
    "Final review: tenses and the passive (חזרה: זמנים וסביל)",
    "חזרה על זמנים ועל סביל: בדקו את מילת הזמן, את מי עושה ומי מקבל. סביל = be + צורה שלישית, בכל זמן.",
    [
      gap("By the time we arrived, the show ___.", ["had started", "started", "starts", "has started"], 0, "עבר מושלם."),
      gap("The bridge ___ built in 1950.", ["was", "is", "has", "were"], 0, "סביל בעבר."),
      gap("She ___ here since 2010.", ["has worked", "worked", "works", "is working"], 0, "since: הווה מושלם."),
    ],
  ),
  lesson(
    "Final review: conditionals and modals (חזרה: תנאים ומודלים)",
    "חזרה: תנאי שני ושלישי, wish, must have / can't have, should have. בחרו את הזמן לפי המציאות: אמיתי, דמיוני בהווה או בעבר.",
    [
      gap("If I ___ you, I would apply for the job.", ["were", "am", "was to", "will be"], 0, "תנאי שני."),
      gap("If she had left earlier, she ___ the train.", ["would have caught", "would catch", "will catch", "caught"], 0, "תנאי שלישי."),
      gap("He ___ have forgotten; he never forgets.", ["can't", "must", "should", "might"], 0, "כמעט בטוח שלא."),
    ],
  ),
  lesson(
    "Final review: structures (חזרה: מבנים)",
    "חזרה: היפוך, משפטי it ו-what, משפטי זיקה ופסוקיות עם ing. אלה מבנים שמראים רמה גבוהה בכתיבה.",
    [
      gap("Never ___ I seen such a view.", ["have", "I have", "had to", "did"], 0, "היפוך."),
      gap("___ the report, she went home.", ["Having finished", "Finishing it", "Finish", "Finished to"], 0, "פסוקית מושלמת."),
      gap("It was my sister ___ found the answer.", ["who", "which", "what", "whom"], 0, "משפט it."),
    ],
  ),
  lesson(
    "Final review: reporting and verb patterns (חזרה: דיווח ופעלים)",
    "חזרה: פעלי דיווח, ing או to, פעלים עם מילית וסביל לדיווח. כל פועל דורש מבנה משלו, ולכן כדאי ללמוד אותו בצירוף.",
    [
      gap("She suggested ___ by train.", ["going", "to go", "go", "went"], 0, "suggest + ing."),
      gap("He is said ___ very rich.", ["to be", "being", "be", "is"], 0, "is said to be."),
      gap("They congratulated him ___ winning.", ["on", "for", "at", "to"], 0, "congratulate on."),
    ],
  ),
  lesson(
    "Final review: style and register (חזרה: סגנון)",
    "חזרה: מילות קישור, ריכוך, צירופים, ניבים ומשלב. כשכותבים: בחרו משלב, קשרו רעיונות, רככו טענות והשתמשו בצירופים טבעיים.",
    [
      gap("The plan is risky; ___, it could work.", ["however", "although", "despite", "because"], 0, "ניגוד."),
      gap("The results ___ that the method works.", ["suggest", "suggests", "say of", "insist"], 0, "ריכוך."),
      gap("We must ___ a decision by Friday.", ["make", "do", "give", "put"], 0, "make a decision."),
    ],
  ),
];
