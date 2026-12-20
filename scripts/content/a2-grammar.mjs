// The A2 grammar syllabus: one lesson per learning day, five a week.
//
// The app shows `lessons[courseDay]` (see src/utils/course.ts), so lesson N here
// is what a learner meets on their Nth finished day. A2 picks up where A1 stops
// (present simple and continuous, regular past, going to) and adds irregular
// verbs, the perfect, modals, conditionals and the passive. Every learner-visible
// sentence uses only A1 and A2 words (the audit and
// `node scripts/check-curated.mjs A2 --lessons` check it, and an answer option
// that is not a real word would make the app skip the lesson).
//
// Each lesson: a Hebrew explanation with English examples, then 3 questions.
// Weeks 1-7 are written so far; later days keep the generated rotation.

import { gap, lesson, pick } from "./a1-grammar.mjs";

/** The 40 weekly foci, in teaching order (the last week has four lessons: 199 days). */
export const A2_GRAMMAR_WEEKS = [
  { week: 1, title: "Past simple review", titleHe: "חזרה על עבר פשוט" },
  { week: 2, title: "Irregular past 1", titleHe: "עבר לא סדיר 1" },
  { week: 3, title: "Irregular past 2", titleHe: "עבר לא סדיר 2" },
  { week: 4, title: "Past simple questions and no", titleHe: "שאלות ושלילה בעבר" },
  { week: 5, title: "Past continuous", titleHe: "עבר ממושך" },
  { week: 6, title: "When / while", titleHe: "when / while" },
  { week: 7, title: "Present perfect: experience", titleHe: "הווה שלם: ניסיון" },
  { week: 8, title: "Already, yet, just", titleHe: "already, yet, just" },
  { week: 9, title: "For and since", titleHe: "for ו-since" },
  { week: 10, title: "Perfect or past?", titleHe: "הווה שלם או עבר" },
  { week: 11, title: "Will", titleHe: "עתיד עם will" },
  { week: 12, title: "Talking about the future", titleHe: "דרכים לדבר על עתיד" },
  { week: 13, title: "Can, could", titleHe: "can, could" },
  { week: 14, title: "Must, have to", titleHe: "must, have to" },
  { week: 15, title: "Should", titleHe: "should" },
  { week: 16, title: "May, might", titleHe: "may, might" },
  { week: 17, title: "Countable and uncountable", titleHe: "ספיר ובלתי ספיר" },
  { week: 18, title: "Too and enough", titleHe: "too ו-enough" },
  { week: 19, title: "Comparing, long adjectives", titleHe: "השוואה: שמות תואר ארוכים" },
  { week: 20, title: "Adverbs", titleHe: "תארי פועל" },
  { week: 21, title: "Prepositions of movement", titleHe: "מילות יחס של תנועה" },
  { week: 22, title: "Phrasal verbs 1", titleHe: "פעלים מורכבים 1" },
  { week: 23, title: "Phrasal verbs 2", titleHe: "פעלים מורכבים 2" },
  { week: 24, title: "Verb + -ing or to", titleHe: "פועל + -ing או to" },
  { week: 25, title: "Purpose and -ing", titleHe: "מטרה ו-ing" },
  { week: 26, title: "Who, which, that", titleHe: "who, which, that" },
  { week: 27, title: "First conditional", titleHe: "תנאי ראשון" },
  { week: 28, title: "Time clauses", titleHe: "משפטי זמן" },
  { week: 29, title: "Used to", titleHe: "used to" },
  { week: 30, title: "Asking politely and indirectly", titleHe: "שאלות עקיפות" },
  { week: 31, title: "Questions with who and what", titleHe: "שאלות עם who ו-what" },
  { week: 32, title: "Whose and possessives", titleHe: "whose ושייכות" },
  { week: 33, title: "Reflexives and each other", titleHe: "כינויים חוזרים" },
  { week: 34, title: "The passive: present", titleHe: "סביל בהווה" },
  { week: 35, title: "The passive: past", titleHe: "סביל בעבר" },
  { week: 36, title: "Linking ideas", titleHe: "חיבור רעיונות" },
  { week: 37, title: "All, both, every, each, no", titleHe: "כמתים" },
  { week: 38, title: "Articles and determiners", titleHe: "תווית ומילות קביעה" },
  { week: 39, title: "Review: past and present", titleHe: "חזרה: עבר והווה" },
  { week: 40, title: "Review: future, modals, conditionals", titleHe: "חזרה: עתיד ותנאים" },
];

