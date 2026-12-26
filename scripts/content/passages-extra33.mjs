// Round 33 of additional Reading and Listening content — C1, batch 4 (20 + 20).
//
// Themes: technology and innovation. Same shape as the earlier rounds.
// `node scripts/check-curated.mjs C1` verifies the app's gate lets each item through.

const Q = ([question, questionHe, options, optionsHe, explanation]) => ({ question, questionHe, options, optionsHe, correctIndex: 0, explanation });
const R = (title, text, textHe, glossary, questions) => ({
  title,
  text,
  textHe,
  glossary: glossary.map(([word, partOfSpeech, definition, example, translation]) => ({ word, partOfSpeech, definition, example, translation })),
  questions: questions.map(Q),
});
const L = (transcript, transcriptHe, questions) => ({ transcript, transcriptHe, questions: questions.map(Q) });

export const MORE_READINGS33 = {
  C1: [
    R(
      "Artificial Intelligence at Work (בינה מלאכותית בעבודה)",
      "Computer programs can now write simple reports, sort medical images and answer customer questions. Many people fear that such systems will take their jobs. Economists suggest a more complicated picture: some tasks disappear, but new ones appear, and the workers who benefit most are those who learn to use the tools rather than compete with them.",
      "תוכנות מחשב יכולות כעת לכתוב דוחות פשוטים, למיין תמונות רפואיות ולענות לשאלות לקוחות. אנשים רבים חוששים שמערכות כאלה ייקחו את עבודתם. כלכלנים מציעים תמונה מורכבת יותר: משימות מסוימות נעלמות, אבל חדשות מופיעות, והעובדים שנהנים הכי הרבה הם אלה שלומדים להשתמש בכלים במקום להתחרות בהם.",
      [["complicated", "adjective", "מסובך", "It is a complicated story.", "מורכב"], ["compete", "verb", "לנסות לנצח אחרים", "Teams compete for the cup.", "להתחרות"]],
      [["What can computer programs do now?", "מה תוכנות יכולות לעשות?", ["Write simple reports", "Build houses", "Grow food", "Fly alone"], ["לכתוב דוחות פשוטים", "לבנות בתים", "לגדל אוכל", "לעוף לבד"], "כתוב 'write simple reports'."], ["Who benefits most?", "מי נהנה הכי הרבה?", ["Those who learn to use the tools", "Those who ignore them", "Those who compete", "Nobody"], ["מי שלומד להשתמש בכלים", "מי שמתעלם מהם", "מי שמתחרה", "אף אחד"], "כתוב 'learn to use the tools'."]],
    ),
    R(
      "The Smartphone and Sleep (הסמארטפון והשינה)",
      "Many people check their phones in bed, and research shows that this habit makes it harder to fall asleep. The bright screen delays the body's natural signal that night has arrived, and exciting messages keep the mind alert. Sleep specialists recommend leaving the phone outside the bedroom and using an old-fashioned alarm clock instead.",
      "אנשים רבים בודקים את הטלפון במיטה, ומחקרים מראים שהרגל זה מקשה על ההירדמות. המסך הבהיר מעכב את האות הטבעי של הגוף שהלילה הגיע, והודעות מרגשות שומרות על ערנות המוח. מומחי שינה ממליצים להשאיר את הטלפון מחוץ לחדר השינה ולהשתמש במקומו בשעון מעורר של פעם.",
      [["alert", "adjective", "ער ומוכן", "Stay alert.", "ער"], ["specialists", "noun", "מומחים", "Specialists advise rest.", "מומחים"]],
      [["What makes it harder to fall asleep?", "מה מקשה על הירדמות?", ["Checking the phone in bed", "Reading a book", "A warm drink", "A short walk"], ["לבדוק טלפון במיטה", "לקרוא ספר", "משקה חם", "הליכה קצרה"], "כתוב 'check their phones in bed'."], ["What do specialists recommend?", "מה מומחים ממליצים?", ["Leave the phone outside the bedroom", "Use two phones", "Sleep late", "Drink coffee"], ["להשאיר את הטלפון מחוץ לחדר", "להשתמש בשני טלפונים", "לישון מאוחר", "לשתות קפה"], "כתוב 'outside the bedroom'."]],
    ),
    R(
      "Self-Driving Cars (מכוניות אוטונומיות)",
      "Engineers claim that cars which drive themselves could greatly reduce accidents, since most crashes are caused by human error. Yet the technology raises difficult questions. If a car must choose between two harmful outcomes, who decides how it should behave? And who is responsible when something goes wrong: the owner, the maker or the programmer?",
      "מהנדסים טוענים שמכוניות שנוהגות בעצמן יכולות להפחית מאוד תאונות, מכיוון שרוב ההתנגשויות נגרמות מטעות אנוש. ובכל זאת הטכנולוגיה מעלה שאלות קשות. אם מכונית צריכה לבחור בין שתי תוצאות מזיקות, מי מחליט איך עליה להתנהג? ומי אחראי כשמשהו משתבש: הבעלים, היצרן או המתכנת?",
      [["crashes", "noun", "תאונות", "There were two crashes.", "התנגשויות"], ["programmer", "noun", "אדם שכותב קוד", "She is a programmer.", "מתכנת"]],
      [["What causes most crashes?", "מה גורם לרוב התאונות?", ["Human error", "Bad roads", "Rain", "Old cars"], ["טעות אנוש", "כבישים רעים", "גשם", "מכוניות ישנות"], "כתוב 'human error'."], ["What question remains?", "איזו שאלה נשארת?", ["Who is responsible", "How much it costs", "What color it is", "How fast it is"], ["מי אחראי", "כמה זה עולה", "באיזה צבע", "כמה מהיר"], "כתוב 'who is responsible'."]],
    ),
    R(
      "The Internet of Things (האינטרנט של הדברים)",
      "Refrigerators that order milk, watches that measure heart rate and lights that respond to our voices are all part of the internet of things. Connecting everyday objects to a network brings convenience, yet it also creates new risks. A poorly protected device can become a doorway for people who wish to steal information.",
      "מקררים שמזמינים חלב, שעונים שמודדים דופק ותאורה שמגיבה לקול שלנו הם כולם חלק מהאינטרנט של הדברים. חיבור חפצים יומיומיים לרשת מביא נוחות, אבל גם יוצר סיכונים חדשים. מכשיר מוגן בצורה גרועה עלול להפוך לפתח לאנשים שרוצים לגנוב מידע.",
      [["convenience", "noun", "דבר שחוסך מאמץ", "It is a great convenience.", "נוחות"], ["network", "noun", "מערכת חיבורים", "A computer network.", "רשת"]],
      [["What brings convenience?", "מה מביא נוחות?", ["Connecting objects to a network", "Using paper", "Walking", "Cooking"], ["חיבור חפצים לרשת", "שימוש בנייר", "הליכה", "בישול"], "כתוב 'connecting everyday objects'."], ["What is a risk?", "מה הסיכון?", ["A poorly protected device", "A heavy device", "A cheap device", "A broken device"], ["מכשיר מוגן בצורה גרועה", "מכשיר כבד", "מכשיר זול", "מכשיר שבור"], "כתוב 'poorly protected device'."]],
    ),
    R(
      "The Case for Paper Books (בעד ספרי נייר)",
      "Despite the popularity of screens, many readers still prefer paper. Studies suggest that people remember more of what they read in a printed book, perhaps because they can sense where on the page and in the volume a passage appeared. A book also carries no notifications, which makes sustained concentration far easier.",
      "למרות הפופולריות של מסכים, קוראים רבים עדיין מעדיפים נייר. מחקרים מרמזים שאנשים זוכרים יותר ממה שהם קוראים בספר מודפס, אולי כי הם חשים איפה בעמוד ובכרך קטע הופיע. ספר גם לא נושא התראות, מה שמקל בהרבה על ריכוז מתמשך.",
      [["printed", "adjective", "מודפס על נייר", "A printed page.", "מודפס"], ["sustained", "adjective", "נמשך זמן רב", "Sustained effort.", "מתמשך"]],
      [["What do studies suggest?", "מה מחקרים מרמזים?", ["People remember more from print", "Screens are better", "Books are heavy", "Reading is slow"], ["אנשים זוכרים יותר כשהם קוראים בדפוס", "מסכים טובים יותר", "ספרים כבדים", "קריאה איטית"], "כתוב 'remember more... printed book'."], ["What does a book not carry?", "מה ספר לא נושא?", ["Notifications", "Pages", "Words", "A cover"], ["התראות", "עמודים", "מילים", "כריכה"], "כתוב 'no notifications'."]],
    ),
    R(
      "Robots in Surgery (רובוטים בניתוחים)",
      "In modern hospitals, surgeons sometimes operate with the help of robotic arms. The arms move with great precision and allow very small cuts, which usually means less pain and faster recovery. They do not replace the surgeon, who controls every movement; rather, they extend what a skilled human hand can do.",
      "בבתי חולים מודרניים מנתחים מבצעים לפעמים ניתוחים בעזרת זרועות רובוטיות. הזרועות נעות בדיוק רב ומאפשרות חתכים קטנים מאוד, מה שאומר בדרך כלל פחות כאב והחלמה מהירה יותר. הן אינן מחליפות את המנתח, ששולט בכל תנועה; הן דווקא מרחיבות את מה שיד אנושית מיומנת יכולה לעשות.",
      [["precision", "noun", "דיוק", "He works with precision.", "דיוק"], ["recovery", "noun", "חזרה לבריאות", "Recovery takes time.", "החלמה"]],
      [["What do robotic arms allow?", "מה זרועות רובוטיות מאפשרות?", ["Very small cuts", "Long surgery", "No doctors", "Free care"], ["חתכים קטנים מאוד", "ניתוח ארוך", "בלי רופאים", "טיפול חינם"], "כתוב 'very small cuts'."], ["Who controls the movements?", "מי שולט בתנועות?", ["The surgeon", "The robot", "The patient", "The nurse"], ["המנתח", "הרובוט", "המטופל", "האחות"], "כתוב 'surgeon, who controls'."]],
    ),
    R(
      "The Right to Be Forgotten (הזכות להישכח)",
      "Information placed on the internet can remain there for decades. A foolish comment written in youth may appear in a job search years later. Some countries now give citizens the right to ask search engines to remove old and harmful links. Supporters see this as protecting dignity; critics fear that it allows people to hide the truth.",
      "מידע שמפורסם באינטרנט יכול להישאר שם עשרות שנים. הערה טיפשית שנכתבה בנעורים עלולה להופיע בחיפוש עבודה שנים אחר כך. מדינות מסוימות נותנות כעת לאזרחים את הזכות לבקש ממנועי חיפוש להסיר קישורים ישנים ומזיקים. תומכים רואים בכך הגנה על כבוד; מבקרים חוששים שזה מאפשר לאנשים להסתיר את האמת.",
      [["remove", "verb", "להוציא", "Remove the old file.", "להסיר"], ["dignity", "noun", "כבוד עצמי", "He lost his dignity.", "כבוד"]],
      [["How long can information stay online?", "כמה זמן מידע נשאר ברשת?", ["For decades", "A day", "A week", "An hour"], ["עשרות שנים", "יום", "שבוע", "שעה"], "כתוב 'for decades'."], ["What do critics fear?", "ממה מבקרים חוששים?", ["People may hide the truth", "Search will be slow", "Prices will rise", "Phones will break"], ["אנשים יסתירו את האמת", "החיפוש יהיה איטי", "מחירים יעלו", "טלפונים יתקלקלו"], "כתוב 'hide the truth'."]],
    ),
    R(
      "A Short History of the Telephone (היסטוריה קצרה של הטלפון)",
      "When the telephone was invented, many people doubted its usefulness. Why speak into a machine when one could send a letter? Within decades, however, telephone lines connected homes and offices, and conversation across distance became part of daily life. The same pattern repeats with many inventions: first suspicion, then habit, then dependence.",
      "כשהטלפון הומצא, אנשים רבים פקפקו בתועלתו. למה לדבר למכונה כשאפשר לשלוח מכתב? תוך עשורים, עם זאת, קווי טלפון חיברו בתים ומשרדים, ושיחה מרחוק נעשתה חלק מהחיים היומיומיים. אותו דפוס חוזר עם המצאות רבות: קודם חשד, אחר כך הרגל, אחר כך תלות.",
      [["doubted", "verb", "לא האמין", "I doubted his story.", "פקפק"], ["dependence", "noun", "הצורך במשהו", "A dependence on cars.", "תלות"]],
      [["What did people once doubt?", "במה אנשים פקפקו?", ["The usefulness of the telephone", "The price of letters", "The size of houses", "The speed of trains"], ["בתועלת הטלפון", "במחיר מכתבים", "בגודל בתים", "במהירות רכבות"], "כתוב 'doubted its usefulness'."], ["What pattern repeats?", "איזה דפוס חוזר?", ["Suspicion, habit, dependence", "Love, hate, fear", "Rise, fall, rise", "Cost, price, sale"], ["חשד, הרגל, תלות", "אהבה, שנאה, פחד", "עלייה, ירידה, עלייה", "עלות, מחיר, מכירה"], "כתוב 'suspicion, then habit, then dependence'."]],
    ),
    R(
      "Renewable Energy and the Grid (אנרגיה מתחדשת והרשת)",
      "Solar and wind power are growing fast, but they depend on the weather. When the sun does not shine and the wind does not blow, other sources must fill the gap. Engineers are therefore developing large batteries that can store electricity for later use, and smarter networks that move power to where it is needed.",
      "אנרגיית שמש ורוח גדלה מהר, אבל היא תלויה במזג האוויר. כשהשמש לא זורחת והרוח לא נושבת, מקורות אחרים צריכים למלא את החסר. מהנדסים מפתחים לכן סוללות גדולות שיכולות לאגור חשמל לשימוש בהמשך, ורשתות חכמות יותר שמעבירות חשמל למקום שבו צריך אותו.",
      [["batteries", "noun", "מכשירים שאוגרים חשמל", "The batteries are low.", "סוללות"], ["store", "verb", "לשמור לשימוש עתידי", "Store the food.", "לאגור"]],
      [["What do solar and wind depend on?", "במה תלויות אנרגיית השמש והרוח?", ["The weather", "Oil", "Coal", "Water pipes"], ["מזג האוויר", "נפט", "פחם", "צינורות"], "כתוב 'depend on the weather'."], ["What can large batteries do?", "מה סוללות גדולות יכולות לעשות?", ["Store electricity", "Make wind", "Light the sun", "Cool the air"], ["לאגור חשמל", "ליצור רוח", "להאיר שמש", "לקרר אוויר"], "כתוב 'store electricity'."]],
    ),
    R(
      "Why Spreadsheets Changed Business (איך גיליונות אלקטרוניים שינו עסקים)",
      "Before spreadsheets, a change in one number meant recalculating a whole table by hand, often taking days. Once software could update every figure instantly, managers could test many what-if questions in a few minutes. The tool did not simply save time; it changed the kind of decisions that people felt able to make.",
      "לפני גיליונות אלקטרוניים, שינוי במספר אחד פירושו חישוב מחדש של טבלה שלמה ביד, ולעיתים קרובות זה לקח ימים. ברגע שתוכנה יכלה לעדכן כל נתון מיד, מנהלים יכלו לבדוק שאלות 'מה אם' רבות בכמה דקות. הכלי לא רק חסך זמן; הוא שינה את סוג ההחלטות שאנשים הרגישו מסוגלים לקבל.",
      [["recalculating", "verb", "מחשב שוב", "He is recalculating the cost.", "מחשב מחדש"], ["instantly", "adverb", "ברגע", "It happened instantly.", "מיד"]],
      [["What did a change in a number mean before?", "מה היה פירושו של שינוי במספר אחד לפני כן?", ["Recalculating by hand", "Using a phone", "Stopping work", "Selling"], ["חישוב מחדש ביד", "שימוש בטלפון", "הפסקת עבודה", "מכירה"], "כתוב 'recalculating a whole table by hand'."], ["What did the tool change?", "מה הכלי שינה?", ["The kind of decisions", "The color of tables", "The size of offices", "The price of paper"], ["סוג ההחלטות", "צבע טבלאות", "גודל משרדים", "מחיר נייר"], "כתוב 'the kind of decisions'."]],
    ),
    R(
      "The Quiet Danger of Passwords (הסכנה השקטה של סיסמאות)",
      "Most people choose passwords that are easy to remember, which is exactly what makes them easy to guess. Security experts advise long phrases, different codes for different accounts and a trusted program to store them. Though inconvenient, these habits are far less troublesome than recovering from the theft of an identity.",
      "רוב האנשים בוחרים סיסמאות שקל לזכור, וזה בדיוק מה שהופך אותן לקלות לניחוש. מומחי אבטחה ממליצים על ביטויים ארוכים, קודים שונים לחשבונות שונים ותוכנה מהימנה לאחסנם. אף שהם לא נוחים, ההרגלים האלה מטרידים הרבה פחות מהתאוששות מגניבת זהות.",
      [["guess", "verb", "לנחש", "Can you guess the answer?", "לנחש"], ["identity", "noun", "מי שאתה", "She lost her identity card.", "זהות"]],
      [["Why are common passwords weak?", "למה סיסמאות נפוצות חלשות?", ["They are easy to guess", "They are long", "They are new", "They are secret"], ["קל לנחש אותן", "הן ארוכות", "הן חדשות", "הן סודיות"], "כתוב 'easy to guess'."], ["What do experts advise?", "מה מומחים ממליצים?", ["Long phrases and different codes", "Short words", "One code for all", "Writing on paper"], ["ביטויים ארוכים וקודים שונים", "מילים קצרות", "קוד אחד לכול", "לכתוב על נייר"], "כתוב 'long phrases'."]],
    ),
    R(
      "A New Kind of Library (סוג חדש של ספרייה)",
      "In some cities, libraries now lend tools, seeds and even musical instruments alongside books. The idea is that a community can share rarely used things rather than every household buying its own. Members borrow a drill for an afternoon and return it, saving money, space and the environment all at once.",
      "בערים מסוימות ספריות משאילות כעת כלים, זרעים ואפילו כלי נגינה לצד ספרים. הרעיון הוא שקהילה יכולה לחלוק דברים שבשימוש נדיר במקום שכל משק בית יקנה משלו. חברים שואלים מקדחה לאחר צהריים אחד ומחזירים אותה, וכך חוסכים כסף ומקום וגם שומרים על הסביבה, הכול בבת אחת.",
      [["lend", "verb", "לתת לשימוש זמני", "Can you lend me a pen?", "להשאיל"], ["rarely", "adverb", "לעיתים נדירות", "He rarely smiles.", "לעיתים נדירות"]],
      [["What do some libraries lend?", "מה ספריות משאילות?", ["Tools and seeds", "Cars", "Food", "Houses"], ["כלים וזרעים", "מכוניות", "אוכל", "בתים"], "כתוב 'tools, seeds'."], ["What does sharing save?", "מה שיתוף חוסך?", ["Money, space and the environment", "Time only", "Nothing", "Books"], ["כסף, מקום וסביבה", "רק זמן", "כלום", "ספרים"], "כתוב 'money, space and the environment'."]],
    ),
    R(
      "Voice Assistants (עוזרים קוליים)",
      "Millions of households now speak to devices that answer questions, play music and control the lights. Convenient as this is, the devices must listen constantly for their name, which worries privacy campaigners. Manufacturers insist that recordings are protected, but many users remain uncertain about what is kept and for how long.",
      "מיליוני משקי בית מדברים כעת עם מכשירים שעונים על שאלות, מנגנים מוזיקה ושולטים בתאורה. נוח ככל שזה יהיה, המכשירים חייבים להאזין ללא הפסקה לשמם, מה שמדאיג פעילי פרטיות. יצרנים מתעקשים שהקלטות מוגנות, אבל משתמשים רבים נשארים לא בטוחים מה נשמר ולכמה זמן.",
      [["privacy", "noun", "הזכות להיות לבד עם המידע שלך", "I value my privacy.", "פרטיות"], ["manufacturers", "noun", "חברות שמייצרות", "Manufacturers raised prices.", "יצרנים"]],
      [["What do voice devices do?", "מה מכשירים קוליים עושים?", ["Answer questions and play music", "Cook food", "Drive cars", "Wash clothes"], ["עונים לשאלות ומנגנים מוזיקה", "מבשלים", "נוהגים", "מכבסים"], "כתוב 'answer questions, play music'."], ["What worries campaigners?", "מה מדאיג פעילים?", ["The devices listen constantly", "The price", "The size", "The color"], ["המכשירים מאזינים כל הזמן", "המחיר", "הגודל", "הצבע"], "כתוב 'listen constantly'."]],
    ),
    R(
      "The Digital Divide (הפער הדיגיטלי)",
      "Not everyone benefits equally from technology. In some regions, the internet is too slow or too expensive for ordinary families. Children there may struggle to complete homework that assumes online access, and adults may miss opportunities that are advertised only on the web. Bridging this divide has become a central goal for many governments.",
      "לא כולם נהנים באותה מידה מטכנולוגיה. באזורים מסוימים האינטרנט איטי מדי או יקר מדי למשפחות רגילות. ילדים שם עלולים להתקשות להשלים שיעורי בית שמניחים גישה לרשת, ומבוגרים עלולים לפספס הזדמנויות שמפורסמות רק ברשת. גישור על הפער הזה נעשה מטרה מרכזית של ממשלות רבות.",
      [["divide", "noun", "פער בין שתי קבוצות", "A wide divide.", "פער"], ["bridging", "verb", "מגשר על", "Bridging the gap.", "גישור"]],
      [["Why do some families struggle?", "למה חלק מהמשפחות מתקשות?", ["The internet is slow or costly", "They have no time", "They move often", "They dislike it"], ["האינטרנט איטי או יקר", "אין להן זמן", "הן עוברות דירה הרבה", "הן לא אוהבות אותו"], "כתוב 'too slow or too expensive'."], ["What has become a goal?", "מה נעשה מטרה?", ["Bridging the divide", "Raising prices", "Closing schools", "Banning phones"], ["לגשר על הפער", "להעלות מחירים", "לסגור בתי ספר", "לאסור טלפונים"], "כתוב 'bridging this divide'."]],
    ),
    R(
      "3D Printing (הדפסה בתלת מימד)",
      "A three-dimensional printer builds an object layer by layer from a digital design. The technology allows hospitals to produce replacement parts for patients, and engineers to test shapes in a single afternoon. Because the printer uses only the material it needs, it also produces less waste than traditional methods that cut shapes from larger blocks.",
      "מדפסת תלת מימד בונה חפץ שכבה אחר שכבה מתכנון דיגיטלי. הטכנולוגיה מאפשרת לבתי חולים לייצר חלקים חלופיים למטופלים, ולמהנדסים לבדוק צורות במהלך אחר צהריים אחד. מכיוון שהמדפסת משתמשת רק בחומר שהיא צריכה, היא גם מייצרת פחות פסולת משיטות מסורתיות שחותכות צורות מגושים גדולים.",
      [["layer", "noun", "שכבה", "A thin layer of paint.", "שכבה"], ["waste", "noun", "מה שנזרק", "Reduce waste.", "פסולת"]],
      [["How does a 3D printer build?", "איך מדפסת תלת מימד בונה?", ["Layer by layer", "All at once", "By cutting", "By melting"], ["שכבה אחר שכבה", "בבת אחת", "בחיתוך", "בהמסה"], "כתוב 'layer by layer'."], ["Why does it produce less waste?", "למה היא מייצרת פחות פסולת?", ["It uses only needed material", "It is small", "It is old", "It is cheap"], ["משתמשת רק בחומר הנחוץ", "היא קטנה", "היא ישנה", "היא זולה"], "כתוב 'only the material it needs'."]],
    ),
    R(
      "The Slow Web (הרשת האיטית)",
      "A small movement of writers and designers argues that the internet has become too fast. They prefer thoughtful articles to endless streams of updates, and they publish less often but with more care. Their view is that attention is a valuable resource, and that a website should respect it rather than try to capture it.",
      "תנועה קטנה של כותבים ומעצבים טוענת שהאינטרנט נעשה מהיר מדי. הם מעדיפים מאמרים מושקעים על פני זרמים אינסופיים של עדכונים, והם מפרסמים בתדירות נמוכה יותר אבל בקפידה רבה יותר. דעתם היא שקשב הוא משאב יקר ושאתר צריך לכבד אותו במקום לנסות ללכוד אותו.",
      [["endless", "adjective", "בלי סוף", "An endless road.", "אינסופי"], ["capture", "verb", "ללכוד", "Capture the moment.", "ללכוד"]],
      [["What do they prefer?", "מה הם מעדיפים?", ["Thoughtful articles", "Fast updates", "Videos", "Games"], ["מאמרים מושקעים", "עדכונים מהירים", "סרטונים", "משחקים"], "כתוב 'thoughtful articles'."], ["How do they view attention?", "איך הם רואים קשב?", ["As a valuable resource", "As a waste", "As a toy", "As a habit"], ["כמשאב יקר", "כבזבוז", "כצעצוע", "כהרגל"], "כתוב 'a valuable resource'."]],
    ),
    R(
      "Learning to Code (ללמוד לתכנת)",
      "Programming is often described as a technical skill, but many teachers see it as training in clear thinking. To make a computer do anything, one must break a problem into small steps and state each one precisely. Students who learn this discipline often find that it helps them in subjects that seem to have nothing to do with computers.",
      "תכנות מתואר לעיתים קרובות כמיומנות טכנית, אבל מורים רבים רואים בו אימון בחשיבה בהירה. כדי לגרום למחשב לעשות משהו, צריך לפרק בעיה לצעדים קטנים ולנסח כל אחד במדויק. תלמידים שלומדים את המשמעת הזאת מגלים לעיתים קרובות שהיא עוזרת להם במקצועות שנראים כאילו אין להם קשר למחשבים.",
      [["precisely", "adverb", "בדיוק", "State it precisely.", "במדויק"], ["steps", "noun", "שלבים", "Follow the steps.", "צעדים"]],
      [["What do many teachers see programming as?", "מה מורים רבים רואים בתכנות?", ["Training in clear thinking", "A game", "A job only", "A hobby"], ["אימון בחשיבה בהירה", "משחק", "רק עבודה", "תחביב"], "כתוב 'training in clear thinking'."], ["What must one do to make a computer act?", "מה צריך לעשות כדי שמחשב יפעל?", ["Break a problem into small steps", "Shout", "Wait", "Draw"], ["לפרק בעיה לצעדים קטנים", "לצעוק", "לחכות", "לצייר"], "כתוב 'break a problem into small steps'."]],
    ),
    R(
      "The First Photograph (התצלום הראשון)",
      "The earliest surviving photograph required an exposure of many hours, and the image shows only the blurred rooftops outside a window. Today, a phone captures a sharp picture in a fraction of a second. The long road between these two moments reminds us that every ordinary technology begins as a clumsy experiment.",
      "התצלום הראשון ששרד דרש חשיפה של שעות רבות, והתמונה מראה רק גגות מטושטשים מחוץ לחלון. כיום טלפון לוכד תמונה חדה בשבריר שנייה. הדרך הארוכה בין שני הרגעים האלה מזכירה לנו שכל טכנולוגיה רגילה מתחילה כניסוי מגושם.",
      [["exposure", "noun", "הזמן שבו הסרט נחשף לאור", "A long exposure.", "חשיפה"], ["clumsy", "adjective", "לא נוח או לא מיומן", "A clumsy attempt.", "מגושם"]],
      [["How long did early exposure take?", "כמה זמן נמשכה החשיפה המוקדמת?", ["Many hours", "A second", "A minute", "A day exactly"], ["שעות רבות", "שנייה", "דקה", "יום בדיוק"], "כתוב 'many hours'."], ["What does the long road remind us?", "מה הדרך הארוכה מזכירה?", ["Technologies begin as clumsy experiments", "Phones are cheap", "Pictures are old", "Time is money"], ["טכנולוגיות מתחילות כניסויים מגושמים", "טלפונים זולים", "תמונות ישנות", "זמן הוא כסף"], "כתוב 'clumsy experiment'."]],
    ),
    R(
      "Wearable Health Devices (מכשירי בריאות לבישים)",
      "Watches and bracelets can now measure heart rate, sleep and daily steps. Users gain a clearer picture of their habits, and in some cases an early warning of a medical problem. Yet doctors caution that numbers without context can cause needless worry, and that no device can replace a proper examination.",
      "שעונים וצמידים יכולים כעת למדוד דופק, שינה וצעדים יומיים. משתמשים מקבלים תמונה ברורה יותר של הרגליהם, ובמקרים מסוימים אזהרה מוקדמת מבעיה רפואית. עם זאת, רופאים מזהירים שמספרים בלי הקשר יכולים לגרום לדאגה מיותרת, ושאף מכשיר לא יכול להחליף בדיקה נאותה.",
      [["bracelets", "noun", "תכשיט על פרק היד", "She wore a bracelet.", "צמידים"], ["examination", "noun", "בדיקה", "A medical examination.", "בדיקה"]],
      [["What can watches measure?", "מה שעונים יכולים למדוד?", ["Heart rate and sleep", "Weather", "Money", "Speed of cars"], ["דופק ושינה", "מזג אוויר", "כסף", "מהירות רכבים"], "כתוב 'heart rate, sleep'."], ["What do doctors caution about?", "מפני מה רופאים מזהירים?", ["Numbers can cause needless worry", "Watches are bad", "Sleep is bad", "Steps are dangerous"], ["מספרים יכולים לגרום דאגה מיותרת", "שעונים רעים", "שינה רעה", "צעדים מסוכנים"], "כתוב 'needless worry'."]],
    ),
    R(
      "Cities of the Future (ערי העתיד)",
      "Planners imagine cities in which sensors monitor traffic, water and energy, adjusting supply automatically. Such systems could save resources and reduce delays. Yet residents must also ask who owns the data being collected, and whether constant observation is a fair price for efficiency. A truly smart city, some argue, is one that protects both convenience and freedom.",
      "מתכננים מדמיינים ערים שבהן חיישנים מנטרים תנועה, מים ואנרגיה, ומתאימים את האספקה באופן אוטומטי. מערכות כאלה יכולות לחסוך משאבים ולהפחית עיכובים. ובכל זאת תושבים צריכים גם לשאול מי הבעלים של הנתונים שנאספים, והאם מעקב מתמיד הוא מחיר הוגן ליעילות. עיר חכמה באמת, לטענת חלקם, היא זו שמגינה גם על נוחות וגם על חירות.",
      [["sensors", "noun", "מכשירים שמזהים דברים", "Sensors detect heat.", "חיישנים"], ["efficiency", "noun", "עבודה בלי בזבוז", "Efficiency saves money.", "יעילות"]],
      [["What do sensors monitor?", "מה חיישנים מנטרים?", ["Traffic, water and energy", "Music", "Clothes", "Food"], ["תנועה, מים ואנרגיה", "מוזיקה", "בגדים", "אוכל"], "כתוב 'traffic, water and energy'."], ["What must residents ask?", "מה תושבים צריכים לשאול?", ["Who owns the data", "How tall the buildings are", "What the weather is", "How many trees"], ["מי הבעלים של הנתונים", "מה גובה הבניינים", "מה מזג האוויר", "כמה עצים"], "כתוב 'who owns the data'."]],
    ),
  ],
};

