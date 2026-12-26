// Round 18 of additional Reading and Listening content — B1, batch 2 (30 + 30).
//
// Same shape as round 17: fully bilingual, two questions per item with the
// right answer first (the generator shuffles the options), every explanation
// quoting the text. Themes: travel, transport, hotels, directions, holidays.
// `node scripts/check-curated.mjs B1` verifies the app's gate lets each item through.

const Q = ([question, questionHe, options, optionsHe, explanation]) => ({ question, questionHe, options, optionsHe, correctIndex: 0, explanation });
const R = (title, text, textHe, glossary, questions) => ({
  title,
  text,
  textHe,
  glossary: glossary.map(([word, partOfSpeech, definition, example, translation]) => ({ word, partOfSpeech, definition, example, translation })),
  questions: questions.map(Q),
});
const L = (transcript, transcriptHe, questions) => ({ transcript, transcriptHe, questions: questions.map(Q) });

export const MORE_READINGS18 = {
  B1: [
    R(
      "A Night at the Airport (לילה בשדה התעופה)",
      "Our flight was canceled at midnight, and the next one was only at seven in the morning. We found a quiet corner, put our bags together and tried to sleep on the floor. A young cleaner brought us two blankets without being asked. In the morning I thanked her, and she smiled and said that everyone needs help sometimes.",
      "הטיסה שלנו בוטלה בחצות, והבאה הייתה רק בשבע בבוקר. מצאנו פינה שקטה, הנחנו את התיקים ביחד וניסינו לישון על הרצפה. עובדת ניקיון צעירה הביאה לנו שתי שמיכות בלי שביקשנו. בבוקר הודיתי לה, והיא חייכה ואמרה שכולם צריכים עזרה לפעמים.",
      [["cancel", "verb", "להחליט שמשהו לא יקרה", "They canceled the flight.", "לבטל"], ["blanket", "noun", "בד חם לשינה", "I need a blanket.", "שמיכה"]],
      [["Why did the writer sleep at the airport?", "למה הכותב ישן בשדה התעופה?", ["His flight was canceled", "He was early", "He lost his ticket", "He liked it"], ["הטיסה שלו בוטלה", "הוא הגיע מוקדם", "הוא איבד כרטיס", "הוא אהב את זה"], "כתוב 'Our flight was canceled at midnight'."], ["Who brought the blankets?", "מי הביאה את השמיכות?", ["A cleaner", "A pilot", "A friend", "A policeman"], ["עובדת ניקיון", "טייס", "חבר", "שוטר"], "כתוב 'A young cleaner brought us two blankets'."]],
    ),
    R(
      "The Mountain Hut (בקתת ההר)",
      "After six hours of climbing, we reached a small hut near the top of the mountain. There was no electricity and no hot water, only a stove and a pile of wood. We cooked rice, sat outside and watched the stars appear one by one. I have stayed in expensive hotels, but I have never slept so well as I did that night.",
      "אחרי שש שעות של טיפוס הגענו לבקתה קטנה ליד פסגת ההר. לא היה חשמל ולא היו מים חמים, רק תנור וערימת עצים. בישלנו אורז, ישבנו בחוץ וצפינו בכוכבים מופיעים אחד אחד. שהיתי במלונות יקרים, אבל מעולם לא ישנתי כל כך טוב כמו באותו לילה.",
      [["climb", "verb", "ללכת למעלה בהר", "We climbed the hill.", "לטפס"], ["pile", "noun", "הרבה דברים אחד על השני", "A pile of wood.", "ערימה"]],
      [["How long did the climb take?", "כמה זמן נמשך הטיפוס?", ["Six hours", "One hour", "Two days", "Ten minutes"], ["שש שעות", "שעה", "יומיים", "עשר דקות"], "כתוב 'After six hours of climbing'."], ["What did the writer do in the evening?", "מה הכותב עשה בערב?", ["Watched the stars", "Watched TV", "Went swimming", "Called home"], ["צפה בכוכבים", "צפה בטלוויזיה", "הלך לשחות", "התקשר הביתה"], "כתוב 'watched the stars appear'."]],
    ),
    R(
      "Bad Directions (הוראות הגעה גרועות)",
      "A man in the street told us that the hotel was only five minutes away. We walked for twenty minutes and found ourselves in front of a closed factory. We asked another person, who pointed in the opposite direction. In the end a taxi driver laughed and took us there in three minutes. The hotel had been behind us all along.",
      "אדם ברחוב אמר לנו שהמלון נמצא במרחק חמש דקות בלבד. הלכנו עשרים דקות ומצאנו את עצמנו מול מפעל סגור. שאלנו אדם אחר, שהצביע לכיוון ההפוך. בסוף נהג מונית צחק והסיע אותנו לשם בשלוש דקות. המלון היה מאחורינו כל הזמן.",
      [["factory", "noun", "מקום שמייצרים בו דברים", "He works in a factory.", "מפעל"], ["opposite", "adjective", "בכיוון השני", "They went in the opposite direction.", "הפוך"]],
      [["What did they find after walking twenty minutes?", "מה הם מצאו אחרי הליכה של עשרים דקות?", ["A closed factory", "The hotel", "A park", "A bank"], ["מפעל סגור", "את המלון", "פארק", "בנק"], "כתוב 'in front of a closed factory'."], ["Where was the hotel?", "איפה היה המלון?", ["Behind them", "Far away", "Across the river", "Near the station"], ["מאחוריהם", "רחוק", "מעבר לנהר", "ליד התחנה"], "כתוב 'The hotel had been behind us'."]],
    ),
    R(
      "Camping by the Lake (קמפינג ליד האגם)",
      "We went camping last weekend, and it did not go as planned. First, we forgot the matches, so we could not make a fire. Then it started to rain, and the tent leaked. But in the morning the sun came out, the lake was like a mirror, and a family of ducks swam past us. Nobody remembered the bad parts.",
      "יצאנו לקמפינג בסוף השבוע שעבר, וזה לא הלך כמתוכנן. קודם שכחנו את הגפרורים ולכן לא יכולנו להדליק אש. אחר כך התחיל גשם והאוהל דלף. אבל בבוקר יצאה השמש, האגם היה כמו מראה ומשפחה של ברווזים שחתה על פנינו. אף אחד לא זכר את החלקים הרעים.",
      [["match", "noun", "מקל קטן שמדליקים בו אש", "We need matches.", "גפרור"], ["leak", "verb", "לתת למים להיכנס", "The roof leaks.", "לדלוף"]],
      [["Why could they not make a fire?", "למה הם לא יכלו להדליק אש?", ["They forgot the matches", "It was too windy", "There was no wood", "It was forbidden"], ["הם שכחו גפרורים", "הייתה רוח חזקה", "לא היו עצים", "זה היה אסור"], "כתוב 'we forgot the matches'."], ["What did they see in the morning?", "מה הם ראו בבוקר?", ["Ducks on the lake", "A bear", "A boat", "A storm"], ["ברווזים באגם", "דוב", "סירה", "סערה"], "כתוב 'a family of ducks swam past us'."]],
    ),
    R(
      "My First Flight (הטיסה הראשונה שלי)",
      "I was twenty-eight years old when I flew for the first time. My hands were cold, and I held the seat tightly while the plane took off. The woman next to me noticed and began to tell me about her grandchildren. By the time the plane reached the clouds, I had forgotten to be afraid. When we landed, I almost asked if we could do it again.",
      "הייתי בן עשרים ושמונה כשטסתי בפעם הראשונה. הידיים שלי היו קרות, ואחזתי חזק במושב בזמן שהמטוס המריא. האישה לידי שמה לב והתחילה לספר לי על הנכדים שלה. כשהמטוס הגיע לעננים, כבר שכחתי לפחד. כשנחתנו, כמעט שאלתי אם אפשר לעשות את זה שוב.",
      [["take off", "phrasal verb", "להתחיל לעוף", "The plane takes off at noon.", "להמריא"], ["land", "verb", "לרדת על הקרקע", "We landed on time.", "לנחות"]],
      [["How did the writer feel at the start?", "איך הכותב הרגיש בהתחלה?", ["Afraid", "Bored", "Angry", "Sleepy"], ["פוחד", "משועמם", "כועס", "ישנוני"], "כתוב 'My hands were cold, and I held the seat tightly'."], ["What did the woman talk about?", "על מה האישה דיברה?", ["Her grandchildren", "Her work", "The weather", "The food"], ["הנכדים שלה", "העבודה שלה", "מזג האוויר", "האוכל"], "כתוב 'tell me about her grandchildren'."]],
    ),
    R(
      "The Overnight Train (הרכבת הלילית)",
      "The overnight train to the north leaves at ten and arrives at six. I have a small bed, a window and a book. Somehow, the sound of the wheels always puts me to sleep. In the morning I wake up in a different place, and the first thing I see is a field covered in fog. Traveling by plane is faster, but this is more beautiful.",
      "הרכבת הלילית לצפון יוצאת בעשר ומגיעה בשש. יש לי מיטה קטנה, חלון וספר. איכשהו, קול הגלגלים תמיד גורם לי להירדם. בבוקר אני מתעורר במקום אחר, והדבר הראשון שאני רואה הוא שדה מכוסה בערפל. לטוס במטוס זה מהיר יותר, אבל זה יפה יותר.",
      [["fog", "noun", "ענן נמוך שמקשה לראות", "There was fog this morning.", "ערפל"], ["wheel", "noun", "חלק עגול שמסתובב", "The wheel is broken.", "גלגל"]],
      [["When does the train arrive?", "מתי הרכבת מגיעה?", ["At six", "At ten", "At noon", "At midnight"], ["בשש", "בעשר", "בצהריים", "בחצות"], "כתוב 'leaves at ten and arrives at six'."], ["What helps the writer sleep?", "מה עוזר לכותב לישון?", ["The sound of the wheels", "Music", "A warm drink", "The quiet"], ["קול הגלגלים", "מוזיקה", "משקה חם", "השקט"], "כתוב 'the sound of the wheels always puts me to sleep'."]],
    ),
    R(
      "A Hotel With No Name (מלון בלי שם)",
      "In a small village we found a hotel with no sign and no name. The owner, an old woman, gave us a room with a view of the sea and a breakfast that was enough for three people. When we asked how much it cost, she said that guests pay what they think is fair. We left more money than in any other hotel, and we promised to return.",
      "בכפר קטן מצאנו מלון בלי שלט ובלי שם. הבעלים, אישה זקנה, נתנה לנו חדר עם נוף לים וארוחת בוקר שהספיקה לשלושה אנשים. כששאלנו כמה זה עולה, היא אמרה שהאורחים משלמים מה שנראה להם הוגן. השארנו יותר כסף מאשר בכל מלון אחר, והבטחנו לחזור.",
      [["sign", "noun", "לוח עם מילים בכניסה", "There is no sign on the door.", "שלט"], ["fair", "adjective", "צודק", "The price is fair.", "הוגן"]],
      [["What was special about the payment?", "מה היה מיוחד בתשלום?", ["Guests paid what they thought fair", "It was free", "It was very cheap", "Only cash"], ["האורחים שילמו מה שנראה להם הוגן", "זה היה בחינם", "זה היה זול מאוד", "רק במזומן"], "כתוב 'guests pay what they think is fair'."], ["What did the writer promise?", "מה הכותב הבטיח?", ["To return", "To write a letter", "To send money", "To tell nobody"], ["לחזור", "לכתוב מכתב", "לשלוח כסף", "לא לספר לאף אחד"], "כתוב 'we promised to return'."]],
    ),
    R(
      "The Ferry Ride (נסיעה במעבורת)",
      "The ferry to the island takes forty minutes, and I always stand outside, even in winter. The wind is cold, and the water is dark and deep. Seagulls follow the boat, hoping that someone will throw them some bread. When the island appears through the mist, I feel as if I were entering a different world, quieter and slower than the one I left.",
      "המעבורת לאי לוקחת ארבעים דקות, ואני תמיד עומד בחוץ, אפילו בחורף. הרוח קרה והמים כהים ועמוקים. שחפים עוקבים אחרי הסירה בתקווה שמישהו יזרוק להם לחם. כשהאי מופיע מבעד לערפל, אני מרגיש כאילו אני נכנס לעולם אחר, שקט ואיטי יותר מזה שעזבתי.",
      [["ferry", "noun", "סירה גדולה שמעבירה אנשים", "The ferry leaves at nine.", "מעבורת"], ["mist", "noun", "ענן קל מעל המים", "The mist covers the lake.", "ערפל"]],
      [["How long is the ferry ride?", "כמה זמן נמשכת הנסיעה במעבורת?", ["Forty minutes", "Four hours", "Ten minutes", "A day"], ["ארבעים דקות", "ארבע שעות", "עשר דקות", "יום"], "כתוב 'takes forty minutes'."], ["Why do the seagulls follow the boat?", "למה השחפים עוקבים אחרי הסירה?", ["They hope for bread", "They are lost", "They like the noise", "They are tired"], ["הם מקווים ללחם", "הם אבודים", "הם אוהבים את הרעש", "הם עייפים"], "כתוב 'hoping that someone will throw them some bread'."]],
    ),
    R(
      "Learning a Language by Traveling (לומדים שפה בטיולים)",
      "Before my trip I studied the language for a year, but in the first restaurant I could not understand the menu. The waiter spoke slowly and showed me pictures. By the end of the month, I was ordering food, asking the way and even making small jokes. Books give you words, but real people give you courage.",
      "לפני הנסיעה למדתי את השפה שנה, אבל במסעדה הראשונה לא הצלחתי להבין את התפריט. המלצר דיבר לאט והראה לי תמונות. בסוף החודש כבר הזמנתי אוכל, שאלתי איך להגיע ואפילו סיפרתי בדיחות קטנות. ספרים נותנים לך מילים, אבל אנשים אמיתיים נותנים לך אומץ.",
      [["menu", "noun", "רשימת מנות במסעדה", "Can I see the menu?", "תפריט"], ["courage", "noun", "היכולת לא לפחד", "It takes courage to try.", "אומץ"]],
      [["What happened in the first restaurant?", "מה קרה במסעדה הראשונה?", ["He could not understand the menu", "He ate too much", "He lost his bag", "He met a friend"], ["הוא לא הבין את התפריט", "הוא אכל יותר מדי", "הוא איבד תיק", "הוא פגש חבר"], "כתוב 'I could not understand the menu'."], ["What do real people give you?", "מה אנשים אמיתיים נותנים לך?", ["Courage", "Money", "Words only", "Free food"], ["אומץ", "כסף", "רק מילים", "אוכל בחינם"], "כתוב 'real people give you courage'."]],
    ),
    R(
      "The Souvenir Shop (חנות המזכרות)",
      "I never know what to buy as a souvenir. Magnets, cups and T-shirts all look the same in every country. On my last trip I bought a small stone from a beach and a postcard, and I wrote the date on the back. Years later, these two things bring back the trip better than any expensive gift could.",
      "אף פעם אני לא יודע מה לקנות כמזכרת. מגנטים, כוסות וחולצות נראים אותו דבר בכל מדינה. בנסיעה האחרונה שלי קניתי אבן קטנה מחוף וגלויה, וכתבתי את התאריך מאחור. שנים אחר כך שני הדברים האלה מחזירים אותי לנסיעה טוב יותר מכל מתנה יקרה.",
      [["souvenir", "noun", "חפץ שקונים כדי לזכור מקום", "I bought a souvenir.", "מזכרת"], ["postcard", "noun", "כרטיס עם תמונה שאפשר לשלוח", "She sent a postcard.", "גלויה"]],
      [["What did the writer buy on the last trip?", "מה הכותב קנה בנסיעה האחרונה?", ["A stone and a postcard", "A magnet", "A cup", "A T-shirt"], ["אבן וגלויה", "מגנט", "כוס", "חולצה"], "כתוב 'a small stone from a beach and a postcard'."], ["Why does he like these things?", "למה הוא אוהב את הדברים האלה?", ["They bring back the trip", "They are expensive", "They are heavy", "They are new"], ["הם מחזירים אותו לנסיעה", "הם יקרים", "הם כבדים", "הם חדשים"], "כתוב 'bring back the trip'."]],
    ),
    R(
      "Lost in the Old City (אבודים בעיר העתיקה)",
      "The streets of the old city are so narrow and twisting that our map was useless. We turned a corner and found ourselves in a market full of spices. A boy offered to show us the way for a few coins. He walked fast, and we almost had to run to keep up with him. When we reached the square, he disappeared before we could say thank you.",
      "הרחובות של העיר העתיקה צרים ומתפתלים כל כך שהמפה שלנו הייתה חסרת תועלת. פנינו בפינה ומצאנו את עצמנו בשוק מלא תבלינים. ילד הציע להראות לנו את הדרך תמורת כמה מטבעות. הוא הלך מהר, וכמעט היינו צריכים לרוץ כדי לעמוד בקצב שלו. כשהגענו לכיכר, הוא נעלם לפני שיכולנו להגיד תודה.",
      [["narrow", "adjective", "לא רחב", "The street is narrow.", "צר"], ["spice", "noun", "תבלין לאוכל", "This spice smells strong.", "תבלין"]],
      [["Why was the map useless?", "למה המפה הייתה חסרת תועלת?", ["The streets are narrow and twisting", "It was old", "It was torn", "It was in another language"], ["הרחובות צרים ומתפתלים", "היא הייתה ישנה", "היא הייתה קרועה", "היא הייתה בשפה אחרת"], "כתוב 'so narrow and twisting that our map was useless'."], ["Who showed them the way?", "מי הראה להם את הדרך?", ["A boy", "A policeman", "A taxi driver", "A woman"], ["ילד", "שוטר", "נהג מונית", "אישה"], "כתוב 'A boy offered to show us the way'."]],
    ),
    R(
      "The Bike Trip (טיול אופניים)",
      "Last summer my cousin and I rode our bikes for ten days along a river. Each day we cycled about sixty kilometers and slept in small guesthouses. My legs hurt for the first three days, but then my body got used to it. We met farmers, fishermen and other travelers. I came home thinner, browner and much happier.",
      "בקיץ שעבר בן הדוד שלי ואני רכבנו על אופניים עשרה ימים לאורך נהר. בכל יום רכבנו בערך שישים קילומטרים וישנו בבתי הארחה קטנים. הרגליים שלי כאבו בשלושת הימים הראשונים, ואז הגוף התרגל. פגשנו חקלאים, דייגים ומטיילים אחרים. חזרתי הביתה רזה יותר, שזוף יותר ושמח הרבה יותר.",
      [["cycle", "verb", "לרכוב על אופניים", "We cycled to the beach.", "לרכוב"], ["guesthouse", "noun", "בית קטן עם חדרים לאורחים", "We stayed at a guesthouse.", "בית הארחה"]],
      [["How long was the trip?", "כמה זמן נמשך הטיול?", ["Ten days", "One week", "A month", "Two days"], ["עשרה ימים", "שבוע", "חודש", "יומיים"], "כתוב 'for ten days along a river'."], ["Where did they sleep?", "איפה הם ישנו?", ["In small guesthouses", "In tents", "In a big hotel", "At friends' houses"], ["בבתי הארחה קטנים", "באוהלים", "במלון גדול", "אצל חברים"], "כתוב 'slept in small guesthouses'."]],
    ),
    R(
      "A Wedding Abroad (חתונה בחו״ל)",
      "My best friend got married in a small village in another country, and I traveled there alone. I did not know the language, the food or anyone except the bride. By the end of the night, I was dancing with her grandmother and learning a song that I could not pronounce. Weddings are the same everywhere: joy that makes strangers into friends.",
      "החברה הכי טובה שלי התחתנה בכפר קטן במדינה אחרת, ונסעתי לשם לבד. לא הכרתי את השפה, לא את האוכל ולא אף אחד מלבד הכלה. בסוף הערב כבר רקדתי עם סבתה ולמדתי שיר שלא הצלחתי להגות. חתונות הן אותו דבר בכל מקום: שמחה שהופכת זרים לחברים.",
      [["bride", "noun", "האישה שמתחתנת", "The bride wore white.", "כלה"], ["pronounce", "verb", "להגיד מילה נכון", "I cannot pronounce this word.", "להגות"]],
      [["Whom did the writer know at the wedding?", "את מי הכותב הכיר בחתונה?", ["Only the bride", "Everyone", "The groom's family", "Nobody"], ["רק את הכלה", "את כולם", "את משפחת החתן", "אף אחד"], "כתוב 'anyone except the bride'."], ["What did he do at the end of the night?", "מה הוא עשה בסוף הערב?", ["Danced with the grandmother", "Slept", "Gave a speech", "Cooked"], ["רקד עם הסבתא", "ישן", "נשא נאום", "בישל"], "כתוב 'dancing with her grandmother'."]],
    ),
    R(
      "Customs at the Border (מכס בגבול)",
      "At the border, an officer asked me to open my bag. Inside he found cheese, bread and a bottle of olive oil that I was bringing as a gift. He explained that some food is not allowed to cross the border. I felt embarrassed, but he was polite and offered to keep the gifts until my return. Rules can be strict and still be kind.",
      "בגבול פקיד ביקש ממני לפתוח את התיק. בפנים הוא מצא גבינה, לחם ובקבוק שמן זית שהבאתי במתנה. הוא הסביר שאסור להעביר סוגי אוכל מסוימים דרך הגבול. הרגשתי נבוך, אבל הוא היה מנומס והציע לשמור את המתנות עד שאחזור. כללים יכולים להיות קשוחים ובכל זאת אדיבים.",
      [["officer", "noun", "אדם שעובד בשירות המדינה", "The officer checked my bag.", "פקיד"], ["embarrassed", "adjective", "מרגיש לא נוח מול אחרים", "I felt embarrassed.", "נבוך"]],
      [["What did the officer find in the bag?", "מה הפקיד מצא בתיק?", ["Cheese, bread and olive oil", "Money", "Books", "A phone"], ["גבינה, לחם ושמן זית", "כסף", "ספרים", "טלפון"], "כתוב 'cheese, bread and a bottle of olive oil'."], ["What did the officer offer?", "מה הפקיד הציע?", ["To keep the gifts until his return", "To throw them away", "To eat them", "To send them home"], ["לשמור את המתנות עד שיחזור", "לזרוק אותן", "לאכול אותן", "לשלוח אותן הביתה"], "כתוב 'keep the gifts until my return'."]],
    ),
    R(
      "A Day at the Beach (יום בחוף)",
      "We arrived at the beach early, before the crowds, and found a good place near the water. The children built a castle of sand while I read under an umbrella. At noon the beach filled with people, and it became hot and noisy. In the afternoon the tide came in and washed the castle away, and my son laughed instead of crying.",
      "הגענו לחוף מוקדם, לפני ההמונים, ומצאנו מקום טוב ליד המים. הילדים בנו טירה מחול בזמן שאני קראתי מתחת לשמשייה. בצהריים החוף התמלא באנשים, ונעשה חם ורועש. אחר הצהריים הגאות הגיעה ושטפה את הטירה, והבן שלי צחק במקום לבכות.",
      [["castle", "noun", "בניין גדול של מלכים", "They built a sand castle.", "טירה"], ["tide", "noun", "עלייה וירידה של מי הים", "The tide came in.", "גאות ושפל"]],
      [["Why did they come early?", "למה הם באו מוקדם?", ["To avoid the crowds", "To swim alone", "To see the sunrise", "To fish"], ["כדי להימנע מההמונים", "כדי לשחות לבד", "כדי לראות זריחה", "כדי לדוג"], "כתוב 'before the crowds'."], ["What did the sea do to the castle?", "מה הים עשה לטירה?", ["Washed it away", "Made it bigger", "Painted it", "Nothing"], ["שטף אותה", "הגדיל אותה", "צבע אותה", "כלום"], "כתוב 'washed the castle away'."]],
    ),
    R(
      "Taxi Stories (סיפורי נהגי מונית)",
      "I love talking to taxi drivers in new cities. They know everything: where to eat, which streets to avoid and what the people really think about the government. Last week a driver spent the whole ride telling me about his daughter, who is studying to be a doctor. When we arrived, he refused to take the full price, saying that I had been a good listener.",
      "אני אוהב לדבר עם נהגי מונית בערים חדשות. הם יודעים הכול: איפה לאכול, אילו רחובות להימנע מהם ומה אנשים באמת חושבים על הממשלה. בשבוע שעבר נהג בילה את כל הנסיעה בלספר לי על בתו, שלומדת להיות רופאה. כשהגענו, הוא סירב לקחת את המחיר המלא ואמר שהייתי מקשיב טוב.",
      [["avoid", "verb", "להישאר רחוק ממשהו", "Avoid this street.", "להימנע"], ["government", "noun", "מי שמנהל את המדינה", "The government made a new law.", "ממשלה"]],
      [["What did the driver talk about?", "על מה הנהג דיבר?", ["His daughter", "The weather", "Soccer", "Politics only"], ["הבת שלו", "מזג האוויר", "כדורגל", "רק פוליטיקה"], "כתוב 'telling me about his daughter'."], ["Why did he take less money?", "למה הוא לקח פחות כסף?", ["The writer was a good listener", "The ride was short", "He was in a hurry", "The writer was poor"], ["הכותב היה מקשיב טוב", "הנסיעה הייתה קצרה", "הוא מיהר", "הכותב היה עני"], "כתוב 'I had been a good listener'."]],
    ),
    R(
      "The Postcard From Home (גלויה מהבית)",
      "When I studied abroad, my grandmother sent me a postcard every week. They were short: a few lines about the weather and the neighbors. At first I smiled at how simple they were, but later I realized that I waited for them. When I came home, I found that she had kept a copy of every card, and we read them together at the kitchen table.",
      "כשלמדתי בחו״ל, סבתא שלי שלחה לי גלויה כל שבוע. הן היו קצרות: כמה שורות על מזג האוויר והשכנים. בהתחלה חייכתי על כמה שהן פשוטות, אבל אחר כך הבנתי שחיכיתי להן. כשחזרתי הביתה, גיליתי שהיא שמרה העתק של כל גלויה, וקראנו אותן ביחד ליד שולחן המטבח.",
      [["realize", "verb", "להבין פתאום", "I realized I was late.", "להבין"], ["copy", "noun", "דבר שנעשה כמו המקורי", "Keep a copy of the letter.", "העתק"]],
      [["How often did the grandmother write?", "באיזו תדירות הסבתא כתבה?", ["Every week", "Every day", "Once a year", "Every month"], ["כל שבוע", "כל יום", "פעם בשנה", "כל חודש"], "כתוב 'a postcard every week'."], ["What had she kept?", "מה היא שמרה?", ["A copy of every card", "All his letters", "His photos", "A diary"], ["העתק של כל גלויה", "את כל המכתבים שלו", "את התמונות שלו", "יומן"], "כתוב 'kept a copy of every card'."]],
    ),
    R(
      "A Snowy Morning (בוקר מושלג)",
      "I woke up and the world was white. Snow had fallen all night, and the cars were buried like sleeping animals. The school was closed, so the children ran outside in their pajamas and coats. We built a big snowman, and my neighbor put his old hat on it. By noon the sun came out, and the snowman started to lose its nose.",
      "התעוררתי והעולם היה לבן. שלג ירד כל הלילה, והמכוניות היו קבורות כמו חיות רדומות. בית הספר היה סגור, אז הילדים רצו החוצה בפיג׳מות ובמעילים. בנינו איש שלג גדול, והשכן שלי שם עליו את הכובע הישן שלו. לקראת הצהריים יצאה השמש, ואיש השלג התחיל לאבד את האף.",
      [["bury", "verb", "לכסות לגמרי", "The snow buried the car.", "לקבור"], ["snowman", "noun", "בובה עשויה משלג", "We built a snowman.", "איש שלג"]],
      [["Why did the children stay home?", "למה הילדים נשארו בבית?", ["The school was closed", "They were sick", "It was Sunday", "They did not like school"], ["בית הספר היה סגור", "הם היו חולים", "זה היה יום ראשון", "הם לא אהבו בית ספר"], "כתוב 'The school was closed'."], ["What happened at noon?", "מה קרה בצהריים?", ["The sun came out", "More snow fell", "The wind started", "The neighbor left"], ["השמש יצאה", "ירד עוד שלג", "הרוח התחילה", "השכן עזב"], "כתוב 'By noon the sun came out'."]],
    ),
    R(
      "The Last Bus Home (האוטובוס האחרון הביתה)",
      "I missed the last bus home after a late meeting, and the taxi price was too high for me. So I decided to walk. It was almost midnight, and the city looked different, silent and a little magical. I passed a small bakery where the workers were already making tomorrow's bread, and the smell kept me company for the next ten minutes.",
      "פספסתי את האוטובוס האחרון הביתה אחרי פגישה מאוחרת, ומחיר המונית היה גבוה מדי בשבילי. אז החלטתי ללכת. היה כמעט חצות, והעיר נראתה אחרת, שקטה וקצת קסומה. עברתי ליד מאפייה קטנה שבה העובדים כבר הכינו את הלחם של מחר, והריח ליווה אותי בעשר הדקות הבאות.",
      [["magical", "adjective", "נראה כמו קסם", "The night was magical.", "קסום"], ["company", "noun", "מישהו או משהו שנמצא איתך", "The smell kept me company.", "חברה"]],
      [["Why did the writer walk?", "למה הכותב הלך ברגל?", ["The taxi was too expensive", "He liked walking", "The bus was broken", "He was in a hurry"], ["המונית הייתה יקרה מדי", "הוא אהב ללכת", "האוטובוס היה מקולקל", "הוא מיהר"], "כתוב 'the taxi price was too high'."], ["What did he pass on the way?", "ליד מה הוא עבר בדרך?", ["A bakery", "A school", "A park", "A bank"], ["מאפייה", "בית ספר", "פארק", "בנק"], "כתוב 'a small bakery'."]],
    ),
    R(
      "Hitchhiking Years Ago (טרמפים לפני שנים)",
      "When I was young, my friends and I traveled across the country by hitchhiking. We stood by the road with a sign and waited. Sometimes a truck stopped, sometimes a family. Today it seems dangerous, and I would never let my children do it. But I still remember the trucker who shared his lunch and the long talks with strangers under the stars.",
      "כשהייתי צעיר, החברים שלי ואני נסענו ברחבי המדינה בטרמפים. עמדנו ליד הכביש עם שלט וחיכינו. לפעמים עצרה משאית, לפעמים משפחה. היום זה נראה מסוכן, ולעולם לא הייתי נותן לילדים שלי לעשות את זה. אבל אני עדיין זוכר את נהג המשאית שהתחלק איתנו בארוחת הצהריים שלו ואת השיחות הארוכות עם זרים מתחת לכוכבים.",
      [["hitchhike", "verb", "לנסוע עם זרים בלי לשלם", "They hitchhiked to the coast.", "לנסוע בטרמפים"], ["dangerous", "adjective", "יכול לפגוע", "The road is dangerous.", "מסוכן"]],
      [["How did the writer travel when young?", "איך הכותב נסע כשהיה צעיר?", ["By hitchhiking", "By train", "By plane", "By bike"], ["בטרמפים", "ברכבת", "במטוס", "באופניים"], "כתוב 'traveled across the country by hitchhiking'."], ["What does he think about it today?", "מה הוא חושב על זה היום?", ["It seems dangerous", "It is the best way", "It is cheap", "It is boring"], ["זה נראה מסוכן", "זו הדרך הכי טובה", "זה זול", "זה משעמם"], "כתוב 'Today it seems dangerous'."]],
    ),
    R(
      "A Picnic in the Rain (פיקניק בגשם)",
      "We planned a picnic for months, and on the day, the sky was full of dark clouds. Nobody wanted to cancel, so we went anyway. We spread a big plastic sheet under a tree and ate sandwiches while the rain fell around us. It was cold and a bit silly, yet we laughed more than at any dry picnic we have ever had.",
      "תכננו פיקניק חודשים, וביום עצמו השמיים היו מלאים בעננים כהים. אף אחד לא רצה לבטל, אז הלכנו בכל זאת. פרשנו יריעת ניילון גדולה מתחת לעץ ואכלנו כריכים בזמן שהגשם ירד סביבנו. היה קר וקצת מטופש, ובכל זאת צחקנו יותר מאשר בכל פיקניק יבש שהיה לנו.",
      [["spread", "verb", "לפרוש על משטח", "She spread a sheet on the grass.", "לפרוש"], ["sheet", "noun", "בד או ניילון שטוח", "We sat on a plastic sheet.", "יריעה"]],
      [["Why did they go anyway?", "למה הם הלכו בכל זאת?", ["Nobody wanted to cancel", "The rain stopped", "They had no choice", "It was a rule"], ["אף אחד לא רצה לבטל", "הגשם פסק", "לא הייתה ברירה", "זה היה כלל"], "כתוב 'Nobody wanted to cancel'."], ["What did they sit under?", "מתחת למה הם ישבו?", ["A tree", "A roof", "A tent", "A bridge"], ["עץ", "גג", "אוהל", "גשר"], "כתוב 'under a tree'."]],
    ),
    R(
      "Seasick (מחלת ים)",
      "I was excited about the boat trip until the boat left the harbor. After ten minutes my face turned green, and I held the side of the boat with both hands. A sailor gave me a cookie and told me to look at the horizon. It helped a little. When we finally returned to land, I kissed the ground, and everyone laughed.",
      "התרגשתי מהשיט עד שהסירה עזבה את הנמל. אחרי עשר דקות הפנים שלי הפכו ירוקות, ואחזתי בצד הסירה בשתי הידיים. מלח נתן לי עוגייה ואמר לי להסתכל על האופק. זה עזר קצת. כשסוף סוף חזרנו ליבשה, נישקתי את הקרקע, וכולם צחקו.",
      [["horizon", "noun", "הקו שבו השמיים פוגשים את הים", "Look at the horizon.", "אופק"], ["sailor", "noun", "אדם שעובד על ספינה", "The sailor was kind.", "מלח"]],
      [["What did the sailor advise?", "מה המלח יעץ?", ["Look at the horizon", "Close your eyes", "Drink water", "Lie down"], ["להסתכל על האופק", "לעצום עיניים", "לשתות מים", "לשכב"], "כתוב 'look at the horizon'."], ["What did the writer do at the end?", "מה הכותב עשה בסוף?", ["Kissed the ground", "Went home", "Took another trip", "Ate a lot"], ["נישק את הקרקע", "הלך הביתה", "יצא לטיול נוסף", "אכל הרבה"], "כתוב 'I kissed the ground'."]],
    ),
    R(
      "Two Weeks Without a Car (שבועיים בלי מכונית)",
      "When my car broke down, I expected the next two weeks to be a disaster. Instead I took the bus, walked more and even rode a bike to the office. I spent less money, I read a lot on the bus, and I met a neighbor I had never seen before. When the car was fixed, I used it less than before.",
      "כשהמכונית שלי התקלקלה, ציפיתי ששני השבועות הבאים יהיו אסון. במקום זה לקחתי אוטובוס, הלכתי יותר ואפילו רכבתי באופניים למשרד. הוצאתי פחות כסף, קראתי הרבה באוטובוס, ופגשתי שכן שמעולם לא ראיתי. כשהמכונית תוקנה, השתמשתי בה פחות מקודם.",
      [["disaster", "noun", "מצב נורא", "The storm was a disaster.", "אסון"], ["expect", "verb", "לחשוב שמשהו יקרה", "I expect rain tomorrow.", "לצפות"]],
      [["What did the writer expect?", "מה הכותב ציפה?", ["A disaster", "A holiday", "A new car", "A free ride"], ["אסון", "חופשה", "מכונית חדשה", "נסיעה חינם"], "כתוב 'expected... to be a disaster'."], ["What did he do after the car was fixed?", "מה הוא עשה אחרי שהמכונית תוקנה?", ["Used it less", "Sold it", "Used it more", "Bought another"], ["השתמש בה פחות", "מכר אותה", "השתמש בה יותר", "קנה עוד אחת"], "כתוב 'I used it less than before'."]],
    ),
    R(
      "The Tourist Guide (המדריכה)",
      "Our guide in the old fortress was a retired history teacher who knew every stone. She did not read from papers. Instead she told stories about the soldiers, the cooks and the children who had lived there. The tour was supposed to last one hour, but nobody looked at their watches for almost three. We left feeling that the walls had spoken to us.",
      "המדריכה שלנו במבצר העתיק הייתה מורה להיסטוריה בגמלאות שהכירה כל אבן. היא לא קראה מניירות. במקום זה היא סיפרה סיפורים על החיילים, הטבחים והילדים שחיו שם. הסיור היה אמור להימשך שעה, אבל אף אחד לא הסתכל בשעון כמעט שלוש. יצאנו בהרגשה שהקירות דיברו אלינו.",
      [["fortress", "noun", "מבנה חזק להגנה", "The fortress is very old.", "מבצר"], ["retired", "adjective", "לא עובד יותר כי זקן", "My uncle is retired.", "בגמלאות"]],
      [["Who was the guide?", "מי הייתה המדריכה?", ["A retired history teacher", "A student", "A soldier", "A cook"], ["מורה להיסטוריה בגמלאות", "תלמידה", "חיילת", "טבחית"], "כתוב 'a retired history teacher'."], ["How long did the tour really last?", "כמה זמן הסיור באמת נמשך?", ["Almost three hours", "One hour", "Ten minutes", "All day"], ["כמעט שלוש שעות", "שעה", "עשר דקות", "כל היום"], "כתוב 'nobody looked at their watches for almost three'."]],
    ),
    R(
      "Packing Light (אורזים קל)",
      "For years I took a huge suitcase on every trip. I carried clothes I never wore and shoes I did not need. Last year a friend challenged me to travel with only one small bag. It was hard, but it worked. I washed my clothes in the sink, moved faster through airports and never waited at the baggage carousel. Now I cannot imagine traveling in any other way.",
      "במשך שנים לקחתי מזוודה ענקית בכל נסיעה. נשאתי בגדים שלא לבשתי ונעליים שלא הייתי צריך. בשנה שעברה חבר אתגר אותי לנסוע עם תיק קטן אחד בלבד. זה היה קשה, אבל זה עבד. כיבסתי בגדים בכיור, התקדמתי מהר יותר בשדות תעופה ואף פעם לא חיכיתי ליד המסוע. עכשיו אני לא יכול לדמיין לנסוע בדרך אחרת.",
      [["suitcase", "noun", "תיק גדול לנסיעות", "My suitcase is heavy.", "מזוודה"], ["challenge", "verb", "להציע למישהו משימה קשה", "He challenged me to run.", "לאתגר"]],
      [["What was the friend's challenge?", "מהו האתגר של החבר?", ["Travel with one small bag", "Travel alone", "Travel for a month", "Travel on foot"], ["לנסוע עם תיק קטן אחד", "לנסוע לבד", "לנסוע חודש", "ללכת ברגל"], "כתוב 'only one small bag'."], ["How did the writer wash his clothes?", "איך הכותב כיבס את הבגדים?", ["In the sink", "In a machine", "At a store", "In the sea"], ["בכיור", "במכונה", "בחנות", "בים"], "כתוב 'washed my clothes in the sink'."]],
    ),
    R(
      "The Sunrise Hike (טיול זריחה)",
      "We started walking at four in the morning, with flashlights and warm coats. Nobody spoke for the first hour. The path was steep, and the air was cold. When we reached the top, the sky was just beginning to turn orange. We sat in silence while the sun rose over the valley. It lasted only ten minutes, but I think about it every week.",
      "התחלנו ללכת בארבע בבוקר, עם פנסים ומעילים חמים. אף אחד לא דיבר בשעה הראשונה. השביל היה תלול והאוויר קר. כשהגענו לפסגה, השמיים רק התחילו להפוך לכתומים. ישבנו בשתיקה בזמן שהשמש זרחה מעל העמק. זה נמשך רק עשר דקות, אבל אני חושב על זה כל שבוע.",
      [["steep", "adjective", "עולה בחדות", "The road is steep.", "תלול"], ["valley", "noun", "אזור נמוך בין הרים", "The village is in the valley.", "עמק"]],
      [["When did they start walking?", "מתי הם התחילו ללכת?", ["At four in the morning", "At noon", "At night", "At six"], ["בארבע בבוקר", "בצהריים", "בלילה", "בשש"], "כתוב 'at four in the morning'."], ["How long did the sunrise last?", "כמה זמן נמשכה הזריחה?", ["Ten minutes", "One hour", "One minute", "All morning"], ["עשר דקות", "שעה", "דקה", "כל הבוקר"], "כתוב 'It lasted only ten minutes'."]],
    ),
    R(
      "A Week by the Sea (שבוע ליד הים)",
      "Every August we rent the same small house by the sea. There is no television, and the internet is weak, which is exactly why we like it. In the mornings we swim, in the afternoons we nap, and in the evenings we play cards on the porch. After a week my shoulders are lower, my skin is darker and I have almost forgotten what stress is.",
      "בכל אוגוסט אנחנו שוכרים את אותו בית קטן ליד הים. אין טלוויזיה והאינטרנט חלש, וזו בדיוק הסיבה שאנחנו אוהבים אותו. בבקרים אנחנו שוחים, אחר הצהריים מנמנמים, ובערבים משחקים קלפים במרפסת. אחרי שבוע הכתפיים שלי נמוכות יותר, העור כהה יותר ואני כמעט שכחתי מהו לחץ.",
      [["rent", "verb", "לשלם כדי להשתמש במקום", "We rent a small house.", "לשכור"], ["porch", "noun", "מקום פתוח ליד הבית", "We sat on the porch.", "מרפסת"]],
      [["Why do they like the house?", "למה הם אוהבים את הבית?", ["No television and weak internet", "It is big", "It is cheap", "It has a pool"], ["אין טלוויזיה והאינטרנט חלש", "הוא גדול", "הוא זול", "יש בו בריכה"], "כתוב 'no television, and the internet is weak'."], ["What do they do in the evenings?", "מה הם עושים בערבים?", ["Play cards", "Swim", "Cook", "Read"], ["משחקים קלפים", "שוחים", "מבשלים", "קוראים"], "כתוב 'play cards on the porch'."]],
    ),
    R(
      "The Wrong Suitcase (המזוודה הלא נכונה)",
      "At the airport I took a black suitcase from the belt, and only at the hotel did I notice that it was not mine. Inside were a woman's dresses, a hat and a pair of red shoes. I called the airline, embarrassed, and learned that she had my bag. We met the next day at the airport, exchanged suitcases and had a coffee together.",
      "בשדה התעופה לקחתי מזוודה שחורה מהמסוע, ורק במלון שמתי לב שהיא לא שלי. בפנים היו שמלות של אישה, כובע וזוג נעליים אדומות. התקשרתי לחברת התעופה, נבוך, וגיליתי שיש לה את התיק שלי. נפגשנו למחרת בשדה התעופה, החלפנו מזוודות ושתינו קפה ביחד.",
      [["belt", "noun", "מסוע שמביא מזוודות", "The bags come on the belt.", "מסוע"], ["airline", "noun", "חברה שמפעילה מטוסים", "I called the airline.", "חברת תעופה"]],
      [["When did he notice the mistake?", "מתי הוא שם לב לטעות?", ["At the hotel", "At the airport", "On the plane", "At home"], ["במלון", "בשדה התעופה", "במטוס", "בבית"], "כתוב 'only at the hotel did I notice'."], ["What did they do the next day?", "מה הם עשו למחרת?", ["Exchanged suitcases and had coffee", "Called the police", "Went shopping", "Flew home"], ["החליפו מזוודות ושתו קפה", "התקשרו למשטרה", "עשו קניות", "טסו הביתה"], "כתוב 'exchanged suitcases and had a coffee together'."]],
    ),
    R(
      "The Road Trip Playlist (רשימת השירים לדרך)",
      "Before every long drive, my sister and I make a playlist of songs we both love. We argue about each one: she wants slow songs, I want fast ones. In the end the list has a little of everything. On the road, we sing so loudly that the other drivers look at us. The trip is never about the place we are going to, only about the songs.",
      "לפני כל נסיעה ארוכה, אחותי ואני מכינות רשימת שירים ששתינו אוהבות. אנחנו מתווכחות על כל אחד: היא רוצה שירים איטיים, אני רוצה מהירים. בסוף ברשימה יש קצת מהכול. בכביש אנחנו שרות כל כך חזק שנהגים אחרים מסתכלים עלינו. הנסיעה אף פעם לא קשורה למקום שאנחנו נוסעות אליו, רק לשירים.",
      [["playlist", "noun", "רשימה של שירים", "Make a playlist for the trip.", "רשימת שירים"], ["argue", "verb", "לדבר עם מישהו שלא מסכים איתך", "They argue about everything.", "להתווכח"]],
      [["What do the sisters argue about?", "על מה האחיות מתווכחות?", ["Which songs to choose", "Where to go", "Who drives", "What to eat"], ["אילו שירים לבחור", "לאן לנסוע", "מי נוהג", "מה לאכול"], "כתוב 'We argue about each one'."], ["Why do other drivers look at them?", "למה נהגים אחרים מסתכלים עליהן?", ["They sing loudly", "Their car is old", "They drive slowly", "They wave"], ["הן שרות חזק", "המכונית שלהן ישנה", "הן נוסעות לאט", "הן מנופפות"], "כתוב 'we sing so loudly'."]],
    ),
  ],
};