export const A2_GRAMMAR = [
  // --- Week 1: past simple review -------------------------------------------
  lesson(
    "Was / were (הייתי, היית)",
    "בעבר to be משתנה: עם I, he, she ו-it אומרים was, ועם you, we ו-they אומרים were. I was tired. She was at home. They were happy. We were in the park.",
    [
      gap("I ___ at home yesterday.", ["was", "were", "am", "is"], 0, "עם I בעבר הצורה היא was: I was at home."),
      gap("They ___ in the park.", ["was", "were", "are", "is"], 1, "עם they בעבר הצורה היא were: They were in the park."),
      gap("She ___ happy last week.", ["were", "is", "was", "are"], 2, "עם she בעבר הצורה היא was: She was happy."),
    ],
  ),
  lesson(
    "Regular verbs: add -ed (פעלים רגילים)",
    "בפעלים רגילים מוסיפים ed  כדי לדבר על העבר, ואותה צורה מתאימה לכל הגופים: I walked, she walked, they walked. play → played, watch → watched, cook → cooked.",
    [
      gap("Yesterday I ___ football.", ["play", "plays", "played", "playing"], 2, "בעבר מוסיפים ed: I played football."),
      gap("She ___ dinner last night.", ["cooked", "cook", "cooks", "cooking"], 0, "last night הוא עבר, לכן cooked."),
      gap("We ___ TV last weekend.", ["watch", "watched", "watching", "watches"], 1, "last weekend הוא עבר, לכן watched."),
    ],
  ),
  lesson(
    "Spelling: -d, -ied, double letter (איות)",
    "בפועל שמסתיים ב-e מוסיפים רק d: like → liked. בפועל שמסתיים ב-y אחרי עיצור, ה-y הופכת ל-ied: study → studied. בפועל קצר שמסתיים בתנועה ובעיצור מכפילים את העיצור: stop → stopped.",
    [
      gap("She ___ at school last year.", ["study", "studies", "studied", "studying"], 2, "study הופך ל-studied: y נהפכת ל-ied."),
      gap("The bus ___ at the school yesterday.", ["stops", "stopped", "stopping", "stop"], 1, "stop מכפיל את ה-p: stopped."),
      gap("I ___ the window last night.", ["close", "closed", "closing", "closes"], 1, "close מסתיים ב-e, לכן מוסיפים רק d: closed."),
    ],
  ),
  lesson(
    "Time words for the past (מילות זמן)",
    "מילות זמן עוזרות לדעת שמדברים על העבר: yesterday (אתמול), last night (אמש), last week (בשבוע שעבר), two days ago (לפני יומיים). ago בא אחרי הזמן: three days ago.",
    [
      gap("I saw him two days ___.", ["ago", "last", "yesterday", "tomorrow"], 0, "ago בא אחרי הזמן: two days ago."),
      gap("We visited our uncle ___ week.", ["last", "ago", "yesterday", "tomorrow"], 0, "last בא לפני week: last week."),
      gap("___ I played tennis with my sister.", ["Tomorrow", "Yesterday", "Next", "Now"], 1, "played הוא עבר, לכן yesterday."),
    ],
  ),
  lesson(
    "Past simple in a story (סיפור בעבר)",
    "כשמספרים סיפור על העבר, כל הפעלים בעבר: First I cleaned my room. Then I cooked dinner. After that I watched TV. מילות הסדר הן first, then, after that ובסוף in the end.",
    [
      gap("First I ___ my room.", ["clean", "cleaned", "cleans", "cleaning"], 1, "הסיפור בעבר, לכן cleaned."),
      gap("Then she ___ dinner for us.", ["cooks", "cook", "cooked", "cooking"], 2, "הסיפור בעבר, לכן cooked."),
      pick("Which word begins a story?", "איזו מילה פותחת סיפור?", ["First", "Then", "After that", "In the end"], 0, "first אומר בהתחלה, לכן הוא פותח את הסיפור."),
    ],
  ),

  // --- Week 2: irregular past 1 ---------------------------------------------
  lesson(
    "Go → went, come → came (הלכתי, באתי)",
    "הרבה פעלים נפוצים אינם רגילים: אין להם ed, והעבר שלהם שונה וצריך לזכור אותו. go → went, come → came. I went to school. She came home late. הצורה זהה לכל הגופים.",
    [
      gap("Yesterday I ___ to the park.", ["go", "went", "goes", "going"], 1, "העבר של go הוא went."),
      gap("My friend ___ to my house last night.", ["come", "comes", "came", "coming"], 2, "העבר של come הוא came."),
      gap("We ___ to the beach last summer.", ["went", "go", "goes", "going"], 0, "last summer הוא עבר, לכן went."),
    ],
  ),
  lesson(
    "Have → had, get → got (היה לי, קיבלתי)",
    "have הופך ל-had בעבר, ו-get הופך ל-got. I had a big breakfast. She got a new phone. אותה צורה עם כל הגופים: I had, he had, they had.",
    [
      gap("I ___ a bad cold last week.", ["have", "has", "had", "having"], 2, "העבר של have הוא had."),
      gap("She ___ a letter from her friend yesterday.", ["get", "got", "gets", "getting"], 1, "העבר של get הוא got."),
      gap("They ___ lunch at school yesterday.", ["had", "have", "has", "having"], 0, "yesterday הוא עבר, לכן had."),
    ],
  ),
  lesson(
    "See → saw, do → did (ראיתי, עשיתי)",
    "see הופך ל-saw ו-do הופך ל-did. I saw a big dog. He did his homework. שימו לב: did הוא גם הפועל העיקרי (עשה) וגם פועל עזר בשאלות, ועל כך נלמד בשבוע הבא.",
    [
      gap("I ___ a big dog in the street.", ["see", "sees", "saw", "seeing"], 2, "העבר של see הוא saw."),
      gap("He ___ his homework last night.", ["did", "do", "does", "doing"], 0, "העבר של do הוא did."),
      pick("Which sentence is right?", "איזה משפט נכון?", ["I did my homework yesterday.", "I do my homework yesterday.", "I doing my homework yesterday.", "I does my homework yesterday."], 0, "yesterday הוא עבר, לכן did."),
    ],
  ),
  lesson(
    "Make → made, take → took (הכנתי, לקחתי)",
    "make הופך ל-made ו-take הופך ל-took. My mother made a cake. I took my bag to school. They made a mistake.",
    [
      gap("My mother ___ a cake yesterday.", ["make", "makes", "made", "making"], 2, "העבר של make הוא made."),
      gap("I ___ my bag to school yesterday.", ["took", "take", "takes", "taking"], 0, "העבר של take הוא took."),
      gap("They ___ a big mistake last week.", ["made", "make", "makes", "making"], 0, "last week הוא עבר, לכן made."),
    ],
  ),
  lesson(
    "Review: eight irregular verbs (חזרה)",
    "חזרה על שמונת הפעלים: go → went, come → came, have → had, get → got, see → saw, do → did, make → made, take → took. כדאי לחזור עליהם בקול עם משפט.",
    [
      pick("Which is the past of go?", "מהו העבר של go?", ["went", "came", "got", "did"], 0, "העבר של go הוא went."),
      pick("Which is the past of take?", "מהו העבר של take?", ["took", "made", "had", "saw"], 0, "העבר של take הוא took."),
      gap("Last week we ___ a new car.", ["got", "went", "came", "did"], 0, "got a new car פירושו קיבלנו מכונית חדשה."),
    ],
  ),

  // --- Week 3: irregular past 2 ---------------------------------------------
  lesson(
    "Eat → ate, drink → drank (אכלתי, שתיתי)",
    "eat הופך ל-ate ו-drink הופך ל-drank. I ate an apple. She drank a glass of water. We ate pizza last night.",
    [
      gap("I ___ an apple for breakfast yesterday.", ["eat", "eats", "ate", "eating"], 2, "העבר של eat הוא ate."),
      gap("She ___ a glass of water yesterday.", ["drank", "drink", "drinks", "drinking"], 0, "העבר של drink הוא drank."),
      gap("We ___ pizza last night.", ["ate", "eat", "eaten", "eats"], 0, "last night הוא עבר, לכן ate."),
    ],
  ),
  lesson(
    "Buy → bought, give → gave (קניתי, נתתי)",
    "buy הופך ל-bought ו-give הופך ל-gave. I bought a new bag. My father gave me a book. She bought some bread at the shop.",
    [
      gap("I ___ a new bag yesterday.", ["buy", "bought", "buys", "buying"], 1, "העבר של buy הוא bought."),
      gap("My father ___ me a book for my birthday.", ["gave", "give", "gives", "giving"], 0, "העבר של give הוא gave."),
      gap("She ___ some bread at the shop yesterday.", ["bought", "buy", "buys", "buying"], 0, "yesterday הוא עבר, לכן bought."),
    ],
  ),
  lesson(
    "Find → found, say → said, tell → told",
    "find הופך ל-found, say הופך ל-said ו-tell הופך ל-told. אחרי tell באה מי ששמע: She told me a story. אחרי say לא: He said hello.",
    [
      gap("I ___ my keys under the bed.", ["find", "found", "finds", "finding"], 1, "העבר של find הוא found."),
      gap("He ___ hello to everybody.", ["said", "told", "say", "tells"], 0, "אחרי say בא מה שנאמר, ולכן said hello."),
      gap("She ___ me a funny story.", ["said", "told", "say", "tell"], 1, "אחרי tell באה מי ששמע, לכן told me."),
    ],
  ),
  lesson(
    "Write → wrote, run → ran, sit → sat",
    "write הופך ל-wrote, run הופך ל-ran ו-sit הופך ל-sat. I wrote a letter. The dog ran across the road. We sat on the bench.",
    [
      gap("I ___ a letter to my uncle yesterday.", ["write", "wrote", "writes", "writing"], 1, "העבר של write הוא wrote."),
      gap("The dog ___ across the road last night.", ["run", "runs", "ran", "running"], 2, "העבר של run הוא ran."),
      gap("We ___ on the bench yesterday.", ["sit", "sat", "sits", "sitting"], 1, "העבר של sit הוא sat."),
    ],
  ),
  lesson(
    "Same in the past: put, cut, read",
    "כמה פעלים לא משתנים בעבר: put, cut ו-read נכתבים אותו דבר. I put my bag on the chair. She cut the cake. אצל read הכתיבה זהה, אבל בעבר הוא נשמע כמו red.",
    [
      gap("Yesterday I ___ my book on the table.", ["put", "puts", "putting", "is put"], 0, "העבר של put זהה לצורה הרגילה: put."),
      gap("My mother ___ the bread last night.", ["cut", "cuts", "cutting", "to cut"], 0, "העבר של cut הוא cut."),
      gap("She ___ a long story last week.", ["read", "reads", "reading", "reader"], 0, "last week הוא עבר: read נכתב אותו דבר."),
    ],
  ),

  // --- Week 4: past simple questions and no ---------------------------------
  lesson(
    "Did you go? (שאלות בעבר)",
    "שאלה בעבר נפתחת ב-did, ואז הפועל חוזר לצורה הבסיסית: You went → Did you go? She ate → Did she eat? You played → Did you play? העבר מופיע רק ב-did.",
    [
      gap("___ you go to school yesterday?", ["Did", "Do", "Does", "Were"], 0, "שאלה בעבר נפתחת ב-did."),
      gap("Did she ___ the film?", ["see", "saw", "seen", "sees"], 0, "אחרי did הפועל חוזר לצורה הבסיסית: see."),
      gap("Did he ___ a cake?", ["make", "made", "makes", "making"], 0, "אחרי did הפועל בצורה הבסיסית: make."),
    ],
  ),
  lesson(
    "I didn't go (שלילה בעבר)",
    "כדי לשלול בעבר משתמשים ב-didn't (did not) ואחריו הפועל בצורה הבסיסית: I went → I didn't go. אומרים I didn't go, ולא I didn't went.",
    [
      gap("I ___ eat breakfast yesterday.", ["didn't", "wasn't", "don't", "haven't"], 0, "שלילה בעבר: didn't + פועל בסיס."),
      gap("She didn't ___ to school.", ["go", "went", "goes", "going"], 0, "אחרי didn't הפועל בצורה הבסיסית: go."),
      gap("They ___ come to my party last Friday.", ["didn't", "aren't", "don't", "isn't"], 0, "last Friday הוא עבר, לכן didn't."),
    ],
  ),
  lesson(
    "Yes, I did. No, I didn't. (תשובות קצרות)",
    "בתשובה קצרה חוזרים על did ולא על הפועל המלא: Did you see it? Yes, I did. No, I didn't. Did she call? Yes, she did.",
    [
      gap("Did you eat? Yes, I ___.", ["did", "ate", "do", "was"], 0, "התשובה הקצרה חוזרת על did: Yes, I did."),
      gap("Did he call? No, he ___.", ["didn't", "wasn't", "doesn't", "hasn't"], 0, "התשובה הקצרה השלילית: No, he didn't."),
      pick("Did she come? Choose the right answer.", "Did she come? בחרו את התשובה הנכונה.", ["Yes, she did.", "Yes, she came.", "Yes, she does.", "Yes, she was."], 0, "תשובה קצרה: Yes, she did."),
    ],
  ),
  lesson(
    "Where did you go? (שאלות עם מילת שאלה)",
    "מילת שאלה באה לפני did, ואחרי הנושא הפועל בצורה הבסיסית: What did you eat? Where did she go? When did they come? Why did he leave?",
    [
      gap("What ___ you buy yesterday?", ["did", "do", "were", "are"], 0, "מילת שאלה בעבר + did: What did you buy?"),
      gap("Where did she ___?", ["go", "went", "goes", "going"], 0, "אחרי did הפועל בצורה הבסיסית: go."),
      gap("___ did they come home? At six.", ["When", "Who", "Why", "Where"], 0, "התשובה At six היא זמן, לכן when."),
    ],
  ),
  lesson(
    "Review: past simple (חזרה)",
    "חזרה על העבר הפשוט: משפט חיובי (I went), שלילה (I didn't go) ושאלה (Did you go?). בשלילה ובשאלה הפועל חוזר לצורה הבסיסית.",
    [
      pick("Which sentence is right?", "איזה משפט נכון?", ["I didn't see him.", "I didn't saw him.", "I not saw him.", "I don't saw him."], 0, "שלילה בעבר: didn't + פועל בסיס: I didn't see him."),
      gap("She ___ to the shop and bought milk.", ["went", "go", "goes", "going"], 0, "bought מראה שהמשפט בעבר, לכן went."),
      gap("___ you like the film last night?", ["Did", "Do", "Were", "Are"], 0, "שאלה בעבר: Did you like the film?"),
    ],
  ),

  // --- Week 5: past continuous ----------------------------------------------
  lesson(
    "I was reading (הייתי קורא)",
    "העבר הממושך מתאר פעולה שהייתה באמצעה ברגע מסוים בעבר. בונים אותו מ-was או were ופועל עם ing: I was reading. They were playing. עם I, he, she ו-it אומרים was, ועם you, we ו-they אומרים were.",
    [
      gap("Yesterday at eight I ___ reading a book.", ["was", "were", "am", "did"], 0, "עם I בעבר הממושך: was reading."),
      gap("They ___ playing outside at four o'clock yesterday.", ["were", "was", "are", "did"], 0, "עם they בעבר הממושך: were playing."),
      gap("She was ___ a letter.", ["writing", "write", "wrote", "writes"], 0, "אחרי was בא הפועל עם ing: writing."),
    ],
  ),
  lesson(
    "I wasn't sleeping (שלילה)",
    "כדי לשלול מוסיפים not אחרי was או were: I wasn't sleeping. They weren't listening. wasn't = was not, weren't = were not.",
    [
      gap("Yesterday at ten I ___ sleeping.", ["wasn't", "weren't", "didn't", "don't"], 0, "עם I בשלילה של העבר הממושך: wasn't sleeping."),
      gap("They weren't ___ to me.", ["listening", "listen", "listened", "listens"], 0, "אחרי weren't בא הפועל עם ing: listening."),
      gap("Yesterday at noon we ___ working.", ["weren't", "wasn't", "didn't", "aren't"], 0, "עם we בשלילה: weren't working."),
    ],
  ),
  lesson(
    "Was he sleeping? (שאלות)",
    "בשאלה was או were באים לפני הנושא: She was sleeping → Was she sleeping? You were working → Were you working? מילת שאלה באה בהתחלה: What were you doing?",
    [
      gap("Last night ___ she sleeping at ten?", ["Was", "Were", "Did", "Is"], 0, "שאלה עם she בעבר הממושך: Was she sleeping?"),
      gap("What ___ you doing at eight last night?", ["were", "was", "did", "are"], 0, "שאלה עם you בעבר הממושך: What were you doing?"),
      gap("Were they playing? Yes, they ___.", ["were", "was", "did", "are"], 0, "התשובה הקצרה חוזרת על were: Yes, they were."),
    ],
  ),
  lesson(
    "Spelling the -ing (איות ing)",
    "בפועל שמסתיים ב-e מורידים את ה-e: make → making, write → writing. בפועל קצר שמסתיים בתנועה ובעיצור מכפילים את העיצור: run → running, sit → sitting. בפועל שמסתיים ב-y נשארים עם y: study → studying, play → playing.",
    [
      gap("She was ___ a cake.", ["making", "made", "makes", "make"], 0, "make מאבד את ה-e: making."),
      gap("He was ___ on the chair.", ["sitting", "sit", "sits", "sat"], 0, "sit מכפיל את ה-t: sitting."),
      gap("I was ___ at night.", ["studying", "studied", "studies", "study"], 0, "study נשאר עם y: studying."),
    ],
  ),
  lesson(
    "The background of a story (רקע בסיפור)",
    "בסיפורים משתמשים בעבר הממושך כדי לתאר את הרקע: The sun was shining and the birds were singing. It was raining. The boys and girls were playing in the garden.",
    [
      gap("The sun ___ and the sky was blue.", ["was shining", "is shining", "shines", "shine"], 0, "רקע של העבר: was shining."),
      gap("It was ___ outside.", ["raining", "rain", "rained", "rains"], 0, "אחרי was בא הפועל עם ing: raining."),
      gap("The boys and girls ___ in the garden.", ["were playing", "was playing", "plays", "is playing"], 0, "the boys and girls זה רבים בעבר: were playing."),
    ],
  ),

  // --- Week 6: when / while -------------------------------------------------
  lesson(
    "While I was walking (בזמן ש)",
    "while פירושו בזמן ש. אחריו בא בדרך כלל העבר הממושך, כי הפעולה נמשכת: While I was walking, I saw a dog. While she was cooking, he was reading.",
    [
      gap("I saw him ___ I was walking home.", ["while", "because", "so", "but"], 0, "while פירושו בזמן ש: while I was walking."),
      gap("While she ___, the phone rang.", ["was cooking", "cooked", "cooks", "cook"], 0, "אחרי while בא העבר הממושך: was cooking."),
      gap("___ we were eating, it started to rain.", ["While", "But", "So", "If"], 0, "while מחבר פעולה מתמשכת: While we were eating."),
    ],
  ),
  lesson(
    "I was cooking when the phone rang",
    "when בא לפני פעולה קצרה שקטעה פעולה ארוכה. הפעולה הקצרה בעבר פשוט, והארוכה בעבר ממושך: I was cooking when the phone rang. They were playing when it started to rain.",
    [
      gap("I was sleeping when the phone ___.", ["rang", "rings", "ring", "ringing"], 0, "הפעולה הקצרה בעבר פשוט: rang."),
      gap("She was reading when he ___ in.", ["came", "comes", "come", "coming"], 0, "הפעולה הקצרה בעבר פשוט: came."),
      gap("They ___ football when it started to rain.", ["were playing", "was playing", "plays", "are playing"], 0, "הפעולה הארוכה בעבר ממושך: were playing."),
    ],
  ),
  lesson(
    "When or while? (when או while)",
    "אחרי while בא בדרך כלל was או were עם ing, ואחרי when בא בדרך כלל עבר פשוט של פעולה קצרה: While I was walking, I saw a bird. I was walking when I saw a bird.",
    [
      pick("Which sentence is right with while?", "איזה משפט נכון עם while?", ["While I was walking, I saw a bird.", "While I saw a bird, I walked.", "While I walk, I saw a bird.", "While I was walk, I saw a bird."], 0, "אחרי while בא העבר הממושך: While I was walking."),
      pick("Which sentence is right with when?", "איזה משפט נכון עם when?", ["I was walking when I saw a bird.", "I walking when I saw a bird.", "I was walking when I was see a bird.", "I walk when I saw a bird."], 0, "הפעולה הארוכה בעבר ממושך והקצרה בעבר פשוט."),
      gap("___ the teacher came in, we were talking.", ["When", "While", "Because", "If"], 0, "came in היא פעולה קצרה, ולכן when."),
    ],
  ),
  lesson(
    "Two things at the same time (שני דברים יחד)",
    "כשהשתי הפעולות נמשכות יחד, שתיהן בעבר ממושך: While Mom was cooking, Dad was washing the car. while מחבר ביניהן.",
    [
      gap("While I was ___, my sister was sleeping.", ["reading", "read", "reads", "to read"], 0, "אחרי was בא הפועל עם ing: reading."),
      gap("Dad ___ the car while Mom was cooking.", ["was washing", "is washing", "washes", "wash"], 0, "שתי הפעולות היו יחד בעבר: was washing."),
      gap("While they ___, we were talking.", ["were eating", "was eating", "eats", "eat"], 0, "עם they בעבר הממושך: were eating."),
    ],
  ),
  lesson(
    "Review: simple or continuous? (חזרה)",
    "חזרה על שני העברים: העבר הממושך (was/were + ing) מתאר פעולה שנמשכה, והעבר הפשוט מתאר פעולה קצרה שקרתה. I was watching TV when the lights went out.",
    [
      gap("I ___ TV when the lights went out.", ["was watching", "am watching", "watches", "watch"], 0, "הפעולה הארוכה בעבר ממושך: was watching."),
      gap("It ___ when we left the house.", ["was raining", "is raining", "rains", "rain"], 0, "רקע של העבר: was raining."),
      pick("What does 'was reading' mean?", "מה פירוש was reading?", ["In the middle of reading", "Finished reading", "Reads every day", "Will read"], 0, "was reading פירושו באמצע הקריאה."),
    ],
  ),

  // --- Week 7: present perfect: experience ----------------------------------
  lesson(
    "I have seen it (ראיתי כבר)",
    "ההווה השלם בנוי מ-have או has ומצורה שלישית של הפועל: I have seen it. She has eaten. עם I, you, we ו-they אומרים have, ועם he, she ו-it אומרים has. משתמשים בו כשמדברים על חוויות בלי לומר מתי.",
    [
      gap("I ___ seen that film.", ["have", "has", "did", "was"], 0, "עם I בהווה השלם: have seen."),
      gap("She ___ eaten a lot.", ["has", "have", "did", "is"], 0, "עם she בהווה השלם: has eaten."),
      gap("They have ___ to the sea.", ["been", "be", "was", "being"], 0, "אחרי have בא past participle: been."),
    ],
  ),
  lesson(
    "Past participles (הצורה השלישית)",
    "בפעלים רגילים הצורה השלישית זהה לעבר: played. בפעלים לא סדירים צריך לזכור: go → gone, be → been, see → seen, do → done, eat → eaten, write → written, take → taken, give → given. have → had ו-make → made נשארים כמו בעבר.",
    [
      pick("What is the third form of see?", "מהי הצורה השלישית של see?", ["seen", "saw", "see", "seeing"], 0, "הצורה השלישית של see היא seen."),
      pick("What is the third form of write?", "מהי הצורה השלישית של write?", ["written", "wrote", "writes", "writing"], 0, "הצורה השלישית של write היא written."),
      gap("I have ___ my homework.", ["done", "did", "do", "doing"], 0, "אחרי have בא past participle: done."),
    ],
  ),
  lesson(
    "Have you ever…? (ever, never)",
    "ever פירושו אי פעם, ומשתמשים בו בשאלות: Have you ever been to the sea? never פירושו אף פעם: I have never seen a lion. התשובות הקצרות: Yes, I have. No, I haven't.",
    [
      gap("Have you ___ eaten fish?", ["ever", "never", "yet", "still"], 0, "בשאלה אומרים ever: Have you ever eaten?"),
      gap("I have ___ seen a lion.", ["never", "ever", "did", "yesterday"], 0, "never פירושו אף פעם: I have never seen a lion."),
      gap("Have you ever ___ a horse?", ["seen", "saw", "see", "sees"], 0, "אחרי have בא past participle: seen."),
    ],
  ),
  lesson(
    "Been or gone? (been, gone)",
    "has been to פירושו שהיה במקום וחזר: She has been to the shop (היא כבר חזרה). has gone to פירושו שנסע ועדיין שם: He has gone to the shop (הוא לא כאן).",
    [
      gap("Where is my brother? He has ___ to the shop.", ["gone", "been", "went", "going"], 0, "אחי לא כאן, לכן has gone."),
      gap("I have ___ to the beach. It is nice.", ["been", "gone", "went", "going"], 0, "הדובר היה בפריז וחזר, לכן have been."),
      gap("Have you ___ to the museum?", ["been", "gone", "go", "went"], 0, "שואלים על חוויה, לכן been."),
    ],
  ),
  lesson(
    "I haven't, he hasn't (שלילה ותשובות)",
    "בשלילה מוסיפים not: have not = haven't, has not = hasn't. תשובות קצרות: Have you seen it? Yes, I have. No, I haven't. Has she called? Yes, she has. No, she hasn't.",
    [
      gap("I ___ eaten lunch.", ["haven't", "hasn't", "didn't", "wasn't"], 0, "עם I בשלילה של ההווה השלם: haven't."),
      gap("Has he called? No, he ___.", ["hasn't", "haven't", "didn't", "wasn't"], 0, "עם he: hasn't."),
      gap("Have they come? Yes, they ___.", ["have", "has", "did", "were"], 0, "התשובה הקצרה חוזרת על have: Yes, they have."),
    ],
  ),
];
