// Round 28 of additional Reading and Listening content — B2, batch 6 (26 + 28).
//
// Continues the B2 pools. Same shape as
// the B1 rounds. Themes: nature, health, work and money. `node scripts/check-curated.mjs B2`
// verifies the app's gate lets each item through.

const Q = ([question, questionHe, options, optionsHe, explanation]) => ({ question, questionHe, options, optionsHe, correctIndex: 0, explanation });
const R = (title, text, textHe, glossary, questions) => ({
  title,
  text,
  textHe,
  glossary: glossary.map(([word, partOfSpeech, definition, example, translation]) => ({ word, partOfSpeech, definition, example, translation })),
  questions: questions.map(Q),
});
const L = (transcript, transcriptHe, questions) => ({ transcript, transcriptHe, questions: questions.map(Q) });

export const MORE_READINGS28 = {
  B2: [
    R(
      "The Forest That Returned (היער שחזר)",
      "Fifty years ago, a hillside was cut bare for firewood, and the soil washed away in every storm. Villagers began planting small trees, one by one. Today, the hill is green again, springs have returned, and birds nest in the branches. The villagers say that patience, not money, was the most important tool.",
      "לפני חמישים שנה כרתו את כל העצים על גבעה אחת לצורך הסקה, והאדמה נשטפה בכל סערה. תושבי הכפר התחילו לשתול עצים קטנים, אחד אחד. היום הגבעה ירוקה שוב, מעיינות חזרו וציפורים מקננות בענפים. התושבים אומרים שסבלנות, לא כסף, הייתה הכלי החשוב ביותר.",
      [["firewood", "noun", "עץ ששורפים לחימום", "We collected firewood.", "עצי הסקה"], ["spring", "noun", "מקום שבו מים יוצאים מהאדמה", "A spring flows from the rock.", "מעיין"]],
      [["Why was the hill bare?", "למה הגבעה הייתה חשופה?", ["Trees were cut for firewood", "A fire", "A flood", "A war"], ["כרתו עצים להסקה", "שריפה", "שיטפון", "מלחמה"], "כתוב 'cut bare for firewood'."], ["What returned?", "מה חזר?", ["Springs and birds", "Cars", "Shops", "Snow"], ["מעיינות וציפורים", "מכוניות", "חנויות", "שלג"], "כתוב 'springs have returned'."]],
    ),
    R(
      "Dr. Lev's Method (השיטה של ד״ר לב)",
      "Patients often said that Dr. Lev was not the quickest doctor, but he was the only one who listened. He let people finish their sentences and asked about their lives, not only their pains. Research supports his method: doctors who listen carefully find the cause of problems more often, and their patients follow the treatment more faithfully.",
      "מטופלים אמרו לעיתים קרובות שד״ר לב אינו הרופא המהיר ביותר, אבל הוא היחיד שהקשיב. הוא נתן לאנשים לסיים את המשפטים שלהם ושאל על חייהם, לא רק על הכאבים. מחקרים תומכים בשיטה שלו: רופאים שמקשיבים היטב מוצאים את סיבת הבעיות לעיתים קרובות יותר, והמטופלים שלהם ממלאים אחר הטיפול בנאמנות רבה יותר.",
      [["patient", "noun", "אדם שמקבל טיפול רפואי", "The patient is waiting.", "מטופל"], ["treatment", "noun", "טיפול לרפא מחלה", "The treatment worked.", "טיפול"]],
      [["What made Dr. Lev special?", "מה הפך את ד״ר לב למיוחד?", ["He listened", "He was fast", "He was cheap", "He was young"], ["הוא הקשיב", "הוא היה מהיר", "הוא היה זול", "הוא היה צעיר"], "כתוב 'the only one who listened'."], ["What do such doctors find more often?", "מה רופאים כאלה מוצאים לעיתים קרובות יותר?", ["The cause of problems", "Money", "Mistakes", "Friends"], ["את סיבת הבעיות", "כסף", "טעויות", "חברים"], "כתוב 'find the cause of problems'."]],
    ),
    R(
      "Saving Money the Slow Way (חיסכון בדרך האיטית)",
      "Many people dream of saving a large amount at once, but experts suggest a different path: put aside a small sum every month and forget about it. Over ten years, the habit grows into a surprising amount. The secret is not earning more, but making saving automatic so that no decision is required.",
      "אנשים רבים חולמים לחסוך סכום גדול בבת אחת, אבל מומחים מציעים דרך אחרת: להפריש סכום קטן מדי חודש ולשכוח ממנו. במשך עשר שנים ההרגל גדל לסכום מפתיע. הסוד אינו להרוויח יותר אלא להפוך את החיסכון לאוטומטי כך שלא נדרשת החלטה.",
      [["save", "verb", "לא להוציא כסף", "I save money every month.", "לחסוך"], ["automatic", "adjective", "קורה בלי מחשבה", "The door is automatic.", "אוטומטי"]],
      [["What do experts suggest?", "מה מומחים מציעים?", ["Save a little every month", "Save once", "Borrow", "Spend more"], ["לחסוך מעט כל חודש", "לחסוך פעם אחת", "ללוות", "להוציא יותר"], "כתוב 'a small sum every month'."], ["What is the secret?", "מהו הסוד?", ["Making saving automatic", "Earning more", "Spending less", "Winning money"], ["להפוך חיסכון לאוטומטי", "להרוויח יותר", "להוציא פחות", "לזכות בכסף"], "כתוב 'making saving automatic'."]],
    ),
    R(
      "The Bee Crisis (משבר הדבורים)",
      "Across the world, bee populations are falling. Scientists blame pesticides, loss of flowers and new diseases. This matters because bees pollinate a large part of the food we eat. Without them, fruits, nuts and many vegetables would become rare and expensive. Some cities have started planting wild flowers along roads to help.",
      "ברחבי העולם אוכלוסיות הדבורים יורדות. מדענים מאשימים חומרי הדברה, אובדן פרחים ומחלות חדשות. זה חשוב כי דבורים מאביקות חלק גדול מהמזון שאנחנו אוכלים. בלעדיהן פירות, אגוזים וירקות רבים יהפכו לנדירים ויקרים. כמה ערים התחילו לשתול פרחי בר לאורך כבישים כדי לעזור.",
      [["pesticide", "noun", "חומר שהורג חרקים", "Farmers use pesticides.", "חומר הדברה"], ["pollinate", "verb", "להעביר אבקה בין פרחים", "Bees pollinate flowers.", "להאביק"]],
      [["What do scientists blame?", "את מה מדענים מאשימים?", ["Pesticides and lost flowers", "Cold weather", "Cars", "Fish"], ["חומרי הדברה ואובדן פרחים", "קור", "מכוניות", "דגים"], "כתוב 'pesticides, loss of flowers'."], ["What have cities started?", "מה ערים התחילו?", ["Planting wild flowers", "Building roads", "Selling honey", "Closing parks"], ["לשתול פרחי בר", "לבנות כבישים", "למכור דבש", "לסגור פארקים"], "כתוב 'planting wild flowers'."]],
    ),
    R(
      "The Value of a Good Night's Sleep (ערכה של שנת לילה טובה)",
      "Sleep is not a luxury. During the night, the brain cleans itself and stores the memories of the day. People who sleep less than six hours regularly are more likely to become ill and to make mistakes at work. A dark, quiet and cool bedroom, and a fixed bedtime, are among the simplest ways to improve sleep.",
      "שינה אינה מותרות. במהלך הלילה המוח מנקה את עצמו ומאחסן את זיכרונות היום. אנשים שישנים פחות משש שעות באופן קבוע נוטים יותר לחלות ולעשות טעויות בעבודה. חדר שינה חשוך, שקט וקריר, ושעת שינה קבועה, הם מהדרכים הפשוטות ביותר לשפר שינה.",
      [["luxury", "noun", "דבר יקר שלא חייבים", "A big car is a luxury.", "מותרות"], ["fixed", "adjective", "לא משתנה", "We have a fixed time.", "קבוע"]],
      [["What does the brain do at night?", "מה המוח עושה בלילה?", ["Cleans itself and stores memories", "Stops", "Grows", "Dreams only"], ["מנקה את עצמו ומאחסן זיכרונות", "עוצר", "גדל", "חולם בלבד"], "כתוב 'cleans itself and stores'."], ["What helps sleep?", "מה עוזר לשינה?", ["A dark, cool room", "Coffee", "Bright light", "Loud music"], ["חדר חשוך וקריר", "קפה", "אור בהיר", "מוזיקה חזקה"], "כתוב 'dark, quiet and cool'."]],
    ),
    R(
      "A Job Interview Gone Wrong (ראיון עבודה שהשתבש)",
      "Rina arrived at the interview ten minutes late, with a stain on her shirt and a phone that would not stop ringing. She apologized and, instead of hiding the mess, explained that her morning had been terrible. The manager laughed and said that honesty was exactly what the company needed. She got the job.",
      "רינה הגיעה לראיון עשר דקות באיחור, עם כתם על החולצה וטלפון שלא הפסיק לצלצל. היא התנצלה ובמקום להסתיר את הבלגן הסבירה שהבוקר שלה היה נורא. המנהל צחק ואמר שכנות היא בדיוק מה שהחברה צריכה. היא קיבלה את העבודה.",
      [["stain", "noun", "כתם", "There is a stain on the table.", "כתם"], ["apologize", "verb", "להגיד סליחה", "He apologized for the delay.", "להתנצל"]],
      [["How late was Rina?", "בכמה איחרה רינה?", ["Ten minutes", "An hour", "A day", "A minute"], ["עשר דקות", "שעה", "יום", "דקה"], "כתוב 'ten minutes late'."], ["What did the manager value?", "מה המנהל העריך?", ["Honesty", "Speed", "Clothes", "Money"], ["כנות", "מהירות", "בגדים", "כסף"], "כתוב 'honesty'."]],
    ),
    R(
      "The Rise of Working from Home (עלייתה של עבודה מהבית)",
      "In recent years, millions of people have started working from home. They save time on travel and enjoy more flexibility, but some feel lonely and find it hard to separate work from rest. Many companies now choose a middle path: two or three days in the office, and the rest at home.",
      "בשנים האחרונות מיליוני אנשים התחילו לעבוד מהבית. הם חוסכים זמן נסיעה ונהנים מגמישות רבה יותר, אבל חלקם מרגישים בדידות וקשה להם להפריד בין עבודה למנוחה. חברות רבות בוחרות כעת בדרך האמצע: שניים או שלושה ימים במשרד, והשאר בבית.",
      [["flexibility", "noun", "יכולת להשתנות", "The job offers flexibility.", "גמישות"], ["lonely", "adjective", "מרגיש בלי אנשים", "She felt lonely.", "בודד"]],
      [["What do workers save?", "מה עובדים חוסכים?", ["Travel time", "Money only", "Food", "Space"], ["זמן נסיעה", "כסף בלבד", "אוכל", "מקום"], "כתוב 'save time on travel'."], ["What do many companies choose?", "מה חברות רבות בוחרות?", ["Two or three days in the office", "Only home", "Only office", "Four days"], ["שניים או שלושה ימים במשרד", "רק בבית", "רק במשרד", "ארבעה ימים"], "כתוב 'two or three days in the office'."]],
    ),
    R(
      "The Last Fisherman (הדייג האחרון)",
      "In the old harbor, only one fisherman still goes out every morning in a wooden boat. Younger people left for the city, and big ships catch fish far out at sea. He says that he does not fish for money, but because the sea taught him everything. When he stops, a whole way of life will end.",
      "בנמל הישן רק דייג אחד עדיין יוצא כל בוקר בסירת עץ. צעירים עזבו לעיר, וספינות גדולות תופסות דגים רחוק בלב ים. הוא אומר שהוא לא דג בשביל כסף אלא כי הים לימד אותו הכול. כשיפסיק, דרך חיים שלמה תסתיים.",
      [["harbor", "noun", "מקום שספינות חונות בו", "Boats rest in the harbor.", "נמל"], ["wooden", "adjective", "עשוי עץ", "A wooden chair.", "מעץ"]],
      [["Why did young people leave?", "למה צעירים עזבו?", ["For the city", "For war", "For school only", "For fishing"], ["לעיר", "למלחמה", "ללימודים בלבד", "לדיג"], "כתוב 'left for the city'."], ["Why does he fish?", "למה הוא דג?", ["Because the sea taught him", "For money", "For fame", "For fun"], ["כי הים לימד אותו", "בשביל כסף", "בשביל תהילה", "בשביל כיף"], "כתוב 'the sea taught him everything'."]],
    ),
    R(
      "Why Walking Is Good for You (למה הליכה טובה לך)",
      "Walking costs nothing and needs no equipment, yet it is one of the best forms of exercise. Thirty minutes a day can lower blood pressure, strengthen the heart and improve mood. Many writers and thinkers also claim that their best ideas come while walking, when the mind is free to wander.",
      "הליכה לא עולה כלום ולא דורשת ציוד, ובכל זאת היא מהצורות הטובות ביותר של פעילות גופנית. שלושים דקות ביום יכולות להוריד לחץ דם, לחזק את הלב ולשפר מצב רוח. סופרים והוגים רבים גם טוענים שהרעיונות הטובים ביותר שלהם באים בזמן הליכה, כשהמוח חופשי לשוטט.",
      [["exercise", "noun", "תנועה שעושים כדי לשמור על הבריאות", "Exercise is good for you.", "פעילות גופנית"], ["mood", "noun", "הרגשה כללית", "He is in a good mood.", "מצב רוח"]],
      [["How long should you walk?", "כמה זמן כדאי ללכת?", ["Thirty minutes a day", "Five minutes", "Five hours", "A week"], ["שלושים דקות ביום", "חמש דקות", "חמש שעות", "שבוע"], "כתוב 'thirty minutes a day'."], ["What do thinkers say?", "מה הוגים אומרים?", ["Best ideas come while walking", "They hate walking", "They walk fast", "They run"], ["הרעיונות הטובים ביותר באים בהליכה", "הם שונאים הליכה", "הם הולכים מהר", "הם רצים"], "כתוב 'best ideas come while walking'."]],
    ),
    R(
      "The Inventor's Ten Thousand Ways (עשרת אלפי הדרכים של הממציא)",
      "A well-known inventor once said that he had not failed ten thousand times, but had found ten thousand ways that did not work. This view changes how we see mistakes. Instead of signs of weakness, they become steps toward the answer. Companies that accept mistakes openly tend to be more creative than those that punish them.",
      "ממציא מפורסם אמר פעם שהוא לא נכשל עשרת אלפים פעמים אלא מצא עשרת אלפים דרכים שלא עובדות. התפיסה הזאת משנה את האופן שבו אנחנו רואים טעויות. במקום סימנים לחולשה הן הופכות לצעדים לקראת התשובה. חברות שמקבלות טעויות בגלוי נוטות להיות יצירתיות יותר מאלה שמענישות עליהן.",
      [["weakness", "noun", "חוסר כוח", "Fear is a weakness.", "חולשה"], ["punish", "verb", "לתת עונש", "Do not punish the child.", "להעניש"]],
      [["How did the inventor see failure?", "איך הממציא ראה כישלון?", ["As ways that do not work", "As shame", "As luck", "As the end"], ["כדרכים שלא עובדות", "כבושה", "כמזל", "כסוף"], "כתוב 'ways that did not work'."], ["Which companies are more creative?", "אילו חברות יצירתיות יותר?", ["Those that accept mistakes", "Those that punish", "Big ones", "Old ones"], ["אלה שמקבלות טעויות", "אלה שמענישות", "גדולות", "ישנות"], "כתוב 'accept mistakes openly'."]],
    ),
    R(
      "The Desert Bloom (פריחת המדבר)",
      "Once every few years, heavy rain falls on the desert, and within days, the dry sand is covered with flowers. Seeds that waited quietly for years suddenly wake up. The sight attracts thousands of visitors, who walk carefully so that they do not harm the fragile plants. Then, within weeks, the heat returns and the colors disappear.",
      "פעם בכמה שנים גשם כבד יורד על המדבר, ותוך ימים החול היבש מכוסה בפרחים. זרעים שחיכו בשקט שנים פתאום מתעוררים. המראה מושך אלפי מבקרים, שהולכים בזהירות כדי שלא יפגעו בצמחים השבריריים. אחר כך, תוך שבועות, החום חוזר והצבעים נעלמים.",
      [["fragile", "adjective", "נשבר בקלות", "The glass is fragile.", "שביר"], ["seed", "noun", "חלק קטן שממנו צומח צמח", "Plant the seed.", "זרע"]],
      [["What causes the bloom?", "מה גורם לפריחה?", ["Heavy rain", "Snow", "Wind", "Fire"], ["גשם כבד", "שלג", "רוח", "אש"], "כתוב 'heavy rain falls on the desert'."], ["How long do colors last?", "כמה זמן הצבעים נשארים?", ["A few weeks", "A year", "A day", "Ten years"], ["כמה שבועות", "שנה", "יום", "עשר שנים"], "כתוב 'within weeks... disappear'."]],
    ),
    R(
      "The Art of Negotiation (אמנות המשא ומתן)",
      "A good negotiator does not try to win everything. Instead, they ask questions to understand what the other side truly needs. Often, the two sides want different things, and a solution that satisfies both can be found. The best agreements are those in which nobody feels cheated and everybody leaves with something valuable.",
      "מנהל משא ומתן טוב לא מנסה לנצח בכול. במקום זה הוא שואל שאלות כדי להבין מה הצד השני באמת צריך. לעיתים קרובות שני הצדדים רוצים דברים שונים, ואפשר למצוא פתרון שמספק את שניהם. ההסכמים הטובים ביותר הם אלה שבהם אף אחד לא מרגיש מרומה וכולם יוצאים עם משהו בעל ערך.",
      [["negotiator", "noun", "מי שמדבר כדי להגיע להסכמה", "The negotiator found a deal.", "מנהל משא ומתן"], ["cheated", "adjective", "מרגיש שלא נהגו בו ביושר", "He felt cheated.", "מרומה"]],
      [["What does a good negotiator do?", "מה מנהל משא ומתן טוב עושה?", ["Asks questions", "Wins everything", "Shouts", "Leaves"], ["שואל שאלות", "מנצח בכול", "צועק", "עוזב"], "כתוב 'ask questions'."], ["What is the best agreement?", "מהו ההסכם הטוב ביותר?", ["Nobody feels cheated", "One side wins", "It is fast", "It is cheap"], ["אף אחד לא מרגיש מרומה", "צד אחד מנצח", "הוא מהיר", "הוא זול"], "כתוב 'nobody feels cheated'."]],
    ),
    R(
      "Saving Water at Home (חיסכון במים בבית)",
      "In many regions, fresh water is becoming scarce. Families can help by fixing leaking faucets, taking shorter showers and watering the garden in the evening, when less water evaporates. A single leaking faucet can waste thousands of liters in a year, so a small repair has a surprisingly large effect.",
      "באזורים רבים מים מתוקים הופכים למועטים. משפחות יכולות לעזור על ידי תיקון ברזים דולפים, מקלחות קצרות יותר והשקיית הגינה בערב, כשפחות מים מתאדים. ברז דולף אחד יכול לבזבז אלפי ליטרים בשנה, ולכן לתיקון קטן יש השפעה גדולה בצורה מפתיעה.",
      [["scarce", "adjective", "קיים בכמות קטנה", "Water is scarce here.", "מועט"], ["evaporate", "verb", "להפוך לאדים", "Water evaporates in the sun.", "להתאדות"]],
      [["When should you water the garden?", "מתי להשקות את הגינה?", ["In the evening", "At noon", "At dawn only", "Never"], ["בערב", "בצהריים", "רק עם שחר", "אף פעם"], "כתוב 'in the evening'."], ["What can a leaking faucet waste?", "מה ברז דולף יכול לבזבז?", ["Thousands of liters", "A few drops", "A bucket", "Nothing"], ["אלפי ליטרים", "כמה טיפות", "דלי", "כלום"], "כתוב 'thousands of liters'."]],
    ),
    R(
      "The Lost Language (השפה האבודה)",
      "Every two weeks, a language on earth disappears when its last speaker dies. Linguists race to record the words and songs before it is too late. When a language dies, a whole way of seeing the world goes with it: names of plants, stories and jokes that cannot be translated. Some communities have begun teaching the old language to their children.",
      "כל שבועיים שפה בעולם נעלמת כשהדובר האחרון שלה מת. בלשנים ממהרים להקליט את המילים והשירים לפני שיהיה מאוחר מדי. כששפה מתה, דרך שלמה לראות את העולם הולכת איתה: שמות של צמחים, סיפורים ובדיחות שאי אפשר לתרגם. כמה קהילות התחילו ללמד את ילדיהן את השפה הישנה.",
      [["linguist", "noun", "חוקר של שפה", "The linguist studies languages.", "בלשן"], ["translate", "verb", "להעביר משפה לשפה", "Translate this word.", "לתרגם"]],
      [["How often does a language disappear?", "באיזו תדירות שפה נעלמת?", ["Every two weeks", "Every day", "Every year", "Every century"], ["כל שבועיים", "כל יום", "כל שנה", "כל מאה"], "כתוב 'every two weeks'."], ["What do some communities do?", "מה כמה קהילות עושות?", ["Teach the old language to children", "Forget it", "Sell it", "Write books"], ["מלמדות את הילדים את השפה", "שוכחות אותה", "מוכרות אותה", "כותבות ספרים"], "כתוב 'teaching the old language'."]],
    ),
    R(
      "Let Them Be Bored (תנו להם להשתעמם)",
      "Parents often worry when their children say, I am bored. Yet psychologists claim that boredom is useful. When nothing is planned, the mind starts to invent games, stories and questions. Some of the most creative adults remember long, empty summer afternoons from which their first ideas came.",
      "הורים דואגים לעיתים קרובות כשילדיהם אומרים: משעמם לי. ובכל זאת פסיכולוגים טוענים ששעמום מועיל. כשלא מתוכנן דבר, המוח מתחיל להמציא משחקים, סיפורים ושאלות. כמה מהמבוגרים היצירתיים ביותר זוכרים אחר צהריים ארוכים וריקים של קיץ שמהם באו הרעיונות הראשונים שלהם.",
      [["boredom", "noun", "הרגשה שאין מה לעשות", "Boredom led to a good idea.", "שעמום"], ["invent", "verb", "לחשוב על משהו חדש", "He invented a game.", "להמציא"]],
      [["What does the mind do when bored?", "מה המוח עושה כשמשעמם?", ["Invents games and stories", "Sleeps", "Stops", "Worries"], ["ממציא משחקים וסיפורים", "ישן", "עוצר", "דואג"], "כתוב 'invent games, stories'."], ["What do creative adults remember?", "מה מבוגרים יצירתיים זוכרים?", ["Empty summer afternoons", "Busy schools", "Exams", "Trips"], ["אחר צהריים ריקים של קיץ", "בתי ספר עמוסים", "מבחנים", "טיולים"], "כתוב 'empty summer afternoons'."]],
    ),
    R(
      "The Bridge Builders (בוני הגשר)",
      "Two villages stood on opposite sides of a wide river, and for centuries they never met. Then engineers built a bridge. At first, people crossed with curiosity, then for trade, and soon for weddings. Today, the villages are almost one, and the old river is remembered mostly in a song that children sing.",
      "שני כפרים עמדו משני צדי נהר רחב, ובמשך מאות שנים לא נפגשו. אז מהנדסים בנו גשר. בהתחלה אנשים חצו מתוך סקרנות, אחר כך למסחר, ועד מהרה גם לחתונות. היום הכפרים כמעט אחד, והנהר הישן נזכר בעיקר בשיר שילדים שרים.",
      [["engineer", "noun", "מי שמתכנן ובונה", "The engineer built a bridge.", "מהנדס"], ["trade", "noun", "קנייה ומכירה", "Trade helped the villages.", "מסחר"]],
      [["What did engineers build?", "מה מהנדסים בנו?", ["A bridge", "A road", "A school", "A boat"], ["גשר", "דרך", "בית ספר", "סירה"], "כתוב 'built a bridge'."], ["How do the villages feel now?", "איך הכפרים מרגישים עכשיו?", ["Almost one", "Enemies", "Far apart", "Empty"], ["כמעט אחד", "אויבים", "רחוקים", "ריקים"], "כתוב 'almost one'."]],
    ),
    R(
      "A Teacher Who Never Gave Up (מורה שלא ויתרה)",
      "Mrs. Shani taught a class where nobody wanted to learn. Instead of shouting, she asked each student what they loved, and built lessons around it. The soccer fan learned fractions through scores, and the dreamer wrote stories. By the end of the year, the class had the best results in the school.",
      "הגברת שני לימדה כיתה שאף אחד בה לא רצה ללמוד. במקום לצעוק היא שאלה כל תלמיד מה הוא אוהב ובנתה שיעורים סביב זה. אוהד הכדורגל למד שברים דרך תוצאות, והחולמת כתבה סיפורים. בסוף השנה הכיתה קיבלה את התוצאות הטובות ביותר בבית הספר.",
      [["fraction", "noun", "חלק ממספר שלם", "A half is a fraction.", "שבר"], ["dreamer", "noun", "מי שחולם הרבה", "She is a dreamer.", "חולמת"]],
      [["What did Mrs. Shani ask?", "מה הגברת שני שאלה?", ["What each student loved", "Who was lazy", "Who was late", "Who was rich"], ["מה כל תלמיד אוהב", "מי עצלן", "מי מאחר", "מי עשיר"], "כתוב 'what they loved'."], ["How did the class do?", "איך הכיתה הצליחה?", ["Best results in the school", "Worst", "Average", "It closed"], ["התוצאות הטובות ביותר בבית הספר", "הגרועות", "ממוצעות", "נסגרה"], "כתוב 'best results in the school'."]],
    ),
    R(
      "Recycling Around the World (מיחזור ברחבי העולם)",
      "Some countries recycle more than half of their waste, while others recycle almost nothing. The difference lies not in wealth but in habit and law. Where sorting is made easy, with clear bins and fines for ignoring the rules, people join in. A small act, repeated by millions, turns trash into new bottles, paper and clothes.",
      "יש מדינות שממחזרות יותר ממחצית הפסולת שלהן, ואחרות כמעט לא ממחזרות כלום. ההבדל אינו בעושר אלא בהרגל ובחוק. כשמיון נעשה קל, עם פחים ברורים וקנסות על התעלמות מהכללים, אנשים מצטרפים. מעשה קטן, שחוזרים עליו מיליונים, הופך זבל לבקבוקים, נייר ובגדים חדשים.",
      [["waste", "noun", "דברים שזורקים", "Reduce your waste.", "פסולת"], ["fine", "noun", "כסף שמשלמים כעונש", "He paid a fine.", "קנס"]],
      [["What explains the difference?", "מה מסביר את ההבדל?", ["Habit and law", "Wealth", "Weather", "Size"], ["הרגל וחוק", "עושר", "מזג אוויר", "גודל"], "כתוב 'habit and law'."], ["What can trash become?", "למה זבל יכול להפוך?", ["New bottles, paper and clothes", "Gold", "Food", "Houses"], ["בקבוקים, נייר ובגדים חדשים", "זהב", "אוכל", "בתים"], "כתוב 'new bottles, paper and clothes'."]],
    ),
    R(
      "The First Day at a New School (היום הראשון בבית ספר חדש)",
      "Dan felt his heart beating fast as he entered the classroom. Everyone already knew each other, and he knew nobody. During the break, a girl sat next to him and offered half of her apple. They did not talk much, but by the end of the day, he felt that perhaps this place would not be so frightening after all.",
      "דן הרגיש את הלב שלו פועם מהר כשנכנס לכיתה. כולם כבר הכירו זה את זה, והוא לא הכיר אף אחד. בהפסקה ילדה התיישבה לידו והציעה חצי מהתפוח שלה. הם לא דיברו הרבה, אבל בסוף היום הוא הרגיש שאולי המקום הזה בעצם לא כל כך מפחיד.",
      [["frightening", "adjective", "גורם לפחד", "The film was frightening.", "מפחיד"], ["break", "noun", "זמן מנוחה בין שיעורים", "We play during the break.", "הפסקה"]],
      [["What did the girl offer?", "מה הילדה הציעה?", ["Half of her apple", "A book", "Her seat", "A pen"], ["חצי מהתפוח", "ספר", "את מקומה", "עט"], "כתוב 'half of her apple'."], ["How did Dan feel at the end?", "איך דן הרגיש בסוף?", ["Less afraid", "More afraid", "Angry", "Bored"], ["פחות מפחד", "יותר מפחד", "כועס", "משועמם"], "כתוב 'not be so frightening'."]],
    ),
    R(
      "The Mirror Experiment (ניסוי המראה)",
      "In a famous experiment, scientists placed a small mark on the forehead of young animals and showed them a mirror. Only a few species touched the mark on their own bodies, which suggests that they recognized themselves. Human children usually pass this test around the age of two, which marks the beginning of self-awareness.",
      "בניסוי מפורסם מדענים הניחו סימן קטן על מצחם של בעלי חיים צעירים והראו להם מראה. רק מינים מעטים נגעו בסימן על גופם, מה שמרמז שהם זיהו את עצמם. ילדים של בני אדם בדרך כלל עוברים את המבחן הזה סביב גיל שנתיים, מה שמסמן את תחילת המודעות העצמית.",
      [["forehead", "noun", "החלק העליון של הפנים", "He touched his forehead.", "מצח"], ["awareness", "noun", "ידיעה על משהו", "She has an awareness of danger.", "מודעות"]],
      [["What did scientists place?", "מה מדענים הניחו?", ["A mark on the forehead", "A hat", "Food", "A toy"], ["סימן על המצח", "כובע", "אוכל", "צעצוע"], "כתוב 'a small mark on the forehead'."], ["When do children pass the test?", "מתי ילדים עוברים את המבחן?", ["Around age two", "At birth", "At ten", "At twenty"], ["סביב גיל שנתיים", "בלידה", "בגיל עשר", "בגיל עשרים"], "כתוב 'around the age of two'."]],
    ),
    R(
      "The Postman's Last Route (המסלול האחרון של הדוור)",
      "After forty years of delivering letters in the same neighborhood, the postman was about to retire. On his last day, doors opened everywhere. Families whose parents he had known since they were children came out with flowers, cakes and small notes. He had delivered thousands of letters, but that day, for the first time, he received one himself.",
      "אחרי ארבעים שנה של חלוקת מכתבים באותה שכונה הדוור עמד לפרוש. ביום האחרון שלו דלתות נפתחו בכל מקום. משפחות שאת ההורים בהן הכיר מאז שהיו ילדים יצאו עם פרחים, עוגות ופתקים קטנים. הוא חילק אלפי מכתבים, אבל באותו יום, בפעם הראשונה, הוא קיבל אחד בעצמו.",
      [["retire", "verb", "להפסיק לעבוד בגלל גיל", "He retires next year.", "לפרוש"], ["deliver", "verb", "להביא למישהו", "He delivers letters.", "לחלק"]],
      [["How long did he deliver letters?", "כמה זמן הוא חילק מכתבים?", ["Forty years", "Four years", "A year", "Ten years"], ["ארבעים שנה", "ארבע שנים", "שנה", "עשר שנים"], "כתוב 'forty years'."], ["What happened on his last day?", "מה קרה ביום האחרון?", ["Families brought gifts", "Nothing", "He was sad and alone", "It rained"], ["משפחות הביאו מתנות", "כלום", "הוא היה עצוב ולבד", "ירד גשם"], "כתוב 'flowers, cakes and small notes'."]],
    ),
    R(
      "Fast Fashion and Its Cost (אופנה מהירה ומחירה)",
      "Cheap clothes are easy to buy and easy to throw away, and that is exactly the problem. Producing one shirt can need thousands of liters of water, and millions of tons of clothing end up in landfills each year. More and more shoppers now buy fewer items, choose better quality and repair what they own.",
      "בגדים זולים קל לקנות וקל לזרוק, וזו בדיוק הבעיה. ייצור חולצה אחת יכול לדרוש אלפי ליטרים של מים, ומיליוני טונות של בגדים מגיעים להטמנה בכל שנה. יותר ויותר קונים רוכשים פחות פריטים, בוחרים איכות טובה יותר ומתקנים את מה שיש להם.",
      [["landfill", "noun", "מקום שבו קוברים זבל", "Garbage goes to a landfill.", "אתר הטמנה"], ["repair", "verb", "להחזיר דבר שבור למצב טוב", "He repaired the shirt.", "לתקן"]],
      [["What is the problem?", "מהי הבעיה?", ["Cheap clothes are thrown away", "Clothes are expensive", "No clothes", "Too few shops"], ["בגדים זולים נזרקים", "בגדים יקרים", "אין בגדים", "מעט מדי חנויות"], "כתוב 'easy to throw away'."], ["What do shoppers now do?", "מה קונים עושים עכשיו?", ["Buy fewer, better items", "Buy more", "Stop wearing", "Sell"], ["קונים פחות פריטים טובים יותר", "קונים יותר", "מפסיקים ללבוש", "מוכרים"], "כתוב 'buy fewer items, choose better quality'."]],
    ),
    R(
      "While the City Sleeps (בזמן שהעיר ישנה)",
      "While the city sleeps, thousands of people work through the night: nurses, bakers, drivers and guards. Their lives run against the clock of the sun, and their bodies often suffer. Yet many say that they enjoy the quiet and the feeling of keeping the world running. Without them, the morning would not be the same.",
      "בזמן שהעיר ישנה אלפי אנשים עובדים כל הלילה: אחיות, אופים, נהגים ושומרים. חייהם נעים נגד שעון השמש, וגופם סובל לעיתים קרובות. ובכל זאת רבים אומרים שהם נהנים מהשקט ומההרגשה שהם מחזיקים את העולם בתנועה. בלעדיהם הבוקר לא היה אותו דבר.",
      [["guard", "noun", "מי ששומר על מקום", "The guard stood at the gate.", "שומר"], ["suffer", "verb", "לחוות כאב או קושי", "He suffers from headaches.", "לסבול"]],
      [["Who works at night?", "מי עובד בלילה?", ["Nurses, bakers and drivers", "Only teachers", "Only students", "Nobody"], ["אחיות, אופים ונהגים", "רק מורים", "רק סטודנטים", "אף אחד"], "כתוב 'nurses, bakers, drivers and guards'."], ["What do they enjoy?", "ממה הם נהנים?", ["The quiet", "The noise", "The sun", "The crowd"], ["השקט", "הרעש", "השמש", "ההמון"], "כתוב 'the quiet'."]],
    ),
    R(
      "The Boy Who Collected Stones (הילד שאסף אבנים)",
      "Every walk with his grandfather ended with Yoav's pockets full of stones. He knew them all by color and shape. Years later, he became a geologist and traveled to mountains on four continents. On his desk, he still keeps a plain gray stone from the first walk, which reminds him why he fell in love with the earth.",
      "כל טיול עם סבו הסתיים בכיסים של יואב מלאים באבנים. הוא הכיר את כולן לפי צבע וצורה. שנים אחר כך הפך לגיאולוג ונסע להרים בארבע יבשות. על שולחנו הוא עדיין שומר אבן אפורה פשוטה מהטיול הראשון, שמזכירה לו למה התאהב בכדור הארץ.",
      [["geologist", "noun", "מדען שחוקר אדמה וסלעים", "The geologist studied rocks.", "גיאולוג"], ["plain", "adjective", "פשוט, בלי קישוט", "A plain white shirt.", "פשוט"]],
      [["What did Yoav collect?", "מה יואב אסף?", ["Stones", "Shells", "Coins", "Leaves"], ["אבנים", "צדפים", "מטבעות", "עלים"], "כתוב 'pockets full of stones'."], ["What did he become?", "מה הוא הפך להיות?", ["A geologist", "A doctor", "A pilot", "A cook"], ["גיאולוג", "רופא", "טייס", "טבח"], "כתוב 'became a geologist'."]],
    ),
    R(
      "A Quiet Morning at the Market (בוקר שקט בשוק)",
      "Before the crowds arrive, the market belongs to the sellers. They arrange tomatoes in careful pyramids, wash the floor and share the first coffee of the day. One old seller says that this hour is his favorite, because he can hear the city waking up. By nine, the noise begins, and the quiet is forgotten.",
      "לפני שההמונים מגיעים השוק שייך למוכרים. הם מסדרים עגבניות בפירמידות מסודרות בקפידה, שוטפים את הרצפה וחולקים את הקפה הראשון של היום. מוכר זקן אחד אומר שהשעה הזאת היא האהובה עליו, כי הוא יכול לשמוע את העיר מתעוררת. בתשע כבר מתחיל הרעש, והשקט נשכח.",
      [["seller", "noun", "מי שמוכר", "The seller shouted prices.", "מוכר"], ["pyramid", "noun", "צורה עם בסיס רחב וקצה צר", "He built a pyramid of boxes.", "פירמידה"]],
      [["How do they arrange tomatoes?", "איך הם מסדרים עגבניות?", ["In pyramids", "In bags", "In rows only", "In boxes"], ["בפירמידות", "בשקיות", "בשורות בלבד", "בקופסאות"], "כתוב 'careful pyramids'."], ["Why does the old seller like this hour?", "למה המוכר הזקן אוהב את השעה הזאת?", ["He hears the city wake up", "It is cheap", "It is warm", "It is busy"], ["הוא שומע את העיר מתעוררת", "זה זול", "חם", "עמוס"], "כתוב 'hear the city waking up'."]],
    ),
    R(
      "A Different Kind of Wealth (סוג אחר של עושר)",
      "A rich businessman once visited a poor village and was surprised to see how happy the people were. When he asked for their secret, an old woman said that they had enough, and that having enough was a kind of wealth. He returned home thoughtful, and, for the first time in years, left work early to have dinner with his family.",
      "איש עסקים עשיר ביקר פעם בכפר עני והופתע לראות כמה האנשים שמחים. כששאל על הסוד שלהם, אישה זקנה אמרה שיש להם מספיק, ושמי שיש לו מספיק הוא עשיר במובן מסוים. הוא חזר הביתה מהורהר, ולראשונה מזה שנים עזב את העבודה מוקדם כדי לאכול ארוחת ערב עם משפחתו.",
      [["wealth", "noun", "הרבה כסף או דברים", "Wealth does not bring joy.", "עושר"], ["thoughtful", "adjective", "חושב על דברים", "He was quiet and thoughtful.", "מהורהר"]],
      [["What surprised the businessman?", "מה הפתיע את איש העסקים?", ["The people were happy", "The village was rich", "The village was big", "It was cold"], ["האנשים היו שמחים", "הכפר היה עשיר", "הכפר היה גדול", "היה קר"], "כתוב 'how happy the people were'."], ["What did he do afterwards?", "מה הוא עשה אחר כך?", ["Left work early for dinner", "Moved to the village", "Sold his company", "Gave money away"], ["עזב מוקדם לארוחת ערב", "עבר לכפר", "מכר את החברה", "נתן כסף"], "כתוב 'left work early'."]],
    ),
  ],
};

