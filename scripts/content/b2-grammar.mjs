// The B2 grammar syllabus: one lesson per learning day, five a week.
//
// It follows the A1, A2 and B1 syllabi (a1-grammar.mjs, a2-grammar.mjs,
// b1-grammar.mjs) in shape and rules. The app shows `lessons[courseDay]` (see
// src/utils/course.ts), so lesson N here is what a B2 learner meets on their Nth
// finished day. Every learner-visible English word is an A1, A2, B1 or B2 card word
// or a starter word (`node scripts/check-curated.mjs B2 --lessons` checks it), so
// each lesson can be shown in order.
//
// Each lesson: a Hebrew explanation with English examples, then 3 questions.
// The 41 weekly foci are listed below, and every week has its five lessons. The
// B2 course has 206 days; the last day keeps the generated rotation.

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
export const B2_GRAMMAR_WEEKS = [
  { week: 1, title: "Review: perfect tenses", titleHe: "חזרה: זמני perfect" },
  { week: 2, title: "Review: conditionals", titleHe: "חזרה: משפטי תנאי" },
  { week: 3, title: "Mixed conditionals", titleHe: "תנאים מעורבים" },
  { week: 4, title: "Conditions without if", titleHe: "תנאים בלי if" },
  { week: 5, title: "Wishes and preferences", titleHe: "משאלות והעדפות" },
  { week: 6, title: "Future forms and the future perfect continuous", titleHe: "דרכים לדבר על העתיד" },
  { week: 7, title: "Narrative tenses, used to and would", titleHe: "זמני סיפור, used to ו-would" },
  { week: 8, title: "The passive in all tenses", titleHe: "סביל בכל הזמנים" },
  { week: 9, title: "Passive reporting structures and causatives", titleHe: "סביל בדיווח ו-causatives" },
  { week: 10, title: "The passive with infinitives and gerunds", titleHe: "סביל עם infinitive ו-gerund" },
  { week: 11, title: "Reported speech: statements", titleHe: "דיבור עקיף: משפטים" },
  { week: 12, title: "Reported speech: questions and orders", titleHe: "דיבור עקיף: שאלות ופקודות" },
  { week: 13, title: "Reporting verbs", titleHe: "פעלי דיווח" },
  { week: 14, title: "Modals of deduction in the present", titleHe: "מודלים של הסקה בהווה" },
  { week: 15, title: "Modals of deduction in the past", titleHe: "מודלים של הסקה בעבר" },
  { week: 16, title: "Obligation, permission and ability", titleHe: "חובה, רשות ויכולת" },
  { week: 17, title: "Modals for criticism, regret and politeness", titleHe: "מודלים לביקורת, חרטה ונימוס" },
  { week: 18, title: "Relative clauses review", titleHe: "חזרה: משפטי זיקה" },
  { week: 19, title: "Reduced relative clauses", titleHe: "משפטי זיקה מקוצרים" },
  { week: 20, title: "Relative pronouns: what, whatever, whoever", titleHe: "what, whatever, whoever" },
  { week: 21, title: "Gerunds and infinitives 1", titleHe: "gerund ו-infinitive 1" },
  { week: 22, title: "Gerunds and infinitives 2", titleHe: "gerund ו-infinitive 2" },
  { week: 23, title: "Verbs with an object and a verb form", titleHe: "פועל, מושא וצורת פועל" },
  { week: 24, title: "Participle clauses", titleHe: "משפטי participle" },
  { week: 25, title: "Articles and determiners", titleHe: "תווית ידיעה ומילות ציון" },
  { week: 26, title: "Quantifiers and quantity phrases", titleHe: "מילות כמות" },
  { week: 27, title: "Comparatives and superlatives", titleHe: "השוואה ודרגת על" },
  { week: 28, title: "Adjectives: order and strength", titleHe: "תארים: סדר ועוצמה" },
  { week: 29, title: "Adverbs: position and meaning", titleHe: "תוארי פועל: מיקום ומשמעות" },
  { week: 30, title: "Emphasis with split sentences", titleHe: "הדגשה במשפטי הפרדה" },
  { week: 31, title: "Inversion after negative adverbs", titleHe: "היפוך אחרי מילים שליליות" },
  { week: 32, title: "Linking: contrast and concession", titleHe: "קישור: ניגוד והתפשרות" },
  { week: 33, title: "Linking: cause, result and purpose", titleHe: "קישור: סיבה, תוצאה ומטרה" },
  { week: 34, title: "Linking: time, addition and order", titleHe: "קישור: זמן, תוספת וסדר" },
  { week: 35, title: "Phrasal verbs 1", titleHe: "פעלים מורכבים 1" },
  { week: 36, title: "Phrasal verbs 2", titleHe: "פעלים מורכבים 2" },
  { week: 37, title: "Dependent prepositions", titleHe: "מילות יחס תלויות" },
  { week: 38, title: "Word formation", titleHe: "יצירת מילים" },
  { week: 39, title: "Question forms and tags", titleHe: "שאלות ו-tags" },
  { week: 40, title: "Ellipsis and substitution", titleHe: "השמטה והחלפה" },
  { week: 41, title: "Final review", titleHe: "חזרה סופית" },
];

