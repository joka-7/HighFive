// Round 16 of additional Reading and Listening content — A2, batch 2 (items 86–123).
//
// The A2 course has 199 lessons and one reading and one listening per lesson, so
// rounds 16–18 add the 113 that round 15 left missing. Same shape as round 15:
// fully bilingual (`textHe` / `transcriptHe`, `questionHe` + `optionsHe`), two
// questions per item, every explanation quoting the text. Written from the A1
// and A2 word cards so the vocabulary gate (CURATED_TOLERANCE in
// src/services/content.ts) lets each item through; `node scripts/check-curated.mjs A2
// --from 86` verifies that. Topics are tracked in docs/CONTENT-TOPICS.md.

const R = (title, text, textHe, glossary, questions) => ({ title, text, textHe, glossary, questions });
const g = (word, partOfSpeech, definition, example, translation) => ({ word, partOfSpeech, definition, example, translation });
const L = (transcript, transcriptHe, questions) => ({ transcript, transcriptHe, questions });

// The right answer is written first and moved to a rotating position, so the
// correct option is not always the first one shown.
let slot = 0;
const q = (question, questionHe, right, rightHe, wrong, wrongHe, explanation) => {
  const at = slot++ % 4;
  const place = (a, r) => [...a.slice(0, at), r, ...a.slice(at)];
  return { question, questionHe, options: place(wrong, right), optionsHe: place(wrongHe, rightHe), correctIndex: at, explanation };
};

