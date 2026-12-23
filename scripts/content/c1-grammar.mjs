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
      gap("He ___ complaining about the noise!", ["is always", "always is", "does always", "has always"], 0, "always עם הווה ממושך מבטא ביקורת."),
      gap("I ___ that this is a mistake.", ["believe", "am believing", "have believed", "was believe"], 0, "believe הוא פועל מצב ולכן בהווה פשוט."),
    ],
  ),
  lesson(
    "Past simple, past continuous and used to (עבר: שלוש צורות)",
    "עבר פשוט מתאר אירוע שהסתיים, עבר ממושך מתאר רקע (I was walking home when it started to rain), ו-used to / would מתארים הרגלים בעבר. would לא בא עם פעלי מצב: I used to live there, לא I would live there.",
    [
      gap("I ___ home when it started to rain.", ["was walking", "walked", "have walked", "am walking"], 0, "פעולת רקע שנקטעה: עבר ממושך."),
      gap("We ___ live in a small village when I was a child.", ["used to", "would to", "use to", "were use to"], 0, "פועל מצב בעבר: used to."),
      gap("Every summer, we ___ swim in the lake.", ["would", "were", "have", "had to"], 0, "הרגל חוזר בעבר: would."),
    ],
  ),
  lesson(
    "Present perfect: result, experience and duration (הווה מושלם)",
    "הווה מושלם מחבר עבר להווה. תוצאה: She has lost her keys. חוויה: I have never seen snow. משך: We have lived here since 2015. עם זמן מסוים בעבר (yesterday, in 2019) משתמשים בעבר פשוט.",
    [
      gap("We ___ here since 2015.", ["have lived", "lived", "live", "are living"], 0, "since עם משך עד עכשיו: הווה מושלם."),
      gap("I ___ never ___ snow in my life.", ["have / seen", "had / seen", "did / see", "am / seeing"], 0, "חוויה עד עכשיו: have never seen."),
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
      gap("If you heat ice, it ___.", ["melts", "will melt", "would melt", "melted"], 0, "עובדה כללית: הווה פשוט."),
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
      gap("If I ___ so shy, I would have spoken to him.", ["weren't", "hadn't been", "am not", "won't be"], 0, "תכונה כללית: weren't."),
    ],
  ),
  lesson(
    "Wish and if only (משאלות)",
    "wish + עבר פשוט: משאלה על ההווה (I wish I lived near the sea). wish + עבר מושלם: חרטה על העבר (I wish I had listened). wish + would: תסכול מהתנהגות של אחרים (I wish you would stop talking).",
    [
      gap("I wish I ___ near the sea.", ["lived", "live", "had lived", "would live"], 0, "משאלה על ההווה: עבר פשוט."),
      gap("I wish I ___ her advice last year.", ["had followed", "followed", "would follow", "follow"], 0, "חרטה על העבר: עבר מושלם."),
      gap("I wish you ___ stop interrupting me.", ["would", "did", "had", "will"], 0, "תסכול מהתנהגות: wish + would."),
    ],
  ),
  lesson(
    "It's time, would rather and suppose (זמן, העדפה והנחה)",
    "It's time + עבר פשוט: הגיע הזמן (It's time we left). would rather + עבר פשוט: העדפה לגבי אחר (I'd rather you stayed). Suppose / what if + עבר: מצב דמיוני (Suppose you lost your job).",
    [
      gap("It's time we ___ home.", ["went", "go", "will go", "had gone"], 0, "it's time + עבר פשוט."),
      gap("I'd rather you ___ here.", ["stayed", "stay", "will stay", "staying"], 0, "העדפה לגבי אדם אחר: עבר פשוט."),
      gap("What if you ___ your job tomorrow?", ["lost", "lose", "will lose", "had lost"], 0, "מצב דמיוני: עבר פשוט."),
    ],
  ),
  lesson(
    "Conditions with unless, provided and as long as (תנאים מיוחדים)",
    "unless = if not: We won't go unless it stops raining. provided that / as long as / so long as מציבים תנאי: You can borrow it as long as you return it. אחרי כולם משתמשים בהווה לעתיד.",
    [
      gap("We won't go ___ it stops raining.", ["unless", "if", "although", "while"], 0, "unless = if not."),
      gap("You can borrow it ___ you return it tomorrow.", ["as long as", "although", "unless", "even if"], 0, "תנאי: as long as."),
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
      gap("___ she here, she would agree with us.", ["Were", "Was", "Had", "Did"], 0, "Were she here = If she were here."),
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
      gap("Here ___ it comes.", ["it", "does", "is", "did"], 0, "עם כינוי אין היפוך: Here it comes."),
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
    "משפט what מדגיש את מה שבא אחרי is: What I need is a long holiday. What surprised me was his calm. אפשר גם להפוך: A long holiday is what I need.",
    [
      gap("___ I need is a long holiday.", ["What", "That", "Which", "It"], 0, "What I need is."),
      gap("What surprised me ___ his calm.", ["was", "were", "did", "had"], 0, "What surprised me was."),
      gap("A long holiday is ___ I need.", ["what", "that", "which", "who"], 0, "אפשר להפוך: is what I need."),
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
    "אפשר להדגיש מקום וזמן: It was in this room that the decision was made. It was not until midnight that the lights came back. not until + היפוך אינו חובה אחרי It was.",
    [
      gap("It was in this room ___ the decision was made.", ["that", "what", "who", "where it"], 0, "It was in this room that."),
      gap("It was not until midnight ___ the lights came back.", ["that", "when", "what", "which"], 0, "It was not until … that."),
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
      gap("She ___ warn us about the risk.", ["did", "had", "was", "does"], 0, "did warn: היא באמת הזהירה."),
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
      gap("Never ___ she lied to me.", ["had", "has", "she had", "was"], 0, "Never had she lied."),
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
      gap("We ___ offered a better deal.", ["were", "was", "had", "did"], 0, "We were offered."),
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
      gap("This problem ___ solved soon.", ["will be", "will have", "is being", "has"], 0, "עתיד סביל: will be solved."),
      gap("I had my phone ___.", ["repaired", "repair", "repairing", "to repair"], 0, "have + מושא + צורה שלישית."),
    ],
  ),

  // --- Week 8: the subjunctive and formal should -----------------------------
  lesson(
    "Verbs of demand and suggestion (פעלי דרישה והמלצה)",
    "אחרי פעלים של דרישה והמלצה (demand, insist, suggest, recommend, propose) ואחרי ביטויים כמו it is essential, משתמשים בצורת הבסיס גם בגוף שלישי: The manager insisted that he leave. It is vital that she be present.",
    [
      gap("The manager insisted that he ___ immediately.", ["leave", "leaves", "left", "will leaves"], 0, "אחרי insist: צורת בסיס."),
      gap("It is vital that she ___ present.", ["be", "is", "was", "being"], 0, "it is vital that she be."),
      gap("They recommended that he ___ a doctor.", ["see", "sees", "saw", "seen"], 0, "recommended that he see."),
    ],
  ),
  lesson(
    "Should as an alternative (should כחלופה)",
    "באנגלית בריטית אפשר להשתמש ב-should במקום: The manager insisted that he should leave. Suggest ו-recommend עם should או צורת בסיס. אחרי suggest אפשר גם צורת ing: She suggested leaving early.",
    [
      gap("The teacher suggested that we ___ read more.", ["should", "shall to", "would to", "must to"], 0, "suggested that we should read."),
      gap("She suggested ___ early.", ["leaving", "to leave", "leave", "left"], 0, "suggest + צורת ing."),
      gap("It is important that everyone ___ the rules.", ["follow", "follows", "followed", "following"], 0, "it is important that: צורת בסיס."),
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
      gap("He talks as if he ___ everything.", ["knew", "knows", "will know", "has known"], 0, "דמיוני בהווה: עבר."),
      gap("She looked as though she ___ a ghost.", ["had seen", "sees", "saw it", "has seen"], 0, "עבר דמיוני: עבר מושלם."),
      gap("It looks as if it ___ rain soon.", ["is going to", "went to", "had to", "was to"], 0, "אם סביר: is going to."),
    ],
  ),
  lesson(
    "Review: formal and hypothetical forms (חזרה: צורות רשמיות)",
    "סיכום: צורת בסיס אחרי דרישה והמלצה, should בבריטית, ביטויים קבועים, as if עם עבר, ו-were בתנאי רשמי. בכתיבה רשמית הצורות האלה מראות שליטה.",
    [
      gap("The judge demanded that the witness ___ the truth.", ["tell", "tells", "told", "telling"], 0, "demand that: צורת בסיס."),
      gap("If I ___ you, I would accept the offer.", ["were", "was", "am", "had been"], 0, "if I were you."),
      gap("He behaves as though he ___ the owner.", ["were", "is", "has been", "will be"], 0, "as though + were."),
    ],
  ),

  // --- Week 9: participle clauses --------------------------------------------
  lesson(
    "Present participle clauses (ing בתחילת משפט)",
    "פסוקית עם ing מקצרת משפט ויש לה אותו נושא כמו המשפט הראשי: Walking home, I met an old friend. Feeling tired, she went to bed. הנושא של הפסוקית הוא הנושא של המשפט.",
    [
      gap("___ home, I met an old friend.", ["Walking", "Walked", "To walk", "Walk"], 0, "פעולה בו זמנית: Walking."),
      gap("___ tired, she went to bed early.", ["Feeling", "Felt", "Feel", "To feel"], 0, "Feeling tired: סיבה."),
      gap("___ the news, he called his mother.", ["Hearing", "Heard", "Hear", "To hear"], 0, "Hearing the news."),
    ],
  ),
  lesson(
    "Perfect participle clauses (having + צורה שלישית)",
    "having + צורה שלישית מראה שהפעולה קדמה לפעולה הראשית: Having finished the report, she went home. Not having eaten all day, he was very hungry. שלילה: not לפני having.",
    [
      gap("___ the report, she went home.", ["Having finished", "Finishing", "Finished to", "Have finished"], 0, "פעולה שקדמה: Having finished."),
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
      gap("Although ___, he kept working.", ["tired", "tiring", "tire", "to tire"], 0, "although + תואר."),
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
    "אפשר לקצר פסוקית כשאין שינוי נושא: When asked, he refused (= When he was asked). Once finished, the room was cleaned. If necessary, call me. Where possible, use public transport.",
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
      gap("He isn't answering. He ___ be at work.", ["must", "can't", "shouldn't", "won't"], 0, "כמעט בטוח: must."),
      gap("She left an hour ago. She ___ be home yet.", ["can't", "must", "should to", "has"], 0, "כמעט בטוח שלא: can't."),
      gap("The sky is dark. It ___ rain later.", ["might", "can't", "mustn't", "won't"], 0, "אפשרות: might."),
    ],
  ),
  lesson(
    "Deduction about the past (הסקה על העבר)",
    "must have + צורה שלישית: בטוח שקרה. can't have: בטוח שלא קרה. might / may / could have: אולי קרה. The road is wet. It must have rained. He can't have known about it.",
    [
      gap("The road is wet. It ___ rained.", ["must have", "can't have", "should to", "must"], 0, "הסקה על העבר: must have."),
      gap("He ___ known about it. He looked shocked.", ["can't have", "must have", "should be", "will have"], 0, "בטוח שלא ידע: can't have."),
      gap("She isn't here. She ___ have missed the train.", ["might", "can", "will", "shall"], 0, "אפשרות בעבר: might have."),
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
    "בחרו לפי הביטחון שלכם: must (בטוח), can't (בטוח שלא), might (אולי). לעבר הוסיפו have + צורה שלישית. should have ו-needn't have מבקרים פעולה שנעשתה.",
    [
      gap("The lights are on. They ___ be at home.", ["must", "can't", "needn't", "won't"], 0, "ביטחון גבוה."),
      gap("She ___ have taken my keys. They are in her bag.", ["must", "can't", "needn't", "wouldn't"], 0, "המפתחות אצלה: must have taken."),
      gap("You ___ have told me earlier.", ["should", "can't", "needn't", "might to"], 0, "should have told: ביקורת."),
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
      gap("It ___ be better to wait a little.", ["might", "must", "shall", "can't"], 0, "ריכוך: might."),
      gap("I ___ say that it is too early to decide.", ["would", "will", "shall", "do"], 0, "I would say: ריכוך."),
      gap("You may ___ to check the numbers again.", ["want", "wish for", "need of", "ask"], 0, "You may want to."),
    ],
  ),
  lesson(
    "Seem, appear and tend (נראה ונוטה)",
    "פעלים כמו seem, appear, tend ו-happen מרככים טענה: The plan seems to work. Prices tend to rise in summer. It appears that nobody noticed. אין אחריהם אל ing בדרך כלל, אלא to + פועל.",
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
      gap("___ you mind closing the window?", ["Would", "Do", "Are", "Will to"], 0, "Would you mind."),
      gap("Prices ___ to rise in the summer.", ["tend", "tends", "tending", "tended to"], 0, "tend to rise."),
      gap("The meeting is ___ to start late.", ["likely", "possibly", "probably to", "maybe"], 0, "be likely to."),
    ],
  ),

  // --- Week 13: the future, advanced forms ------------------------------------
  lesson(
    "Will, going to and the present continuous (שלוש צורות עתיד)",
    "will להחלטה ברגע הדיבור ולחיזוי; going to לתוכנית או לחיזוי לפי סימנים (Look at those clouds! It's going to rain); הווה ממושך לסידור קבוע: We are meeting at six.",
    [
      gap("Look at those clouds! It ___ rain.", ["is going to", "will to", "is to", "would"], 0, "סימנים ברורים: going to."),
      gap("We ___ at six tomorrow.", ["are meeting", "will meet to", "meet to", "going meet"], 0, "סידור קבוע: הווה ממושך."),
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
      gap("The president ___ to visit the city next week.", ["is", "has", "does", "will to"], 0, "be to: תוכנית רשמית."),
      gap("Hurry up! The film is ___ to start.", ["about", "going", "due to", "likely"], 0, "be about to."),
      gap("The train is ___ at six.", ["due", "about", "likely to", "going"], 0, "be due at six."),
    ],
  ),
  lesson(
    "Future in time clauses (עתיד במשפטי זמן)",
    "אחרי when, as soon as, until, before, after ו-once לא משתמשים ב-will: I will call you when I arrive. She will leave as soon as the rain stops. אפשר גם הווה מושלם: Once you have finished, let me know.",
    [
      gap("I will call you when I ___.", ["arrive", "will arrive", "arrived", "am arriving to"], 0, "אחרי when: הווה."),
      gap("She will leave as soon as the rain ___.", ["stops", "will stop", "stopped", "is stop"], 0, "as soon as + הווה."),
      gap("Once you ___ finished, let me know.", ["have", "will have", "are", "had to"], 0, "Once you have finished."),
    ],
  ),
  lesson(
    "Review: talking about the future (חזרה: עתיד)",
    "סיכום: will, going to, הווה ממושך, עתיד ממושך ומושלם, be to ו-be about to. בחרו לפי הסיטואציה: החלטה, תוכנית, סימנים או סידור רשמי.",
    [
      gap("I think it ___ rain tomorrow.", ["will", "is going", "is raining", "would to"], 0, "חיזוי אישי: will."),
      gap("By the end of the year, I ___ saved enough.", ["will have", "will be", "have been", "am"], 0, "עד סוף השנה: will have saved."),
      gap("Don't go yet! The show is ___ to begin.", ["about", "due", "likely", "going"], 0, "be about to."),
    ],
  ),
];