export const B2_GRAMMAR = [
  // --- Week 1: review of the perfect tenses -----------------------------------
  lesson(
    "Present perfect: experience and result (חוויה ותוצאה)",
    "הווה מושלם (have/has + צורה שלישית) מחבר את העבר להווה: חוויה בלי זמן מסוים (I have visited three countries) או תוצאה שרואים עכשיו (She has lost her keys, so she can't get in). עם זמן מסוים בעבר משתמשים בעבר פשוט: I visited the museum in 2019.",
    [
      gap("I ___ three countries so far.", ["have visited", "visited", "was visiting", "had visited"], 0, "so far מחבר לעכשיו, לכן הווה מושלם."),
      gap("She ___ her keys, so she can't get in.", ["has lost", "had lost", "was losing", "loses"], 0, "התוצאה קיימת עכשיו: הווה מושלם."),
      gap("We ___ to the beach in 2019.", ["went", "have been", "have gone", "had been"], 0, "in 2019 הוא זמן מסוים, לכן עבר פשוט."),
    ],
  ),
  lesson(
    "Present perfect continuous: duration (משך זמן)",
    "הווה מושלם ממושך (have/has been + ing) מדגיש משך או פעולה שנמשכת עד עכשיו: I have been working here for ten years. הוא גם מסביר מצב נוכחי: Your eyes are red. Have you been crying?",
    [
      gap("I ___ here for ten years, and I still love it.", ["have been working", "work", "am working", "had worked"], 0, "משך עד עכשיו עם for: הווה מושלם ממושך."),
      gap("She is tired because she ___ all day.", ["has been studying", "study", "studying", "had studied"], 0, "הפעולה הארוכה מסבירה את העייפות עכשיו."),
      gap("How long ___ you been waiting?", ["have", "did", "are", "do"], 0, "How long have you been waiting?"),
    ],
  ),
  lesson(
    "Past perfect: the earlier past (העבר המוקדם)",
    "עבר מושלם (had + צורה שלישית) מתאר פעולה שהתרחשה לפני פעולה אחרת בעבר: When I arrived, the train had left. הפעולה המאוחרת בעבר פשוט, והמוקדמת בעבר מושלם.",
    [
      gap("When we got to the station, the platform was empty because the train ___.", ["had left", "leaves", "has left", "is leaving"], 0, "הרכבת עזבה לפני שהגענו: עבר מושלם."),
      gap("He told me that he ___ the report already.", ["had finished", "finishes", "finish", "finishing"], 0, "הדיווח בעבר, והסיום קודם: had finished."),
      gap("After she ___ dinner, she went for a walk.", ["had eaten", "eats", "has eaten", "eating"], 0, "after + פעולה מוקדמת: had eaten."),
    ],
  ),
  lesson(
    "Time words with perfect tenses (מילות זמן)",
    "מילות זמן עוזרות לבחור: already, yet, just, ever, never, so far (הווה מושלם); for ו-since למשך; by the time ו-before (עבר מושלם): By the time we arrived, the show had started.",
    [
      gap("By the time we arrived, the show ___.", ["had started", "has started", "starts", "was start"], 0, "by the time בעבר מבקש עבר מושלם."),
      gap("I haven't finished the report ___.", ["yet", "already", "ever", "since"], 0, "בשלילה בסוף המשפט: yet."),
      gap("They have lived here ___ 2015.", ["since", "for", "during", "ago"], 0, "since + נקודת זמן."),
    ],
  ),
  lesson(
    "Review: which perfect tense? (איזה זמן מושלם)",
    "סיכום: הווה מושלם לחיבור לעכשיו, הווה מושלם ממושך למשך ולפעולה שנמשכת, עבר מושלם לפעולה שקדמה לעבר אחר. שאלו את עצמכם: האם מדובר בעכשיו או בעבר?",
    [
      pick("Which sentence describes an action before another past action?", "איזה משפט מתאר פעולה שקדמה לפעולה אחרת בעבר?", ["She had left before I called.", "She has left before I called.", "She leaves before I called.", "She is leaving before I called."], 0, "had left מתאר מה שקרה קודם."),
      gap("I ___ for two hours and I am still not finished.", ["have been working", "had worked", "am working", "work"], 0, "הפעולה נמשכת עד עכשיו."),
      gap("She ___ never ___ snow before she moved north.", ["had / seen", "has / seen", "was / seeing", "have / saw"], 0, "לפני המעבר בעבר: had never seen."),
    ],
  ),

  // --- Week 2: review of conditionals ----------------------------------------
  lesson(
    "Zero and first conditional (תנאי אפס וראשון)",
    "תנאי אפס מתאר עובדה: If you heat ice, it melts. תנאי ראשון מתאר אפשרות אמיתית בעתיד: If it rains, we will stay home. בחלק של if משתמשים בהווה ולא ב-will.",
    [
      gap("If you heat water to 100 degrees, it ___.", ["boils", "will boiled", "would boil", "boiling"], 0, "עובדה כללית: הווה פשוט."),
      gap("If it rains tomorrow, we ___ at home.", ["will stay", "stayed", "would stay", "stay to"], 0, "אפשרות אמיתית בעתיד: will."),
      gap("If she ___ the test tomorrow, she will get the job.", ["passes", "will pass", "passed", "would pass"], 0, "אחרי if בעתיד משתמשים בהווה פשוט."),
    ],
  ),
  lesson(
    "Second conditional (תנאי שני)",
    "תנאי שני מתאר מצב דמיוני או לא סביר בהווה או בעתיד: If I had more time, I would learn music. בחלק של if עבר פשוט, ובחלק השני would + פועל. עם I/he/she אפשר לומר were: If I were you, I would wait.",
    [
      gap("If I had more money, I ___ a bigger house.", ["would buy", "will buy", "bought", "had bought"], 0, "מצב דמיוני: would + פועל."),
      gap("If I ___ you, I would take the job.", ["were", "am", "will be", "would be"], 0, "If I were you היא צורה קבועה."),
      gap("What would you do if you ___ a lot of money?", ["won", "win", "would win", "have won"], 0, "אחרי if במצב דמיוני: עבר פשוט."),
    ],
  ),
  lesson(
    "Third conditional (תנאי שלישי)",
    "תנאי שלישי מתאר מצב דמיוני בעבר, משהו שלא קרה: If I had known, I would have come. בחלק של if עבר מושלם, ובחלק השני would have + צורה שלישית. הוא מבטא חרטה או ביקורת.",
    [
      gap("If I ___ about the party, I would have come.", ["had known", "knew", "would know", "have known"], 0, "אחרי if על העבר: עבר מושלם."),
      gap("If it hadn't rained yesterday, we ___ to the beach that afternoon.", ["would have gone", "would go", "went", "will go"], 0, "תוצאה דמיונית בעבר: would have gone."),
      gap("She ___ the job if she had applied.", ["would have taken", "would take", "will take", "takes"], 0, "המבנה: would have + צורה שלישית."),
    ],
  ),
  lesson(
    "Unless, as long as, in case (unless, as long as, in case)",
    "unless פירושו if not: I won't go unless you come. as long as פירושו בתנאי ש: You can borrow it as long as you return it. in case פירושו למקרה ש: Take an umbrella in case it rains.",
    [
      gap("I won't go ___ you come with me.", ["unless", "in case", "as long as", "although"], 0, "אלא אם כן: unless."),
      gap("You can use my car ___ you drive carefully.", ["as long as", "unless", "in case", "despite"], 0, "בתנאי ש: as long as."),
      gap("Take a map ___ you get lost.", ["in case", "unless", "as long as", "so"], 0, "למקרה ש: in case."),
    ],
  ),
  lesson(
    "Review: which conditional? (איזה תנאי)",
    "בחרו לפי המציאות: עובדה (0), אפשרות אמיתית בעתיד (first), דמיון בהווה (second), דמיון בעבר (third). If I see him, I will tell him. If I saw him, I would tell him. If I had seen him, I would have told him.",
    [
      pick("Which sentence is about something that did not happen?", "איזה משפט עוסק במשהו שלא קרה?", ["If I had left earlier, I would have caught the bus.", "If I leave earlier, I will catch the bus.", "If I left earlier, I would catch the bus.", "If I leave earlier, I catch the bus."], 0, "תנאי שלישי עוסק בעבר שלא קרה."),
      gap("If he ___ harder, he would pass the exam.", ["studied", "studies", "would study", "will study"], 0, "מצב דמיוני בהווה: עבר פשוט."),
      gap("If we hurry, we ___ the train.", ["will catch", "would catch", "caught", "would have caught"], 0, "אפשרות אמיתית בעתיד: will."),
    ],
  ),

  // --- Week 3: mixed conditionals --------------------------------------------
  lesson(
    "Past condition, present result (תנאי עבר, תוצאה בהווה)",
    "תנאי מעורב מחבר עבר להווה: If I had studied harder, I would have a better job now. בחלק של if עבר מושלם, ובחלק השני would + פועל בצורת הבסיס (לא would have + צורה שלישית), כי התוצאה בהווה. בדוגמה have הוא הפועל עצמו.",
    [
      gap("If I had studied harder, I ___ a better job now.", ["would have", "would have had", "will have", "had"], 0, "התוצאה בהווה: would + פועל."),
      gap("If she had taken the medicine, she ___ better now.", ["would feel", "would have felt", "will feel", "felt"], 0, "now מצביע על הווה."),
      gap("If we ___ earlier, we would be home now.", ["had left", "left", "leave", "would leave"], 0, "הפעולה בעבר: עבר מושלם."),
    ],
  ),
  lesson(
    "Present condition, past result (תנאי הווה, תוצאה בעבר)",
    "כאן המצב קיים בהווה, והתוצאה שייכת לעבר: If I were more careful, I wouldn't have broken the glass. בחלק של if עבר פשוט, ובחלק השני would have + צורה שלישית.",
    [
      gap("If I were more careful, I ___ the glass yesterday.", ["wouldn't have broken", "wouldn't break", "won't break", "hadn't broken"], 0, "התוצאה בעבר: would have + צורה שלישית."),
      gap("If he weren't so shy, he ___ to the party last night.", ["would have come", "would come", "will come", "came"], 0, "המצב כללי, והתוצאה בעבר."),
      gap("If she ___ afraid of dogs, she would have stayed.", ["weren't", "won't be", "isn't", "wouldn't be"], 0, "מצב כללי בהווה: weren't."),
    ],
  ),
  lesson(
    "Mixed conditionals: choose the form (בחירת הצורה)",
    "כדי לבחור, שאלו: מתי המצב ומתי התוצאה? עבר → הווה: had + צורה שלישית, would + פועל. הווה → עבר: עבר פשוט, would have + צורה שלישית.",
    [
      pick("Which sentence has a past condition and a present result?", "איזה משפט מחבר תנאי בעבר לתוצאה בהווה?", ["If I had slept more, I would feel better now.", "If I slept more, I would have felt better.", "If I sleep more, I will feel better.", "If I had slept more, I would have felt better."], 0, "תנאי עבר, תוצאה בהווה."),
      gap("If I weren't so tired, I ___ the movie last night.", ["would have enjoyed", "would enjoy", "will enjoy", "enjoyed"], 0, "תוצאה בעבר: would have enjoyed."),
      gap("If they had listened, they ___ in trouble now.", ["wouldn't be", "wouldn't have been", "won't be", "weren't"], 0, "now: wouldn't be."),
    ],
  ),
  lesson(
    "Should and were to in conditionals (should ו-were to)",
    "בתנאי רשמי אפשר להשתמש ב-should כדי לומר שזה לא סביר: If you should see him, tell him to call me. ב-were to מדברים על אפשרות דמיונית: If the world were to end tomorrow, what would you do?",
    [
      gap("If you ___ see him, please give him this letter.", ["should", "would", "did", "have"], 0, "should מדגיש שזה לא סביר."),
      gap("If the plan ___ to fail, we would try again.", ["were", "was being", "is", "would be"], 0, "If ... were to + פועל."),
      gap("If anyone ___ ask, say that I am busy.", ["should", "shall", "has", "is"], 0, "If anyone should ask: אם מישהו יבקש."),
    ],
  ),
  lesson(
    "Review: mixed conditionals (חזרה)",
    "חזרה: if + had + צורה שלישית → would + פועל (עבר והווה), if + עבר פשוט → would have + צורה שלישית (הווה ועבר). בדקו תמיד מה הזמן של כל חלק.",
    [
      gap("If I had saved money, I ___ rich now.", ["would be", "would have been", "will be", "was"], 0, "התוצאה בהווה."),
      gap("If he were taller, he ___ the team last year.", ["would have joined", "would join", "joins", "joined"], 0, "התוצאה בעבר."),
      pick("Which sentence is correct?", "איזה משפט נכון?", ["If we had left earlier, we would be there now.", "If we left earlier, we would have been there now.", "If we had left earlier, we will be there now.", "If we leave earlier, we would be there now."], 0, "had left + would be."),
    ],
  ),

  // --- Week 4: conditions without if -----------------------------------------
  lesson(
    "Provided that and on condition that (בתנאי ש)",
    "provided (that), providing (that) ו-on condition that דומים ל-if, והם רשמיים יותר: You can go provided that you finish your homework. On condition that קשור לכלל שחייבים לקיים.",
    [
      gap("You may leave early ___ you finish your work.", ["provided that", "unless", "in case", "although"], 0, "בתנאי ש: provided that."),
      gap("They will lend us the money ___ we pay it back in a year.", ["on condition that", "despite", "so that", "although"], 0, "on condition that = בתנאי ש."),
      gap("We will go ___ the weather is good.", ["providing", "unless", "despite", "even"], 0, "providing (that) = בתנאי ש."),
    ],
  ),
  lesson(
    "Suppose and supposing (נניח ש)",
    "suppose ו-supposing פותחים שאלה דמיונית: Suppose you won a million dollars, what would you do? אחריהם אפשר להשתמש בעבר פשוט (דמיון) או בעבר מושלם (עבר שלא קרה). לאפשרות אמיתית משתמשים בהווה פשוט: Supposing it rains tomorrow, what will we do?",
    [
      gap("Suppose you ___ a million dollars, what would you do?", ["won", "winning", "will win", "would win"], 0, "דמיון בהווה: עבר פשוט."),
      gap("Supposing it ___ tomorrow, what shall we do?", ["rains", "rained", "would rain", "had rained"], 0, "אפשרות אמיתית: הווה פשוט."),
      gap("Suppose you had missed the flight, what ___ you have done?", ["would", "will", "did", "do"], 0, "דמיון בעבר: would have done."),
    ],
  ),
  lesson(
    "Otherwise and or else (אחרת)",
    "otherwise ו-or else אומרים מה יקרה אם לא תעשו משהו: Hurry up, otherwise we will miss the bus. Take your coat, or else you will be cold.",
    [
      gap("Hurry up, ___ we will miss the bus.", ["otherwise", "although", "despite", "unless"], 0, "אחרת: otherwise."),
      gap("Leave now, ___ else you will be late.", ["or", "and", "but", "so"], 0, "or else = אחרת."),
      gap("You must wear a helmet; ___, you could be hurt.", ["otherwise", "therefore", "besides", "however"], 0, "otherwise = כי אחרת."),
    ],
  ),
  lesson(
    "Inversion in conditionals (היפוך בתנאי)",
    "בכתיבה רשמית אפשר להשמיט if ולהפוך את הסדר: Had I known, I would have called (= If I had known). Were she here, she would help (= If she were here). Should you need help, call me (= If you should need).",
    [
      gap("___ I known the truth, I would have said something.", ["Had", "If", "Would", "Did"], 0, "Had I known = If I had known."),
      gap("___ she here, she would help us.", ["Were", "Was", "Is", "Had"], 0, "Were she here = If she were here."),
      gap("___ you need help, call me.", ["Should", "Would", "Did", "Had"], 0, "Should you need = If you should need."),
    ],
  ),
  lesson(
    "But for and if it weren't for (אלמלא)",
    "but for ו-if it weren't for (אלמלא) מציינים את הדבר שבלעדיו התוצאה הייתה אחרת: But for your help, I would have failed. If it weren't for the rain, we would go out. אחריהם בא שם עצם.",
    [
      gap("___ your help, I would have failed.", ["But for", "Unless", "In case", "Even"], 0, "אלמלא עזרתך: But for."),
      gap("If it ___ for the rain, we would go out.", ["weren't", "isn't", "hadn't", "won't be"], 0, "If it weren't for = אלמלא."),
      gap("If it hadn't been ___ his advice, I would have made a mistake.", ["for", "of", "with", "by"], 0, "If it hadn't been for."),
    ],
  ),

  // --- Week 5: wishes and preferences ----------------------------------------
  lesson(
    "I wish + past simple (הלוואי על ההווה)",
    "I wish + עבר פשוט מבטא צער על המצב עכשיו: I wish I had a bigger house (אבל אין לי). I wish I could swim. עם be אומרים were: I wish I were taller.",
    [
      gap("I wish I ___ a bigger apartment.", ["had", "have", "would have", "will have"], 0, "צער על ההווה: עבר פשוט."),
      gap("She wishes she ___ play the piano.", ["could", "can", "would", "will"], 0, "I wish I could = הלוואי שיכולתי."),
      gap("I wish I ___ taller.", ["were", "am", "will be", "would be"], 0, "wish + were."),
    ],
  ),
  lesson(
    "I wish + past perfect (הלוואי על העבר)",
    "I wish + had + צורה שלישית מבטא חרטה על העבר: I wish I had studied more. She wishes she hadn't said that. הדבר קרה, ואי אפשר לשנות אותו.",
    [
      gap("I wish I ___ harder when I was at school.", ["had studied", "studied", "would study", "have studied"], 0, "חרטה על העבר: had studied."),
      gap("He wishes he ___ so much money last year.", ["hadn't spent", "didn't spend", "doesn't spend", "wouldn't spend"], 0, "חרטה בשלילה: hadn't spent."),
      gap("They wish they ___ the chance.", ["had taken", "took", "would take", "take"], 0, "had taken."),
    ],
  ),
  lesson(
    "Wish would and if only (wish would ו-if only)",
    "I wish + would מתלונן על משהו מעצבן: I wish he would stop shouting. If only הוא צורה חזקה יותר של wish: If only I had more time! If only it would stop raining!",
    [
      gap("I wish my neighbor ___ turn the music down.", ["would", "will", "did", "had"], 0, "תלונה על התנהגות: wish + would."),
      gap("If only I ___ more time!", ["had", "have", "would have", "will have"], 0, "If only + עבר פשוט."),
      gap("If only you ___ listened to me!", ["had", "would", "did", "have"], 0, "If only + had + צורה שלישית: חרטה."),
    ],
  ),
  lesson(
    "Would rather and had better (would rather ו-had better)",
    "would rather פירושו מעדיף: I would rather stay home. עם נושא אחר אחריו בא עבר פשוט: I would rather you stayed. had better פירושו כדאי לך, עם אזהרה: You had better hurry.",
    [
      gap("I would rather ___ at home tonight.", ["stay", "to stay", "staying", "stayed"], 0, "would rather + פועל בלי to."),
      gap("I would rather you ___ me the truth.", ["told", "tell", "will tell", "telling"], 0, "נושא אחר אחרי would rather: עבר פשוט."),
      gap("You ___ better take an umbrella.", ["had", "would", "should to", "have"], 0, "had better."),
    ],
  ),
  lesson(
    "It's time and it's about time (הגיע הזמן)",
    "אחרי it's time (ש...) משתמשים בעבר פשוט, אבל הכוונה להווה: It's time we left. It's about time you cleaned your room (אתה כבר היית צריך). אפשר גם: It's time to go.",
    [
      gap("It's time we ___ home.", ["went", "go", "will go", "going"], 0, "it's time + עבר פשוט."),
      gap("It's about time you ___ your room.", ["cleaned", "clean", "will clean", "cleaning"], 0, "הגיע הזמן: עבר פשוט."),
      gap("It's time ___ to bed.", ["to go", "go", "going", "went"], 0, "it's time to + פועל."),
    ],
  ),

  // --- Week 6: future forms ---------------------------------------------------
  lesson(
    "Will, going to and the present continuous (will, going to והווה ממושך)",
    "will להחלטה ברגע הדיבור או לניבוי: I'll help you. going to לתוכנית או לדבר שרואים שיקרה: Look at the clouds! It is going to rain. הווה ממושך לסידור שכבר נקבע: I'm meeting my lawyer at five.",
    [
      gap("Look at those clouds! It ___ rain.", ["is going to", "will to", "is going", "does"], 0, "רואים סימנים עכשיו: going to."),
      gap("I ___ my lawyer at five tomorrow. It's arranged.", ["am meeting", "will meeting", "meet to", "have met"], 0, "סידור שכבר נקבע: הווה ממושך."),
      gap("The phone is ringing. I ___ answer it.", ["will", "am going", "am to", "would to"], 0, "החלטה ברגע הדיבור: will."),
    ],
  ),
  lesson(
    "Future continuous and future perfect (עתיד ממושך ועתיד מושלם)",
    "עתיד ממושך (will be + ing) מתאר פעולה שתתרחש בזמן מסוים בעתיד: This time tomorrow, I will be flying. עתיד מושלם (will have + צורה שלישית) מתאר פעולה שתסתיים עד זמן מסוים: By Friday, I will have finished.",
    [
      gap("This time next week, I ___ on a beach.", ["will be sitting", "will have sat", "sit", "am sit"], 0, "פעולה בתהליך בעתיד: עתיד ממושך."),
      gap("By the end of the year, she ___ her degree.", ["will have finished", "will be finishing", "finishes", "finished"], 0, "עד זמן מסוים: עתיד מושלם."),
      gap("Don't call at eight. I ___ dinner.", ["will be having", "will have had", "have", "had"], 0, "בשעה מסוימת הפעולה בתהליך."),
    ],
  ),
  lesson(
    "Future perfect continuous (עתיד מושלם ממושך)",
    "עתיד מושלם ממושך (will have been + ing) מדגיש כמה זמן תימשך פעולה עד נקודה בעתיד: By June, I will have been working here for ten years.",
    [
      gap("By June, I ___ here for ten years.", ["will have been working", "will be working", "have worked", "work"], 0, "משך עד נקודה בעתיד."),
      gap("Next month, they ___ married for twenty years.", ["will have been", "will be being", "are", "have"], 0, "will have been married."),
      gap("By noon, she ___ for six hours.", ["will have been driving", "will drive", "drove", "has driven"], 0, "המשך נסיעה עד הצהריים."),
    ],
  ),
  lesson(
    "Be about to, be due to, be to (עומד ל)",
    "be about to: על סף פעולה (The train is about to leave). be due to: לפי לוח זמנים (The plane is due to land at six). be to: תוכנית רשמית (The president is to visit next week).",
    [
      gap("Hurry up! The movie is ___ to start.", ["about", "will", "near", "must"], 0, "על סף: about to."),
      gap("The plane is ___ to land at six.", ["due", "will", "soon", "must"], 0, "לפי לוח זמנים: due to."),
      gap("The president ___ to visit our school next week.", ["is", "will", "does", "be"], 0, "תוכנית רשמית: is to visit."),
    ],
  ),
  lesson(
    "Time clauses about the future (משפטי זמן בעתיד)",
    "אחרי when, as soon as, before, after, until ו-by the time מדברים על העתיד בהווה פשוט, לא עם will: I will call you when I arrive. We will wait until she comes.",
    [
      gap("I will call you as soon as I ___.", ["arrive", "will arrive", "arrived", "would arrive"], 0, "אחרי as soon as: הווה פשוט."),
      gap("We will wait until she ___ back.", ["comes", "will come", "came", "would come"], 0, "אחרי until: הווה פשוט."),
      gap("By the time you get here, we ___ dinner.", ["will have eaten", "will eat", "ate", "eat"], 0, "המשפט הראשי בעתיד מושלם."),
    ],
  ),

  // --- Week 7: narrative tenses, used to and would ---------------------------
  lesson(
    "Past simple and past continuous (עבר פשוט ועבר ממושך)",
    "עבר ממושך (was/were + ing) נותן רקע או פעולה שנמשכת, ועבר פשוט מתאר אירוע קצר שקטע אותה: I was walking home when I saw an accident. While/when מחברים בין שני הזמנים.",
    [
      gap("I ___ home when I saw an accident.", ["was walking", "walked", "had walked", "am walking"], 0, "רקע ארוך: עבר ממושך."),
      gap("While we were eating, the lights ___ out.", ["went", "were going", "had gone", "go"], 0, "אירוע קצר: עבר פשוט."),
      gap("It ___ when we left the house.", ["was raining", "is raining", "has rained", "rains"], 0, "תיאור הרקע: עבר ממושך."),
    ],
  ),
  lesson(
    "The past perfect in a story (עבר מושלם בסיפור)",
    "בסיפור משתמשים בעבר מושלם כדי לחזור אחורה ולהסביר מה קרה קודם: She was upset because she had lost her bag. אירועי הסיפור הראשיים בעבר פשוט.",
    [
      gap("She was upset because she ___ her bag.", ["had lost", "loses", "has lost", "was losing"], 0, "הסיבה קרתה קודם: עבר מושלם."),
      gap("I opened the door and saw that someone ___ the window.", ["had broken", "break", "has broken", "breaks"], 0, "לפני שפתחתי: עבר מושלם."),
      gap("When he arrived, we ___ already eaten.", ["had", "have", "were", "did"], 0, "had already eaten."),
    ],
  ),
  lesson(
    "Past perfect continuous (עבר מושלם ממושך)",
    "עבר מושלם ממושך (had been + ing) מתאר פעולה ממושכת שהתרחשה לפני רגע מסוים בעבר, ולעיתים מסביר מה רואים באותו רגע: His eyes were red because he had been crying. We had been waiting for an hour when the bus came.",
    [
      gap("His eyes were red because he ___ crying.", ["had been", "has been", "had", "is"], 0, "had been crying."),
      gap("We ___ for an hour when the bus finally came.", ["had been waiting", "were wait", "waited", "have waited"], 0, "המשך לפני האירוע: עבר מושלם ממושך."),
      gap("She was tired because she ___ all night.", ["had been working", "works", "has worked", "was work"], 0, "הפעולה הארוכה הסבירה את העייפות."),
    ],
  ),
  lesson(
    "Used to and would (פעם ו-would)",
    "used to מתאר הרגל או מצב בעבר שכבר לא קיים: I used to live in a small town. would מתאר רק הרגל חוזר, לא מצב: Every summer we would visit my grandmother. אי אפשר לומר I would live in a small town.",
    [
      gap("I ___ live in a small town, but now I live in a big city.", ["used to", "would to", "was use to", "am used to"], 0, "מצב שהסתיים: used to."),
      gap("Every summer we ___ visit my grandmother.", ["would", "were use", "had", "are used"], 0, "הרגל חוזר: would."),
      pick("Which sentence is wrong?", "איזה משפט שגוי?", ["I would have a bike when I was ten.", "I used to have a bike when I was ten.", "We would go swimming every day.", "He used to be shy."], 0, "would לא משמש למצב (have a bike)."),
    ],
  ),
  lesson(
    "Be used to and get used to (להיות רגיל)",
    "be used to + ing פירושו רגיל ל: I am used to getting up early. get used to פירושו להתרגל: It was hard, but I got used to the cold. שימו לב: אחרי to בא שם עצם או ing.",
    [
      gap("I am used to ___ up early.", ["getting", "get", "got", "gets"], 0, "be used to + ing."),
      gap("She is slowly getting used to ___ in a big city.", ["living", "live", "lived", "lives"], 0, "get used to + ing."),
      gap("After a few weeks, I ___ used to the noise.", ["got", "get", "getting", "gets"], 0, "התרגלתי: got used to."),
    ],
  ),

  // --- Week 8: the passive in all tenses -------------------------------------
  lesson(
    "Passive: present and past (סביל בהווה ובעבר)",
    "סביל בנוי מ-be + צורה שלישית. בהווה: The room is cleaned every day. בעבר: The window was broken last night. משתמשים בסביל כשהפעולה חשובה יותר מהעושה.",
    [
      gap("The rooms ___ cleaned every morning.", ["are", "is", "be", "have"], 0, "רבים בהווה: are cleaned."),
      gap("The window ___ broken last night.", ["was", "were", "is", "has"], 0, "יחיד בעבר: was broken."),
      gap("Where ___ these shoes made?", ["are", "do", "does", "have"], 0, "שאלה בסביל: Where are ... made?"),
    ],
  ),
  lesson(
    "Passive: perfect tenses (סביל בזמנים מושלמים)",
    "בהווה מושלם: has/have been + צורה שלישית (The report has been finished). בעבר מושלם: had been + צורה שלישית (The letter had been sent before I arrived).",
    [
      gap("The report ___ finished, so we can start.", ["has been", "have been", "was being", "were"], 0, "has been finished."),
      gap("The tickets ___ already been sold when we arrived.", ["had", "have", "were", "are"], 0, "had already been sold."),
      gap("Many houses ___ built in this area recently.", ["have been", "has been", "is being", "are been"], 0, "have been built."),
    ],
  ),
  lesson(
    "Passive: future and modals (סביל בעתיד ועם מודלים)",
    "בעתיד: will be + צורה שלישית (The results will be announced tomorrow). עם מודלים: can/must/should be + צורה שלישית (This must be done today). בעבר עם מודל: should have been done.",
    [
      gap("The results ___ announced tomorrow.", ["will be", "will", "are be", "have"], 0, "will be announced."),
      gap("This work must ___ finished today.", ["be", "been", "being", "is"], 0, "must be finished."),
      gap("The mistake should ___ noticed earlier.", ["have been", "be", "been", "being"], 0, "should have been noticed."),
    ],
  ),
  lesson(
    "Passive: continuous (סביל ממושך)",
    "סביל ממושך: is/are being + צורה שלישית (The bridge is being repaired), was/were being + צורה שלישית (The road was being repaired when we arrived).",
    [
      gap("The bridge ___ repaired at the moment.", ["is being", "is", "has", "will"], 0, "now: is being repaired."),
      gap("When we arrived, the room ___ cleaned.", ["was being", "has been", "is being", "had"], 0, "פעולה בתהליך בעבר: was being cleaned."),
      gap("These cars ___ built in a new factory now.", ["are being", "have", "were", "will"], 0, "are being built."),
    ],
  ),
  lesson(
    "When to use the passive (מתי משתמשים בסביל)",
    "סביל מתאים כשהעושה לא ידוע או לא חשוב (My phone was stolen), או כשרוצים להתמקד בתוצאה. אפשר להוסיף by + העושה כשזה מעניין: The song was written by a famous poet.",
    [
      pick("Which sentence uses the passive?", "איזה משפט הוא בסביל?", ["My bike was stolen.", "Someone stole my bike.", "A thief has stolen my bike.", "They stole my bike."], 0, "כשהעושה לא ידוע, סביל טבעי."),
      gap("The novel was written ___ a young author.", ["by", "from", "with", "of"], 0, "העושה אחרי by."),
      gap("The window ___ by the wind last night.", ["was broken", "broke", "had broke", "is breaking"], 0, "was broken by the wind."),
    ],
  ),

  // --- Week 9: passive reporting and causatives -------------------------------
  lesson(
    "It is said that... (מבנה דיווח בסביל)",
    "כדי לדווח על דעה כללית, אפשר לומר It is said/believed/thought/reported that + משפט: It is said that the old man is very rich. זה נפוץ בחדשות ובכתיבה רשמית.",
    [
      gap("It is ___ that the old man is very rich.", ["said", "say", "saying", "says"], 0, "It is said that."),
      gap("It is ___ that the company will close.", ["reported", "report", "reports", "reporting"], 0, "It is reported that."),
      gap("It is ___ that she speaks six languages.", ["believed", "believe", "believing", "belief"], 0, "It is believed that."),
    ],
  ),
  lesson(
    "He is believed to... (מבנה עם infinitive)",
    "אפשר גם להתחיל בנושא: He is believed to be rich. She is said to have left the country (בעבר: to have + צורה שלישית). המבנה קצר וטבעי בכתיבה.",
    [
      gap("He is believed ___ rich.", ["to be", "being", "to being", "be"], 0, "is believed + to + פועל."),
      gap("She is said ___ left the country last year.", ["to have", "to has", "having", "have"], 0, "בעבר: to have left."),
      gap("The boys are thought ___ hiding in the forest.", ["to be", "being", "to been", "be"], 0, "are thought to be hiding."),
    ],
  ),
  lesson(
    "Have something done (לעשות משהו אצל אחר)",
    "have + מושא + צורה שלישית מתאר דבר שמישהו אחר עושה בשבילנו: I had my hair cut yesterday. We are having the house painted. She has her car washed every week.",
    [
      gap("I ___ my car repaired last week.", ["had", "have", "was", "did"], 0, "עבר: had + מושא + צורה שלישית."),
      gap("We are ___ the kitchen painted next month.", ["having", "have", "had", "to have"], 0, "are having ... painted."),
      pick("Which sentence means someone else cut her hair?", "איזה משפט אומר שמישהו אחר גזר את שיערה?", ["She had her hair cut.", "She cut her hair.", "She is cutting her hair.", "She has cut her hair."], 0, "had her hair cut."),
    ],
  ),
  lesson(
    "Get something done (get במקום have)",
    "get + מושא + צורה שלישית דומה ל-have something done, אבל יומיומי יותר: I need to get my phone fixed. Where did you get your hair cut? לפעמים הוא מתאר מצב מקרי: He got his bag stolen.",
    [
      gap("I need to get my phone ___.", ["fixed", "fix", "fixing", "to fix"], 0, "get + מושא + צורה שלישית."),
      gap("Where did you get your suit ___?", ["made", "make", "making", "to make"], 0, "get your suit made."),
      gap("She ___ her car washed yesterday.", ["got", "get", "gets", "getting"], 0, "got her car washed."),
    ],
  ),
  lesson(
    "Review: passive and causatives (חזרה)",
    "חזרה: סביל = be + צורה שלישית; have/get something done = מישהו אחר עושה בשבילנו. השוו: I cleaned the room (אני עשיתי) / I had the room cleaned (מישהו אחר עשה).",
    [
      pick("Which sentence means we did it ourselves?", "איזה משפט אומר שעשינו זאת בעצמנו?", ["We painted the wall.", "We had the wall painted.", "We got the wall painted.", "The wall was painted."], 0, "painted בלי have: עשינו בעצמנו."),
      gap("The old bridge ___ built in 1890.", ["was", "is", "has", "were"], 0, "was built."),
      gap("It is believed that he ___ left already.", ["has", "to", "is", "was to"], 0, "It is believed that he has left."),
    ],
  ),

  // --- Week 10: the passive with infinitives and gerunds ----------------------
  lesson(
    "Being done: the passive gerund (gerund סביל)",
    "אחרי מילות יחס ופעלים שדורשים ing אומרים being + צורה שלישית: I hate being told what to do. She was afraid of being left alone.",
    [
      gap("I hate ___ told what to do.", ["being", "to be", "be", "been"], 0, "hate + being + צורה שלישית."),
      gap("She was afraid of ___ left alone.", ["being", "be", "been", "to being"], 0, "אחרי of: being left."),
      gap("He enjoys ___ asked for his opinion.", ["being", "to be", "be", "been"], 0, "enjoy + being asked."),
    ],
  ),
  lesson(
    "To be done: the passive infinitive (infinitive סביל)",
    "אחרי פעלים שדורשים to אומרים to be + צורה שלישית: The documents need to be signed. She wants to be told the truth. בעבר: to have been done.",
    [
      gap("The documents need ___ signed today.", ["to be", "being", "be", "been"], 0, "need to be signed."),
      gap("She expects ___ paid more next year.", ["to be", "being", "be", "have"], 0, "expects to be paid."),
      gap("The room seems ___ cleaned recently.", ["to have been", "to be", "being", "have been"], 0, "seems to have been cleaned: בעבר."),
    ],
  ),
  lesson(
    "Two objects in the passive (שני מושאים בסביל)",
    "לפעלים כמו give, show, send ו-tell יש שני מושאים (למי? מה?), ולכן יש שני סבילים: I was given a gift. / A gift was given to me. הנפוץ מתחיל באדם.",
    [
      gap("I ___ given a ticket for the concert.", ["was", "have", "were", "had"], 0, "I was given."),
      gap("She was ___ the answer by her teacher.", ["told", "tell", "telling", "tells"], 0, "was told."),
      gap("A gift was given ___ me by my uncle.", ["to", "for", "with", "at"], 0, "was given to me."),
    ],
  ),
  lesson(
    "Passive questions and negatives (שאלות ושלילה בסביל)",
    "בשאלה הופכים את be והנושא: Was the window broken? Where were they found? בשלילה מוסיפים not אחרי be: The letter wasn't sent. The tickets haven't been sold.",
    [
      gap("___ the window broken last night?", ["Was", "Did", "Has", "Were"], 0, "שאלה בסביל: Was ... broken?"),
      gap("The letters ___ been sent yet.", ["haven't", "didn't", "aren't", "weren't"], 0, "haven't been sent."),
      gap("How many cars ___ made here every year?", ["are", "do", "does", "have"], 0, "How many cars are made?"),
    ],
  ),
  lesson(
    "Review: the passive (חזרה)",
    "חזרה: be + צורה שלישית בכל הזמנים. is made, was made, has been made, will be made, is being made, must be made. שאלו מי עושה, ובחרו את הזמן המתאים.",
    [
      gap("The cake ___ made yesterday.", ["was", "is", "has", "will be"], 0, "yesterday: was made."),
      gap("The road ___ repaired at the moment.", ["is being", "was", "will be", "has"], 0, "at the moment: is being repaired."),
      gap("The answer ___ be found easily.", ["can't", "doesn't", "isn't", "hasn't"], 0, "can't be found."),
    ],
  ),

  // --- Week 11: reported speech, statements ----------------------------------
  lesson(
    "Said that: one step back (said that)",
    "בדיבור עקיף מחזירים את הזמן צעד אחורה: “I am tired” → She said (that) she was tired. הווה פשוט הופך לעבר פשוט, והווה ממושך לעבר ממושך. אפשר להשמיט that.",
    [
      gap("“I am hungry.” → She said she ___ hungry.", ["was", "are", "has been", "will be"], 0, "הווה → עבר: was."),
      gap("“We live here.” → They said they ___ there.", ["lived", "living", "have lived", "would live"], 0, "הווה פשוט → עבר פשוט."),
      gap("“I am working.” → He said he ___ working.", ["was", "are", "had", "were"], 0, "am working → was working."),
    ],
  ),
  lesson(
    "Tense changes in reported speech (שינויי זמן)",
    "עבר פשוט והווה מושלם הופכים לעבר מושלם: “I lost it” → He said he had lost it. will → would, can → could, must → had to, may → might: “I can help” → She said she could help.",
    [
      gap("“I lost my wallet.” → He said he ___ his wallet.", ["had lost", "was losing", "have lost", "loses"], 0, "עבר פשוט → עבר מושלם."),
      gap("“I will call you.” → She said she ___ call me.", ["would", "does", "can", "did"], 0, "will → would."),
      gap("“I must go.” → He said he ___ go.", ["had to", "must to", "have to", "is to"], 0, "must → had to."),
    ],
  ),
  lesson(
    "Time and place words (מילות זמן ומקום)",
    "מילות זמן ומקום משתנות כשהזמן והמקום משתנים: today → that day, tomorrow → the next day, yesterday → the day before, now → then, here → there, this → that.",
    [
      gap("“I will see you tomorrow.” → He said he would see me ___.", ["the next day", "the day before", "yesterday", "now"], 0, "tomorrow → the next day."),
      gap("“I was here yesterday.” → She said she had been there ___.", ["the day before", "the next day", "tomorrow", "today"], 0, "yesterday → the day before."),
      gap("“I am tired now.” → He said he was tired ___.", ["then", "now", "here", "soon"], 0, "now → then."),
    ],
  ),
  lesson(
    "When the tense stays the same (מתי הזמן לא משתנה)",
    "אם הדברים עדיין נכונים, או שהדיווח מיידי, אפשר להשאיר את הזמן: She said that the earth goes around the sun. The teacher says that the test is on Friday. אחרי say בהווה לא משנים זמן.",
    [
      gap("“The test is on Friday.” → The teacher says that the test ___ on Friday.", ["is", "was", "had been", "would be"], 0, "say בהווה: ללא שינוי."),
      pick("Which sentence is correct for a fact that is always true?", "איזה משפט נכון לעובדה שתמיד נכונה?", ["He said that water boils at 100 degrees.", "He said that water had boiled at 100 degrees.", "He said that water would boil at 100 degrees.", "He said that water boiling at 100 degrees."], 0, "עובדה כללית נשארת בהווה."),
      gap("“The meeting starts at nine.” → She said the meeting ___ at nine.", ["starts", "started to", "had to start", "start"], 0, "אפשר להשאיר את ההווה כשזה עדיין נכון."),
    ],
  ),
  lesson(
    "Say and tell (say ו-tell)",
    "tell דורש מושא (למי?): She told me that she was busy. say לא דורש: She said that she was busy. אומרים say to me אבל tell me. עם tell אומרים גם tell the truth, tell a lie.",
    [
      gap("She ___ me that she was busy.", ["told", "said", "spoke", "asked"], 0, "tell + מושא."),
      gap("He ___ that he was tired.", ["said", "told", "told me", "spoke me"], 0, "say בלי מושא."),
      gap("Don't ___ a lie.", ["tell", "say", "speak", "talk"], 0, "tell a lie."),
    ],
  ),

  // --- Week 12: reported questions and orders --------------------------------
  lesson(
    "Reported yes/no questions (שאלות כן/לא עקיפות)",
    "שאלות כן/לא מדווחות עם if או whether, בלי סדר שאלה: “Are you tired?” → He asked if I was tired. “Can you swim?” → She asked whether I could swim.",
    [
      gap("“Are you ready?” → He asked ___ I was ready.", ["if", "that", "what", "do"], 0, "שאלת כן/לא: if."),
      gap("“Do you like tea?” → She asked me whether I ___ tea.", ["liked", "liking", "do like", "did like"], 0, "עבר פשוט, בלי did."),
      gap("“Can you help me?” → He asked if I ___ help him.", ["could", "can to", "would to", "did"], 0, "can → could."),
    ],
  ),
  lesson(
    "Reported wh-questions (שאלות עם מילת שאלה עקיפות)",
    "מילת השאלה נשארת, והסדר חוזר לסדר משפט רגיל, בלי do/does/did: “Where do you live?” → She asked where I lived. “What is your name?” → He asked what my name was.",
    [
      gap("“Where do you live?” → She asked where I ___.", ["lived", "did live", "do live", "live to"], 0, "בלי did, והזמן צעד אחורה."),
      gap("“What time does the train leave?” → He asked what time the train ___.", ["left", "did leave", "does leave", "leaves it"], 0, "סדר משפט רגיל."),
      gap("“Why are you late?” → They asked why I ___ late.", ["was", "is", "were I", "was I"], 0, "why I was late."),
    ],
  ),
  lesson(
    "Reported orders and requests (פקודות ובקשות)",
    "פקודות ובקשות מדווחות עם told/asked + מושא + to: “Be quiet!” → The teacher told us to be quiet. בשלילה: not to: He told me not to touch it.",
    [
      gap("“Sit down!” → She told him ___ down.", ["to sit", "sit", "sitting", "that sit"], 0, "told + מושא + to."),
      gap("“Please open the window.” → He asked me ___ the window.", ["to open", "open", "opening", "I open"], 0, "asked + מושא + to."),
      gap("“Don't run!” → She told the children ___ run.", ["not to", "don't", "no to", "not"], 0, "not to."),
    ],
  ),
  lesson(
    "Ask and want to know (ask ו-wonder)",
    "כך מדווחים על שאלה עם ask: He asked what I wanted. אפשר גם wanted to know או wondered: She wanted to know where I had been. He wondered if it would rain. שימו לב: ask for + שם עצם (ask for help).",
    [
      gap("She wanted to ___ where I had been.", ["know", "knew", "asked", "known"], 0, "wanted to know."),
      gap("He wondered ___ it would rain.", ["if", "that", "what", "do"], 0, "wondered if."),
      gap("I asked ___ some help.", ["for", "to", "of", "at"], 0, "ask for help."),
    ],
  ),
  lesson(
    "Review: reported speech (חזרה)",
    "חזרה: משפטים צעד אחורה; שאלות עם if/whether או מילת שאלה בסדר רגיל; פקודות עם to. today/tomorrow/here משתנות בהתאם.",
    [
      gap("“I have finished.” → She said she ___ finished.", ["had", "having", "have", "has had"], 0, "הווה מושלם → עבר מושלם."),
      gap("“Where is the station?” → He asked where the station ___.", ["was", "is it", "was it", "did"], 0, "סדר רגיל, צעד אחורה."),
      gap("“Stop!” → The officer told us ___.", ["to stop", "stop", "stopping", "that stop"], 0, "told + to."),
    ],
  ),

  // --- Week 13: reporting verbs ----------------------------------------------
  lesson(
    "Reporting verbs + that (פעלי דיווח עם that)",
    "פעלים רבים באים עם that: admit, claim, explain, complain, insist, announce, mention. He claimed that he had never seen her. She insisted that she was right.",
    [
      gap("He ___ that he had never met her.", ["claimed", "suggested to", "refused", "promised to"], 0, "claimed that."),
      gap("She ___ that the food was cold.", ["complained", "refused", "agreed to", "offered"], 0, "complained that."),
      gap("They ___ that the flight was delayed.", ["announced", "suggested to", "reminded", "invited"], 0, "announced that."),
    ],
  ),
  lesson(
    "Reporting verbs + to (פעלי דיווח עם to)",
    "אחרי promise, offer, refuse, agree, threaten בא infinitive: He promised to call. She refused to leave. They agreed to meet at six. He threatened to call the police.",
    [
      gap("He promised ___ me tomorrow.", ["to call", "calling", "call", "that call"], 0, "promised to call."),
      gap("She refused ___ the room.", ["to leave", "leaving", "leave", "left"], 0, "refused to leave."),
      gap("They agreed ___ at six.", ["to meet", "meeting", "meet", "met"], 0, "agreed to meet."),
    ],
  ),
  lesson(
    "Reporting verbs + object + to (פועל, מושא ו-to)",
    "advise, warn, remind, invite, persuade, encourage ו-order באים עם מושא ואז to: The doctor advised me to rest. She reminded him to lock the door. They warned us not to swim.",
    [
      gap("The doctor advised me ___ more water.", ["to drink", "drink", "drinking", "that drink"], 0, "advised + מושא + to."),
      gap("She reminded him ___ the door.", ["to lock", "locking", "lock", "locked"], 0, "reminded + מושא + to."),
      gap("They warned us ___ the water.", ["not to touch", "don't touch", "to not touching", "no touch"], 0, "warned + מושא + not to."),
    ],
  ),
  lesson(
    "Reporting verbs + -ing (פעלי דיווח עם ing)",
    "אחרי suggest, recommend, admit, deny בא ing: She suggested going to the beach. He admitted breaking the window. They denied stealing the money. אחרי suggest אין to.",
    [
      gap("She suggested ___ to the beach.", ["going", "to go", "go", "went"], 0, "suggested + ing."),
      gap("He admitted ___ the window.", ["breaking", "to break", "break", "broke"], 0, "admitted + ing."),
      gap("They denied ___ the money.", ["taking", "to take", "take", "took"], 0, "denied + ing."),
    ],
  ),
  lesson(
    "Reporting verbs + preposition + -ing (עם מילת יחס)",
    "כמה פעלים באים עם מילת יחס: apologize for, insist on, accuse someone of, congratulate someone on, blame someone for. He apologized for being late. She accused him of stealing.",
    [
      gap("He apologized ___ being late.", ["for", "of", "on", "to"], 0, "apologize for."),
      gap("She accused him ___ stealing.", ["of", "for", "on", "with"], 0, "accuse of."),
      gap("They insisted ___ paying for dinner.", ["on", "of", "for", "to"], 0, "insist on."),
    ],
  ),

  // --- Week 14: modals of deduction in the present ---------------------------
  lesson(
    "Must be: I am sure (בטוח שזה נכון)",
    "must + פועל מבטא שאנחנו בטוחים שמשהו נכון, לפי הראיות: She has been working for twelve hours. She must be tired. אחרי must be בא תואר או שם עצם.",
    [
      gap("He lives in a huge house. He ___ rich.", ["must be", "can't be", "might", "should"], 0, "הראיה מראה שהוא כנראה עשיר."),
      gap("They have been running all day. They ___ hungry.", ["must be", "can't be", "won't be", "need"], 0, "בטוחים שהם רעבים."),
      gap("That ___ the answer. Look, it matches.", ["must be", "can't be", "might", "wouldn't"], 0, "ההתאמה מוכיחה."),
    ],
  ),
  lesson(
    "Can't be: I am sure it is not true (בטוח שזה לא נכון)",
    "can't + פועל מבטא שאנחנו בטוחים שמשהו לא נכון: He just ate a big lunch. He can't be hungry. She is only five. She can't be a doctor.",
    [
      gap("He just ate a big lunch. He ___ hungry.", ["can't be", "must be", "might be", "should be"], 0, "בטוחים שאינו רעב."),
      gap("She is only five. She ___ a doctor.", ["can't be", "must be", "may be", "will be"], 0, "בגיל חמש בלתי אפשרי."),
      gap("That ___ the right way. The map says left.", ["can't be", "must be", "should be", "might be"], 0, "המפה אומרת שזה לא נכון."),
    ],
  ),
  lesson(
    "Might, may and could: perhaps (אולי)",
    "might, may ו-could מבטאים אפשרות, בלי ביטחון: He might be at home. She may be late. It could be true. בשלילה: He might not come (לא can't).",
    [
      gap("I'm not sure where he is. He ___ at home.", ["might be", "must be", "can't be", "is must"], 0, "אפשרות: might be."),
      gap("She isn't here yet. She ___ late.", ["may be", "is must", "can't be", "should"], 0, "אפשרות."),
      gap("It ___ true, but I am not sure.", ["could be", "must be", "can't be", "has to"], 0, "could be: אולי."),
    ],
  ),
  lesson(
    "Deduction with -ing (must be doing)",
    "כשהפעולה מתרחשת עכשיו, אומרים must/can't/might + be + ing: I can hear music. Somebody must be playing the piano. She isn't answering; she might be sleeping.",
    [
      gap("The lights are on. They ___ watching TV.", ["must be", "must", "can", "may to be"], 0, "must be + ing."),
      gap("She isn't answering. She ___ sleeping.", ["might be", "might", "may to", "can to be"], 0, "might be + ing."),
      gap("It's quiet. The children ___ playing outside.", ["can't be", "can't", "mustn't", "won't"], 0, "can't be + ing."),
    ],
  ),
  lesson(
    "How sure am I? (עד כמה אני בטוח)",
    "הסולם: must (בטוח שכן) > should (כנראה) > may/might/could (אולי) > can't (בטוח שלא). The shop should be open (I expect it). The shop must be open (I'm sure).",
    [
      pick("Which sentence shows the strongest certainty that it is true?", "איזה משפט מבטא את הביטחון החזק ביותר שזה נכון?", ["He must be at home.", "He might be at home.", "He may be at home.", "He could be at home."], 0, "must = בטוח."),
      pick("Which sentence means perhaps?", "איזה משפט פירושו אולי?", ["He might be at home.", "He must be at home.", "He can't be at home.", "He is at home now."], 0, "might = אולי."),
      gap("The shop ___ be open now. It is nine o'clock and it usually opens at nine.", ["should", "can't", "mustn't", "needn't"], 0, "should: כנראה, לפי הציפייה."),
    ],
  ),

  // --- Week 15: modals of deduction in the past ------------------------------
  lesson(
    "Must have: I am sure it happened (בטוח שזה קרה)",
    "must have + צורה שלישית מבטא ביטחון על העבר: The road is wet. It must have rained. She isn't here. She must have forgotten the meeting.",
    [
      gap("The road is wet. It ___ rained.", ["must have", "must", "should", "can have"], 0, "ביטחון על העבר: must have."),
      gap("Someone ___ come in. The door is open.", ["must have", "can have", "must", "should"], 0, "must have come."),
      gap("He ___ lost his keys. He is looking everywhere.", ["must have", "must", "can", "will have"], 0, "must have lost."),
    ],
  ),
  lesson(
    "Can't have and couldn't have (בטוח שזה לא קרה)",
    "can't have / couldn't have + צורה שלישית מבטאים ביטחון שמשהו לא קרה: He can't have seen me. He wasn't there. They couldn't have arrived yet; the door is still closed.",
    [
      gap("He ___ seen me. He wasn't there.", ["can't have", "must have", "should have", "might"], 0, "בטוחים שלא."),
      gap("She ___ eaten the cake. It is still on the table.", ["can't have", "must have", "will have", "should"], 0, "הראיה מוכיחה שלא."),
      gap("They ___ arrived yet. The door is still closed.", ["couldn't have", "must have", "might have", "should"], 0, "couldn't have arrived."),
    ],
  ),
  lesson(
    "Might have, may have, could have (אולי זה קרה)",
    "might have / may have / could have + צורה שלישית מבטאים אפשרות בעבר, בלי ביטחון: She might have missed the bus. He could have forgotten. I may have left it at home.",
    [
      gap("I don't know why she is late. She ___ missed the bus.", ["might have", "must", "can't", "should"], 0, "אפשרות בעבר."),
      gap("He isn't answering. He ___ lost his phone.", ["could have", "can have", "must", "should to"], 0, "could have lost."),
      gap("I ___ left it at home, but I am not sure.", ["may have", "may", "must", "can have"], 0, "may have left."),
    ],
  ),
  lesson(
    "Deduction in the past with -ing (must have been doing)",
    "כדי לדבר על פעולה ממושכת בעבר: must/can't/might have been + ing. He must have been sleeping when I called. She can't have been working; the office was closed.",
    [
      gap("He didn't answer. He ___ sleeping.", ["must have been", "must be", "should been", "can have"], 0, "must have been + ing."),
      gap("She ___ working at ten. The office was closed.", ["can't have been", "mustn't have", "can't be", "might"], 0, "can't have been working."),
      gap("They ___ talking about me. They stopped when I came in.", ["might have been", "might be", "must been", "may to be"], 0, "might have been talking."),
    ],
  ),
  lesson(
    "Review: deduction (חזרה על הסקה)",
    "חזרה: הווה: must be / can't be / might be + ing. עבר: must have / can't have / might have + צורה שלישית. בחרו לפי עד כמה אתם בטוחים.",
    [
      pick("Which sentence means I am sure it happened?", "איזה משפט פירושו בטוח שזה קרה?", ["She must have left.", "She might have left.", "She can't have left.", "She should have left."], 0, "must have = בטוח שקרה."),
      gap("It's very quiet. Everyone ___ gone home.", ["must have", "must", "can", "may to"], 0, "must have gone."),
      gap("He ___ be here. I saw him leave an hour ago.", ["can't", "must", "might", "should"], 0, "ראיתי אותו עוזב: בטוח שלא כאן."),
    ],
  ),

  // --- Week 16: obligation, permission and ability ---------------------------
  lesson(
    "Must, have to, mustn't and don't have to (חובה ואיסור)",
    "must: חובה מהדובר או חוק (You must wear a seat belt). have to: חובה חיצונית (I have to work on Saturday). mustn't: אסור (You mustn't smoke here). don't have to: לא חייב (You don't have to come).",
    [
      gap("You ___ run near the pool. It's dangerous.", ["mustn't", "don't have to", "needn't to", "haven't to"], 0, "אסור: mustn't."),
      gap("It's Sunday, so I ___ get up early.", ["don't have to", "mustn't", "can't to", "haven't"], 0, "לא חייב: don't have to."),
      gap("Yesterday I ___ work late.", ["had to", "must", "have to", "musted"], 0, "עבר: had to."),
    ],
  ),
  lesson(
    "Need to and needn't (need to ו-needn't)",
    "need to + פועל: חובה או צורך (I need to buy bread). needn't / don't need to: אין צורך (You needn't wait). בשאלה: Do I need to sign here?",
    [
      gap("You ___ bring food. We have plenty.", ["needn't", "mustn't", "can't", "don't must"], 0, "אין צורך: needn't."),
      gap("Do I ___ to sign this form?", ["need", "needs", "needed", "must"], 0, "Do I need to."),
      gap("She doesn't ___ to come early.", ["need", "needs", "needn't", "must"], 0, "doesn't need to."),
    ],
  ),
  lesson(
    "Permission: can, could, be allowed to (רשות)",
    "can ו-may נותנים או מבקשים רשות (You can park here. May I come in?). be allowed to: מותר לפי כלל (Students are allowed to use phones). בעבר: was/were allowed to (לא could לפעם אחת).",
    [
      gap("Students ___ allowed to use phones in the library.", ["are not", "does not", "can not to", "have not"], 0, "are not allowed to."),
      gap("___ I come in, please?", ["May", "Have", "Am", "Will to"], 0, "May I come in?"),
      gap("When I was a child, I ___ allowed to stay up late on Fridays.", ["was", "could", "were", "had"], 0, "was allowed to."),
    ],
  ),
  lesson(
    "Ability: can, could, be able to, manage to (יכולת)",
    "can / could מדברים על יכולת כללית. לפעולה מוצלחת אחת בעבר משתמשים ב-was able to או managed to: The fire was big, but we managed to escape. אחרי will אומרים will be able to.",
    [
      gap("The fire was big, but we ___ to escape.", ["managed", "could", "can", "must"], 0, "הצלחה אחת: managed to."),
      gap("I ___ swim when I was five.", ["could", "can", "was able", "managed"], 0, "יכולת כללית בעבר: could."),
      gap("Next year, I ___ speak well.", ["will be able to", "will can", "can to", "will could"], 0, "will be able to."),
    ],
  ),
  lesson(
    "Advice: should, ought to, had better (עצה)",
    "should ו-ought to נותנים עצה (You should rest. You ought to see a doctor). had better חזק יותר, עם אזהרה (You had better leave now, or you will miss the train). שלילה: shouldn't, ought not to.",
    [
      gap("You look tired. You ___ rest.", ["should", "must to", "would to", "do"], 0, "עצה: should."),
      gap("You ___ to see a doctor about that cough.", ["ought", "should to", "should", "would"], 0, "ought to."),
      gap("You ___ better hurry, or you will miss the train.", ["had", "would", "should to", "have"], 0, "had better."),
    ],
  ),

  // --- Week 17: criticism, regret and politeness -----------------------------
  lesson(
    "Should have and ought to have (היה צריך)",
    "should have + צורה שלישית: ביקורת או חרטה על מה שלא קרה: You should have called me. I ought to have studied more. בשלילה: shouldn't have = לא היה צריך לעשות: We shouldn't have gone.",
    [
      gap("You look sick. You ___ stayed home.", ["should have", "should", "must", "can have"], 0, "חרטה על העבר."),
      gap("It was a mistake. We ___ gone there.", ["shouldn't have", "mustn't", "can't", "needn't"], 0, "לא היה צריך ללכת."),
      gap("I ought ___ studied more.", ["to have", "have", "to has", "having"], 0, "ought to have studied."),
    ],
  ),
  lesson(
    "Needn't have and didn't need to (לא היה צורך)",
    "needn't have + צורה שלישית: עשינו משהו שלא היה צורך בו (I needn't have taken an umbrella; it didn't rain). didn't need to: לא היה צורך, ולא בהכרח עשינו: I didn't need to go, so I stayed home.",
    [
      gap("We ___ have hurried. The train was late.", ["needn't", "mustn't", "haven't", "don't"], 0, "עשינו, והיה מיותר: needn't have."),
      gap("I ___ need to go, so I stayed home.", ["didn't", "needn't", "hadn't", "wasn't"], 0, "didn't need to."),
      pick("Which sentence means it was not necessary, but I did it?", "איזה משפט אומר שלא היה צורך, אבל עשיתי?", ["I needn't have cooked so much.", "I didn't need to cook so much.", "I couldn't cook so much.", "I mustn't cook so much."], 0, "needn't have = עשיתי למרות שלא היה צורך."),
    ],
  ),
  lesson(
    "Could have and would have (יכולתי ו-הייתי)",
    "could have + צורה שלישית: אפשרות שלא מימשנו: I could have gone, but I stayed home. would have: מה שהיה קורה בתנאי אחר: I would have helped if you had asked.",
    [
      gap("I ___ have gone to the party, but I was tired.", ["could", "must", "should to", "can"], 0, "אפשרות שלא מימשתי."),
      gap("She ___ have helped you if you had asked.", ["would", "will", "can", "must"], 0, "would have helped."),
      gap("We ___ have won the match, but we missed a penalty.", ["could", "can", "mustn't", "need"], 0, "could have won."),
    ],
  ),
  lesson(
    "Polite requests (בקשות מנומסות)",
    "could ו-would מנומסים יותר מ-can ו-will: Could you open the window? Would you mind waiting? Would you mind + ing. Might ו-may רשמיים: May I borrow your pen?",
    [
      gap("___ you mind closing the window?", ["Would", "Will to", "Do to", "May"], 0, "Would you mind + ing."),
      gap("___ you tell me the time, please?", ["Could", "Must", "Shall to", "Did"], 0, "בקשה מנומסת."),
      gap("Would you mind ___ the music down?", ["turning", "to turn", "turn", "turned"], 0, "Would you mind + ing."),
    ],
  ),
  lesson(
    "Offers and suggestions: shall, will, would (הצעות)",
    "Shall I / Shall we משמשים להצעת עזרה או להעלאת רעיון: Shall I carry your bag? Shall we go? I'll מבטיח או מציע: I'll help you. Would you like + to / שם עצם: Would you like some tea?",
    [
      gap("___ I carry your bag?", ["Shall", "Will to", "Am", "Would to"], 0, "הצעה: Shall I?"),
      gap("It's hot. I ___ open the window.", ["will", "shall to", "am", "do"], 0, "החלטה והצעה: I'll."),
      gap("Would you ___ some tea?", ["like", "likes", "liking", "to like"], 0, "Would you like?"),
    ],
  ),

  // --- Week 18: relative clauses review --------------------------------------
  lesson(
    "Who, which and that (who, which ו-that)",
    "who לאנשים, which לדברים, that לשניהם (במשפט מגדיר): The woman who lives next door is a nurse. The book which I bought is long. The man that called you is my uncle.",
    [
      gap("The woman ___ lives next door is a nurse.", ["who", "which", "whose", "where"], 0, "אדם: who."),
      gap("The book ___ I bought is long.", ["which", "who", "whose", "when"], 0, "דבר: which."),
      gap("This is the song ___ I love most.", ["that", "who", "whose", "where"], 0, "that מתאים לדברים."),
    ],
  ),
  lesson(
    "Whose, where and when (whose, where ו-when)",
    "whose מציין שייכות: The girl whose bag was lost is here. where למקום: This is the town where I grew up. when לזמן: I remember the day when we met.",
    [
      gap("The man ___ car was stolen called the police.", ["whose", "who", "which", "that"], 0, "שייכות: whose."),
      gap("This is the school ___ I studied.", ["where", "when", "who", "whose"], 0, "מקום: where."),
      gap("I remember the day ___ we met.", ["when", "where", "who", "which"], 0, "זמן: when."),
    ],
  ),
  lesson(
    "Non-defining clauses with commas (מידע נוסף בפסיקים)",
    "משפט זיקה לא מגדיר מוסיף מידע נוסף ונכתב בין פסיקים. אי אפשר להשתמש ב-that: My brother, who lives in another country, is a doctor. The city, which is very old, is beautiful.",
    [
      gap("My brother, ___ lives in another country, is a doctor.", ["who", "that", "whose", "where"], 0, "מידע נוסף בפסיקים: who."),
      gap("The museum, ___ opened last year, is huge.", ["which", "that", "who", "what"], 0, "בפסיקים לא אומרים that."),
      pick("Which sentence is written correctly?", "איזה משפט כתוב נכון?", ["Our teacher, who is very kind, helps everyone.", "Our teacher who, is very kind helps everyone.", "Our teacher, that is very kind, helps everyone.", "Our teacher who is very kind, helps everyone."], 0, "פסיקים סביב מידע נוסף."),
    ],
  ),
  lesson(
    "Which for a whole sentence (which על משפט שלם)",
    "which יכול להתייחס לכל המשפט שלפניו: He passed the test, which surprised everyone. It rained all day, which was bad for the picnic. לפניו בא פסיק.",
    [
      gap("He passed the test, ___ surprised everyone.", ["which", "who", "what", "that"], 0, "which על כל המשפט."),
      gap("She was late again, ___ made me angry.", ["which", "who", "what", "that"], 0, "which made me angry."),
      gap("It snowed all week, ___ meant the roads were closed.", ["which", "who", "what", "where"], 0, "which meant."),
    ],
  ),
  lesson(
    "Leaving out the pronoun (השמטת כינוי הזיקה)",
    "במשפט מגדיר אפשר להשמיט who/which/that כשהוא המושא: The book (which) I read was great. אי אפשר להשמיט כשהוא הנושא: The man who lives here is kind.",
    [
      pick("In which sentence can we leave out 'that'?", "באיזה משפט אפשר להשמיט that?", ["The bag that I bought is red.", "The man that lives here is kind.", "The dog that barks is mine.", "The girl that sings is my sister."], 0, "that הוא המושא (I bought)."),
      gap("The movie ___ last night was funny. (without that)", ["we saw", "saw we", "what we saw", "where we saw"], 0, "משמיטים that כשהוא המושא."),
      pick("In which sentence must we keep 'who'?", "באיזה משפט חייבים להשאיר who?", ["The woman who lives here is kind.", "The woman who I met is kind.", "The woman who we know is kind.", "The woman who you saw is kind."], 0, "who הוא הנושא (lives)."),
    ],
  ),

  // --- Week 19: reduced relative clauses -------------------------------------
  lesson(
    "-ing clauses (משפטי ing מקוצרים)",
    "במקום who/which + פועל פעיל אפשר להשתמש ב-ing: The man who is standing there = The man standing there. The girl who lives next door = The girl living next door.",
    [
      gap("The man ___ at the door is my uncle.", ["standing", "stands", "stood", "stand"], 0, "standing at the door."),
      gap("People ___ in big cities often use the subway.", ["living", "lived", "live to", "lives"], 0, "people living."),
      gap("The woman ___ next to me is a doctor.", ["sitting", "sat", "sits to", "sit"], 0, "sitting next to me."),
    ],
  ),
  lesson(
    "-ed clauses (משפטי ed מקוצרים)",
    "לסביל משתמשים בצורה שלישית: The book which was written by a famous poet = The book written by a famous poet. The cars which are made here = The cars made here.",
    [
      gap("The book ___ by a famous poet is on sale.", ["written", "writing", "wrote", "writes"], 0, "הספר נכתב: written."),
      gap("The cars ___ in this factory are sold abroad.", ["made", "making", "make", "makes"], 0, "made in this factory."),
      gap("I like the photos ___ last summer.", ["taken", "taking", "took", "take"], 0, "photos taken."),
    ],
  ),
  lesson(
    "To-infinitive clauses (משפטי to)",
    "אחרי first, last, only ומספרים סודרים (second, third) אפשר להשתמש ב-to + פועל: She was the first woman to fly across the ocean. He is the only one to know the answer. I need something to eat.",
    [
      gap("She was the first woman ___ the ocean.", ["to cross", "crossing", "crossed", "who to cross"], 0, "the first ... to cross."),
      gap("He was the last person ___ the room.", ["to leave", "leaving", "left to", "who leaves to"], 0, "the last ... to leave."),
      gap("I need something ___ with.", ["to write", "writing", "written", "write"], 0, "something to write with."),
    ],
  ),
  lesson(
    "Full or reduced? (מלא או מקוצר)",
    "משפט מקוצר מתאים בכתיבה, והמלא ברור יותר בדיבור. אפשר לקצר רק כשהכינוי הוא הנושא: The people who live here = The people living here. אי אפשר לקצר ל-ing או ל-ed: The man who I saw (אבל אפשר להשמיט את who: The man I saw).",
    [
      pick("Which is a correct short form of 'The man who is waiting outside'?", "מהי צורה מקוצרת נכונה של 'The man who is waiting outside'?", ["The man waiting outside", "The man waited outside", "The man waits outside", "The man to wait outside"], 0, "who is waiting → waiting."),
      gap("The room ___ for the meeting is on the second floor. (which was booked)", ["booked", "booking", "books", "to book"], 0, "booked."),
      gap("The students ___ in this class come from many countries. (who study)", ["studying", "studied", "study to", "studies"], 0, "studying."),
    ],
  ),
  lesson(
    "Review: reduced clauses (חזרה)",
    "חזרה: ing לפעיל, ed לסביל, to אחרי first/last/only. בחרו לפי המשמעות: מי עושה ומי נעשה לו.",
    [
      gap("The letter ___ yesterday has not arrived. (that was sent)", ["sent", "sending", "sends", "to send"], 0, "סביל: sent."),
      gap("The girl ___ the piano is my cousin. (who is playing)", ["playing", "played", "plays to", "to play"], 0, "פעיל: playing."),
      gap("Monday is the best day ___ the meeting.", ["to have", "having", "had", "has"], 0, "the best day to have."),
    ],
  ),

  // --- Week 20: what, whatever and formal relatives --------------------------
  lesson(
    "What as a relative (what כמילת זיקה)",
    "what פירושו הדבר ש: What I need is a rest. I don't understand what you mean. בלי שם עצם לפניו. השוו: the thing that = what.",
    [
      gap("___ I need is a long vacation.", ["What", "That", "Which", "Who"], 0, "What I need = הדבר שאני צריך."),
      gap("I don't understand ___ you mean.", ["what", "which", "who", "that"], 0, "what you mean."),
      gap("This is exactly ___ I wanted.", ["what", "which", "who", "whose"], 0, "exactly what."),
    ],
  ),
  lesson(
    "Whatever, whoever, wherever, whenever, however (whatever ועוד)",
    "whatever = כל מה ש; whoever = כל מי ש; wherever = בכל מקום ש; whenever = בכל פעם ש; however = לא משנה כמה: You can eat whatever you like. Whoever wins gets a prize. However hard I try, I fail.",
    [
      gap("You can have ___ you like from the menu.", ["whatever", "whoever", "wherever", "however"], 0, "כל מה ש: whatever."),
      gap("___ finishes first wins the prize.", ["Whoever", "Whatever", "Wherever", "Whenever"], 0, "כל מי ש: whoever."),
      gap("___ hard I try, I can't open it.", ["However", "Whatever", "Whoever", "Wherever"], 0, "לא משנה כמה: however hard."),
    ],
  ),
  lesson(
    "Prepositions with who and which (מילות יחס עם who ו-which)",
    "בכתיבה רשמית מעבירים את מילת היחס לפני who/which: The woman to whom I spoke was kind. The house in which I grew up is old. בדיבור: The woman I spoke to.",
    [
      gap("The woman to ___ I spoke was very kind.", ["whom", "who", "which", "whose"], 0, "to whom."),
      gap("This is the house in ___ I grew up.", ["which", "who", "whom", "that"], 0, "in which."),
      pick("Which is the most natural in speech?", "מה הכי טבעי בדיבור?", ["The man I waited for never came.", "The man for whom I waited never came.", "The man to who I waited never came.", "The man for which I waited never came."], 0, "בדיבור מניחים את for בסוף."),
    ],
  ),
  lesson(
    "Whose and whom in formal writing (whose ו-whom רשמי)",
    "whose + שם עצם מציין שייכות לאנשים וגם לדברים: a company whose profits are rising. whom הוא המושא הרשמי: The man whom I met was kind (בדיבור who או בלי כינוי).",
    [
      gap("It is a company ___ profits are rising fast.", ["whose", "which", "who", "that"], 0, "שייכות: whose profits."),
      gap("The candidate ___ we interviewed was excellent. (formal)", ["whom", "whose", "which", "where"], 0, "מושא רשמי: whom."),
      gap("She is a writer ___ books are read all over the world.", ["whose", "who", "that", "which"], 0, "whose books."),
    ],
  ),
  lesson(
    "Review: relative pronouns (חזרה)",
    "חזרה: who/which/that, whose, where/when, what/whatever, whom בכתיבה רשמית. שאלו: על מי או על מה מדברים, ומה תפקיד המילה במשפט.",
    [
      gap("That is the girl ___ father is a pilot.", ["whose", "who", "which", "that"], 0, "whose father."),
      gap("I will help ___ needs it.", ["whoever", "whatever", "wherever", "whenever"], 0, "whoever needs it."),
      gap("The city ___ I grew up is by the sea.", ["where", "which", "who", "whose"], 0, "where I grew up."),
    ],
  ),

  // --- Week 21: gerunds and infinitives 1 ------------------------------------
  lesson(
    "Verbs followed by -ing (פעלים + ing)",
    "אחרי פעלים כמו enjoy, avoid, finish, mind, suggest, keep, practice ו-consider בא ing: I enjoy swimming. She avoids driving at night. Do you mind waiting?",
    [
      gap("I enjoy ___ in the sea.", ["swimming", "to swim", "swim", "swam"], 0, "enjoy + ing."),
      gap("She avoids ___ at night.", ["driving", "to drive", "drive", "drove"], 0, "avoid + ing."),
      gap("Do you mind ___ for a minute?", ["waiting", "to wait", "wait", "waited"], 0, "mind + ing."),
    ],
  ),
  lesson(
    "Verbs followed by to (פעלים + to)",
    "אחרי decide, hope, plan, manage, afford, refuse, seem, expect ו-promise בא to + פועל: They decided to stay. We can't afford to buy it. She seems to be tired.",
    [
      gap("They decided ___ at home.", ["to stay", "staying", "stay", "stayed"], 0, "decide + to."),
      gap("We can't afford ___ a new car.", ["to buy", "buying", "buy", "bought"], 0, "afford + to."),
      gap("She seems ___ tired today.", ["to be", "being", "be", "been"], 0, "seem + to."),
    ],
  ),
  lesson(
    "Verbs that take both forms (עם שתי הצורות)",
    "אחרי start, begin, continue, like, love, hate ו-prefer אפשר to או ing, והמשמעות כמעט זהה: It started to rain / It started raining. I like to swim / I like swimming. עם would like בא to: I would like to go.",
    [
      gap("It started ___ at noon.", ["raining", "rain", "rained", "to rains"], 0, "start + ing או to."),
      gap("I would like ___ to the party.", ["to go", "going", "go", "went"], 0, "would like + to."),
      pick("Which sentence is wrong?", "איזה משפט שגוי?", ["I started to raining.", "I started to read.", "I started reading.", "I like reading."], 0, "אין to לפני ing."),
    ],
  ),
  lesson(
    "Prepositions followed by -ing (מילת יחס + ing)",
    "אחרי מילת יחס תמיד בא ing: He is good at playing chess. Thank you for helping me. She left without saying goodbye. I'm tired of waiting. Before leaving, call me.",
    [
      gap("He is good at ___ chess.", ["playing", "to play", "play", "played"], 0, "at + ing."),
      gap("She left without ___ goodbye.", ["saying", "to say", "say", "said"], 0, "without + ing."),
      gap("Thank you for ___ me.", ["helping", "to help", "help", "helped"], 0, "for + ing."),
    ],
  ),
  lesson(
    "Review: gerund or infinitive? (חזרה)",
    "חזרה: ing אחרי enjoy, avoid, finish, mind ומילות יחס; to אחרי decide, hope, plan, manage, refuse. כשיש ספק, בדקו את הפועל הראשון.",
    [
      gap("We decided ___ early.", ["to leave", "leaving", "leave", "left"], 0, "decide + to."),
      gap("I finished ___ the report at six.", ["writing", "to write", "write", "wrote"], 0, "finish + ing."),
      gap("She is interested in ___ new things.", ["learning", "to learn", "learn", "learned"], 0, "in + ing."),
    ],
  ),

  // --- Week 22: gerunds and infinitives 2 ------------------------------------
  lesson(
    "Remember and forget: to or -ing? (remember ו-forget)",
    "remember to do: לא לשכוח לעשות (Remember to lock the door). remember doing: לזכור שעשינו (I remember locking the door; I saw myself do it). אותו הדבר עם forget.",
    [
      gap("Remember ___ the door before you leave.", ["to lock", "locking", "lock", "locked"], 0, "לא לשכוח לעשות: to."),
      gap("I remember ___ this song when I was small.", ["hearing", "to hear", "hear", "heard"], 0, "זכרון של מה שקרה: ing."),
      gap("I forgot ___ the milk, so there is none.", ["to buy", "buying", "buy", "bought"], 0, "לא עשיתי: forgot to."),
    ],
  ),
  lesson(
    "Stop, try, regret and go on (stop, try, regret, go on)",
    "stop doing: להפסיק; stop to do: לעצור כדי לעשות. try to do: לנסות; try doing: להתנסות. regret doing: להצטער על מה שעשינו; regret to say: להצטער להודיע.",
    [
      gap("We were tired, so we stopped ___ a rest.", ["to have", "having", "have", "had"], 0, "עצרנו כדי לנוח."),
      gap("If you can't sleep, try ___ warm milk.", ["drinking", "to drinking", "drink", "drank"], 0, "להתנסות: try + ing."),
      gap("He stopped ___ because he was tired.", ["walking", "to walk", "walk", "walked"], 0, "הפסיק ללכת."),
    ],
  ),
  lesson(
    "Verb + object + infinitive (פועל, מושא ו-to)",
    "אחרי want, ask, allow, expect, tell, teach, need ו-would like בא מושא ואז to: She wants me to come. They allowed us to enter. He told me to wait.",
    [
      gap("My parents want me ___ home early.", ["to come", "come", "coming", "came"], 0, "want + מושא + to."),
      gap("They allowed us ___ the building.", ["to enter", "enter", "entering", "entered"], 0, "allow + מושא + to."),
      gap("She asked him ___ the window.", ["to close", "close", "closing", "closed"], 0, "ask + מושא + to."),
    ],
  ),
  lesson(
    "Let, make and help: no to (let, make ו-help)",
    "אחרי let ו-make בא מושא ופועל בלי to: My mom let me stay up. The movie made me cry. help אפשרי עם to או בלי: He helped me (to) carry the box. בסביל make מקבל to: He was made to wait.",
    [
      gap("My mom let me ___ up late.", ["stay", "to stay", "staying", "stayed"], 0, "let + מושא + פועל."),
      gap("The film made me ___.", ["cry", "to cry", "crying", "cried"], 0, "make + מושא + פועל."),
      gap("He was made ___ his room.", ["to clean", "clean", "cleaning", "cleaned"], 0, "בסביל: made to."),
    ],
  ),
  lesson(
    "Perfect gerund and infinitive (having done, to have done)",
    "having + צורה שלישית מדבר על פעולה מוקדמת: She admitted having broken the vase. to have + צורה שלישית: He seems to have forgotten. הוא נפוץ אחרי seem, appear, claim.",
    [
      gap("She admitted ___ the vase.", ["having broken", "to break", "breaking to", "break"], 0, "פעולה מוקדמת: having broken."),
      gap("He seems ___ forgotten our appointment.", ["to have", "having to", "to has", "have"], 0, "seems to have forgotten."),
      gap("I regret ___ so rude to her yesterday.", ["having been", "to be", "being to", "been"], 0, "regret having been."),
    ],
  ),

  // --- Week 23: verbs with an object and a verb form -------------------------
  lesson(
    "See, hear and watch + verb (ראיתי ושמעתי)",
    "אחרי see, hear, watch, notice ו-feel בא מושא ופועל בלי to (פעולה שלמה) או ing (פעולה בתהליך): I saw him cross the road. I saw him crossing the road.",
    [
      gap("I heard her ___ the piano.", ["play", "to play", "plays", "played to"], 0, "פעולה שלמה: פועל בלי to."),
      gap("We watched the children ___ in the garden.", ["playing", "to play", "plays", "played to"], 0, "פעולה בתהליך: ing."),
      gap("She noticed him ___ the room.", ["leave", "to leave", "left to", "leaves to"], 0, "noticed him leave."),
    ],
  ),
  lesson(
    "Have someone do something (לבקש ממישהו לעשות)",
    "have + אדם + פועל בלי to: I had the mechanic check my car. get + אדם + to: I got the mechanic to check my car. שניהם אומרים שהצלחנו לגרום למישהו לעשות.",
    [
      gap("I had the mechanic ___ my car.", ["check", "to check", "checks", "checked"], 0, "have + אדם + פועל."),
      gap("She got her brother ___ the dishes.", ["to wash", "wash", "washing", "washes"], 0, "get + אדם + to."),
      gap("He had his assistant ___ the letters.", ["send", "to send", "sends", "sent to"], 0, "had + אדם + send."),
    ],
  ),
  lesson(
    "Adjective + to (תואר + to)",
    "אחרי תארים כמו easy, difficult, happy, afraid, ready, likely בא to + פועל: The test was easy to pass. I'm happy to help. She is afraid to speak. He is likely to win.",
    [
      gap("The question was easy ___.", ["to answer", "answering", "answer", "answered"], 0, "easy to answer."),
      gap("I'm happy ___ you.", ["to help", "helping", "help", "helped"], 0, "happy to help."),
      gap("She is afraid ___ in public.", ["to speak", "speaking to", "speak", "spoke"], 0, "afraid to speak."),
    ],
  ),
  lesson(
    "Too and enough + to (too ו-enough)",
    "too + תואר + to: The soup is too hot to eat. תואר + enough + to: He is old enough to drive. אפשר גם עם for: The box is too heavy for me to lift.",
    [
      gap("The soup is ___ hot to eat.", ["too", "enough", "so", "very"], 0, "too ... to."),
      gap("He is old ___ to drive.", ["enough", "too", "so", "much"], 0, "תואר + enough."),
      gap("The box is too heavy for me ___.", ["to lift", "lifting", "lift", "lifted"], 0, "for me to lift."),
    ],
  ),
  lesson(
    "It is + adjective + to; purpose (מטרה)",
    "It is + תואר + to: It is important to rest. מטרה: to, in order to, so as to: She went out to buy bread. We left early in order to catch the train. בשלילה: so as not to, in order not to.",
    [
      gap("It is important ___ enough water.", ["to drink", "drinking", "drink", "drank"], 0, "It is important to."),
      gap("He saved money ___ to buy a bike.", ["in order", "for", "so that", "in case"], 0, "in order to."),
      gap("She spoke quietly ___ not to wake the baby.", ["so as", "in case", "for", "because"], 0, "so as not to."),
    ],
  ),

  // --- Week 24: participle clauses -------------------------------------------
  lesson(
    "Participle clauses with the same subject (משפט participle)",
    "כשלשני החלקים יש אותו נושא, אפשר לקצר: While I was walking home, I saw an accident → Walking home, I saw an accident. Because she felt tired, she went to bed → Feeling tired, she went to bed.",
    [
      gap("___ home, I saw an accident.", ["Walking", "Walked", "To walk", "Walks"], 0, "Walking home."),
      gap("___ tired, she went to bed.", ["Feeling", "Felt", "To feel", "Feels"], 0, "Feeling tired."),
      gap("___ the news, he called his mother.", ["Hearing", "Heard", "To hear", "Hears"], 0, "Hearing the news."),
    ],
  ),
  lesson(
    "Perfect participle: having done (having + צורה שלישית)",
    "having + צורה שלישית מציין שהפעולה הראשונה הסתיימה קודם: Having finished the work, she went home. Having lived there for years, he knew every street.",
    [
      gap("___ the work, she went home.", ["Having finished", "Finish", "Finished", "Have finished"], 0, "פעולה שהסתיימה קודם."),
      gap("___ lived there for years, he knew every street.", ["Having", "Be", "Had", "Having been"], 0, "Having lived."),
      gap("___ eaten, we went for a walk.", ["Having", "Being", "Have", "To have"], 0, "Having eaten."),
    ],
  ),
  lesson(
    "Not knowing and being (שלילה ו-being)",
    "שלילה: not + ing: Not knowing the way, we asked a stranger. סביל: being + צורה שלישית או רק צורה שלישית: Being told the news, she cried. Told the news, she cried. עם תואר: Being tired, I stayed home.",
    [
      gap("___ the way, we asked a stranger.", ["Not knowing", "Knowing not", "Don't know", "Not to know"], 0, "Not knowing."),
      gap("___ tired after the trip, she slept for ten hours.", ["Being", "Be", "To be", "Been"], 0, "Being tired."),
      gap("___ what to say, he stayed silent.", ["Not knowing", "Not know", "Knowing not", "Does not know"], 0, "Not knowing what to say."),
    ],
  ),
  lesson(
    "Past participle clauses (משפט עם צורה שלישית)",
    "משפט עם צורה שלישית נותן סיבה, תנאי או מידע: Given more time, I could finish it (= If I were given). Tired after the trip, she slept. Seen from above, the city looks small.",
    [
      gap("___ more time, I could finish the project.", ["Given", "Giving", "To give", "Gave"], 0, "אם היו נותנים לי: Given."),
      gap("___ from above, the city looks small.", ["Seen", "Seeing", "To see", "Saw"], 0, "הסביל: Seen."),
      gap("___ by the noise, he couldn't sleep.", ["Disturbed", "Disturbing", "To disturb", "Disturb"], 0, "הוא הופרע: Disturbed."),
    ],
  ),
  lesson(
    "Review: participle clauses (חזרה)",
    "חזרה: -ing לפעולה פעילה באותו זמן, having + צורה שלישית לפעולה קודמת, not + ing לשלילה, צורה שלישית לסביל. והנושא חייב להיות זהה בשני החלקים.",
    [
      gap("___ the letter, she cried.", ["Reading", "Read to", "To read", "Reads"], 0, "Reading the letter."),
      gap("___ the exam, he felt relieved.", ["Having passed", "Passing to", "Pass", "To pass"], 0, "פעולה מוקדמת."),
      pick("Which sentence is correct?", "איזה משפט נכון?", ["Walking down the street, I met an old friend.", "Walking down the street, an old friend met me.", "Walk down the street, I met an old friend.", "To walking down the street, I met an old friend."], 0, "הנושא (I) הוא זה שהולך."),
    ],
  ),

  // --- Week 25: articles and determiners -------------------------------------
  lesson(
    "A, an or the? (a, an או the)",
    "a/an כשמזכירים משהו לראשונה או לא מוגדר: I saw a dog. the כשהשומע יודע על מה מדובר: The dog was big. the גם עם דבר יחיד בעולם: the sun, the moon.",
    [
      gap("I saw ___ dog in the park. ___ dog was very big.", ["a / The", "the / A", "a / A", "the / The"], 0, "בפעם הראשונה a, אחר כך the."),
      gap("___ sun rises in the east.", ["The", "A", "An", "Some"], 0, "דבר יחיד: the sun."),
      gap("She is ___ engineer.", ["an", "a", "some", "one the"], 0, "מקצוע: an engineer."),
    ],
  ),
  lesson(
    "No article (בלי תווית)",
    "אין article עם שמות עצם רבים כלליים (I like cats), עם שמות לא ספירים כלליים (Water is important), עם שמות של מדינות רבות, ועם פעילויות רגילות: go to school, at work, in bed.",
    [
      gap("___ is important for life.", ["Water", "A water", "An water", "Waters of"], 0, "לא ספיר כללי: בלי article."),
      gap("Children go to ___ school at eight.", ["-", "the", "a", "an"], 0, "go to school: בלי article."),
      gap("In general, she likes ___ cats.", ["-", "the", "a", "an"], 0, "כללי ברבים: בלי article."),
    ],
  ),
  lesson(
    "The with adjectives and groups (the + תואר)",
    "the + תואר מדבר על קבוצה של אנשים: the rich, the poor, the old, the young, the unemployed. הפועל ברבים: The poor need help. The young are our future.",
    [
      gap("The poor ___ more help.", ["need", "needs", "is needing", "has needed"], 0, "קבוצה ברבים."),
      gap("We should respect ___ old.", ["the", "an", "a", "some"], 0, "the old."),
      gap("___ unemployed are looking for jobs.", ["The", "A", "An", "-"], 0, "the unemployed."),
    ],
  ),
  lesson(
    "Some, any, no and none (some, any, no, none)",
    "some בחיוב ובהצעות (Would you like some tea?), any בשאלה ושלילה (I don't have any money), no עם פועל חיובי (I have no money), none לבד (How many came? None).",
    [
      gap("I have ___ money, so I can't buy it.", ["no", "any", "none", "some of"], 0, "no + שם עצם."),
      gap("Would you like ___ tea?", ["some", "many", "no", "none"], 0, "הצעה: some."),
      gap("How many books did you buy? ___.", ["None", "No", "Any", "Not"], 0, "תשובה קצרה: None."),
    ],
  ),
  lesson(
    "Each, every, both, either and neither (each, every, both, either, neither)",
    "each/every + יחיד (Each student has a book). both = שניהם ברבים (Both brothers are tall). either = אחד משניים (Either bag is fine). neither = אף אחד משניים (Neither answer is right).",
    [
      gap("___ student has a book.", ["Every", "Both", "All", "Many"], 0, "every + יחיד."),
      gap("Both of my brothers ___ tall.", ["are", "is", "be", "was"], 0, "both + רבים."),
      gap("___ of the two bags is red. They are both blue.", ["Neither", "Both", "All", "Each"], 0, "אף אחד משניים."),
    ],
  ),

  // --- Week 26: quantifiers ---------------------------------------------------
  lesson(
    "Much, many, a lot of and plenty of (הרבה)",
    "much עם לא ספירים (בדרך כלל בשאלה ושלילה: There isn't much milk). many עם ספירים (How many people came?). a lot of ו-plenty of בכל המקרים בחיוב: We have a lot of time. There is plenty of food.",
    [
      gap("There isn't ___ milk left.", ["much", "many", "a few", "few"], 0, "לא ספיר בשלילה: much."),
      gap("How ___ people came to the party?", ["many", "much", "a little", "little"], 0, "ספיר: many."),
      gap("We have ___ time, so let's relax.", ["plenty of", "many", "a few", "few"], 0, "plenty of time."),
    ],
  ),
  lesson(
    "Few, a few, little and a little (מעט וקצת)",
    "few ו-little בעלי משמעות שלילית: מעט מדי (I have few friends here). a few ו-a little חיוביים: יש קצת (I have a few friends here). few עם ספירים, little עם לא ספירים.",
    [
      gap("I have ___ friends here. I feel lonely.", ["few", "a few", "a little", "little"], 0, "מעט מדי: few."),
      gap("I have ___ friends here, so I am happy.", ["a few", "few", "little", "a little"], 0, "יש קצת: a few."),
      gap("There is ___ milk. Let's buy more.", ["little", "few", "a few", "a lot"], 0, "לא ספיר, מעט מדי: little."),
    ],
  ),
  lesson(
    "A number of, a great deal of and the majority of (ביטויי כמות)",
    "a number of + ספירים רבים (A number of people were late). a great deal of + לא ספירים (A great deal of work remains). the majority of: רוב (The majority of students passed).",
    [
      gap("A number of people ___ late for the meeting.", ["were", "was", "is", "has"], 0, "a number of + רבים."),
      gap("A great deal of work ___ to be done.", ["remains", "remain", "are", "have"], 0, "לא ספיר: יחיד."),
      gap("The majority of students ___ the exam.", ["passed", "passes", "has passed", "is passing"], 0, "the majority of + רבים."),
    ],
  ),
  lesson(
    "All, most, some and none of (כולם, רובם, חלקם, אף אחד)",
    "All of, most of, some of ו-none of באים עם the או כינוי: All of the students came. Most of my friends live here. None of them was late (או were). שימו לב: whole = שלם (the whole day).",
    [
      gap("___ of the students came. Nobody stayed home.", ["All", "None", "Few", "Little"], 0, "כולם: All."),
      gap("Most of my friends ___ in this city.", ["live", "lives", "is living", "has lived"], 0, "most of my friends + רבים."),
      gap("I spent the ___ day reading.", ["whole", "all of", "most", "none"], 0, "the whole day."),
    ],
  ),
  lesson(
    "Review: quantity (חזרה על כמות)",
    "חזרה: much/many, little/few, a little/a few, a number of, the majority of, all/most/some/none of. קודם בדקו אם השם ספיר או לא.",
    [
      gap("How ___ money do you have?", ["much", "many", "few", "a few"], 0, "money לא ספיר."),
      gap("There are only ___ chairs. We need more.", ["a few", "a little", "much", "a great deal"], 0, "ספיר רבים: a few."),
      gap("___ of the water was clean.", ["None", "Few", "Many", "Both"], 0, "None of the water."),
    ],
  ),

  // --- Week 27: comparatives and superlatives --------------------------------
  lesson(
    "As ... as and not as ... as (as ... as)",
    "as + תואר + as מציין שוויון: She is as tall as her brother. not as ... as מציין פחות: This phone is not as expensive as that one. אפשר: twice as fast as, half as much as.",
    [
      gap("My bag is as big ___ yours.", ["as", "than", "like", "that"], 0, "as ... as."),
      gap("She is not ___ tall as her sister.", ["as", "so than", "more", "than"], 0, "not as tall as."),
      gap("This car is twice ___ fast as that one.", ["as", "more", "than", "so"], 0, "twice as fast as."),
    ],
  ),
  lesson(
    "Modifying comparatives: much, far, slightly (שינוי הדרגה)",
    "much, far, a lot מחזקים: This room is much bigger. a bit, slightly, a little מחלישים: Today is slightly colder. השתמשו בהם לפני comparative, לא לפני תואר רגיל.",
    [
      gap("This room is ___ bigger than the old one.", ["much", "very", "most", "so"], 0, "much + comparative."),
      gap("Today is ___ colder than yesterday, just one degree.", ["slightly", "far", "much", "a lot"], 0, "הפרש קטן: slightly."),
      gap("Her house is ___ bigger than ours.", ["far", "very", "most", "too"], 0, "far bigger."),
    ],
  ),
  lesson(
    "The more ..., the better (ככל ש...)",
    "the + comparative, the + comparative מבטא שני דברים שגדלים יחד: The more you practice, the better you get. The earlier we leave, the sooner we arrive.",
    [
      gap("The more you practice, the ___ you get.", ["better", "best", "good", "well"], 0, "the better."),
      gap("The warmer the weather, the ___ I feel.", ["better", "best", "good", "more good to"], 0, "the better."),
      gap("The earlier we leave, the ___ we will arrive.", ["sooner", "soon", "soonest", "most soon"], 0, "the sooner."),
    ],
  ),
  lesson(
    "Superlatives: by far, ever, in and of (דרגת על)",
    "the + superlative: the best, the most expensive. by far מחזק: by far the best. עם ever: It is the best movie I have ever seen. אחרי in (the class) או of (all the shops).",
    [
      gap("It is the best movie I have ___ seen.", ["ever", "never", "yet", "already"], 0, "superlative + ever."),
      gap("She is the tallest girl ___ the class.", ["in", "of", "from", "at"], 0, "in + מקום או קבוצה."),
      gap("This is ___ the most beautiful place I know.", ["by far", "far by", "very", "much of"], 0, "by far the most."),
    ],
  ),
  lesson(
    "Same, similar, different and like (same, similar, different)",
    "the same as: My shoes are the same as yours. similar to: Your bag is similar to mine. different from (או than/to): She is different from her sister. like = דומה ל: He looks like his father.",
    [
      gap("My shoes are the same ___ yours.", ["as", "like", "than", "to"], 0, "the same as."),
      gap("Your bag is similar ___ mine.", ["to", "as", "than", "from"], 0, "similar to."),
      gap("She is different ___ her sister.", ["from", "with", "as", "like"], 0, "different from."),
    ],
  ),

  // --- Week 28: adjectives: order and strength -------------------------------
  lesson(
    "Order of adjectives (סדר התארים)",
    "הסדר: דעה, גודל, גיל, צורה, צבע, מוצא, חומר + שם עצם: a beautiful small old round red wooden table. בפועל משתמשים בשניים או שלושה: a nice old house, two big brown dogs.",
    [
      pick("Which phrase is correct? (car)", "איזה ביטוי נכון? (car)", ["a small red car", "a red small car", "red a small car", "a car small red"], 0, "גודל לפני צבע."),
      pick("Which phrase is correct? (house)", "איזה ביטוי נכון? (house)", ["a nice old house", "an old nice house", "a house old nice", "old a nice house"], 0, "דעה לפני גיל."),
      pick("Which phrase is correct? (dogs)", "איזה ביטוי נכון? (dogs)", ["two big brown dogs", "two brown big dogs", "big two brown dogs", "two dogs big brown"], 0, "גודל לפני צבע."),
    ],
  ),
  lesson(
    "Gradable and non-gradable adjectives (תארים מדורגים ולא מדורגים)",
    "תארים רגילים מקבלים very: very tired, very good. תארים חזקים או מוחלטים (exhausted, fantastic, impossible) מקבלים absolutely/completely: absolutely exhausted. לא אומרים very exhausted.",
    [
      gap("I am ___ exhausted after the trip.", ["absolutely", "very", "a bit", "more"], 0, "תואר חזק: absolutely."),
      gap("The soup is ___ hot.", ["very", "absolutely", "completely", "totally"], 0, "תואר רגיל: very."),
      gap("It was ___ impossible to open the door.", ["completely", "very", "quite a lot", "more"], 0, "completely impossible."),
    ],
  ),
  lesson(
    "-ed and -ing adjectives (תארי ed ו-ing)",
    "תואר ed מתאר איך אדם מרגיש (I am bored); תואר ing מתאר מה גורם לכך (The film is boring). He is interested in art, because art is interesting to him.",
    [
      gap("I was ___ by the news.", ["surprised", "surprising", "surprise", "surprises"], 0, "איך אני הרגשתי: surprised."),
      gap("The movie was very ___.", ["boring", "bored", "bore", "bores"], 0, "מה גרם: boring."),
      gap("She is ___ in music.", ["interested", "interesting", "interest", "interests"], 0, "איך היא מרגישה."),
    ],
  ),
  lesson(
    "Compound adjectives (תארים מורכבים)",
    "תארים מורכבים נוצרים ממספר ושם עצם בצורת יחיד: a ten-minute walk, a five-year-old boy. הם נכתבים עם מקף: well-known, old-fashioned, long-term. שם העצם אחרי המספר נשאר ביחיד.",
    [
      gap("It is a ten-___ walk.", ["minute", "minutes", "minuted", "minutely"], 0, "ten-minute walk."),
      gap("She has a five-year-___ son.", ["old", "olds", "older", "age"], 0, "five-year-old."),
      gap("He is a well-___ author.", ["known", "know", "knowing", "knew"], 0, "well-known."),
    ],
  ),
  lesson(
    "Adjectives after look, seem and feel (תארים אחרי look, seem, feel)",
    "אחרי look, seem, feel, sound, taste ו-smell בא תואר, לא תואר פועל: She looks happy. The soup tastes good. It sounds strange. אחרי פעלי פעולה בא adverb: She sings beautifully.",
    [
      gap("She looks ___.", ["happy", "happily", "happiness", "more happy to"], 0, "look + תואר."),
      gap("The soup tastes ___.", ["good", "well", "goodly", "better to"], 0, "taste + תואר."),
      gap("She sings ___.", ["beautifully", "beautiful", "beauty", "more beautiful"], 0, "פעולה: adverb."),
    ],
  ),

  // --- Week 29: adverbs -------------------------------------------------------
  lesson(
    "Adverbs of manner (איך)",
    "תואר פועל של אופן מתאר איך עושים משהו, ולרוב מוסיפים סיומת: carefully, quickly, quietly. חריגים: good → well, fast → fast, hard → hard. They work hard. (hardly = כמעט לא.)",
    [
      gap("He drives very ___.", ["carefully", "careful", "care", "careless"], 0, "תואר פועל: carefully."),
      gap("She sings ___.", ["well", "good", "goodly", "better to"], 0, "good → well."),
      gap("He works very ___. He is always tired.", ["hard", "hardly", "hardest", "harder"], 0, "hard = קשה."),
    ],
  ),
  lesson(
    "Position of adverbs (מיקום)",
    "תוארי תדירות לפני הפועל הראשי ואחרי be: She often goes to the beach. He is always late. תואר אופן בסוף: He reads the book quickly. תואר זמן בסוף או בתחילה: I went there yesterday.",
    [
      pick("Which sentence is correct? (often)", "איזה משפט נכון? (often)", ["She often goes to the beach.", "She goes to the often beach.", "Often she to the beach goes.", "She goes to often the beach."], 0, "often לפני הפועל."),
      pick("Which sentence is correct? (always)", "איזה משפט נכון? (always)", ["He is always late.", "He always is late.", "He is late always.", "Always he late is."], 0, "always אחרי be."),
      pick("Which sentence is correct? (quickly)", "איזה משפט נכון? (quickly)", ["He reads the book quickly.", "He reads quickly the book.", "Quickly he the book reads.", "He quickly the book reads."], 0, "תואר אופן בסוף."),
    ],
  ),
  lesson(
    "Degree adverbs (מידה)",
    "תוארי מידה מחזקים או מחלישים: very, extremely, really, quite, rather, fairly, pretty. quite = די, rather = די (לרוב לא רצוי), extremely = מאוד מאוד. The test was quite easy.",
    [
      gap("The soup is ___ hot, so be careful.", ["extremely", "enough", "a lot", "much"], 0, "extremely hot."),
      gap("The test was ___ easy, so everyone finished early.", ["quite", "much", "a lot", "enough"], 0, "quite easy = די קל."),
      gap("I am ___ tired. I need to sleep.", ["really", "real", "realize", "enough"], 0, "really tired."),
    ],
  ),
  lesson(
    "Focus adverbs: only, even, just, also (only, even, just, also)",
    "only, even, just ו-also באים לפני המילה שהם מדגישים, ומשנים את המשמעות: Only I saw him (אף אחד אחר). I only saw him (לא דיברתי איתו). Even children can do it.",
    [
      pick("Which sentence means nobody else saw him?", "איזה משפט אומר שאף אחד אחר לא ראה אותו?", ["Only I saw him.", "I only saw him.", "I saw only him.", "I saw him only."], 0, "Only I = רק אני."),
      gap("It is so easy that ___ a child can do it.", ["even", "only", "just", "also"], 0, "even = אפילו."),
      gap("She is a doctor. She ___ writes books.", ["also", "only", "yet", "ever"], 0, "also = גם."),
    ],
  ),
  lesson(
    "Sentence adverbs (תוארי פועל למשפט שלם)",
    "תואר כמו luckily, fortunately, apparently, obviously, clearly ו-hopefully מציין עמדה לגבי כל המשפט: Luckily, nobody was hurt. Apparently, he left early.",
    [
      gap("___, nobody was hurt in the accident.", ["Luckily", "Lucky", "Luck", "Lucked"], 0, "Luckily."),
      gap("___, he left early. That is what people say.", ["Apparently", "Apparent", "Appear", "Appears"], 0, "לפי מה שאומרים."),
      gap("___, she is the best player on the team.", ["Obviously", "Obvious", "Obvious to", "Obvious one"], 0, "ברור: Obviously."),
    ],
  ),

  // --- Week 30: emphasis with cleft sentences --------------------------------
  lesson(
    "It was ... that/who (it was ... that)",
    "המבנה הזה מדגיש חלק אחד במשפט: My brother broke the window → It was my brother who broke the window. We met yesterday → It was yesterday that we met. שימו לב: that/who אחרי המילה המודגשת.",
    [
      gap("It was my brother ___ broke the window.", ["who", "which", "where", "whose"], 0, "אדם: who."),
      gap("It was yesterday ___ we met.", ["that", "who", "where", "whose"], 0, "זמן: that."),
      gap("It is the music ___ I love.", ["that", "who", "where", "whom"], 0, "דבר: that."),
    ],
  ),
  lesson(
    "What I need is... (what I need is)",
    "משפט עם what מדגיש את מה שחשוב: I need a rest → What I need is a rest. What she did was call the police. What I like about him is his sense of humor.",
    [
      gap("___ I need is a rest.", ["What", "That", "Who", "How"], 0, "What I need is."),
      gap("What she did ___ call the police.", ["was", "were", "did", "had"], 0, "What she did was."),
      gap("What I like about him ___ his humor.", ["is", "does", "are", "do"], 0, "What I like is."),
    ],
  ),
  lesson(
    "All I want and The thing is (all, the thing, the reason)",
    "All I want is... (כל מה שאני רוצה), The only thing I need is..., The reason why I called is... המבנה מדגיש ומארגן: All I want is a quiet evening.",
    [
      gap("All I want ___ a quiet evening.", ["is", "does", "are", "have"], 0, "All I want is."),
      gap("The thing ___ worries me is the cost.", ["that", "what", "who", "where"], 0, "The thing that."),
      gap("The reason ___ I called is simple.", ["why", "who", "whose", "what"], 0, "The reason why."),
    ],
  ),
  lesson(
    "Do and does for emphasis (do להדגשה)",
    "אפשר להדגיש פועל בעזרת do/does/did לפני הפועל הראשי: I do want to come, but I can't. She does look tired. He did say sorry; I heard him. אחרי do בא פועל בצורה בסיסית.",
    [
      gap("I ___ want to come, but I can't.", ["do", "does", "did to", "am"], 0, "do want."),
      gap("She ___ look tired today.", ["does", "do", "is", "did to"], 0, "does look."),
      gap("He ___ say sorry. I heard him.", ["did", "does", "do", "was"], 0, "did say."),
    ],
  ),
  lesson(
    "Review: emphasis (חזרה על הדגשה)",
    "חזרה: It was ... that/who, What ... is, All I want is, do/does/did + פועל. בחרו את המילה שרוצים להדגיש.",
    [
      gap("It was my sister ___ called me.", ["who", "which", "where", "whose"], 0, "It was ... who."),
      gap("___ I want is a cold drink.", ["What", "That", "Who", "How"], 0, "What I want is."),
      gap("I ___ like this song! It's my favorite.", ["do", "does", "did to", "am"], 0, "do like."),
    ],
  ),

  // --- Week 31: inversion after negative adverbs -----------------------------
  lesson(
    "Never have I (היפוך אחרי never, rarely)",
    "אחרי never, rarely, seldom ו-hardly בתחילת משפט הופכים נושא ופועל עזר: Never have I seen such a beautiful place. Rarely do we eat out. זה מדגיש ורשמי.",
    [
      gap("Never ___ I seen such a beautiful place.", ["have", "did", "had to", "am"], 0, "Never have I seen."),
      gap("Rarely ___ we eat out.", ["do", "are", "have to", "does"], 0, "Rarely do we."),
      gap("Seldom ___ she complain.", ["does", "is", "has to", "do"], 0, "Seldom does she."),
    ],
  ),
  lesson(
    "Not only ... but also (לא רק ... אלא גם)",
    "Not only בתחילת משפט מחייב היפוך: Not only did she win, but she also broke the record. No sooner ... than: No sooner had I sat down than the phone rang. Hardly had ... when.",
    [
      gap("Not only ___ she win, but she also broke the record.", ["did", "was", "had to", "has"], 0, "Not only did she win."),
      gap("No sooner had I sat down ___ the phone rang.", ["than", "when", "that", "as"], 0, "No sooner ... than."),
      gap("Hardly had we arrived ___ it started to rain.", ["when", "than", "that", "while"], 0, "Hardly ... when."),
    ],
  ),
  lesson(
    "Only after, only when, not until (רק אחרי)",
    "Only after, Only when ו-Not until בתחילת משפט גורמים להיפוך בחלק השני: Only after I left did I realize my mistake. Not until midnight did the noise stop.",
    [
      gap("Only after I left ___ I realize my mistake.", ["did", "had", "was", "do"], 0, "Only after ... did I."),
      gap("Not until midnight ___ the noise stop.", ["did", "was", "had", "does"], 0, "Not until ... did."),
      gap("Only when she called ___ I understand the problem.", ["did", "had", "was", "would to"], 0, "Only when ... did."),
    ],
  ),
  lesson(
    "So and such with inversion (so ו-such עם היפוך)",
    "אפשר להתחיל ב-so/such ולהפוך: So tired was he that he fell asleep at the table. Such was the noise that nobody could sleep. זה ספרותי ורשמי.",
    [
      gap("So tired ___ he that he fell asleep.", ["was", "had", "did", "is to"], 0, "So tired was he."),
      gap("Such ___ the noise that nobody could sleep.", ["was", "did", "had", "has"], 0, "Such was."),
      gap("Little ___ I know how my life would change.", ["did", "had", "was", "do"], 0, "Little did I know."),
    ],
  ),
  lesson(
    "Review: inversion (חזרה על היפוך)",
    "חזרה: היפוך אחרי never, rarely, seldom, not only, no sooner, hardly, only after, not until, little. סדר: מילה שלילית, פועל עזר, נושא, פועל.",
    [
      pick("Which sentence is correct?", "איזה משפט נכון?", ["Never have I felt so happy.", "Never I have felt so happy.", "Never did I felt so happy.", "Never I felt so happy."], 0, "Never have I."),
      gap("Not only ___ he late, but he also forgot the tickets.", ["was", "did", "has", "do"], 0, "Not only was he late."),
      gap("Rarely ___ he speak in public.", ["does", "is", "has", "do to"], 0, "Rarely does he."),
    ],
  ),

  // --- Week 32: linking contrast and concession ------------------------------
  lesson(
    "Although, though and even though (למרות ש)",
    "although, though ו-even though פותחים משפט נגדי ואחריהם בא נושא ופועל: Although it was raining, we went out. even though חזק יותר. אי אפשר להוסיף but במשפט.",
    [
      gap("___ it was raining, we went out.", ["Although", "Despite", "Because", "However"], 0, "although + משפט."),
      gap("He kept working ___ though he was very tired.", ["even", "despite", "in spite", "while to"], 0, "even though."),
      pick("Which sentence is correct?", "איזה משפט נכון?", ["Although I was hungry, I didn't eat.", "Although I was hungry, but I didn't eat.", "Although hungry I was but I didn't eat.", "Although I hungry, I didn't eat."], 0, "אין but עם although."),
    ],
  ),
  lesson(
    "Despite and in spite of (למרות)",
    "despite ו-in spite of באים עם שם עצם או ing, לא עם משפט: Despite the rain, we played. In spite of being tired, she went. אפשר גם despite the fact that + משפט.",
    [
      gap("___ the rain, we played soccer.", ["Despite", "Although", "Because", "However"], 0, "despite + שם עצם."),
      gap("She went to work in spite of ___ sick.", ["being", "she was", "to be", "is"], 0, "in spite of + ing."),
      gap("Despite the ___ that it was late, we stayed.", ["fact", "way", "case", "idea"], 0, "despite the fact that."),
    ],
  ),
  lesson(
    "However, nevertheless and whereas (עם זאת)",
    "however ו-nevertheless פותחים משפט חדש עם פסיק: It was cold. However, we went swimming. while ו-whereas מחברים שני דברים הפוכים: She is rich, whereas he is poor.",
    [
      gap("It was cold. ___, we went swimming.", ["However", "Although", "Because", "Despite"], 0, "However + פסיק."),
      gap("She is rich, ___ he is poor.", ["whereas", "because", "so", "despite"], 0, "ניגוד בין שניים: whereas."),
      gap("The food was expensive. ___, it was delicious.", ["Nevertheless", "Unless", "Because", "Whereas to"], 0, "עם זאת: nevertheless."),
    ],
  ),
  lesson(
    "Even so, still and all the same (בכל זאת)",
    "even so, still, yet ו-all the same פירושם בכל זאת: The road was dangerous. Even so, we drove. It was late, but she still came. no matter how = לא משנה כמה.",
    [
      gap("The road was dangerous. ___, we drove.", ["Even so", "Because", "Unless", "Whereas to"], 0, "even so = בכל זאת."),
      gap("It was late, but she ___ came.", ["still", "unless", "despite", "since"], 0, "still."),
      gap("No ___ how hard I try, I can't open it.", ["matter", "problem", "reason", "way"], 0, "no matter how."),
    ],
  ),
  lesson(
    "Review: contrast (חזרה על ניגוד)",
    "חזרה: although + משפט, despite + שם עצם או ing, however/nevertheless בתחילת משפט, whereas בין שניים הפוכים. בחרו לפי מה שבא אחרי המילה.",
    [
      gap("___ the cold, he went out without a coat.", ["Despite", "Although", "Because", "Whereas"], 0, "אחריה שם עצם."),
      gap("___ he was tired, he went to the party.", ["Although", "Despite", "In spite", "Because of"], 0, "אחריה משפט."),
      gap("I like tea, ___ my brother likes coffee.", ["whereas", "because", "so", "despite"], 0, "ניגוד: whereas."),
    ],
  ),

  // --- Week 33: cause, result and purpose ------------------------------------
  lesson(
    "Because, since, as and because of (סיבה)",
    "because, since ו-as + משפט: Since it was late, we went home. because of, due to ו-in view of + שם עצם: We stayed home because of the rain. Due to the strike, trains are late.",
    [
      gap("We stayed home ___ the rain.", ["because of", "because", "although", "so"], 0, "שם עצם: because of."),
      gap("___ it was late, we went home.", ["Since", "Despite", "Although", "However"], 0, "since = מכיוון ש."),
      gap("Trains are late ___ to the strike.", ["due", "because", "due of", "so"], 0, "due to."),
    ],
  ),
  lesson(
    "So, therefore and as a result (לכן)",
    "so ו-therefore ו-as a result ו-consequently מציינים תוצאה: It rained all day. As a result, the match was stopped. He studied hard, so he passed. Therefore בדרך כלל בכתיבה.",
    [
      gap("It was late. ___, we went home.", ["Therefore", "Because", "Although", "Despite"], 0, "therefore = לכן."),
      gap("He studied hard, ___ he did well.", ["so", "because", "although", "despite"], 0, "so = ולכן."),
      gap("It rained all day. As a ___, the match was stopped.", ["result", "reason", "cause", "because"], 0, "As a result."),
    ],
  ),
  lesson(
    "So that and in order that (כדי ש)",
    "so that / in order that + משפט (עם can/could/will/would): She spoke slowly so that everyone could understand. We left early in order that we would not be late. אחרי to בא פועל; אחרי so that בא נושא.",
    [
      gap("She spoke slowly so ___ everyone could understand.", ["that", "to", "for", "as"], 0, "so that."),
      gap("He wrote it down so that he ___ forget.", ["wouldn't", "hasn't", "won't to", "isn't"], 0, "so that he wouldn't."),
      gap("We left early in order ___ we would not be late.", ["that", "to", "for", "of"], 0, "in order that + משפט."),
    ],
  ),
  lesson(
    "So ... that and such ... that (כל כך ש)",
    "so + תואר/תואר פועל + that: It was so hot that we stayed inside. such + (a) + שם עצם + that: It was such a hot day that we stayed inside. לפני שם עצם בא such.",
    [
      gap("It was ___ hot that we stayed inside.", ["so", "such", "too", "enough"], 0, "so + תואר."),
      gap("It was ___ a hot day that we stayed inside.", ["such", "so", "too", "very"], 0, "such a + שם עצם."),
      gap("She speaks ___ fast that I can't follow.", ["so", "such", "too", "enough"], 0, "so + תואר פועל."),
    ],
  ),
  lesson(
    "Review: cause, result and purpose (חזרה)",
    "חזרה: because/since/as + משפט, because of/due to + שם עצם, so/therefore/as a result לתוצאה, to/in order to/so that למטרה. בדקו מה בא אחרי המילה.",
    [
      gap("He saved money ___ order to buy a bike.", ["in", "for", "so", "by"], 0, "in order to."),
      gap("We went home early ___ the rain.", ["because of", "because", "so", "although"], 0, "שם עצם: because of."),
      gap("I was tired, ___ I went to bed early.", ["so", "because", "although", "despite"], 0, "תוצאה: so."),
    ],
  ),

  // --- Week 34: time, addition and order -------------------------------------
  lesson(
    "While, as, when, until and as soon as (זמן)",
    "while/as: פעולות באותו זמן. when: בזמן ש. until: עד ש. as soon as: ברגע ש. by the time: עד ש. אחרי מילות זמן בעתיד משתמשים בהווה: I will call as soon as I arrive.",
    [
      gap("Call me ___ you arrive.", ["as soon as", "until", "while", "since"], 0, "ברגע ש: as soon as."),
      gap("I will wait ___ you come back.", ["until", "by", "since", "for"], 0, "until."),
      gap("I read a book ___ I was waiting.", ["while", "during", "for", "until"], 0, "while + משפט."),
    ],
  ),
  lesson(
    "Meanwhile, afterwards and eventually (בינתיים ובסוף)",
    "meanwhile = בינתיים, afterwards = אחר כך, later = אחר כך, eventually = בסופו של דבר: We waited for hours. Eventually, the bus came. אלה מחברים משפטים.",
    [
      gap("We waited for hours. ___, the bus came.", ["Eventually", "Meanwhile", "Despite", "Unless"], 0, "בסוף: eventually."),
      gap("I was cooking dinner. ___, he was washing the dishes.", ["Meanwhile", "Eventually", "Although", "Because"], 0, "בו בזמן: meanwhile."),
      gap("We had lunch and ___ went for a walk.", ["afterwards", "because", "whereas", "despite"], 0, "afterwards = אחר כך."),
    ],
  ),
  lesson(
    "Adding ideas (תוספת)",
    "מוסיפים רעיון עם also, in addition, moreover, furthermore ו-besides: The hotel is cheap. Moreover, it is near the beach. as well as + שם עצם או ing: As well as singing, she plays the piano.",
    [
      gap("The hotel is cheap. ___, it is near the beach.", ["Moreover", "However", "Therefore", "Although"], 0, "תוספת: moreover."),
      gap("She sings, and she plays the piano ___.", ["as well", "so", "because", "although"], 0, "as well = גם."),
      gap("The room is large and quiet. In ___, it has a nice view.", ["addition", "additional", "adding", "add"], 0, "In addition."),
    ],
  ),
  lesson(
    "Sequencing and concluding (סדר וסיכום)",
    "מסדרים טקסט עם First, Secondly, Next, Finally, In conclusion, To sum up. הם עוזרים לקורא: First, mix the eggs. Next, add the milk. Finally, bake it. In conclusion, the plan is good.",
    [
      gap("First, mix the eggs. ___, add the milk. Then bake the cake.", ["Next", "Because", "In conclusion", "However"], 0, "אחר כך: Next."),
      pick("Which words end a text?", "אילו מילים מסיימות טקסט?", ["In conclusion", "First of all", "For example", "On the other hand"], 0, "In conclusion = לסיכום."),
      gap("That was my last point. ___, I would like to thank everyone.", ["Finally", "For example", "Secondly", "However"], 0, "Finally."),
    ],
  ),
  lesson(
    "Opinions and examples (דעה ודוגמאות)",
    "דעה: In my view, As far as I am concerned, I believe. דוגמה: for example, for instance, such as. In my view, exercise is important. Many fruits, such as apples, are healthy.",
    [
      gap("In my ___, exercise is important.", ["view", "way", "side", "case"], 0, "In my view."),
      gap("Many fruits, ___ as apples, are healthy.", ["such", "so", "like to", "as"], 0, "such as."),
      gap("It has many benefits. For ___, it saves time.", ["instance", "conclusion", "reason", "addition to"], 0, "For instance."),
    ],
  ),

  // --- Week 35: phrasal verbs 1 -----------------------------------------------
  lesson(
    "Separable phrasal verbs (פעלים שמפרידים)",
    "בפעלים רבים עם מושא אפשר להפריד: turn off the light / turn the light off. אם המושא הוא כינוי, חייבים להפריד: turn it off (לא turn off it). pick them up.",
    [
      pick("Which sentence is correct? (it)", "איזה משפט נכון? (it)", ["Turn it off.", "Turn off it.", "Off turn it.", "Turn it off it."], 0, "כינוי באמצע."),
      pick("Which sentence is correct? (them)", "איזה משפט נכון? (them)", ["Pick them up.", "Pick up them.", "Up pick them.", "Pick up them up."], 0, "כינוי באמצע."),
      pick("Which sentence is NOT correct?", "איזה משפט לא נכון?", ["Please give up it.", "Please give it up.", "Please give up smoking.", "Please give smoking up."], 0, "give up it אינו נכון."),
    ],
  ),
  lesson(
    "Inseparable phrasal verbs (פעלים שלא מפרידים)",
    "בפעלים כמו look after, get over, run into ו-take after אין להפריד: She looks after her grandmother. I got over the flu. I ran into an old friend. המושא תמיד אחרי החלק האחרון.",
    [
      gap("She ___ after her grandmother.", ["looks", "looks her", "looks it", "looking"], 0, "look after her grandmother."),
      gap("I ran ___ an old friend yesterday.", ["into", "up", "away", "off"], 0, "run into = לפגוש במקרה."),
      pick("Which sentence is correct?", "איזה משפט נכון?", ["I look after my dog.", "I look my dog after.", "I look after it my dog.", "I after look my dog."], 0, "look after my dog."),
    ],
  ),
  lesson(
    "Three-part phrasal verbs (פעלים בני שלוש מילים)",
    "יש פעלים עם שתי מילות יחס: look forward to, put up with, run out of, get on with, come up with. אחרי to (look forward to) בא ing או שם עצם: I look forward to seeing you.",
    [
      gap("I look forward ___ seeing you.", ["to", "for", "at", "on"], 0, "look forward to."),
      gap("We have run ___ of milk.", ["out", "off", "up", "away"], 0, "run out of."),
      gap("I can't put ___ with this noise.", ["up", "on", "down", "away"], 0, "put up with = לסבול."),
    ],
  ),
  lesson(
    "Phrasal verbs with up and down (up ו-down)",
    "up מציין השלמה או עלייה (use up, wake up, grow up). down מציין ירידה או הפסקה (break down, turn down, calm down, write down). Please write down my number.",
    [
      gap("My car broke ___ on the way.", ["down", "up", "off", "in"], 0, "break down."),
      gap("Please write ___ my phone number.", ["down", "up", "off", "away"], 0, "write down."),
      gap("They turned ___ my offer. I'm sad.", ["down", "up", "off", "on"], 0, "turn down = לדחות."),
    ],
  ),
  lesson(
    "Review: phrasal verbs 1 (חזרה)",
    "חזרה: הפרדה עם כינוי (turn it off), פעלים שלא מפרידים (look after), פעלים בני שלוש מילים (look forward to). בדקו אם המושא כינוי.",
    [
      gap("Don't give ___. Try again!", ["up", "out", "at", "by"], 0, "give up = לוותר."),
      gap("It's cold. ___ on your coat.", ["Put", "Take", "Give", "Turn"], 0, "put on."),
      pick("Which means to find information in a book?", "איזה פירושו למצוא מידע בספר?", ["look up", "look after", "look forward to", "look like"], 0, "look up."),
    ],
  ),

  // --- Week 36: phrasal verbs 2 -----------------------------------------------
  lesson(
    "Phrasal verbs with out (פעלים עם out)",
    "find out = לגלות, work out = לפתור או להתאמן, carry out = לבצע, point out = לציין, run out = להיגמר, sort out = לסדר. I want to find out the answer. We carried out the plan.",
    [
      gap("I want to find ___ the answer.", ["out", "up", "off", "on"], 0, "find out."),
      gap("The police carried ___ a search.", ["out", "off", "up", "in"], 0, "carry out."),
      gap("Can you point ___ the mistake?", ["out", "off", "up", "in"], 0, "point out."),
    ],
  ),
  lesson(
    "Phrasal verbs with on and off (פעלים עם on ו-off)",
    "carry on / go on = להמשיך, put off = לדחות, set off = לצאת לדרך, take off = להמריא, call off = לבטל, switch on/off = להדליק ולכבות. The match was called off because of rain.",
    [
      gap("The meeting was put ___ until Monday.", ["off", "on", "out", "away"], 0, "put off = נדחה."),
      gap("The plane took ___ at six.", ["off", "on", "up", "out"], 0, "take off."),
      gap("The match was called ___ because of the rain.", ["off", "on", "out", "in"], 0, "call off = בוטל."),
    ],
  ),
  lesson(
    "Phrasal verbs with in and away (פעלים עם in ו-away)",
    "give in = להיכנע, take in = להבין או לקלוט, put away = לסדר, get away = לברוח, throw away = לזרוק, run away = לברוח. Put your toys away. The thief got away.",
    [
      gap("Please put your toys ___.", ["away", "in", "on", "up"], 0, "put away."),
      gap("The police arrived too late. The thief had already run ___.", ["away", "on", "in", "up"], 0, "run away."),
      gap("He finally gave ___ and told the truth.", ["in", "out", "off", "away to"], 0, "give in = נכנע."),
    ],
  ),
  lesson(
    "Phrasal verbs for travel and work (נסיעות ועבודה)",
    "check in = להיכנס למלון או לטיסה, check out = לעזוב מלון, set off = לצאת, pick up = לאסוף, take over = להשתלט או לקבל תפקיד, hand in = למסור, fill in = למלא טופס. Please fill in this form.",
    [
      gap("We checked ___ at the hotel at noon.", ["in", "off", "on", "away"], 0, "check in."),
      gap("Please fill ___ this form.", ["in", "off", "on", "away"], 0, "fill in."),
      gap("Please hand ___ your homework by Friday.", ["in", "on", "off", "away"], 0, "hand in."),
    ],
  ),
  lesson(
    "Review: phrasal verbs 2 (חזרה)",
    "חזרה: out, on, off, in, away, up, down. אותו פועל משנה משמעות עם מילה אחרת: take off, take over, take in. השתמשו בהקשר כדי להבין.",
    [
      pick("Which means to do something at a later time?", "איזה פירושו לדחות?", ["put off", "put on", "put away", "put in"], 0, "put off = לדחות."),
      pick("Which means to stop working (a machine)?", "איזה פירושו להתקלקל?", ["break down", "break up", "break in", "break off"], 0, "break down."),
      gap("We have no sugar. We ran ___ of it.", ["out", "off", "up", "away"], 0, "run out of."),
    ],
  ),

  // --- Week 37: dependent prepositions ---------------------------------------
  lesson(
    "Adjective + preposition (תואר + מילת יחס)",
    "תארים רבים באים עם מילת יחס קבועה: afraid of, good at, keen on, responsible for, interested in, famous for, similar to. She is responsible for the budget.",
    [
      gap("She is afraid ___ dogs.", ["of", "at", "in", "to"], 0, "afraid of."),
      gap("He is good ___ playing chess.", ["at", "of", "in", "for"], 0, "good at."),
      gap("She is responsible ___ the budget.", ["for", "of", "to", "at"], 0, "responsible for."),
    ],
  ),
  lesson(
    "Verb + preposition (פועל + מילת יחס)",
    "גם לפעלים יש מילת יחס קבועה: depend on, believe in, belong to, apologize for, listen to, wait for, agree with. It depends on the weather. Who does this bag belong to?",
    [
      gap("It depends ___ the weather.", ["on", "of", "in", "at"], 0, "depend on."),
      gap("I listen ___ music every day.", ["to", "at", "for", "in"], 0, "listen to."),
      gap("Please wait ___ me.", ["for", "to", "at", "of"], 0, "wait for."),
    ],
  ),
  lesson(
    "Noun + preposition (שם עצם + מילת יחס)",
    "לשמות עצם יש מילת יחס קבועה: a reason for, an answer to, an increase in, a problem with, a photo of, a cause of. There was an increase in prices.",
    [
      gap("There was an increase ___ prices.", ["in", "of", "to", "on"], 0, "increase in."),
      gap("What is the answer ___ this question?", ["to", "of", "for", "at"], 0, "answer to."),
      gap("This is a picture ___ my family at the beach.", ["of", "to", "for", "at"], 0, "picture of."),
    ],
  ),
  lesson(
    "Fixed phrases with prepositions (ביטויים קבועים)",
    "ביטויים קבועים: in charge of, by mistake, on purpose, in fact, at least, on time, in time, out of date. I took your umbrella by mistake. I did it on purpose.",
    [
      gap("I took your umbrella ___ mistake. Sorry!", ["by", "in", "on", "at"], 0, "by mistake."),
      gap("He broke the cup ___ purpose.", ["on", "by", "in", "with"], 0, "on purpose."),
      gap("She is in charge ___ the project.", ["of", "for", "on", "at"], 0, "in charge of."),
    ],
  ),
  lesson(
    "Review: prepositions after words (חזרה)",
    "חזרה: תואר, פועל ושם עצם קשורים למילות יחס קבועות. למדו את הצירוף כולו, לא רק את המילה: afraid of, depend on, answer to.",
    [
      gap("I am tired ___ waiting. Let's go.", ["of", "at", "to", "on"], 0, "tired of."),
      gap("We are interested ___ art.", ["in", "at", "of", "on"], 0, "interested in."),
      gap("She apologized ___ being late.", ["for", "of", "to", "at"], 0, "apologize for."),
    ],
  ),

  // --- Week 38: word formation ------------------------------------------------
  lesson(
    "Negative prefixes (תחיליות שליליות)",
    "תחיליות שליליות מהפכות את המשמעות: unhappy, disagree, impossible, incorrect, illegal, misunderstand. למשל impossible ו-illegal.",
    [
      gap("It is ___ to finish this in an hour. It is too hard.", ["impossible", "possible", "easy", "simple"], 0, "im + possible."),
      gap("I ___ with you. I think you are wrong.", ["disagree", "agree", "like", "accept"], 0, "dis + agree."),
      gap("It is ___ to drive without a license.", ["illegal", "legal", "simple", "proper"], 0, "il + legal."),
    ],
  ),
  lesson(
    "Noun endings (סיומות לשמות עצם)",
    "אפשר ליצור שם עצם מפועל או מתואר: agree → agreement, educate → education, able → ability, teach → teacher, happy → happiness. שם העצם מציין פעולה, מצב או אדם.",
    [
      gap("They reached an ___ after a long talk. (agree)", ["agreement", "agree", "agreeing", "agreed"], 0, "agreement."),
      gap("She is a good ___ . (teach)", ["teacher", "teach", "teaching", "taught"], 0, "teacher."),
      gap("Good ___ is important for children. (educate)", ["education", "educate", "educated", "educating"], 0, "education."),
    ],
  ),
  lesson(
    "Adjective endings (סיומות לתארים)",
    "אפשר ליצור תואר משם עצם או מפועל: care → careful (עם) או careless (בלי), danger → dangerous, create → creative (מפועל), nation → national, comfort → comfortable. careful = מלא ב-care, careless = בלי care.",
    [
      gap("Be ___ with the knife. It's sharp. (care)", ["careful", "careless", "caring", "carefully"], 0, "careful = זהיר."),
      gap("It is a ___ road with many accidents. (danger)", ["dangerous", "danger", "dangerously", "dangers"], 0, "dangerous."),
      gap("The sofa is very ___ . (comfort)", ["comfortable", "comfort", "comforts", "comforting"], 0, "comfortable."),
    ],
  ),
  lesson(
    "Verb endings (סיומות לפעלים)",
    "אפשר ליצור פועל מתואר: wide → widen, weak → weaken. They want to widen the road. The storm will weaken by morning.",
    [
      gap("They want to ___ the road. It is too narrow.", ["widen", "wide", "widely", "width"], 0, "wide → widen."),
      gap("The long illness began to ___ him. (weak)", ["weaken", "weak", "weakly", "weakest"], 0, "weak → weaken."),
      gap("The city wants to ___ the street. It is too narrow.", ["widen", "wide", "widely", "width"], 0, "widen."),
    ],
  ),
  lesson(
    "Review: word formation (חזרה)",
    "חזרה: תחיליות הופכות משמעות (unhappy, disagree, impossible), וסיומות משנות סוג מילה (agreement, careful, widen). שאלו איזה סוג מילה חסר במשפט: שם עצם, תואר, פועל או תואר פועל.",
    [
      gap("She is a ___ person. She always helps. (help)", ["helpful", "help", "helping", "helpfully"], 0, "helpful."),
      gap("That ___ was my fault. I thought she was angry, but she was not.", ["misunderstanding", "understanding", "understand", "understood"], 0, "mis + understand."),
      gap("The room was ___ and nobody could sleep. (noise)", ["noisy", "noise", "noises", "the noise"], 0, "noisy."),
    ],
  ),

  // --- Week 39: question forms and tags --------------------------------------
  lesson(
    "Subject and object questions (שאלות על נושא ומושא)",
    "שאלה על הנושא לא משתמשת ב-do/did: Who called you? What happened? שאלה על המושא כן: Who did you call? What did you see?",
    [
      pick("Which question is correct? (called)", "איזו שאלה נכונה? (called)", ["Who called you?", "Who did call you?", "Who does called you?", "Who you called?"], 0, "שאלה על הנושא בלי did."),
      pick("Which question is correct? (see)", "איזו שאלה נכונה? (see)", ["What did you see?", "What you saw?", "What did you saw?", "What saw you?"], 0, "שאלה על המושא עם did."),
      pick("Which question is correct? (lives)", "איזו שאלה נכונה? (lives)", ["Who lives next door?", "Who does live next door?", "Who is live next door?", "Who live next door?"], 0, "who + פועל עם s."),
    ],
  ),
  lesson(
    "Indirect questions (שאלות עקיפות)",
    "לשאלה מנומסת משתמשים בסדר רגיל, בלי do/does/did: Could you tell me where the bank is? Do you know what time it opens? I wonder if she is coming.",
    [
      gap("Could you tell me where the post office ___?", ["is", "is it", "does", "it is"], 0, "סדר רגיל."),
      gap("Do you know what time the bank ___?", ["opens", "does open", "open does", "it opens"], 0, "בלי does."),
      gap("I wonder ___ she will come.", ["if", "what", "who", "do"], 0, "I wonder if."),
    ],
  ),
  lesson(
    "Negative questions (שאלות שליליות)",
    "שאלה שלילית (Isn't it...? Don't you...?) מציגה הפתעה או מבקשת אישור: Isn't it a beautiful day? Didn't you know? Haven't you finished yet?",
    [
      gap("___ it a beautiful day?", ["Isn't", "Doesn't", "Hasn't", "Won't"], 0, "Isn't it."),
      gap("___ you hear the noise? It was so loud!", ["Didn't", "Isn't", "Haven't", "Doesn't"], 0, "Didn't you hear."),
      gap("___ she finished her homework yet?", ["Hasn't", "Isn't", "Didn't", "Doesn't"], 0, "Hasn't she finished."),
    ],
  ),
  lesson(
    "Question tags (זנב שאלה)",
    "משפט חיובי עם זנב שלילי, ושלילי עם זנב חיובי: You like pizza, don't you? She isn't here, is she? בעזרת מודלים: You can swim, can't you? אחרי let's: Let's go, shall we?",
    [
      gap("You like pizza, ___?", ["don't you", "do you", "aren't you", "isn't it"], 0, "חיובי + שלילי."),
      gap("She isn't here, ___?", ["is she", "isn't she", "does she", "is it"], 0, "שלילי + חיובי."),
      gap("Let's go, ___?", ["shall we", "will we", "don't we", "do we"], 0, "Let's, shall we?"),
    ],
  ),
  lesson(
    "Short answers and agreeing (תשובות קצרות והסכמה)",
    "תשובה קצרה חוזרת על פועל העזר: Have you finished? Yes, I have. Can he swim? No, he can't. להסכים: So do I (גם אני, בחיוב), Neither do I (גם אני לא, בשלילה).",
    [
      gap("I like tea. — So ___ I.", ["do", "am", "have", "did"], 0, "so do I."),
      gap("I don't like cold weather. — Neither ___ I.", ["do", "am", "have", "did"], 0, "neither do I."),
      gap("Have you finished? Yes, I ___.", ["have", "do", "am", "did"], 0, "Yes, I have."),
    ],
  ),

  // --- Week 40: ellipsis and substitution ------------------------------------
  lesson(
    "Leaving words out after and and but (השמטה)",
    "כשאין צורך, משמיטים מילים חוזרות: She opened the door and (she) walked in. He can sing but (he) can't dance. I'd like to go, but I can't (go).",
    [
      pick("Which sentence leaves out words correctly?", "איזה משפט משמיט מילים נכון?", ["She opened the door and walked in.", "She opened the door and walked in she.", "She and opened the door walked in.", "She opened and the door walked in."], 0, "משמיטים את הנושא החוזר."),
      gap("He can sing but ___ dance.", ["can't", "don't", "isn't", "hasn't"], 0, "can't + פועל: can't dance. הנושא he מושמט אחרי but."),
      gap("I want to go, but I ___.", ["can't", "am", "isn't", "haven't"], 0, "I can't (go)."),
    ],
  ),
  lesson(
    "So and not instead of a clause (so ו-not במקום משפט)",
    "אחרי think, hope, expect, believe, suppose, guess משתמשים ב-so במקום משפט חיובי וב-not לשלילי: Will it rain? I think so. I hope not. אחרי afraid: I'm afraid so / I'm afraid not.",
    [
      gap("Will it rain tomorrow? I hope ___.", ["not", "no", "so not", "never"], 0, "I hope not."),
      gap("Is he coming? I think ___.", ["so", "it", "yes it", "that"], 0, "I think so."),
      gap("Will you finish today? I'm afraid ___.", ["not", "no to", "never", "so not"], 0, "I'm afraid not."),
    ],
  ),
  lesson(
    "One, ones, do so and the same (one, ones, do so)",
    "one/ones מחליפים שם עצם שהוזכר: I like the red car, not the blue one. do so מחליף פעולה: Please sit down. Those who do so will be comfortable. the same: I'll have the same.",
    [
      gap("I like the red car, not the blue ___.", ["one", "it", "ones", "that"], 0, "שם עצם יחיד: one."),
      gap("Which shoes do you want? The black ___.", ["ones", "one", "it", "that"], 0, "שם עצם רבים: ones."),
      gap("I'll have the ___ as you.", ["same", "like", "equal", "similar to"], 0, "the same as."),
    ],
  ),
  lesson(
    "Avoiding repetition with to (to בלי פועל)",
    "אחרי want, would like, try, ask ועוד אפשר להשמיט את הפועל השני ולהשאיר to: Do you want to come? I would love to. I didn't call him, but I wanted to.",
    [
      gap("Do you want to come? I would love ___.", ["to", "to it", "so", "for"], 0, "I would love to."),
      gap("I didn't call him, but I wanted ___.", ["to", "it", "so", "that"], 0, "wanted to."),
      gap("She didn't go, but she was asked ___.", ["to", "it", "so", "that"], 0, "was asked to."),
    ],
  ),
  lesson(
    "Review: ellipsis and substitution (חזרה)",
    "חזרה: משמיטים מילים חוזרות; so/not במקום משפט; one/ones במקום שם עצם; to בלי פועל כשברור. המטרה: להישמע טבעי ולא לחזור על עצמנו.",
    [
      gap("Are you tired? I think ___.", ["so", "yes", "it", "that"], 0, "I think so."),
      gap("This pen is broken. Can I borrow another ___?", ["one", "ones", "it", "that"], 0, "another one."),
      gap("I don't want to go, but I have ___.", ["to", "it", "so", "not"], 0, "I have to."),
    ],
  ),

  // --- Week 41: final review ---------------------------------------------------
  lesson(
    "Final review: tenses (חזרה: זמנים)",
    "בחרו לפי הזמן: עכשיו (hasn't finished), קודם לעבר (had left), עתיד מושלם (will have finished). חפשו מילות רמז: yesterday, for, by the time, already.",
    [
      gap("When I arrived, the film ___ already started.", ["had", "has", "have", "was"], 0, "had already started."),
      gap("By next year, I ___ here for ten years.", ["will have lived", "will live", "lived", "have lived"], 0, "עתיד מושלם."),
      gap("I ___ here since 2015.", ["have lived", "lived", "am living", "had lived"], 0, "since: הווה מושלם."),
    ],
  ),
  lesson(
    "Final review: modals (חזרה: מודלים)",
    "חזרה: must/can't be (הסקה), should have (חרטה), needn't have (מיותר), had better (עצה), be able to (יכולת). התאימו את המודל לכוונה.",
    [
      gap("She isn't answering. She ___ be sleeping.", ["might", "should to", "has", "does"], 0, "אולי: might."),
      gap("It was a mistake. We ___ have gone there.", ["shouldn't", "mustn't", "can't", "don't"], 0, "shouldn't have."),
      gap("You ___ better leave now, or you will be late.", ["had", "would", "have", "should to"], 0, "had better."),
    ],
  ),
  lesson(
    "Final review: passive and reported speech (חזרה: סביל ודיבור עקיף)",
    "חזרה: סביל = be + צורה שלישית. דיבור עקיף = צעד אחורה בזמן, ושאלה בסדר רגיל. He said he had finished. She asked where I lived. The cake was made by my sister.",
    [
      gap("The window ___ broken last night.", ["was", "is", "has", "did"], 0, "was broken."),
      gap("“I am tired.” → He said he ___ tired.", ["was", "are", "has been", "will be"], 0, "was tired."),
      gap("“Where do you live?” → She asked where I ___.", ["lived", "do live", "did live", "live it"], 0, "where I lived."),
    ],
  ),
  lesson(
    "Final review: clauses and linking (חזרה: משפטים וקישור)",
    "חזרה: although + משפט, despite + שם עצם, so/therefore לתוצאה, who/which/whose במשפט זיקה, if בסוגי התנאי. בדקו מה בא אחרי המילה.",
    [
      gap("___ it was cold, we went swimming.", ["Although", "Despite", "Because of", "However to"], 0, "although + משפט."),
      gap("The girl ___ bag was lost is here.", ["whose", "who", "which", "that"], 0, "whose bag."),
      gap("If I had known, I ___ come.", ["would have", "will", "would", "had"], 0, "תנאי שלישי."),
    ],
  ),
  lesson(
    "Final challenge (אתגר סיום)",
    "אתגר אחרון: ערבוב נושאים. קראו את המשפט, מצאו את הרמז (מילת זמן, if, מילת יחס, בעל מקצוע), ובחרו.",
    [
      gap("The report ___ finished by Friday.", ["will have been", "will have", "has", "are"], 0, "הסתיים עד: עתיד מושלם סביל."),
      gap("You haven't seen it, ___?", ["have you", "haven't you", "do you", "did you"], 0, "שלילי + חיובי."),
      gap("She suggested ___ a taxi.", ["taking", "to take", "take", "took"], 0, "suggest + ing."),
    ],
  ),
];
