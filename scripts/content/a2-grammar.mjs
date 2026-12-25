// The A2 grammar syllabus: one lesson per learning day, five a week.
//
// It follows the A1 syllabus (a1-grammar.mjs) in shape and rules. The app shows
// `lessons[courseDay]` (see src/utils/course.ts), so lesson N here is what an A2
// learner meets on their Nth finished day. Every learner-visible English word is
// an A1/A2 card word or a starter word (`node scripts/check-curated.mjs A2 --lessons`
// checks it), so each lesson can be shown in order.
//
// Each lesson: a Hebrew explanation with English examples, then 3 questions.
// 43 weeks are written: 215 lessons, covering the whole 215-day A2 course. The
// topics follow the A2 items of the CEFR-J Grammar Profile and the usual A2
// syllabus (Cambridge, English Profile).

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

/** The 43 weekly foci, in teaching order. */
export const A2_GRAMMAR_WEEKS = [
  { week: 1, title: "Past simple: irregular verbs", titleHe: "עבר פשוט: פעלים חריגים" },
  { week: 2, title: "Past simple: more irregular verbs, questions and negatives", titleHe: "עבר פשוט: עוד פעלים חריגים, שאלות ושלילה" },
  { week: 3, title: "Past continuous", titleHe: "עבר ממושך" },
  { week: 4, title: "Past simple or past continuous", titleHe: "עבר פשוט או עבר ממושך" },
  { week: 5, title: "Used to", titleHe: "הרגלים בעבר: used to" },
  { week: 6, title: "Future with will", titleHe: "עתיד עם will" },
  { week: 7, title: "Will or going to", titleHe: "will או going to" },
  { week: 8, title: "Present continuous for the future", titleHe: "הווה ממושך לעתיד" },
  { week: 9, title: "Present perfect: experience", titleHe: "הווה מושלם: ניסיון" },
  { week: 10, title: "Present perfect: just, already, yet", titleHe: "הווה מושלם: just, already, yet" },
  { week: 11, title: "Present perfect or past simple", titleHe: "הווה מושלם או עבר פשוט" },
  { week: 12, title: "For and since; How long", titleHe: "for ו-since; כמה זמן" },
  { week: 13, title: "Comparing: as … as", titleHe: "השוואה: as … as" },
  { week: 14, title: "Adverbs of manner", titleHe: "תוארי פועל: איך עושים" },
  { week: 15, title: "Quantity: a lot of, a few, a little", titleHe: "כמות: הרבה, כמה, קצת" },
  { week: 16, title: "Something, anyone, nowhere", titleHe: "משהו, מישהו, בשום מקום" },
  { week: 17, title: "Have to / don't have to", titleHe: "חייב / לא חייב" },
  { week: 18, title: "Another, ones, need to, that", titleHe: "another, ones, need to ו-that" },
  { week: 19, title: "Must / mustn't", titleHe: "חובה ואיסור" },
  { week: 20, title: "Should / shouldn't", titleHe: "עצות: כדאי / לא כדאי" },
  { week: 21, title: "Might and may", titleHe: "אולי: might ו-may" },
  { week: 22, title: "Could and be able to", titleHe: "could ו-be able to" },
  { week: 23, title: "Verb + -ing", titleHe: "פועל + ing" },
  { week: 24, title: "Verb + to", titleHe: "פועל + to" },
  { week: 25, title: "Let, make, look", titleHe: "let, make ו-look: דפוסי פועל" },
  { week: 26, title: "To + verb for purpose", titleHe: "to לציון מטרה" },
  { week: 27, title: "First conditional", titleHe: "תנאי ראשון" },
  { week: 28, title: "Zero conditional", titleHe: "תנאי אפס" },
  { week: 29, title: "Time clauses", titleHe: "משפטי זמן" },
  { week: 30, title: "Relative clauses", titleHe: "משפטי זיקה" },
  { week: 31, title: "Pronouns: mine, whose, myself", titleHe: "כינויי שייכות וכינויים חוזרים" },
  { week: 32, title: "Prepositions of movement", titleHe: "מילות יחס של תנועה" },
  { week: 33, title: "Phrasal verbs", titleHe: "פעלים עם מילית" },
  { week: 34, title: "Passive: present simple", titleHe: "סביל בהווה" },
  { week: 35, title: "Passive: past simple", titleHe: "סביל בעבר" },
  { week: 36, title: "Subject and indirect questions", titleHe: "שאלות נושא ושאלות עקיפות" },
  { week: 37, title: "Linking words", titleHe: "מילות קישור" },
  { week: 38, title: "-ed or -ing adjectives; so and such", titleHe: "תארים ב-ed וב-ing; so ו-such" },
  { week: 39, title: "Say and tell; reported speech", titleHe: "say ו-tell; דיבור עקיף" },
  { week: 40, title: "Offers, invitations and suggestions", titleHe: "הצעות, הזמנות ורעיונות" },
  { week: 41, title: "Question tags", titleHe: "שאלות זנב: …, isn't it?" },
  { week: 42, title: "Which, whose, something nice", titleHe: "which, whose ו-something nice" },
  { week: 43, title: "Everything together", titleHe: "חזרה כללית" },
];

