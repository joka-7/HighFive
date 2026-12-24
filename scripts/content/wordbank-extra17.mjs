// Round 17 — everyday A2 words that CEFR-J 1.5 puts at A2 and that no level
// taught yet, chosen from what rounds 12–14 left out. Rare, British-only and
// adult-only words, and grammar words, are left out on purpose. 84 words, so the
// A2 course grows by exactly three weeks (to 215 days), which the grammar and
// speaking syllabi and the passages cover. Every entry carries its own Hebrew
// example sentence (`exampleHe`); examples use only A1/A2 words.

export const MORE_WORDS17 = {
  A2: [
    // ── Food and drink ──
    { word: "boiled", partOfSpeech: "adjective", definition: "מבושל במים רותחים", example: "I eat a boiled egg for breakfast.", exampleHe: "אני אוכל ביצה קשה לארוחת בוקר.", translation: "מבושל, שלוק" },
    { word: "fried", partOfSpeech: "adjective", definition: "מטוגן בשמן", example: "We had fried fish and rice for dinner.", exampleHe: "אכלנו דג מטוגן ואורז לארוחת ערב.", translation: "מטוגן" },
    { word: "grilled", partOfSpeech: "adjective", definition: "צלוי על גריל או על האש", example: "Dad made grilled chicken in the garden.", exampleHe: "אבא הכין עוף צלוי בגינה.", translation: "צלוי" },
    { word: "raw", partOfSpeech: "adjective", definition: "לא מבושל, חי", example: "Don't eat raw meat.", exampleHe: "אל תאכלי בשר לא מבושל.", translation: "לא מבושל, חי" },
    { word: "soft drink", partOfSpeech: "noun", definition: "משקה קל, משקה מתוק בלי אלכוהול", example: "Would you like a soft drink?", exampleHe: "אתה רוצה משקה קל?", translation: "משקה קל" },
    { word: "main course", partOfSpeech: "noun", definition: "המנה העיקרית בארוחה", example: "For the main course, I want the chicken.", exampleHe: "למנה העיקרית אני רוצה את העוף.", translation: "מנה עיקרית" },
    { word: "mineral water", partOfSpeech: "noun", definition: "מים מינרליים בבקבוק", example: "Can I have a bottle of mineral water, please?", exampleHe: "אפשר לקבל בקבוק מים מינרליים, בבקשה?", translation: "מים מינרליים" },
    { word: "olive oil", partOfSpeech: "noun", definition: "שמן זית", example: "Put some olive oil on the salad.", exampleHe: "שימי קצת שמן זית על הסלט.", translation: "שמן זית" },
    { word: "soda", partOfSpeech: "noun", definition: "משקה מתוק עם גז", example: "I want water, not soda.", exampleHe: "אני רוצה מים, לא משקה מוגז.", translation: "משקה מוגז, סודה" },
    { word: "chili", partOfSpeech: "noun", definition: "פלפל חריף", example: "This soup has a lot of chili in it.", exampleHe: "יש במרק הזה הרבה פלפל חריף.", translation: "צ׳ילי, פלפל חריף" },
    { word: "curry", partOfSpeech: "noun", definition: "תבשיל הודי חריף עם תבלינים", example: "My mom makes a great chicken curry.", exampleHe: "אמא שלי מכינה קארי עוף מעולה.", translation: "קארי" },
    { word: "jelly", partOfSpeech: "noun", definition: "ריבה, או קינוח ג׳לי", example: "I like bread with butter and jelly.", exampleHe: "אני אוהב לחם עם חמאה וריבה.", translation: "ריבה, ג׳לי" },
    { word: "kilo", partOfSpeech: "noun", definition: "קילוגרם, אלף גרם", example: "Mom bought two kilos of apples.", exampleHe: "אמא קנתה שני קילו תפוחים.", translation: "קילו" },
    { word: "liter", partOfSpeech: "noun", definition: "ליטר, יחידה למדידת נוזלים", example: "Drink two liters of water every day.", exampleHe: "שתה שני ליטר מים כל יום.", translation: "ליטר" },

    // ── People ──
    { word: "police officer", partOfSpeech: "noun", definition: "שוטר או שוטרת", example: "The police officer helped the lost child.", exampleHe: "השוטר עזר לילד שהלך לאיבוד.", translation: "שוטר" },
    { word: "principal", partOfSpeech: "noun", definition: "מנהל בית הספר", example: "The principal talked to all the students.", exampleHe: "המנהל דיבר עם כל התלמידים.", translation: "מנהל בית ספר" },
    { word: "staff", partOfSpeech: "noun", definition: "כל העובדים במקום אחד", example: "The hotel staff were very kind to us.", exampleHe: "הצוות של המלון היה מאוד נחמד אלינו.", translation: "צוות, סגל" },
    { word: "host", partOfSpeech: "noun", definition: "מארח, מי שמזמין אורחים", example: "The host showed us to the table.", exampleHe: "המארח הוביל אותנו לשולחן.", translation: "מארח" },
    { word: "bride", partOfSpeech: "noun", definition: "כלה, האישה שמתחתנת", example: "The bride wore a long white dress.", exampleHe: "הכלה לבשה שמלה לבנה ארוכה.", translation: "כלה" },
    { word: "orphan", partOfSpeech: "noun", definition: "יתום, ילד שאין לו הורים", example: "The boy in the story is an orphan.", exampleHe: "הילד בסיפור הוא יתום.", translation: "יתום" },
    { word: "granny", partOfSpeech: "noun", definition: "סבתא (מילה חמה וחברית)", example: "My granny makes the best cookies.", exampleHe: "סבתא שלי מכינה את העוגיות הכי טובות.", translation: "סבתא" },
    { word: "granddad", partOfSpeech: "noun", definition: "סבא (מילה חמה וחברית)", example: "My granddad tells funny stories.", exampleHe: "סבא שלי מספר סיפורים מצחיקים.", translation: "סבא" },
    { word: "psychologist", partOfSpeech: "noun", definition: "פסיכולוג, מי שעוזר לאנשים עם רגשות ומחשבות", example: "The school psychologist listens to the students.", exampleHe: "הפסיכולוגית של בית הספר מקשיבה לתלמידים.", translation: "פסיכולוג" },
    { word: "schoolchild", partOfSpeech: "noun", definition: "ילד שהולך לבית ספר", example: "Every schoolchild needs a good bag.", exampleHe: "כל תלמיד צריך תיק טוב.", translation: "תלמיד, ילד בית ספר" },
    { word: "pal", partOfSpeech: "noun", definition: "חבר טוב (מילה לא רשמית)", example: "He is my best pal.", exampleHe: "הוא החבר הכי טוב שלי.", translation: "חבר" },
    { word: "youth", partOfSpeech: "noun", definition: "נוער, או תקופת הצעירות", example: "He goes to a youth club after school.", exampleHe: "הוא הולך למועדון נוער אחרי בית הספר.", translation: "נוער, צעירות" },

    // ── Places and travel ──
    { word: "bus stop", partOfSpeech: "noun", definition: "המקום שבו האוטובוס עוצר", example: "I wait at the bus stop every morning.", exampleHe: "אני מחכה בתחנת האוטובוס כל בוקר.", translation: "תחנת אוטובוס" },
    { word: "lane", partOfSpeech: "noun", definition: "דרך צרה, או נתיב בכביש", example: "We walked down a quiet country lane.", exampleHe: "הלכנו בדרך כפרית שקטה.", translation: "נתיב, דרך צרה" },
    { word: "zone", partOfSpeech: "noun", definition: "אזור עם תפקיד מיוחד", example: "This is a quiet zone. Please don't talk.", exampleHe: "זה אזור שקט. בבקשה לא לדבר.", translation: "אזור" },
    { word: "gas", partOfSpeech: "noun", definition: "דלק למכונית, או גז", example: "We need to stop and get gas for the car.", exampleHe: "אנחנו צריכים לעצור ולתדלק את המכונית.", translation: "דלק, גז" },
    { word: "fare", partOfSpeech: "noun", definition: "מחיר הנסיעה באוטובוס, ברכבת או במונית", example: "How much is the bus fare to the city?", exampleHe: "כמה עולה הנסיעה באוטובוס לעיר?", translation: "מחיר נסיעה" },
    { word: "fee", partOfSpeech: "noun", definition: "תשלום על שירות", example: "There is a small fee for the swimming pool.", exampleHe: "יש תשלום קטן על הבריכה.", translation: "תשלום, דמי" },
    { word: "tip", partOfSpeech: "noun", definition: "טיפ (כסף למלצר), או עצה קטנה", example: "We left a tip for the waiter.", exampleHe: "השארנו טיפ למלצר.", translation: "טיפ, עצה" },
    { word: "cab", partOfSpeech: "noun", definition: "מונית", example: "It was late, so we took a cab home.", exampleHe: "היה מאוחר, אז לקחנו מונית הביתה.", translation: "מונית" },

    // ── School and hobbies ──
    { word: "drawing", partOfSpeech: "noun", definition: "ציור (בעיפרון), או אמנות הציור", example: "Look at my drawing of a horse!", exampleHe: "הסתכל על הציור שלי של סוס!", translation: "ציור, רישום" },
    { word: "singing", partOfSpeech: "noun", definition: "שירה", example: "She is very good at singing.", exampleHe: "היא מאוד טובה בשירה.", translation: "שירה" },
    { word: "writing", partOfSpeech: "noun", definition: "כתיבה, או כתב יד", example: "I can't read your writing.", exampleHe: "אני לא מצליח לקרוא את כתב היד שלך.", translation: "כתיבה, כתב יד" },
    { word: "training", partOfSpeech: "noun", definition: "אימון, או הכשרה", example: "We have soccer training on Monday.", exampleHe: "יש לנו אימון כדורגל ביום שני.", translation: "אימון, הכשרה" },
    { word: "cooking", partOfSpeech: "noun", definition: "בישול", example: "My dad does all the cooking at home.", exampleHe: "אבא שלי עושה את כל הבישול בבית.", translation: "בישול" },
    { word: "camping", partOfSpeech: "noun", definition: "קמפינג, לינה באוהל בטבע", example: "We go camping near the lake every summer.", exampleHe: "אנחנו יוצאים לקמפינג ליד האגם כל קיץ.", translation: "קמפינג" },
    { word: "climbing", partOfSpeech: "noun", definition: "טיפוס (ספורט)", example: "We went climbing in the mountains.", exampleHe: "יצאנו לטפס בהרים.", translation: "טיפוס" },
    { word: "walking", partOfSpeech: "noun", definition: "הליכה", example: "Walking is good for your health.", exampleHe: "הליכה טובה לבריאות.", translation: "הליכה" },
    { word: "beginning", partOfSpeech: "noun", definition: "התחלה", example: "The beginning of the movie is boring.", exampleHe: "ההתחלה של הסרט משעממת.", translation: "התחלה" },
    { word: "ending", partOfSpeech: "noun", definition: "סוף של סיפור או סרט", example: "The book has a happy ending.", exampleHe: "לספר יש סוף טוב.", translation: "סוף, סיום" },
    { word: "meaning", partOfSpeech: "noun", definition: "משמעות, פירוש של מילה", example: "What is the meaning of this word?", exampleHe: "מה הפירוש של המילה הזאת?", translation: "משמעות, פירוש" },
    { word: "unit", partOfSpeech: "noun", definition: "יחידה, פרק בספר לימוד", example: "Open your books to Unit 3.", exampleHe: "פתחו את הספרים ביחידה 3.", translation: "יחידה" },
    { word: "rugby", partOfSpeech: "noun", definition: "רוגבי, משחק כדור עם כדור אליפטי", example: "They play rugby in the park on Sundays.", exampleHe: "הם משחקים רוגבי בפארק בימי ראשון.", translation: "רוגבי" },

    // ── Nature ──
    { word: "seed", partOfSpeech: "noun", definition: "זרע שממנו צומח צמח", example: "Put the seeds in the ground and give them water.", exampleHe: "שימי את הזרעים באדמה והשקי אותם.", translation: "זרע" },
    { word: "root", partOfSpeech: "noun", definition: "שורש של צמח או עץ", example: "The roots of the tree are very long.", exampleHe: "השורשים של העץ ארוכים מאוד.", translation: "שורש" },
    { word: "shell", partOfSpeech: "noun", definition: "צדף, או קליפה קשה", example: "We found pretty shells on the beach.", exampleHe: "מצאנו צדפים יפים בחוף.", translation: "צדף, קליפה" },
    { word: "rock", partOfSpeech: "noun", definition: "סלע, אבן גדולה", example: "The kids sat on a big rock.", exampleHe: "הילדים ישבו על סלע גדול.", translation: "סלע" },
    { word: "oak", partOfSpeech: "noun", definition: "עץ אלון", example: "There is an old oak in the middle of the park.", exampleHe: "יש עץ אלון ישן באמצע הפארק.", translation: "אלון" },
    { word: "bug", partOfSpeech: "noun", definition: "חרק קטן, או תקלה במחשב", example: "There is a bug on your arm!", exampleHe: "יש חרק על היד שלך!", translation: "חרק, באג" },

    // ── Home and everyday things ──
    { word: "tap", partOfSpeech: "noun", definition: "ברז", example: "Turn off the tap when you wash your hands.", exampleHe: "סגרי את הברז כשאת שוטפת ידיים.", translation: "ברז" },
    { word: "stair", partOfSpeech: "noun", definition: "מדרגה (בדרך כלל ברבים: stairs)", example: "Go up the stairs to the second floor.", exampleHe: "עלה במדרגות לקומה השנייה.", translation: "מדרגה" },
    { word: "screw", partOfSpeech: "noun", definition: "בורג", example: "This chair needs a new screw.", exampleHe: "הכיסא הזה צריך בורג חדש.", translation: "בורג" },
    { word: "pile", partOfSpeech: "noun", definition: "ערימה", example: "There is a pile of clothes on my bed.", exampleHe: "יש ערימת בגדים על המיטה שלי.", translation: "ערימה" },
    { word: "earring", partOfSpeech: "noun", definition: "עגיל", example: "I lost one of my earrings.", exampleHe: "איבדתי את אחד העגילים שלי.", translation: "עגיל" },
    { word: "pill", partOfSpeech: "noun", definition: "כדור, גלולה של תרופה", example: "Take one pill after breakfast.", exampleHe: "קח כדור אחד אחרי ארוחת הבוקר.", translation: "כדור, גלולה" },
    { word: "web", partOfSpeech: "noun", definition: "רשת האינטרנט, או קורי עכביש", example: "I found the answer on the web.", exampleHe: "מצאתי את התשובה באינטרנט.", translation: "רשת, אינטרנט" },

    // ── Actions ──
    { word: "swallow", partOfSpeech: "verb", definition: "לבלוע", example: "It hurts when I swallow.", exampleHe: "כואב לי כשאני בולע.", translation: "לבלוע" },
    { word: "sweat", partOfSpeech: "verb", definition: "להזיע", example: "I sweat a lot when I run.", exampleHe: "אני מזיע הרבה כשאני רץ.", translation: "להזיע" },
    { word: "spill", partOfSpeech: "verb", definition: "לשפוך בלי כוונה", example: "Be careful! Don't spill your milk.", exampleHe: "היזהר! אל תשפוך את החלב.", translation: "לשפוך" },
    { word: "splash", partOfSpeech: "verb", definition: "להתיז מים", example: "The kids splash water in the pool.", exampleHe: "הילדים מתיזים מים בבריכה.", translation: "להתיז" },
    { word: "wander", partOfSpeech: "verb", definition: "לשוטט, ללכת בלי מטרה", example: "We wandered around the old city all day.", exampleHe: "שוטטנו בעיר העתיקה כל היום.", translation: "לשוטט" },
    { word: "land", partOfSpeech: "verb", definition: "לנחות", example: "The plane will land at six o'clock.", exampleHe: "המטוס ינחת בשש.", translation: "לנחות" },
    { word: "pollute", partOfSpeech: "verb", definition: "לזהם", example: "Cars pollute the air in the city.", exampleHe: "מכוניות מזהמות את האוויר בעיר.", translation: "לזהם" },
    { word: "harm", partOfSpeech: "verb", definition: "לפגוע, להזיק", example: "Too much sun can harm your eyes.", exampleHe: "יותר מדי שמש יכולה להזיק לעיניים.", translation: "להזיק, לפגוע" },
    { word: "rush", partOfSpeech: "noun", definition: "חיפזון, מהירות כי אין זמן", example: "Sorry, I can't talk. I'm in a rush.", exampleHe: "סליחה, אני לא יכול לדבר. אני ממהר.", translation: "חיפזון, לחץ" },
    { word: "terrify", partOfSpeech: "verb", definition: "להפחיד מאוד", example: "Big dogs terrify my little brother.", exampleHe: "כלבים גדולים מפחידים מאוד את אחי הקטן.", translation: "להבהיל, להפחיד מאוד" },

    // ── Describing words ──
    { word: "confused", partOfSpeech: "adjective", definition: "מבולבל, לא מבין", example: "I was confused by the question.", exampleHe: "השאלה בלבלה אותי.", translation: "מבולבל" },
    { word: "pleased", partOfSpeech: "adjective", definition: "מרוצה, שמח", example: "The teacher was pleased with our work.", exampleHe: "המורה הייתה מרוצה מהעבודה שלנו.", translation: "מרוצה" },
    { word: "married", partOfSpeech: "adjective", definition: "נשוי", example: "My aunt is married to a doctor.", exampleHe: "הדודה שלי נשואה לרופא.", translation: "נשוי" },
    { word: "retired", partOfSpeech: "adjective", definition: "בפנסיה, שכבר לא עובד", example: "My grandpa is retired, so he has lots of free time.", exampleHe: "סבא שלי בפנסיה, אז יש לו הרבה זמן פנוי.", translation: "פנסיונר, בגמלאות" },
    { word: "dressed", partOfSpeech: "adjective", definition: "לבוש", example: "Get dressed. We are leaving in five minutes!", exampleHe: "התלבשי. אנחנו יוצאים בעוד חמש דקות!", translation: "לבוש" },
    { word: "latest", partOfSpeech: "adjective", definition: "האחרון, החדש ביותר", example: "Have you heard their latest song?", exampleHe: "שמעת את השיר החדש ביותר שלהם?", translation: "האחרון, העדכני" },
    { word: "likely", partOfSpeech: "adjective", definition: "סביר, כנראה יקרה", example: "It is likely to rain tomorrow.", exampleHe: "סביר שירד גשם מחר.", translation: "סביר" },
    { word: "kindly", partOfSpeech: "adverb", definition: "בטוב לב, בנחמדות", example: "A woman kindly showed us the way.", exampleHe: "אישה הראתה לנו בטוב לב את הדרך.", translation: "בטוב לב" },
    { word: "junior", partOfSpeech: "adjective", definition: "של הצעירים, בדרגה נמוכה יותר", example: "My brother plays in the junior team.", exampleHe: "אחי משחק בקבוצת הנוער.", translation: "צעיר, זוטר" },
    { word: "senior", partOfSpeech: "adjective", definition: "בכיר בתפקיד, או קשור לאנשים מבוגרים", example: "She is a senior doctor at the hospital.", exampleHe: "היא רופאה בכירה בבית החולים.", translation: "בכיר, ותיק" },
    { word: "remote", partOfSpeech: "adjective", definition: "רחוק ומבודד", example: "They live in a remote village in the mountains.", exampleHe: "הם גרים בכפר נידח בהרים.", translation: "מרוחק, נידח" },
    { word: "human", partOfSpeech: "adjective", definition: "אנושי, של בני אדם", example: "The human body needs water.", exampleHe: "גוף האדם צריך מים.", translation: "אנושי, של בני אדם" },
    { word: "soft", partOfSpeech: "adjective", definition: "רך, נעים למגע", example: "This blanket is so soft.", exampleHe: "השמיכה הזאת כל כך רכה.", translation: "רך" },
    { word: "surprising", partOfSpeech: "adjective", definition: "מפתיע", example: "The end of the story was surprising.", exampleHe: "הסוף של הסיפור היה מפתיע.", translation: "מפתיע" },
  ],
};