export const MORE_LISTENINGS18 = {
  B1: [
    L(
      "Good morning, this is your captain speaking. We are flying at an altitude of ten thousand meters, and the weather ahead is clear. We expect to land in about two hours. In a few minutes the crew will serve breakfast.",
      "בוקר טוב, כאן הקפטן מדבר. אנחנו טסים בגובה של עשרת אלפים מטר, ומזג האוויר לפנינו בהיר. אנחנו מצפים לנחות בעוד כשעתיים. בעוד כמה דקות הצוות יגיש ארוחת בוקר.",
      [["When will the plane land?", "מתי המטוס ינחת?", ["In about two hours", "In ten minutes", "Tomorrow", "In six hours"], ["בעוד כשעתיים", "בעוד עשר דקות", "מחר", "בעוד שש שעות"], "נאמר 'land in about two hours'."], ["What will happen in a few minutes?", "מה יקרה בעוד כמה דקות?", ["Breakfast will be served", "The plane will land", "It will rain", "The lights will go off"], ["תוגש ארוחת בוקר", "המטוס ינחת", "ירד גשם", "האורות יכבו"], "נאמר 'the crew will serve breakfast'."]],
    ),
    L(
      "Excuse me, how do I get to the central station? Go straight for two blocks, then turn right at the pharmacy. You will see a big clock on the building. If you walk fast, it takes about ten minutes.",
      "סליחה, איך מגיעים לתחנה המרכזית? לכו ישר שני בלוקים, ואז פנו ימינה ליד בית המרקחת. תראו שעון גדול על הבניין. אם הולכים מהר, זה לוקח בערך עשר דקות.",
      [["Where do you turn right?", "איפה פונים ימינה?", ["At the pharmacy", "At the bank", "At the clock", "At the school"], ["ליד בית המרקחת", "ליד הבנק", "ליד השעון", "ליד בית הספר"], "נאמר 'turn right at the pharmacy'."], ["How long does it take?", "כמה זמן זה לוקח?", ["About ten minutes", "An hour", "Two minutes", "A day"], ["בערך עשר דקות", "שעה", "שתי דקות", "יום"], "נאמר 'about ten minutes'."]],
    ),
    L(
      "I would like a double room for three nights, please. Is breakfast included in the price? And is there a place where I can leave my bags before check-in? My train arrives early, at eight in the morning.",
      "אני רוצה חדר זוגי לשלושה לילות, בבקשה. ארוחת הבוקר כלולה במחיר? ויש מקום שבו אפשר להשאיר תיקים לפני הכניסה לחדר? הרכבת שלי מגיעה מוקדם, בשמונה בבוקר.",
      [["How many nights does he want?", "כמה לילות הוא רוצה?", ["Three", "One", "Seven", "Two"], ["שלושה", "אחד", "שבעה", "שניים"], "נאמר 'for three nights'."], ["What does he ask about the bags?", "מה הוא שואל על התיקים?", ["Where to leave them before check-in", "Whether they are heavy", "How much they cost", "Who carries them"], ["איפה להשאיר אותם לפני הכניסה", "אם הם כבדים", "כמה הם עולים", "מי נושא אותם"], "נאמר 'leave my bags before check-in'."]],
    ),
    L(
      "Last summer we drove along the coast for a week. Every night we stopped in a different village and ate fresh fish by the harbor. The only problem was the road, which was narrow and full of turns. My wife felt sick twice, but she says it was worth it.",
      "בקיץ שעבר נסענו לאורך החוף שבוע. כל לילה עצרנו בכפר אחר ואכלנו דגים טריים ליד הנמל. הבעיה היחידה הייתה הכביש, שהיה צר ומלא פיתולים. אשתי הרגישה לא טוב פעמיים, אבל היא אומרת שזה היה שווה.",
      [["What did they eat by the harbor?", "מה הם אכלו ליד הנמל?", ["Fresh fish", "Pizza", "Ice cream", "Soup"], ["דגים טריים", "פיצה", "גלידה", "מרק"], "נאמר 'ate fresh fish by the harbor'."], ["What was the problem?", "מה הייתה הבעיה?", ["The road was narrow", "The weather", "The food", "The hotel"], ["הכביש היה צר", "מזג האוויר", "האוכל", "המלון"], "נאמר 'the road, which was narrow'."]],
    ),
    L(
      "Attention please. The ten o'clock bus to the city center has been canceled because of the heavy snow. The next bus will leave at eleven thirty, if the road is open. Passengers can wait in the warm hall near platform two.",
      "תשומת לב, בבקשה. האוטובוס של עשר למרכז העיר בוטל בגלל השלג הכבד. האוטובוס הבא יצא באחת עשרה וחצי, אם הכביש פתוח. נוסעים יכולים להמתין באולם החם ליד רציף שתיים.",
      [["Why was the bus canceled?", "למה האוטובוס בוטל?", ["Heavy snow", "A strike", "A broken engine", "No driver"], ["שלג כבד", "שביתה", "מנוע שבור", "אין נהג"], "נאמר 'because of the heavy snow'."], ["Where can passengers wait?", "איפה נוסעים יכולים להמתין?", ["In the warm hall", "Outside", "At the bank", "In a taxi"], ["באולם החם", "בחוץ", "בבנק", "במונית"], "נאמר 'wait in the warm hall'."]],
    ),
    L(
      "My first night in the new country I could not sleep. Everything sounded strange: the cars, the voices, even the clock. In the morning I walked to a cafe and ordered a coffee with the three words I knew. The waiter smiled and answered slowly. I felt, for the first time, that I could manage.",
      "בלילה הראשון שלי במדינה החדשה לא יכולתי לישון. הכול נשמע מוזר: המכוניות, הקולות, אפילו השעון. בבוקר הלכתי לבית קפה והזמנתי קפה בשלוש המילים שידעתי. המלצר חייך וענה לאט. הרגשתי, לראשונה, שאני יכול להסתדר.",
      [["Why could he not sleep?", "למה הוא לא יכול היה לישון?", ["Everything sounded strange", "He was cold", "He was hungry", "The bed was hard"], ["הכול נשמע מוזר", "היה לו קר", "הוא היה רעב", "המיטה הייתה קשה"], "נאמר 'Everything sounded strange'."], ["How did he order coffee?", "איך הוא הזמין קפה?", ["With three words", "In his own language", "By pointing", "On his phone"], ["בשלוש מילים", "בשפה שלו", "בהצבעה", "בטלפון"], "נאמר 'with the three words I knew'."]],
    ),
    L(
      "Please remember that you must show your passport at the border. Keep it in your hand, not in your bag. Liquids over one hundred milliliters are not allowed on the plane, so put your water bottle in the trash before the gate.",
      "בבקשה זכרו שעליכם להציג את הדרכון בגבול. החזיקו אותו ביד, לא בתיק. נוזלים מעל מאה מיליליטר אסורים במטוס, לכן שימו את בקבוק המים בפח לפני השער.",
      [["Where should you keep your passport?", "איפה צריך להחזיק את הדרכון?", ["In your hand", "In your bag", "At the hotel", "In your pocket"], ["ביד", "בתיק", "במלון", "בכיס"], "נאמר 'Keep it in your hand'."], ["What is not allowed on the plane?", "מה אסור במטוס?", ["Liquids over one hundred milliliters", "Books", "Phones", "Sandwiches"], ["נוזלים מעל מאה מיליליטר", "ספרים", "טלפונים", "כריכים"], "נאמר 'Liquids over one hundred milliliters are not allowed'."]],
    ),
    L(
      "We booked a room with a sea view, but when we arrived, our window faced a wall. I went to the front desk and explained calmly. The manager apologized and moved us to a bigger room on the top floor, with a balcony. We left a very good review.",
      "הזמנו חדר עם נוף לים, אבל כשהגענו, החלון שלנו פנה אל קיר. הלכתי לקבלה והסברתי בשקט. המנהל התנצל והעביר אותנו לחדר גדול יותר בקומה העליונה, עם מרפסת. השארנו ביקורת טובה מאוד.",
      [["What was wrong with the room?", "מה היה לא בסדר בחדר?", ["The window faced a wall", "It was dirty", "It was cold", "It was noisy"], ["החלון פנה אל קיר", "הוא היה מלוכלך", "הוא היה קר", "הוא היה רועש"], "נאמר 'our window faced a wall'."], ["What did the manager do?", "מה המנהל עשה?", ["Moved them to a bigger room", "Gave them money", "Called the police", "Said nothing"], ["העביר אותם לחדר גדול יותר", "נתן להם כסף", "התקשר למשטרה", "לא אמר כלום"], "נאמר 'moved us to a bigger room'."]],
    ),
    L(
      "I usually go to work by bike. It takes me twenty minutes, which is faster than the bus in the morning. I also save money and get some exercise. The only problem is the rain, but I keep a raincoat at the office.",
      "בדרך כלל אני נוסע לעבודה באופניים. זה לוקח לי עשרים דקות, וזה מהיר יותר מהאוטובוס בבוקר. אני גם חוסך כסף ומתאמן קצת. הבעיה היחידה היא הגשם, אבל אני שומר מעיל גשם במשרד.",
      [["How long does the ride take?", "כמה זמן הנסיעה לוקחת?", ["Twenty minutes", "Two hours", "Five minutes", "One hour"], ["עשרים דקות", "שעתיים", "חמש דקות", "שעה"], "נאמר 'twenty minutes'."], ["What is the only problem?", "מהי הבעיה היחידה?", ["The rain", "The traffic", "The cost", "The hills"], ["הגשם", "התנועה", "העלות", "הגבעות"], "נאמר 'The only problem is the rain'."]],
    ),
    L(
      "Our tour guide told us that the old bridge was built almost four hundred years ago. It was destroyed by a flood and rebuilt twice. Today, people cross it every day to go to the market. At night, it is lit with small yellow lights.",
      "המדריך שלנו סיפר לנו שהגשר הישן נבנה לפני כמעט ארבע מאות שנה. הוא נהרס בשיטפון ונבנה מחדש פעמיים. היום אנשים חוצים אותו כל יום כדי ללכת לשוק. בלילה הוא מואר באורות צהובים קטנים.",
      [["How old is the bridge?", "בן כמה הגשר?", ["Almost four hundred years", "Ten years", "Fifty years", "A thousand years"], ["כמעט ארבע מאות שנה", "עשר שנים", "חמישים שנה", "אלף שנה"], "נאמר 'almost four hundred years ago'."], ["What destroyed the bridge?", "מה הרס את הגשר?", ["A flood", "A fire", "A war", "A windstorm"], ["שיטפון", "שריפה", "מלחמה", "סופת רוח"], "נאמר 'destroyed by a flood'."]],
    ),
    L(
      "If you are going to the mountains this weekend, please check the weather first. The forecast says there will be fog in the morning and strong wind in the afternoon. Wear warm clothes and bring enough water, and tell somebody where you are going.",
      "אם אתם נוסעים להרים בסוף השבוע, בבקשה בדקו קודם את מזג האוויר. התחזית אומרת שיהיה ערפל בבוקר ורוח חזקה אחר הצהריים. לבשו בגדים חמים, הביאו מספיק מים, והגידו למישהו לאן אתם הולכים.",
      [["What will the weather be in the morning?", "איך יהיה מזג האוויר בבוקר?", ["Foggy", "Hot", "Rainy", "Sunny"], ["ערפילי", "חם", "גשום", "שמשי"], "נאמר 'fog in the morning'."], ["What should hikers tell somebody?", "מה המטיילים צריכים להגיד למישהו?", ["Where they are going", "Their age", "Their names", "What they eat"], ["לאן הם הולכים", "את גילם", "את שמותיהם", "מה הם אוכלים"], "נאמר 'tell somebody where you are going'."]],
    ),
    L(
      "Yesterday I tried a new restaurant that serves food from five different countries. I ordered a soup from one country and a main dish from another. The waiter said it is not usual to mix, but I was curious. It was a bit strange, yet very tasty.",
      "אתמול ניסיתי מסעדה חדשה שמגישה אוכל מחמש מדינות שונות. הזמנתי מרק ממדינה אחת ומנה עיקרית ממדינה אחרת. המלצר אמר שזה לא רגיל לערבב, אבל הייתי סקרן. זה היה קצת מוזר, אבל טעים מאוד.",
      [["How many countries does the menu have?", "כמה מדינות יש בתפריט?", ["Five", "Two", "Ten", "One"], ["חמש", "שתיים", "עשר", "אחת"], "נאמר 'five different countries'."], ["How was the food?", "איך היה האוכל?", ["Strange but tasty", "Bad", "Too cold", "Boring"], ["מוזר אבל טעים", "רע", "קר מדי", "משעמם"], "נאמר 'a bit strange, yet very tasty'."]],
    ),
    L(
      "Next week I am going to visit my cousin in another city. I will take the early train, so I have to wake up at five. I already bought the ticket online, and my cousin will pick me up at the station. We plan to spend the weekend hiking.",
      "בשבוע הבא אני נוסע לבקר את בן הדוד שלי בעיר אחרת. אקח את הרכבת המוקדמת, אז אני צריך לקום בחמש. כבר קניתי את הכרטיס באינטרנט, ובן הדוד שלי יאסוף אותי בתחנה. אנחנו מתכננים לבלות את סוף השבוע בטיולים.",
      [["How will he travel?", "איך הוא ייסע?", ["By train", "By plane", "By car", "By bus"], ["ברכבת", "במטוס", "במכונית", "באוטובוס"], "נאמר 'I will take the early train'."], ["Who will pick him up?", "מי יאסוף אותו?", ["His cousin", "A taxi", "His father", "A friend"], ["בן הדוד שלו", "מונית", "אביו", "חבר"], "נאמר 'my cousin will pick me up'."]],
    ),
    L(
      "I lost my phone on the beach yesterday. I looked for it for an hour, but the sand was everywhere. A little girl found it and gave it to the lifeguard. When I picked it up, the lifeguard said that she had waited for two hours for the owner to come.",
      "אתמול איבדתי את הטלפון בחוף. חיפשתי אותו שעה, אבל החול היה בכל מקום. ילדה קטנה מצאה אותו ונתנה אותו למציל. כשבאתי לקחת אותו, המציל אמר שהיא חיכתה שעתיים שהבעלים יבוא.",
      [["Who found the phone?", "מי מצא את הטלפון?", ["A little girl", "The lifeguard", "A man", "His wife"], ["ילדה קטנה", "המציל", "גבר", "אשתו"], "נאמר 'A little girl found it'."], ["How long did the girl wait?", "כמה זמן הילדה חיכתה?", ["Two hours", "Ten minutes", "All day", "One hour"], ["שעתיים", "עשר דקות", "כל היום", "שעה"], "נאמר 'waited for two hours'."]],
    ),
    L(
      "This is a message for the parents of Daniel, who is eight years old. He is at the information desk at the east gate and is feeling fine. Please come and pick him up as soon as you can. He has a blue jacket and a yellow bag.",
      "זו הודעה להורים של דניאל, בן שמונה. הוא נמצא בדלפק המידע בשער המזרחי ומרגיש בסדר. בבקשה בואו לקחת אותו בהקדם. יש לו ז׳קט כחול ותיק צהוב.",
      [["Where is Daniel?", "איפה דניאל?", ["At the information desk", "At the west gate", "At the cafe", "On the bus"], ["בדלפק המידע", "בשער המערבי", "בבית הקפה", "באוטובוס"], "נאמר 'at the information desk at the east gate'."], ["What color is his jacket?", "באיזה צבע הז׳קט שלו?", ["Blue", "Yellow", "Red", "Green"], ["כחול", "צהוב", "אדום", "ירוק"], "נאמר 'a blue jacket'."]],
    ),
    L(
      "The ferry to the island leaves from the old harbor every hour, starting at eight. The last boat back leaves at seven in the evening, so do not be late. Tickets can be bought on board, but only with cash.",
      "המעבורת לאי יוצאת מהנמל הישן כל שעה, החל משמונה. הסירה האחרונה חזרה יוצאת בשבע בערב, אז אל תאחרו. אפשר לקנות כרטיסים על הסיפון, אבל רק במזומן.",
      [["How often does the ferry leave?", "באיזו תדירות המעבורת יוצאת?", ["Every hour", "Every day", "Every ten minutes", "Once a week"], ["כל שעה", "כל יום", "כל עשר דקות", "פעם בשבוע"], "נאמר 'every hour'."], ["How can you pay on board?", "איך אפשר לשלם על הסיפון?", ["Only with cash", "By card", "By phone", "You cannot pay"], ["רק במזומן", "בכרטיס", "בטלפון", "אי אפשר לשלם"], "נאמר 'only with cash'."]],
    ),
    L(
      "My grandfather never traveled abroad. He said that his village had everything he needed: a river, a small shop and good neighbors. When I showed him pictures of my trips, he listened for hours and asked questions about every photo. He traveled in his mind.",
      "סבא שלי מעולם לא נסע לחו״ל. הוא אמר שבכפר שלו יש לו כל מה שהוא צריך: נהר, חנות קטנה ושכנים טובים. כשהראיתי לו תמונות מהנסיעות שלי, הוא הקשיב שעות ושאל שאלות על כל תמונה. הוא נסע במחשבה.",
      [["Did the grandfather travel abroad?", "האם סבא נסע לחו״ל?", ["No, never", "Yes, often", "Once", "Every year"], ["לא, אף פעם", "כן, לעיתים קרובות", "פעם אחת", "כל שנה"], "נאמר 'never traveled abroad'."], ["What did he do with the pictures?", "מה הוא עשה עם התמונות?", ["Asked questions about each one", "Threw them away", "Painted them", "Sold them"], ["שאל שאלות על כל אחת", "זרק אותן", "צייר אותן", "מכר אותן"], "נאמר 'asked questions about every photo'."]],
    ),
    L(
      "Welcome aboard the sightseeing boat. During the next hour, we will pass under three bridges and see the old harbor and the new opera house. Please stay seated while the boat is moving, and keep an eye on your children.",
      "ברוכים הבאים על סיפון סירת הסיור. במהלך השעה הקרובה נעבור מתחת לשלושה גשרים ונראה את הנמל הישן ואת בית האופרה החדש. בבקשה הישארו בישיבה בזמן שהסירה בתנועה, והשגיחו על ילדיכם.",
      [["How long is the trip?", "כמה זמן הטיול?", ["One hour", "Ten minutes", "A whole day", "Two hours"], ["שעה", "עשר דקות", "יום שלם", "שעתיים"], "נאמר 'During the next hour'."], ["What should passengers do?", "מה נוסעים צריכים לעשות?", ["Stay seated", "Stand up", "Sing", "Go below"], ["להישאר בישיבה", "לעמוד", "לשיר", "לרדת למטה"], "נאמר 'stay seated while the boat is moving'."]],
    ),
    L(
      "We stayed in a small apartment above a bakery. Every morning at six, the smell of bread came through the window and woke us up. At first I was annoyed, but after two days I started to set my alarm for the smell. Now I cannot eat bread without remembering that trip.",
      "התגוררנו בדירה קטנה מעל מאפייה. בכל בוקר בשש ריח הלחם נכנס דרך החלון והעיר אותנו. בהתחלה זה הציק לי, אבל אחרי יומיים התחלתי לכוון שעון מעורר לריח. עכשיו אני לא יכול לאכול לחם בלי להיזכר בנסיעה ההיא.",
      [["Where was the apartment?", "איפה הייתה הדירה?", ["Above a bakery", "Above a bank", "By the sea", "Near a school"], ["מעל מאפייה", "מעל בנק", "ליד הים", "ליד בית ספר"], "נאמר 'above a bakery'."], ["What woke them up?", "מה העיר אותם?", ["The smell of bread", "An alarm", "The sun", "The noise"], ["ריח הלחם", "שעון מעורר", "השמש", "הרעש"], "נאמר 'the smell of bread... woke us up'."]],
    ),
    L(
      "To rent a car here, you need a license that is at least one year old and a credit card. The price includes insurance, but not gas. If you bring the car back late, you pay for an extra day, so be careful with the time.",
      "כדי לשכור מכונית כאן, אתם צריכים רישיון בן שנה לפחות וכרטיס אשראי. המחיר כולל ביטוח, אבל לא דלק. אם תחזירו את המכונית באיחור, תשלמו על יום נוסף, אז היזהרו עם השעה.",
      [["What do you need to rent a car?", "מה צריך כדי לשכור מכונית?", ["A license and a credit card", "A passport only", "Cash only", "A friend"], ["רישיון וכרטיס אשראי", "רק דרכון", "רק מזומן", "חבר"], "נאמר 'a license... and a credit card'."], ["What happens if you return it late?", "מה קורה אם מחזירים באיחור?", ["You pay for an extra day", "Nothing", "You get a gift", "You lose the license"], ["משלמים על יום נוסף", "כלום", "מקבלים מתנה", "מאבדים את הרישיון"], "נאמר 'you pay for an extra day'."]],
    ),
    L(
      "It was raining when we arrived at the campsite, and everything was wet. We could not light a fire, so we ate bread and cheese in the car. At night the rain stopped, and we saw more stars than I have ever seen in my life.",
      "ירד גשם כשהגענו לאתר הקמפינג, והכול היה רטוב. לא יכולנו להדליק אש, אז אכלנו לחם וגבינה במכונית. בלילה הגשם פסק, וראינו יותר כוכבים מאשר ראיתי אי פעם בחיי.",
      [["Why did they eat in the car?", "למה הם אכלו במכונית?", ["It was raining and wet", "It was cold", "It was dark", "They liked it"], ["ירד גשם והכול היה רטוב", "היה קר", "היה חשוך", "הם אהבו את זה"], "נאמר 'everything was wet'."], ["What did they see at night?", "מה הם ראו בלילה?", ["Many stars", "A fire", "The moon only", "Clouds"], ["הרבה כוכבים", "אש", "רק את הירח", "עננים"], "נאמר 'more stars than I have ever seen'."]],
    ),
    L(
      "My brother lives in a city where it rains almost every day. He says that he stopped noticing it after a month. People there do not use umbrellas, they just wear good coats. When he visited us in the desert, he could not stop looking at the clear sky.",
      "אחי גר בעיר שבה יורד גשם כמעט כל יום. הוא אומר שהוא הפסיק לשים לב אחרי חודש. אנשים שם לא משתמשים במטריות, הם פשוט לובשים מעילים טובים. כשהוא ביקר אותנו במדבר, הוא לא הפסיק להסתכל על השמיים הבהירים.",
      [["How often does it rain in his city?", "באיזו תדירות יורד גשם בעירו?", ["Almost every day", "Never", "Once a month", "Only in winter"], ["כמעט כל יום", "אף פעם", "פעם בחודש", "רק בחורף"], "נאמר 'rains almost every day'."], ["What did he enjoy in the desert?", "ממה הוא נהנה במדבר?", ["The clear sky", "The food", "The music", "The cold"], ["השמיים הבהירים", "האוכל", "המוזיקה", "הקור"], "נאמר 'the clear sky'."]],
    ),
    L(
      "Our flight home was full of children, and some of them cried for hours. The man next to me said nothing, but at the end of the flight he offered a piece of chocolate to every child on the plane. The crying stopped, and everyone around us laughed.",
      "הטיסה הביתה הייתה מלאה בילדים, וחלקם בכו שעות. האיש שלידי לא אמר דבר, אבל בסוף הטיסה הוא הציע חתיכת שוקולד לכל ילד במטוס. הבכי פסק, וכולם סביבנו צחקו.",
      [["What did the man offer the children?", "מה האיש הציע לילדים?", ["Chocolate", "Toys", "Juice", "Books"], ["שוקולד", "צעצועים", "מיץ", "ספרים"], "נאמר 'a piece of chocolate to every child'."], ["What happened after that?", "מה קרה אחרי זה?", ["The crying stopped", "The plane landed", "Everybody slept", "The children ran"], ["הבכי פסק", "המטוס נחת", "כולם ישנו", "הילדים רצו"], "נאמר 'The crying stopped'."]],
    ),
    L(
      "I thought my trip to the countryside would be boring, but I was wrong. On the first day, I helped a farmer with his cows. On the second day, I learned how to make cheese. By the end of the week, I did not want to leave, and the farmer invited me back for the summer.",
      "חשבתי שהטיול שלי לכפר יהיה משעמם, אבל טעיתי. ביום הראשון עזרתי לחקלאי עם הפרות שלו. ביום השני למדתי איך מכינים גבינה. עד סוף אותו שבוע כבר לא רציתי לעזוב, והחקלאי הזמין אותי לחזור בקיץ.",
      [["What did he learn on the second day?", "מה הוא למד ביום השני?", ["To make cheese", "To ride a horse", "To drive a tractor", "To cook"], ["להכין גבינה", "לרכב על סוס", "לנהוג בטרקטור", "לבשל"], "נאמר 'learned how to make cheese'."], ["What did the farmer do at the end?", "מה החקלאי עשה בסוף?", ["Invited him back", "Paid him", "Sold him a cow", "Said goodbye"], ["הזמין אותו לחזור", "שילם לו", "מכר לו פרה", "נפרד"], "נאמר 'invited me back for the summer'."]],
    ),
    L(
      "The museum is open from nine to five, except on Mondays. Students get a discount of fifty percent, and children under six enter for free. On the first Sunday of every month, the museum is free for everyone, but it is usually very crowded.",
      "המוזיאון פתוח מתשע עד חמש, חוץ מימי שני. סטודנטים מקבלים הנחה של חמישים אחוז, וילדים מתחת לגיל שש נכנסים בחינם. ביום ראשון הראשון של כל חודש המוזיאון חינם לכולם, אבל בדרך כלל צפוף מאוד.",
      [["When is the museum closed?", "מתי המוזיאון סגור?", ["On Mondays", "On Sundays", "On Fridays", "On Saturdays"], ["בימי שני", "בימי ראשון", "בימי שישי", "בשבתות"], "נאמר 'except on Mondays'."], ["Who enters for free?", "מי נכנס בחינם?", ["Children under six", "Students", "Teachers", "Everyone always"], ["ילדים מתחת לגיל שש", "סטודנטים", "מורים", "כולם תמיד"], "נאמר 'children under six enter for free'."]],
    ),
    L(
      "We were walking in the forest when it suddenly became dark and cold. We had no flashlight, and the path was hard to see. We held hands and walked slowly until we heard the sound of a stream. We followed it, and an hour later, we reached the road.",
      "הלכנו ביער כשפתאום נהיה חשוך וקר. לא היה לנו פנס, והשביל היה קשה לראייה. החזקנו ידיים והלכנו לאט עד ששמענו קול של נחל. הלכנו אחריו, ושעה אחר כך הגענו לכביש.",
      [["What did they not have?", "מה לא היה להם?", ["A flashlight", "Water", "Food", "A map"], ["פנס", "מים", "אוכל", "מפה"], "נאמר 'We had no flashlight'."], ["How did they find the road?", "איך הם מצאו את הכביש?", ["They followed a stream", "They called a friend", "They used a map", "They asked a farmer"], ["הם הלכו אחרי נחל", "הם התקשרו לחבר", "הם השתמשו במפה", "הם שאלו חקלאי"], "נאמר 'We followed it'."]],
    ),
    L(
      "In some countries, it is polite to take your shoes off before entering a house. In others, it is polite to bring a small gift. When I travel, I try to learn these small rules first, because they show respect, and people always notice.",
      "בכמה מדינות מנומס להוריד נעליים לפני הכניסה לבית. באחרות מנומס להביא מתנה קטנה. כשאני מטייל, אני מנסה ללמוד את הכללים הקטנים האלה קודם, כי הם מראים כבוד, ואנשים תמיד שמים לב.",
      [["What is polite in some countries?", "מה מנומס בכמה מדינות?", ["Taking off your shoes", "Wearing a hat", "Eating fast", "Talking loudly"], ["להוריד נעליים", "לחבוש כובע", "לאכול מהר", "לדבר חזק"], "נאמר 'take your shoes off'."], ["Why does he learn the rules?", "למה הוא לומד את הכללים?", ["They show respect", "They are fun", "They are easy", "He has to"], ["הם מראים כבוד", "הם כיפיים", "הם קלים", "הוא חייב"], "נאמר 'they show respect'."]],
    ),
    L(
      "My train was delayed for two hours, so I bought a newspaper and a sandwich and sat on a bench. A woman sat next to me, and we began to talk about everything. When her train came, she gave me her phone number and said that we should have lunch someday. We still do, every month.",
      "הרכבת שלי התעכבה בשעתיים, אז קניתי עיתון וכריך וישבתי על ספסל. אישה ישבה לידי, והתחלנו לדבר על הכול. כשהרכבת שלה הגיעה, היא נתנה לי את מספר הטלפון שלה ואמרה שכדאי שנאכל יום אחד ארוחת צהריים יחד. אנחנו עדיין עושים את זה, כל חודש.",
      [["How long was the delay?", "כמה זמן היה העיכוב?", ["Two hours", "Ten minutes", "A day", "Thirty minutes"], ["שעתיים", "עשר דקות", "יום", "שלושים דקות"], "נאמר 'delayed for two hours'."], ["What do they do now?", "מה הם עושים עכשיו?", ["Have lunch every month", "Travel together", "Write letters", "Work together"], ["אוכלים ארוחת צהריים כל חודש", "מטיילים ביחד", "כותבים מכתבים", "עובדים ביחד"], "נאמר 'We still do, every month'."]],
    ),
    L(
      "I once ate a dish in a small village that I could never find again. It was made of rice, nuts and a spice I could not name. I asked the cook for the recipe, but she only smiled and said it was a secret. I have been trying to copy it for ten years.",
      "פעם אכלתי מנה בכפר קטן שלא יכולתי למצוא שוב. היא הייתה עשויה מאורז, אגוזים ותבלין שלא ידעתי לקרוא לו בשם. ביקשתי מהטבחית את המתכון, אבל היא רק חייכה ואמרה שזה סוד. אני מנסה לחקות אותו כבר עשר שנים.",
      [["What was the dish made of?", "ממה המנה הייתה עשויה?", ["Rice, nuts and a spice", "Fish and bread", "Meat and potatoes", "Cheese"], ["אורז, אגוזים ותבלין", "דג ולחם", "בשר ותפוחי אדמה", "גבינה"], "נאמר 'rice, nuts and a spice'."], ["Why did the cook not give the recipe?", "למה הטבחית לא נתנה את המתכון?", ["It was a secret", "She forgot", "She was busy", "She did not know"], ["זה היה סוד", "היא שכחה", "היא הייתה עסוקה", "היא לא ידעה"], "נאמר 'it was a secret'."]],
    ),
    L(
      "There is a rule on our trips: nobody checks their phone before breakfast. At first, my friends laughed at the idea, but now they enjoy it. We watch the sunrise, drink coffee and talk about our plans for the day. It is the best hour of every journey.",
      "יש כלל בטיולים שלנו: אף אחד לא בודק את הטלפון לפני ארוחת הבוקר. בהתחלה החברים שלי צחקו מהרעיון, אבל עכשיו הם נהנים ממנו. אנחנו צופים בזריחה, שותים קפה ומדברים על התוכניות ליום. זו השעה הכי טובה של כל נסיעה.",
      [["What is the rule?", "מהו הכלל?", ["No phones before breakfast", "No talking", "No walking", "No coffee"], ["אין טלפונים לפני ארוחת הבוקר", "אין דיבורים", "אין הליכה", "אין קפה"], "נאמר 'nobody checks their phone before breakfast'."], ["What do they do in that hour?", "מה הם עושים בשעה הזאת?", ["Watch the sunrise and talk", "Swim", "Work", "Sleep"], ["צופים בזריחה ומדברים", "שוחים", "עובדים", "ישנים"], "נאמר 'watch the sunrise, drink coffee and talk'."]],
    ),
    L(
      "Last night the lights in our hotel went out, and the whole building became dark. The guests came down to the lobby, where the staff gave out candles and hot tea. Soon a man began to play the guitar, and we spent the evening singing together. In the morning, nobody was angry.",
      "אתמול בלילה האורות במלון שלנו כבו, והבניין כולו הפך חשוך. האורחים ירדו ללובי, שם הצוות חילק נרות ותה חם. עד מהרה אדם התחיל לנגן בגיטרה, ובילינו את הערב בשירה משותפת. בבוקר אף אחד לא כעס.",
      [["What did the staff give out?", "מה הצוות חילק?", ["Candles and hot tea", "Flashlights", "Food", "Blankets"], ["נרות ותה חם", "פנסים", "אוכל", "שמיכות"], "נאמר 'candles and hot tea'."], ["What did the guests do in the evening?", "מה האורחים עשו בערב?", ["Sang together", "Slept", "Left the hotel", "Complained"], ["שרו ביחד", "ישנו", "עזבו את המלון", "התלוננו"], "נאמר 'singing together'."]],
    ),
  ],
};
