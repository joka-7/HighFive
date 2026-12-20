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
// Weeks 1-14 are written so far; later days keep the generated rotation.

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

  // --- Week 8: already, yet, just -------------------------------------------
  lesson(
    "Already (כבר)",
    "already פירושו כבר, ומשתמשים בו בהווה שלם כשהדבר קרה קודם ממה שחשבו. הוא בא בין have או has לבין הצורה השלישית: I have already eaten. She has already gone.",
    [
      gap("I have ___ eaten lunch.", ["already", "yet", "ever", "ago"], 0, "already פירושו כבר: I have already eaten."),
      gap("She has already ___ home.", ["gone", "go", "went", "going"], 0, "אחרי has already בא past participle: gone."),
      gap("We have ___ seen that film.", ["already", "yesterday", "ago", "last"], 0, "already בא אחרי have: We have already seen."),
    ],
  ),
  lesson(
    "Yet in questions and no (עדיין)",
    "yet בא בסוף המשפט. בשאלה פירושו כבר: Have you eaten yet? בשלילה פירושו עדיין לא: I haven't eaten yet.",
    [
      gap("Have you done your homework ___?", ["yet", "already", "ago", "last"], 0, "בשאלה yet בא בסוף: Have you done it yet?"),
      gap("I haven't eaten ___.", ["yet", "already", "ever", "ago"], 0, "בשלילה yet פירושו עדיין לא."),
      gap("He hasn't called us ___.", ["yet", "already", "just", "ago"], 0, "בשלילה yet בא בסוף המשפט."),
    ],
  ),
  lesson(
    "Just (הרגע)",
    "just בהווה שלם פירושו הרגע, לפני זמן קצר. הוא בא בין have או has לבין הצורה השלישית: I have just eaten. They have just come home.",
    [
      gap("I have ___ eaten, so I am not hungry.", ["just", "yet", "ever", "ago"], 0, "just פירושו הרגע: I have just eaten."),
      gap("They have just ___ home.", ["come", "came", "comes", "coming"], 0, "אחרי have just בא past participle: come."),
      gap("She has just ___ the door.", ["opened", "open", "opens", "opening"], 0, "אחרי has just בא past participle: opened."),
    ],
  ),
  lesson(
    "Already, yet or just? (כבר, עדיין, הרגע)",
    "already באמצע המשפט ופירושו כבר. yet בסוף שאלה או שלילה. just באמצע ופירושו הרגע. שלוש המילים מתאימות להווה שלם.",
    [
      pick("Which sentence is right?", "איזה משפט נכון?", ["I have already eaten.", "I have eaten already yet.", "I have yet eaten.", "I already have yet."], 0, "already בא בין have להצורה השלישית."),
      pick("Which sentence means I did not do it before now?", "איזה משפט אומר שעדיין לא עשיתי?", ["I haven't done it yet.", "I have just done it.", "I have already done it.", "I did it yesterday."], 0, "I haven't done it yet פירושו שעדיין לא עשיתי."),
      gap("The film has ___ started. Come in now!", ["just", "yet", "ever", "ago"], 0, "הסרט התחיל הרגע, לכן just."),
    ],
  ),
  lesson(
    "Review: already, yet, just (חזרה)",
    "חזרה: already (כבר), yet (עדיין, בשאלות ובשלילה) ו-just (הרגע). בכולן משתמשים בהווה שלם: have או has וצורה שלישית.",
    [
      gap("Have you called your mother ___?", ["yet", "already", "just", "ever"], 0, "בשאלה בסוף המשפט: yet."),
      gap("I have ___ made the cake. Do you want some?", ["just", "yet", "ever", "ago"], 0, "העוגה מוכנה הרגע, לכן just."),
      gap("She has ___ read this book twice.", ["already", "yet", "ago", "last"], 0, "כבר קראה פעמיים: already."),
    ],
  ),

  // --- Week 9: for and since ------------------------------------------------
  lesson(
    "For: how long (במשך)",
    "for אומר כמה זמן, ובא לפני פרק זמן: for two years, for three days, for an hour. I have lived here for two years.",
    [
      gap("I have lived here ___ two years.", ["for", "since", "ago", "yet"], 0, "for בא לפני פרק זמן: for two years."),
      gap("She has worked here ___ five days.", ["for", "since", "ago", "just"], 0, "five days הוא פרק זמן, לכן for."),
      gap("We have been friends ___ a long time.", ["for", "since", "ago", "yet"], 0, "a long time הוא פרק זמן, לכן for."),
    ],
  ),
  lesson(
    "Since: from when (מאז)",
    "since אומר מאיזה רגע, ובא לפני נקודת זמן: since Monday, since 2020, since I was young. I have lived here since 2020.",
    [
      gap("I have lived here ___ 2020.", ["since", "for", "ago", "yet"], 0, "2020 היא נקודת זמן, לכן since."),
      gap("She has been sick ___ Monday.", ["since", "for", "ago", "just"], 0, "Monday היא נקודת זמן, לכן since."),
      gap("We have been friends ___ we were young.", ["since", "for", "ago", "yet"], 0, "since יכול לבוא לפני משפט: since we were."),
    ],
  ),
  lesson(
    "For or since? (for או since)",
    "אחרי for בא פרק זמן (two weeks), ואחרי since בא רגע (last week). שואלים How long have you…? ועונים עם for או since.",
    [
      gap("How long have you worked here? ___ three years.", ["For", "Since", "Ago", "Yet"], 0, "three years הוא פרק זמן, לכן for."),
      gap("How long has he lived here? ___ last year.", ["Since", "For", "Ago", "Yet"], 0, "last year היא נקודת זמן, לכן since."),
      pick("Which sentence is right?", "איזה משפט נכון?", ["I have been here for an hour.", "I have been here since an hour.", "I have been here for yesterday.", "I have been here since two hours."], 0, "an hour הוא פרק זמן, לכן for."),
    ],
  ),
  lesson(
    "How long…? (כמה זמן)",
    "How long have you…? שואלת על פרק זמן עד עכשיו. עונים עם for או since: How long have you had this phone? For a year. Since my birthday.",
    [
      gap("How ___ have you lived here?", ["long", "many", "much", "old"], 0, "שואלים על זמן: How long?"),
      gap("How long ___ she worked here?", ["has", "have", "did", "is"], 0, "עם she בהווה שלם: has."),
      gap("How long have you had this bag? ___ my birthday.", ["Since", "For", "Ago", "Yet"], 0, "my birthday היא נקודת זמן, לכן since."),
    ],
  ),
  lesson(
    "Review: for and since (חזרה)",
    "חזרה: for עם פרק זמן (for a week) ו-since עם נקודת התחלה (since Tuesday). שניהם אחרי הווה שלם.",
    [
      gap("I have been tired ___ this morning.", ["since", "for", "ago", "yet"], 0, "this morning היא נקודת זמן, לכן since."),
      gap("They have lived here ___ ten years.", ["for", "since", "ago", "yet"], 0, "ten years הוא פרק זמן, לכן for."),
      gap("He has played football ___ he was six.", ["since", "for", "ago", "yet"], 0, "since he was six פירושו מגיל שש."),
    ],
  ),

  // --- Week 10: perfect or past? --------------------------------------------
  lesson(
    "Past with a time (עבר עם זמן)",
    "כשאומרים מתי משהו קרה (yesterday, last week, two days ago), משתמשים בעבר פשוט ולא בהווה שלם: I saw him yesterday. אין I have seen him yesterday.",
    [
      gap("I ___ him yesterday.", ["saw", "have seen", "see", "has seen"], 0, "עם yesterday משתמשים בעבר פשוט: saw."),
      gap("We ___ to the sea last summer.", ["went", "have gone", "go", "have been"], 0, "last summer הוא זמן מסוים, לכן went."),
      gap("She called me two days ___.", ["ago", "yet", "already", "since"], 0, "two days ago הוא זמן מסוים בעבר."),
    ],
  ),
  lesson(
    "Perfect with no time (הווה שלם בלי זמן)",
    "כשלא אומרים מתי, או כשהדבר חשוב עכשיו, משתמשים בהווה שלם: I have seen that film. I have lost my keys. מעניין שזה קרה ולא מתי.",
    [
      gap("I ___ that film. It is very good.", ["have seen", "saw", "see", "was seeing"], 0, "לא אומרים מתי, לכן הווה שלם."),
      gap("I ___ my keys. Can you help me?", ["have lost", "lost yesterday", "lose", "was losing"], 0, "הבעיה קיימת עכשיו, לכן הווה שלם."),
      gap("She has ___ to the sea, so she knows it.", ["been", "went", "go", "going"], 0, "חוויה בלי זמן: has been."),
    ],
  ),
  lesson(
    "Which tense? (איזה זמן)",
    "אם יש זמן מסוים (yesterday, last year, in 2020) צריך עבר פשוט. אם יש ever, never, already, yet או just צריך הווה שלם.",
    [
      pick("Which sentence is right?", "איזה משפט נכון?", ["I saw her last week.", "I have seen her last week.", "I has seen her last week.", "I see her last week."], 0, "last week הוא זמן מסוים, לכן saw."),
      pick("Which question is right?", "איזו שאלה נכונה?", ["Have you ever been there?", "Did you ever been there?", "Do you ever been there?", "Were you ever been there?"], 0, "עם ever משתמשים בהווה שלם."),
      gap("I ___ my homework yet.", ["haven't done", "didn't do yesterday", "don't do", "wasn't doing"], 0, "עם yet משתמשים בהווה שלם: haven't done."),
    ],
  ),
  lesson(
    "Questions: Did or Have? (שאלות)",
    "שואלים Did you…? כשהזמן ידוע: Did you see it yesterday? שואלים Have you…? כשלא מדברים על זמן: Have you seen it?",
    [
      gap("___ you see the film last night?", ["Did", "Have", "Do", "Has"], 0, "last night הוא זמן מסוים, לכן Did."),
      gap("___ you ever seen a lion?", ["Have", "Did", "Do", "Were"], 0, "עם ever שואלים Have you ever."),
      gap("When ___ you buy that bag?", ["did", "have", "do", "has"], 0, "שאלה עם when דורשת עבר פשוט: did."),
    ],
  ),
  lesson(
    "Review: perfect or past? (חזרה)",
    "חזרה: זמן מסוים → עבר פשוט (I went there in 2020). בלי זמן או עם ever, never, already, yet, just → הווה שלם (I have been there).",
    [
      gap("I ___ there in 2020.", ["went", "have gone", "go", "have been"], 0, "2020 הוא זמן מסוים, לכן went."),
      gap("I have ___ been to that place.", ["never", "yesterday", "ago", "last"], 0, "never הולך עם הווה שלם."),
      gap("She ___ her bag on the bus yesterday.", ["lost", "has lost", "loses", "have lost"], 0, "yesterday דורש עבר פשוט: lost."),
    ],
  ),

  // --- Week 11: will --------------------------------------------------------
  lesson(
    "Will: the future (עתיד)",
    "will + פועל בצורה הבסיסית מדבר על העתיד, ולכל הגופים אותה צורה: I will go. She will come. They will help. הקיצור הוא 'll: I'll go.",
    [
      gap("Tomorrow I ___ go to school.", ["will", "was", "did", "have"], 0, "tomorrow הוא עתיד, לכן will."),
      gap("She will ___ us tomorrow.", ["call", "called", "calls", "calling"], 0, "אחרי will הפועל בצורה הבסיסית: call."),
      gap("They ___ come to the party.", ["will", "did", "were", "has"], 0, "עתיד: they will come."),
    ],
  ),
  lesson(
    "Won't (לא אעשה)",
    "השלילה של will היא will not, ובקיצור won't: I won't go. It won't rain. אחרי won't הפועל בצורה הבסיסית.",
    [
      gap("I ___ go out tomorrow. I am tired.", ["won't", "didn't", "don't", "wasn't"], 0, "שלילה בעתיד: won't."),
      gap("It won't ___ tomorrow.", ["rain", "rained", "rains", "raining"], 0, "אחרי won't הפועל בצורה הבסיסית: rain."),
      gap("He ___ help us because he is busy.", ["won't", "didn't", "isn't", "hasn't"], 0, "שלילה בעתיד: won't help."),
    ],
  ),
  lesson(
    "Will you…? (שאלות)",
    "בשאלה will בא לפני הנושא: Will you come? Will it rain? תשובות קצרות: Yes, I will. No, I won't. עם מילת שאלה: What will you do?",
    [
      gap("___ you come to my house tomorrow?", ["Will", "Did", "Have", "Were"], 0, "שאלה בעתיד: Will you come?"),
      gap("Will it rain? Yes, it ___.", ["will", "does", "did", "is"], 0, "התשובה הקצרה חוזרת על will."),
      gap("What ___ you do tomorrow?", ["will", "did", "have", "are"], 0, "שאלת עתיד: What will you do?"),
    ],
  ),
  lesson(
    "Will for decisions and promises (החלטות והבטחות)",
    "will משמש להחלטה ברגע הדיבור (It is cold. I'll close the window.), להבטחה (I'll help you) ולניחוש (It will be a nice day).",
    [
      gap("It is hot. I ___ open the window.", ["will", "did", "have", "was"], 0, "החלטה ברגע הדיבור: I will open."),
      gap("Don't worry. I ___ help you.", ["will", "did", "was", "have"], 0, "הבטחה: I will help you."),
      gap("I think it ___ be a nice day tomorrow.", ["will", "did", "has", "was"], 0, "ניחוש לגבי העתיד: it will be."),
    ],
  ),
  lesson(
    "Review: will (חזרה)",
    "חזרה: will + פועל בסיס לעתיד, won't לשלילה ו-Will you…? לשאלה. מילות זמן לעתיד: tomorrow, next week, in two days.",
    [
      gap("Next week we ___ visit my uncle.", ["will", "did", "were", "have"], 0, "next week הוא עתיד, לכן will."),
      gap("I ___ forget your birthday. I promise.", ["won't", "didn't", "don't", "haven't"], 0, "הבטחה בשלילה: I won't forget."),
      gap("Will you be at home tomorrow? No, I ___.", ["won't", "didn't", "don't", "wasn't"], 0, "התשובה הקצרה השלילית: No, I won't."),
    ],
  ),

  // --- Week 12: talking about the future ------------------------------------
  lesson(
    "Going to: plans (תוכניות)",
    "am, is או are + going to + פועל בסיס מדבר על תוכנית שכבר החלטנו עליה: I am going to visit my uncle. She is going to cook tonight.",
    [
      gap("I am ___ to visit my uncle this weekend.", ["going", "go", "went", "will"], 0, "תוכנית: I am going to visit."),
      gap("She is going to ___ dinner tonight.", ["cook", "cooked", "cooks", "cooking"], 0, "אחרי going to הפועל בצורה הבסיסית: cook."),
      gap("They ___ going to travel next month.", ["are", "is", "am", "was"], 0, "עם they: are going to."),
    ],
  ),
  lesson(
    "Going to: signs (סימנים)",
    "משתמשים ב-going to גם כשרואים סימן שמשהו עומד לקרות: Look at the sky! It is going to rain. Be careful! You are going to fall.",
    [
      gap("Look at the sky! It is ___ to rain.", ["going", "go", "went", "will"], 0, "יש סימן עכשיו, לכן going to."),
      gap("Be careful! You are going to ___.", ["fall", "falls", "falling", "to fall"], 0, "אחרי going to הפועל בצורה הבסיסית: fall."),
      gap("The bus is ___ to leave. Run!", ["going", "go", "went", "will"], 0, "משהו עומד לקרות: going to."),
    ],
  ),
  lesson(
    "Present continuous for fixed plans (הווה ממושך לעתיד)",
    "הווה ממושך מתאים גם לתוכנית קבועה עם זמן ומקום: I am meeting my friend at six. We are going to the sea on Monday.",
    [
      gap("I ___ my friend at six tonight.", ["am meeting", "meet", "meets", "will meeting"], 0, "תוכנית קבועה: am meeting."),
      gap("We ___ to the sea on Friday.", ["are going", "goes", "went", "going"], 0, "תוכנית קבועה: are going."),
      gap("She is ___ the doctor tomorrow.", ["seeing", "see", "saw", "sees"], 0, "אחרי is בא הפועל עם ing: seeing."),
    ],
  ),
  lesson(
    "Will or going to? (will או going to)",
    "going to לתוכנית שכבר קיימת, ו-will להחלטה חדשה ברגע הדיבור או לניחוש. I'm going to buy a bag (תכננתי). I forgot my book. I'll go and get it.",
    [
      gap("I have a plan. I am ___ to start a new job.", ["going", "will", "go", "went"], 0, "תוכנית שקיימת: going to."),
      gap("The phone is ringing. I ___ answer it.", ["will", "am going", "did", "have"], 0, "החלטה ברגע הדיבור: will."),
      pick("Which is a plan?", "איזה משפט הוא תוכנית?", ["I am going to buy a car.", "I will buy a car, maybe.", "I bought a car.", "I buy a car."], 0, "תוכנית ברורה: going to."),
    ],
  ),
  lesson(
    "Review: the future (חזרה)",
    "חזרה: will להחלטות והבטחות, going to לתוכניות ולסימנים, והווה ממושך לתוכניות קבועות.",
    [
      gap("Look at those clouds! It ___ rain.", ["is going to", "was going to", "did", "has"], 0, "סימן עכשיו: is going to rain."),
      gap("I ___ help you with that. Give it to me.", ["will", "am going", "did", "have"], 0, "הצעה ברגע הדיבור: will."),
      gap("We ___ our friends on Sunday.", ["are meeting", "meet", "meets", "was meeting"], 0, "תוכנית קבועה: are meeting."),
    ],
  ),

  // --- Week 13: can, could --------------------------------------------------
  lesson(
    "Can: ability (יכולת)",
    "can + פועל בסיס אומר שיכול או יודע: I can swim. She can cook. השלילה can't. לכל הגופים אותה צורה, ואין s: he can, not he cans.",
    [
      gap("I ___ swim very well.", ["can", "cans", "am", "do"], 0, "can + פועל בסיס: I can swim."),
      gap("She can ___ the piano.", ["play", "plays", "played", "playing"], 0, "אחרי can הפועל בצורה הבסיסית: play."),
      gap("He ___ drive. He is only ten.", ["can't", "can", "isn't", "didn't"], 0, "בן עשר לא יכול לנהוג: can't."),
    ],
  ),
  lesson(
    "Could: ability in the past (יכולתי)",
    "could הוא העבר של can: When I was five, I could swim. שלילה: couldn't. אחרי could הפועל בצורה הבסיסית.",
    [
      gap("When I was a child, I ___ run fast.", ["could", "can", "am", "did"], 0, "ילדות היא עבר, לכן could."),
      gap("She couldn't ___ the door. It was closed.", ["open", "opened", "opens", "opening"], 0, "אחרי couldn't הפועל בצורה הבסיסית: open."),
      gap("Yesterday I ___ come. I was sick.", ["couldn't", "can't", "can", "wasn't"], 0, "אתמול בעבר: couldn't."),
    ],
  ),
  lesson(
    "Can you…? Could you…? (בקשות)",
    "אפשר לבקש עם Can you…? או עם Could you…?, שהוא מנומס יותר: Can you help me? Could you open the window, please?",
    [
      gap("___ you open the window, please?", ["Could", "Did", "Were", "Have"], 0, "בקשה מנומסת: Could you."),
      gap("___ you help me with my bag?", ["Can", "Did", "Does", "Are"], 0, "בקשה: Can you help me?"),
      pick("Which is the most polite?", "איזה משפט הוא המנומס ביותר?", ["Could you help me, please?", "Help me.", "You help me now.", "Can you help?"], 0, "Could you…, please? הוא המנומס ביותר."),
    ],
  ),
  lesson(
    "Can I…? (בקשת רשות)",
    "שואלים רשות עם Can I…? או Could I…?: Can I sit here? Could I use your phone? עונים Yes, of course או Sorry, you can't.",
    [
      gap("___ I sit here, please?", ["Can", "Did", "Do", "Are"], 0, "בקשת רשות: Can I sit here?"),
      gap("Could I ___ your phone?", ["use", "used", "uses", "using"], 0, "אחרי Could I הפועל בצורה הבסיסית: use."),
      gap("Can I go out? No, you ___.", ["can't", "didn't", "don't", "aren't"], 0, "תשובה שלילית קצרה: you can't."),
    ],
  ),
  lesson(
    "Review: can and could (חזרה)",
    "חזרה: can ליכולת בהווה, could ליכולת בעבר ולבקשות מנומסות, ו-can't ו-couldn't בשלילה. אחרי כולם הפועל בצורה הבסיסית.",
    [
      gap("My sister ___ speak three languages.", ["can", "cans", "does", "is"], 0, "יכולת בהווה: can speak."),
      gap("I ___ find my keys last night.", ["couldn't", "can't", "can", "don't"], 0, "last night הוא עבר: couldn't."),
      gap("___ you tell me the way, please?", ["Could", "Did", "Have", "Were"], 0, "בקשה מנומסת: Could you."),
    ],
  ),

  // --- Week 14: must, have to -----------------------------------------------
  lesson(
    "Must (חייב)",
    "must + פועל בסיס אומר שחייבים, לפי דעת הדובר: I must study tonight. You must be careful. אין s ואין to אחרי must.",
    [
      gap("I ___ study tonight. I have a test.", ["must", "musts", "am", "did"], 0, "חובה: I must study."),
      gap("You must ___ careful on the road.", ["be", "is", "are", "been"], 0, "אחרי must הפועל בצורה הבסיסית: be."),
      gap("She must ___ to bed early.", ["go", "goes", "went", "to go"], 0, "אחרי must בא פועל בסיס בלי to: go."),
    ],
  ),
  lesson(
    "Have to (צריך)",
    "have to אומר שיש חובה מבחוץ, כמו חוק או כלל: I have to wear a uniform. עם he, she, it אומרים has to: She has to work on Sunday.",
    [
      gap("I ___ to wear a uniform at school.", ["have", "has", "must", "am"], 0, "חובה מבחוץ עם I: have to."),
      gap("She ___ to work on Sunday.", ["has", "have", "must", "is"], 0, "עם she: has to."),
      gap("They have to ___ early.", ["get up", "gets up", "got up", "getting up"], 0, "אחרי have to הפועל בצורה הבסיסית: get up."),
    ],
  ),
  lesson(
    "Don't have to or mustn't? (אין חובה או אסור)",
    "don't have to אומר שאין חובה (אפשר, אבל לא חייבים): You don't have to come. mustn't אומר שאסור: You mustn't run here.",
    [
      gap("It is Sunday. I ___ have to work.", ["don't", "mustn't", "can't", "won't"], 0, "אין חובה: don't have to."),
      gap("You ___ run in the hospital. It is not allowed.", ["mustn't", "don't have to", "aren't", "haven't"], 0, "אסור: mustn't."),
      pick("Which means 'It is not allowed'?", "איזה משפט אומר שאסור?", ["You mustn't park here.", "You don't have to park here.", "You can park here.", "You will park here."], 0, "mustn't פירושו אסור."),
    ],
  ),
  lesson(
    "Did you have to…? (שאלות ועבר)",
    "בעבר אומרים had to: Yesterday I had to wait. שאלה: Did you have to wait? שלילה: I didn't have to wait. אין עבר של must.",
    [
      gap("Yesterday I ___ to wait for the bus.", ["had", "have", "must", "has"], 0, "העבר של have to הוא had to."),
      gap("___ you have to work last Sunday?", ["Did", "Do", "Have", "Were"], 0, "שאלה בעבר: Did you have to."),
      gap("We didn't have to ___ early.", ["get up", "got up", "gets up", "getting up"], 0, "אחרי didn't have to הפועל בצורה הבסיסית."),
    ],
  ),
  lesson(
    "Review: must and have to (חזרה)",
    "חזרה: must ו-have to לחובה, mustn't לאיסור, don't have to כשאין חובה, ו-had to בעבר.",
    [
      gap("Students ___ to do homework every day.", ["have", "has", "must to", "are"], 0, "עם students רבים: have to."),
      gap("You ___ touch that. It is hot!", ["mustn't", "don't have to", "aren't", "haven't"], 0, "אסור: mustn't."),
      gap("Last night he ___ to stay at home.", ["had", "have", "has", "must"], 0, "last night הוא עבר: had to."),
    ],
  ),
];