// --- READING ---------------------------------------------------------------
export const MORE_READINGS16 = {
  A2: [
    R(
      "The Lost Umbrella (המטרייה שאבדה)",
      "It was raining when I left the bus. I looked for my umbrella, but it was not in my bag. I called the bus company, and a kind woman found it under a seat. I picked it up the next day.",
      "ירד גשם כשיצאתי מהאוטובוס. חיפשתי את המטרייה שלי, אבל היא לא הייתה בתיק. התקשרתי לחברת האוטובוסים, ואישה נחמדה מצאה אותה מתחת למושב. לקחתי אותה למחרת.",
      [g("umbrella", "noun", "מה שמגן עלינו מהגשם", "I looked for my umbrella.", "מטרייה"), g("seat", "noun", "מקום לשבת עליו", "She found it under a seat.", "מושב")],
      [q("Where was the umbrella?", "איפה הייתה המטרייה?", "Under a seat", "מתחת למושב", ["In my bag", "At school", "On the bus roof"], ["בתיק שלי", "בבית הספר", "על גג האוטובוס"], "כתוב 'under a seat'."), q("When did the writer get it back?", "מתי הכותב קיבל אותה בחזרה?", "The next day", "למחרת", ["The same night", "A week later", "Never"], ["באותו לילה", "שבוע אחרי", "אף פעם"], "כתוב 'the next day'.")],
    ),
    R(
      "A New Sofa (ספה חדשה)",
      "Last week my parents bought a new sofa. It is big and grey, and it is very soft. The men brought it to our house, but it did not fit through the door. They had to take the door off, and my brother laughed all afternoon.",
      "בשבוע שעבר ההורים שלי קנו ספה חדשה. היא גדולה ואפורה, והיא רכה מאוד. הגברים הביאו אותה לבית שלנו, אבל היא לא נכנסה דרך הדלת. הם היו צריכים להוריד את הדלת, והאח שלי צחק כל אחר הצהריים.",
      [g("soft", "adjective", "לא קשה, נעים לשבת עליו", "The sofa is very soft.", "רך"), g("fit", "verb", "להיכנס במקום בגודל הנכון", "It did not fit through the door.", "להיכנס")],
      [q("What was the problem?", "מה הייתה הבעיה?", "The sofa did not fit through the door", "הספה לא נכנסה דרך הדלת", ["The sofa was broken", "The sofa was too small", "The men were late"], ["הספה הייתה שבורה", "הספה הייתה קטנה מדי", "הגברים איחרו"], "כתוב 'it did not fit through the door'."), q("What color is the sofa?", "באיזה צבע הספה?", "Grey", "אפורה", ["Blue", "Red", "Brown"], ["כחולה", "אדומה", "חומה"], "כתוב 'big and grey'.")],
    ),
    R(
      "Painting My Room (צובע את החדר)",
      "I wanted a new color for my room, so I asked Dad to help me paint it. We chose light blue. First we moved the bed and covered the floor. It took two days, and now my room looks bigger and brighter.",
      "רציתי צבע חדש לחדר שלי, אז ביקשתי מאבא שיעזור לי לצבוע אותו. בחרנו בכחול בהיר. קודם הזזנו את המיטה וכיסינו את הרצפה. זה לקח יומיים, ועכשיו החדר שלי נראה גדול ובהיר יותר.",
      [g("paint", "verb", "לשים צבע על קיר", "We paint the room.", "לצבוע"), g("cover", "verb", "לשים משהו מעל משהו אחר", "We covered the floor.", "לכסות")],
      [q("Who helped with the painting?", "מי עזר בצביעה?", "Dad", "אבא", ["Mom", "A friend", "My brother"], ["אמא", "חבר", "האח שלי"], "כתוב 'asked Dad to help me'."), q("How long did it take?", "כמה זמן זה לקח?", "Two days", "יומיים", ["One hour", "A week", "One day"], ["שעה", "שבוע", "יום אחד"], "כתוב 'It took two days'.")],
    ),
    R(
      "The Spare Key (המפתח הנוסף)",
      "Yesterday I came home and I could not find my key. Nobody was at home, and it was getting cold. Then I remembered the spare key under the flower pot. I opened the door and made a hot cup of tea.",
      "אתמול הגעתי הביתה ולא מצאתי את המפתח שלי. אף אחד לא היה בבית, ונהיה קר. אז נזכרתי במפתח הנוסף מתחת לעציץ. פתחתי את הדלת והכנתי כוס תה חם.",
      [g("spare", "adjective", "נוסף, בשביל מקרה הצורך", "I have a spare key.", "רזרבי"), g("remember", "verb", "לא לשכוח, להזכר", "Then I remembered the key.", "לזכור")],
      [q("Where was the spare key?", "איפה היה המפתח הנוסף?", "Under the flower pot", "מתחת לעציץ", ["In my bag", "At school", "Under the door"], ["בתיק שלי", "בבית הספר", "מתחת לדלת"], "כתוב 'under the flower pot'."), q("What did the writer do after opening the door?", "מה הכותב עשה אחרי שפתח את הדלת?", "Made some tea", "הכין תה", ["Went to sleep", "Called Mom", "Cooked dinner"], ["הלך לישון", "התקשר לאמא", "בישל ארוחת ערב"], "כתוב 'made a hot cup of tea'.")],
    ),
    R(
      "The Leaking Tap (הברז הדולף)",
      "The tap in our kitchen was dripping all night. I could hear it from my bed and I could not sleep. In the morning Dad closed it hard, but it still dripped. We called a man, and he fixed it in ten minutes.",
      "הברז במטבח שלנו טפטף כל הלילה. שמעתי אותו מהמיטה ולא יכולתי לישון. בבוקר אבא סגר אותו חזק, אבל הוא עדיין טפטף. התקשרנו לאיש, והוא תיקן אותו בעשר דקות.",
      [g("tap", "noun", "מה שפותחים כדי לקבל מים", "The tap was dripping.", "ברז"), g("fix", "verb", "לתקן", "He fixed it in ten minutes.", "לתקן")],
      [q("Why could the writer not sleep?", "למה הכותב לא הצליח לישון?", "The tap was dripping", "הברז טפטף", ["It was too hot", "Dad was loud", "The dog was ill"], ["היה חם מדי", "אבא היה רועש", "הכלב היה חולה"], "כתוב 'dripping all night'."), q("How long did the man take?", "כמה זמן לקח לאיש?", "Ten minutes", "עשר דקות", ["Two hours", "One day", "Five minutes"], ["שעתיים", "יום אחד", "חמש דקות"], "כתוב 'fixed it in ten minutes'.")],
    ),
    R(
      "A Lazy Sunday (יום ראשון עצלן)",
      "Sunday is the only day I do not have to get up early. I stay in bed until ten, and then I eat a big breakfast in my pajamas. After that I read a book on the sofa. My mother says I am the laziest person in the house.",
      "יום ראשון הוא היום היחיד שאני לא צריך לקום בו מוקדם. אני נשאר במיטה עד עשר, ואז אוכל ארוחת בוקר גדולה בפיג'מה. אחר כך אני קורא ספר על הספה. אמא שלי אומרת שאני האדם העצלן ביותר בבית.",
      [g("lazy", "adjective", "לא אוהב לעבוד", "My mother says I am lazy.", "עצלן"), g("pajamas", "noun", "בגדים שלובשים בלילה", "I eat breakfast in my pajamas.", "פיג'מה")],
      [q("What time does the writer get up on Sunday?", "באיזו שעה הכותב קם ביום ראשון?", "At ten", "בעשר", ["At six", "At eight", "At noon"], ["בשש", "בשמונה", "בצהריים"], "כתוב 'stay in bed until ten'."), q("What does the writer do after breakfast?", "מה הכותב עושה אחרי ארוחת הבוקר?", "Reads a book", "קורא ספר", ["Plays football", "Goes shopping", "Washes the car"], ["משחק כדורגל", "הולך לקניות", "שוטף את האוטו"], "כתוב 'I read a book on the sofa'.")],
    ),
    R(
      "The School Bus Driver (נהג האוטובוס של בית הספר)",
      "Our bus driver is called Moshe, and he knows every child by name. Every morning he says hello with a big smile. When it rains, he waits for the children who run late. We all like him very much.",
      "נהג האוטובוס שלנו קוראים לו משה, והוא מכיר כל ילד בשמו. בכל בוקר הוא אומר שלום בחיוך גדול. כשיורד גשם, הוא מחכה לילדים שרצים באיחור. כולנו אוהבים אותו מאוד.",
      [g("driver", "noun", "מי שנוהג ברכב", "Moshe is our bus driver.", "נהג"), g("smile", "noun", "הבעה שמחה בפנים", "He says hello with a smile.", "חיוך")],
      [q("What does the driver know?", "מה הנהג יודע?", "Every child's name", "את השם של כל ילד", ["Every street", "Every song", "Every teacher"], ["כל רחוב", "כל שיר", "כל מורה"], "כתוב 'knows every child by name'."), q("What does he do when it rains?", "מה הוא עושה כשיורד גשם?", "He waits for late children", "הוא מחכה לילדים שמאחרים", ["He drives fast", "He stays home", "He plays music"], ["הוא נוסע מהר", "הוא נשאר בבית", "הוא מנגן מוזיקה"], "כתוב 'he waits for the children who run late'.")],
    ),
    R(
      "The Lost Pencil Case (קלמר שאבד)",
      "On Monday I lost my pencil case. It was blue, and my grandmother gave it to me for my birthday. I looked in the classroom, in the yard, and in the lunch room. At last the teacher found it in the library.",
      "ביום שני איבדתי את הקלמר שלי. הוא היה כחול, וסבתא שלי נתנה לי אותו ליום ההולדת. חיפשתי בכיתה, בחצר ובחדר האוכל. לבסוף המורה מצאה אותו בספרייה.",
      [g("pencil case", "noun", "קופסה לעטים ולעפרונות", "I lost my pencil case.", "קלמר"), g("yard", "noun", "שטח פתוח ליד בית הספר", "I looked in the yard.", "חצר")],
      [q("Who gave the writer the pencil case?", "מי נתן לכותב את הקלמר?", "Grandmother", "סבתא", ["Dad", "A friend", "The teacher"], ["אבא", "חבר", "המורה"], "כתוב 'my grandmother gave it to me'."), q("Where was it found?", "איפה הוא נמצא?", "In the library", "בספרייה", ["In the yard", "In the lunch room", "At home"], ["בחצר", "בחדר האוכל", "בבית"], "כתוב 'in the library'.")],
    ),
    R(
      "A Hard Question (שאלה קשה)",
      "In the math test there was one very hard question. I thought about it for ten minutes, but I did not know the answer. Then I sat quietly and started again from the beginning. This time I found the mistake and got it right.",
      "במבחן במתמטיקה הייתה שאלה אחת קשה מאוד. חשבתי עליה עשר דקות, אבל לא ידעתי את התשובה. אז ישבתי בשקט והתחלתי שוב מההתחלה. הפעם מצאתי את הטעות והצלחתי.",
      [g("hard", "adjective", "לא קל", "There was one hard question.", "קשה"), g("mistake", "noun", "משהו שעשינו לא נכון", "I found the mistake.", "טעות")],
      [q("How long did the writer think about the question?", "כמה זמן הכותב חשב על השאלה?", "Ten minutes", "עשר דקות", ["One hour", "One minute", "All day"], ["שעה", "דקה", "כל היום"], "כתוב 'for ten minutes'."), q("How did the writer solve it?", "איך הכותב פתר אותה?", "Started again and found the mistake", "התחיל שוב ומצא את הטעות", ["Asked a friend", "Looked at the book", "Guessed the answer"], ["שאל חבר", "הסתכל בספר", "ניחש את התשובה"], "כתוב 'started again... found the mistake'.")],
    ),
    R(
      "The Reading Club (חוג הקריאה)",
      "Every Tuesday after school, six of us meet in the library for the reading club. Each week one person chooses a book and tells the others about it. Last week Ron told us about a story with a dragon. Now all of us want to read it.",
      "בכל יום שלישי אחרי בית הספר, שישה מאיתנו נפגשים בספרייה לחוג הקריאה. בכל שבוע אדם אחד בוחר ספר ומספר עליו לאחרים. בשבוע שעבר רון סיפר לנו על סיפור עם דרקון. עכשיו כולנו רוצים לקרוא אותו.",
      [g("club", "noun", "קבוצה של אנשים עם תחביב משותף", "I am in the reading club.", "חוג"), g("dragon", "noun", "חיה גדולה מהסיפורים שנושפת אש", "The story has a dragon.", "דרקון")],
      [q("When does the club meet?", "מתי החוג נפגש?", "Every Tuesday", "בכל יום שלישי", ["Every Monday", "Every Friday", "Every day"], ["בכל יום שני", "בכל יום שישי", "כל יום"], "כתוב 'Every Tuesday after school'."), q("What was Ron's story about?", "על מה היה הסיפור של רון?", "A dragon", "דרקון", ["A boat", "A horse", "A king"], ["סירה", "סוס", "מלך"], "כתוב 'a story with a dragon'.")],
    ),
    R(
      "A Class Trip to the Museum (טיול כיתה למוזיאון)",
      "Last Thursday our class went to the museum of history. We saw old coins, old clothes, and a very old map of our city. The guide asked us many questions, and I knew three answers. I want to go there again with my family.",
      "ביום חמישי שעבר הכיתה שלנו הלכה למוזיאון להיסטוריה. ראינו מטבעות ישנים, בגדים ישנים ומפה ישנה מאוד של העיר שלנו. המדריך שאל אותנו הרבה שאלות, ואני ידעתי שלוש תשובות. אני רוצה ללכת לשם שוב עם המשפחה שלי.",
      [g("coin", "noun", "כסף קטן ממתכת", "We saw old coins.", "מטבע"), g("guide", "noun", "מי שמסביר לתיירים", "The guide asked many questions.", "מדריך")],
      [q("What did the class see?", "מה הכיתה ראתה?", "Old coins, clothes and a map", "מטבעות, בגדים ומפה ישנים", ["Dinosaurs", "Paintings of flowers", "Cars"], ["דינוזאורים", "ציורי פרחים", "מכוניות"], "כתוב 'old coins, old clothes, and a very old map'."), q("How many answers did the writer know?", "כמה תשובות הכותב ידע?", "Three", "שלוש", ["One", "Ten", "All of them"], ["אחת", "עשר", "את כולן"], "כתוב 'I knew three answers'.")],
    ),
    R(
      "Learning English with Songs (לומדים אנגלית עם שירים)",
      "My cousin says the best way to learn English is with songs. I listen to one song every evening and read the words. At first I did not understand much, but now I know many words. Last night I sang a whole song without a mistake.",
      "בן הדוד שלי אומר שהדרך הטובה ביותר ללמוד אנגלית היא עם שירים. אני מקשיב לשיר אחד בכל ערב וקורא את המילים. בהתחלה לא הבנתי הרבה, אבל עכשיו אני יודע הרבה מילים. אתמול בלילה שרתי שיר שלם בלי טעות.",
      [g("song", "noun", "מוזיקה עם מילים", "I listen to one song every evening.", "שיר"), g("whole", "adjective", "שלם, כולו", "I sang a whole song.", "שלם")],
      [q("What does the cousin say?", "מה בן הדוד אומר?", "Songs are the best way to learn English", "שירים הם הדרך הטובה ביותר ללמוד אנגלית", ["English is easy", "Songs are boring", "Books are better"], ["אנגלית קלה", "שירים משעממים", "ספרים טובים יותר"], "כתוב 'the best way to learn English is with songs'."), q("What did the writer do last night?", "מה הכותב עשה אתמול בלילה?", "Sang a whole song", "שר שיר שלם", ["Wrote a song", "Lost a book", "Went to a concert"], ["כתב שיר", "איבד ספר", "הלך להופעה"], "כתוב 'I sang a whole song'.")],
    ),
    R(
      "Breakfast for Mom (ארוחת בוקר לאמא)",
      "On Mother's Day I got up early and made breakfast for my mom. I made eggs, toast and a fruit salad. I carried everything to her bed on a big plate. She was so happy that she almost cried.",
      "ביום האם קמתי מוקדם והכנתי ארוחת בוקר לאמא שלי. הכנתי ביצים, טוסט וסלט פירות. הבאתי הכול למיטה שלה על צלחת גדולה. היא שמחה כל כך שכמעט בכתה.",
      [g("toast", "noun", "לחם קלוי", "I made toast.", "טוסט"), g("plate", "noun", "כלי שמניחים עליו אוכל", "I carried it on a big plate.", "צלחת")],
      [q("Who did the writer make breakfast for?", "בשביל מי הכותב הכין ארוחת בוקר?", "His mom", "אמא שלו", ["His sister", "His teacher", "His friend"], ["אחותו", "המורה שלו", "חבר שלו"], "כתוב 'made breakfast for my mom'."), q("How did the mother feel?", "איך אמא הרגישה?", "Very happy", "שמחה מאוד", ["Angry", "Tired", "Bored"], ["כועסת", "עייפה", "משועממת"], "כתוב 'so happy that she almost cried'.")],
    ),
    R(
      "The Ice Cream Truck (משאית הגלידה)",
      "Every afternoon in summer, an ice cream truck comes to our street. We hear its music from far away, and all the children run outside. I always buy chocolate, but my sister likes lemon. It costs ten shekels, so I save my money all week.",
      "בכל אחר צהריים בקיץ משאית גלידה מגיעה לרחוב שלנו. אנחנו שומעים את המוזיקה שלה מרחוק, וכל הילדים רצים החוצה. אני תמיד קונה שוקולד, אבל אחותי אוהבת לימון. זה עולה עשרה שקלים, אז אני חוסך כסף כל השבוע.",
      [g("truck", "noun", "רכב גדול", "An ice cream truck comes.", "משאית"), g("save", "verb", "לא להוציא כסף עכשיו", "I save my money all week.", "לחסוך")],
      [q("How do the children know the truck is coming?", "איך הילדים יודעים שהמשאית מגיעה?", "They hear its music", "הם שומעים את המוזיקה שלה", ["They see a sign", "Their mom tells them", "They hear a bell at school"], ["הם רואים שלט", "אמא אומרת להם", "הם שומעים פעמון בבית הספר"], "כתוב 'We hear its music from far away'."), q("What does the sister like?", "מה אחותו אוהבת?", "Lemon", "לימון", ["Chocolate", "Orange", "Coffee"], ["שוקולד", "תפוז", "קפה"], "כתוב 'my sister likes lemon'.")],
    ),
    R(
      "Fresh Bread (לחם טרי)",
      "On Friday morning my father goes to the bakery near our house. He comes back with fresh bread, and the whole house smells wonderful. We eat it warm with butter and cheese. Nothing from the supermarket tastes as good.",
      "ביום שישי בבוקר אבא שלי הולך למאפייה שליד הבית שלנו. הוא חוזר עם לחם טרי, וכל הבית מריח נהדר. אנחנו אוכלים אותו חם עם חמאה וגבינה. שום דבר מהסופרמרקט לא טעים כל כך.",
      [g("bakery", "noun", "חנות שמוכרת לחם", "He goes to the bakery.", "מאפייה"), g("butter", "noun", "משהו שמורחים על לחם", "We eat it with butter.", "חמאה")],
      [q("When does Dad go to the bakery?", "מתי אבא הולך למאפייה?", "On Friday morning", "ביום שישי בבוקר", ["On Monday night", "Every evening", "On Sunday"], ["ביום שני בלילה", "כל ערב", "ביום ראשון"], "כתוב 'On Friday morning'."), q("How do they eat the bread?", "איך הם אוכלים את הלחם?", "Warm, with butter and cheese", "חם, עם חמאה וגבינה", ["Cold, with jam", "In soup", "With fish"], ["קר, עם ריבה", "בתוך מרק", "עם דג"], "כתוב 'warm with butter and cheese'.")],
    ),
    R(
      "The Burnt Toast (הטוסט השרוף)",
      "This morning I was in a hurry, and I forgot the toast in the machine. Soon the kitchen was full of smoke, and the alarm started to ring. I opened the window and threw the toast away. My little sister said, \"Again?\"",
      "הבוקר מיהרתי, ושכחתי את הטוסט במכונה. בקרוב המטבח התמלא עשן, והאזעקה התחילה לצלצל. פתחתי את החלון וזרקתי את הטוסט. אחותי הקטנה אמרה, \"שוב?\"",
      [g("smoke", "noun", "מה שיוצא מאש", "The kitchen was full of smoke.", "עשן"), g("alarm", "noun", "מכשיר שמצלצל חזק כשיש סכנה", "The alarm started to ring.", "אזעקה")],
      [q("Why was there smoke?", "למה היה עשן?", "The toast burned", "הטוסט נשרף", ["Dad cooked fish", "A fire outside", "The oven broke"], ["אבא בישל דג", "שריפה בחוץ", "התנור התקלקל"], "כתוב 'I forgot the toast'."), q("What did the sister say?", "מה אחותו אמרה?", "\"Again?\"", "\"שוב?\"", ["\"Well done!\"", "\"I am hungry.\"", "\"Call Dad.\""], ["\"כל הכבוד!\"", "\"אני רעבה.\"", "\"תתקשר לאבא.\""], "כתוב 'Again?'.")],
    ),
    R(
      "A Lemonade Stand (דוכן לימונדה)",
      "On the hottest day of the summer, my friend and I opened a lemonade stand. We made the drink with lemons, sugar and a lot of ice. We sold thirty cups at five shekels each. With the money we bought a football.",
      "ביום החם ביותר בקיץ, חבר שלי ואני פתחנו דוכן לימונדה. הכנו את המשקה מלימונים, סוכר והרבה קרח. מכרנו שלושים כוסות בחמישה שקלים כל אחת. בכסף קנינו כדורגל.",
      [g("lemon", "noun", "פרי צהוב וחמוץ", "We made it with lemons.", "לימון"), g("sell", "verb", "לתת משהו תמורת כסף", "We sold thirty cups.", "למכור")],
      [q("How many cups did they sell?", "כמה כוסות הם מכרו?", "Thirty", "שלושים", ["Five", "Fifty", "Ten"], ["חמש", "חמישים", "עשר"], "כתוב 'sold thirty cups'."), q("What did they buy with the money?", "מה הם קנו בכסף?", "A football", "כדורגל", ["A bike", "A game", "Ice cream"], ["אופניים", "משחק", "גלידה"], "כתוב 'we bought a football'.")],
    ),
    R(
      "Soup for a Cold (מרק להצטננות)",
      "When I have a cold, my grandmother makes me chicken soup. She puts in carrots, potatoes and a lot of love. I drink it in bed with a blanket around me. I always feel better the next morning.",
      "כשאני מצונן, סבתא שלי מכינה לי מרק עוף. היא שמה בו גזר, תפוחי אדמה והרבה אהבה. אני שותה אותו במיטה עם שמיכה סביבי. תמיד אני מרגיש טוב יותר למחרת בבוקר.",
      [g("cold", "noun", "מחלה עם אף סתום", "I have a cold.", "הצטננות"), g("blanket", "noun", "בד חם שמכסים בו את הגוף", "I have a blanket around me.", "שמיכה")],
      [q("What soup does Grandmother make?", "איזה מרק סבתא מכינה?", "Chicken soup", "מרק עוף", ["Tomato soup", "Fish soup", "Onion soup"], ["מרק עגבניות", "מרק דגים", "מרק בצל"], "כתוב 'chicken soup'."), q("How does the writer feel the next morning?", "איך הכותב מרגיש למחרת בבוקר?", "Better", "טוב יותר", ["Worse", "Hungry and cold", "Very tired"], ["גרוע יותר", "רעב וקר", "עייף מאוד"], "כתוב 'I always feel better'.")],
    ),
    R(
      "The Cafe on the Corner (בית הקפה בפינה)",
      "There is a small cafe on the corner of our street. The owner knows my name and always asks about my day. I go there on Saturday morning to do my homework and drink hot chocolate. It is quiet, and nobody is in a hurry.",
      "יש בית קפה קטן בפינת הרחוב שלנו. הבעלים מכיר את השם שלי ותמיד שואל על היום שלי. אני הולך לשם בשבת בבוקר כדי להכין שיעורי בית ולשתות שוקו חם. שקט שם, ואף אחד לא ממהר.",
      [g("owner", "noun", "מי שהעסק שלו", "The owner knows my name.", "בעלים"), g("quiet", "adjective", "בלי רעש", "The cafe is quiet.", "שקט")],
      [q("When does the writer go to the cafe?", "מתי הכותב הולך לבית הקפה?", "On Saturday morning", "בשבת בבוקר", ["On Monday night", "Every evening", "On Friday afternoon"], ["ביום שני בלילה", "כל ערב", "ביום שישי אחר הצהריים"], "כתוב 'on Saturday morning'."), q("Why does the writer like it?", "למה הכותב אוהב אותו?", "It is quiet and nobody is in a hurry", "שקט שם ואף אחד לא ממהר", ["It is cheap", "It is very big", "His friends work there"], ["זה זול", "זה גדול מאוד", "החברים שלו עובדים שם"], "כתוב 'It is quiet, and nobody is in a hurry'.")],
    ),
    R(
      "A Broken Arm (יד שבורה)",
      "Last month I fell off my bike and broke my arm. The doctor said I must rest it, and all my friends came to visit me. For six weeks I could not play sports or swim. Now my arm feels weak but fine, and I can ride my bike again.",
      "בחודש שעבר נפלתי מהאופניים ושברתי את היד. הרופא אמר שאני חייב לתת לה לנוח, וכל החברים שלי באו לבקר אותי. במשך שישה שבועות לא יכולתי לעשות ספורט או לשחות. עכשיו היד שלי מרגישה חלשה אבל בסדר, ואני יכול לרכב שוב על האופניים.",
      [g("broke", "verb", "שבר", "I broke my arm.", "שברתי"), g("weak", "adjective", "לא חזק", "My arm feels weak.", "חלש")],
      [q("How did the writer break the arm?", "איך הכותב שבר את היד?", "He fell off his bike", "הוא נפל מהאופניים", ["He fell at school", "He played football", "He fell down the stairs"], ["הוא נפל בבית הספר", "הוא שיחק כדורגל", "הוא נפל במדרגות"], "כתוב 'fell off my bike'."), q("How long did he rest his arm?", "כמה זמן הוא נתן ליד לנוח?", "Six weeks", "שישה שבועות", ["One day", "Two years", "Six days"], ["יום אחד", "שנתיים", "שישה ימים"], "כתוב 'For six weeks'.")],
    ),
    R(
      "The Toothache (כאב שיניים)",
      "On Sunday night I had a terrible toothache. I could not eat or sleep, so my mother called the dentist early in the morning. He found a small hole and fixed it. Now I brush my teeth twice a day and eat fewer sweets.",
      "במוצאי יום ראשון היה לי כאב שיניים נורא. לא יכולתי לאכול או לישון, אז אמא שלי התקשרה לרופא השיניים מוקדם בבוקר. הוא מצא חור קטן ותיקן אותו. עכשיו אני מצחצח שיניים פעמיים ביום ואוכל פחות ממתקים.",
      [g("toothache", "noun", "כאב בשן", "I had a terrible toothache.", "כאב שיניים"), g("brush", "verb", "לנקות בעזרת מברשת", "I brush my teeth twice a day.", "לצחצח")],
      [q("Who called the dentist?", "מי התקשר לרופא השיניים?", "His mother", "אמא שלו", ["His father", "His teacher", "He did"], ["אבא שלו", "המורה שלו", "הוא עצמו"], "כתוב 'my mother called the dentist'."), q("What does the writer do now?", "מה הכותב עושה עכשיו?", "Brushes twice a day and eats fewer sweets", "מצחצח פעמיים ביום ואוכל פחות ממתקים", ["Eats more sweets", "Never visits the dentist", "Drinks more juice"], ["אוכל יותר ממתקים", "לא הולך לרופא שיניים", "שותה יותר מיץ"], "כתוב 'twice a day and eat fewer sweets'.")],
    ),
    R(
      "Morning Exercise (פעילות בוקר)",
      "I started to exercise every morning before school. I run for ten minutes and jump twenty times. At first it was very hard, and my arms hurt. After a month I feel stronger and I wake up with more energy.",
      "התחלתי להתאמן כל בוקר לפני בית הספר. אני רץ עשר דקות וקופץ עשרים פעמים. בהתחלה זה היה קשה מאוד, והידיים כאבו לי. אחרי חודש אני מרגיש חזק יותר וקם עם יותר אנרגיה.",
      [g("exercise", "verb", "לעשות פעילות גופנית", "I exercise every morning.", "להתאמן"), g("energy", "noun", "כוח לעשות דברים", "I wake up with more energy.", "אנרגיה")],
      [q("When does the writer exercise?", "מתי הכותב מתאמן?", "Every morning before school", "כל בוקר לפני בית הספר", ["After dinner", "On weekends only", "At night"], ["אחרי ארוחת ערב", "רק בסופי שבוע", "בלילה"], "כתוב 'every morning before school'."), q("How does the writer feel after a month?", "איך הכותב מרגיש אחרי חודש?", "Stronger", "חזק יותר", ["Weaker", "Bored", "Sick"], ["חלש יותר", "משועמם", "חולה"], "כתוב 'I feel stronger'.")],
    ),
    R(
      "Drinking More Water (שותים יותר מים)",
      "My doctor says I do not drink enough water. Now I carry a big bottle to school and fill it twice a day. At first I forgot all the time, so I put a note on my desk. Now my headaches are almost gone.",
      "הרופא שלי אומר שאני לא שותה מספיק מים. עכשיו אני לוקח בקבוק גדול לבית הספר וממלא אותו פעמיים ביום. בהתחלה שכחתי כל הזמן, אז שמתי פתק על השולחן. עכשיו כאבי הראש שלי כמעט נעלמו.",
      [g("bottle", "noun", "כלי לשתייה", "I carry a big bottle.", "בקבוק"), g("headache", "noun", "כאב בראש", "My headaches are almost gone.", "כאב ראש")],
      [q("What does the writer carry to school?", "מה הכותב לוקח לבית הספר?", "A big water bottle", "בקבוק מים גדול", ["A big lunch box", "A radio", "A heavy bag"], ["קופסת אוכל גדולה", "רדיו", "תיק כבד"], "כתוב 'a big bottle'."), q("What helped him remember?", "מה עזר לו לזכור?", "A note on his desk", "פתק על השולחן", ["A phone alarm", "His friend", "A song"], ["שעון מעורר בטלפון", "החבר שלו", "שיר"], "כתוב 'a note on my desk'.")],
    ),
    R(
      "A Weekend in Eilat (סוף שבוע באילת)",
      "Last winter my family spent a weekend in Eilat. The weather was warm, so we swam in the sea and saw colorful fish. In the evening we walked along the beach and ate dinner outside. I did not want to come home.",
      "בחורף שעבר המשפחה שלי בילתה סוף שבוע באילת. מזג האוויר היה חם, אז שחינו בים וראינו דגים צבעוניים. בערב הלכנו לאורך החוף ואכלנו ארוחת ערב בחוץ. לא רציתי לחזור הביתה.",
      [g("colorful", "adjective", "עם הרבה צבעים", "We saw colorful fish.", "צבעוני"), g("weekend", "noun", "שבת וגם יום שישי או ראשון", "We spent a weekend in Eilat.", "סוף שבוע")],
      [q("What did the family see in the sea?", "מה המשפחה ראתה בים?", "Colorful fish", "דגים צבעוניים", ["Big boats", "A shark", "Many birds"], ["סירות גדולות", "כריש", "הרבה ציפורים"], "כתוב 'colorful fish'."), q("Where did they eat dinner?", "איפה הם אכלו ארוחת ערב?", "Outside", "בחוץ", ["At home", "On a boat", "In a hotel room"], ["בבית", "על סירה", "בחדר במלון"], "כתוב 'ate dinner outside'.")],
    ),
    R(
      "The Bus Station (התחנה המרכזית)",
      "The bus station in our city is big and always busy. People run to catch their buses, and a voice calls the numbers all day. I once got on the wrong bus and ended up in a different town. Now I always check the number twice.",
      "תחנת האוטובוסים בעיר שלנו גדולה ותמיד עמוסה. אנשים רצים לתפוס את האוטובוסים שלהם, וקול קורא מספרים כל היום. פעם עליתי על האוטובוס הלא נכון והגעתי לעיר אחרת. עכשיו אני תמיד בודק את המספר פעמיים.",
      [g("busy", "adjective", "מלא אנשים ופעילות", "The station is always busy.", "עמוס"), g("catch", "verb", "להספיק לעלות על", "People run to catch their buses.", "לתפוס")],
      [q("What happened once?", "מה קרה פעם?", "The writer took the wrong bus", "הכותב עלה על האוטובוס הלא נכון", ["The writer lost a bag", "The bus did not come", "The writer fell asleep"], ["הכותב איבד תיק", "האוטובוס לא הגיע", "הכותב נרדם"], "כתוב 'got on the wrong bus'."), q("What does the writer do now?", "מה הכותב עושה עכשיו?", "Checks the number twice", "בודק את המספר פעמיים", ["Takes a taxi", "Stays at home", "Asks a friend"], ["לוקח מונית", "נשאר בבית", "שואל חבר"], "כתוב 'I always check the number twice'.")],
    ),
    R(
      "A Hotel Room (חדר במלון)",
      "We stayed in a small hotel near the sea. Our room was on the third floor, and the window looked at the water. The bed was big, and there was a basket of fruit on the table. In the morning we had breakfast on the roof.",
      "התארחנו במלון קטן ליד הים. החדר שלנו היה בקומה השלישית, והחלון הביט אל המים. המיטה הייתה גדולה, והיה סל פירות על השולחן. בבוקר אכלנו ארוחת בוקר על הגג.",
      [g("floor", "noun", "קומה בבניין", "Our room was on the third floor.", "קומה"), g("roof", "noun", "החלק העליון של בניין", "We had breakfast on the roof.", "גג")],
      [q("Which floor was the room on?", "באיזו קומה היה החדר?", "The third", "השלישית", ["The first", "The second", "The tenth"], ["הראשונה", "השנייה", "העשירית"], "כתוב 'on the third floor'."), q("Where did they have breakfast?", "איפה הם אכלו ארוחת בוקר?", "On the roof", "על הגג", ["In the room", "In the garden", "At the beach"], ["בחדר", "בגינה", "בחוף"], "כתוב 'breakfast on the roof'.")],
    ),
    R(
      "Buying Train Tickets (קונים כרטיסי רכבת)",
      "I wanted to go to my aunt's house by train, so I went to the ticket machine. The screen was in Hebrew, English and Arabic, and I chose English. I used my card and the machine gave me two tickets. A man next to me did not know how to use it, so I helped him.",
      "רציתי להגיע לבית של דודתי ברכבת, אז הלכתי למכונת הכרטיסים. המסך היה בעברית, באנגלית ובערבית, ובחרתי באנגלית. השתמשתי בכרטיס האשראי והמכונה נתנה לי שני כרטיסים. איש לידי לא ידע איך להשתמש בה, אז עזרתי לו.",
      [g("ticket", "noun", "נייר שמאפשר לנסוע", "The machine gave me two tickets.", "כרטיס"), g("screen", "noun", "המקום במכשיר שבו רואים תמונות", "The screen was in three languages.", "מסך")],
      [q("Which language did the writer choose?", "באיזו שפה הכותב בחר?", "English", "אנגלית", ["Hebrew", "Arabic", "French"], ["עברית", "ערבית", "צרפתית"], "כתוב 'I chose English'."), q("How did the writer help the man?", "איך הכותב עזר לאיש?", "He showed him how to use the machine", "הוא הראה לו איך להשתמש במכונה", ["He gave him money", "He bought his ticket", "He called a worker"], ["הוא נתן לו כסף", "הוא קנה לו כרטיס", "הוא קרא לעובד"], "כתוב 'did not know how to use it, so I helped him'.")],
    ),
    R(
      "The Taxi Ride (נסיעה במונית)",
      "It was late at night and the buses did not run, so I took a taxi home. The driver was friendly and told me about his family. The road was empty, and we arrived in fifteen minutes. It cost sixty shekels, and I said thank you.",
      "היה מאוחר בלילה והאוטובוסים לא נסעו, אז לקחתי מונית הביתה. הנהג היה ידידותי וסיפר לי על המשפחה שלו. הדרך הייתה ריקה, והגענו בתוך חמש עשרה דקות. זה עלה שישים שקלים, ואמרתי תודה.",
      [g("taxi", "noun", "רכב שנוסעים בו תמורת כסף", "I took a taxi home.", "מונית"), g("empty", "adjective", "בלי אנשים או דברים", "The road was empty.", "ריק")],
      [q("Why did the writer take a taxi?", "למה הכותב לקח מונית?", "The buses did not run", "האוטובוסים לא נסעו", ["He lost his bus pass", "It was raining", "He was in a hurry"], ["הוא איבד כרטיס", "ירד גשם", "הוא מיהר"], "כתוב 'the buses did not run'."), q("How much did the ride cost?", "כמה עלתה הנסיעה?", "Sixty shekels", "שישים שקלים", ["Six shekels", "A hundred shekels", "Twenty shekels"], ["שישה שקלים", "מאה שקלים", "עשרים שקלים"], "כתוב 'It cost sixty shekels'.")],
    ),
    R(
      "A Trip to the Desert (טיול במדבר)",
      "We drove to the desert early on Friday morning. The sand was golden, and the sky was very blue. We walked for two hours and drank a lot of water. At night we looked at the stars, and I counted more than a hundred.",
      "נסענו למדבר מוקדם בבוקר יום שישי. החול היה זהוב, והשמיים היו כחולים מאוד. הלכנו שעתיים ושתינו הרבה מים. בלילה הסתכלנו על הכוכבים, וספרתי יותר ממאה.",
      [g("desert", "noun", "מקום יבש עם הרבה חול", "We drove to the desert.", "מדבר"), g("sand", "noun", "גרגירים קטנים על החוף", "The sand was golden.", "חול")],
      [q("How long did they walk?", "כמה זמן הם הלכו?", "Two hours", "שעתיים", ["Ten minutes", "All night", "Five hours"], ["עשר דקות", "כל הלילה", "חמש שעות"], "כתוב 'walked for two hours'."), q("What did the writer count at night?", "מה הכותב ספר בלילה?", "Stars", "כוכבים", ["Cars", "Rocks", "Birds"], ["מכוניות", "סלעים", "ציפורים"], "כתוב 'I counted more than a hundred' stars.")],
    ),
    R(
      "The Hill Train (הרכבת במעלה ההר)",
      "In the north we took a little train up a high hill. The train moved slowly, and the houses below looked like toys. My little brother was afraid at first, but he soon began to smile. At the top we had a picnic and enjoyed the view.",
      "בצפון עלינו ברכבת קטנה במעלה גבעה גבוהה. הרכבת נעה לאט, והבתים למטה נראו כמו צעצועים. אחי הקטן פחד בהתחלה, אבל מהר מאוד התחיל לחייך. למעלה עשינו פיקניק ונהנינו מהנוף.",
      [g("view", "noun", "מה שרואים מלמעלה", "We enjoyed the view.", "נוף"), g("afraid", "adjective", "מפחד", "My brother was afraid at first.", "מפחד")],
      [q("How did the houses look?", "איך הבתים נראו?", "Like toys", "כמו צעצועים", ["Very big", "Very old", "Like boats"], ["גדולים מאוד", "ישנים מאוד", "כמו סירות"], "כתוב 'looked like toys'."), q("How did the little brother feel at first?", "איך האח הקטן הרגיש בהתחלה?", "Afraid", "מפוחד", ["Hungry", "Angry", "Sleepy"], ["רעב", "כועס", "ישנוני"], "כתוב 'was afraid at first'.")],
    ),
    R(
      "A Boat Ride (שיט בסירה)",
      "On my birthday my uncle took us out on his small boat. The sea was calm, and the sun was warm. We stopped in the middle of the water and jumped in to swim. When I looked back, the beach was very small.",
      "ביום ההולדת שלי דוד שלי לקח אותנו לשיט בסירה הקטנה שלו. הים היה שקט, והשמש הייתה חמימה. עצרנו באמצע המים וקפצנו לשחות. כשהסתכלתי אחורה, החוף נראה קטן מאוד.",
      [g("calm", "adjective", "שקט, בלי גלים", "The sea was calm.", "רגוע"), g("jump", "verb", "לקפוץ", "We jumped in to swim.", "לקפוץ")],
      [q("Whose boat was it?", "של מי הייתה הסירה?", "The writer's uncle's", "של הדוד של הכותב", ["His father's", "His teacher's", "His cousin's"], ["של אבא שלו", "של המורה שלו", "של בן הדוד שלו"], "כתוב 'my uncle took us out on his small boat'."), q("What did they do in the middle of the water?", "מה הם עשו באמצע המים?", "They swam", "הם שחו", ["They ate lunch", "They fished", "They slept"], ["הם אכלו ארוחת צהריים", "הם דגו", "הם ישנו"], "כתוב 'jumped in to swim'.")],
    ),
    R(
      "A Walk in the Forest (הליכה ביער)",
      "On Saturday we walked in the forest near our town. The air was fresh and it smelled of trees and flowers. We saw a squirrel, and it ran up a tree very fast. My father showed us how to follow the signs so we did not get lost.",
      "בשבת הלכנו ביער שליד העיירה שלנו. האוויר היה צח והוא הריח מעצים ופרחים. ראינו סנאי, והוא רץ במעלה עץ מהר מאוד. אבא הראה לנו איך ללכת לפי השלטים כדי שלא נלך לאיבוד.",
      [g("forest", "noun", "מקום עם הרבה עצים", "We walked in the forest.", "יער"), g("sign", "noun", "לוח שמראה לאן ללכת", "Follow the signs.", "שלט")],
      [q("What animal did they see?", "איזו חיה הם ראו?", "A squirrel", "סנאי", ["A cat", "A bird", "A horse"], ["חתול", "ציפור", "סוס"], "כתוב 'We saw a squirrel'."), q("How did they stay on the path?", "איך הם נשארו על השביל?", "They followed the signs", "הם הלכו לפי השלטים", ["They used a phone", "They asked a guide", "They followed a dog"], ["הם השתמשו בטלפון", "הם שאלו מדריך", "הם הלכו אחרי כלב"], "כתוב 'follow the signs'.")],
    ),
    R(
      "Sunrise at the Beach (זריחה בחוף)",
      "My friend and I got up at four in the morning to see the sunrise. We sat on the cold sand and waited. The sky changed from black to orange, and then the sun came up over the sea. It was so beautiful that we did not speak.",
      "החבר שלי ואני קמנו בארבע בבוקר כדי לראות את הזריחה. ישבנו על החול הקר וחיכינו. השמיים השתנו משחור לכתום, ואז השמש עלתה מעל הים. זה היה כל כך יפה שלא דיברנו.",
      [g("sunrise", "noun", "הרגע שבו השמש עולה", "We got up to see the sunrise.", "זריחה"), g("beautiful", "adjective", "יפה מאוד", "It was so beautiful.", "יפה")],
      [q("What time did they get up?", "באיזו שעה הם קמו?", "At four", "בארבע", ["At seven", "At noon", "At nine"], ["בשבע", "בצהריים", "בתשע"], "כתוב 'at four in the morning'."), q("What color was the sky before the sun came up?", "באיזה צבע היו השמיים לפני שהשמש עלתה?", "Black, then orange", "שחור ואז כתום", ["Green", "Red and blue", "Pink and white"], ["ירוק", "אדום וכחול", "ורוד ולבן"], "כתוב 'from black to orange'.")],
    ),
    R(
      "My Part-Time Job (העבודה החלקית שלי)",
      "I am sixteen, and I work in a shoe shop on Thursdays and Fridays. I help people find the right size and I put the boxes back on the shelves. The pay is not high, but I am learning how to talk to customers. My boss says I am polite and quick.",
      "אני בן שש עשרה, ואני עובד בחנות נעליים בימי חמישי ושישי. אני עוזר לאנשים למצוא את המידה הנכונה ומחזיר את הקופסאות למדפים. השכר לא גבוה, אבל אני לומד איך לדבר עם לקוחות. המנהל שלי אומר שאני מנומס ומהיר.",
      [g("customer", "noun", "מי שקונה בחנות", "I learn how to talk to customers.", "לקוח"), g("boss", "noun", "מי שמנהל את העבודה", "My boss says I am polite.", "מנהל")],
      [q("Where does the writer work?", "איפה הכותב עובד?", "In a shoe shop", "בחנות נעליים", ["In a restaurant", "In a bank", "At a school"], ["במסעדה", "בבנק", "בבית ספר"], "כתוב 'in a shoe shop'."), q("What does the boss say?", "מה המנהל אומר?", "The writer is polite and quick", "הכותב מנומס ומהיר", ["The writer is late", "The writer is lazy", "The writer is too loud"], ["הכותב מאחר", "הכותב עצלן", "הכותב רועש מדי"], "כתוב 'polite and quick'.")],
    ),
    R(
      "A Delivery Driver (נהג משלוחים)",
      "My neighbour drives a truck and delivers packages all day. He leaves at six in the morning and brings about eighty boxes to people's doors. Sometimes nobody is at home, and he has to come back later. He says the best part of the job is seeing happy faces.",
      "השכן שלי נוהג במשאית ומשלח חבילות כל היום. הוא יוצא בשש בבוקר ומביא כשמונים קופסאות לדלתות של אנשים. לפעמים אף אחד לא בבית, והוא צריך לחזור אחר כך. הוא אומר שהחלק הטוב ביותר בעבודה הוא לראות פנים שמחות.",
      [g("package", "noun", "קופסה שנשלחת בדואר", "He delivers packages.", "חבילה"), g("deliver", "verb", "להביא משהו לבית של מישהו", "He delivers boxes all day.", "למסור")],
      [q("How many boxes does he deliver?", "כמה קופסאות הוא מוסר?", "About eighty", "בערך שמונים", ["About eight", "About eight hundred", "About fifty"], ["בערך שמונה", "בערך שמונה מאות", "בערך חמישים"], "כתוב 'about eighty boxes'."), q("What is the best part of his job?", "מה החלק הטוב ביותר בעבודה שלו?", "Seeing happy faces", "לראות פנים שמחות", ["Driving fast", "Getting a lot of money", "Finishing early"], ["לנהוג מהר", "לקבל הרבה כסף", "לסיים מוקדם"], "כתוב 'seeing happy faces'.")],
    ),
    R(
      "A Visit to the Bank (ביקור בבנק)",
      "Last week my father took me to the bank to open my first account. A woman asked for my ID and told me about the card. I put in two hundred shekels from my birthday money. Now I can see how my money grows.",
      "בשבוע שעבר אבא לקח אותי לבנק כדי לפתוח את החשבון הראשון שלי. אישה ביקשה את תעודת הזהות שלי וסיפרה לי על הכרטיס. הפקדתי מאתיים שקלים מכסף יום ההולדת שלי. עכשיו אני יכול לראות איך הכסף שלי גדל.",
      [g("account", "noun", "מקום בבנק לשמור בו כסף", "I opened my first account.", "חשבון"), g("grow", "verb", "להיות יותר גדול", "I see how my money grows.", "לגדול")],
      [q("Why did the writer go to the bank?", "למה הכותב הלך לבנק?", "To open an account", "כדי לפתוח חשבון", ["To get a job", "To change money", "To pay a bill"], ["כדי למצוא עבודה", "כדי להחליף כסף", "כדי לשלם חשבון"], "כתוב 'to open my first account'."), q("Where did the money come from?", "מאיפה הגיע הכסף?", "His birthday", "יום ההולדת שלו", ["His job", "His uncle", "The bank"], ["העבודה שלו", "הדוד שלו", "הבנק"], "כתוב 'from my birthday money'.")],
    ),
    R(
      "A Bargain at the Market (מציאה בשוק)",
      "At the market I saw a nice leather bag for two hundred shekels. That was too much, so I asked the man for a better price. He smiled and said one hundred and fifty. I said yes, and I still use that bag every day.",
      "בשוק ראיתי תיק עור יפה במאתיים שקלים. זה היה יותר מדי, אז ביקשתי מהאיש מחיר טוב יותר. הוא חייך ואמר מאה וחמישים. הסכמתי, ואני עדיין משתמש בתיק הזה כל יום.",
      [g("price", "noun", "כמה משהו עולה", "I asked for a better price.", "מחיר"), g("leather", "noun", "חומר מעור של חיה", "I saw a leather bag.", "עור")],
      [q("What was the first price?", "מה היה המחיר הראשון?", "Two hundred shekels", "מאתיים שקלים", ["Fifty shekels", "A hundred shekels", "Five hundred shekels"], ["חמישים שקלים", "מאה שקלים", "חמש מאות שקלים"], "כתוב 'for two hundred shekels'."), q("How much did the writer pay?", "כמה הכותב שילם?", "A hundred and fifty", "מאה וחמישים", ["Two hundred", "Fifty", "A hundred"], ["מאתיים", "חמישים", "מאה"], "כתוב 'one hundred and fifty'.")],
    ),
    R(
      "The Yard Sale (מכירת חצר)",
      "We cleaned the house and found many things we did not need. On Saturday we put old books, toys and clothes on a table outside. People walked by and some of them bought things. At the end of the day we made enough money for a family dinner.",
      "ניקינו את הבית ומצאנו הרבה דברים שלא היינו צריכים. בשבת שמנו ספרים, צעצועים ובגדים ישנים על שולחן בחוץ. אנשים עברו ובחלק מהם קנו דברים. בסוף היום הרווחנו מספיק כסף לארוחת ערב משפחתית.",
      [g("toy", "noun", "משהו שילדים משחקים בו", "We sold old toys.", "צעצוע"), g("enough", "adverb", "כמות מספיקה", "We made enough money.", "מספיק")],
      [q("What did the family sell?", "מה המשפחה מכרה?", "Old books, toys and clothes", "ספרים, צעצועים ובגדים ישנים", ["Food", "A car", "Furniture"], ["אוכל", "אוטו", "רהיטים"], "כתוב 'old books, toys and clothes'."), q("What did they do with the money?", "מה הם עשו עם הכסף?", "They had a family dinner", "הם אכלו ארוחת ערב משפחתית", ["They bought a TV", "They went on a trip", "They gave it away"], ["הם קנו טלוויזיה", "הם יצאו לטיול", "הם נתנו אותו"], "כתוב 'enough money for a family dinner'.")],
    ),
  ],
};