export const MORE_LISTENINGS33 = {
  C1: [
    L(
      "Welcome to our workshop on digital safety. The first rule is simple: never click a link in an email unless you are certain who sent it. Criminals often copy the look of a bank or a shop, hoping that you will type in your details. If you are unsure, close the message and visit the official website directly.",
      "ברוכים הבאים לסדנה שלנו על בטיחות דיגיטלית. הכלל הראשון פשוט: לעולם אל תלחצו על קישור במייל אלא אם אתם בטוחים מי שלח אותו. פושעים מעתיקים לעיתים קרובות את המראה של בנק או חנות, בתקווה שתקלידו את הפרטים שלכם. אם אתם לא בטוחים, סגרו את ההודעה ובקרו באתר הרשמי ישירות.",
      [["What is the first rule?", "מהו הכלל הראשון?", ["Do not click unknown links", "Use short passwords", "Open all emails", "Share details"], ["לא ללחוץ על קישורים לא ידועים", "סיסמאות קצרות", "לפתוח כל מייל", "לשתף פרטים"], "נאמר 'never click a link'."], ["What should you do if unsure?", "מה לעשות אם לא בטוחים?", ["Visit the official website", "Reply", "Forward it", "Wait a week"], ["לבקר באתר הרשמי", "להשיב", "להעביר", "לחכות שבוע"], "נאמר 'visit the official website'."]],
    ),
    L(
      "I remember buying my first computer. It cost a month's salary, it was as heavy as a suitcase, and it took five minutes to start. Yet I loved it. Today my phone is a thousand times more powerful, and I sometimes forget how amazing that is. We adapt so quickly that we rarely stop to notice.",
      "אני זוכר שקניתי את המחשב הראשון שלי. הוא עלה משכורת חודש, היה כבד כמו מזוודה ולקח חמש דקות להידלק. ובכל זאת אהבתי אותו. כיום הטלפון שלי חזק פי אלף, ולפעמים אני שוכח כמה זה מדהים. אנחנו מסתגלים כל כך מהר שלעיתים רחוקות אנחנו עוצרים לשים לב.",
      [["How much did the first computer cost?", "כמה עלה המחשב?", ["A month's salary", "A day's pay", "Nothing", "A year's pay"], ["משכורת חודש", "שכר יום", "כלום", "שכר שנה"], "נאמר 'a month's salary'."], ["What does he say about adapting?", "מה הוא אומר על הסתגלות?", ["We adapt very quickly", "We never adapt", "We adapt slowly", "We hate change"], ["אנחנו מסתגלים מהר", "אנחנו אף פעם לא מסתגלים", "אנחנו מסתגלים לאט", "שונאים שינוי"], "נאמר 'adapt so quickly'."]],
    ),
    L(
      "Good morning. This announcement concerns the planned maintenance of our online services. On Saturday night, between eleven and three, the website and the mobile app will be unavailable. We recommend completing any urgent payments before then. We apologize for the inconvenience and thank you for your understanding.",
      "בוקר טוב. ההודעה הזאת נוגעת לתחזוקה המתוכננת של השירותים המקוונים שלנו. במוצאי שבת, בין אחת עשרה לשלוש, האתר והאפליקציה לא יהיו זמינים. אנו ממליצים להשלים תשלומים דחופים לפני כן. אנו מתנצלים על אי הנוחות ומודים לכם על ההבנה.",
      [["When will the services be unavailable?", "מתי השירותים לא זמינים?", ["Saturday night", "Monday", "Friday morning", "Sunday noon"], ["מוצאי שבת", "יום שני", "שישי בבוקר", "ראשון בצהריים"], "נאמר 'Saturday night'."], ["What do they recommend?", "מה ממליצים?", ["Completing urgent payments beforehand", "Calling", "Deleting the app", "Waiting"], ["להשלים תשלומים דחופים קודם", "להתקשר", "למחוק את האפליקציה", "לחכות"], "נאמר 'completing any urgent payments'."]],
    ),
    L(
      "Our guest is a researcher who studies how people use social media. She found that those who scroll for hours without posting or commenting tend to feel worse afterward, while those who actively talk with friends feel better. In other words, the problem may not be the technology itself, but the way we choose to use it.",
      "האורחת שלנו היא חוקרת שחוקרת איך אנשים משתמשים ברשתות חברתיות. היא מצאה שמי שגולל שעות בלי לפרסם או להגיב נוטה להרגיש גרוע יותר אחר כך, ואילו מי שמשוחח באופן פעיל עם חברים מרגיש טוב יותר. במילים אחרות, הבעיה אולי אינה הטכנולוגיה עצמה אלא האופן שבו אנחנו בוחרים להשתמש בה.",
      [["Who feels worse?", "מי מרגיש גרוע יותר?", ["Those who scroll passively", "Those who talk with friends", "Those who sleep", "Those who read"], ["מי שגולל באופן פסיבי", "מי שמשוחח עם חברים", "מי שישן", "מי שקורא"], "נאמר 'scroll for hours'."], ["What may be the problem?", "מה עשויה להיות הבעיה?", ["How we use the technology", "The technology itself", "The price", "The phone"], ["איך משתמשים בטכנולוגיה", "הטכנולוגיה עצמה", "המחיר", "הטלפון"], "נאמר 'the way we choose to use it'."]],
    ),
    L(
      "Hello, and thank you for calling technical support. Please have your account number ready. If your problem is a slow connection, try switching your router off for thirty seconds and then back on. If the problem continues, press one to speak to an advisor. Our lines are very busy, so your call may take a few minutes.",
      "שלום, ותודה שהתקשרתם לתמיכה טכנית. אנא הכינו את מספר החשבון שלכם. אם הבעיה שלכם היא חיבור איטי, נסו לכבות את הנתב לשלושים שניות ואז להדליק שוב. אם הבעיה נמשכת, הקישו אחת כדי לדבר עם נציג. הקווים שלנו עמוסים מאוד, ולכן השיחה שלכם עשויה לקחת כמה דקות.",
      [["What should you try for a slow connection?", "מה לנסות לחיבור איטי?", ["Switch the router off and on", "Buy a new one", "Call the police", "Move to a new home"], ["לכבות ולהדליק את הנתב", "לקנות חדש", "להתקשר למשטרה", "לעבור דירה"], "נאמר 'switching your router off'."], ["What do you press for an advisor?", "מה להקיש כדי לדבר עם נציג?", ["One", "Two", "Zero", "Nine"], ["אחת", "שתיים", "אפס", "תשע"], "נאמר 'press one'."]],
    ),
    L(
      "I teach in a school where every student has a tablet. At first, I worried that the screens would distract them. In practice, I found that the tablets are excellent for research and creative projects, but that handwritten notes still help memory. So now we use both: tablets for exploring, notebooks for thinking.",
      "אני מלמד בבית ספר שבו לכל תלמיד יש טאבלט. בהתחלה חששתי שהמסכים יסיחו את דעתם. בפועל גיליתי שהטאבלטים מצוינים למחקר ולפרויקטים יצירתיים, אבל שרשימות בכתב יד עדיין עוזרות לזיכרון. אז עכשיו אנחנו משתמשים בשניהם: טאבלטים לחקירה, מחברות לחשיבה.",
      [["What are tablets excellent for?", "למה טאבלטים מצוינים?", ["Research and creative projects", "Sleeping", "Cooking", "Sports"], ["מחקר ופרויקטים יצירתיים", "שינה", "בישול", "ספורט"], "נאמר 'research and creative projects'."], ["What still helps memory?", "מה עדיין עוזר לזיכרון?", ["Handwritten notes", "Videos", "Music", "Games"], ["רשימות בכתב יד", "סרטונים", "מוזיקה", "משחקים"], "נאמר 'handwritten notes'."]],
    ),
    L(
      "In this talk, I want to describe how a small team built an app to help farmers. The app uses photographs of leaves to identify plant diseases, then suggests treatments. In a trial, farmers who used it saved a significant part of their harvest. What impressed the team most was how quickly the farmers suggested improvements.",
      "בהרצאה הזאת אני רוצה לתאר איך צוות קטן בנה אפליקציה שעוזרת לחקלאים. האפליקציה משתמשת בתצלומי עלים כדי לזהות מחלות צמחים, ואז מציעה טיפולים. בניסוי חקלאים שהשתמשו בה הצילו חלק משמעותי מהיבול שלהם. מה שהרשים את הצוות יותר מכול היה כמה מהר החקלאים הציעו להם שיפורים.",
      [["What does the app identify?", "מה האפליקציה מזהה?", ["Plant diseases", "Weather", "Insects", "Prices"], ["מחלות צמחים", "מזג אוויר", "חרקים", "מחירים"], "נאמר 'identify plant diseases'."], ["What impressed the team?", "מה הרשים את הצוות?", ["Farmers quickly suggested improvements", "The price", "The size", "The speed of trains"], ["החקלאים הציעו שיפורים במהירות", "המחיר", "הגודל", "מהירות רכבות"], "נאמר 'how quickly the farmers suggested improvements'."]],
    ),
    L(
      "Attention, please. The library's computers will be updated this afternoon, so they will not be available between two and five o'clock. Visitors who need to print documents may use the machine on the first floor. The wireless network will remain open throughout the day for those who bring their own devices.",
      "שימו לב, בבקשה. מחשבי הספרייה יעודכנו היום אחר הצהריים, ולכן לא יהיו זמינים בין שתיים לחמש. מבקרים שצריכים להדפיס מסמכים יכולים להשתמש במכונה בקומה הראשונה. הרשת האלחוטית תישאר פתוחה לאורך כל היום למי שמביא מכשירים משלו.",
      [["When are the computers unavailable?", "מתי המחשבים לא זמינים?", ["Between two and five", "All day", "Tonight", "Tomorrow"], ["בין שתיים לחמש", "כל היום", "הלילה", "מחר"], "נאמר 'between two and five'."], ["Where can people print?", "איפה אפשר להדפיס?", ["On the first floor", "At the door", "In the garden", "Upstairs only"], ["בקומה הראשונה", "בכניסה", "בגינה", "רק למעלה"], "נאמר 'first floor'."]],
    ),
    L(
      "Many of us worry that robots will take our jobs, but I want to offer a different view. In the last fifty years, machines have removed many tedious tasks and created entirely new professions. The key is education: if workers can keep learning, they will move into roles that require creativity and care, which are very difficult to automate.",
      "רבים מאיתנו חוששים שרובוטים ייקחו את עבודתנו, אבל אני רוצה להציע השקפה אחרת. בחמישים השנים האחרונות מכונות הסירו משימות מייגעות רבות ויצרו מקצועות חדשים לגמרי. המפתח הוא חינוך: אם עובדים יוכלו להמשיך ללמוד, הם יעברו לתפקידים שדורשים יצירתיות ואכפתיות, שקשה מאוד להפוך לאוטומטיים.",
      [["What have machines removed?", "מה מכונות הסירו?", ["Tedious tasks", "All jobs", "Schools", "Money"], ["משימות מייגעות", "כל העבודות", "בתי ספר", "כסף"], "נאמר 'tedious tasks'."], ["What is the key?", "מה המפתח?", ["Education", "Luck", "Money", "Speed"], ["חינוך", "מזל", "כסף", "מהירות"], "נאמר 'the key is education'."]],
    ),
    L(
      "When I first started using a smartwatch, I checked it constantly. Within a month, I noticed I was more anxious, not less, because every number seemed to demand a reaction. So I changed the settings: no alerts, one summary each evening. The device became a quiet assistant rather than a nervous companion.",
      "כשהתחלתי להשתמש בשעון חכם, בדקתי אותו כל הזמן. תוך חודש שמתי לב שאני חרד יותר, לא פחות, כי כל מספר נראה כאילו דרש תגובה. אז שיניתי את ההגדרות: בלי התראות, סיכום אחד בכל ערב. המכשיר נעשה עוזר שקט ולא בן לוויה עצבני.",
      [["What did he notice after a month?", "במה הבחין אחרי חודש?", ["He was more anxious", "He was calmer", "He was fitter", "He was richer"], ["הוא היה חרד יותר", "רגוע יותר", "בכושר יותר", "עשיר יותר"], "נאמר 'more anxious'."], ["What did he change?", "מה שינה?", ["Turned off alerts", "Bought a new watch", "Stopped sleeping", "Moved to a new home"], ["כיבה התראות", "קנה שעון חדש", "הפסיק לישון", "עבר דירה"], "נאמר 'no alerts'."]],
    ),
    L(
      "This week's science report concerns a new kind of battery that can charge in minutes and last for ten years. The researchers say the secret is a thin layer of special material that prevents damage during charging. If the results are confirmed, electric cars and phones could become cheaper and easier to use.",
      "כתבת המדע השבוע עוסק בסוג חדש של סוללה שיכולה להיטען בדקות ולהחזיק עשר שנים. החוקרים אומרים שהסוד הוא שכבה דקה של חומר מיוחד שמונעת נזק בזמן הטעינה. אם התוצאות יאושרו, מכוניות חשמליות וטלפונים עשויים להיעשות זולים וקלים יותר לשימוש.",
      [["How fast can the battery charge?", "כמה מהר הסוללה נטענת?", ["In minutes", "In days", "In weeks", "In hours only"], ["בדקות", "בימים", "בשבועות", "רק בשעות"], "נאמר 'charge in minutes'."], ["What could become cheaper?", "מה עשוי להיות זול יותר?", ["Electric cars and phones", "Houses", "Food", "Clothes"], ["מכוניות חשמליות וטלפונים", "בתים", "אוכל", "בגדים"], "נאמר 'electric cars and phones'."]],
    ),
    L(
      "I want to say a word in defense of boredom. When we are bored, the mind begins to wander, and wandering often leads to new ideas. Constant entertainment, by contrast, leaves no room for such thoughts. So the next time you stand in line, try putting your phone away. You might be surprised by what occurs to you.",
      "אני רוצה לומר מילה להגנת השעמום. כשמשעמם לנו, המוח מתחיל לנדוד, ונדודים מובילים לעיתים קרובות לרעיונות חדשים. בידור מתמיד, לעומת זאת, לא משאיר מקום למחשבות כאלה. אז בפעם הבאה שאתם עומדים בתור, נסו להניח את הטלפון. אולי תופתעו ממה שעולה בדעתכם.",
      [["What happens when we are bored?", "מה קורה כשמשעמם?", ["The mind wanders", "We sleep", "We eat", "We work"], ["המוח נודד", "ישנים", "אוכלים", "עובדים"], "נאמר 'the mind begins to wander'."], ["What does the speaker suggest?", "מה הדובר מציע?", ["Put your phone away in line", "Buy a phone", "Call a friend", "Take photos"], ["להניח את הטלפון בתור", "לקנות טלפון", "להתקשר לחבר", "לצלם"], "נאמר 'putting your phone away'."]],
    ),
    L(
      "Today I will explain how a search engine works. First, a program visits billions of pages and records what each one contains. When you type a question, the engine compares your words with that record and ranks the pages it considers most useful. Different engines use different methods for ranking, which is why their results can differ.",
      "היום אסביר איך מנוע חיפוש עובד. קודם תוכנה מבקרת במיליארדי עמודים ורושמת מה כל אחד מכיל. כשאתם מקלידים שאלה, המנוע משווה את המילים שלכם לרישום הזה ומדרג את העמודים שהוא רואה כמועילים ביותר. מנועים שונים משתמשים בשיטות שונות לדירוג, ולכן התוצאות שלהם יכולות להיות שונות.",
      [["What does the program record?", "מה התוכנה רושמת?", ["What each page contains", "Who visits", "Prices", "Weather"], ["מה כל עמוד מכיל", "מי מבקר", "מחירים", "מזג אוויר"], "נאמר 'what each one contains'."], ["Why can results differ?", "למה תוצאות שונות?", ["Different ranking methods", "Different weather", "Different computers", "Different prices"], ["שיטות דירוג שונות", "מזג אוויר שונה", "מחשבים שונים", "מחירים שונים"], "נאמר 'different methods for ranking'."]],
    ),
    L(
      "My grandfather refused to use a cell phone for years. He said that conversations ought to take place in person. Then, he moved to another country, and the only way to hear his grandchildren's voices was through a screen. Now he video calls them every Sunday, and he is the first to remind us if we forget.",
      "סבי סירב להשתמש בטלפון נייד שנים. הוא אמר ששיחות צריכות להתקיים פנים אל פנים. אז הוא עבר למדינה אחרת, והדרך היחידה לשמוע את קולות נכדיו הייתה דרך מסך. כעת הוא מתקשר אליהם בווידאו בכל יום ראשון, והוא הראשון להזכיר לנו אם שכחנו.",
      [["What did the grandfather refuse?", "ממה סבא סירב?", ["To use a cell phone", "To travel", "To eat", "To work"], ["להשתמש בטלפון נייד", "לנסוע", "לאכול", "לעבוד"], "נאמר 'refused to use a cell phone'."], ["How often does he call?", "באיזו תדירות מתקשר?", ["Every Sunday", "Every day", "Once a year", "Never"], ["כל יום ראשון", "כל יום", "פעם בשנה", "אף פעם"], "נאמר 'every Sunday'."]],
    ),
    L(
      "In the news today, a company has announced a drone service for delivering medicine to remote villages. A journey that once took a whole day by road will now take twenty minutes by air. Health officials have welcomed the idea, although they warn that drones cannot replace the need for local doctors and clinics.",
      "בחדשות היום חברה הודיעה על שירות רחפנים להובלת תרופות לכפרים מרוחקים. מסע שפעם לקח יום שלם בכביש ייקח כעת עשרים דקות באוויר. פקידי בריאות בירכו על הרעיון, אף שהם מזהירים שרחפנים אינם יכולים להחליף את הצורך ברופאים ובמרפאות מקומיים.",
      [["What will drones deliver?", "מה רחפנים יובילו?", ["Medicine", "Food", "Letters", "Water"], ["תרופות", "אוכל", "מכתבים", "מים"], "נאמר 'delivering medicine'."], ["What do officials warn?", "ממה פקידים מזהירים?", ["Drones cannot replace local doctors", "Drones are loud", "Drones are slow", "Drones are rare"], ["רחפנים לא יכולים להחליף רופאים מקומיים", "הרחפנים רועשים", "הרחפנים איטיים", "הרחפנים נדירים"], "נאמר 'cannot replace... local doctors'."]],
    ),
    L(
      "Our next speaker believes that every child should learn how computers work, just as they learn how plants grow. She argues that those who understand technology are less likely to be fooled by it. Her classes teach children to build simple programs, and the students, she says, often explain their ideas more clearly than adults do.",
      "הדוברת הבאה שלנו מאמינה שכל ילד צריך ללמוד איך מחשבים עובדים, בדיוק כמו שהם לומדים איך צמחים גדלים. היא טוענת שמי שמבין טכנולוגיה סביר פחות שאפשר יהיה להטעות אותו בעזרתה. השיעורים שלה מלמדים ילדים לבנות תוכנות פשוטות, והתלמידים, היא אומרת, מסבירים לעיתים קרובות את רעיונותיהם בצורה ברורה יותר ממבוגרים.",
      [["What does she believe?", "במה היא מאמינה?", ["Every child should learn how computers work", "Computers are bad", "Plants are better", "Children should not study"], ["כל ילד צריך ללמוד איך מחשבים עובדים", "המחשבים הם דבר רע", "הצמחים טובים יותר", "ילדים לא צריכים ללמוד"], "נאמר 'every child should learn'."], ["What do students build?", "מה התלמידים בונים?", ["Simple programs", "Houses", "Cars", "Robots only"], ["תוכנות פשוטות", "בתים", "מכוניות", "רק רובוטים"], "נאמר 'simple programs'."]],
    ),
    L(
      "When the power went out last winter, our neighborhood was dark for two days. At first, everyone was annoyed, but then something wonderful happened. People came out of their houses, shared candles and cooked together on a single stove. When the electricity returned, several families said they almost missed those evenings.",
      "כשהחשמל נפל בחורף שעבר, השכונה שלנו הייתה חשוכה יומיים. בהתחלה כולם התעצבנו, אבל אז קרה משהו נפלא. אנשים יצאו מבתיהם, חלקו נרות ובישלו יחד על כירה אחת. כשהחשמל חזר, כמה משפחות אמרו שכמעט התגעגעו לערבים ההם.",
      [["How long was the power out?", "כמה זמן לא היה חשמל?", ["Two days", "One hour", "A week", "A month"], ["יומיים", "שעה", "שבוע", "חודש"], "נאמר 'two days'."], ["What did people do?", "מה אנשים עשו?", ["Shared candles and cooked together", "Left the city", "Slept", "Complained only"], ["חלקו נרות ובישלו יחד", "עזבו את העיר", "ישנו", "רק התלוננו"], "נאמר 'shared candles'."]],
    ),
    L(
      "To conclude, let me offer three principles for living with technology. First, choose tools that serve your goals, rather than goals that serve your tools. Second, protect time away from screens, because attention is limited. Third, remember that behind every device are people, and that kindness online matters just as much as kindness in person.",
      "לסיום, תנו לי להציע שלושה עקרונות לחיים עם טכנולוגיה. ראשית, בחרו כלים שישרתו את מטרותיכם, ולא מטרות שישרתו את הכלים שלכם. שנית, שמרו על זמן הרחק ממסכים, כי הקשב מוגבל. שלישית, זכרו שמאחורי כל מכשיר יש אנשים, ואדיבות ברשת חשובה בדיוק כמו אדיבות פנים אל פנים.",
      [["How many principles are offered?", "כמה עקרונות?", ["Three", "Two", "Five", "Ten"], ["שלושה", "שניים", "חמישה", "עשרה"], "נאמר 'three principles'."], ["What is limited?", "מה מוגבל?", ["Attention", "Time to sleep", "Money", "Screens"], ["קשב", "זמן שינה", "כסף", "מסכים"], "נאמר 'attention is limited'."]],
    ),
  ],
};