export const A2_GRAMMAR = [
  // --- Week 1: Past simple: irregular verbs ----------------------------------
  lesson(
    "Went, came, saw (עבר חריג)",
    "יש פעלים שלא מקבלים בעבר את הסיומת הרגילה (כמו played), אלא משנים את הצורה שלהם. צריך פשוט לזכור אותם: go → went, come → came, see → saw. טעות נפוצה היא להוסיף להם את הסיומת הרגילה: לא goed אלא went. Yesterday I went to the park.",
    [
      gap("Yesterday I ___ to the park.", ["goed", "went", "go", "going"], 1, "העבר של go הוא went: Yesterday I went to the park."),
      gap("Last night my friends ___ to my house.", ["come", "comed", "comes", "came"], 3, "העבר של come הוא came: Last night my friends came to my house."),
      gap("We ___ a big elephant at the zoo last week.", ["saw", "see", "seed", "sees"], 0, "העבר של see הוא saw: We saw a big elephant at the zoo last week."),
    ],
  ),
  lesson(
    "Ate, took, made (עוד פעלים חריגים)",
    "עוד פעלים חריגים שמופיעים כל הזמן: eat → ate, take → took, make → made, have → had, get → got. גם כאן אין סיומת רגילה ואין s, והצורה זהה לכל הנושאים: I ate, she ate, they ate.",
    [
      gap("This morning she ___ an apple.", ["eated", "eats", "ate", "eat"], 2, "העבר של eat הוא ate: This morning she ate an apple."),
      gap("He ___ his bag and went to school.", ["took", "taked", "takes", "take"], 0, "העבר של take הוא took: He took his bag and went to school."),
      gap("Yesterday my mother ___ a chocolate cake.", ["make", "made", "maked", "makes"], 1, "העבר של make הוא made: Yesterday my mother made a chocolate cake."),
    ],
  ),
  lesson(
    "Was and were again (חזרה: was ו-were)",
    "העבר של to be הוא was (עם I, he, she, it) ו-were (עם you, we, they). עם to be לא משתמשים ב-did: לא I didn't happy, אלא I wasn't happy. ולא Did you tired? אלא Were you tired?",
    [
      gap("Yesterday I ___ very tired.", ["were", "did", "was", "am"], 2, "עם I בעבר: Yesterday I was very tired."),
      gap("___ you at home last night?", ["Did", "Was", "Are", "Were"], 3, "עם you בעבר שואלים עם were: Were you at home last night?"),
      pick("Which sentence is right?", "איזה משפט נכון?", ["I didn't happy yesterday.", "I wasn't happy yesterday.", "I not was happy yesterday.", "I weren't happy yesterday."], 1, "עם to be שוללים עם wasn't: I wasn't happy yesterday."),
    ],
  ),
  lesson(
    "Played or went? (רגיל או חריג)",
    "פועל רגיל מקבל סיומת: play → played. כללי כתיב: study → studied (האות האחרונה הופכת ל-i), stop → stopped (מכפילים את האות האחרונה), like → liked (מוסיפים רק d). פועל חריג משנה צורה: go → went, eat → ate.",
    [
      gap("Last night I ___ for my test. (study)", ["studyed", "studies", "studied", "study"], 2, "האות האחרונה הופכת ל-i: Last night I studied for my test."),
      gap("Yesterday the bus ___ near my house. (stop)", ["stoped", "stopped", "stops", "stopping"], 1, "במילה קצרה מכפילים את האות האחרונה: Yesterday the bus stopped near my house."),
      pick("Which sentence is right?", "איזה משפט נכון?", ["Last summer we visit my grandmother and ate a lot.", "Last summer we visited my grandmother and eated a lot.", "Last summer we visitted my grandmother and ate a lot.", "Last summer we visited my grandmother and ate a lot."], 3, "visit הוא רגיל ו-eat חריג: Last summer we visited my grandmother and ate a lot."),
    ],
  ),
  lesson(
    "A short story (סיפור קצר בעבר)",
    "כשמספרים מה קרה, כל הפעלים בסיפור בעבר, גם הרגילים וגם החריגים: On Saturday I got up early, I had breakfast and I went to the beach. טעות נפוצה היא לעבור באמצע להווה.",
    [
      gap("On Saturday I got up early and ___ breakfast.", ["have", "had", "haved", "has"], 1, "העבר של have הוא had: I got up early and had breakfast."),
      gap("Then I ___ to the beach with my family. It was a hot day.", ["went", "go", "goes", "goed"], 0, "בסיפור בעבר: Then I went to the beach with my family."),
      gap("We swam in the sea and ___ home at six.", ["come", "comes", "came", "coming"], 2, "העבר של come הוא came: We swam in the sea and came home at six."),
    ],
  ),

  // --- Week 2: Past simple: more irregular verbs, questions and negatives ----
  lesson(
    "Bought, thought, found (קניתי, חשבתי, מצאתי)",
    "עוד פעלים חריגים: buy → bought, think → thought, find → found. שימו לב: bought (קניתי) ו-brought (הבאתי) דומים, אבל הם פעלים שונים. Yesterday I bought a new jacket.",
    [
      gap("Yesterday I ___ a new jacket.", ["buyed", "bought", "buy", "boughted"], 1, "העבר של buy הוא bought: Yesterday I bought a new jacket."),
      gap("I lost my key, but then I ___ it under the bed.", ["finded", "find", "found", "finds"], 2, "העבר של find הוא found: Then I found it under the bed."),
      gap("Yesterday she ___ about her old school.", ["thought", "thinked", "think", "thinks"], 0, "העבר של think הוא thought: Yesterday she thought about her old school."),
    ],
  ),
  lesson(
    "Told, knew, felt (סיפרתי, ידעתי, הרגשתי)",
    "עוד שלושה פעלים חריגים: tell → told, know → knew, feel → felt. אחרי told בדרך כלל בא מי ששמע: My dad told me a story. I knew the answer. I felt tired.",
    [
      gap("Last night my dad ___ me a funny story.", ["telled", "tells", "told", "tell"], 2, "העבר של tell הוא told: Last night my dad told me a funny story."),
      gap("When I was five, I ___ all the colors.", ["knowed", "knew", "know", "knows"], 1, "העבר של know הוא knew: When I was five, I knew all the colors."),
      gap("After the long walk yesterday, I ___ very tired.", ["feeled", "feel", "feels", "felt"], 3, "העבר של feel הוא felt: After the long walk yesterday, I felt very tired."),
    ],
  ),
  lesson(
    "Did you buy...? (שאלות בעבר)",
    "שואלים בעבר עם Did, אחריו הנושא, ואחריו הפועל בצורה הבסיסית: Did you buy a present? Where did you go? טעות נפוצה: Did you bought. did כבר מראה שזה עבר, ולכן הפועל נשאר בסיס.",
    [
      gap("Did you ___ a present for Mom?", ["bought", "buy", "buys", "buyed"], 1, "אחרי did הפועל בבסיס: Did you buy a present for Mom?"),
      pick("Which question is right?", "איזו שאלה נכונה?", ["Did she found her phone?", "Does she found her phone?", "Did she find her phone?", "Did she finds her phone?"], 2, "did + צורת בסיס: Did she find her phone?"),
      gap("Where ___ you go last summer?", ["do", "did", "were", "went"], 1, "שאלה בעבר עם פועל שאינו be: Where did you go last summer?"),
    ],
  ),
  lesson(
    "I didn't know (שלילה בעבר)",
    "שוללים בעבר עם didn't ואחריו הפועל בצורה הבסיסית: I didn't know. We didn't go. טעות נפוצה: I didn't knew. הסימן של העבר כבר נמצא ב-didn't.",
    [
      gap("I didn't ___ the answer.", ["knew", "know", "knows", "knowed"], 1, "אחרי didn't בא בסיס: I didn't know the answer."),
      gap("Yesterday she ___ tell her mother about the test.", ["didn't", "wasn't", "doesn't", "not"], 0, "שלילה בעבר עם פועל: Yesterday she didn't tell her mother about the test."),
      pick("Which sentence is right?", "איזה משפט נכון?", ["We didn't went to the park.", "We not went to the park.", "We wasn't go to the park.", "We didn't go to the park."], 3, "didn't + צורת בסיס: We didn't go to the park."),
    ],
  ),
  lesson(
    "Yes, I did / No, I didn't (תשובות קצרות)",
    "על שאלה עם Did עונים בקצרה עם did או didn't, בלי לחזור על הפועל: Did you see the movie? Yes, I did. Did they feel sick? No, they didn't. גם מילת שאלה באה לפני did: What did he tell you?",
    [
      gap("Did you see the movie? Yes, I ___.", ["seen", "did", "was", "do"], 1, "עונים עם did: Yes, I did."),
      gap("Did they feel sick? No, they ___.", ["didn't", "weren't", "don't", "not"], 0, "עונים עם didn't: No, they didn't."),
      gap("What ___ he tell you? He told me a secret.", ["does", "was", "did", "told"], 2, "שאלה בעבר: What did he tell you?"),
    ],
  ),

  // --- Week 3: Past continuous -----------------------------------------------
  lesson(
    "I was reading (עבר ממושך)",
    "עבר ממושך מתאר פעולה שהייתה באמצע ברגע מסוים בעבר. בונים אותו עם was או were ופועל בצורה של reading: At eight o'clock I was reading. בעברית אומרים פשוט “קראתי”, ולכן קל לשכוח את was או were.",
    [
      gap("At eight o'clock last night I ___ reading a book.", ["were", "was", "am", "did"], 1, "עם I בעבר ממושך: At eight o'clock last night I was reading a book."),
      gap("At that time my parents ___ watching TV.", ["was", "did", "were", "are"], 2, "my parents זה רבים: At that time my parents were watching TV."),
      gap("Yesterday at five we were ___ soccer.", ["playing", "play", "played", "plays"], 0, "אחרי were בא פועל בצורה של playing: Yesterday at five we were playing soccer."),
    ],
  ),
  lesson(
    "What were you doing? (שאלות בעבר ממושך)",
    "בשאלה was או were עוברים לפני הנושא: Were you sleeping? Was she working? What were you doing at eight? עונים בקצרה: Yes, I was. No, they weren't.",
    [
      gap("What ___ you doing at ten o'clock yesterday?", ["was", "did", "are", "were"], 3, "עם you שואלים עם were: What were you doing at ten o'clock yesterday?"),
      gap("___ she sleeping when you called?", ["Were", "Was", "Did", "Is"], 1, "עם she שואלים עם was: Was she sleeping when you called?"),
      gap("Were they studying at six? Yes, they ___.", ["did", "was", "were", "are"], 2, "עונים עם אותו פועל: Yes, they were."),
    ],
  ),
  lesson(
    "I wasn't sleeping (שלילה בעבר ממושך)",
    "שוללים עם wasn't או weren't ואחריהם פועל בצורה של sleeping: I wasn't sleeping. They weren't working. טעות נפוצה היא לשלול עם didn't: לא I didn't sleeping אלא I wasn't sleeping.",
    [
      gap("I ___ sleeping at midnight. I was reading.", ["didn't", "wasn't", "weren't", "don't"], 1, "עם I שוללים עם wasn't: I wasn't sleeping at midnight."),
      gap("They weren't ___ at three. They were at the park.", ["work", "worked", "working", "works"], 2, "אחרי weren't בא פועל בצורה של working: They weren't working at three."),
      pick("Which sentence is right?", "איזה משפט נכון?", ["We didn't watching TV at nine.", "We wasn't watching TV at nine.", "We weren't watch TV at nine.", "We weren't watching TV at nine."], 3, "שוללים עם weren't: We weren't watching TV at nine."),
    ],
  ),
  lesson(
    "Writing, swimming (כתיב)",
    "כללי כתיב לצורה של playing: אם הפועל נגמר באות שקטה, שלא שומעים אותה (כמו בסוף write), מורידים אותה: write → writing, make → making. אם המילה קצרה ונגמרת באות תנועה אחת ואחריה עיצור אחד, מכפילים את האות האחרונה: swim → swimming, run → running (אבל read → reading). ברוב הפעלים פשוט מוסיפים: study → studying.",
    [
      gap("Look! She is ___ a letter. (write)", ["writeing", "writes", "writing", "wrote"], 2, "מורידים את האות השקטה בסוף: She is writing a letter."),
      gap("The kids are ___ in the sea. (swim)", ["swiming", "swimming", "swims", "swam"], 1, "מכפילים את האות האחרונה: The kids are swimming in the sea."),
      gap("At seven he was ___ a cake. (make)", ["making", "makeing", "made", "makes"], 0, "מורידים את האות השקטה בסוף: At seven he was making a cake."),
    ],
  ),
  lesson(
    "Setting the scene (רקע בסיפור)",
    "בתחילת סיפור משתמשים בעבר ממושך כדי לתאר את הרקע, מה קרה מסביב: It was raining and people were walking fast. אחר כך מספרים מה קרה בעבר פשוט. בשבוע הבא נחבר את השניים.",
    [
      gap("It was a cold night, and it ___ raining.", ["were", "was", "did", "is"], 1, "it הוא יחיד: It was a cold night, and it was raining."),
      gap("The sun was shining and the birds ___ singing.", ["was", "did", "are", "were"], 3, "the birds זה רבים: The sun was shining and the birds were singing."),
      gap("We were sitting in the garden and my dad ___ cooking dinner.", ["was", "were", "did", "has"], 0, "my dad הוא יחיד: My dad was cooking dinner."),
    ],
  ),

  // --- Week 4: Past simple or past continuous --------------------------------
  lesson(
    "When the phone rang (פעולה שקוטעת)",
    "פעולה ארוכה בעבר ממושך, ופעולה קצרה שקטעה אותה בעבר פשוט: I was taking a shower when the phone rang. אחרי when בא בדרך כלל העבר הפשוט, הדבר הקצר שקרה פתאום.",
    [
      gap("I was taking a shower when the phone ___.", ["ringed", "rang", "rings", "ring"], 1, "הפעולה הקצרה בעבר פשוט: I was taking a shower when the phone rang."),
      gap("She ___ dinner when I arrived.", ["cooks", "cooking", "is cooking", "was cooking"], 3, "הפעולה הארוכה בעבר ממושך: She was cooking dinner when I arrived."),
      gap("We were walking home when it ___ to rain.", ["starting", "starts", "started", "was start"], 2, "הפעולה הקצרה בעבר פשוט: We were walking home when it started to rain."),
    ],
  ),
  lesson(
    "While I was walking (בזמן ש...)",
    "while אומר “בזמן ש...” ובא בדרך כלל עם עבר ממושך: While I was walking to school, I saw a friend. אפשר להתחיל ב-while או לשים אותו באמצע: I saw a friend while I was walking.",
    [
      gap("___ I was walking to school, I saw a friend.", ["During", "While", "Because of", "Then"], 1, "לפני משפט עם פועל אומרים while: While I was walking to school, I saw a friend."),
      gap("While she was ___, the baby woke up.", ["sleep", "slept", "sleeping", "sleeps"], 2, "אחרי was בא פועל בצורה של sleeping: While she was sleeping, the baby woke up."),
      gap("While we ___ TV, the lights went out.", ["was watching", "were watching", "are watching", "watches"], 1, "עם we בעבר ממושך: While we were watching TV, the lights went out."),
    ],
  ),
  lesson(
    "Two things at the same time (שתי פעולות במקביל)",
    "כששתי פעולות ארוכות קרו באותו זמן, שתיהן בעבר ממושך: While I was cooking, my brother was cleaning. My mother was reading and my father was writing.",
    [
      gap("While I was cooking, my brother ___ the table.", ["cleaning", "was cleaning", "were cleaning", "is cleaning"], 1, "שתי פעולות במקביל: While I was cooking, my brother was cleaning the table."),
      gap("My mother was reading and my father ___ a letter.", ["is writing", "writing", "was writing", "were writing"], 2, "my father הוא יחיד: My father was writing a letter."),
      pick("Which sentence is right?", "איזה משפט נכון?", ["While I studying, my sister playing.", "While I was study, my sister was play.", "While I were studying, my sister were playing.", "While I was studying, my sister was playing."], 3, "was + ing בשני החלקים: While I was studying, my sister was playing."),
    ],
  ),
  lesson(
    "Which tense? (איזה זמן?)",
    "שאלו את עצמכם: האם הפעולה הייתה באמצע, או שהיא קרתה והסתיימה? באמצע: עבר ממושך (I was doing my homework). קרה והסתיים: עבר פשוט (I bought a book and read it).",
    [
      gap("When you called me at nine, I ___ my homework.", ["was doing", "am doing", "were doing", "do"], 0, "הפעולה הייתה באמצע: I was doing my homework."),
      gap("Yesterday I ___ a new book and read it in one day.", ["was buying", "bought", "buy", "were buying"], 1, "פעולה שקרתה והסתיימה: Yesterday I bought a new book."),
      gap("I ___ my phone while I was running in the park.", ["was losing", "lose", "were losing", "lost"], 3, "פעולה קצרה בעבר פשוט: I lost my phone while I was running in the park."),
    ],
  ),
  lesson(
    "Telling a story (מספרים סיפור)",
    "בסיפור טוב יש רקע ויש אירועים. הרקע בעבר ממושך: The kids were playing in the park. האירועים בעבר פשוט: Suddenly a big dog ran out of the trees.",
    [
      gap("It was a beautiful day and the kids ___ in the park.", ["was playing", "were playing", "are playing", "playing"], 1, "רקע בעבר ממושך: The kids were playing in the park."),
      gap("We were in the park. Suddenly a big dog ___ out of the trees.", ["runned", "runs", "ran", "were running"], 2, "אירוע פתאומי בעבר פשוט: Suddenly a big dog ran out of the trees."),
      gap("The kids were afraid, but the dog just ___ to play.", ["wanted", "want", "wants", "were wanting"], 0, "אירוע בעבר פשוט: The dog just wanted to play."),
    ],
  ),

  // --- Week 5: Used to -------------------------------------------------------
  lesson(
    "I used to play (הרגל בעבר)",
    "used to ואחריו פועל בסיס מתאר דבר שהיה נכון או קרה הרבה פעמים בעבר, אבל היום כבר לא: I used to play with toy cars. בעברית אומרים “הייתי משחק”. הצורה זהה לכל הנושאים: he used to, they used to.",
    [
      gap("When I was a child, I used to ___ with toy cars.", ["played", "play", "playing", "plays"], 1, "אחרי used to בא בסיס: I used to play with toy cars."),
      gap("My grandfather ___ to work on a farm.", ["use", "using", "uses", "used"], 3, "בחיוב כותבים used: My grandfather used to work on a farm."),
      gap("We used to ___ in a small apartment, but now we have a house.", ["live", "lived", "living", "lives"], 0, "אחרי used to בא בסיס: We used to live in a small apartment."),
    ],
  ),
  lesson(
    "I didn't use to (שלילה)",
    "בשלילה אומרים didn't use to, בלי d בסוף use, כי didn't כבר מראה עבר: I didn't use to like vegetables. טעות נפוצה: didn't used to.",
    [
      gap("I didn't ___ to like vegetables, but now I love them.", ["used", "use", "using", "uses"], 1, "אחרי didn't כותבים use: I didn't use to like vegetables."),
      pick("Which sentence is right?", "איזה משפט נכון?", ["She didn't used to drink coffee.", "She don't use to drink coffee.", "She didn't use to drink coffee.", "She not used to drink coffee."], 2, "בשלילה כותבים use: She didn't use to drink coffee."),
      gap("He ___ use to walk to school. He went by bus.", ["wasn't", "doesn't", "didn't", "isn't"], 2, "שלילה של used to: He didn't use to walk to school."),
    ],
  ),
  lesson(
    "Did you use to...? (שאלות)",
    "שואלים עם Did, הנושא ו-use to (בלי d): Did you use to have long hair? Did she use to cook? עונים בקצרה: Yes, I did. No, she didn't.",
    [
      gap("Did you ___ to have long hair?", ["used", "use", "using", "uses"], 1, "אחרי did כותבים use: Did you use to have long hair?"),
      gap("___ your mother use to cook every day?", ["Was", "Does", "Did", "Used"], 2, "שאלה על הרגל בעבר: Did your mother use to cook every day?"),
      gap("Did they use to live here? Yes, they ___.", ["used", "were", "do", "did"], 3, "עונים עם did: Yes, they did."),
    ],
  ),
  lesson(
    "Used to or past simple? (used to או עבר פשוט)",
    "used to רק להרגל או למצב שנמשך זמן רב בעבר. לדבר שקרה פעם אחת משתמשים בעבר פשוט: Yesterday I went to the beach, ולא Yesterday I used to go. טעות נוספת: was used to go במקום used to go.",
    [
      gap("Yesterday I ___ to the beach with my cousin.", ["used to go", "went", "use to go", "was used to go"], 1, "פעם אחת, אתמול: Yesterday I went to the beach with my cousin."),
      gap("When I was small, I ___ to the beach every summer.", ["used to go", "use to going", "used to going", "was used to go"], 0, "הרגל בעבר: When I was small, I used to go to the beach every summer."),
      pick("Which sentence is right?", "איזה משפט נכון?", ["Last night I used to watch a movie.", "Last night I use to watch a movie.", "Last night I watched a movie.", "Last night I was used to watch a movie."], 2, "פעם אחת, אתמול בלילה: Last night I watched a movie."),
    ],
  ),
  lesson(
    "Then and now (אז ועכשיו)",
    "used to עוזר להשוות בין העבר להיום: I used to be afraid of dogs, but now I have one. בחלק של now משתמשים בהווה: My town used to be quiet, but now it is busy.",
    [
      gap("I used to be afraid of dogs, but now I ___ one.", ["used to have", "had", "have", "use to have"], 2, "עכשיו בהווה: But now I have one."),
      gap("My town ___ to be quiet, but now it is very busy.", ["use", "used", "is used", "uses"], 1, "בחיוב: My town used to be quiet."),
      gap("She used to ___ glasses, but now she doesn't.", ["wear", "wore", "wearing", "wears"], 0, "אחרי used to בא בסיס: She used to wear glasses."),
    ],
  ),

  // --- Week 6: Future with will ----------------------------------------------
  lesson(
    "It will rain (תחזית)",
    "will ואחריו פועל בסיס מדבר על מה שאנחנו חושבים שיקרה בעתיד: I think it will rain tomorrow. הצורה זהה לכל הנושאים, בלי s ובלי to: לא He will comes ולא He will to come, אלא He will come.",
    [
      gap("I think it ___ rain tomorrow.", ["is", "will", "does", "wills"], 1, "תחזית לעתיד: I think it will rain tomorrow."),
      gap("She studied a lot, so I'm sure she will ___ well on the test.", ["does", "to do", "do", "did"], 2, "אחרי will בא בסיס: She will do well on the test."),
      pick("Which sentence is right?", "איזה משפט נכון?", ["He will comes tomorrow.", "He wills come tomorrow.", "He will to come tomorrow.", "He will come tomorrow."], 3, "will + בסיס: He will come tomorrow."),
    ],
  ),
  lesson(
    "I'll help you (הצעות והבטחות)",
    "will משמש גם כשמציעים עזרה או מבטיחים, ברגע הדיבור: That bag is heavy. I'll carry it. I promise I will call you. הקיצור של I will הוא I'll.",
    [
      gap("That bag looks heavy. I ___ carry it for you.", ["am", "do", "will", "was"], 2, "הצעה לעזור: I will carry it for you."),
      gap("I promise I will ___ you tomorrow.", ["called", "calls", "call", "calling"], 2, "הבטחה, will + בסיס: I promise I will call you tomorrow."),
      gap("I'm hungry. — Sit down, I ___ make you a sandwich.", ["will", "did", "am", "was"], 0, "הצעה ברגע הדיבור: I will make you a sandwich."),
    ],
  ),
  lesson(
    "Won't (שלילה)",
    "השלילה של will היא will not, ובקיצור won't: Don't worry, I won't be late. טעויות נפוצות: not will או don't will. אחרי won't בא פועל בסיס: She won't come.",
    [
      gap("Don't worry, I ___ be late.", ["don't", "not will", "am not", "won't"], 3, "שלילה בעתיד: Don't worry, I won't be late."),
      gap("It's cold, so I think we ___ go to the beach tomorrow.", ["won't", "don't", "didn't", "aren't"], 0, "שלילה בעתיד: I think we won't go to the beach tomorrow."),
      pick("Which sentence is right?", "איזה משפט נכון?", ["She won't comes to the party.", "She won't come to the party.", "She doesn't will come to the party.", "She will not to come to the party."], 1, "won't + בסיס: She won't come to the party."),
    ],
  ),
  lesson(
    "Will you...? (שאלות עם will)",
    "בשאלה will עובר לפני הנושא: Will you help me tomorrow? What will you do? עונים בקצרה: Yes, I will. No, I won't.",
    [
      gap("___ you help me with my homework tomorrow?", ["Do", "Will", "Are", "Did"], 1, "שאלה על העתיד: Will you help me with my homework tomorrow?"),
      gap("Will it be sunny tomorrow? Yes, it ___.", ["is", "does", "will", "be"], 2, "עונים עם will: Yes, it will."),
      gap("What will you ___ after school tomorrow?", ["doing", "do", "did", "does"], 1, "will + בסיס: What will you do after school tomorrow?"),
    ],
  ),
  lesson(
    "Probably, maybe (כנראה, אולי)",
    "probably (כנראה) בא אחרי will אבל לפני won't: He will probably come. He probably won't come. maybe (אולי) בא בדרך כלל בתחילת המשפט: Maybe I'll call you later.",
    [
      gap("I will ___ stay at home tonight.", ["always", "probably", "sure", "often"], 1, "probably בא אחרי will: I will probably stay at home tonight."),
      pick("Which sentence is right?", "איזה משפט נכון?", ["She won't probably come.", "She probably not will come.", "She probably won't come.", "She will probably not comes."], 2, "probably בא לפני won't: She probably won't come."),
      gap("___ I'll call you later.", ["Will", "Won't", "Maybe", "Did"], 2, "maybe בתחילת המשפט: Maybe I'll call you later."),
    ],
  ),

  // --- Week 7: Will or going to ----------------------------------------------
  lesson(
    "Plans: going to (תוכניות שכבר החלטנו)",
    "going to מתאר תוכנית שכבר החלטנו עליה לפני רגע הדיבור: I decided last week. I am going to visit my aunt. בונים: am / is / are + going to + בסיס. אל תשכחו את to: לא I am going visit.",
    [
      gap("I decided last week. I ___ visit my aunt in the summer.", ["going to", "am going to", "am go to", "is going to"], 1, "תוכנית שכבר הוחלטה, עם I: I am going to visit my aunt."),
      gap("We have the tickets. We are going ___ travel by plane on Monday.", ["for", "at", "in", "to"], 3, "going to + בסיס: We are going to travel by plane on Monday."),
      gap("What ___ you going to do this weekend?", ["will", "do", "are", "did"], 2, "שאלה עם going to: What are you going to do this weekend?"),
    ],
  ),
  lesson(
    "Deciding now: will (החלטה ברגע)",
    "כשמחליטים ברגע הדיבור, בלי תוכנית מראש, משתמשים ב-will: There is no milk! I'll go and buy some. It's hot in here. I'll open the window.",
    [
      gap("There is no milk! — Don't worry, I ___ go and buy some now.", ["am going", "will", "did", "was"], 1, "החלטה ברגע הדיבור: I will go and buy some now."),
      gap("It's hot in here. — OK, I ___ open the window.", ["will", "am", "was", "do"], 0, "החלטה ברגע הדיבור: I will open the window."),
      pick("Someone is at the door. What do you say?", "מישהו בדלת. מה אומרים?", ["I'm going to open it last week.", "I opened it tomorrow.", "I'll opening it.", "I'll open it."], 3, "החלטה ברגע הדיבור: I'll open it."),
    ],
  ),
  lesson(
    "Look! It's going to fall (רואים שזה עומד לקרות)",
    "כשרואים עכשיו סימן ברור שמשהו יקרה, אומרים going to: Look at those black clouds! It's going to rain. Be careful! That glass is going to fall.",
    [
      gap("Look at those black clouds! It ___ to rain.", ["will", "is going", "are going", "goes"], 1, "יש סימן שרואים עכשיו: It is going to rain."),
      gap("Be careful! That glass is going to ___!", ["falls", "fell", "fall", "falling"], 2, "going to + בסיס: That glass is going to fall!"),
      gap("She is running very fast. She ___ win the race!", ["are going to", "going to", "is going to", "is going"], 2, "יש סימן שרואים עכשיו: She is going to win the race!"),
    ],
  ),
  lesson(
    "Will or going to? (בחירה)",
    "כלל פשוט: תוכנית מראש או סימן שרואים עכשיו: going to. החלטה ברגע הדיבור, הצעה או הבטחה: will. I'm going to study art at college (תכננתי). The phone is ringing. I'll answer it (החלטתי עכשיו).",
    [
      gap("I made my plan last year: next year I ___ learn to drive.", ["will to", "going to", "am going to", "am going"], 2, "תוכנית מראש: Next year I am going to learn to drive."),
      gap("The phone is ringing. — Stay there, I ___ answer it.", ["will", "am going", "did", "was"], 0, "החלטה ברגע הדיבור: I will answer it."),
      pick("Which sentence is right?", "איזה משפט נכון?", ["Look at the sky! It going to be a sunny day.", "Look at the sky! It's going to be a sunny day.", "Look at the sky! It will to be a sunny day.", "Look at the sky! It's going be a sunny day."], 1, "סימן שרואים עכשיו: Look at the sky! It's going to be a sunny day."),
    ],
  ),
  lesson(
    "Tomorrow, next week, soon (מילות זמן לעתיד)",
    "מילות זמן לעתיד: tomorrow, tonight, next week, soon, later, in two days (בעוד יומיים). שימו לב: “בעוד” באנגלית הוא in: in two days, ולא after two days.",
    [
      gap("I will see you ___ week.", ["last", "next", "ago", "yesterday"], 1, "עתיד: I will see you next week."),
      gap("We are going to visit Grandma ___ two days.", ["in", "on", "at", "ago"], 0, "בעוד יומיים: in two days."),
      gap("Dinner will be ready ___. Please wash your hands.", ["yesterday", "ago", "soon", "last"], 2, "עוד מעט: Dinner will be ready soon."),
    ],
  ),

  // --- Week 8: Present continuous for the future -----------------------------
  lesson(
    "I'm meeting my friend on Friday (סידור שכבר נקבע)",
    "הווה ממושך יכול לדבר גם על העתיד, כשיש סידור שכבר נקבע עם זמן, ולפעמים עם אנשים אחרים: I'm meeting my friend at the movies on Friday. גם בעברית אומרים “אני נפגש איתו מחר”. מילת הזמן מראה שזה עתיד.",
    [
      gap("I ___ my friend at the movies on Friday.", ["meeting", "am meeting", "meet am", "am meet"], 1, "סידור שכבר נקבע, am ופועל בצורה של meeting: I am meeting my friend at the movies on Friday."),
      gap("We are ___ to the beach tomorrow morning.", ["go", "goes", "going", "went"], 2, "אחרי are בא going: We are going to the beach tomorrow morning."),
      gap("My parents ___ dinner with us on Sunday.", ["is having", "having", "has having", "are having"], 3, "my parents זה רבים: My parents are having dinner with us on Sunday."),
    ],
  ),
  lesson(
    "Now or later? (עכשיו או בעתיד)",
    "אותו מבנה יכול לדבר על עכשיו או על העתיד, ומילת הזמן מחליטה: I'm working now (עכשיו). I'm working tonight (בעתיד). מילים נפוצות: tonight, tomorrow, this weekend, on Monday, next week.",
    [
      pick("Which sentence is about the future?", "איזה משפט מדבר על העתיד?", ["I'm reading a book now.", "I'm visiting my aunt this weekend.", "I was reading a book.", "I read a book every day."], 1, "this weekend מראה עתיד: I'm visiting my aunt this weekend."),
      gap("She is starting a new job ___ Monday.", ["in", "at", "on", "ago"], 2, "עם יום אומרים on: She is starting a new job on Monday."),
      gap("I'm sorry, I can't come. I'm working ___.", ["yesterday", "last night", "tonight", "ago"], 2, "סידור לעתיד: I'm working tonight."),
    ],
  ),
  lesson(
    "What are you doing tomorrow? (שאלות על תוכניות)",
    "כדי לשאול על תוכניות של מישהו שואלים בהווה ממושך: What are you doing this weekend? Is your brother coming to the party? עונים בקצרה: Yes, we are. No, he isn't.",
    [
      gap("What ___ you doing this weekend?", ["do", "are", "did", "will"], 1, "שאלה על תוכניות: What are you doing this weekend?"),
      gap("___ your brother coming to the party on Saturday?", ["Is", "Are", "Does", "Do"], 0, "your brother הוא יחיד: Is your brother coming to the party on Saturday?"),
      gap("Are you visiting your grandparents next week? Yes, we ___.", ["do", "were", "are", "visit"], 2, "עונים עם אותו פועל: Yes, we are."),
    ],
  ),
  lesson(
    "Arrangement or wish? (סידור או רצון)",
    "הווה ממושך מתאים לסידור עם זמן ומקום: We are meeting at seven tonight. going to מתאים גם לכוונה או לתוכנית בלי זמן קבוע: One day I'm going to live by the sea. לא אומרים I'm being a doctor, אלא I'm going to be a doctor.",
    [
      gap("When I grow up, I'm going ___ be a doctor.", ["for", "to", "at", "on"], 1, "כוונה לעתיד: I'm going to be a doctor."),
      pick("Which sentence is right?", "איזה משפט נכון?", ["One day I'm live by the sea.", "One day I going to live by the sea.", "One day I'm go to live by the sea.", "One day I'm going to live by the sea."], 3, "כוונה בלי זמן קבוע: One day I'm going to live by the sea."),
      gap("We ___ meeting at the movies at seven tonight.", ["is", "am", "are", "be"], 2, "סידור שכבר נקבע עם we: We are meeting at the movies at seven tonight."),
    ],
  ),
  lesson(
    "Future forms review (חזרה על העתיד)",
    "חזרה: will לתחזית, להחלטה ברגע ולהבטחה. going to לתוכנית או לסימן שרואים עכשיו. הווה ממושך לסידור עם זמן: I'm seeing the doctor at four tomorrow.",
    [
      gap("I'm sure you ___ love this book.", ["are", "will", "do", "going to"], 1, "תחזית: I'm sure you will love this book."),
      gap("Look! The bus is leaving. We ___ going to catch it.", ["don't", "won't", "aren't", "didn't"], 2, "סימן שרואים עכשיו, בשלילה: We aren't going to catch it."),
      gap("I ___ seeing the doctor at four o'clock tomorrow.", ["will", "do", "have", "am"], 3, "סידור שכבר נקבע: I am seeing the doctor at four o'clock tomorrow."),
    ],
  ),

  // --- Week 9: Present perfect: experience -----------------------------------
  lesson(
    "I have seen (have וצורה שלישית)",
    "הווה מושלם בנוי מ-have או has ואחריו הצורה השלישית של הפועל: I have seen this movie. משתמשים בו לניסיון בחיים, בלי לומר מתי. בעברית אין זמן כזה ואומרים “ראיתי”, ולכן קל לשכוח את have.",
    [
      gap("I ___ seen this movie before.", ["has", "have", "am", "did"], 1, "עם I אומרים have: I have seen this movie before."),
      gap("She ___ visited many countries.", ["have", "is", "has", "did"], 2, "עם she אומרים has: She has visited many countries."),
      gap("We have ___ this song many times.", ["hear", "hearing", "hears", "heard"], 3, "הצורה השלישית של hear היא heard: We have heard this song many times."),
    ],
  ),
  lesson(
    "Ever and never (אי פעם ואף פעם)",
    "ever (אי פעם) בא בעיקר בשאלות: Have you ever been on a plane? never (אף פעם) כבר שלילי, ולכן לא מוסיפים עוד not: I have never been on a plane. טעות נפוצה, כמו בעברית: I have not never.",
    [
      gap("Have you ___ been on a plane?", ["ever", "ago", "yet", "last"], 0, "בשאלה על ניסיון: Have you ever been on a plane?"),
      gap("I have ___ been to a big concert. Not one time in my life!", ["ever", "never", "yet", "ago"], 1, "never אומר אף פעם: I have never been to a big concert."),
      pick("Which sentence is right?", "איזה משפט נכון?", ["I have not never seen snow.", "I have ever seen snow.", "I have never saw snow.", "I have never seen snow."], 3, "never בלי not, עם צורה שלישית: I have never seen snow."),
    ],
  ),
  lesson(
    "Have you ever...? (שאלות על ניסיון)",
    "שואלים עם Have או Has לפני הנושא: Have you ever ridden a horse? Has she ever been to the sea? עונים בקצרה: Yes, I have. No, he hasn't (הקיצור של has not).",
    [
      gap("___ you ever ridden a horse?", ["Has", "Did", "Have", "Are"], 2, "עם you שואלים עם have: Have you ever ridden a horse?"),
      gap("Has he ever been to the sea? No, he ___.", ["hasn't", "haven't", "didn't", "isn't"], 0, "עונים עם אותו פועל, has, בשלילה: No, he hasn't."),
      gap("Have they ever ___ a cake?", ["make", "made", "making", "makes"], 1, "הצורה השלישית של make היא made: Have they ever made a cake?"),
    ],
  ),
  lesson(
    "Done, eaten, written (צורה שלישית חריגה)",
    "בפעלים רגילים הצורה השלישית זהה לעבר: played, visited. בפעלים חריגים יש צורה מיוחדת: do → did → done, eat → ate → eaten, see → saw → seen, write → wrote → written, wear → wore → worn. לא אומרים I have wrote.",
    [
      gap("I have never ___ a letter by hand.", ["wrote", "written", "write", "writed"], 1, "הצורה השלישית של write: I have never written a letter by hand."),
      gap("I have never ___ this kind of bread.", ["ate", "eat", "eaten", "eated"], 2, "הצורה השלישית של eat: I have never eaten this kind of bread."),
      gap("She has ___ this movie many times.", ["see", "saw", "seed", "seen"], 3, "הצורה השלישית של see: She has seen this movie many times."),
    ],
  ),
  lesson(
    "He has, they have (has או have)",
    "has עם he, she, it ועם שם ביחיד. have עם I, you, we, they ועם רבים. בדיבור מקצרים: he's been, they've been, ובשלילה he hasn't, they haven't. טעות נפוצה: He have seen.",
    [
      gap("My brother ___ never been on a plane.", ["have", "has", "is", "did"], 1, "my brother הוא יחיד: My brother has never been on a plane."),
      gap("My parents ___ met many interesting people.", ["has", "is", "have", "was"], 2, "my parents זה רבים: My parents have met many interesting people."),
      pick("Which sentence is right?", "איזה משפט נכון?", ["It have rained a lot this year.", "It has rain a lot this year.", "It is rained a lot this year.", "It has rained a lot this year."], 3, "עם it אומרים has: It has rained a lot this year."),
    ],
  ),

  // --- Week 10: Present perfect: just, already, yet --------------------------
  lesson(
    "I've just eaten (just: הרגע)",
    "just אומר שמשהו קרה הרגע, לפני זמן קצר מאוד. הוא בא בין have לבין הצורה השלישית: I have just eaten. She has just come home.",
    [
      gap("I'm not hungry. I have ___ eaten.", ["just", "yet", "ever", "ago"], 0, "הרגע: I have just eaten."),
      gap("She has just ___ home. She is taking off her coat.", ["came", "comes", "coming", "come"], 3, "הצורה השלישית של come היא come: She has just come home."),
      pick("Which sentence is right?", "איזה משפט נכון?", ["I have just finish my work.", "I just have finished my work.", "I have just finished my work.", "I have finished just my work."], 2, "just בין have לצורה השלישית: I have just finished my work."),
    ],
  ),
  lesson(
    "Already (כבר)",
    "already אומר “כבר”, מוקדם ממה שחשבו. גם הוא בא בין have לבין הצורה השלישית: I have already bought the bread. The movie has already started.",
    [
      gap("You don't need to buy bread. I have ___ bought some.", ["yet", "already", "ever", "ago"], 1, "כבר קניתי: I have already bought some."),
      gap("The movie started at eight. It's nine now, so the movie has ___ started.", ["never", "yet", "ago", "already"], 3, "כבר התחיל: The movie has already started."),
      gap("We have already ___ the tickets.", ["buy", "bought", "buyed", "buying"], 1, "הצורה השלישית של buy: We have already bought the tickets."),
    ],
  ),
  lesson(
    "Not yet / ...yet? (עדיין לא / כבר?)",
    "yet בא בסוף המשפט, בדרך כלל בשאלות ובשלילה. בשאלה הוא אומר “כבר?”: Have you finished yet? בשלילה הוא אומר “עדיין לא”: I haven't finished yet.",
    [
      gap("Have you finished your homework ___?", ["yet", "just", "ever", "ago"], 0, "בשאלה בסוף המשפט: Have you finished your homework yet?"),
      gap("I haven't read that book ___.", ["already", "yet", "just", "ago"], 1, "בשלילה, עדיין לא: I haven't read that book yet."),
      gap("Has the movie started yet? No, it ___.", ["didn't", "isn't", "hasn't", "doesn't"], 2, "עונים עם אותו פועל, has, בשלילה: No, it hasn't."),
    ],
  ),
  lesson(
    "Where do they go? (המקום במשפט)",
    "just ו-already באים באמצע, בין have לבין הצורה השלישית: I have just eaten. I have already eaten. yet בא בסוף המשפט: I haven't eaten yet.",
    [
      pick("Which sentence is right?", "איזה משפט נכון?", ["I have yet finished.", "I have finished yet.", "I haven't finished yet.", "I not have finished yet."], 2, "yet בסוף משפט שלילי: I haven't finished yet."),
      pick("Choose the right sentence.", "בחרו את המשפט הנכון.", ["We have just eaten.", "We have eaten just.", "Just we have eaten.", "We have just eat."], 0, "just בין have לצורה השלישית: We have just eaten."),
      gap("He has ___ cleaned his room, so he can go out now.", ["yet", "ever", "already", "ago"], 2, "כבר, באמצע המשפט: He has already cleaned his room."),
    ],
  ),
  lesson(
    "Just, already or yet? (תרגול מעורב)",
    "חזרה: just = הרגע, already = כבר, yet = כבר? או עדיין לא (בסוף שאלה או שלילה). בחרו לפי המשמעות ולפי המקום במשפט.",
    [
      gap("Is the soup ready? — Yes, I've ___ made it. It's still very hot.", ["just", "yet", "ever", "ago"], 0, "הרגע: Yes, I've just made it."),
      gap("I can't go out. I haven't done my homework ___.", ["already", "just", "yet", "ever"], 2, "עדיין לא: I haven't done my homework yet."),
      gap("You don't need to tell me the end of the story. I've ___ read it.", ["yet", "ever", "ago", "already"], 3, "כבר קראתי: I've already read it."),
    ],
  ),

  // --- Week 11: Present perfect or past simple -------------------------------
  lesson(
    "Yesterday or no time? (זמן גמור או בלי זמן)",
    "כשאומרים מתי בדיוק זה קרה (yesterday, last year, two days ago), משתמשים בעבר פשוט: I saw that movie last week. כשלא אומרים מתי, ורק חשוב שזה קרה, משתמשים ב-have/has + צורה שלישית: I have seen that movie. טעות נפוצה: I have seen him yesterday. עם yesterday או ago אומרים רק I saw him yesterday.",
    [
      gap("I ___ that movie last week.", ["have seen", "saw", "see", "have saw"], 1, "עם last week משתמשים בעבר פשוט: I saw that movie last week."),
      pick("Which sentence is right?", "איזה משפט נכון?", ["I have visited the museum yesterday.", "I has visited the museum yesterday.", "I visit the museum yesterday.", "I visited the museum yesterday."], 3, "עם yesterday אומרים: I visited the museum yesterday."),
      gap("She ___ to the zoo two years ago.", ["has gone", "has been", "went", "goes"], 2, "עם ago משתמשים בעבר פשוט: She went to the zoo two years ago."),
    ],
  ),
  lesson(
    "Have you ever…? When did…? (שאלות)",
    "שואלים על ניסיון בחיים עם Have you ever…? בלי זמן: Have you ever climbed a mountain? כשרוצים לדעת מתי, עוברים לעבר פשוט עם did: When did you climb it? אחרי did בא הפועל בצורה הבסיסית, לא בצורה השלישית.",
    [
      gap("___ you ever climbed a mountain?", ["Did", "Have", "Do", "Were"], 1, "על ניסיון בלי זמן שואלים: Have you ever climbed a mountain?"),
      gap("I have been to that beach many times. — When ___ you last go there?", ["have", "has", "are", "did"], 3, "שאלה על זמן בעבר: When did you last go there?"),
      gap("Have you ever been to a concert? — Yes, I ___ to one last month.", ["went", "have gone", "have been", "go"], 0, "עם last month עונים בעבר פשוט: Yes, I went to one last month."),
    ],
  ),
  lesson(
    "Been or gone? (היה וחזר או הלך ועדיין שם)",
    "has gone אומר שהאדם הלך ועדיין לא חזר: My mother has gone to the market (היא שם עכשיו). has been אומר שהוא היה שם וחזר, או שיש לו ניסיון: I have been to that museum three times. טעות נפוצה היא לבחור gone כשהאדם כבר חזר.",
    [
      gap("My mother isn't at home. She ___ to the market.", ["has been", "have gone", "has gone", "is go"], 2, "היא עדיין שם, לכן: She has gone to the market."),
      gap("I ___ to that museum three times. I love it.", ["have been", "have gone", "has been", "was go"], 0, "הייתי וחזרתי כמה פעמים: I have been to that museum three times."),
      gap("Where is your brother? — He ___ to the park. He will be back at six.", ["has been", "have been", "have gone", "has gone"], 3, "הוא עדיין בפארק, לכן: He has gone to the park."),
    ],
  ),
  lesson(
    "News, then details (חדשות ואז פרטים)",
    "כשמספרים חדשות, מתחילים לרוב ב-have/has: I have broken my phone! כשמוסיפים פרטים (מתי, איפה, איך), עוברים לעבר פשוט: I dropped it an hour ago. כך בנויות גם הידיעות בחדשות ברדיו ובטלוויזיה.",
    [
      gap("I have broken my phone! I ___ it on the floor an hour ago.", ["have dropped", "dropped", "drop", "drops"], 1, "הפרט עם an hour ago בעבר פשוט: I dropped it on the floor an hour ago."),
      gap("My sister has won a medal. She ___ it at school yesterday.", ["has won", "have won", "wins", "won"], 3, "הפרט עם yesterday בעבר פשוט: She won it at school yesterday."),
      gap("We have moved to a new apartment. We ___ there in May.", ["moved", "have moved", "move", "has moved"], 0, "הפרט עם in May בעבר פשוט: We moved there in May."),
    ],
  ),
  lesson(
    "Perfect or past? (תרגול מעורב)",
    "שאלו את עצמכם: האם המשפט אומר מתי? אם כן (last night, an hour ago, in 2020), זה עבר פשוט: We ate pizza last night. אם לא, ומדברים על ניסיון או על תוצאה עכשיו, זה have/has + צורה שלישית: She has never flown on a plane.",
    [
      gap("She has never ___ on a plane.", ["flew", "fly", "flown", "flying"], 2, "אחרי has never באה הצורה השלישית: She has never flown on a plane."),
      gap("We ___ pizza last night.", ["have eaten", "ate", "eat", "has eaten"], 1, "עם last night משתמשים בעבר פשוט: We ate pizza last night."),
      pick("Which sentence is right?", "איזה משפט נכון?", ["I have finished my homework an hour ago.", "I has finished my homework an hour ago.", "I finish my homework an hour ago.", "I finished my homework an hour ago."], 3, "עם an hour ago אומרים: I finished my homework an hour ago."),
    ],
  ),

  // --- Week 12: For and since; How long --------------------------------------
  lesson(
    "For + a period of time (במשך)",
    "for בא לפני משך זמן: for five years, for two hours, for a week. עם have/has הוא אומר שמשהו התחיל בעבר ועדיין נמשך: I have lived in this town for five years. בעברית אומרים “אני גר כאן חמש שנים”, ולכן טעות נפוצה היא I live here for five years.",
    [
      gap("I have lived in this town ___ five years.", ["since", "for", "from", "ago"], 1, "לפני משך זמן באה for: I have lived in this town for five years."),
      gap("We have waited ___ two hours.", ["since", "ago", "from", "for"], 3, "two hours הוא משך זמן: We have waited for two hours."),
      gap("She has had her dog ___ a long time.", ["for", "since", "ago", "in"], 0, "a long time הוא משך זמן: She has had her dog for a long time."),
    ],
  ),
  lesson(
    "Since + a start point (מאז)",
    "since בא לפני נקודת ההתחלה: since 2019, since Monday, since I was a child. שימו לב: for עונה על “כמה זמן”, ו-since עונה על “ממתי”. I have known him since 2019.",
    [
      gap("I have known him ___ 2019.", ["for", "ago", "since", "from"], 2, "2019 היא נקודת ההתחלה: I have known him since 2019."),
      gap("They have been here ___ Monday.", ["since", "for", "ago", "at"], 0, "Monday היא נקודת ההתחלה: They have been here since Monday."),
      gap("He has worked at the hospital ___ he was twenty.", ["for", "ago", "from", "since"], 3, "he was twenty היא נקודת ההתחלה: He has worked at the hospital since he was twenty."),
    ],
  ),
  lesson(
    "How long have you…? (כמה זמן)",
    "שואלים כמה זמן משהו נמשך עד עכשיו עם How long + have/has + צורה שלישית: How long have you lived here? How long has she been a teacher? טעות נפוצה של דוברי עברית: How long do you live here? (זה לא נכון).",
    [
      gap("How long ___ you lived in this apartment?", ["do", "are", "have", "did"], 2, "השאלה בנויה עם have: How long have you lived in this apartment?"),
      gap("How long has she ___ a teacher?", ["is", "been", "was", "be"], 1, "אחרי has באה הצורה השלישית: How long has she been a teacher?"),
      pick("Which question is right?", "איזו שאלה נכונה?", ["How long have you known her?", "How long do you know her?", "How long you have known her?", "How long have you know her?"], 0, "השאלה הנכונה: How long have you known her?"),
    ],
  ),
  lesson(
    "Live, work, know: still true now (עד עכשיו)",
    "כשמצב התחיל בעבר ועדיין נכון עכשיו, באנגלית משתמשים ב-have/has, לא בהווה פשוט: I have been at this school since September. My parents have lived in this house for thirty years. זה קורה הרבה עם live, work, know, have ו-be.",
    [
      gap("I ___ at this school since September.", ["am", "was", "be", "have been"], 3, "המצב התחיל בספטמבר ועדיין נמשך: I have been at this school since September."),
      gap("My parents ___ in this house for thirty years, and they still live here.", ["live", "have lived", "are living", "lives"], 1, "המצב התחיל בעבר ועדיין נמשך: My parents have lived in this house for thirty years."),
      gap("I ___ my best friend since we were six.", ["have known", "know", "knew", "am knowing"], 0, "החברות התחילה בעבר ועדיין נמשכת: I have known my best friend since we were six."),
    ],
  ),
  lesson(
    "For or since? (בחירה)",
    "שאלו: האם זה משך זמן (שלושה ימים, שבוע, הרבה זמן)? אז for. האם זו נקודה בזמן (Sunday, 8 o'clock, last year)? אז since. It has rained since Sunday. I have had this bike for six months.",
    [
      gap("It has rained ___ Sunday.", ["for", "ago", "since", "during"], 2, "Sunday היא נקודת התחלה: It has rained since Sunday."),
      gap("I have had this bike ___ six months.", ["since", "ago", "in", "for"], 3, "six months הוא משך זמן: I have had this bike for six months."),
      gap("She has had piano lessons ___ last year.", ["since", "for", "ago", "from"], 0, "last year היא נקודת התחלה: She has had piano lessons since last year."),
    ],
  ),

  // --- Week 13: Comparing: as … as -------------------------------------------
  lesson(
    "As tall as (באותה מידה)",
    "כששני דברים שווים, אומרים as + שם תואר + as: My brother is as tall as my father. שם התואר נשאר בצורה הרגילה (tall ולא taller), ובלי more. טעות נפוצה: as taller as או as big than.",
    [
      gap("My brother is ___ tall as my father.", ["so", "more", "as", "than"], 2, "שוויון: My brother is as tall as my father."),
      gap("This bag is as heavy ___ that one.", ["than", "like", "that", "as"], 3, "אחרי שם התואר בא שוב as: This bag is as heavy as that one."),
      pick("Which sentence is right?", "איזה משפט נכון?", ["Her house is as bigger as mine.", "Her house is as big than mine.", "Her house is more big as mine.", "Her house is as big as mine."], 3, "הצורה הנכונה: Her house is as big as mine."),
    ],
  ),
  lesson(
    "Not as … as (פחות מ-)",
    "not as … as אומר שהדבר הראשון פחות: The bus is not as fast as the train = the train is faster. זו דרך נוחה ומנומסת להשוות: This exam was not as difficult as the last one.",
    [
      gap("The train is faster. The bus isn't as ___ as the train.", ["faster", "fast", "fastest", "more fast"], 1, "אחרי as בא שם התואר הרגיל: The bus isn't as fast as the train."),
      gap("My phone is cheaper than yours. My phone is not as ___ as yours.", ["cheap", "cheaper", "expensive", "more expensive"], 2, "הטלפון שלי זול יותר, כלומר: My phone is not as expensive as yours."),
      gap("This exam wasn't ___ difficult as the last one.", ["more", "than", "very", "as"], 3, "הצורה היא not as … as: This exam wasn't as difficult as the last one."),
    ],
  ),
  lesson(
    "The same as / different from (זהה ושונה)",
    "כשדברים זהים אומרים the same as: My shoes are the same as yours. כשהם לא דומים אומרים different from: Your idea is different from my idea. טעות נפוצה היא the same like, כי בעברית אומרים “אותו דבר כמו”.",
    [
      gap("My shoes are the same ___ yours.", ["as", "like", "than", "from"], 0, "אחרי the same בא as: My shoes are the same as yours."),
      gap("Your idea is different ___ my idea.", ["as", "like", "that", "from"], 3, "אחרי different בא from: Your idea is different from my idea."),
      gap("This cake is the ___ as the cake my grandma makes.", ["similar", "like", "same", "different"], 2, "the same as אומר זהה: This cake is the same as the cake my grandma makes."),
    ],
  ),
  lesson(
    "Similar to, look like (דומה ל-)",
    "כשדברים דומים אבל לא זהים, אומרים similar to: Your bike is similar to my bike. כשמדברים על מראה, אומרים look like: She looks like her mother. טעות נפוצה: similar with או looks as.",
    [
      gap("Your bike is similar ___ my bike.", ["as", "from", "to", "than"], 2, "אחרי similar בא to: Your bike is similar to my bike."),
      gap("She looks ___ her mother.", ["as", "like", "same", "similar"], 1, "דומה במראה: She looks like her mother."),
      gap("Is this city similar ___ your hometown?", ["to", "with", "as", "from"], 0, "אחרי similar בא to: Is this city similar to your hometown?"),
    ],
  ),
  lesson(
    "-er, more, as … as (חזרה על השוואה)",
    "יש כמה דרכים להשוות: מילה קצרה מקבלת סיומת ו-than: hot → hotter than. מילה ארוכה מקבלת more ו-than: more interesting than. שוויון הוא as … as, ואז שם התואר נשאר רגיל: as old as.",
    [
      gap("This movie is ___ than the book.", ["interestinger", "more interesting", "as interesting", "most interesting"], 1, "מילה ארוכה מקבלת more: This movie is more interesting than the book."),
      gap("Today is ___ than yesterday.", ["hot", "more hot", "as hot", "hotter"], 3, "מילה קצרה מקבלת סיומת: Today is hotter than yesterday."),
      pick("Which sentence is right?", "איזה משפט נכון?", ["My sister is not as older as me.", "My sister is not as old as me.", "My sister is not old as me.", "My sister is not as old than me."], 1, "הצורה הנכונה: My sister is not as old as me."),
    ],
  ),

  // --- Week 14: Adverbs of manner --------------------------------------------
  lesson(
    "Quickly, slowly (איך עושים)",
    "תואר פועל אומר איך עושים משהו. בדרך כלל מוסיפים סיומת לשם התואר: slow → slowly, quick → quickly, sad → sadly. He drives slowly. טעות נפוצה: She sings beautiful, כי בעברית אומרים “שרה יפה”. הנכון: She sings beautifully.",
    [
      gap("Please carry the glasses ___.", ["careful", "care", "carefully", "more careful"], 2, "איך לשאת את הכוסות? Please carry the glasses carefully."),
      gap("She said goodbye ___ and left.", ["sadly", "sad", "sadder", "saddest"], 0, "איך היא נפרדה? She said goodbye sadly and left."),
      gap("Close the door ___. The baby is sleeping.", ["quiet", "most quiet", "quiets", "quietly"], 3, "איך לסגור? Close the door quietly."),
    ],
  ),
  lesson(
    "Carefully, happily (כתיב)",
    "רוב המילים פשוט מקבלות את הסיומת בלי שום שינוי: careful → carefully (careful נשארת שלמה). מילה כמו happy או easy מחליפה את האות האחרונה באות i: happy → happily, easy → easily. טעות נפוצה: happyly.",
    [
      gap("He smiled ___.", ["happy", "happily", "happyly", "happies"], 1, "האות האחרונה של happy הופכת ל-i: He smiled happily."),
      gap("Carry the glasses ___.", ["careful", "care", "cares", "carefully"], 3, "מוסיפים סיומת ל-careful: Carry the glasses carefully."),
      gap("He answered all the questions ___.", ["easy", "easyly", "easily", "easies"], 2, "האות האחרונה של easy הופכת ל-i: He answered all the questions easily."),
    ],
  ),
  lesson(
    "Good → well (טוב)",
    "good הוא שם תואר ומתאר שם עצם: She is a good singer. The food is good. well הוא תואר פועל ואומר איך עושים: She sings well. טעות נפוצה מאוד: She sings good.",
    [
      gap("She sings very ___.", ["good", "nice", "well", "goodly"], 2, "איך היא שרה? She sings very well."),
      gap("He is a ___ driver.", ["good", "well", "slowly", "carefully"], 0, "לפני שם עצם בא שם תואר: He is a good driver."),
      gap("I didn't sleep ___ last night.", ["good", "nice", "bad", "well"], 3, "איך ישנתי? I didn't sleep well last night."),
    ],
  ),
  lesson(
    "Hard, fast, late (בלי -ly)",
    "יש מילים שלא משתנות: hard, fast, late. He works hard. The train goes fast. I got up late. שימו לב: hardly ו-lately הן מילים אחרות עם משמעות אחרת, ולכן He works hardly היא טעות.",
    [
      gap("He works very ___.", ["hardly", "more hardly", "hard", "hardest"], 2, "hard לא משתנה: He works very hard."),
      gap("The train goes very ___.", ["fast", "fastly", "fasting", "faster"], 0, "fast לא משתנה: The train goes very fast."),
      gap("I got up ___ this morning and missed the bus.", ["latest", "lates", "in late", "late"], 3, "late לא משתנה: I got up late this morning."),
    ],
  ),
  lesson(
    "Where does the adverb go? (מיקום)",
    "בדרך כלל תואר הפועל בא אחרי הפועל, ואם יש מושא, אחרי המושא: She plays the piano well. He drove the car carefully. לא שמים אותו בין הפועל למושא: She plays well the piano היא טעות.",
    [
      pick("Which sentence is right?", "איזה משפט נכון?", ["She plays well the piano.", "She well plays the piano.", "She plays the piano good.", "She plays the piano well."], 3, "תואר הפועל בא אחרי המושא: She plays the piano well."),
      pick("Choose the right sentence.", "בחרו את המשפט הנכון.", ["He drove the car carefully.", "He drove carefully the car.", "He carefully the car drove.", "He drove the car careful."], 0, "תואר הפועל בא אחרי המושא: He drove the car carefully."),
      gap("They played ___ and won the game.", ["good", "well", "goodly", "nice"], 1, "איך הם שיחקו? They played well."),
    ],
  ),

  // --- Week 15: Quantity: a lot of, a few, a little --------------------------
  lesson(
    "A lot of / lots of (הרבה)",
    "a lot of ו-lots of אומרים “הרבה”, גם עם דברים שסופרים וגם עם דברים שלא סופרים: a lot of friends, a lot of water. lots of אומר אותו דבר והוא קצת יותר יומיומי. אל תשכחו את of: a lot of people.",
    [
      gap("My brother has ___ friends at his new school.", ["much", "a lot of", "a little", "a lot"], 1, "הרבה חברים: My brother has a lot of friends at his new school."),
      gap("We drink ___ water in summer.", ["many", "a few", "lot of", "a lot of"], 3, "a lot of עובד גם עם water: We drink a lot of water in summer."),
      gap("There are ___ of people in the park.", ["lots", "much", "many", "a few"], 0, "lots of אומר הרבה: There are lots of people in the park."),
    ],
  ),
  lesson(
    "A few + things you count (כמה)",
    "a few אומר “כמה, מספר קטן”, ובא עם דברים שסופרים ברבים: a few apples, a few minutes. Wait a few minutes, please. טעות נפוצה: a little apples.",
    [
      gap("I have ___ questions for you.", ["a little", "much", "a few", "a lot"], 2, "questions אפשר לספור: I have a few questions for you."),
      gap("Wait ___ minutes, please.", ["a little", "much", "few of", "a few"], 3, "minutes אפשר לספור: Wait a few minutes, please."),
      gap("There are only a ___ eggs in the fridge.", ["few", "little", "lot", "much"], 0, "eggs אפשר לספור: There are only a few eggs in the fridge."),
    ],
  ),
  lesson(
    "A little + things you don't count (קצת)",
    "a little אומר “קצת”, ובא עם דברים שלא סופרים: a little milk, a little time, a little money. טעות נפוצה: a few milk. I have a little time.",
    [
      gap("Can I have ___ milk in my tea?", ["a few", "many", "a little", "few"], 2, "milk לא סופרים: Can I have a little milk in my tea?"),
      gap("We have ___ time before the movie starts.", ["a little", "a few", "many", "a lot"], 0, "time לא סופרים: We have a little time before the movie starts."),
      gap("Put ___ salt in the soup.", ["a few", "many", "few", "a little"], 3, "salt לא סופרים: Put a little salt in the soup."),
    ],
  ),
  lesson(
    "Not many / not much (לא הרבה)",
    "במשפט שלילי אומרים not many עם דברים שסופרים: There aren't many people here. ו-not much עם דברים שלא סופרים: I don't have much money. טעות נפוצה: I don't have many money.",
    [
      gap("There aren't ___ people here today.", ["much", "a little", "many", "lot"], 2, "people סופרים: There aren't many people here today."),
      gap("I don't have ___ money.", ["much", "many", "a few", "lot"], 0, "money לא סופרים: I don't have much money."),
      gap("She doesn't eat ___ meat.", ["many", "a few", "few", "much"], 3, "meat לא סופרים: She doesn't eat much meat."),
    ],
  ),
  lesson(
    "Too much / too many (יותר מדי)",
    "too many בא עם דברים שסופרים: too many cars. too much בא עם דברים שלא סופרים: too much salt, too much homework. שימו לב: homework לא סופרים, ולכן too many homework היא טעות.",
    [
      gap("There are too ___ cars in the city.", ["much", "lot", "little", "many"], 3, "cars סופרים: There are too many cars in the city."),
      gap("Don't put too ___ sugar in my tea.", ["many", "much", "few", "lots"], 1, "sugar לא סופרים: Don't put too much sugar in my tea."),
      pick("Which sentence is right?", "איזה משפט נכון?", ["I have too much homework.", "I have too many homework.", "I have too much books.", "I have too lot homework."], 0, "homework לא סופרים: I have too much homework."),
    ],
  ),

  // --- Week 16: Something, anyone, nowhere -----------------------------------
  lesson(
    "Something, someone, somewhere (משהו, מישהו)",
    "במשפט חיובי משתמשים ב-some: something (משהו), someone או somebody (מישהו), somewhere (איפשהו). I want to eat something sweet. I can hear someone at the door.",
    [
      gap("I can hear ___ at the door. Who is it?", ["something", "somewhere", "someone", "anything"], 2, "מדובר באדם: I can hear someone at the door."),
      gap("I want to eat ___ sweet.", ["something", "somewhere", "someone", "anywhere"], 0, "מדובר בדבר: I want to eat something sweet."),
      gap("I can't find my keys, but they are ___ in the house.", ["something", "anywhere", "someone", "somewhere"], 3, "מדובר במקום: They are somewhere in the house."),
    ],
  ),
  lesson(
    "Anything, anyone, anywhere (בשלילה)",
    "במשפט שלילי עם not משתמשים ב-any: I didn't buy anything. I don't know anyone in this city. We didn't go anywhere. מכיוון ש-not כבר שולל, לא שמים עוד מילה שלילית כמו nothing.",
    [
      gap("I didn't buy ___ at the shop.", ["something", "nothing", "someone", "anything"], 3, "במשפט שלילי: I didn't buy anything at the shop."),
      gap("I don't know ___ in this city.", ["anyone", "someone", "nobody", "somewhere"], 0, "במשפט שלילי: I don't know anyone in this city."),
      gap("We didn't go ___ last weekend. We stayed at home.", ["somewhere", "anywhere", "nothing", "anything"], 1, "במשפט שלילי: We didn't go anywhere last weekend."),
    ],
  ),
  lesson(
    "Nothing, nobody, nowhere (כלום, אף אחד)",
    "nothing, nobody ו-nowhere כבר שליליות, ולכן הפועל נשאר חיובי: I know nothing = I don't know anything. בעברית אומרים “אני לא יודע כלום”, אבל באנגלית I don't know nothing היא טעות.",
    [
      gap("There is ___ in the fridge. It's empty.", ["anything", "something", "nothing", "everything"], 2, "המקרר ריק: There is nothing in the fridge."),
      gap("___ came to the meeting. The room was empty.", ["Anybody", "Somebody", "Everybody", "Nobody"], 3, "החדר היה ריק: Nobody came to the meeting."),
      pick("Which sentence is right?", "איזה משפט נכון?", ["I don't know nothing.", "I know nothing.", "I not know anything.", "I know anything."], 1, "nothing כבר שולל: I know nothing."),
    ],
  ),
  lesson(
    "Everything, everyone (הכל, כולם)",
    "everything (הכל), everyone או everybody (כולם), everywhere (בכל מקום). למרות שהמשמעות היא “כולם”, הפועל בא ביחיד: Everyone is here. Everyone likes music. טעות נפוצה: Everyone are here.",
    [
      gap("Everyone ___ happy today.", ["are", "is", "be", "am"], 1, "אחרי everyone הפועל ביחיד: Everyone is happy today."),
      gap("I love this shop. ___ is cheap here.", ["Everyone", "Anything", "Anyone", "Everything"], 3, "מדובר בדברים: Everything is cheap here."),
      gap("___ in my class likes music.", ["Everyone", "Everything", "Everywhere", "Anything"], 0, "מדובר באנשים: Everyone in my class likes music."),
    ],
  ),
  lesson(
    "Some-, any-, no- (תרגול מעורב)",
    "שאלו שתי שאלות: אדם, דבר או מקום? (one/body, thing, where). חיובי, שלילה עם not, או שלילה בלי not? חיובי: something. עם not: anything. בלי not: nothing. בשאלה משתמשים בדרך כלל ב-any: Is there anything to eat?",
    [
      gap("I'm hungry. Is there ___ to eat?", ["everyone", "anything", "anyone", "nobody"], 1, "שאלה על דבר: Is there anything to eat?"),
      gap("I called many times, but ___ answered the phone.", ["anybody", "everybody", "somebody", "nobody"], 3, "אף אחד לא ענה: Nobody answered the phone."),
      gap("Let's go ___ quiet. It's too noisy here.", ["somewhere", "anything", "anyone", "something"], 0, "משפט חיובי על מקום: Let's go somewhere quiet."),
    ],
  ),

  // --- Week 17: Have to / don't have to --------------------------------------
  lesson(
    "Have to (חייב)",
    "have to + פועל בצורה הבסיסית אומר שמשהו הכרחי, בדרך כלל בגלל חוק או מישהו אחר: I have to wear a uniform at school. אחרי have to לא משנים את הפועל: We have to be there at eight.",
    [
      gap("I ___ wear a uniform at school.", ["have", "has to", "to have", "have to"], 3, "עם I אומרים: I have to wear a uniform at school."),
      gap("We have to ___ at school at eight o'clock.", ["are", "be", "being", "to be"], 1, "אחרי have to בא הפועל הבסיסי: We have to be at school at eight o'clock."),
      gap("You have ___ do your homework.", ["for", "a", "to", "the"], 2, "הצורה היא have to: You have to do your homework."),
    ],
  ),
  lesson(
    "He has to (גוף שלישי)",
    "עם he, she ו-it אומרים has to: My father has to work on Saturday. הפועל אחרי has to נשאר בסיסי, בלי s: She has to take the bus. טעות נפוצה: He have to או She has to takes.",
    [
      gap("My father ___ work on Saturday.", ["have to", "has", "has to", "having to"], 2, "עם my father אומרים has to: My father has to work on Saturday."),
      gap("She has to ___ the bus every day.", ["take", "takes", "took", "taking"], 0, "אחרי has to בא הפועל הבסיסי: She has to take the bus every day."),
      pick("Which sentence is right?", "איזה משפט נכון?", ["He have to go now.", "He has to goes now.", "He has go now.", "He has to go now."], 3, "הצורה הנכונה: He has to go now."),
    ],
  ),
  lesson(
    "Don't have to (לא חייב)",
    "don't have to אומר שזה לא הכרחי, אבל מותר אם רוצים: The museum is free, so you don't have to pay. זה לא אומר “אסור”! את “אסור” אומרים עם mustn't, ונלמד אותו בשבוע הבא. עם he/she אומרים doesn't have to.",
    [
      gap("There is no school today, so I ___ get up early.", ["don't have to", "doesn't have to", "have to", "has to"], 0, "זה לא הכרחי: I don't have to get up early."),
      gap("The museum is free. You ___ pay.", ["have to", "has to", "don't have to", "doesn't have"], 2, "זה לא הכרחי: You don't have to pay."),
      gap("She ___ cook tonight. We are eating at a restaurant.", ["don't have to", "doesn't have to", "has to", "have to"], 1, "עם she: She doesn't have to cook tonight."),
    ],
  ),
  lesson(
    "Had to (בעבר)",
    "בעבר אומרים had to לכל הנושאים: Yesterday I had to stay at home. בשאלה ובשלילה משתמשים ב-did ואחריו have to: Did you have to wait? We didn't have to wait.",
    [
      gap("Yesterday I ___ stay at home because I was sick.", ["have to", "has to", "haved to", "had to"], 3, "בעבר: Yesterday I had to stay at home."),
      gap("___ you have to wear a uniform at your old school?", ["Do", "Did", "Had", "Have"], 1, "שאלה בעבר: Did you have to wear a uniform at your old school?"),
      gap("We didn't ___ wait long for the bus.", ["have to", "had to", "has to", "having"], 0, "אחרי didn't בא have to: We didn't have to wait long for the bus."),
    ],
  ),
  lesson(
    "Do I have to…? (שאלות)",
    "שואלים עם do או does לפני הנושא: Do I have to bring anything? Does she have to go to work today? עונים בקצרה: Yes, you do. No, she doesn't. טעות נפוצה: Have I to…? או Has she to…?",
    [
      gap("___ she have to go to work today?", ["Do", "Is", "Has", "Does"], 3, "עם she שואלים עם does: Does she have to go to work today?"),
      gap("Do I have to bring anything? — No, you ___.", ["doesn't", "don't", "didn't", "aren't"], 1, "עונים בקצרה: No, you don't."),
      gap("What time ___ you have to be at school?", ["does", "are", "do", "have"], 2, "עם you שואלים עם do: What time do you have to be at school?"),
    ],
  ),

  // --- Week 18: Another, ones, need to, that ---------------------------------
  lesson(
    "Another or other? (עוד אחד או אחרים)",
    "another אומר “עוד אחד” או “אחד אחר”, ובא לפני שם עצם ביחיד: Can I have another cookie? Let's go to another shop. עם רבים אומרים other: other kids, other books. טעות נפוצה: another kids, או an other כשתי מילים.",
    [
      gap("This cookie is great. Can I have ___ one?", ["other", "another", "an other", "others"], 1, "ביחיד, עוד אחד: Can I have another one?"),
      gap("My son likes to play with the ___ kids in the park.", ["another", "others", "other", "an other"], 2, "לפני רבים בא other: the other kids."),
      gap("This shop is closed. Let's go to ___ shop.", ["another", "other", "others", "the another"], 0, "חנות אחרת, ביחיד: Let's go to another shop."),
    ],
  ),
  lesson(
    "The red one, the blue ones (one ו-ones)",
    "כדי לא לחזור על אותו שם עצם אומרים one ביחיד ו-ones ברבים: I don't like the green shirt. I like the red one. These shoes are expensive. The blue ones are cheaper. טעות נפוצה: ones על דבר אחד, או one על כמה דברים.",
    [
      gap("I don't want the big bag. I want the small ___.", ["ones", "it", "one", "this"], 2, "תיק אחד, ביחיד: I want the small one."),
      gap("These shoes are too expensive. The black ___ are cheaper.", ["one", "it", "them", "ones"], 3, "נעליים, ברבים: The black ones are cheaper."),
      pick(
        "Which sentence is right?",
        "איזה משפט נכון?",
        ["I like the red shirt, but I don't like the green one.", "I like the red shirt, but I don't like the greens one.", "I like the red shirt, but I don't like the green it.", "I like the red shirt, but I don't like the one green."],
        0,
        "חולצה אחת, ביחיד: I don't like the green one.",
      ),
    ],
  ),
  lesson(
    "Need to / don't need to (צריך / לא צריך)",
    "need to אומר “צריך”: I need to finish my homework. don't need to אומר “אין צורך”, בדיוק כמו don't have to: You don't need to bring food. We have a lot. עם he או she אומרים needs to ו-doesn't need to. טעות נפוצה: He need to, או You don't need bring.",
    [
      gap("You ___ bring food. We have a lot.", ["need to", "don't need to", "needs to", "doesn't need"], 1, "אין צורך: You don't need to bring food."),
      gap("My brother ___ to study tonight. He has an exam tomorrow.", ["need", "needing", "is need", "needs"], 3, "בגוף שלישי needs: My brother needs to study tonight."),
      gap("It's Saturday, so she doesn't need ___ up early.", ["to get", "get", "getting", "gets"], 0, "אחרי doesn't need בא to: She doesn't need to get up early."),
    ],
  ),
  lesson(
    "I think that… / I think… (אני חושב ש…)",
    "אחרי I think, I know ו-I hope אפשר לשים that ואחריו משפט שלם: I think that he is right. אפשר גם להשמיט את that: I think he is right. שני המשפטים נכונים, ובדיבור בדרך כלל משמיטים. טעות נפוצה: לשכוח את הפועל, כמו I think he right.",
    [
      gap("I hope ___ you feel better soon.", ["what", "which", "that", "if"], 2, "אחרי I hope אפשר לשים that: I hope that you feel better soon."),
      pick(
        "Which sentence is right?",
        "איזה משפט נכון?",
        ["I think he right.", "I think he is right.", "I think is he right.", "I think that right he is."],
        1,
        "אחרי I think בא משפט שלם עם פועל: I think he is right.",
      ),
      pick(
        "“I know that you are busy.” Which word can we leave out?",
        "“I know that you are busy.” איזו מילה אפשר להשמיט?",
        ["know", "you", "busy", "that"],
        3,
        "אפשר להשמיט את that: I know you are busy.",
      ),
    ],
  ),
  lesson(
    "As it was late (as במובן כי)",
    "as בתחילת משפט אומר “מכיוון ש…”, כמו because: As it was late, we went home. אחרי החלק עם as באים פסיק והתוצאה. טעות נפוצה של דוברי עברית: להוסיף so, כמו As it was late, so we went home. באנגלית לא שמים גם as וגם so.",
    [
      gap("___ it was raining, we stayed at home.", ["So", "As", "But", "Or"], 1, "as בהתחלה במובן כי: As it was raining, we stayed at home."),
      gap("As it was late, ___ went home.", ["so we", "and we", "we", "but we"], 2, "בלי so אחרי as: As it was late, we went home."),
      pick(
        "“As I was tired, I went to bed early.” What does “as” mean here?",
        "“As I was tired, I went to bed early.” מה המשמעות של as כאן?",
        ["because", "but", "before", "like"],
        0,
        "as כאן אומר because: Because I was tired, I went to bed early.",
      ),
    ],
  ),

  // --- Week 19: Must / mustn't ---------------------------------------------------
  lesson(
    "Must (חובה)",
    "must אומר חובה חזקה, או משהו שהדובר מרגיש שהוא חייב: You must be quiet in the library. אחרי must בא הפועל הבסיסי בלי to, ו-must לא משתנה: She must go. טעויות נפוצות: must to go, she musts.",
    [
      gap("You must ___ quiet in the library.", ["to be", "are", "be", "being"], 2, "אחרי must בא הפועל הבסיסי: You must be quiet in the library."),
      pick("Which sentence is right?", "איזה משפט נכון?", ["She musts go now.", "She must to go now.", "She must goes now.", "She must go now."], 3, "must לא משתנה ואין to: She must go now."),
      gap("I ___ call my grandmother tonight. It's her birthday.", ["must", "musts", "must to", "am must"], 0, "הצורה היא must + פועל: I must call my grandmother tonight."),
    ],
  ),
  lesson(
    "Must not (אסור)",
    "must not, ובקיצור mustn't, אומר “אסור”: You mustn't run here. Kids mustn't swim without a parent. גם כאן אין to אחרי mustn't. טעות נפוצה: You don't must, כי עם must לא משתמשים ב-do.",
    [
      gap("You must ___ touch the animals at the zoo.", ["no", "don't", "not", "doesn't"], 2, "אסור: You must not touch the animals at the zoo."),
      gap("Kids mustn't ___ in the pool without a parent.", ["swim", "to swim", "swims", "swimming"], 0, "אחרי mustn't בא הפועל הבסיסי: Kids mustn't swim in the pool without a parent."),
      pick("Which sentence is right?", "איזה משפט נכון?", ["You mustn't to eat in class.", "You don't must eat in class.", "You mustn't eat in class.", "You mustn't eating in class."], 2, "הצורה הנכונה: You mustn't eat in class."),
    ],
  ),
  lesson(
    "Must or have to? (must או have to)",
    "must ו-have to דומים בהווה, אבל ל-must אין צורת עבר. בעבר אומרים תמיד had to: Last year I had to wear glasses. ועם he/she אומרים has to, אבל must נשאר must.",
    [
      gap("Last year I ___ wear glasses.", ["must", "musted", "had to", "must to"], 2, "ל-must אין עבר, לכן: Last year I had to wear glasses."),
      gap("He ___ to work on Sundays.", ["must", "has", "musts", "does"], 1, "עם he ואחריו to אומרים has: He has to work on Sundays."),
      pick("Which sentence is right?", "איזה משפט נכון?", ["I musted go to the doctor yesterday.", "I must went to the doctor yesterday.", "I must go to the doctor yesterday.", "I had to go to the doctor yesterday."], 3, "בעבר: I had to go to the doctor yesterday."),
    ],
  ),
  lesson(
    "Must not or don't have to? (אסור או לא חייב)",
    "mustn't = אסור: You mustn't use your phone during the exam. don't have to = לא הכרחי, אפשר לבחור: You don't have to bring food, but you can. אל תתבלבלו ביניהם, כי המשמעות שונה לגמרי.",
    [
      gap("You ___ bring food, but you can if you want.", ["don't have to", "mustn't", "must", "has to"], 0, "לא הכרחי להביא, אבל מותר: You don't have to bring food."),
      gap("You ___ use your phone during the exam. It's a rule.", ["don't have to", "has to", "doesn't have to", "mustn't"], 3, "זה כלל, כלומר אסור: You mustn't use your phone during the exam."),
      gap("My mother works in a shop. Today is Saturday and the shop is closed, so she ___ go to work.", ["mustn't", "has to", "doesn't have to", "don't have to"], 2, "היא לא צריכה לעבוד היום: she doesn't have to go to work."),
    ],
  ),
  lesson(
    "Signs and rules (שלטים וחוקים)",
    "את המשמעות של שלטים וחוקים אומרים הרבה עם must ו-mustn't. NO FOOD אומר You mustn't eat here. STOP אומר You must stop here. PLEASE BE QUIET אומר You must be quiet.",
    [
      gap("A sign says: NO FOOD. This means: You ___ eat here.", ["must", "have to", "mustn't", "can"], 2, "השלט אוסר: You mustn't eat here."),
      gap("A sign says: STOP. This means: You ___ stop here.", ["mustn't", "must", "don't have to", "can't"], 1, "השלט מחייב: You must stop here."),
      gap("A sign says: PLEASE BE QUIET. This means: You must ___ quiet.", ["not be", "to be", "are", "be"], 3, "אחרי must בא הפועל הבסיסי: You must be quiet."),
    ],
  ),

  // --- Week 20: Should / shouldn't -----------------------------------------------
  lesson(
    "Should (כדאי)",
    "should נותן עצה, כלומר “כדאי”: You look tired. You should go to bed. אחרי should בא הפועל הבסיסי בלי to, ו-should לא משתנה: He should study more. טעות נפוצה: should to.",
    [
      gap("You look tired. You ___ go to bed.", ["should to", "should", "shoulds", "are should"], 1, "עצה: You should go to bed."),
      gap("You should ___ more water.", ["drinking", "to drink", "drinks", "drink"], 3, "אחרי should בא הפועל הבסיסי: You should drink more water."),
      pick("Which sentence is right?", "איזה משפט נכון?", ["He shoulds study more.", "He should to study more.", "He should study more.", "He should studies more."], 2, "הצורה הנכונה: He should study more."),
    ],
  ),
  lesson(
    "Should not (לא כדאי)",
    "should not, ובקיצור shouldn't, אומר “לא כדאי”: You shouldn't watch TV all day. It's very cold. You shouldn't go out without a coat. not בא אחרי should, ולא משתמשים ב-don't.",
    [
      gap("You should ___ watch TV all day.", ["not", "no", "don't", "doesn't"], 0, "שלילה עם should: You should not watch TV all day."),
      gap("It's very cold. You ___ go out without a coat.", ["should", "not should", "shouldn't", "should to"], 2, "עצה לא לעשות: You shouldn't go out without a coat."),
      pick("Which sentence is right?", "איזה משפט נכון?", ["You don't should eat so late.", "You shouldn't eat so late.", "You not should eat so late.", "You shouldn't to eat so late."], 1, "הצורה הנכונה: You shouldn't eat so late."),
    ],
  ),
  lesson(
    "What should I do? (בקשת עצה)",
    "כשמבקשים עצה, should בא לפני הנושא: Should I take an umbrella? What should I do? עונים בקצרה: Yes, you should. No, you shouldn't. טעות נפוצה: What I should do?",
    [
      gap("I have a headache. What ___ I do?", ["do should", "am", "should", "shoulds"], 2, "בקשת עצה: What should I do?"),
      gap("___ I take an umbrella? — Yes, you should.", ["Do", "Am", "Does", "Should"], 3, "התשובה עם should, לכן: Should I take an umbrella?"),
      pick("Which question is right?", "איזו שאלה נכונה?", ["What I should do now?", "What should I do now?", "What should I to do now?", "What do I should do now?"], 1, "השאלה הנכונה: What should I do now?"),
    ],
  ),
  lesson(
    "Should or must? (עצה או חובה)",
    "should הוא עצה, רעיון טוב: You should try this soup. must הוא חובה או חוק: You must show your passport at the airport. אם זה חוק או כלל, משתמשים ב-must. אם זו רק המלצה, משתמשים ב-should.",
    [
      pick("Which sentence is a suggestion (a good idea)?", "איזה משפט נותן עצה (רעיון טוב)?", ["You must show your passport at the airport.", "You should try this soup. It's delicious.", "You mustn't touch the paintings in the museum.", "Students must be at school at eight."], 1, "עצה היא עם should: You should try this soup."),
      pick("Which sentence is a rule?", "איזה משפט הוא חוק או כלל?", ["You should go to bed early.", "You should read this book.", "I think you should rest.", "Students must wear a uniform at this school."], 3, "כלל הוא עם must: Students must wear a uniform at this school."),
      gap("You ___ try the new cafe. The cakes are really good!", ["must not", "should not", "should", "don't have to"], 2, "עצה טובה: You should try the new cafe."),
    ],
  ),
  lesson(
    "I think you should… (חזרה על שבועות 18–20)",
    "דרך מנומסת לתת עצה: I think you should ask your teacher. כשהעצה היא לא לעשות, אומרים בדרך כלל I don't think you should go. ולסיכום: have to ו-must לחובה, mustn't לאיסור, don't have to כשזה לא הכרחי, ו-should לעצה.",
    [
      gap("I ___ think you should go out now. It's too late.", ["don't", "not", "no", "doesn't"], 0, "עצה לא לעשות: I don't think you should go out now."),
      gap("Your room is already clean, so you ___ clean it today.", ["must", "mustn't", "don't have to", "should"], 2, "לא הכרחי לנקות: you don't have to clean it today."),
      gap("In this hospital, visitors ___ be quiet. It's a rule.", ["don't have to", "shouldn't", "mustn't", "must"], 3, "זה כלל: visitors must be quiet."),
    ],
  ),

  // --- Week 21: Might and may ------------------------------------------------
  lesson(
    "It might rain (אולי יקרה)",
    "might אומר “אולי”: משהו אפשרי, אבל לא בטוח. אחרי might בא פועל בצורה הבסיסית, בלי to ובלי s: It might rain later. She might come to the party. טעות נפוצה: She might comes. הנכון: She might come.",
    [
      gap("Take an umbrella. It ___ rain later.", ["mights", "might to", "might", "is might"], 2, "אחרי might לא מוסיפים s ולא to: It might rain later."),
      gap("I'm not sure, but she might ___ to the party.", ["comes", "come", "to come", "coming"], 1, "אחרי might בא פועל בסיס: She might come to the party."),
      pick(
        "Which sentence is right?",
        "איזה משפט נכון?",
        ["He might is at home.", "He mights be at home.", "He might to be at home.", "He might be at home."],
        3,
        "אחרי might בא be בצורה הבסיסית: He might be at home.",
      ),
    ],
  ),
  lesson(
    "Might not (אולי לא)",
    "כדי לומר “אולי לא” שמים not אחרי might: I might not go to school tomorrow. They might not have time. לא משתמשים ב-don't עם might: I don't might go — לא נכון.",
    [
      gap("I feel sick. I ___ go to school tomorrow.", ["might not", "don't might", "not might", "might don't"], 0, "שלילה: might not + פועל: I might not go to school tomorrow."),
      gap("The shop might not ___ open on Saturday.", ["is", "be", "being", "to be"], 1, "אחרי might not בא be: The shop might not be open on Saturday."),
      pick(
        "Which sentence is right?",
        "איזה משפט נכון?",
        ["We don't might have time.", "We might not to have time.", "We might not have time.", "We not might have time."],
        2,
        "not בא אחרי might: We might not have time.",
      ),
    ],
  ),
  lesson(
    "May for maybe (may: אולי)",
    "גם may אומר “אולי”, כמו might, ולפעמים הוא נשמע קצת יותר רשמי: The train may be late. We may visit my grandmother on Sunday. השלילה היא may not. גם אחרי may בא פועל בסיס, בלי s.",
    [
      gap("The train ___ be late because of the snow.", ["mays", "may to", "may", "is may"], 2, "אחרי the train לא מוסיפים s ל-may: The train may be late."),
      gap("We ___ visit my grandmother on Sunday. We don't know yet.", ["may", "must", "mays", "are may"], 0, "עוד לא יודעים, לכן may: We may visit my grandmother on Sunday."),
      gap("He may not ___ the answer.", ["knows", "to know", "knew", "know"], 3, "אחרי may not בא פועל בסיס: He may not know the answer."),
    ],
  ),
  lesson(
    "Might or will? (בטוח או לא בטוח)",
    "will מתאים כשאנחנו בטוחים או כמעט בטוחים: I will be twelve next week. might מתאים כשאנחנו לא בטוחים: I might go to the beach on Saturday, but I'm not sure. מילים כמו I'm not sure הן רמז ל-might.",
    [
      gap("My birthday is on Monday. I ___ be twelve next week.", ["might", "may", "will", "might not"], 2, "זה בטוח, לכן will: I will be twelve next week."),
      gap("I'm not sure, but I ___ go to the beach on Saturday.", ["will", "might", "won't", "am"], 1, "לא בטוחים, לכן might: I might go to the beach on Saturday."),
      pick(
        "Which sentence shows that we are not sure?",
        "איזה משפט מראה שאנחנו לא בטוחים?",
        ["It will snow tomorrow.", "It snows every winter.", "It snowed yesterday.", "It might snow tomorrow."],
        3,
        "might מראה שזה רק אפשרי: It might snow tomorrow.",
      ),
    ],
  ),
  lesson(
    "Maybe or might? (maybe או might)",
    "maybe ו-might שניהם אומרים “אולי”, אבל הם עובדים אחרת. maybe היא מילה נפרדת, בדרך כלל בתחילת המשפט, ואחריה משפט רגיל: Maybe he is at home. might בא לפני הפועל: He might be at home. טעות נפוצה: He maybe is at home.",
    [
      gap("___ she is in the garden.", ["Might", "Maybe", "May be", "Mights"], 1, "בתחילת משפט רגיל באה maybe: Maybe she is in the garden."),
      gap("She ___ be in the garden.", ["might", "maybe", "mights", "might to"], 0, "לפני הפועל בא might: She might be in the garden."),
      pick(
        "Which sentence is right?",
        "איזה משפט נכון?",
        ["Might we will win the game.", "We maybe will to win the game.", "Maybe we will win the game.", "Maybe we might to win the game."],
        2,
        "maybe בתחילת המשפט ואחריה משפט רגיל: Maybe we will win the game.",
      ),
    ],
  ),

  // --- Week 22: Could and be able to -----------------------------------------
  lesson(
    "Could swim (יכולתי, בעבר)",
    "could הוא העבר של can: יכולת שהייתה פעם. When I was five, I could swim. My grandfather could speak three languages. אחרי could בא פועל בסיס: could swim, ולא could swam.",
    [
      gap("When I was six, I ___ ride a bike.", ["can", "could", "can to", "could to"], 1, "יכולת בעבר: When I was six, I could ride a bike."),
      gap("My grandmother could ___ the piano very well.", ["played", "plays", "play", "to play"], 2, "אחרי could בא פועל בסיס: My grandmother could play the piano."),
      gap("___ you swim when you were five?", ["Could", "Can", "Do", "Are"], 0, "שאלה על יכולת בעבר: Could you swim when you were five?"),
    ],
  ),
  lesson(
    "Could not (לא יכולתי)",
    "השלילה של could היא could not, ובדיבור כמעט תמיד מקצרים ל-couldn't: I couldn't find my keys. We couldn't go out because it was raining. אחרי couldn't בא פועל בסיס, לא בעבר: couldn't find, ולא couldn't found.",
    [
      gap("I looked everywhere, but I ___ find my keys.", ["didn't can", "don't", "couldn't", "wasn't"], 2, "זה קרה בעבר: I couldn't find my keys."),
      gap("It was very noisy, so she couldn't ___ the teacher.", ["hear", "heard", "hears", "to hear"], 0, "אחרי couldn't בא פועל בסיס: She couldn't hear the teacher."),
      gap("We ___ go to the park yesterday because it was raining.", ["can't", "won't", "don't", "couldn't"], 3, "yesterday מראה עבר: We couldn't go to the park yesterday."),
    ],
  ),
  lesson(
    "Could you help me? (בקשה מנומסת)",
    "Could you…? היא דרך מנומסת לבקש משהו, קצת יותר מנומסת מ-Can you…? למשל: Could you open the window, please? Could you help me with my homework? כאן could לא מדבר על עבר, אלא על נימוס. אחרי Could you בא פועל בסיס.",
    [
      gap("___ you open the window, please?", ["Are", "Could", "Must", "Have"], 1, "בקשה מנומסת: Could you open the window, please?"),
      gap("Could you ___ me with my homework?", ["helping", "helped", "to help", "help"], 3, "אחרי Could you בא פועל בסיס: Could you help me with my homework?"),
      pick(
        "Which request is the most polite?",
        "איזו בקשה הכי מנומסת?",
        ["Give me the salt.", "You give me the salt?", "Could you give me the salt, please?", "Give me the salt now."],
        2,
        "הכי מנומס: Could you give me the salt, please?",
      ),
    ],
  ),
  lesson(
    "We could go out (הצעה עם could)",
    "could משמש גם להצעה, כמו “אפשר ל…”: We could go to the beach today. You could ask your teacher. זה רך יותר מ-Let's. גם כאן אחרי could בא פועל בסיס.",
    [
      gap("It's sunny. We ___ go to the beach.", ["could to", "coulds", "could", "are could"], 2, "הצעה: We could go to the beach."),
      gap("I don't understand this word. — You could ___ your teacher.", ["asked", "ask", "asking", "to ask"], 1, "אחרי could בא פועל בסיס: You could ask your teacher."),
      pick(
        "Which sentence is a suggestion?",
        "איזה משפט הוא הצעה?",
        ["We could watch a movie tonight.", "We watched a movie last night.", "We are watching a movie.", "We watch movies every week."],
        0,
        "הצעה עם could: We could watch a movie tonight.",
      ),
    ],
  ),
  lesson(
    "Will be able to (אוכל בעתיד)",
    "ל-can אין צורת עתיד, לכן בעתיד אומרים will be able to: Next year I will be able to swim. After this course you will be able to cook well. טעות נפוצה: I will can — אין צורה כזאת באנגלית.",
    [
      gap("Next year I ___ swim.", ["will can", "can will", "will able", "will be able to"], 3, "יכולת בעתיד: Next year I will be able to swim."),
      gap("After the course, you will be able ___ cook well.", ["to", "for", "can", "of"], 0, "אחרי able בא to: You will be able to cook well."),
      pick(
        "Which sentence is right?",
        "איזה משפט נכון?",
        ["She will can drive next year.", "She will able to drive next year.", "She will be able to drive next year.", "She can will drive next year."],
        2,
        "בעתיד: She will be able to drive next year.",
      ),
    ],
  ),

  // --- Week 23: Verb + -ing --------------------------------------------------
  lesson(
    "I enjoy reading (נהנה לקרוא)",
    "אחרי enjoy, like, love ו-hate אפשר לשים פועל עם הסיומת אינג׳: I enjoy reading. She loves dancing. He hates waiting. אחרי enjoy חובה הסיומת הזאת: I enjoy to read — לא נכון. (אחרי like, love ו-hate אפשר גם to: I like to read.)",
    [
      gap("I enjoy ___ books on the beach.", ["read", "to read", "reading", "reads"], 2, "אחרי enjoy בא -ing: I enjoy reading books on the beach."),
      gap("My brother hates ___ for the bus.", ["wait", "waiting", "waits", "waited"], 1, "אחרי hate אפשר לשים -ing: My brother hates waiting for the bus."),
      pick(
        "Which sentence is right?",
        "איזה משפט נכון?",
        ["We enjoy swimming in the sea.", "We enjoy to swim in the sea.", "We enjoy swim in the sea.", "We enjoys swimming in the sea."],
        0,
        "אחרי enjoy בא -ing: We enjoy swimming in the sea.",
      ),
    ],
  ),
  lesson(
    "Finish doing, stop talking (סיים, הפסיק)",
    "אחרי finish ו-stop בא פועל עם הסיומת אינג׳: I finished doing my homework. The baby stopped crying. Please stop talking. טעות נפוצה: I finished to do my homework.",
    [
      gap("Have you finished ___ your homework?", ["doing", "do", "to do", "did"], 0, "אחרי finish בא -ing: Have you finished doing your homework?"),
      gap("The baby stopped ___ and went to sleep.", ["cry", "cried", "crying", "cries"], 2, "אחרי stopped בא -ing: The baby stopped crying."),
      gap("Please stop ___. I can't hear the teacher.", ["talk", "talks", "talked", "talking"], 3, "אחרי stop בא -ing: Please stop talking."),
    ],
  ),
  lesson(
    "Swimming is fun (פעולה כנושא)",
    "פועל עם הסיומת אינג׳ יכול להיות נושא המשפט, כמו שם עצם: Swimming is fun. Reading helps you learn. בעברית אומרים “לשחות זה כיף”, ובאנגלית הכי טבעי להתחיל בצורה הזאת: Swimming is fun. הפועל אחריו ביחיד: is, helps.",
    [
      gap("___ is good for your health.", ["Swim", "Swims", "Swimming", "Swam"], 2, "נושא המשפט עם סיומת אינג׳: Swimming is good for your health."),
      gap("Cooking ___ fun.", ["are", "is", "be", "am"], 1, "cooking הוא נושא ביחיד: Cooking is fun."),
      gap("___ every day helps you learn new words.", ["Read", "Reads", "Readed", "Reading"], 3, "נושא המשפט עם סיומת אינג׳: Reading every day helps you learn new words."),
    ],
  ),
  lesson(
    "Go shopping (הולכים לקניות)",
    "לפעילויות רבות אומרים go ואחריו פועל עם הסיומת אינג׳: go shopping, go swimming, go fishing, go skiing. We went shopping yesterday. בלי to ובלי the: לא go to shopping.",
    [
      gap("Every Saturday we ___ shopping.", ["go to", "go", "go the", "going to"], 1, "אחרי go בלי to: Every Saturday we go shopping."),
      gap("Last summer my father went ___ in the lake.", ["fish", "fishes", "fishing", "fished"], 2, "אחרי went בא fishing: My father went fishing in the lake."),
      pick(
        "Which sentence is right?",
        "איזה משפט נכון?",
        ["Do you want to go to swimming?", "Do you want go swimming?", "Do you want to go the swimming?", "Do you want to go swimming?"],
        3,
        "אחרי go בלי to ובלי the: Do you want to go swimming?",
      ),
    ],
  ),
  lesson(
    "Writing, running, swimming (כתיב אינג׳)",
    "כללי כתיב כשמוסיפים אינג׳: פועל שנגמר באות שקטה בסוף, כמו write או make, מאבד אותה: write → writing, make → making. פועל קצר עם תנועה אחת ועיצור אחד בסוף מכפיל את העיצור: swim → swimming, run → running, stop → stopping.",
    [
      gap("I am ___ a letter to my aunt.", ["writeing", "writing", "write", "writes"], 1, "האות השקטה בסוף נופלת: I am writing a letter."),
      gap("The kids are ___ in the park.", ["runing", "run", "running", "runs"], 2, "מכפילים את העיצור: The kids are running in the park."),
      gap("Look! My dog is ___ in the lake.", ["swiming", "swim", "swims", "swimming"], 3, "מכפילים את העיצור: My dog is swimming in the lake."),
    ],
  ),

  // --- Week 24: Verb + to ----------------------------------------------------
  lesson(
    "Want to, need to (רוצה ל…, צריך ל…)",
    "אחרי want ו-need בא to + פועל בסיס: I want to learn the piano. You need to sleep more. טעות נפוצה של דוברי עברית: I want learn, בלי to. באנגלית חובה to.",
    [
      gap("I want ___ the piano.", ["learn", "learning", "to learn", "learns"], 2, "אחרי want בא to: I want to learn the piano."),
      gap("You need ___ more.", ["to sleep", "sleep", "sleeping", "sleeps"], 0, "אחרי need בא to: You need to sleep more."),
      pick(
        "Which sentence is right?",
        "איזה משפט נכון?",
        ["She wants buy a new bag.", "She want to buy a new bag.", "She wants buying a new bag.", "She wants to buy a new bag."],
        3,
        "wants עם s ואחריו to: She wants to buy a new bag.",
      ),
    ],
  ),
  lesson(
    "Decide, hope, plan + to (החליט, מקווה, מתכנן)",
    "גם אחרי decide, hope ו-plan בא to + פועל: We decided to stay at home. I hope to see you soon. They plan to travel abroad next summer.",
    [
      gap("It was raining, so we decided ___ at home.", ["stay", "to stay", "staying", "stayed"], 1, "אחרי decided בא to: We decided to stay at home."),
      gap("I hope ___ you soon.", ["see", "seeing", "seen", "to see"], 3, "אחרי hope בא to: I hope to see you soon."),
      gap("They are planning ___ abroad next summer.", ["to travel", "travel", "travels", "traveled"], 0, "אחרי planning בא to: They are planning to travel abroad."),
    ],
  ),
  lesson(
    "Would like to (הייתי רוצה ל…)",
    "would like to היא דרך מנומסת לומר want to: I would like to order a pizza. Would you like to come with us? בדיבור מקצרים: I'd like to. אחרי would like בא to + פועל.",
    [
      gap("I'd like ___ a pizza, please.", ["to order", "order", "ordering", "ordered"], 0, "I'd like הוא I would like, ואחריו to: I'd like to order a pizza."),
      gap("___ you like to come with us?", ["Are", "Would", "Is", "Have"], 1, "שאלה מנומסת: Would you like to come with us?"),
      pick(
        "Which sentence is right?",
        "איזה משפט נכון?",
        ["I would like see the menu, please.", "I would to like see the menu, please.", "I would like to see the menu, please.", "I like to would see the menu, please."],
        2,
        "would like + to + פועל: I would like to see the menu, please.",
      ),
    ],
  ),
  lesson(
    "Enjoy doing or want to do? (אינג׳ או to)",
    "יש פעלים שאחריהם פועל עם הסיומת אינג׳: enjoy, finish, stop. ויש פעלים שאחריהם to: want, need, decide, hope, plan, would like. כדאי ללמוד אותם בזוגות: I enjoy cooking. I want to cook.",
    [
      gap("I enjoy ___ for my family.", ["cook", "to cook", "cooking", "cooks"], 2, "אחרי enjoy בא -ing: I enjoy cooking for my family."),
      gap("I want ___ dinner tonight.", ["cooking", "to cook", "cook", "cooked"], 1, "אחרי want בא to: I want to cook dinner tonight."),
      gap("He finished ___ the letter and went to bed.", ["to write", "write", "writes", "writing"], 3, "אחרי finished בא -ing: He finished writing the letter."),
    ],
  ),
  lesson(
    "Learn to, try to (לומד ל…, מנסה ל…)",
    "אחרי learn בא to + פועל, וגם אחרי try בדרך כלל בא to: I'm learning to drive. She tried to open the door, but it was locked. learn to אומר ללמוד לעשות משהו, ו-try to אומר לנסות לעשות משהו.",
    [
      gap("My sister is learning ___.", ["to drive", "drive", "drives", "drove"], 0, "אחרי learning בא to: My sister is learning to drive."),
      gap("I tried ___ the door, but it was locked.", ["open", "opened", "to open", "opens"], 2, "אחרי tried בא to: I tried to open the door."),
      pick(
        "Which sentence is right?",
        "איזה משפט נכון?",
        ["He is learning play the guitar.", "He learning to play the guitar.", "He is learn to play the guitar.", "He is learning to play the guitar."],
        3,
        "is learning + to + פועל: He is learning to play the guitar.",
      ),
    ],
  ),

  // --- Week 25: Let, make, look ----------------------------------------------
  lesson(
    "Let me help (let: מרשה ל…)",
    "let אומר “מרשה ל…”. אחרי let + אדם בא פועל בסיס בלי to: Let me help. My mom lets me stay up late. טעות נפוצה של דוברי עברית: let me to help. עם he או she אומרים lets, ובשלילה doesn't let.",
    [
      gap("My mom lets me ___ up late on Fridays.", ["to stay", "staying", "stay", "stays"], 2, "אחרי lets me בא פועל בסיס בלי to: My mom lets me stay up late on Fridays."),
      gap("Let me ___ you with your bag.", ["help", "to help", "helping", "helps"], 0, "אחרי let me בא פועל בסיס: Let me help you with your bag."),
      pick(
        "Which sentence is right?",
        "איזה משפט נכון?",
        ["My dad doesn't let me to play outside at night.", "My dad doesn't lets me play outside at night.", "My dad doesn't let me playing outside at night.", "My dad doesn't let me play outside at night."],
        3,
        "doesn't let + אדם + פועל בסיס: My dad doesn't let me play outside at night.",
      ),
    ],
  ),
  lesson(
    "The movie made me cry (make: גורם ל…)",
    "make + אדם + פועל אומר “גורם למישהו לעשות משהו” או “מכריח אותו”: The movie made me cry. She made us wait. גם כאן בא פועל בסיס בלי to. טעות נפוצה: made me to cry או made me crying.",
    [
      gap("The sad movie made me ___.", ["to cry", "cry", "crying", "cried"], 1, "אחרי made me בא פועל בסיס: The sad movie made me cry."),
      gap("That joke always makes my dad ___.", ["laughing", "to laugh", "laughs", "laugh"], 3, "אחרי makes my dad בא פועל בסיס: That joke always makes my dad laugh."),
      pick(
        "Which sentence is right?",
        "איזה משפט נכון?",
        ["She made us waiting for an hour.", "She made us wait for an hour.", "She made us to wait for an hour.", "She make us waited for an hour."],
        1,
        "made + אדם + פועל בסיס: She made us wait for an hour.",
      ),
    ],
  ),
  lesson(
    "You look tired (look, sound, taste + תואר)",
    "אחרי look, feel, seem, sound ו-taste בא שם תואר ולא תואר פועל כמו sadly: You look tired. That sounds great. This soup tastes good. הפעלים האלה מתארים איך משהו נראה, נשמע או טעים, ולא איך עושים פעולה. טעות נפוצה: looks sadly או tastes nicely.",
    [
      gap("This soup tastes ___.", ["slowly", "good", "well", "kindly"], 1, "אחרי tastes בא שם תואר: This soup tastes good."),
      gap("You look ___. Did you sleep badly?", ["tiredly", "to tired", "tired", "is tired"], 2, "אחרי look בא שם תואר: You look tired."),
      gap("A trip to the beach? That sounds ___!", ["great", "greatly", "slowly", "happily"], 0, "אחרי sounds בא שם תואר: That sounds great!"),
    ],
  ),
  lesson(
    "It made her happy (make + תואר)",
    "make + מישהו או משהו + שם תואר אומר “גרם לו להיות…”: The news made her happy. Loud music makes me tired. שם התואר מתאר את המצב החדש. טעות נפוצה: made her happily או made her to be happy.",
    [
      gap("The good news made my grandma very ___.", ["happily", "to happy", "happiness", "happy"], 3, "אחרי made + אדם בא שם תואר: The good news made my grandma very happy."),
      gap("Loud music makes me ___.", ["tired", "tiredly", "to tired", "is tired"], 0, "אחרי makes me בא שם תואר: Loud music makes me tired."),
      pick(
        "Which sentence is right?",
        "איזה משפט נכון?",
        ["The sun made hot the room.", "The sun made the room to hot.", "The sun made the room hot.", "The sun made the room hotly."],
        2,
        "make + דבר + שם תואר: The sun made the room hot.",
      ),
    ],
  ),
  lesson(
    "It's easy to make (It's + תואר + to)",
    "כדי לומר משהו על פעולה אומרים It's + שם תואר + to + פועל: It's easy to make. It's important to sleep well. בעברית אומרים “קל להכין” בלי “זה”, אבל באנגלית חייבים It's בהתחלה. טעות נפוצה: Is easy to make.",
    [
      gap("___ important to sleep well.", ["Is", "It", "It's", "Are"], 2, "צריך It's בהתחלה: It's important to sleep well."),
      gap("This cake is great, and it's easy ___.", ["make", "to make", "made", "makes"], 1, "אחרי it's easy בא to + פועל: It's easy to make."),
      pick(
        "Which sentence is right?",
        "איזה משפט נכון?",
        ["Is dangerous to swim here at night.", "It's dangerous swim here at night.", "It dangerous to swim here at night.", "It's dangerous to swim here at night."],
        3,
        "It's + שם תואר + to + פועל: It's dangerous to swim here at night.",
      ),
    ],
  ),

  // --- Week 26: To + verb for purpose ----------------------------------------
  lesson(
    "To buy milk (בשביל מה?)",
    "כדי לומר למה עשינו משהו, משתמשים ב-to + פועל: I went to the shop to buy milk. She called me to say hello. בעברית אומרים “כדי לקנות”, ובאנגלית מספיק to: לא for buy ולא for to buy.",
    [
      gap("I went to the shop ___ milk.", ["for buy", "to buy", "for to buy", "buy"], 1, "מטרה עם to: I went to the shop to buy milk."),
      gap("She called me ___ hello.", ["for say", "say", "to say", "for to say"], 2, "מטרה עם to: She called me to say hello."),
      gap("We went to the park ___ soccer.", ["for play", "play", "for to play", "to play"], 3, "מטרה עם to: We went to the park to play soccer."),
    ],
  ),
  lesson(
    "For + noun, to + verb (for או to)",
    "for בא לפני שם עצם, ו-to בא לפני פועל: I went to the shop for some bread. I went to the shop to buy some bread. טעות נפוצה: I went out for buy bread.",
    [
      gap("I went to the kitchen ___ a glass of water.", ["to", "to for", "for", "for to"], 2, "לפני שם עצם בא for: I went to the kitchen for a glass of water."),
      gap("He went to the doctor ___ some medicine.", ["to", "for", "for to", "to for"], 1, "לפני שם עצם בא for: He went to the doctor for some medicine."),
      gap("She went to the library ___ borrow a book.", ["for", "to", "for to", "by"], 1, "לפני פועל בא to: She went to the library to borrow a book."),
    ],
  ),
  lesson(
    "Why? To learn (תשובה לשאלה למה)",
    "לשאלה Why? אפשר לענות בקצרה עם to + פועל: Why are you learning languages? To travel abroad. Why did you go out? To buy bread. אפשר לענות גם עם because ומשפט שלם: Because I want to travel.",
    [
      gap("Why did you go to the station? ___ meet my aunt.", ["For", "To", "Because", "For to"], 1, "תשובה קצרה עם to: To meet my aunt."),
      gap("Why are you saving money? ___ buy a new bike.", ["Because", "For", "To", "So"], 2, "תשובה קצרה עם to: To buy a new bike."),
      pick(
        "Why did she go to the pharmacy? Which answer is right?",
        "למה היא הלכה לבית המרקחת? איזו תשובה נכונה?",
        ["For get some medicine.", "Because get some medicine.", "For to get some medicine.", "To get some medicine."],
        3,
        "תשובה קצרה עם to: To get some medicine.",
      ),
    ],
  ),
  lesson(
    "In order to (כדי ל…)",
    "in order to אומר אותו דבר כמו to, רק בצורה קצת יותר רשמית: I got up early in order to catch the bus. אחרי in order to בא פועל בסיס. בדיבור רגיל מספיק to.",
    [
      gap("I got up early in order ___ catch the bus.", ["for", "to", "of", "that"], 1, "in order to + פועל: I got up early in order to catch the bus."),
      gap("She studied hard in order to ___ well on the test.", ["does", "doing", "do", "did"], 2, "אחרי in order to בא פועל בסיס: in order to do well on the test."),
      pick(
        "Which sentence means the same as: I went out to get some fresh air.",
        "איזה משפט אומר אותו דבר כמו: I went out to get some fresh air.",
        ["I went out in order to get some fresh air.", "I went out in order get some fresh air.", "I went out for order to get some fresh air.", "I went out in order for get some fresh air."],
        0,
        "in order to + פועל: I went out in order to get some fresh air.",
      ),
    ],
  ),
  lesson(
    "Purpose review (מטרה: חזרה)",
    "סיכום: כדי לומר מטרה משתמשים ב-to + פועל (to buy), או ב-for + שם עצם (for bread). in order to רשמי יותר. לא אומרים for + פועל: for buy — לא נכון.",
    [
      gap("I'm saving money ___ a new phone.", ["for", "to", "for to", "in order"], 0, "לפני שם עצם בא for: I'm saving money for a new phone."),
      gap("He turned on the light ___ the book.", ["for read", "read", "for to read", "to read"], 3, "לפני פועל בא to: He turned on the light to read the book."),
      pick(
        "Which sentence is right?",
        "איזה משפט נכון?",
        ["We went to the beach for swim.", "We went to the beach to swim.", "We went to the beach for to swim.", "We went to the beach swim."],
        1,
        "מטרה עם to: We went to the beach to swim.",
      ),
    ],
  ),

  // --- Week 27: First conditional --------------------------------------------
  lesson(
    "If it rains, we will stay (תנאי אפשרי)",
    "תנאי ראשון מדבר על משהו שאפשרי בעתיד: If it rains, we will stay at home. בחלק של if משתמשים בהווה פשוט, ובחלק השני ב-will. טעות נפוצה של דוברי עברית: If it will rain. אחרי if לא שמים will.",
    [
      gap("If it ___ tomorrow, we will stay at home.", ["will rain", "rains", "rained", "raining"], 1, "אחרי if בא הווה פשוט: If it rains tomorrow, we will stay at home."),
      gap("If you study hard, you ___ do well on the test.", ["will", "are", "did", "have"], 0, "בחלק השני בא will: You will do well on the test."),
      pick(
        "Which sentence is right?",
        "איזה משפט נכון?",
        ["If she will come, I will be happy.", "If she come, I will be happy.", "If she comes, I will be happy.", "If she comes, I happy will be."],
        2,
        "הווה אחרי if ו-will בחלק השני: If she comes, I will be happy.",
      ),
    ],
  ),
  lesson(
    "If you don't hurry (תנאי עם שלילה)",
    "אפשר לשלול בשני חלקי המשפט. בחלק של if משתמשים ב-don't או doesn't: If you don't hurry, you will miss the bus. בחלק השני משתמשים ב-won't (will not): If it rains tomorrow, we won't go to the beach.",
    [
      gap("If you ___ hurry, you will miss the bus.", ["won't", "don't", "didn't", "aren't"], 1, "שלילה אחרי if: If you don't hurry, you will miss the bus."),
      gap("If it rains tomorrow, we ___ go to the beach.", ["don't", "doesn't", "won't", "aren't"], 2, "שלילה בחלק של will: we won't go to the beach."),
      gap("If he ___ eat breakfast, he will be hungry at school.", ["doesn't", "don't", "won't", "isn't"], 0, "עם he אחרי if: If he doesn't eat breakfast, he will be hungry."),
    ],
  ),
  lesson(
    "I'll call you if… (if באמצע המשפט)",
    "אפשר להתחיל בחלק של will ולשים את if באמצע: I will call you if I have time. כש-if בא ראשון שמים פסיק: If I have time, I will call you. כש-if בא שני בדרך כלל אין פסיק. הזמנים לא משתנים.",
    [
      gap("I will call you if I ___ time.", ["have", "will have", "had", "having"], 0, "אחרי if בא הווה פשוט: I will call you if I have time."),
      gap("Mom ___ be angry if you come home late tonight.", ["is", "does", "did", "will"], 3, "בחלק הראשי בא will: Mom will be angry if you come home late tonight."),
      pick(
        "Which sentence is right?",
        "איזה משפט נכון?",
        ["We go out will if the weather is nice.", "We will go out if the weather will be nice.", "We will go out if the weather is nice.", "We will go out, if the weather nice."],
        2,
        "will בחלק הראשי והווה אחרי if: We will go out if the weather is nice.",
      ),
    ],
  ),
  lesson(
    "What will you do if…? (שאלות בתנאי)",
    "שואלים עם will בחלק הראשי: What will you do if it rains? Will you come if I invite you? בחלק של if נשאר הווה פשוט.",
    [
      gap("What ___ you do if you miss the bus?", ["are", "will", "have", "is"], 1, "שאלה בחלק הראשי עם will: What will you do if you miss the bus?"),
      gap("Will you come to my party if I ___ you?", ["will invite", "invited", "invite", "inviting"], 2, "אחרי if בא הווה פשוט: if I invite you."),
      gap("Where will you sleep if the hotel ___ full?", ["is", "will be", "be", "being"], 0, "אחרי if בא הווה פשוט: if the hotel is full."),
    ],
  ),
  lesson(
    "First conditional review (תנאי ראשון: חזרה)",
    "סיכום: If + הווה פשוט, ובחלק השני will + פועל. If I finish early, I will help you. You will feel better if you rest. זכרו: אחרי if לא שמים will.",
    [
      gap("If I finish early today, I ___ you.", ["helped", "will help", "helping", "am help"], 1, "בחלק השני בא will: If I finish early today, I will help you."),
      gap("You will feel better if you ___.", ["will rest", "rested", "resting", "rest"], 3, "אחרי if בא הווה פשוט: You will feel better if you rest."),
      pick(
        "Which sentence is right?",
        "איזה משפט נכון?",
        ["If he is late, we will wait.", "If he will be late, we will wait.", "If he late, we will wait.", "If he is late, we waited."],
        0,
        "הווה אחרי if ו-will בחלק השני: If he is late, we will wait.",
      ),
    ],
  ),

  // --- Week 28: Zero conditional ---------------------------------------------
  lesson(
    "If you heat ice, it melts (עובדות)",
    "תנאי אפס מדבר על דברים שתמיד נכונים, כמו עובדות במדע: If you heat ice, it melts. If you mix blue and yellow, you get green. בשני החלקים משתמשים בהווה פשוט.",
    [
      gap("If you heat ice, it ___.", ["melted", "will melts", "melts", "melting"], 2, "עובדה: הווה פשוט בשני החלקים: If you heat ice, it melts."),
      gap("If you mix blue and yellow, you ___ green.", ["get", "got", "getting", "gets"], 0, "עם you בהווה: If you mix blue and yellow, you get green."),
      gap("Plants don't grow if you ___ give them water.", ["doesn't", "didn't", "not", "don't"], 3, "עובדה, הווה פשוט עם you: Plants don't grow if you don't give them water."),
    ],
  ),
  lesson(
    "When I'm tired… (when לדברים שקורים תמיד)",
    "בתנאי אפס אפשר להשתמש ב-when במקום if, כי הדבר קורה בכל פעם: When I'm tired, I go to bed early. When it rains, the roads get wet. שני החלקים בהווה פשוט.",
    [
      gap("When I'm tired, I ___ to bed early.", ["went", "go", "going", "goes"], 1, "הרגל: הווה פשוט: When I'm tired, I go to bed early."),
      gap("When it ___, the roads get wet.", ["rain", "rains", "rained", "raining"], 1, "עם it בהווה מוסיפים s: When it rains, the roads get wet."),
      gap("When my brother is hungry, he ___ angry.", ["get", "getting", "gets", "got"], 2, "עם he בהווה: he gets angry."),
    ],
  ),
  lesson(
    "Always or one time? (תנאי אפס או ראשון)",
    "תנאי אפס: משהו שקורה תמיד, הווה + הווה: If you eat too much, you feel sick. תנאי ראשון: מצב אחד בעתיד, הווה + will: If it's sunny tomorrow, we will go to the beach.",
    [
      gap("If you heat water, it ___. This is always true.", ["boils", "will boiling", "boiled", "boil"], 0, "עובדה שתמיד נכונה: If you heat water, it boils."),
      gap("If it's sunny tomorrow, we ___ to the beach.", ["going", "went", "will go", "goes"], 2, "מצב אחד בעתיד: we will go to the beach."),
      pick(
        "Which sentence is a fact that is always true?",
        "איזה משפט הוא עובדה שתמיד נכונה?",
        ["If I see him tomorrow, I will tell him.", "If it rains tonight, we will stay in.", "If you call me later, I will answer.", "If you mix red and white, you get pink."],
        3,
        "עובדה קבועה בתנאי אפס: If you mix red and white, you get pink.",
      ),
    ],
  ),
  lesson(
    "If…, press the button (הוראות)",
    "אפשר לתת הוראות עם if וציווי: If the light is red, press the button. If you feel sick, go home. אחרי if בא הווה פשוט, ובחלק השני פועל בצורה הבסיסית, בלי you ובלי will.",
    [
      gap("If the light is red, ___ the button.", ["pressing", "presses", "press", "pressed"], 2, "הוראה בצורת ציווי: If the light is red, press the button."),
      gap("If you feel sick, ___ home.", ["go", "goes", "went", "going"], 0, "הוראה בצורת ציווי: If you feel sick, go home."),
      gap("If you ___ any questions, ask your teacher.", ["has", "had", "having", "have"], 3, "אחרי if עם you: If you have any questions, ask your teacher."),
    ],
  ),
  lesson(
    "Everyday facts (עובדות יומיומיות)",
    "חזרה: לעובדות ולהרגלים משתמשים ב-if או when + הווה, ובחלק השני הווה: If I drink coffee at night, I can't sleep. When the sun goes down, it gets dark. למצב אחד בעתיד משתמשים ב-will.",
    [
      gap("When the sun goes down, it ___ dark.", ["get", "gets", "got", "getting"], 1, "עובדה עם it: When the sun goes down, it gets dark."),
      gap("If I drink coffee at night, I ___ sleep.", ["could not", "didn't", "can't", "won't can"], 2, "הרגל בהווה: If I drink coffee at night, I can't sleep."),
      pick(
        "Which sentence is right?",
        "איזה משפט נכון?",
        ["If you press this button, the door opens.", "If you will press this button, the door opens.", "If you pressed this button, the door opens.", "If you press this button, the door opened."],
        0,
        "הווה בשני החלקים: If you press this button, the door opens.",
      ),
    ],
  ),

  // --- Week 29: Time clauses -------------------------------------------------
  lesson(
    "When I get home (when בעתיד)",
    "כשמדברים על העתיד, אחרי when משתמשים בהווה פשוט ולא ב-will: When I get home, I will call you. When she arrives, we will eat. בעברית אומרים “כשאגיע”, אבל באנגלית: when I arrive, ולא when I will arrive.",
    [
      gap("When I ___ home, I will call you.", ["will get", "get", "got", "getting"], 1, "אחרי when בא הווה פשוט: When I get home, I will call you."),
      gap("When she arrives tonight, we ___ dinner.", ["ate", "eating", "are eat", "will eat"], 3, "בחלק הראשי בא will: When she arrives tonight, we will eat dinner."),
      pick(
        "Which sentence is right?",
        "איזה משפט נכון?",
        ["When I see her, I will tell her.", "When I will see her, I will tell her.", "When I see her, I tell her will.", "When I saw her, I will tell her."],
        0,
        "הווה אחרי when ו-will בחלק השני: When I see her, I will tell her.",
      ),
    ],
  ),
  lesson(
    "Before I eat, after we finish (לפני ש…, אחרי ש…)",
    "גם אחרי before ו-after, כשמדברים על העתיד, בא הווה פשוט: I will wash my hands before I eat. After we finish the test, we will go out. המשפט כולו מדבר על עתיד, אבל הפועל אחרי before ו-after בהווה.",
    [
      gap("I will wash my hands before I ___.", ["will eat", "ate", "eat", "eating"], 2, "אחרי before בא הווה פשוט: before I eat."),
      gap("After we ___ the test, we will go out.", ["finish", "will finish", "finished", "finishing"], 0, "אחרי after בא הווה פשוט: After we finish the test, we will go out."),
      gap("She will put on her coat ___ she goes out.", ["after", "before", "since", "ago"], 1, "קודם לובשים מעיל ואז יוצאים: She will put on her coat before she goes out."),
    ],
  ),
  lesson(
    "Until (עד ש…)",
    "until אומר “עד” או “עד ש…”: Wait here until I come back. I will stay at school until four o'clock. גם אחרי until, כשמדברים על העתיד, בא הווה פשוט: until I come back, ולא until I will come back.",
    [
      gap("Wait here ___ I come back.", ["after", "until", "since", "for"], 1, "עד שאחזור: Wait here until I come back."),
      gap("We will stay at the beach until the sun ___ down.", ["will go", "went", "going", "goes"], 3, "אחרי until בא הווה פשוט: until the sun goes down."),
      gap("I'll wait ___ you're ready.", ["until", "for", "during", "by"], 0, "עד שתהיה מוכן: I'll wait until you're ready."),
    ],
  ),
  lesson(
    "As soon as (ברגע ש…)",
    "as soon as אומר “ברגע ש…”, כלומר מיד: I will call you as soon as I arrive. As soon as the movie ends, we will go home. גם כאן אחרי as soon as בא הווה פשוט.",
    [
      gap("I will call you as soon as I ___.", ["will arrive", "arrived", "arrive", "arriving"], 2, "אחרי as soon as בא הווה פשוט: as soon as I arrive."),
      gap("___ the movie ends, we will go home.", ["As soon as", "As soon", "Soon as", "As soon that"], 0, "הצירוף המלא: As soon as the movie ends, we will go home."),
      pick(
        "Which sentence is right?",
        "איזה משפט נכון?",
        ["As soon as I will get the money, I will pay you.", "As soon as I get the money, I will pay you.", "As soon I get the money, I will pay you.", "As soon as I get the money, I pay you will."],
        1,
        "הווה אחרי as soon as: As soon as I get the money, I will pay you.",
      ),
    ],
  ),
  lesson(
    "Before eating, after finishing (לפני האוכל, אחרי הסיום)",
    "אחרי before ו-after אפשר לשים פועל עם הסיומת אינג׳, בלי נושא: Wash your hands before eating. After finishing my homework, I watched TV. טעות נפוצה: before eat או after to finish.",
    [
      gap("Wash your hands before ___.", ["eat", "eating", "to eat", "ate"], 1, "אחרי before בא -ing: Wash your hands before eating."),
      gap("After ___ my homework, I watched TV.", ["finish", "to finish", "finishing", "finished"], 2, "אחרי after בא -ing: After finishing my homework, I watched TV."),
      pick(
        "Which sentence is right?",
        "איזה משפט נכון?",
        ["Before go to bed, I read a book.", "Before to go to bed, I read a book.", "Before went to bed, I read a book.", "Before going to bed, I read a book."],
        3,
        "אחרי before בא -ing: Before going to bed, I read a book.",
      ),
    ],
  ),

  // --- Week 30: Relative clauses ---------------------------------------------
  lesson(
    "The man who lives here (who לאנשים)",
    "who מחבר בין אדם למידע עליו, כמו “ש…” בעברית: The man who lives next door is a doctor. I have a friend who speaks three languages. משתמשים ב-who לאנשים.",
    [
      gap("The man ___ lives next door is a doctor.", ["which", "who", "where", "what"], 1, "לאדם משתמשים ב-who: The man who lives next door is a doctor."),
      gap("I have a friend who ___ three languages.", ["speaks", "speak", "speaking", "is speak"], 0, "a friend הוא יחיד, לכן speaks: a friend who speaks three languages."),
      gap("A teacher is a person ___ helps students learn.", ["where", "which", "what", "who"], 3, "לאדם משתמשים ב-who: a person who helps students learn."),
    ],
  ),
  lesson(
    "The bag which I bought (which לדברים)",
    "which מחבר בין דבר או חיה למידע עליו: This is the bag which I bought yesterday. I like movies which are funny. לא משתמשים ב-who לדברים: the bag who — לא נכון.",
    [
      gap("This is the bag ___ I bought yesterday.", ["who", "where", "which", "what"], 2, "לדבר משתמשים ב-which: the bag which I bought yesterday."),
      gap("I like movies ___ are funny.", ["which", "who", "where", "what"], 0, "לדברים משתמשים ב-which: movies which are funny."),
      pick(
        "Which sentence is right?",
        "איזה משפט נכון?",
        ["The cake who you made was delicious.", "The cake which you made was delicious.", "The cake where you made was delicious.", "The cake what you made was delicious."],
        1,
        "לדבר משתמשים ב-which: The cake which you made was delicious.",
      ),
    ],
  ),
  lesson(
    "That for people and things (that לשניהם)",
    "that יכול להחליף גם את who וגם את which, והוא נפוץ מאוד בדיבור: The girl that sits next to me is my cousin. The phone that I bought is very good. לא שמים שתי מילים יחד: the phone that which — לא נכון.",
    [
      gap("The phone ___ I bought last week is very good.", ["that", "who", "where", "what"], 0, "לדבר אפשר that: The phone that I bought last week is very good."),
      gap("The girl ___ sits next to me is my cousin.", ["what", "where", "that", "which"], 2, "לאדם אפשר that: The girl that sits next to me is my cousin."),
      pick(
        "Which word can go in both sentences? The boy ___ called you is here. / The bus ___ goes to the city is late.",
        "איזו מילה מתאימה לשני המשפטים? The boy ___ called you is here. / The bus ___ goes to the city is late.",
        ["who", "which", "where", "that"],
        3,
        "that מתאים לאדם ולדבר: The boy that called you, the bus that goes to the city.",
      ),
    ],
  ),
  lesson(
    "The town where I live (where למקומות)",
    "where מחבר בין מקום למה שקורה בו: This is the town where my grandparents live. I know a restaurant where the cakes are delicious. טעות נפוצה: the town which my grandparents live — כשמדברים על מה שקורה במקום, משתמשים ב-where.",
    [
      gap("This is the town ___ my grandparents live.", ["which", "who", "where", "what"], 2, "למקום משתמשים ב-where: the town where my grandparents live."),
      gap("I know a restaurant ___ the cakes are delicious.", ["where", "who", "which", "what"], 0, "למקום משתמשים ב-where: a restaurant where the cakes are delicious."),
      gap("That's the park ___ we play soccer.", ["who", "which", "what", "where"], 3, "למקום משתמשים ב-where: the park where we play soccer."),
    ],
  ),
  lesson(
    "Joining two sentences (חיבור שני משפטים)",
    "אפשר לחבר שני משפטים קצרים למשפט אחד: I have a cousin. She lives abroad → I have a cousin who lives abroad. לא חוזרים על she או it אחרי who או which: לא I have a cousin who she lives abroad.",
    [
      pick(
        "Join: I have a cousin. She lives abroad.",
        "חברו: I have a cousin. She lives abroad.",
        ["I have a cousin who lives abroad.", "I have a cousin who she lives abroad.", "I have a cousin which lives abroad.", "I have a cousin where lives abroad."],
        0,
        "לאדם who, בלי she: I have a cousin who lives abroad.",
      ),
      pick(
        "Join: This is the bike. I bought it yesterday.",
        "חברו: This is the bike. I bought it yesterday.",
        ["This is the bike who I bought yesterday.", "This is the bike which I bought it yesterday.", "This is the bike which I bought yesterday.", "This is the bike where I bought yesterday."],
        2,
        "לדבר which, בלי it: This is the bike which I bought yesterday.",
      ),
      pick(
        "Join: That is the hotel. We stayed there last summer.",
        "חברו: That is the hotel. We stayed there last summer.",
        ["That is the hotel who we stayed last summer.", "That is the hotel which we stayed there last summer.", "That is the hotel what we stayed last summer.", "That is the hotel where we stayed last summer."],
        3,
        "למקום where, בלי there: That is the hotel where we stayed last summer.",
      ),
    ],
  ),

  // --- Week 31: Pronouns: mine, whose, myself --------------------------------
  lesson(
    "Mine and yours (שלי, שלך)",
    "mine (שלי) ו-yours (שלך) באים במקום שם העצם, ואין אחריהם שם עצם: This bag is mine. Is this pen yours? לא אומרים This is mine bag. כשיש שם עצם אומרים my bag.",
    [
      gap("This bag is ___.", ["my", "mine", "me", "I"], 1, "בלי שם עצם אחרי: This bag is mine."),
      gap("Is this pen ___?", ["your", "you", "yours", "you're"], 2, "בלי שם עצם אחרי: Is this pen yours?"),
      pick(
        "Which sentence is right?",
        "איזה משפט נכון?",
        ["This is my book.", "This is mine book.", "This is me book.", "This is book mine."],
        0,
        "לפני שם עצם בא my: This is my book.",
      ),
    ],
  ),
  lesson(
    "His, hers, ours, theirs (שלו, שלה, שלנו, שלהם)",
    "כך זה בכל הגופים: my → mine, your → yours, his → his, her → hers, our → ours, their → theirs. The red car is ours. That house is theirs. אין גרש במילים האלה: hers, ולא her's.",
    [
      gap("That's not my sister's coat. ___ is blue.", ["Her", "Hers", "She", "Her's"], 1, "בלי שם עצם אחרי: Hers is blue."),
      gap("The red car is ___. We bought it last year.", ["our", "us", "we", "ours"], 3, "בלי שם עצם אחרי: The red car is ours."),
      gap("Those bikes are not ours. They are ___.", ["theirs", "their", "them", "they"], 0, "בלי שם עצם אחרי: They are theirs."),
    ],
  ),
  lesson(
    "Whose bag is this? (של מי?)",
    "שואלים “של מי?” עם whose: Whose bag is this? It's mine. Whose shoes are these? They're my brother's. לא להתבלבל עם who's, שזה who is ונשמע אותו דבר.",
    [
      gap("___ bag is this? — It's mine.", ["Who", "Who's", "Whose", "Whom"], 2, "שואלים של מי עם whose: Whose bag is this?"),
      gap("___ shoes are these? — They're my brother's.", ["Whose", "Who", "Who's", "Who are"], 0, "שואלים של מי עם whose: Whose shoes are these?"),
      gap("Whose phone is this? — It's ___.", ["her", "hers", "she", "she's"], 1, "בלי שם עצם אחרי: It's hers."),
    ],
  ),
  lesson(
    "Myself, yourself (בעצמי)",
    "myself, yourself, himself, herself, itself, ourselves, themselves מראים שהפעולה חוזרת לאותו אדם: I cut myself. She taught herself to play the guitar. הם אומרים גם “בעצמי, בלי עזרה”: We made this cake ourselves.",
    [
      gap("I cut ___ with the knife.", ["me", "myself", "mine", "my"], 1, "הפעולה חוזרת אליי: I cut myself with the knife."),
      gap("She taught ___ to play the guitar.", ["her", "hers", "herself", "himself"], 2, "עם she: She taught herself to play the guitar."),
      gap("We made this cake ___.", ["us", "ours", "themselves", "ourselves"], 3, "עם we, בלי עזרה: We made this cake ourselves."),
    ],
  ),
  lesson(
    "Each other (זה את זה)",
    "each other אומר “זה את זה”: שני אנשים שכל אחד עושה פעולה לשני: My sister and I help each other. שימו לב להבדל: They looked at themselves in the mirror — כל אחד הסתכל על עצמו. They looked at each other — הם הסתכלו זה על זה.",
    [
      gap("My sister and I always help ___.", ["each other", "us", "ours", "we"], 0, "כל אחת עוזרת לשנייה: My sister and I always help each other."),
      gap("Those two friends call ___ every day.", ["themselves", "each other", "theirs", "they"], 1, "כל אחד מתקשר לשני: Those two friends call each other every day."),
      pick(
        "I write to my cousin, and my cousin writes to me. Which sentence says this?",
        "אני כותב לבן הדוד שלי, והוא כותב לי. איזה משפט אומר את זה?",
        ["We write to ourselves.", "We write to us.", "We write each other to.", "We write to each other."],
        3,
        "כל אחד כותב לשני: We write to each other.",
      ),
    ],
  ),

  // --- Week 32: Prepositions of movement -------------------------------------
  lesson(
    "Into / out of (לתוך, מתוך)",
    "into מראה תנועה אל תוך מקום: She walked into the room. out of מראה תנועה החוצה: He came out of the house. טעות נפוצה היא לשכוח את of: אומרים He got out of the car ולא He got out the car.",
    [
      gap("The cat jumped ___ the box and slept inside it.", ["out", "at", "into", "by"], 2, "הוא נכנס פנימה, לכן: The cat jumped into the box."),
      gap("The cake was ready, so he took it ___ the oven.", ["out of", "into", "in", "at"], 0, "מוציאים החוצה: he took it out of the oven."),
      pick(
        "Which sentence is correct?",
        "איזה משפט נכון?",
        ["She got out the car.", "She got out of the car.", "She got of the car.", "She got out from of the car."],
        1,
        "צריך גם out וגם of: She got out of the car.",
      ),
    ],
  ),
  lesson(
    "Up / down (למעלה, למטה)",
    "up היא תנועה למעלה: We walked up the hill. down היא תנועה למטה: The ball fell down the stairs. הן באות גם עם פעלים רבים: stand up, sit down, climb up.",
    [
      gap("We walked ___ the hill to see the city from the top.", ["down", "up", "into", "under"], 1, "הולכים למעלה אל הפסגה: We walked up the hill."),
      gap("The ball fell ___ the stairs to the floor.", ["up", "into", "down", "out"], 2, "נופלים למטה: The ball fell down the stairs."),
      gap("We live on the top floor, so we go ___ the stairs from the street to get home.", ["into", "out", "down", "up"], 3, "מהרחוב לקומה העליונה עולים: we go up the stairs."),
    ],
  ),
  lesson(
    "Across / along / through (לרוחב, לאורך, דרך)",
    "across היא מצד אחד לצד השני: walk across the road. along היא לאורך משהו ארוך: walk along the beach. through היא דרך משהו, מצד אחד שלו אל הצד השני מבפנים: The sun came through the window.",
    [
      gap("Look left and right before you walk ___ the road to the other side.", ["across", "along", "through", "into"], 0, "חוצים מצד לצד: walk across the road."),
      gap("We walked ___ the beach for an hour, next to the sea.", ["across", "through", "along", "into"], 2, "הולכים לאורך החוף: We walked along the beach."),
      gap("The sun came ___ the window into the room.", ["along", "across", "up", "through"], 3, "האור עובר דרך החלון: The sun came through the window."),
    ],
  ),
  lesson(
    "To / towards / past (אל, לכיוון, על פני)",
    "to היא אל המקום, ומגיעים אליו: I got to the station. towards היא לכיוון, אבל לא בטוח שמגיעים: The dog ran towards me. past היא לעבור ליד משהו ולהמשיך בלי לעצור: The bus went past my house.",
    [
      gap("I got ___ the station at eight o'clock and took the train.", ["to", "towards", "past", "along"], 0, "הגעתי אל התחנה: I got to the station."),
      gap("The dog saw me and ran ___ me, but it stopped before it got to me.", ["past", "towards", "into", "to"], 1, "רץ לכיווני ולא הגיע: The dog ran towards me."),
      gap("The bus went ___ my house, but it didn't stop there.", ["into", "out of", "to", "past"], 3, "עבר ליד ולא עצר: The bus went past my house."),
    ],
  ),
  lesson(
    "Around / over / under (מסביב, מעל, מתחת)",
    "around היא מסביב למשהו: The kids ran around the tree. over היא מעל או מעבר למשהו: The horse jumped over the wall. under היא מתחת: The ball went under the bed.",
    [
      gap("The horse jumped ___ the wall.", ["under", "over", "through", "around"], 1, "קופצים מעל הקיר: The horse jumped over the wall."),
      gap("The kids ran ___ the tree in a circle.", ["around", "over", "under", "across"], 0, "במעגל זה מסביב: The kids ran around the tree."),
      gap("The ball went ___ the bed, and now it's on the floor in the dark below it.", ["over", "across", "under", "up"], 2, "הכדור נמצא מתחת למיטה: The ball went under the bed."),
    ],
  ),

  // --- Week 33: Phrasal verbs ------------------------------------------------
  lesson(
    "Wake up / get up (להתעורר, לקום)",
    "יש פעלים שבאים עם מילה קטנה כמו up או off, והמילה הזאת משנה את המשמעות. wake up היא להתעורר ולפקוח עיניים, get up היא לקום מהמיטה: I wake up at seven, but I get up at a quarter past seven. בעבר: woke up, got up.",
    [
      gap("I ___ up at seven, but I stay in bed for ten more minutes.", ["wake", "get", "stand", "go"], 0, "מתעוררים ונשארים במיטה: I wake up at seven."),
      gap("I'm awake, but I stay in bed for ten minutes. Then I ___ up and go to the bathroom.", ["wake", "get", "look", "put"], 1, "קמים מהמיטה: I get up and go to the bathroom."),
      gap("Yesterday she ___ up very late, at eleven o'clock.", ["woke", "waked", "wake", "waking"], 0, "העבר של wake הוא woke: she woke up very late."),
    ],
  ),
  lesson(
    "Put on / take off (ללבוש, להוריד)",
    "put on היא ללבוש או לשים על הגוף: Put on your coat. take off היא להוריד: Take off your shoes. אפשר גם Put your coat on. המילים it ו-them חייבות לבוא באמצע, לפני on או off: Take it off, ולא Take off it.",
    [
      gap("It's cold outside. ___ on your coat.", ["Put", "Take", "Turn", "Get"], 0, "לובשים מעיל: Put on your coat."),
      gap("Please take ___ your shoes before you come in.", ["on", "up", "off", "out"], 2, "מורידים נעליים: take off your shoes."),
      pick(
        "Which sentence is correct?",
        "איזה משפט נכון?",
        ["Take off it.", "Take it off.", "Take it of.", "Off take it."],
        1,
        "עם it המילה off באה אחריו: Take it off.",
      ),
    ],
  ),
  lesson(
    "Turn on / turn off (להדליק, לכבות)",
    "turn on היא להדליק אור, מחשב או טלוויזיה: Turn on the light. turn off היא לכבות: Turn off the TV. גם כאן עם it או them: Turn it on, Turn them off.",
    [
      gap("It's dark in here. Can you turn ___ the light?", ["off", "on", "up", "out"], 1, "בחושך מדליקים: turn on the light."),
      gap("Please turn ___ your phone in class.", ["on", "in", "over", "off"], 3, "בשיעור מכבים את הטלפון: turn off your phone."),
      gap("I'm not watching TV. Please turn it ___.", ["off", "on", "in", "up"], 0, "לא צופים, אז מכבים: Please turn it off."),
    ],
  ),
  lesson(
    "Look for / look after (לחפש, לשמור על)",
    "look for היא לחפש: I'm looking for my keys. look after היא לשמור על מישהו ולטפל בו: She looks after her little brother. look at היא להסתכל על. טעות נפוצה של דוברי עברית: search my keys, אבל אומרים look for my keys.",
    [
      gap("I can't find my keys. I'm looking ___ them.", ["after", "at", "for", "up"], 2, "מחפשים: I'm looking for them."),
      gap("My grandmother ___ after the baby when my parents are at work.", ["looks", "sees", "watches", "finds"], 0, "שומרים על התינוק: My grandmother looks after the baby."),
      gap("Can you look ___ my dog and give it food while I'm away?", ["for", "after", "at", "into"], 1, "לטפל בכלב: look after my dog."),
    ],
  ),
  lesson(
    "Give back / pick up (להחזיר, להרים)",
    "give back היא להחזיר: Please give back my pen, או Give my pen back. pick up היא להרים משהו מהרצפה: Pick up the paper. היא גם לאסוף מישהו ברכב: I'll pick you up at five.",
    [
      gap("You took my book. Please give it ___ tomorrow.", ["up", "on", "back", "off"], 2, "מחזירים: Please give it back."),
      gap("There is paper on the floor. Can you pick it ___?", ["up", "back", "on", "off"], 0, "מרימים מהרצפה: Can you pick it up?"),
      gap("My dad will pick me ___ from school at four.", ["back", "on", "off", "up"], 3, "אוספים מבית הספר: My dad will pick me up."),
    ],
  ),

  // --- Week 34: Passive: present simple --------------------------------------
  lesson(
    "Is made / are made (סביל בהווה)",
    "בסביל חשוב מה קורה לדבר, ולא מי עשה. בונים אותו כך: is או are + צורה שלישית של הפועל: Cheese is made from milk. These cars are made in big factories. is ליחיד ו-are לרבים.",
    [
      gap("Cheese ___ made from milk.", ["is", "are", "be", "does"], 0, "cheese ביחיד: Cheese is made from milk."),
      gap("These shoes ___ made of leather.", ["is", "are", "am", "does"], 1, "shoes ברבים: These shoes are made of leather."),
      gap("Soccer is ___ in many countries.", ["play", "plays", "played", "playing"], 2, "אחרי is בסביל באה הצורה השלישית: Soccer is played in many countries."),
    ],
  ),
  lesson(
    "Made in / made of / grown in (מקום וחומר)",
    "made in + מקום מראה איפה הדבר נעשה: This phone is made in my country. made of + חומר מראה ממה הוא עשוי: This table is made of wood. grown in מראה איפה משהו גדל: Oranges are grown in hot countries.",
    [
      gap("These toys are made ___ my country.", ["in", "from", "by", "at"], 0, "לפני ארץ: made in my country."),
      gap("This table is made ___ wood.", ["in", "of", "at", "to"], 1, "לפני חומר: made of wood."),
      gap("Bananas are ___ in hot countries.", ["grow", "grew", "grown", "grows"], 2, "סביל עם הצורה השלישית: Bananas are grown in hot countries."),
    ],
  ),
  lesson(
    "By + who did it (על ידי)",
    "כשרוצים לומר מי עשה את הפעולה בסביל, מוסיפים by, כמו ״על ידי״ בעברית: This game is played by many people. The food is cooked by my father every Friday. אם לא חשוב מי עשה, משמיטים את by.",
    [
      gap("The food is cooked ___ my father every Friday.", ["from", "of", "by", "at"], 2, "מי שעושה בא אחרי by: cooked by my father."),
      gap("This game is played ___ many people.", ["by", "from", "of", "at"], 0, "על ידי אנשים רבים: played by many people."),
      gap("The emails ___ answered by the teacher every day.", ["is", "be", "are", "was"], 2, "emails ברבים ובהווה: The emails are answered by the teacher."),
    ],
  ),
  lesson(
    "Is it made…? Isn't made (שאלה ושלילה בסביל)",
    "בשאלה is או are עוברים לפני הנושא: Is this bag made of paper? Where are these phones made? בשלילה מוסיפים not: Bananas aren't grown here. לא משתמשים כאן ב-do או does.",
    [
      gap("___ this bag made of paper?", ["Does", "Is", "Are", "Do"], 1, "bag ביחיד: Is this bag made of paper?"),
      gap("Where ___ these shoes made?", ["is", "do", "are", "does"], 2, "shoes ברבים: Where are these shoes made?"),
      gap("Rice ___ grown in very cold countries.", ["isn't", "aren't", "doesn't", "don't"], 0, "rice ביחיד ובסביל: Rice isn't grown in very cold countries."),
    ],
  ),
  lesson(
    "Active or passive? (פעיל או סביל)",
    "בפעיל הנושא עושה את הפעולה: Many people know this song. בסביל הנושא מקבל את הפעולה: This song is known by many people. טעות נפוצה היא לשכוח את is: אומרים The room is cleaned every day, ולא The room cleaned every day.",
    [
      gap("Many people ___ this song.", ["know", "are known", "is known", "knows"], 0, "people עושים את הפעולה, לכן פעיל: Many people know this song."),
      gap("This song ___ by many people.", ["knows", "know", "is known", "is knowing"], 2, "השיר מקבל את הפעולה, לכן סביל: This song is known by many people."),
      pick(
        "Which sentence is correct?",
        "איזה משפט נכון?",
        ["The room cleaned every day.", "The room is cleaning every day.", "The room cleans every day.", "The room is cleaned every day."],
        3,
        "החדר לא מנקה, מנקים אותו: The room is cleaned every day.",
      ),
    ],
  ),

  // --- Week 35: Passive: past simple -----------------------------------------
  lesson(
    "Was / were + past participle (סביל בעבר)",
    "סביל בעבר בונים עם was ליחיד או were לרבים + צורה שלישית: The window was broken yesterday. The cakes were eaten. בדיוק כמו בהווה, רק is ו-are הופכים ל-was ו-were.",
    [
      gap("The window ___ broken yesterday.", ["is", "were", "was", "be"], 2, "יחיד ובעבר: The window was broken yesterday."),
      gap("All the cakes ___ eaten at the party last night.", ["was", "were", "is", "are"], 1, "רבים ובעבר: All the cakes were eaten."),
      gap("My bike was ___ last week, so now it works again.", ["fix", "fixed", "fixing", "fixes"], 1, "אחרי was בסביל: My bike was fixed last week."),
    ],
  ),
  lesson(
    "Was built / was written (סביל עם פעלים חריגים)",
    "לפעלים רבים יש צורה שלישית חריגה שצריך לזכור: build → built, write → written, take → taken, make → made, sell → sold. This house was built in 1990. The book was written by a teacher.",
    [
      gap("This bridge was ___ a hundred years ago.", ["build", "built", "builded", "building"], 1, "הצורה השלישית של build היא built: This bridge was built."),
      gap("The letter was ___ with a black pen.", ["write", "wrote", "written", "writing"], 2, "הצורה השלישית של write היא written: The letter was written with a black pen."),
      gap("These photos were ___ on our trip.", ["taken", "took", "take", "taking"], 0, "הצורה השלישית של take היא taken: These photos were taken."),
    ],
  ),
  lesson(
    "Was made by (על ידי בעבר)",
    "גם בעבר אומרים מי עשה עם by: This picture was painted by my grandfather. שימו לב שהפועל was או were הולך לפי הנושא של המשפט, ולא לפי מה שבא אחרי by: The cake was made by my sister and me.",
    [
      gap("This song was written ___ my uncle.", ["by", "from", "of", "at"], 0, "מי שכתב בא אחרי by: written by my uncle."),
      gap("Yesterday the cake ___ made by my sister and me.", ["were", "is", "was", "are"], 2, "הנושא הוא the cake ביחיד: The cake was made by my sister and me."),
      pick(
        "Which sentence is correct?",
        "איזה משפט נכון?",
        ["The window was broke by the ball.", "The window broken by the ball.", "The window was breaking by the ball.", "The window was broken by the ball."],
        3,
        "was ואחריו הצורה השלישית broken: The window was broken by the ball.",
      ),
    ],
  ),
  lesson(
    "Wasn't made / Were they…? (שלילה ושאלה בעבר)",
    "בשלילה: wasn't או weren't + צורה שלישית: The door wasn't locked. The emails weren't sent. בשאלה was או were באים לפני הנושא: Were you invited to the party? לא משתמשים כאן ב-didn't.",
    [
      gap("The door ___ locked, so we went in.", ["wasn't", "weren't", "didn't", "isn't"], 0, "door ביחיד ובעבר: The door wasn't locked."),
      gap("The emails ___ sent, because the internet didn't work.", ["wasn't", "didn't", "weren't", "don't"], 2, "emails ברבים: The emails weren't sent."),
      gap("___ you invited to the party?", ["Was", "Were", "Did", "Do"], 1, "עם you בעבר: Were you invited to the party?"),
    ],
  ),
  lesson(
    "Is made or was made? (סביל: הווה או עבר)",
    "בוחרים לפי מילת הזמן. דבר שקורה תמיד או עכשיו (every day, these days): is או are. דבר שקרה בעבר (yesterday, last year, ago): was או were. Coffee is grown in hot countries. This school was built fifty years ago.",
    [
      gap("These days, most phones ___ made in big factories.", ["was", "were", "are", "be"], 2, "these days היא הווה, ורבים: most phones are made."),
      gap("This school ___ built fifty years ago.", ["is", "are", "was", "were"], 2, "ago הוא עבר, ויחיד: This school was built."),
      gap("The rooms ___ cleaned yesterday.", ["was", "were", "are", "is"], 1, "yesterday הוא עבר, ורבים: The rooms were cleaned yesterday."),
    ],
  ),

  // --- Week 36: Subject and indirect questions -------------------------------
  lesson(
    "Who called? (שאלה על הנושא)",
    "כשמילת השאלה היא הנושא, כלומר שואלים מי עשה, לא משתמשים ב-do או did. הפועל בא כמו במשפט רגיל: Who called you? Who ate my cake? טעות נפוצה: Who did ate my cake?",
    [
      gap("Who ___ the window?", ["breaked", "broke", "did broke", "does broke"], 1, "שואלים מי עשה, בלי did: Who broke the window?"),
      gap("Who ___ my cake? It's not here!", ["eated", "did ate", "ate", "eating"], 2, "שאלה על הנושא בעבר: Who ate my cake?"),
      gap("Who ___ you this nice gift?", ["gave", "gived", "did gave", "was give"], 0, "שאלה על הנושא: Who gave you this nice gift?"),
    ],
  ),
  lesson(
    "Who did you call? (שאלה על המושא)",
    "כששואלים את מי או מה, מילת השאלה היא המושא, ולכן צריך did או do ופועל בצורה הבסיסית: Who did you call? What did she buy? השוו: Who called you? (מי התקשר אליך) ו-Who did you call? (למי אתה התקשרת).",
    [
      gap("Who ___ you meet at the park yesterday?", ["did", "does", "was", "were"], 0, "שאלה על המושא בעבר: Who did you meet?"),
      gap("What did she ___ at the shop?", ["bought", "buy", "buys", "buying"], 1, "אחרי did הפועל בצורה הבסיסית: What did she buy?"),
      pick(
        "The answer is: I called my aunt. Which question fits?",
        "התשובה היא: I called my aunt. איזו שאלה מתאימה?",
        ["Who called you?", "Who did you call?", "Who did call you?", "Who you called?"],
        1,
        "שואלים למי אתה התקשרת: Who did you call?",
      ),
    ],
  ),
  lesson(
    "What happened? (מה קרה)",
    "What happened? היא ״מה קרה?״. happen הוא פועל רגיל, ו-what הוא הנושא, לכן לא מוסיפים did ולא was: What happened to your arm? טעויות נפוצות: What did happened? או What was happened?",
    [
      gap("What ___ to your arm? Did you fall?", ["happened", "was happened", "did happened", "happen"], 0, "בלי did ובלי was: What happened to your arm?"),
      gap("What ___ next in the story?", ["happen", "happens", "is happen", "does happens"], 1, "בהווה עם he/she/it מוסיפים s: What happens next?"),
      gap("Something bad ___ last night.", ["happen", "was happened", "happened", "happening"], 2, "עבר פשוט רגיל: Something bad happened last night."),
    ],
  ),
  lesson(
    "Can you tell me where…? (שאלה עקיפה)",
    "שאלה עקיפה היא דרך מנומסת לשאול: Can you tell me where the hospital is? אחרי Can you tell me או Do you know הסדר הוא כמו במשפט רגיל: קודם הנושא ואחריו הפועל, ובלי do או does. טעות נפוצה: Can you tell me where is the hospital?",
    [
      pick(
        "Which question is correct?",
        "איזו שאלה נכונה?",
        ["Can you tell me where is the hospital?", "Can you tell me where the hospital is?", "Can you tell me where does the hospital?", "Can you tell me the hospital where is?"],
        1,
        "בשאלה עקיפה הנושא לפני הפועל: Can you tell me where the hospital is?",
      ),
      gap("Can you tell me what time ___?", ["does the movie start", "the movie starts", "starts the movie", "the movie start"], 1, "סדר רגיל ובלי does: what time the movie starts."),
      gap("Do you know where ___?", ["she lives", "does she live", "lives she", "she live"], 0, "סדר רגיל ובלי does: Do you know where she lives?"),
    ],
  ),
  lesson(
    "Do you know if…? (האם אתה יודע אם)",
    "כשהשאלה הישירה היא שאלת כן או לא, בשאלה העקיפה משתמשים ב-if: Is the shop open? → Do you know if the shop is open? Did he come? → Can you tell me if he came? גם כאן בלי do או did, ובסדר רגיל.",
    [
      gap("Do you know ___ the shop is open today?", ["what", "who", "if", "where"], 2, "שאלת כן או לא הופכת ל-if: Do you know if the shop is open?"),
      gap("Can you tell me if the bus ___ here?", ["does stop", "stops", "stop does", "is stop"], 1, "סדר רגיל ובלי does: if the bus stops here."),
      pick(
        "Which question is correct?",
        "איזו שאלה נכונה?",
        ["Do you know did he come?", "Do you know if did he come?", "Do you know if he come?", "Do you know if he came?"],
        3,
        "if ואחריו משפט רגיל בעבר: Do you know if he came?",
      ),
    ],
  ),

  // --- Week 37: Linking words ------------------------------------------------
  lesson(
    "Although (למרות ש)",
    "although היא ״למרות ש״ ומחברת שני רעיונות מנוגדים: Although it was cold, we went to the beach. טעות נפוצה של דוברי עברית היא להוסיף גם but: לא אומרים Although it was cold, but we went.",
    [
      gap("___ it was raining, we played soccer.", ["Because", "Although", "So", "But"], 1, "שני רעיונות מנוגדים: Although it was raining, we played soccer."),
      gap("He didn't win the game ___ he played very well.", ["so", "because", "although", "if"], 2, "למרות ששיחק טוב: He didn't win the game although he played very well."),
      pick(
        "Which sentence is correct?",
        "איזה משפט נכון?",
        ["Although I was tired, but I helped her.", "Although I was tired, I helped her.", "Although tired I was, I helped her.", "I was tired although, I helped her."],
        1,
        "although בלי but: Although I was tired, I helped her.",
      ),
    ],
  ),
  lesson(
    "However (עם זאת)",
    "however היא ״עם זאת״ או ״אולם״. היא באה בדרך כלל בתחילת משפט חדש, ואחריה פסיק: The hotel was nice. However, it was expensive. but מחברת בתוך אותו משפט: The hotel was nice, but it was expensive.",
    [
      gap("The movie was long. ___, it was very interesting.", ["However", "Because", "So", "Although"], 0, "משפט חדש עם ניגוד: However, it was very interesting."),
      gap("I like this phone, ___ it's too expensive for me.", ["however", "but", "because", "so"], 1, "בתוך אותו משפט: I like this phone, but it's too expensive."),
      gap("The test was hard. ___, I got a good grade.", ["So", "Because", "Or", "However"], 3, "ניגוד במשפט חדש: However, I got a good grade."),
    ],
  ),
  lesson(
    "First, then, finally (קודם, אחר כך, לבסוף)",
    "כדי לספר סדר של פעולות משתמשים ב-first (קודם), then או after that (אחר כך), ו-finally (לבסוף): First, I wash my face. Then I eat breakfast. After that, I go to school. Finally, I come home.",
    [
      gap("___, I wake up. Then I wash my face.", ["Finally", "First", "After that", "Then"], 1, "הפעולה הראשונה: First, I wake up."),
      gap("First, mix the eggs and milk. ___ that, add the sugar.", ["After", "Then", "Finally", "First"], 0, "אחרי זה: After that, add the sugar."),
      gap("We walked all day, and ___ we got to the hotel at nine.", ["first", "finally", "before", "after"], 1, "בסוף הדרך: and finally we got to the hotel."),
    ],
  ),
  lesson(
    "Also / too / as well (גם)",
    "שלושתן אומרות ״גם״, אבל המקום שלהן שונה. also באה לפני הפועל הרגיל או אחרי am, is, are: I also like tea. She is also tall. too ו-as well באות בסוף המשפט: I like tea too. I like tea as well.",
    [
      gap("I like tea. I ___ like coffee.", ["very", "also", "as well", "well"], 1, "לפני הפועל באה also: I also like coffee."),
      gap("My brother likes pizza, and I like pizza ___.", ["as", "so", "too", "very"], 2, "בסוף המשפט: I like pizza too."),
      gap("He can swim, and he can ride a horse as ___.", ["well", "too", "also", "good"], 0, "הביטוי הוא as well: he can ride a horse as well."),
    ],
  ),
  lesson(
    "So or because? (לכן או כי: חזרה)",
    "because מציגה סיבה (כי): I stayed home because I was sick. so מציגה תוצאה (לכן): I was sick, so I stayed home. טעות נפוצה היא להשתמש בשתיהן יחד: לא אומרים Because I was sick, so I stayed home.",
    [
      gap("I was hungry, ___ I made a sandwich.", ["because", "so", "although", "however"], 1, "תוצאה: I was hungry, so I made a sandwich."),
      gap("We took a taxi ___ it was late.", ["so", "however", "because", "then"], 2, "סיבה: We took a taxi because it was late."),
      pick(
        "Which sentence is correct?",
        "איזה משפט נכון?",
        ["It was hot, so we went to the beach.", "Because it was hot, so we went to the beach.", "It was hot, because we went to the beach.", "So it was hot, we went to the beach."],
        0,
        "so מחברת בין הסיבה לתוצאה: It was hot, so we went to the beach.",
      ),
    ],
  ),

  // --- Week 38: -ed or -ing adjectives; so and such --------------------------
  lesson(
    "Bored or boring? (משועמם או משעמם)",
    "תואר כמו bored מתאר איך אדם מרגיש: I am bored (אני משועמם). תואר כמו boring מתאר את הדבר שגורם להרגשה: The movie is boring (הסרט משעמם). טעות נפוצה: I am boring פירושו ״אני משעמם את אחרים״!",
    [
      gap("This lesson is very long. I'm ___.", ["boring", "bored", "boringly", "boredly"], 1, "איך אני מרגיש: I'm bored."),
      gap("The movie was so ___ that I fell asleep.", ["bored", "boredly", "boring", "boringly"], 2, "הסרט גורם לשעמום: The movie was so boring."),
      gap("Are you ___? Let's play a game.", ["boringly", "boring", "boredly", "bored"], 3, "שואלים איך אתה מרגיש: Are you bored?"),
    ],
  ),
  lesson(
    "Interested or interesting? (מתעניין או מעניין)",
    "interested מתאר אדם שמתעניין, ואחריה באה in: I'm interested in history. interesting מתאר דבר מעניין: History is interesting. אותו דבר עם excited (נרגש) ו-exciting (מרגש).",
    [
      gap("I'm very ___ in animals.", ["interesting", "interested", "interest", "interests"], 1, "אדם שמתעניין: I'm very interested in animals."),
      gap("The soccer game was really ___. We shouted all the time!", ["exciting", "excited", "excitings", "excitingly"], 0, "המשחק גורם להתרגשות: The game was really exciting."),
      gap("She is interested ___ music.", ["on", "at", "in", "for"], 2, "אחרי interested באה in: She is interested in music."),
    ],
  ),
  lesson(
    "Worried or worrying? (מודאג או מדאיג)",
    "גם כאן זוגות של תארים: worried (מודאג) לאדם ו-worrying (מדאיג) לדבר: The news was worrying, so we were worried. כך גם frightened (מפוחד) ו-frightening (מפחיד). לפני שבוחרים בודקים: מי מרגיש, ומה גורם להרגשה?",
    [
      gap("I feel ___ because my dad is late.", ["worrying", "worried", "worry", "worries"], 1, "איך אני מרגיש: I feel worried."),
      gap("The movie was very ___, and my little sister cried.", ["frightened", "frighten", "frightening", "frightens"], 2, "הסרט גורם לפחד: The movie was very frightening."),
      gap("We were ___ to see snow in the desert.", ["surprised", "surprising", "surprise", "surprises"], 0, "איך הרגשנו: We were surprised."),
    ],
  ),
  lesson(
    "So + adjective (כל כך)",
    "so היא ״כל כך״ ובאה לפני תואר שאין אחריו שם עצם: It's so hot today! The movie was so funny. אפשר להוסיף that ואחריה התוצאה: I was so tired that I slept for twelve hours.",
    [
      gap("It's ___ hot today!", ["such", "so", "such a", "too much"], 1, "לפני תואר לבד: It's so hot today!"),
      gap("She was so happy ___ she cried.", ["that", "because", "so", "than"], 0, "so + תואר + that + תוצאה: She was so happy that she cried."),
      gap("The test was ___ easy that everyone finished early.", ["such", "such an", "so", "very"], 2, "so + תואר + that: The test was so easy that everyone finished early."),
    ],
  ),
  lesson(
    "Such a + adjective + noun (כזה)",
    "such a או such an באות לפני תואר + שם עצם ביחיד: It's such a nice day! She is such a good friend. ברבים, או עם שם עצם שלא סופרים, אין a: They are such good friends. השוו: so nice, אבל such a nice day.",
    [
      gap("It's ___ beautiful day!", ["so", "such", "such a", "so a"], 2, "לפני תואר ושם עצם ביחיד: It's such a beautiful day!"),
      gap("They are ___ kind people.", ["so", "such a", "so a", "such"], 3, "ברבים בלי a: They are such kind people."),
      pick(
        "Which sentence is correct?",
        "איזה משפט נכון?",
        ["He is such a good teacher.", "He is so a good teacher.", "He is such good teacher.", "He is a such good teacher."],
        0,
        "such a + תואר + שם עצם: He is such a good teacher.",
      ),
    ],
  ),

  // --- Week 39: Say and tell; reported speech --------------------------------
  lesson(
    "Say or tell? (אמר או סיפר)",
    "אחרי tell בא בדרך כלל האדם ששומע: She told me the news. אחרי say לא בא אדם ישירות: She said hello. אם רוצים להזכיר אדם עם say, מוסיפים to: She said to me. טעות נפוצה של דוברי עברית: She said me.",
    [
      gap("She ___ me a funny story.", ["said", "told", "say", "says"], 1, "כשהאדם ששומע בא מיד אחרי הפועל, משתמשים ב-tell: She told me a funny story."),
      gap("He ___ goodbye and left.", ["told", "tell", "said", "tells"], 2, "בלי אדם אחרי הפועל: He said goodbye."),
      pick(
        "Which sentence is correct?",
        "איזה משפט נכון?",
        ["He said me the answer.", "He told to me the answer.", "He said the answer me.", "He told me the answer."],
        3,
        "tell + אדם: He told me the answer.",
      ),
    ],
  ),
  lesson(
    "He said that… (הוא אמר ש)",
    "כדי לספר מה מישהו אמר משתמשים ב-said ואחריו המשפט: He said (that) he was hungry. את that אפשר להשמיט. אחרי said לא בא ישירות האדם ששמע, אלא מיד that או המשפט.",
    [
      gap("He said ___ he was tired.", ["that", "what", "to", "me"], 0, "אחרי said בא that: He said that he was tired."),
      gap("My mother ___ that dinner was ready.", ["told", "said", "talked", "spoke"], 1, "בלי אדם אחרי הפועל: My mother said that dinner was ready."),
      gap("She said that she ___ a new phone.", ["want", "wanted", "wanting", "wants to"], 1, "בדיווח על העבר: She said that she wanted a new phone."),
    ],
  ),
  lesson(
    "She told me that… (היא אמרה לי ש)",
    "כשמספרים מה מישהו אמר, אחרי told חייב לבוא האדם ששמע: She told me (that) she was busy. They told us that they were late. טעות נפוצה: She told that she was busy, בלי אדם. גם לא אומרים told to me.",
    [
      gap("She told ___ that she was busy.", ["to me", "me", "that", "for me"], 1, "told + אדם: She told me that she was busy."),
      gap("The teacher ___ us that the test was easy.", ["told", "said", "say", "talk"], 0, "יש אדם אחרי הפועל, לכן told: The teacher told us."),
      pick(
        "Which sentence is correct?",
        "איזה משפט נכון?",
        ["They told that they were late.", "They said us that they were late.", "They told us that they were late.", "They told to us that they were late."],
        2,
        "אחרי told בא אדם ואז that: They told us that they were late.",
      ),
    ],
  ),
  lesson(
    "Am, is → was (הזמן זז אחורה)",
    "כשמספרים מה מישהו אמר בעבר, הפועל בדרך כלל זז צעד אחורה: am או is → was, are → were, like → liked, can → could, will → would. “I am tired,” he said → He said he was tired.",
    [
      gap("Yesterday she said: “I am hungry.” She said she ___ hungry.", ["was", "be", "am", "were"], 0, "am זז אחורה ל-was: She said she was hungry."),
      gap("Last year they said: “We are happy here.” They said they ___ happy there.", ["was", "is", "were", "am"], 2, "are זז אחורה ל-were: They said they were happy there."),
      gap("Yesterday he said: “I like the movie.” He said he ___ the movie.", ["liking", "liked", "like", "is like"], 1, "like זז אחורה ל-liked: He said he liked the movie."),
    ],
  ),
  lesson(
    "Reported speech practice (דיבור עקיף: תרגול)",
    "חזרה על הכול: say בלי אדם, tell עם אדם, that אפשר להשמיט, והזמן זז אחורה. “I need help,” he said to me → He told me he needed help. “I'm cold,” she said → She said she was cold.",
    [
      gap("“I need help,” he said to me. He ___ me he needed help.", ["said", "told", "say", "asked to"], 1, "יש אדם אחרי הפועל: He told me he needed help."),
      gap("“I want to go home,” she said last night. She said she ___ to go home.", ["want", "is want", "wanted", "wanting"], 2, "want זז אחורה ל-wanted: She said she wanted to go home."),
      pick(
        "Which sentence is correct?",
        "איזה משפט נכון?",
        ["She told me she was tired.", "She said me she was tired.", "She told she was tired.", "She told to me she was tired."],
        0,
        "told + אדם, והזמן בעבר: She told me she was tired.",
      ),
    ],
  ),

  // --- Week 40: Offers, invitations and suggestions ------------------------
  lesson(
    "Would you like some cake? (הצעה והזמנה)",
    "כדי להציע משהו אומרים Would you like + שם עצם: Would you like some juice? כדי להזמין אומרים Would you like to + פועל: Would you like to come to my party? זה לא כמו Do you like…? ששואל מה אוהבים באופן כללי. עונים: Yes, please או No, thank you, ולהזמנה: Yes, I'd love to!",
    [
      gap("___ you like some more cake? — Yes, please. It's delicious.", ["Would", "Do", "Are", "Did"], 0, "הצעה מנומסת: Would you like some more cake?"),
      gap("Would you like ___ to my party on Friday?", ["come", "coming", "to come", "came"], 2, "בהזמנה בא to + פועל: Would you like to come to my party on Friday?"),
      pick(
        "Which question is an offer?",
        "איזו שאלה היא הצעה?",
        ["Do you like oranges?", "Did you eat an orange?", "Would you like an orange?", "Are oranges good for you?"],
        2,
        "מציעים עם Would you like: Would you like an orange?",
      ),
    ],
  ),
  lesson(
    "Do you want me to help? (הצעת עזרה)",
    "כדי להציע עזרה אומרים Can I help you? או Do you want me to + פועל: Do you want me to open the window? (רוצה שאפתח את החלון?). אחרי want me בא to + פועל. עונים: Yes, please או No, thanks. It's OK. טעות נפוצה של דוברי עברית: Do you want that I open the window?",
    [
      gap("It's hot in here. Do you want me ___ the window?", ["open", "to open", "opening", "that I open"], 1, "אחרי want me בא to + פועל: Do you want me to open the window?"),
      pick(
        "Which sentence is right?",
        "איזה משפט נכון?",
        ["Do you want that I help you?", "Do you want me help you?", "Do you want me to help you?", "Do you want I help you?"],
        2,
        "want + me + to + פועל: Do you want me to help you?",
      ),
      gap("Can I carry your bag? — Yes, ___. Thank you!", ["let's", "I can", "you can't", "please"], 3, "עונים להצעת עזרה: Yes, please."),
    ],
  ),
  lesson(
    "Why don't we…? Let's… (בואו נעשה)",
    "Why don't we + פועל היא לא שאלה אמיתית על “למה”, אלא הצעה: Why don't we have a picnic? (למה שלא נעשה פיקניק?). Let's + פועל היא הצעה ישירה יותר: Let's go for a walk. בשלילה: Let's not watch TV. טעות נפוצה: Why we don't go? או Why don't we to go?",
    [
      gap("Why don't we ___ a picnic in the park?", ["having", "to have", "have", "had"], 2, "אחרי why don't we בא פועל בסיס: Why don't we have a picnic in the park?"),
      pick(
        "Which sentence is right?",
        "איזה משפט נכון?",
        ["Why we don't play a game?", "Why don't we playing a game?", "Why not we play a game?", "Why don't we play a game?"],
        3,
        "הסדר הוא Why don't we + פועל: Why don't we play a game?",
      ),
      gap("I'm tired of TV. ___ go for a walk!", ["Let's", "Let", "Lets us", "Why don't"], 0, "הצעה ישירה: Let's go for a walk!"),
    ],
  ),
  lesson(
    "How about going? (מה דעתך על…?)",
    "How about או What about הם עוד דרך להציע: How about going to the zoo? What about pizza? אחריהם בא פועל עם סיומת אינג׳ (going) או שם עצם, ולא פועל בסיס. טעות נפוצה: How about go? או How about to go?",
    [
      gap("We need a present for Grandma. How about ___ her some flowers?", ["buy", "buying", "to buy", "bought"], 1, "אחרי how about בא פועל עם סיומת אינג׳: How about buying her some flowers?"),
      gap("___ about watching a movie tonight?", ["Why", "Who", "How", "Which"], 2, "הצעה: How about watching a movie tonight?"),
      pick(
        "Which sentence is right?",
        "איזה משפט נכון?",
        ["How about play tennis after school?", "How about to play tennis after school?", "How about plays tennis after school?", "How about playing tennis after school?"],
        3,
        "How about + פועל עם סיומת אינג׳: How about playing tennis after school?",
      ),
    ],
  ),
  lesson(
    "Good idea! / Sorry, I can't (מסכימים ומסרבים)",
    "כשמסכימים אומרים: Yes, please. Good idea! I'd love to. כשמסרבים בנימוס אומרים: No, thank you. Sorry, I can't. I'd love to, but… ומוסיפים סיבה קצרה. באנגלית No לבד או I don't want נשמעים לא מנומסים.",
    [
      gap("Would you like to come to the beach? — I'd love to, ___ I have a test tomorrow.", ["and", "but", "so", "because"], 1, "מסרבים בנימוס עם but: I'd love to, but I have a test tomorrow."),
      pick(
        "Would you like some soup? Which answer is polite?",
        "Would you like some soup? איזו תשובה מנומסת?",
        ["No. I don't want.", "I not want soup.", "No, thank you. I'm not hungry.", "No soup!"],
        2,
        "מסרבים בנימוס: No, thank you. I'm not hungry.",
      ),
      gap("Let's go to the park! — That's a great ___!", ["think", "thinking", "ideas", "idea"], 3, "מסכימים: That's a great idea!"),
    ],
  ),

  // --- Week 41: Question tags ----------------------------------------------
  lesson(
    "It's cold, isn't it? (זנב עם be)",
    "שאלת זנב היא כמו “נכון?” בסוף המשפט. אחרי משפט חיובי בא זנב שלילי עם אותו פועל עזר ואותו גוף: It's cold, isn't it? You're tired, aren't you? It was fun, wasn't it? טעות נפוצה של דוברי עברית: לומר תמיד isn't it או no? בסוף כל משפט.",
    [
      gap("It's cold today, ___?", ["doesn't it", "isn't it", "isn't she", "wasn't it"], 1, "is הופך ל-isn't it: It's cold today, isn't it?"),
      gap("You're hungry, ___?", ["aren't you", "don't you", "isn't it", "aren't they"], 0, "are you הופך ל-aren't you: You're hungry, aren't you?"),
      gap("The movie was great, ___?", ["isn't it", "didn't it", "weren't it", "wasn't it"], 3, "was הופך ל-wasn't: The movie was great, wasn't it?"),
    ],
  ),
  lesson(
    "You don't eat meat, do you? (שלילה + זנב חיובי)",
    "אחרי משפט שלילי בא זנב חיובי: You don't eat meat, do you? She isn't here, is she? They can't swim, can they? כלל קל: אם המשפט חיובי, הזנב שלילי, ואם המשפט שלילי, הזנב חיובי. טעות נפוצה: You don't eat meat, don't you?",
    [
      gap("You don't eat meat, ___?", ["don't you", "are you", "do you", "aren't you"], 2, "משפט שלילי, זנב חיובי: You don't eat meat, do you?"),
      gap("She isn't at home, ___?", ["is she", "isn't she", "does she", "is it"], 0, "isn't הופך ל-is she: She isn't at home, is she?"),
      gap("They can't swim, ___?", ["can't they", "do they", "are they", "can they"], 3, "can't הופך ל-can they: They can't swim, can they?"),
    ],
  ),
  lesson(
    "He plays, doesn't he? (זנב עם do, did ו-will)",
    "כשאין פועל עזר במשפט, משתמשים ב-do: בהווה don't או doesn't, ובעבר didn't. You live here, don't you? He plays the guitar, doesn't he? You went home, didn't you? עם can ו-will לוקחים את אותה מילה: You can swim, can't you? She'll come, won't she? (won't הוא will not).",
    [
      gap("Your brother plays the guitar, ___?", ["doesn't he", "isn't he", "don't he", "didn't he"], 0, "בהווה עם he: Your brother plays the guitar, doesn't he?"),
      gap("You went to the party yesterday, ___?", ["don't you", "weren't you", "didn't you", "went you"], 2, "בעבר פשוט: You went to the party yesterday, didn't you?"),
      gap("Your sister will be at the party, ___?", ["isn't she", "won't she", "doesn't she", "will not she"], 1, "will הופך ל-won't: Your sister will be at the party, won't she?"),
    ],
  ),
  lesson(
    "Just checking (קול יורד: רק מוודאים)",
    "לפעמים שאלת זנב היא לא שאלה אמיתית. כשאתם בטוחים ורק רוצים שהשני יסכים, הקול יורד בסוף: It's a nice day, isn't it? ↘ כשאתם באמת לא יודעים, הקול עולה ↗. ברמה הזאת מספיק לזכור: קול יורד אומר “אני חושב שזה נכון, נכון?”.",
    [
      pick(
        "You're sure it's hot, and you want your friend to agree. What do you say?",
        "אתם בטוחים שחם ורוצים שהחבר יסכים. מה אומרים?",
        ["Is it hot today?", "It's hot today, isn't it?", "It's hot today, doesn't it?", "It's hot today, is he?"],
        1,
        "כדי לבקש הסכמה: It's hot today, isn't it?",
      ),
      pick(
        "“This soup is delicious, isn't it?” Your voice goes down. What do you mean?",
        "“This soup is delicious, isn't it?” הקול יורד. מה הכוונה?",
        ["I don't know if it's delicious.", "I want more soup now.", "The soup isn't delicious.", "I think it's delicious, and I want you to agree."],
        3,
        "קול יורד אומר שאתם בטוחים: I think it's delicious, and I want you to agree.",
      ),
      gap("We met last summer, ___? I remember your face.", ["don't we", "didn't we", "weren't we", "haven't we"], 1, "בעבר פשוט: We met last summer, didn't we?"),
    ],
  ),
  lesson(
    "Question tags review (זנבות: תרגול מעורב)",
    "חזרה: מוצאים את פועל העזר במשפט (is, are, was, can, will) או משתמשים ב-do, does, did. משפט חיובי מקבל זנב שלילי, ומשפט שלילי מקבל זנב חיובי. בזנב בא כינוי גוף: he, she, it, they, ולא שם: Your parents are here, aren't they?",
    [
      gap("Your parents aren't at home, ___?", ["aren't they", "are they", "do they", "is it"], 1, "משפט שלילי, זנב חיובי: Your parents aren't at home, are they?"),
      gap("She can't come tonight, ___?", ["can't she", "does she", "can she", "is she"], 2, "can't הופך ל-can she: She can't come tonight, can she?"),
      pick(
        "Which sentence is right?",
        "איזה משפט נכון?",
        ["You like pizza, don't you?", "You like pizza, isn't it?", "You like pizza, doesn't you?", "You like pizza, aren't you?"],
        0,
        "like בהווה עם you: You like pizza, don't you?",
      ),
    ],
  ),

  // --- Week 42: Which, whose, something nice -------------------------------
  lesson(
    "Which or what? (איזה או מה)",
    "which שואלים כשיש בחירה בין כמה אפשרויות ידועות: Which color do you want, red or blue? what שואלים שאלה פתוחה, בלי רשימה של אפשרויות: What is your name? What do you want to eat? בעברית אומרים “איזה” בשני המקרים, ולכן קל להתבלבל.",
    [
      gap("We have apple juice and orange juice. ___ one do you want?", ["Which", "What", "Who", "Whose"], 0, "בחירה בין שתי אפשרויות: Which one do you want?"),
      gap("___ is your name?", ["Which", "Whose", "What", "Who"], 2, "שאלה פתוחה: What is your name?"),
      gap("___ bus goes to the city center, the 5 or the 12?", ["Who", "Which", "Whose", "Where"], 1, "בחירה בין שני אוטובוסים: Which bus goes to the city center?"),
    ],
  ),
  lesson(
    "Whose is it? (של מי זה?)",
    "אפשר לשאול whose גם בלי שם עצם אחריו: Whose is this? Whose are these? עונים: It's mine או They're my dad's. אל תתבלבלו עם who's, שזה who is: Who's that boy? (מי הילד ההוא?). טעות נפוצה של דוברי עברית: Of who is it?",
    [
      gap("I found a phone on the floor. ___ is it?", ["Who's", "Whose", "Who", "Of who"], 1, "של מי: Whose is it?"),
      gap("___ are these socks? — They're my dad's.", ["Who", "Which", "Who's", "Whose"], 3, "של מי, ברבים: Whose are these socks?"),
      gap("___ that boy over there? — He's my cousin.", ["Who's", "Whose", "Who", "Whose is"], 0, "מי הוא = who is: Who's that boy over there?"),
    ],
  ),
  lesson(
    "Something nice (משהו נחמד)",
    "אחרי something, someone, somewhere, anything ו-nothing בא שם התואר: something nice, someone famous, somewhere quiet, anything new. כאן הסדר כמו בעברית (משהו נחמד), אבל זה הפוך מהרגיל באנגלית (a nice book). טעות נפוצה: a nice something או something of nice.",
    [
      gap("Let's do ___ this weekend.", ["fun something", "something fun", "a fun something", "something of fun"], 1, "שם התואר בא אחרי something: Let's do something fun this weekend."),
      gap("We saw ___ at the airport. He was on TV!", ["famous someone", "someone of famous", "a famous someone", "someone famous"], 3, "שם התואר בא אחרי someone: We saw someone famous at the airport."),
      gap("Let's go ___. It's too loud here.", ["somewhere quiet", "quiet somewhere", "somewhere of quiet", "a quiet somewhere"], 0, "שם התואר בא אחרי somewhere: Let's go somewhere quiet."),
    ],
  ),
  lesson(
    "Everyone knows (everyone, everything + יחיד)",
    "everyone ו-everything הם “כולם” ו“הכל”, אבל הפועל אחריהם תמיד ביחיד, כמו עם he או it: Everyone knows. Everything looks good. Everybody has a book. גם בשאלה: Does everyone have a pen? טעות נפוצה: Everyone know או Do everyone have.",
    [
      gap("Everyone in my family ___ how to cook.", ["know", "knows", "are knowing", "knowing"], 1, "אחרי everyone פועל ביחיד: Everyone in my family knows how to cook."),
      gap("Everything in this shop ___ really cheap.", ["look", "are looking", "looking", "looks"], 3, "אחרי everything פועל ביחיד: Everything in this shop looks really cheap."),
      gap("___ everyone have a pencil?", ["Do", "Are", "Does", "Have"], 2, "שאלה ביחיד: Does everyone have a pencil?"),
    ],
  ),
  lesson(
    "Which, whose, something new (חזרה מעורבת)",
    "חזרה: which לבחירה בין אפשרויות ידועות, what לשאלה פתוחה. whose שואל “של מי”, ו-who's הוא who is. שם התואר בא אחרי something או someone, ו-everyone ו-everything באים עם פועל ביחיד.",
    [
      gap("___ bike is this? — It's my friend's.", ["Who's", "Who", "Whose", "What's"], 2, "של מי: Whose bike is this?"),
      gap("There are three cakes. ___ one would you like?", ["Which", "What", "Whose", "Who"], 0, "בחירה בין שלוש עוגות: Which one would you like?"),
      pick(
        "Which sentence is right?",
        "איזה משפט נכון?",
        ["Everyone are here. Let's eat something hot.", "Everyone is here. Let's eat something hot.", "Everyone is here. Let's eat hot something.", "Everyone are here. Let's eat hot something."],
        1,
        "פועל ביחיד ושם תואר אחרי something: Everyone is here. Let's eat something hot.",
      ),
    ],
  ),

  // --- Week 43: Everything together -----------------------------------------
  lesson(
    "Final review: tenses (חזרה סופית: זמנים)",
    "חזרה על כל הזמנים: הווה פשוט וממושך, עבר פשוט וממושך, present perfect ו-used to. לפני שעונים מחפשים את רמז הזמן: when, already, every summer.",
    [
      gap("My dad ___ the car when it started to rain.", ["was washing", "washes", "has washed", "is washing"], 0, "פעולה באמצע כשמשהו קרה: My dad was washing the car when it started to rain."),
      gap("I ___ already finished my homework, so I can play now.", ["has", "did", "have", "am"], 2, "already עם present perfect: I have already finished my homework."),
      gap("When I was a child, I ___ to swim in the sea every summer.", ["use", "used", "am used", "using"], 1, "הרגל ישן: I used to swim in the sea."),
    ],
  ),
  lesson(
    "Final review: modals (חזרה סופית: פעלי עזר)",
    "חזרה: can ו-could ליכולת, must ו-have to לחובה, mustn't (must not) לאיסור, don't have to כשלא צריך, should לעצה, might ל״אולי״. אחרי כולם בא פועל בצורה הבסיסית.",
    [
      gap("You ___ run near the swimming pool. It's dangerous.", ["mustn't", "don't have to", "should", "might"], 0, "אסור: You mustn't run near the swimming pool."),
      gap("It's Saturday, so I ___ get up early. There's no school.", ["mustn't", "don't have to", "must", "can't"], 1, "לא צריך: I don't have to get up early."),
      gap("You look sick. You ___ see a doctor.", ["mustn't", "might not", "can't", "should"], 3, "עצה: You should see a doctor."),
    ],
  ),
  lesson(
    "Final review: verbs and if (חזרה סופית: דפוסי פועל ותנאי)",
    "חזרה: אחרי enjoy ו-finish בא פועל בצורה כמו reading; אחרי want, decide ו-hope בא to + פועל. במשפט תנאי: If + הווה, ובחלק השני will: If it rains, we will stay at home.",
    [
      gap("I enjoy ___ books in bed.", ["read", "to read", "reading", "reads"], 2, "אחרי enjoy בא פועל בצורה כמו reading: I enjoy reading books."),
      gap("She decided ___ a new bike.", ["buying", "to buy", "buy", "bought"], 1, "אחרי decide בא to: She decided to buy a new bike."),
      gap("If it rains tomorrow, we ___ at home.", ["staying", "stayed", "are stay", "will stay"], 3, "תנאי ראשון: If it rains, we will stay at home."),
    ],
  ),
  lesson(
    "Final review: comparing and quantity (חזרה סופית: השוואה וכמות)",
    "חזרה: not as … as להשוואה, a few לדברים שסופרים ו-a little לדברים שלא סופרים, too + תואר כשזה יותר מדי, ותואר + enough כשזה מספיק: I'm not strong enough.",
    [
      gap("My brother is not as tall ___ me.", ["than", "as", "like", "that"], 1, "המבנה הוא not as … as: not as tall as me."),
      gap("There are only ___ apples left. Let's buy more.", ["a lot", "much", "a few", "a little"], 2, "apples נספרים: only a few apples."),
      gap("This bag is too heavy. I'm not strong ___ to carry it.", ["enough", "too", "very", "so"], 0, "enough בא אחרי התואר: I'm not strong enough."),
    ],
  ),
  lesson(
    "Final challenge (אתגר מסכם)",
    "אתגר אחרון עם נושאים מהחודשים האחרונים: סביל בעבר, שאלה עקיפה ותארים כמו interested ו-interesting. קראו כל משפט עד הסוף לפני שבוחרים.",
    [
      gap("This house ___ built in 1920.", ["is", "was", "were", "has"], 1, "סביל בעבר ביחיד: This house was built in 1920."),
      gap("Can you tell me where the station ___?", ["is it", "does", "is", "be"], 2, "בשאלה עקיפה סדר רגיל: where the station is."),
      gap("I'm so ___ in this book that I can't stop reading.", ["interesting", "interested", "interest", "interests"], 1, "אני מתעניין: I'm so interested in this book."),
    ],
  ),
];