// --- LISTENING -------------------------------------------------------------
export const MORE_LISTENINGS16 = {
  A2: [
    L(
      "Hello, this is Doctor Levi's office. Your dog is ready to go home. The doctor fixed his leg, and he is feeling fine. Please keep him quiet for three days, and do not let him run. You can pick him up before six today.",
      "שלום, זה המשרד של ד\"ר לוי. הכלב שלך מוכן ללכת הביתה. הרופא תיקן לו את הרגל, והוא מרגיש בסדר. בבקשה שמרו עליו רגוע שלושה ימים, ואל תתנו לו לרוץ. אפשר לקחת אותו היום לפני שש.",
      [q("What did the doctor do for the dog?", "מה הרופא עשה לכלב?", "Fixed his leg", "תיקן לו את הרגל", ["Gave him a bath", "Gave him food", "Took him for a walk"], ["רחץ אותו", "נתן לו אוכל", "לקח אותו לטיול"], "נאמר 'fixed his leg'."), q("What must the owner not do?", "מה הבעלים לא צריך לעשות?", "Let him run", "לתת לו לרוץ", ["Give him water", "Take him outside", "Feed him"], ["לתת לו מים", "להוציא אותו החוצה", "להאכיל אותו"], "נאמר 'do not let him run'.")],
    ),
    L(
      "Good morning, class. Today we are going to the park for our science lesson. Please wear your hat and bring a bottle of water. We will meet at the school gate at nine. If it rains, we will stay inside and watch a film.",
      "בוקר טוב, כיתה. היום אנחנו הולכים לפארק לשיעור המדעים שלנו. בבקשה לבשו כובע והביאו בקבוק מים. ניפגש בשער בית הספר בתשע. אם ירד גשם, נישאר בפנים ונצפה בסרט.",
      [q("Where will the class meet?", "איפה הכיתה תיפגש?", "At the school gate", "בשער בית הספר", ["At the park", "In the library", "At the bus stop"], ["בפארק", "בספרייה", "בתחנת האוטובוס"], "נאמר 'at the school gate at nine'."), q("What will they do if it rains?", "מה הם יעשו אם ירד גשם?", "Watch a film inside", "יצפו בסרט בפנים", ["Go home", "Go to the museum", "Do a test"], ["ילכו הביתה", "ילכו למוזיאון", "יעשו מבחן"], "נאמר 'stay inside and watch a film'.")],
    ),
    L(
      "Hi, it is Yael. I am at the supermarket, and I need your help. Do we need milk or only bread? I also see that tomatoes are cheap today. Please call me back in two minutes, because I am almost at the cash desk.",
      "היי, זאת יעל. אני בסופרמרקט, ואני צריכה את העזרה שלך. אנחנו צריכים חלב או רק לחם? אני גם רואה שעגבניות זולות היום. בבקשה תתקשר אליי בעוד שתי דקות, כי אני כמעט בקופה.",
      [q("Where is Yael?", "איפה יעל?", "At the supermarket", "בסופרמרקט", ["At school", "At home", "At the library"], ["בבית ספר", "בבית", "בספרייה"], "נאמר 'I am at the supermarket'."), q("What is cheap today?", "מה זול היום?", "Tomatoes", "עגבניות", ["Bread", "Milk", "Fish"], ["לחם", "חלב", "דגים"], "נאמר 'tomatoes are cheap today'.")],
    ),
    L(
      "Welcome to the museum of art. The tour starts in five minutes at the front desk. It takes one hour, and it is free for children under twelve. Please turn off your phones, and stay with the guide. We hope you enjoy the pictures.",
      "ברוכים הבאים למוזיאון לאמנות. הסיור מתחיל בעוד חמש דקות ליד דלפק הקבלה. הוא נמשך שעה, והוא חינם לילדים מתחת לגיל שתים עשרה. בבקשה כבו את הטלפונים, והישארו עם המדריך. אנחנו מקווים שתיהנו מהתמונות.",
      [q("How long is the tour?", "כמה זמן נמשך הסיור?", "One hour", "שעה", ["Five minutes", "Two hours", "Half a day"], ["חמש דקות", "שעתיים", "חצי יום"], "נאמר 'It takes one hour'."), q("Who goes in free?", "מי נכנס חינם?", "Children under twelve", "ילדים מתחת לגיל שתים עשרה", ["Teachers", "Everyone", "Old people"], ["מורים", "כולם", "אנשים מבוגרים"], "נאמר 'free for children under twelve'.")],
    ),
    L(
      "Hello, this is the bus company. We found a black bag on bus number twenty. There is a computer and a notebook inside. If this is yours, please come to our office on Main Street. Bring your ID, and we will give it back to you.",
      "שלום, זו חברת האוטובוסים. מצאנו תיק שחור באוטובוס מספר עשרים. יש בפנים מחשב ומחברת. אם זה שלך, בבקשה בוא למשרד שלנו ברחוב הראשי. הבא תעודה מזהה, ונחזיר לך אותו.",
      [q("Where was the bag found?", "איפה התיק נמצא?", "On a bus", "באוטובוס", ["In a shop", "In a park", "At a school"], ["בחנות", "בפארק", "בבית ספר"], "נאמר 'on bus number twenty'."), q("What should the owner bring?", "מה הבעלים צריך להביא?", "An ID", "תעודה מזהה", ["The ticket", "A photo", "Some money"], ["את הכרטיס", "תמונה", "קצת כסף"], "נאמר 'Bring your ID'.")],
    ),
    L(
      "Hi, it is your grandfather. I am sorry, but I cannot come to dinner tonight. My knee hurts, and the doctor says I must rest. Please save me some of the soup. I will come on Friday instead, and I will bring a cake.",
      "היי, זה סבא שלך. אני מצטער, אבל אני לא יכול לבוא לארוחת הערב הערב. הברך שלי כואבת, והרופא אומר שאני חייב לנוח. בבקשה שמרו לי קצת מהמרק. אבוא ביום שישי במקום, ואביא עוגה.",
      [q("Why can't Grandfather come?", "למה סבא לא יכול לבוא?", "His knee hurts", "הברך שלו כואבת", ["He is at work", "He is abroad", "He has no car"], ["הוא בעבודה", "הוא בחו\"ל", "אין לו אוטו"], "נאמר 'My knee hurts'."), q("What will he bring on Friday?", "מה הוא יביא ביום שישי?", "A cake", "עוגה", ["Soup", "Flowers", "Bread"], ["מרק", "פרחים", "לחם"], "נאמר 'I will bring a cake'.")],
    ),
    L(
      "Good evening, and welcome to the town hall. Tonight we talk about the new park. The park will have a playground, a small lake and many trees. It will open next summer. After the talk, you can ask questions and drink some coffee.",
      "ערב טוב, וברוכים הבאים לבניין העירייה. הערב אנחנו מדברים על הפארק החדש. בפארק יהיו מגרש משחקים, אגם קטן והרבה עצים. הוא ייפתח בקיץ הבא. אחרי ההרצאה אפשר לשאול שאלות ולשתות קפה.",
      [q("What will the park have?", "מה יהיה בפארק?", "A playground and a small lake", "מגרש משחקים ואגם קטן", ["A big hotel", "A cinema", "A zoo"], ["מלון גדול", "קולנוע", "גן חיות"], "נאמר 'a playground, a small lake'."), q("When will the park open?", "מתי הפארק ייפתח?", "Next summer", "בקיץ הבא", ["Tomorrow", "Next month", "Next winter"], ["מחר", "בחודש הבא", "בחורף הבא"], "נאמר 'next summer'.")],
    ),
    L(
      "This is a message for the parents of class six. Because of the strike, the school buses will not run on Monday. Lessons will start at nine, not eight. Please bring your children by car or on foot. We are sorry for the trouble.",
      "זו הודעה להורי כיתה ו'. בגלל השביתה, אוטובוסי בית הספר לא ייסעו ביום שני. השיעורים יתחילו בתשע, לא בשמונה. בבקשה הביאו את הילדים ברכב או ברגל. אנחנו מצטערים על הטרחה.",
      [q("What will not run on Monday?", "מה לא ייסע ביום שני?", "The school buses", "אוטובוסי בית הספר", ["The trains", "The taxis", "The lessons"], ["הרכבות", "המוניות", "השיעורים"], "נאמר 'school buses will not run'."), q("When will lessons start?", "מתי השיעורים יתחילו?", "At nine", "בתשע", ["At eight", "At ten", "At noon"], ["בשמונה", "בעשר", "בצהריים"], "נאמר 'start at nine, not eight'.")],
    ),
    L(
      "Hi, this is the electric company. Tomorrow morning we will turn off the power in your street for two hours. We need to fix a problem. This will happen between nine and eleven. Please charge your phones tonight, and thank you for understanding.",
      "היי, זו חברת החשמל. מחר בבוקר נכבה את החשמל ברחוב שלכם לשעתיים. אנחנו צריכים לתקן תקלה. זה יקרה בין תשע לאחת עשרה. בבקשה טענו את הטלפונים הלילה, ותודה על ההבנה.",
      [q("How long will the power be off?", "לכמה זמן החשמל יהיה כבוי?", "Two hours", "שעתיים", ["All day", "Ten minutes", "One night"], ["כל היום", "עשר דקות", "לילה אחד"], "נאמר 'for two hours'."), q("What should people do tonight?", "מה אנשים צריכים לעשות הלילה?", "Charge their phones", "לטעון את הטלפונים", ["Buy candles", "Call the company", "Leave the house"], ["לקנות נרות", "להתקשר לחברה", "לעזוב את הבית"], "נאמר 'charge your phones tonight'.")],
    ),
    L(
      "Hello, welcome to the cake shop. Today we have fresh rolls, chocolate cake and apple cake. The apple cake comes out of the oven at four. If you want one, please tell us now, because they finish quickly. Thank you, and have a nice day.",
      "שלום, ברוכים הבאים לחנות העוגות. היום יש לנו לחמניות טריות, עוגת שוקולד ועוגת תפוחים. עוגת התפוחים יוצאת מהתנור בארבע. אם אתם רוצים אחת, בבקשה תגידו לנו עכשיו, כי הן נגמרות מהר. תודה, ויום נעים.",
      [q("When does the apple cake come out of the oven?", "מתי עוגת התפוחים יוצאת מהתנור?", "At four", "בארבע", ["At noon", "At six", "At eight"], ["בצהריים", "בשש", "בשמונה"], "נאמר 'comes out of the oven at four'."), q("Why should you tell them now?", "למה כדאי להגיד להם עכשיו?", "The cakes finish quickly", "העוגות נגמרות מהר", ["It is cheaper now", "The shop is closing", "The oven is broken"], ["זה זול יותר עכשיו", "החנות נסגרת", "התנור שבור"], "נאמר 'they finish quickly'.")],
    ),
    L(
      "Hi, it is Eli. I am on my way to the party, but I took the wrong road. I am near the big gas station now. Can somebody tell me how to get to your house? I think I need to turn left at the traffic light.",
      "היי, זה אלי. אני בדרך למסיבה, אבל טעיתי בדרך. אני עכשיו ליד תחנת הדלק הגדולה. מישהו יכול להגיד לי איך מגיעים אליכם הביתה? אני חושב שאני צריך לפנות שמאלה ברמזור.",
      [q("What is Eli's problem?", "מה הבעיה של אלי?", "He is lost", "הוא הלך לאיבוד", ["His car is broken", "He is ill", "He is late for work"], ["האוטו שלו מקולקל", "הוא חולה", "הוא מאחר לעבודה"], "נאמר 'I took the wrong road'."), q("Where is he now?", "איפה הוא עכשיו?", "Near a gas station", "ליד תחנת דלק", ["At the party", "At a school", "At the airport"], ["במסיבה", "בבית ספר", "בשדה התעופה"], "נאמר 'near the big gas station'.")],
    ),
    L(
      "Today's weather report: it will be cold in the morning, about five degrees, with some fog. By noon the sun will come out, and it will be around eighteen. In the evening, expect wind and light rain. Take a coat when you leave home.",
      "תחזית מזג האוויר להיום: בבוקר יהיה קר, בערך חמש מעלות, עם קצת ערפל. עד הצהריים תצא השמש, ויהיו בערך שמונה עשרה מעלות. בערב צפויים רוח וגשם קל. קחו מעיל כשאתם יוצאים מהבית.",
      [q("What will the weather be like in the morning?", "איך יהיה מזג האוויר בבוקר?", "Cold, with some fog", "קר, עם קצת ערפל", ["Hot and sunny", "Windy and wet", "Warm and clear"], ["חם ושמשי", "סוער וגשום", "חמים ובהיר"], "נאמר 'cold in the morning... some fog'."), q("What should people take?", "מה אנשים צריכים לקחת?", "A coat", "מעיל", ["A hat", "A map", "A towel"], ["כובע", "מפה", "מגבת"], "נאמר 'Take a coat'.")],
    ),
    L(
      "Hello, this is the pizza shop. I am sorry, but your order is going to be late. We have many orders tonight, and one of our drivers is ill. It will arrive in about forty minutes. Because of the delay, we will give you a free drink.",
      "שלום, זו חנות הפיצה. אני מצטער, אבל ההזמנה שלכם תאחר. יש לנו הרבה הזמנות הערב, ואחד הנהגים שלנו חולה. היא תגיע בעוד כארבעים דקות. בגלל העיכוב, נתן לכם משקה חינם.",
      [q("Why is the order late?", "למה ההזמנה מאחרת?", "There are many orders and a driver is ill", "יש הרבה הזמנות ונהג חולה", ["The shop is closed", "It is raining", "The oven is broken"], ["החנות סגורה", "יורד גשם", "התנור מקולקל"], "נאמר 'many orders... one of our drivers is ill'."), q("What will the customer get for free?", "מה הלקוח יקבל בחינם?", "A drink", "משקה", ["A pizza", "A cake", "Some salad"], ["פיצה", "עוגה", "קצת סלט"], "נאמר 'a free drink'.")],
    ),
    L(
      "Hi, it is Tamar. I wanted to say thank you for the present. I love the scarf, and the color is perfect. I wore it to school today, and my friends said it is beautiful. Please say thank you to Grandma too.",
      "היי, זאת תמר. רציתי להגיד תודה על המתנה. אני מאוד אוהבת את הצעיף, והצבע מושלם. לבשתי אותו היום לבית הספר, והחברות שלי אמרו שהוא יפה. בבקשה תגידי תודה גם לסבתא.",
      [q("What was the present?", "מהי המתנה?", "A scarf", "צעיף", ["A hat", "A book", "A bag"], ["כובע", "ספר", "תיק"], "נאמר 'I love the scarf'."), q("Where did Tamar wear it today?", "איפה תמר לבשה אותו היום?", "To school", "לבית הספר", ["To a party", "To the beach", "To work"], ["למסיבה", "לחוף", "לעבודה"], "נאמר 'I wore it to school today'.")],
    ),
    L(
      "Good afternoon, this is the phone shop. The new phone you ordered is ready. Please come to the shop with your receipt in the next seven days. If you do not come, we will give it to somebody else. You can also ask us to bring it to your home.",
      "צהריים טובים, זו חנות הטלפונים. הטלפון החדש שהזמנת מוכן. בבקשה בוא לחנות עם הקבלה בתוך שבעה ימים. אם לא תבוא, ניתן אותו למישהו אחר. אפשר גם לבקש שנביא אותו אליך הביתה.",
      [q("What is ready?", "מה מוכן?", "A new phone", "טלפון חדש", ["A new bag", "A new bike", "A new coat"], ["תיק חדש", "אופניים חדשים", "מעיל חדש"], "נאמר 'The new phone you ordered is ready'."), q("How long does the customer have?", "כמה זמן יש ללקוח?", "Seven days", "שבעה ימים", ["One day", "Two months", "A year"], ["יום אחד", "חודשיים", "שנה"], "נאמר 'in the next seven days'.")],
    ),
    L(
      "Welcome to the farm. Please do not feed the animals, because they have special food. You can touch the rabbits, but wash your hands after that. The horses are in the far field, and the show starts at two. Children must stay with an adult.",
      "ברוכים הבאים לחווה. בבקשה אל תאכילו את החיות, כי יש להן אוכל מיוחד. אפשר לגעת בארנבים, אבל תשטפו ידיים אחר כך. הסוסים נמצאים בשדה הרחוק, וההצגה מתחילה בשתיים. ילדים חייבים להישאר עם מבוגר.",
      [q("What should visitors not do?", "מה המבקרים לא צריכים לעשות?", "Feed the animals", "להאכיל את החיות", ["Take photos", "Touch the rabbits", "Visit the horses"], ["לצלם", "לגעת בארנבים", "לבקר את הסוסים"], "נאמר 'do not feed the animals'."), q("When does the show start?", "מתי ההצגה מתחילה?", "At two", "בשתיים", ["At one", "At four", "At noon"], ["באחת", "בארבע", "בצהריים"], "נאמר 'the show starts at two'.")],
    ),
    L(
      "Hi, it is Ben. I forgot my homework at home, and the teacher is angry. Can you please take a picture of page twelve and send it to me? I think the answers are on the last two lines. I need it before the lesson starts in ten minutes.",
      "היי, זה בן. שכחתי את שיעורי הבית בבית, והמורה כועסת. אתה יכול בבקשה לצלם את עמוד שתים עשרה ולשלוח לי? אני חושב שהתשובות בשתי השורות האחרונות. אני צריך את זה לפני שהשיעור מתחיל בעוד עשר דקות.",
      [q("What did Ben forget?", "מה בן שכח?", "His homework", "את שיעורי הבית", ["His coat", "His lunch", "His keys"], ["את המעיל", "את האוכל", "את המפתחות"], "נאמר 'I forgot my homework'."), q("What does he ask his friend to send?", "מה הוא מבקש מהחבר לשלוח?", "A picture of a page", "תמונה של עמוד", ["A message to the teacher", "A book", "Some money"], ["הודעה למורה", "ספר", "קצת כסף"], "נאמר 'take a picture of page twelve'.")],
    ),
    L(
      "Hello, this is the city library. We are starting a free English club for teenagers. It will meet every Monday at five o'clock. You can speak, play games and watch short films. If you want to join, please come to the front desk and give us your name.",
      "שלום, זו ספריית העיר. אנחנו פותחים חוג אנגלית חינם לבני נוער. הוא ייפגש בכל יום שני בחמש. אפשר לדבר, לשחק משחקים ולצפות בסרטים קצרים. אם רוצים להצטרף, בבקשה בואו לדלפק הקבלה ותגידו לנו את השם שלכם.",
      [q("Who is the club for?", "למי החוג מיועד?", "Teenagers", "בני נוער", ["Old people", "Small children", "Teachers"], ["אנשים מבוגרים", "ילדים קטנים", "מורים"], "נאמר 'English club for teenagers'."), q("When does it meet?", "מתי הוא נפגש?", "Every Monday at five", "בכל יום שני בחמש", ["Every Friday", "Every morning", "Once a month"], ["בכל יום שישי", "כל בוקר", "פעם בחודש"], "נאמר 'every Monday at five o'clock'.")],
    ),
    L(
      "Good morning, this is the doctor's office. Your test results are ready, and everything looks fine. You do not need to come back. Please remember to drink water, sleep well and walk every day. Have a nice week.",
      "בוקר טוב, זה משרד הרופא. תוצאות הבדיקות שלך מוכנות, והכול נראה בסדר. אין צורך לחזור. בבקשה זכור לשתות מים, לישון טוב וללכת כל יום. שיהיה לך שבוע נעים.",
      [q("What do the results show?", "מה התוצאות מראות?", "Everything is fine", "הכול בסדר", ["A bad cold", "A broken leg", "A big problem"], ["הצטננות קשה", "רגל שבורה", "בעיה גדולה"], "נאמר 'everything looks fine'."), q("What advice does the office give?", "איזו עצה המשרד נותן?", "Drink water, sleep well and walk", "לשתות מים, לישון טוב וללכת", ["Eat more sweets", "Stay in bed", "Stop working"], ["לאכול יותר ממתקים", "להישאר במיטה", "להפסיק לעבוד"], "נאמר 'drink water, sleep well and walk every day'.")],
    ),
    L(
      "Hi, everyone, this is Coach Ron. We have a football game on Saturday against the school from the next town. The bus leaves at eight in the morning from the school gate. Please bring your blue shirt, your shoes and a bottle of water. Do not be late.",
      "היי לכולם, כאן המאמן רון. יש לנו משחק כדורגל בשבת נגד בית הספר מהעיירה הסמוכה. האוטובוס יוצא בשמונה בבוקר משער בית הספר. בבקשה הביאו את החולצה הכחולה, את הנעליים ובקבוק מים. אל תאחרו.",
      [q("When does the bus leave?", "מתי האוטובוס יוצא?", "At eight in the morning", "בשמונה בבוקר", ["At noon", "At six", "At night"], ["בצהריים", "בשש", "בלילה"], "נאמר 'leaves at eight in the morning'."), q("What should the players bring?", "מה השחקנים צריכים להביא?", "A blue shirt, shoes and water", "חולצה כחולה, נעליים ומים", ["A red shirt and a ball", "A coat and a book", "Money and food"], ["חולצה אדומה וכדור", "מעיל וספר", "כסף ואוכל"], "נאמר 'your blue shirt, your shoes and a bottle of water'.")],
    ),
    L(
      "This is the radio. Here is the traffic report. There is a big truck in the middle of the road near the bridge, and the cars are moving very slowly. Try to use the old road through the village. It will take ten more minutes, but it is quicker than waiting.",
      "זה הרדיו. הנה דוח התנועה. יש משאית גדולה באמצע הכביש ליד הגשר, והמכוניות נעות לאט מאוד. נסו להשתמש בכביש הישן דרך הכפר. זה ייקח עשר דקות יותר, אבל זה מהיר יותר מלחכות.",
      [q("Where is the problem?", "איפה הבעיה?", "Near the bridge", "ליד הגשר", ["In the village", "At the airport", "In the city center"], ["בכפר", "בשדה התעופה", "במרכז העיר"], "נאמר 'near the bridge'."), q("What do they advise drivers to do?", "מה הם ממליצים לנהגים?", "Use the old road", "להשתמש בכביש הישן", ["Wait in the car", "Go home", "Drive fast"], ["לחכות באוטו", "ללכת הביתה", "לנסוע מהר"], "נאמר 'use the old road through the village'.")],
    ),
    L(
      "Hi, it is Noa. I am at the hospital, but do not worry. My grandmother fell this morning, and we brought her here. The doctor says her leg is not broken. She is going to stay one night, and we can visit her tomorrow.",
      "היי, זאת נועה. אני בבית החולים, אבל אל תדאגו. סבתא שלי נפלה הבוקר, והבאנו אותה לכאן. הרופא אומר שהרגל שלה לא שבורה. היא תישאר לילה אחד, ואפשר לבקר אותה מחר.",
      [q("Why is Noa at the hospital?", "למה נועה בבית החולים?", "Her grandmother fell", "סבתא שלה נפלה", ["She is ill", "She works there", "She broke her arm"], ["היא חולה", "היא עובדת שם", "היא שברה את היד"], "נאמר 'My grandmother fell'."), q("When can they visit?", "מתי אפשר לבקר?", "Tomorrow", "מחר", ["Tonight", "Next week", "Today at noon"], ["הלילה", "בשבוע הבא", "היום בצהריים"], "נאמר 'we can visit her tomorrow'.")],
    ),
    L(
      "Hello, welcome to the hotel. Your room number is two hundred and four, on the second floor. Breakfast is from seven to ten in the dining room. The pool is on the roof, and it is open until eleven at night. If you need help, press nine on the phone.",
      "שלום, ברוכים הבאים למלון. מספר החדר שלכם הוא מאתיים וארבע, בקומה השנייה. ארוחת הבוקר מתקיימת משבע עד עשר בחדר האוכל. הבריכה על הגג, והיא פתוחה עד אחת עשרה בלילה. אם אתם צריכים עזרה, לחצו תשע בטלפון.",
      [q("Where is the pool?", "איפה הבריכה?", "On the roof", "על הגג", ["In the garden", "In the basement", "Next to the beach"], ["בגינה", "במרתף", "ליד החוף"], "נאמר 'The pool is on the roof'."), q("What should guests press for help?", "מה אורחים צריכים ללחוץ כדי לקבל עזרה?", "Nine", "תשע", ["One", "Zero", "Five"], ["אחת", "אפס", "חמש"], "נאמר 'press nine on the phone'.")],
    ),
    L(
      "Hi, it is Omer. I am sorry, but I cannot come to football practice today. I have a very bad headache, and my mother wants me to stay in bed. Please tell the coach. I hope to be better by Thursday, and I will see you then.",
      "היי, זה עומר. אני מצטער, אבל אני לא יכול לבוא היום לאימון כדורגל. יש לי כאב ראש חזק מאוד, ואמא שלי רוצה שאישאר במיטה. בבקשה תגיד למאמן. אני מקווה להרגיש טוב יותר עד יום חמישי, ואראה אותך אז.",
      [q("Why can't Omer come?", "למה עומר לא יכול לבוא?", "He has a headache", "יש לו כאב ראש", ["He has a test", "He is on a trip", "He lost his shoes"], ["יש לו מבחן", "הוא בטיול", "הוא איבד את הנעליים"], "נאמר 'a very bad headache'."), q("When does he hope to be better?", "מתי הוא מקווה להרגיש טוב יותר?", "By Thursday", "עד יום חמישי", ["By tonight", "By next month", "By Sunday"], ["עד הערב", "עד החודש הבא", "עד יום ראשון"], "נאמר 'better by Thursday'.")],
    ),
    L(
      "Excuse me, passengers. The train is stopping at the next station for five minutes. If you want to buy a drink or something to eat, you can get off. Please do not forget your bags, and be back on the train before the doors close.",
      "סליחה, נוסעים. הרכבת עוצרת בתחנה הבאה לחמש דקות. אם אתם רוצים לקנות משקה או משהו לאכול, אפשר לרדת. בבקשה אל תשכחו את התיקים, וחזרו לרכבת לפני שהדלתות נסגרות.",
      [q("How long will the train stop?", "כמה זמן הרכבת תעצור?", "Five minutes", "חמש דקות", ["One hour", "Ten minutes", "All night"], ["שעה", "עשר דקות", "כל הלילה"], "נאמר 'for five minutes'."), q("What may passengers do?", "מה הנוסעים רשאים לעשות?", "Get off and buy a drink", "לרדת ולקנות משקה", ["Sleep on the platform", "Change trains", "Stay in the station"], ["לישון ברציף", "להחליף רכבת", "להישאר בתחנה"], "נאמר 'buy a drink... you can get off'.")],
    ),
    L(
      "Hi, it is Dana. I have good news. I got the job at the cafe! I start next Sunday at eight in the morning. The pay is good, and I can work after school. I want to take you for ice cream this weekend, and I will pay.",
      "היי, זאת דנה. יש לי חדשות טובות. קיבלתי את העבודה בבית הקפה! אני מתחילה ביום ראשון הבא בשמונה בבוקר. השכר טוב, ואני יכולה לעבוד אחרי בית הספר. אני רוצה לקחת אותך לגלידה בסוף השבוע, ואני אשלם.",
      [q("What is Dana's news?", "מה החדשות של דנה?", "She got a job", "היא קיבלה עבודה", ["She found a pet", "She moved house", "She bought a car"], ["היא מצאה חיית מחמד", "היא עברה דירה", "היא קנתה אוטו"], "נאמר 'I got the job at the cafe'."), q("What will Dana do this weekend?", "מה דנה תעשה בסוף השבוע?", "Buy her friend ice cream", "תקנה לחברה גלידה", ["Start work", "Go to the beach", "Cook dinner"], ["תתחיל לעבוד", "תלך לחוף", "תבשל ארוחת ערב"], "נאמר 'take you for ice cream... I will pay'.")],
    ),
    L(
      "Hello, this is the movie theater. Tonight's film is sold out, but there are still tickets for the ten o'clock show tomorrow. The price is thirty shekels, and students pay twenty. You can buy tickets on our website or at the desk.",
      "שלום, זה בית הקולנוע. הסרט של הערב אזל, אבל עדיין יש כרטיסים להצגה של עשר מחר. המחיר הוא שלושים שקלים, וסטודנטים משלמים עשרים. אפשר לקנות כרטיסים באתר שלנו או בדלפק.",
      [q("What is sold out?", "מה אזל?", "Tonight's film", "הסרט של הערב", ["Tomorrow's film", "The food", "The drinks"], ["הסרט של מחר", "האוכל", "המשקאות"], "נאמר 'Tonight's film is sold out'."), q("How much do students pay?", "כמה סטודנטים משלמים?", "Twenty shekels", "עשרים שקלים", ["Thirty shekels", "Ten shekels", "Fifty shekels"], ["שלושים שקלים", "עשרה שקלים", "חמישים שקלים"], "נאמר 'students pay twenty'.")],
    ),
    L(
      "Hi, class, this is your teacher. I am ill today, so a different teacher will come. She will give you a test on chapter four. Please be quiet and do your best. I will see you again on Wednesday, and I will tell you the marks then.",
      "היי, כיתה, זאת המורה שלכם. אני חולה היום, אז מורה אחרת תבוא. היא תיתן לכם מבחן על פרק ארבע. בבקשה היו שקטים ועשו כמיטב יכולתכם. אראה אתכם שוב ביום רביעי, ואגיד לכם את הציונים אז.",
      [q("Why is the teacher not in class?", "למה המורה לא בכיתה?", "She is ill", "היא חולה", ["She is on a trip", "She is late", "She has a meeting"], ["היא בטיול", "היא מאחרת", "יש לה פגישה"], "נאמר 'I am ill today'."), q("What will the class have?", "מה יהיה לכיתה?", "A test", "מבחן", ["A film", "A trip", "A party"], ["סרט", "טיול", "מסיבה"], "נאמר 'a test on chapter four'.")],
    ),
    L(
      "Hello, I would like to book a table for six people on Saturday at seven. We have two small children, so we need two high chairs. One of us does not eat meat, so please tell me if you have dishes without meat. My name is Rina, and my number is on your screen.",
      "שלום, הייתי רוצה להזמין שולחן לשישה אנשים בשבת בשבע. יש לנו שני ילדים קטנים, אז אנחנו צריכים שני כיסאות לתינוקות. אחד מאיתנו לא אוכל בשר, אז בבקשה תגידו לי אם יש לכם מנות בלי בשר. השם שלי רינה, והמספר שלי על המסך שלכם.",
      [q("For how many people is the table?", "לכמה אנשים השולחן?", "Six", "שישה", ["Two", "Four", "Ten"], ["שניים", "ארבעה", "עשרה"], "נאמר 'a table for six people'."), q("What does Rina ask about?", "על מה רינה שואלת?", "Dishes without meat", "מנות בלי בשר", ["The price", "The music", "Parking"], ["המחיר", "המוזיקה", "חניה"], "נאמר 'dishes without meat'.")],
    ),
    L(
      "This is a short message for everyone at the beach. Today the sea is dangerous because the waves are high. Please do not swim past the red flag. Children must stay near their parents. The beach will stay open until six.",
      "זו הודעה קצרה לכולם בחוף. היום הים מסוכן כי הגלים גבוהים. בבקשה אל תשחו מעבר לדגל האדום. ילדים חייבים להישאר ליד ההורים. החוף יישאר פתוח עד שש.",
      [q("Why is the sea dangerous?", "למה הים מסוכן?", "The waves are high", "הגלים גבוהים", ["It is too cold", "The water is dirty", "It is too dark"], ["קר מדי", "המים מלוכלכים", "חשוך מדי"], "נאמר 'the waves are high'."), q("What should people not pass?", "על מה אנשים לא צריכים לעבור?", "The red flag", "הדגל האדום", ["The wall", "The bridge", "The yellow bag"], ["החומה", "הגשר", "התיק הצהוב"], "נאמר 'past the red flag'.")],
    ),
    L(
      "Hi, it is me. I am in the car, and we will be home in half an hour. Please put the soup on the stove, and cut some bread. Also, can you set the table for five? Your uncle is coming with us, and he is very hungry.",
      "היי, זה אני. אני באוטו, ונהיה בבית בעוד חצי שעה. בבקשה שים את המרק על הכיריים, וחתוך קצת לחם. וגם, אתה יכול לערוך את השולחן לחמישה? הדוד שלך בא איתנו, והוא רעב מאוד.",
      [q("When will they be home?", "מתי הם יהיו בבית?", "In half an hour", "בעוד חצי שעה", ["Tomorrow", "In two hours", "In five minutes"], ["מחר", "בעוד שעתיים", "בעוד חמש דקות"], "נאמר 'home in half an hour'."), q("How many places should be set?", "לכמה מקומות צריך לערוך את השולחן?", "Five", "חמישה", ["Three", "Seven", "Two"], ["שלושה", "שבעה", "שניים"], "נאמר 'set the table for five'.")],
    ),
    L(
      "Welcome to the computer class. Today we will learn how to write a short email. First, open the program and click on the new message. Then write the person's address and the subject. Last, write your message and press send. Please ask me if you need help.",
      "ברוכים הבאים לשיעור המחשבים. היום נלמד איך לכתוב אימייל קצר. קודם פתחו את התוכנה ולחצו על הודעה חדשה. אחר כך כתבו את הכתובת של האדם ואת הנושא. לבסוף כתבו את ההודעה ולחצו שלח. בבקשה שאלו אותי אם אתם צריכים עזרה.",
      [q("What will the class learn today?", "מה הכיתה תלמד היום?", "How to write an email", "איך לכתוב אימייל", ["How to draw", "How to play a game", "How to fix a computer"], ["איך לצייר", "איך לשחק משחק", "איך לתקן מחשב"], "נאמר 'how to write a short email'."), q("What is the last step?", "מהו השלב האחרון?", "Press send", "ללחוץ שלח", ["Write the address", "Open the program", "Write the subject"], ["לכתוב את הכתובת", "לפתוח את התוכנה", "לכתוב את הנושא"], "נאמר 'Last, write your message and press send'.")],
    ),
  ],
};