export const MORE_LISTENINGS28 = {
  B2: [
    L(
      "Good morning, listeners. Today's program is about sleep. Scientists now know that the brain is very active at night, sorting memories and removing waste. People who sleep badly for many nights often find it hard to concentrate. Our guest will explain simple ways to sleep better, starting with a regular bedtime.",
      "בוקר טוב, מאזינים. התוכנית של היום עוסקת בשינה. מדענים יודעים עכשיו שהמוח פעיל מאוד בלילה, ממיין זיכרונות ומסלק פסולת. אנשים שישנים רע לילות רבים מתקשים לעיתים קרובות להתרכז. האורח שלנו יסביר דרכים פשוטות לישון טוב יותר, החל משעת שינה קבועה.",
      [["What is today's program about?", "על מה התוכנית?", ["Sleep", "Food", "Sport", "Money"], ["שינה", "אוכל", "ספורט", "כסף"], "נאמר 'about sleep'."], ["What is the first piece of advice?", "מהי העצה הראשונה?", ["A regular bedtime", "Coffee", "A new bed", "Less work"], ["שעת שינה קבועה", "קפה", "מיטה חדשה", "פחות עבודה"], "נאמר 'a regular bedtime'."]],
    ),
    L(
      "I work in a bakery, and my day begins at three in the morning. When I arrive, the streets are empty, and the only light is from the oven. By seven, the first customers come, and the smell of fresh bread fills the whole street. I am tired, but I love knowing that people start their day with something I made.",
      "אני עובד במאפייה, והיום שלי מתחיל בשלוש לפנות בוקר. כשאני מגיע הרחובות ריקים והאור היחיד הוא מהתנור. עד שבע הלקוחות הראשונים באים וריח הלחם הטרי ממלא את כל הרחוב. אני עייף, אבל אני אוהב לדעת שאנשים מתחילים את היום עם משהו שאני הכנתי.",
      [["When does his day begin?", "מתי היום שלו מתחיל?", ["At three in the morning", "At noon", "At seven", "At night"], ["בשלוש לפנות בוקר", "בצהריים", "בשבע", "בלילה"], "נאמר 'at three in the morning'."], ["What does he love?", "מה הוא אוהב?", ["People start the day with his bread", "The silence", "The money", "The ovens"], ["אנשים מתחילים את היום עם הלחם שלו", "השקט", "הכסף", "התנורים"], "נאמר 'something I made'."]],
    ),
    L(
      "The government has announced a new program to plant a million trees over the next five years. Schools and local communities will receive free seedlings and training. The aim is to cool the cities in summer and to clean the air. Volunteers can register on the official website starting next week.",
      "הממשלה הודיעה על תוכנית חדשה לשתול מיליון עצים בחמש השנים הבאות. בתי ספר וקהילות מקומיות יקבלו שתילים והדרכה בחינם. המטרה היא לקרר את הערים בקיץ ולנקות את האוויר. מתנדבים יכולים להירשם באתר הרשמי החל מהשבוע הבא.",
      [["How many trees will be planted?", "כמה עצים יינטעו?", ["A million", "A thousand", "Ten", "A hundred"], ["מיליון", "אלף", "עשרה", "מאה"], "נאמר 'a million trees'."], ["How can volunteers join?", "איך מתנדבים יכולים להצטרף?", ["Register on the website", "Call", "Write a letter", "Visit a school"], ["להירשם באתר", "להתקשר", "לכתוב מכתב", "לבקר בבית ספר"], "נאמר 'register on the official website'."]],
    ),
    L(
      "Ladies and gentlemen, we are now beginning our descent. Please return to your seats and fasten your seat belts. The local temperature is twenty-two degrees, and the weather is clear. We hope that you enjoyed the flight, and we thank you for choosing to fly with us.",
      "גבירותיי ורבותיי, אנחנו מתחילים בירידה. אנא חזרו למושבים והדקו את חגורות הבטיחות. הטמפרטורה המקומית עשרים ושתיים מעלות והשמיים בהירים. אנו מקווים שנהניתם מהטיסה ומודים לכם שבחרתם לטוס איתנו.",
      [["What should passengers do?", "מה הנוסעים צריכים לעשות?", ["Fasten seat belts", "Stand up", "Sleep", "Eat"], ["להדק חגורות", "לעמוד", "לישון", "לאכול"], "נאמר 'fasten your seat belts'."], ["What is the weather?", "מה מזג האוויר?", ["Clear", "Rainy", "Snowy", "Stormy"], ["בהיר", "גשום", "מושלג", "סוער"], "נאמר 'the weather is clear'."]],
    ),
    L(
      "When I was young, I was afraid of speaking in front of people. My hands shook and my voice disappeared. A teacher told me to imagine that I was explaining something to a friend. It sounds simple, but it worked. Today, I give talks to hundreds of people, and I still think of one friend.",
      "כשהייתי צעיר פחדתי לדבר מול אנשים. הידיים שלי רעדו והקול נעלם. מורה אמרה לי לדמיין שאני מסביר משהו לחבר. זה נשמע פשוט, אבל זה עבד. היום אני נותן הרצאות למאות אנשים, ועדיין חושב על חבר אחד.",
      [["What was he afraid of?", "ממה הוא פחד?", ["Speaking in front of people", "Heights", "Dogs", "Water"], ["לדבר מול אנשים", "גבהים", "כלבים", "מים"], "נאמר 'speaking in front of people'."], ["What helped him?", "מה עזר לו?", ["Imagining a friend", "Practicing alone", "Medicine", "Silence"], ["לדמיין חבר", "להתאמן לבד", "תרופה", "שתיקה"], "נאמר 'imagine that I was explaining something to a friend'."]],
    ),
    L(
      "Ancient sailors found their way across the ocean without maps. They watched the stars at night and the direction of the waves by day. Birds told them where land was near. Modern machines make navigation easy, but a few people still learn the old methods, so that this knowledge is not lost.",
      "מלחים קדמונים מצאו את דרכם על פני האוקיינוס בלי מפות. הם התבוננו בכוכבים בלילה ובכיוון הגלים ביום. ציפורים סיפרו להם היכן היבשה קרובה. מכונות מודרניות הופכות ניווט לקל, אבל כמה אנשים עדיין לומדים את השיטות הישנות כדי שהידע לא יאבד.",
      [["What did sailors watch at night?", "במה מלחים התבוננו בלילה?", ["The stars", "The moon only", "Fish", "Fire"], ["הכוכבים", "הירח בלבד", "דגים", "אש"], "נאמר 'watched the stars at night'."], ["Why do some learn old methods?", "למה חלק לומדים שיטות ישנות?", ["So knowledge is not lost", "For money", "For fun only", "For war"], ["כדי שהידע לא יאבד", "בשביל כסף", "בשביל כיף בלבד", "למלחמה"], "נאמר 'so that this knowledge is not lost'."]],
    ),
    L(
      "I was nervous about starting a new job, but my first day was a surprise. My manager brought me a coffee, showed me my desk and asked about my hobbies. By lunch, three colleagues had invited me to eat with them. I came home tired but happy, knowing that I had chosen well.",
      "הייתי מתוח לקראת עבודה חדשה, אבל היום הראשון שלי היה הפתעה. המנהל הביא לי קפה, הראה לי את השולחן ושאל על התחביבים שלי. עד הצהריים שלושה עמיתים הזמינו אותי לאכול איתם. חזרתי הביתה עייף אבל שמח, יודע שבחרתי היטב.",
      [["What did the manager bring?", "מה המנהל הביא?", ["A coffee", "A book", "A key", "A map"], ["קפה", "ספר", "מפתח", "מפה"], "נאמר 'brought me a coffee'."], ["How did he feel at the end?", "איך הרגיש בסוף?", ["Tired but happy", "Angry", "Sad", "Bored"], ["עייף אבל שמח", "כועס", "עצוב", "משועמם"], "נאמר 'tired but happy'."]],
    ),
    L(
      "Today I want to talk about a very common mistake: working without a break. Many people believe that they achieve more by sitting for hours. In fact, after about ninety minutes, concentration falls sharply. A short walk or a glass of water brings it back. So take a break, and you will finish sooner.",
      "היום אני רוצה לדבר על טעות נפוצה מאוד: עבודה בלי הפסקה. אנשים רבים מאמינים שהם משיגים יותר כשהם יושבים שעות. למעשה אחרי כתשעים דקות הריכוז יורד בחדות. הליכה קצרה או כוס מים מחזירות אותו. אז קחו הפסקה ותסיימו מוקדם יותר.",
      [["What is the common mistake?", "מהי הטעות הנפוצה?", ["Working without a break", "Sleeping late", "Eating a lot", "Talking"], ["עבודה בלי הפסקה", "שינה מאוחרת", "אכילה מרובה", "דיבור"], "נאמר 'working without a break'."], ["When does concentration fall?", "מתי הריכוז יורד?", ["After about ninety minutes", "After ten minutes", "After a day", "Never"], ["אחרי כתשעים דקות", "אחרי עשר דקות", "אחרי יום", "אף פעם"], "נאמר 'ninety minutes'."]],
    ),
    L(
      "Our town has a tradition: on the first rainy day of the year, everyone leaves the house without an umbrella and walks in the rain. Nobody remembers who began it. Some say it brings luck, others say it is only an excuse to meet neighbors. Either way, it is the happiest day in town.",
      "בעיר שלנו יש מסורת: ביום הגשום הראשון של השנה כולם יוצאים מהבית בלי מטריה והולכים בגשם. אף אחד לא זוכר מי התחיל את זה. יש אומרים שזה מביא מזל, אחרים אומרים שזה רק תירוץ לפגוש שכנים. כך או כך זה היום המאושר ביותר בעיר.",
      [["What do people do on the first rainy day?", "מה אנשים עושים ביום הגשום הראשון?", ["Walk without umbrellas", "Stay home", "Dance inside", "Swim"], ["הולכים בלי מטריות", "נשארים בבית", "רוקדים בפנים", "שוחים"], "נאמר 'without an umbrella and walks'."], ["Who started it?", "מי התחיל?", ["Nobody remembers", "The mayor", "A child", "A farmer"], ["אף אחד לא זוכר", "ראש העיר", "ילד", "חקלאי"], "נאמר 'Nobody remembers who began it'."]],
    ),
    L(
      "The study found that people who give small gifts to friends feel happier than those who receive them. The surprise is that the gift need not be expensive. A note, a cup of tea or a phone call is enough. Generosity, it seems, is a quiet habit that makes the giver stronger than the receiver.",
      "המחקר מצא שאנשים שנותנים מתנות קטנות לחברים מרגישים מאושרים יותר מאלה שמקבלים אותן. ההפתעה היא שהמתנה לא צריכה להיות יקרה. פתק, כוס תה או שיחת טלפון מספיקים. נדיבות, נראה, היא הרגל שקט שמחזק את הנותן יותר מהמקבל.",
      [["Who feels happier?", "מי מרגיש מאושר יותר?", ["The giver", "The receiver", "Both equally", "Nobody"], ["הנותן", "המקבל", "שניהם באותה מידה", "אף אחד"], "נאמר 'give... feel happier'."], ["Must the gift be expensive?", "האם המתנה חייבת להיות יקרה?", ["No", "Yes", "Always", "Sometimes"], ["לא", "כן", "תמיד", "לפעמים"], "נאמר 'need not be expensive'."]],
    ),
    L(
      "The ferry to the island leaves from the main harbor every two hours, starting at eight in the morning. The journey takes forty minutes. Tickets can be bought on the boat, but in summer it is wise to book ahead because the boats are often full. The last ferry back leaves at six in the evening.",
      "המעבורת לאי יוצאת מהנמל הראשי כל שעתיים, החל משמונה בבוקר. המסע נמשך ארבעים דקות. אפשר לקנות כרטיסים בסירה, אבל בקיץ חכם להזמין מראש כי הסירות לעיתים קרובות מלאות. המעבורת האחרונה חזרה יוצאת בשש בערב.",
      [["How often does the ferry leave?", "באיזו תדירות המעבורת יוצאת?", ["Every two hours", "Every hour", "Once a day", "Every ten minutes"], ["כל שעתיים", "כל שעה", "פעם ביום", "כל עשר דקות"], "נאמר 'every two hours'."], ["Why book ahead in summer?", "למה להזמין מראש בקיץ?", ["Boats are often full", "It is cheaper", "It is faster", "It is required"], ["הסירות לעיתים קרובות מלאות", "זה זול יותר", "זה מהיר יותר", "זה חובה"], "נאמר 'boats are often full'."]],
    ),
    L(
      "I thought I was good with money until I tracked every purchase for a month. I discovered that small, daily expenses, such as coffee and snacks, were almost as large as my rent. I did not stop enjoying coffee, but I became more careful, and I now save every month for the first time.",
      "חשבתי שאני טוב עם כסף עד שעקבתי אחרי כל קנייה במשך חודש. גיליתי שהוצאות קטנות יומיומיות, כמו קפה וחטיפים, כמעט שוות לשכר הדירה שלי. לא הפסקתי ליהנות מקפה, אבל נעשיתי זהיר יותר, ועכשיו אני חוסך כל חודש בפעם הראשונה.",
      [["What did he track?", "אחרי מה הוא עקב?", ["Every purchase", "His sleep", "His steps", "His meals"], ["כל קנייה", "השינה", "הצעדים", "הארוחות"], "נאמר 'tracked every purchase'."], ["What was almost as large as rent?", "מה היה כמעט גדול כמו שכר הדירה?", ["Small daily expenses", "Food", "Travel", "Clothes"], ["הוצאות קטנות יומיומיות", "אוכל", "נסיעות", "בגדים"], "נאמר 'small, daily expenses'."]],
    ),
    L(
      "Welcome to the first lesson of our beginners' swimming course. Many of you are afraid of water, and that is perfectly normal. We begin in the shallow end, where you can stand. First, we will learn to breathe calmly. Only then will we move on to the arms and legs. Nobody will be forced to do anything.",
      "ברוכים הבאים לשיעור הראשון בקורס השחייה למתחילים. רבים מכם מפחדים ממים, וזה לגמרי נורמלי. נתחיל בקצה הרדוד, שבו אפשר לעמוד. קודם נלמד לנשום ברוגע. רק אחר כך נעבור לידיים ולרגליים. איש לא יאולץ לעשות דבר.",
      [["Where do they begin?", "איפה מתחילים?", ["In the shallow end", "In the deep end", "In the sea", "In a river"], ["בקצה הרדוד", "בקצה העמוק", "בים", "בנהר"], "נאמר 'the shallow end'."], ["What do they learn first?", "מה לומדים קודם?", ["To breathe calmly", "To dive", "To race", "To kick"], ["לנשום ברוגע", "לצלול", "להתחרות", "לבעוט"], "נאמר 'to breathe calmly'."]],
    ),
    L(
      "In my opinion, the best way to learn a language is not to study it, but to use it. Read what interests you, listen to songs and talk to anyone who will listen. Mistakes are not a problem; they are proof that you are trying. After a year, you will be surprised by how much you understand.",
      "לדעתי הדרך הטובה ביותר ללמוד שפה אינה ללמוד אותה אלא להשתמש בה. קראו מה שמעניין אתכם, האזינו לשירים ודברו עם כל מי שיקשיב. טעויות אינן בעיה; הן הוכחה שאתם מנסים. אחרי שנה תופתעו כמה אתם מבינים.",
      [["What is the best way to learn?", "מהי הדרך הטובה ביותר ללמוד?", ["Use the language", "Study grammar only", "Wait", "Translate"], ["להשתמש בשפה", "ללמוד דקדוק בלבד", "לחכות", "לתרגם"], "נאמר 'to use it'."], ["What are mistakes?", "מה הן טעויות?", ["Proof that you are trying", "A problem", "A shame", "A waste"], ["הוכחה שאתם מנסים", "בעיה", "בושה", "בזבוז"], "נאמר 'proof that you are trying'."]],
    ),
    L(
      "The river that runs through our city was once so polluted that nothing could live in it. After thirty years of cleaning, fish have returned, and last summer, people swam there for the first time in generations. The change shows that even badly damaged nature can recover if we give it time.",
      "הנהר שעובר בעירנו היה פעם כל כך מזוהם שדבר לא יכול היה לחיות בו. אחרי שלושים שנות ניקוי דגים חזרו, ובקיץ שעבר אנשים שחו שם לראשונה זה דורות. השינוי מראה שגם טבע שנפגע קשות יכול להתאושש אם ניתן לו זמן.",
      [["How long did cleaning take?", "כמה זמן ניקוי לקח?", ["Thirty years", "Three days", "One year", "Ten months"], ["שלושים שנה", "שלושה ימים", "שנה", "עשרה חודשים"], "נאמר 'thirty years of cleaning'."], ["What returned to the river?", "מה חזר לנהר?", ["Fish", "Boats", "Factories", "Ice"], ["דגים", "סירות", "מפעלים", "קרח"], "נאמר 'fish have returned'."]],
    ),
    L(
      "My neighbor lost his keys and spent two hours trying to get into his house. Finally, he climbed through a window, and a policeman passing by asked what he was doing. After a long explanation, they both laughed, and the policeman helped him down. It was the funniest and most embarrassing evening of his life.",
      "השכן שלי איבד את המפתחות ובילה שעתיים בניסיון להיכנס לביתו. לבסוף טיפס דרך חלון, ושוטר שעבר במקום שאל מה הוא עושה. אחרי הסבר ארוך שניהם צחקו, והשוטר עזר לו לרדת. זה היה הערב המביך והמצחיק ביותר בחייו.",
      [["What did the neighbor lose?", "מה השכן איבד?", ["His keys", "His phone", "His wallet", "His dog"], ["את המפתחות", "את הטלפון", "את הארנק", "את הכלב"], "נאמר 'lost his keys'."], ["Who asked what he was doing?", "מי שאל מה הוא עושה?", ["A policeman", "A friend", "His wife", "A child"], ["שוטר", "חבר", "אשתו", "ילד"], "נאמר 'a policeman'."]],
    ),
    L(
      "To prepare for a long hike, begin with short walks a few weeks before. Break in your shoes, so that they do not cause blisters, and carry only what you need. Water is the most important item. A good rule is to drink a little every half hour, even if you do not feel thirsty.",
      "כדי להתכונן לטיול רגלי ארוך, התחילו בהליכות קצרות כמה שבועות מראש. הרגילו את הנעליים לרגל כדי שלא יגרמו לשלפוחיות, ושאו רק מה שצריך. מים הם הפריט החשוב ביותר. כלל טוב הוא לשתות מעט כל חצי שעה, גם אם אינכם מרגישים צמאים.",
      [["What should you break in?", "מה צריך להרגיל לרגל לפני הטיול?", ["Your shoes", "Your bag", "Your hat", "Your map"], ["את הנעליים", "את התיק", "את הכובע", "את המפה"], "נאמר 'break in your shoes'."], ["How often should you drink?", "באיזו תדירות לשתות?", ["Every half hour", "Once a day", "Every minute", "Never"], ["כל חצי שעה", "פעם ביום", "כל דקה", "אף פעם"], "נאמר 'every half hour'."]],
    ),
    L(
      "The library is introducing a new service: you can now borrow tools, like a drill or a ladder, just as you borrow books. The idea is simple. Most of us use a drill only twice a year, so it makes sense to share. Members only need to show their library card and return the item within a week.",
      "הספרייה מציגה שירות חדש: אפשר עכשיו לשאול כלים, כמו מקדחה או סולם, בדיוק כמו ששואלים ספרים. הרעיון פשוט. רובנו משתמשים במקדחה רק פעמיים בשנה, ולכן הגיוני לחלוק. החברים צריכים רק להציג כרטיס ספרייה ולהחזיר את הפריט תוך שבוע.",
      [["What can you now borrow?", "מה אפשר לשאול עכשיו?", ["Tools", "Cars", "Houses", "Clothes"], ["כלים", "מכוניות", "בתים", "בגדים"], "נאמר 'borrow tools'."], ["How long can you keep it?", "כמה זמן אפשר להחזיק?", ["A week", "A day", "A year", "An hour"], ["שבוע", "יום", "שנה", "שעה"], "נאמר 'within a week'."]],
    ),
    L(
      "People say that money cannot buy happiness, but researchers found something more nuanced. Money helps up to the point where we are free from worry about basic needs. After that, more money adds only a little. What makes a lasting difference is time with people we love, and a feeling that our work matters.",
      "אומרים שכסף לא קונה אושר, אבל חוקרים מצאו משהו מורכב יותר. כסף עוזר עד הנקודה שבה אנחנו חופשיים מדאגה לצרכים בסיסיים. אחר כך יותר כסף מוסיף רק מעט. מה שעושה הבדל מתמשך הוא זמן עם אנשים שאנחנו אוהבים והרגשה שהעבודה שלנו חשובה.",
      [["When does money help most?", "מתי כסף עוזר הכי הרבה?", ["Until basic needs are met", "When very rich", "Never", "Always"], ["עד שצרכים בסיסיים מסופקים", "כשעשירים מאוד", "אף פעם", "תמיד"], "נאמר 'free from worry about basic needs'."], ["What makes a lasting difference?", "מה עושה הבדל מתמשך?", ["Time with people we love", "A new car", "A big house", "Travel"], ["זמן עם אנשים שאוהבים", "מכונית חדשה", "בית גדול", "נסיעות"], "נאמר 'time with people we love'."]],
    ),
    L(
      "A small change in the design of the school lunch room made a big difference. When the fruit was placed at the front, near the door, students chose it twice as often. Nobody forced them, and nobody gave a lecture. It simply became the easiest choice, and that, said the researchers, is how habits change.",
      "שינוי קטן בעיצוב חדר האוכל של בית הספר עשה הבדל גדול. כשהפירות הונחו בחזית, ליד הדלת, התלמידים בחרו בהם פי שניים יותר. איש לא אילץ אותם ואיש לא נתן הרצאה. זה פשוט הפך לבחירה הקלה ביותר, וכך, אמרו החוקרים, הרגלים משתנים.",
      [["Where was the fruit placed?", "איפה הפירות הונחו?", ["At the front, near the door", "At the back", "Outside", "In the kitchen"], ["בחזית ליד הדלת", "מאחור", "בחוץ", "במטבח"], "נאמר 'at the front, near the door'."], ["How did habits change?", "איך הרגלים השתנו?", ["It became the easiest choice", "By a lecture", "By force", "By a prize"], ["זה הפך לבחירה הקלה ביותר", "בהרצאה", "בכפייה", "בפרס"], "נאמר 'the easiest choice'."]],
    ),
    L(
      "Many people think that old buildings are only a burden. Yet a number of cities have found that restoring them brings new life to the neighborhood. An old factory becomes a market, a station becomes a museum, and a warehouse becomes homes. The walls carry history, and people feel it when they walk inside.",
      "אנשים רבים חושבים שבניינים ישנים הם רק נטל. ובכל זאת כמה ערים מצאו ששיקומם מביא חיים חדשים לשכונה. מפעל ישן הופך לשוק, תחנה הופכת למוזיאון ומחסן הופך לבתים. הקירות נושאים היסטוריה, ואנשים מרגישים זאת כשהם נכנסים.",
      [["What can an old factory become?", "למה מפעל ישן יכול להפוך?", ["A market", "A park", "A farm", "A road"], ["לשוק", "לפארק", "לחווה", "לכביש"], "נאמר 'an old factory becomes a market'."], ["What do the walls carry?", "מה הקירות נושאים?", ["History", "Water", "Light", "Noise"], ["היסטוריה", "מים", "אור", "רעש"], "נאמר 'walls carry history'."]],
    ),
    L(
      "When my daughter was born, I did not know how to hold her. I was afraid that I would break something. A nurse smiled, put her in my arms and said that babies are tougher than they look. I held her for an hour, and it was then that my life changed forever.",
      "כשבתי נולדה לא ידעתי איך להחזיק אותה. פחדתי שאשבור משהו. אחות חייכה, הניחה אותה בזרועותיי ואמרה שתינוקות חזקים יותר ממה שנראה. החזקתי אותה שעה, ואז חיי השתנו לנצח.",
      [["Why was he afraid?", "למה הוא פחד?", ["He might break something", "He was tired", "He was poor", "He was late"], ["הוא עלול לשבור משהו", "הוא עייף", "הוא עני", "הוא מאחר"], "נאמר 'afraid that I would break something'."], ["What did the nurse say?", "מה האחות אמרה?", ["Babies are tougher than they look", "Be careful", "Leave", "Wait"], ["תינוקות חזקים ממה שנראה", "היזהר", "לך", "חכה"], "נאמר 'tougher than they look'."]],
    ),
    L(
      "Every spring, thousands of birds stop in our valley on their way north. They rest for a few days, eat and then continue their journey of thousands of kilometers. Volunteers count them each morning and record the numbers. It is a small contribution to understanding where the birds go, and why fewer return each year.",
      "בכל אביב אלפי ציפורים עוצרות בעמק שלנו בדרכן צפונה. הן נחות כמה ימים, אוכלות ואז ממשיכות במסען של אלפי קילומטרים. מתנדבים סופרים אותן בכל בוקר ורושמים את המספרים. זו תרומה קטנה להבנה לאן הציפורים עפות ולמה פחות חוזרות בכל שנה.",
      [["When do birds stop in the valley?", "מתי ציפורים עוצרות בעמק?", ["Every spring", "Every winter", "Never", "At night only"], ["בכל אביב", "בכל חורף", "אף פעם", "בלילה בלבד"], "נאמר 'every spring'."], ["What do volunteers do?", "מה מתנדבים עושים?", ["Count the birds", "Feed them", "Catch them", "Paint them"], ["סופרים את הציפורים", "מאכילים אותן", "תופסים אותן", "צובעים אותן"], "נאמר 'count them each morning'."]],
    ),
    L(
      "Our company has decided to introduce a four-day workweek. Employees will work the same number of hours, but over four days instead of five. Earlier tests in other firms showed that workers were more focused and took less sick leave. We will review the results after six months and decide whether to continue.",
      "החברה שלנו החליטה להנהיג שבוע עבודה בן ארבעה ימים. העובדים יעבדו אותו מספר שעות, אבל בארבעה ימים במקום חמישה. ניסויים קודמים בחברות אחרות הראו שעובדים היו ממוקדים יותר ולקחו פחות ימי מחלה. נבחן את התוצאות אחרי שישה חודשים ונחליט אם להמשיך.",
      [["How many days will employees work?", "כמה ימים עובדים יעבדו?", ["Four", "Five", "Three", "Six"], ["ארבעה", "חמישה", "שלושה", "שישה"], "נאמר 'four-day workweek'."], ["When will results be reviewed?", "מתי התוצאות ייבחנו?", ["After six months", "After a week", "Tomorrow", "After ten years"], ["אחרי שישה חודשים", "אחרי שבוע", "מחר", "אחרי עשר שנים"], "נאמר 'after six months'."]],
    ),
    L(
      "Last week, a group of children found an old bottle on the beach. Inside was a letter written fifty years ago by a boy their age. It described his school, his dog and his dream of becoming a sailor. The children wrote back and threw their own bottle into the sea, hoping that someone would answer one day.",
      "בשבוע שעבר קבוצת ילדים מצאה בקבוק ישן על החוף. בתוכו היה מכתב שנכתב לפני חמישים שנה על ידי ילד בגילם. הוא תיאר את בית הספר שלו, את הכלב שלו ואת החלום שלו להיות מלח. הילדים כתבו בחזרה וזרקו בקבוק משלהם לים בתקווה שמישהו יענה יום אחד.",
      [["How old was the letter?", "בן כמה היה המכתב?", ["Fifty years", "Five years", "One year", "A week"], ["חמישים שנה", "חמש שנים", "שנה", "שבוע"], "נאמר 'fifty years ago'."], ["What was his dream?", "מה היה החלום שלו?", ["To become a sailor", "To be a doctor", "To fly", "To paint"], ["להיות מלח", "להיות רופא", "לעוף", "לצייר"], "נאמר 'dream of becoming a sailor'."]],
    ),
    L(
      "If you want to take better photographs, there is one simple rule: get closer. Many beginners stand too far from their subject, and the picture feels empty. When you move closer, details appear, faces become clear and the viewer can feel the moment. Try it today with a friend or a flower.",
      "אם אתם רוצים לצלם תמונות טובות יותר, יש כלל פשוט אחד: התקרבו. מתחילים רבים עומדים רחוק מדי מהנושא, והתמונה מרגישה ריקה. כשמתקרבים פרטים מופיעים, פנים נעשות ברורות והצופה יכול להרגיש את הרגע. נסו זאת היום עם חבר או פרח.",
      [["What is the simple rule?", "מהו הכלל הפשוט?", ["Get closer", "Use flash", "Stand back", "Use color"], ["התקרבו", "השתמשו בפלאש", "התרחקו", "השתמשו בצבע"], "נאמר 'get closer'."], ["What happens when you move closer?", "מה קורה כשמתקרבים?", ["Details appear", "The picture gets dark", "It blurs", "It shrinks"], ["פרטים מופיעים", "התמונה חשוכה", "מטשטשת", "מצטמצמת"], "נאמר 'details appear'."]],
    ),
    L(
      "I once met a man who walked across the whole country, from the north to the south. It took him three months, and he slept wherever he found a roof. When I asked why, he said that driving shows you the road, but walking shows you the people. He added that he had never felt so rich.",
      "פעם פגשתי אדם שהלך לאורך כל המדינה, מצפון לדרום. זה לקח לו שלושה חודשים, והוא ישן בכל מקום שמצא גג. כששאלתי למה, הוא אמר שנסיעה מראה לך את הכביש, אבל הליכה מראה לך את האנשים. הוא הוסיף שמעולם לא הרגיש עשיר כל כך.",
      [["How long did the walk take?", "כמה זמן ההליכה לקחה?", ["Three months", "Three days", "One year", "Ten days"], ["שלושה חודשים", "שלושה ימים", "שנה", "עשרה ימים"], "נאמר 'three months'."], ["What does walking show you?", "מה הליכה מראה לך?", ["The people", "The road", "The map", "The time"], ["את האנשים", "את הכביש", "את המפה", "את הזמן"], "נאמר 'walking shows you the people'."]],
    ),
  ],
};
