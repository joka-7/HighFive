// Round 29 of additional Reading and Listening content — B2, batch 7 (26 + 30).
//
// Completes the B2 pools. Same shape as
// the B1 rounds. Themes: history, people and ideas. `node scripts/check-curated.mjs B2`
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

export const MORE_READINGS29 = {
  B2: [
    R(
      "The Clock Maker (השען)",
      "In a small shop, an old man repairs watches that other people have thrown away. He says that every watch has a character, and that he can tell its age by the sound of its tick. Customers often bring him a broken watch that belonged to a parent, not to tell the time, but to hear it tick again.",
      "בחנות קטנה איש זקן מתקן שעונים שאחרים זרקו. הוא אומר שלכל שעון יש אופי, ושהוא יכול לדעת את גילו לפי צליל הטיק שלו. לקוחות מביאים לו לעיתים קרובות שעון שבור שהיה שייך להורה, לא כדי לדעת מה השעה אלא כדי לשמוע אותו מתקתק שוב.",
      [["tick", "noun", "הצליל של שעון", "I heard the tick of the clock.", "תקתוק"], ["character", "noun", "האישיות של דבר או אדם", "The house has character.", "אופי"]],
      [["What does the old man repair?", "מה האיש הזקן מתקן?", ["Watches", "Shoes", "Cars", "Radios"], ["שעונים", "נעליים", "מכוניות", "רדיו"], "כתוב 'repairs watches'."], ["Why do customers come?", "למה לקוחות באים?", ["To hear the watch tick again", "To buy", "To sell", "To learn"], ["לשמוע את השעון מתקתק שוב", "לקנות", "למכור", "ללמוד"], "כתוב 'to hear it tick again'."]],
    ),
    R(
      "The Great Migration (הנדידה הגדולה)",
      "Every year, millions of animals cross the plains in search of fresh grass and water. They walk for hundreds of kilometers, crossing rivers full of danger. Many do not survive, but the herd continues, driven by instinct. Watching the migration, visitors say that they feel the power of nature that is older than any human history.",
      "בכל שנה מיליוני בעלי חיים חוצים את המישורים בחיפוש אחר עשב טרי ומים. הם הולכים מאות קילומטרים וחוצים נהרות מלאי סכנה. רבים אינם שורדים, אבל העדר ממשיך, מונע על ידי אינסטינקט. בצפייה בנדידה מבקרים אומרים שהם מרגישים את כוחו של הטבע, עתיק מכל היסטוריה אנושית.",
      [["herd", "noun", "קבוצה של בעלי חיים", "A herd of cows crossed the road.", "עדר"], ["instinct", "noun", "התנהגות טבעית בלי למידה", "Birds fly by instinct.", "אינסטינקט"]],
      [["What do the animals look for?", "מה בעלי החיים מחפשים?", ["Grass and water", "Gold", "Shelter", "Friends"], ["עשב ומים", "זהב", "מחסה", "חברים"], "כתוב 'fresh grass and water'."], ["What drives the herd?", "מה מניע את העדר?", ["Instinct", "Money", "Fear of people", "A leader only"], ["אינסטינקט", "כסף", "פחד מאנשים", "מנהיג בלבד"], "כתוב 'driven by instinct'."]],
    ),
    R(
      "A Lesson in Kindness (שיעור בחסד)",
      "A bus driver noticed that an elderly passenger was counting coins and could not pay the full price. Quietly, he paid the rest from his own pocket and said nothing. Another passenger saw it and posted a short note online. Within days, thousands of strangers had sent messages saying that it reminded them of the good in people.",
      "נהג אוטובוס שם לב שנוסע קשיש סופר מטבעות ולא יכול לשלם את המחיר המלא. בשקט הוא שילם את השאר מכיסו ולא אמר דבר. נוסע אחר ראה זאת ופרסם הודעה קצרה ברשת. תוך ימים אלפי זרים שלחו הודעות שאמרו שזה הזכיר להם את הטוב באנשים.",
      [["elderly", "adjective", "זקן", "An elderly man sat down.", "קשיש"], ["passenger", "noun", "מי שנוסע בתחבורה", "The passenger paid.", "נוסע"]],
      [["What did the driver do?", "מה הנהג עשה?", ["Paid the rest quietly", "Shouted", "Stopped the bus", "Called the police"], ["שילם את השאר בשקט", "צעק", "עצר את האוטובוס", "התקשר למשטרה"], "כתוב 'paid the rest from his own pocket'."], ["What happened online?", "מה קרה ברשת?", ["Strangers sent messages", "Nothing", "He lost his job", "The bus stopped"], ["זרים שלחו הודעות", "כלום", "הוא פוטר", "האוטובוס נעצר"], "כתוב 'thousands of strangers'."]],
    ),
    R(
      "How Cities Keep Cool (איך ערים נשארות קרירות)",
      "Cities are often several degrees hotter than the countryside because concrete and glass absorb heat. Planners have begun to paint roofs white, plant trees along streets and build small parks between buildings. These simple changes can lower the temperature noticeably and reduce the need for electricity to run air conditioners.",
      "ערים חמות לעיתים קרובות בכמה מעלות מהכפר כי בטון וזכוכית סופגים חום. מתכננים התחילו לצבוע גגות בלבן, לשתול עצים לאורך רחובות ולבנות פארקים קטנים בין בניינים. השינויים הפשוטים האלה יכולים להוריד את הטמפרטורה באופן ניכר ולהפחית את הצורך בחשמל להפעלת מזגנים.",
      [["absorb", "verb", "לספוג", "The sponge absorbs water.", "לספוג"], ["planner", "noun", "מי שמתכנן ערים או פרויקטים", "The planner drew a map.", "מתכנן"]],
      [["Why are cities hotter?", "למה ערים חמות יותר?", ["Concrete and glass absorb heat", "More people", "Less rain", "More wind"], ["בטון וזכוכית סופגים חום", "יותר אנשים", "פחות גשם", "יותר רוח"], "כתוב 'concrete and glass absorb heat'."], ["What do planners paint white?", "מה מתכננים צובעים בלבן?", ["Roofs", "Walls", "Roads", "Cars"], ["גגות", "קירות", "כבישים", "מכוניות"], "כתוב 'paint roofs white'."]],
    ),
    R(
      "The Story of Salt (סיפורו של המלח)",
      "Today, salt is cheap and found in every kitchen, but in ancient times it was so valuable that, according to a popular story, soldiers were paid with it. Roads were built to carry it, and wars were fought to control its sources. People needed salt to preserve food through the winter, long before refrigerators existed.",
      "היום מלח זול ונמצא בכל מטבח, אבל בימי קדם הוא היה כל כך יקר שלפי סיפור נפוץ חיילים קיבלו אותו כשכר. דרכים נבנו כדי להעביר אותו, ומלחמות נערכו כדי לשלוט במקורותיו. אנשים הזדקקו למלח כדי לשמר אוכל לאורך החורף, הרבה לפני שהיו מקררים.",
      [["preserve", "verb", "לשמור שלא יתקלקל", "Salt preserves fish.", "לשמר"], ["source", "noun", "המקום שממנו משהו מגיע", "A river has a source.", "מקור"]],
      [["How were soldiers paid?", "איך חיילים קיבלו שכר?", ["With salt", "With gold", "With bread", "With land"], ["במלח", "בזהב", "בלחם", "באדמה"], "כתוב 'paid with it'."], ["What was salt used for?", "למה שימש מלח?", ["Preserving food", "Building", "Writing", "Painting"], ["שימור אוכל", "בנייה", "כתיבה", "צביעה"], "כתוב 'preserve food'."]],
    ),
    R(
      "Why We Put Things Off (למה אנחנו דוחים לאחר כך)",
      "Everyone has felt the urge to procrastinate, leaving an important task until the last moment. Psychologists explain that we do not avoid work because we are lazy, but because we want to avoid unpleasant feelings, such as fear of failure. Breaking a big task into very small steps makes it feel less frightening and helps us begin.",
      "כולם הרגישו פעם דחף לדחות דברים ולהשאיר משימה חשובה לרגע האחרון. פסיכולוגים מסבירים שאנחנו לא נמנעים מעבודה כי אנחנו עצלנים אלא כי אנחנו רוצים להימנע מרגשות לא נעימים, כמו פחד מכישלון. פירוק משימה גדולה לצעדים קטנים מאוד גורם לה להיראות פחות מפחידה ועוזר לנו להתחיל.",
      [["procrastinate", "verb", "לדחות משימה", "Do not procrastinate.", "לדחות"], ["task", "noun", "עבודה שיש לעשות", "The task is difficult.", "משימה"]],
      [["Why do we avoid work?", "למה אנחנו נמנעים מעבודה?", ["To avoid unpleasant feelings", "Because of laziness", "Because of noise", "Because of money"], ["כדי להימנע מרגשות לא נעימים", "מעצלות", "בגלל רעש", "בגלל כסף"], "כתוב 'avoid unpleasant feelings'."], ["What helps us begin?", "מה עוזר לנו להתחיל?", ["Small steps", "Coffee", "Sleep", "A deadline"], ["צעדים קטנים", "קפה", "שינה", "מועד אחרון"], "כתוב 'very small steps'."]],
    ),
    R(
      "The Old Man and the Garden (הזקן והגינה)",
      "After his wife died, Mr. Shapira stopped leaving the house. A neighbor's child, who had lost a ball in his garden, knocked on the door. The boy asked if he could help grow tomatoes. Slowly, a friendship began. Today, the garden is full of children, and Mr. Shapira says that he has never had so many visitors.",
      "אחרי שאשתו מתה מר שפירא הפסיק לצאת מהבית. ילד של שכן, שאיבד כדור בגינה שלו, דפק בדלת. הילד שאל אם הוא יכול לעזור לגדל עגבניות. לאט לאט התחילה חברות. היום הגינה מלאה בילדים, ומר שפירא אומר שמעולם לא היו לו כל כך הרבה מבקרים.",
      [["lose", "verb", "לא למצוא משהו", "I lost my keys.", "לאבד"], ["friendship", "noun", "יחסים בין חברים", "Their friendship is strong.", "חברות"]],
      [["Why did the boy knock?", "למה הילד דפק?", ["He lost a ball", "He was hungry", "He was lost", "He was cold"], ["איבד כדור", "היה רעב", "הלך לאיבוד", "היה קר"], "כתוב 'lost a ball in his garden'."], ["What is the garden full of now?", "במה הגינה מלאה עכשיו?", ["Children", "Weeds", "Animals", "Water"], ["ילדים", "עשבים", "בעלי חיים", "מים"], "כתוב 'full of children'."]],
    ),
    R(
      "Early Computers (המחשבים הראשונים)",
      "The first computers were so big that they filled entire rooms, and they were slower than a modern calculator. Operators fed them cards with holes, and a long calculation could take hours. Few people imagined that, within a lifetime, each of us would carry a far more powerful machine in a pocket.",
      "המחשבים הראשונים היו כל כך גדולים שמילאו חדרים שלמים, והם היו איטיים יותר ממחשבון מודרני. מפעילים הזינו להם כרטיסים עם חורים, וחישוב ארוך יכול היה לקחת שעות. מעטים דמיינו שבמהלך חיי אדם אחד כל אחד מאיתנו יישא מכונה חזקה הרבה יותר בכיס.",
      [["calculation", "noun", "פעולה חשבונית", "The calculation was easy.", "חישוב"], ["operator", "noun", "מי שמפעיל מכונה", "The operator pressed a button.", "מפעיל"]],
      [["How big were the first computers?", "כמה גדולים היו המחשבים הראשונים?", ["They filled rooms", "Pocket-sized", "Desk-sized", "Tiny"], ["מילאו חדרים", "בגודל כיס", "בגודל שולחן", "זעירים"], "כתוב 'filled entire rooms'."], ["What do we carry now?", "מה אנחנו נושאים עכשיו?", ["A powerful machine in a pocket", "A big box", "A card", "A radio"], ["מכונה חזקה בכיס", "קופסה גדולה", "כרטיס", "רדיו"], "כתוב 'in a pocket'."]],
    ),
    R(
      "The Gift of Reading Aloud (המתנה של קריאה בקול)",
      "Reading aloud to children is one of the best things a parent can do. Even babies who cannot understand the words benefit from the rhythm and warmth of a voice. Children who are read to regularly learn new words faster and love books more. Fifteen minutes before bed is enough.",
      "קריאה בקול לילדים היא אחד הדברים הטובים ביותר שהורה יכול לעשות. אפילו תינוקות שלא מבינים את המילים נהנים מהקצב והחום של קול. ילדים שקוראים להם באופן קבוע לומדים מילים חדשות מהר יותר ואוהבים ספרים יותר. חמש עשרה דקות לפני השינה מספיקות.",
      [["aloud", "adverb", "כך שאחרים יכולים לשמוע", "Read it aloud.", "בקול"], ["benefit", "verb", "להרוויח מדבר", "Children benefit from sleep.", "ליהנות"]],
      [["Who benefits from reading aloud?", "מי נהנה מקריאה בקול?", ["Even babies", "Only adults", "Only teachers", "Only readers"], ["אפילו תינוקות", "מבוגרים בלבד", "מורים בלבד", "קוראים בלבד"], "כתוב 'even babies'."], ["How long is enough?", "כמה זמן מספיק?", ["Fifteen minutes", "Five hours", "A day", "One minute"], ["חמש עשרה דקות", "חמש שעות", "יום", "דקה"], "כתוב 'fifteen minutes'."]],
    ),
    R(
      "The Tailor's Daughter (בתו של החייט)",
      "Her father was a tailor, and she grew up among rolls of cloth and the sound of a sewing machine. She promised herself that she would never work with needles. Yet years later, she opened her own fashion studio. She says that the best thing she learned from him was to measure twice and cut once.",
      "אביה היה חייט, והיא גדלה בין גלילי בד וקול מכונת תפירה. היא הבטיחה לעצמה שלעולם לא תעבוד עם מחטים. ובכל זאת שנים אחר כך פתחה סטודיו אופנה משלה. היא אומרת שהדבר הטוב ביותר שלמדה ממנו היה למדוד פעמיים ולחתוך פעם אחת.",
      [["tailor", "noun", "מי שתופר בגדים", "The tailor made a suit.", "חייט"], ["needle", "noun", "כלי דק לתפירה", "She used a needle.", "מחט"]],
      [["What was her father?", "מה היה אביה?", ["A tailor", "A doctor", "A teacher", "A farmer"], ["חייט", "רופא", "מורה", "חקלאי"], "כתוב 'her father was a tailor'."], ["What did she learn from him?", "מה היא למדה ממנו?", ["Measure twice, cut once", "Sew fast", "Sell more", "Be quiet"], ["למדוד פעמיים לחתוך פעם", "לתפור מהר", "למכור יותר", "לשתוק"], "כתוב 'measure twice and cut once'."]],
    ),
    R(
      "A Train Journey Across Mountains (מסע ברכבת דרך ההרים)",
      "The old railway climbs slowly between snowy peaks, through tunnels and over high bridges. Passengers press their faces to the windows and fall silent. The journey takes much longer than a flight, but travelers say that this is exactly the point: the view is the destination, and the hours pass like minutes.",
      "הרכבת הישנה מטפסת לאט בין פסגות מושלגות, דרך מנהרות ומעל גשרים גבוהים. נוסעים מצמידים את פניהם לחלונות ושותקים. המסע לוקח הרבה יותר מטיסה, אבל נוסעים אומרים שזו בדיוק הנקודה: הנוף הוא היעד, והשעות עוברות כמו דקות.",
      [["peak", "noun", "ראש הר", "The peak was covered in snow.", "פסגה"], ["tunnel", "noun", "מעבר מתחת לאדמה", "The train entered a tunnel.", "מנהרה"]],
      [["How do passengers react?", "איך הנוסעים מגיבים?", ["They fall silent", "They sleep", "They complain", "They sing"], ["שותקים", "ישנים", "מתלוננים", "שרים"], "כתוב 'fall silent'."], ["According to travelers, what is the destination?", "מהו היעד לדברי הנוסעים?", ["The view", "The city", "The hotel", "The food"], ["הנוף", "העיר", "המלון", "האוכל"], "כתוב 'the view is the destination'."]],
    ),
    R(
      "The Honest Cashier (הקופאית הישרה)",
      "A cashier noticed that a customer had accidentally left a wallet on the counter. Inside were a large amount of money and a card with an address. Instead of keeping it, she closed her register early and walked to the address. The owner, an elderly man, cried with relief and offered her a reward, which she refused.",
      "קופאית שמה לב שלקוח השאיר בטעות ארנק על הדלפק. בתוכו היו סכום כסף גדול וכרטיס עם כתובת. במקום לשמור אותו היא סגרה את הקופה מוקדם והלכה לכתובת. הבעלים, איש קשיש, בכה מהקלה והציע לה פרס, שהיא סירבה לקבל.",
      [["wallet", "noun", "נרתיק קטן לכסף ולכרטיסים", "My wallet is in my bag.", "ארנק"], ["reward", "noun", "פרס על מעשה טוב", "He offered a reward.", "פרס"]],
      [["What did she find?", "מה היא מצאה?", ["A wallet", "A phone", "A key", "A bag"], ["ארנק", "טלפון", "מפתח", "תיק"], "כתוב 'left a wallet'."], ["What did she do with the reward?", "מה היא עשתה עם הפרס?", ["Refused it", "Took it", "Shared it", "Lost it"], ["סירבה", "לקחה", "חלקה", "איבדה"], "כתוב 'which she refused'."]],
    ),
    R(
      "The Science of Laughter (המדע של צחוק)",
      "Laughter is not only a reaction to jokes. Scientists found that we laugh most often in ordinary conversation, as a sign that we are friendly and relaxed. It is also contagious: we laugh when others laugh, even without hearing a joke. Perhaps this is why laughter has been called the shortest distance between two people.",
      "צחוק אינו רק תגובה לבדיחות. מדענים מצאו שאנחנו צוחקים הכי הרבה בשיחה רגילה, כסימן שאנחנו ידידותיים ורגועים. הוא גם מדבק: אנחנו צוחקים כשאחרים צוחקים, גם בלי לשמוע בדיחה. אולי לכן צחוק נקרא המרחק הקצר ביותר בין שני אנשים.",
      [["contagious", "adjective", "עובר מאדם לאדם", "A smile is contagious.", "מדבק"], ["reaction", "noun", "מה שעושים בתגובה", "His reaction was surprise.", "תגובה"]],
      [["When do we laugh most often?", "מתי אנחנו צוחקים הכי הרבה?", ["In ordinary conversation", "At jokes", "Alone", "At night"], ["בשיחה רגילה", "בבדיחות", "לבד", "בלילה"], "כתוב 'ordinary conversation'."], ["Why is laughter contagious?", "למה צחוק מדבק?", ["We laugh when others laugh", "It is loud", "It is funny", "It is rare"], ["צוחקים כשאחרים צוחקים", "הוא חזק", "הוא מצחיק", "הוא נדיר"], "כתוב 'we laugh when others laugh'."]],
    ),
    R(
      "The Boy Who Fixed Radios (הילד שתיקן מכשירי רדיו)",
      "In a poor neighborhood, a twelve-year-old boy learned to repair old radios from a book he found in a trash bin. Soon, neighbors brought him broken sets, and he fixed them for a few coins. With the money he saved, he bought tools, and later he paid for his own technical studies.",
      "בשכונה ענייה ילד בן שתים עשרה למד לתקן מכשירי רדיו ישנים מספר שמצא בפח אשפה. עד מהרה שכנים הביאו לו מכשירים שבורים, והוא תיקן אותם תמורת כמה מטבעות. בכסף שחסך קנה כלים, ומאוחר יותר שילם על לימודיו הטכניים.",
      [["repair", "verb", "לתקן", "He repaired the radio.", "לתקן"], ["tool", "noun", "כלי לעבודה", "He bought a tool.", "כלי"]],
      [["Where did he find the book?", "איפה הוא מצא את הספר?", ["In a trash bin", "In a library", "In a shop", "At school"], ["בפח אשפה", "בספרייה", "בחנות", "בבית ספר"], "כתוב 'in a trash bin'."], ["What did he pay for later?", "על מה שילם מאוחר יותר?", ["His technical studies", "A house", "A car", "A trip"], ["לימודיו הטכניים", "בית", "מכונית", "טיול"], "כתוב 'his own technical studies'."]],
    ),
    R(
      "The Secret Life of Trees (החיים הסודיים של עצים)",
      "Under the forest floor, trees are connected by a network of fine fungus threads. Through this network, they send each other food and warnings about insects. Old trees even help the young ones that grow in their shadow. Some scientists say that a forest behaves less like a crowd and more like a family.",
      "מתחת לקרקע היער עצים מחוברים ברשת של חוטי פטרייה דקים. דרך הרשת הזאת הם שולחים זה לזה מזון והתראות על חרקים. עצים זקנים אפילו עוזרים לצעירים שגדלים בצילם. יש מדענים שאומרים שיער מתנהג פחות כמו המון ויותר כמו משפחה.",
      [["network", "noun", "מערכת של חיבורים", "A network of roads.", "רשת"], ["shadow", "noun", "אזור שבו אין אור", "The tree casts a long shadow.", "צל"]],
      [["What connects trees?", "מה מחבר עצים?", ["A network of fungus threads", "Roots only", "Wind", "Birds"], ["רשת חוטי פטרייה", "שורשים בלבד", "רוח", "ציפורים"], "כתוב 'network of fine fungus threads'."], ["How does a forest behave?", "איך יער מתנהג?", ["Like a family", "Like a crowd", "Like a machine", "Like a city"], ["כמו משפחה", "כמו המון", "כמו מכונה", "כמו עיר"], "כתוב 'like a family'."]],
    ),
    R(
      "A Mother's Language (שפת האם)",
      "When a family moves to a new country, children quickly learn the new language, while parents often struggle. Soon, the children begin to translate for their parents at the doctor and the bank. They carry a heavy responsibility at a young age. Yet many say that this experience taught them to listen carefully and understand people.",
      "כשמשפחה עוברת למדינה חדשה ילדים לומדים מהר את השפה החדשה, בעוד ההורים מתקשים לעיתים קרובות. עד מהרה הילדים מתחילים לתרגם להוריהם אצל הרופא ובבנק. הם נושאים אחריות כבדה בגיל צעיר. ובכל זאת רבים אומרים שהחוויה הזאת לימדה אותם להקשיב היטב ולהבין אנשים.",
      [["struggle", "verb", "להתאמץ מאוד כי משהו קשה", "He struggled to speak.", "להתקשות"], ["responsibility", "noun", "חובה לטפל בדבר", "She has a big responsibility.", "אחריות"]],
      [["Who learns faster?", "מי לומד מהר יותר?", ["The children", "The parents", "The doctors", "The teachers"], ["הילדים", "ההורים", "הרופאים", "המורים"], "כתוב 'children quickly learn'."], ["What did the experience teach them?", "מה החוויה לימדה אותם?", ["To listen carefully", "To read", "To save money", "To cook"], ["להקשיב היטב", "לקרוא", "לחסוך כסף", "לבשל"], "כתוב 'listen carefully and understand'."]],
    ),
    R(
      "The Kindness Experiment (ניסוי החסד)",
      "A group of students wanted to find out whether small acts of kindness spread. For one week, each of them did one nice thing for a stranger and asked that person to do the same. By the end of the month, they had counted hundreds of acts that grew from those first few. The experiment, they concluded, proved that kindness is contagious.",
      "קבוצת תלמידים רצתה לגלות אם מעשי חסד קטנים מתפשטים. במשך שבוע כל אחד מהם עשה דבר נחמד אחד לזר וביקש ממנו לעשות את אותו הדבר. עד סוף החודש הם ספרו מאות מעשים שצמחו מהמעטים הראשונים. הניסוי, הם הסיקו, הוכיח שחסד מדבק.",
      [["stranger", "noun", "אדם שלא מכירים", "A stranger helped me.", "זר"], ["conclude", "verb", "להגיע למסקנה", "We concluded it was true.", "להסיק"]],
      [["What did students do?", "מה התלמידים עשו?", ["One nice thing for a stranger", "A test", "A song", "A party"], ["דבר נחמד אחד לזר", "מבחן", "שיר", "מסיבה"], "כתוב 'one nice thing for a stranger'."], ["What did they conclude?", "מה הם הסיקו?", ["Kindness is contagious", "Kindness is rare", "It is hard", "It is useless"], ["חסד מדבק", "חסד נדיר", "זה קשה", "זה חסר תועלת"], "כתוב 'kindness is contagious'."]],
    ),
    R(
      "Winter in the Mountains (חורף בהרים)",
      "When the snow arrives, the mountain village changes completely. Roads close, and people stay near the fire, telling stories and repairing tools. Children make slides from old boards. Though life is hard, the villagers say that winter brings them together, and that the first warm day of spring feels like a national holiday.",
      "כשהשלג מגיע הכפר ההררי משתנה לחלוטין. כבישים נסגרים, ואנשים נשארים ליד האש, מספרים סיפורים ומתקנים כלים. ילדים עושים מגלשות מלוחות ישנים. אף על פי שהחיים קשים, תושבי הכפר אומרים שהחורף מקרב אותם, ושהיום החם הראשון של האביב מרגיש כמו חג לאומי.",
      [["slide", "noun", "משטח להחלקה", "Children played on a slide.", "מגלשה"], ["holiday", "noun", "יום חג", "Today is a holiday.", "חג"]],
      [["What closes in winter?", "מה נסגר בחורף?", ["Roads", "Schools", "Shops", "Farms"], ["כבישים", "בתי ספר", "חנויות", "חוות"], "כתוב 'roads close'."], ["What does winter do for villagers?", "מה החורף עושה לתושבים?", ["Brings them together", "Makes them leave", "Makes them rich", "Makes them angry"], ["מקרב אותם", "גורם להם לעזוב", "מעשיר אותם", "מכעיס אותם"], "כתוב 'brings them together'."]],
    ),
    R(
      "A Letter to the Future (מכתב לעתיד)",
      "Some schools ask students to write a letter to themselves, to be opened in ten years. The letters describe fears, hopes and plans. When the students read them as adults, many laugh at their worries, and some are moved by how much they have changed. The exercise teaches that today's problems often look smaller with time.",
      "חלק מבתי הספר מבקשים מתלמידים לכתוב מכתב לעצמם, שייפתח בעוד עשר שנים. המכתבים מתארים פחדים, תקוות ותוכניות. כשהתלמידים קוראים אותם כמבוגרים, רבים צוחקים מהדאגות שלהם, וחלקם מתרגשים מכמה שהשתנו. התרגיל מלמד שבעיות היום נראות לעיתים קרובות קטנות יותר עם הזמן.",
      [["worry", "noun", "מחשבה מטרידה על משהו רע שעלול לקרות", "Do not let worry stop you.", "דאגה"], ["exercise", "noun", "פעילות ללימוד", "This exercise is difficult.", "תרגיל"]],
      [["When will the letter be opened?", "מתי המכתב ייפתח?", ["In ten years", "Tomorrow", "In a week", "In a century"], ["בעוד עשר שנים", "מחר", "בעוד שבוע", "בעוד מאה שנה"], "כתוב 'in ten years'."], ["What does the exercise teach?", "מה התרגיל מלמד?", ["Problems look smaller with time", "To write fast", "To save letters", "To read"], ["בעיות נראות קטנות יותר עם הזמן", "לכתוב מהר", "לשמור מכתבים", "לקרוא"], "כתוב 'look smaller with time'."]],
    ),
    R(
      "The Kitchen Garden (גינת המטבח)",
      "Growing herbs on a windowsill is the easiest way to begin gardening. Basil, mint and parsley need only light and a little water. After a few weeks, you can add fresh leaves to any meal. Many people find that watching something grow, even a small plant, makes them calmer and more patient.",
      "גידול עשבי תיבול על אדן החלון הוא הדרך הקלה ביותר להתחיל בגינון. בזיליקום, נענע ופטרוזיליה צריכים רק אור וקצת מים. אחרי כמה שבועות אפשר להוסיף עלים טריים לכל ארוחה. אנשים רבים מגלים שצפייה במשהו שגדל, אפילו צמח קטן, הופכת אותם לרגועים וסבלניים יותר.",
      [["herb", "noun", "צמח קטן לתיבול", "Add fresh herbs.", "עשב תיבול"], ["windowsill", "noun", "מדף ליד חלון", "The plant is on the windowsill.", "אדן חלון"]],
      [["What do herbs need?", "מה עשבי תיבול צריכים?", ["Light and a little water", "A lot of water", "Darkness", "Cold"], ["אור וקצת מים", "הרבה מים", "חושך", "קור"], "כתוב 'only light and a little water'."], ["What does growing plants do for people?", "מה גידול צמחים עושה לאנשים?", ["Makes them calmer", "Makes them hungry", "Makes them rich", "Makes them tired"], ["מרגיע אותם", "מרעיב אותם", "מעשיר אותם", "מעייף אותם"], "כתוב 'calmer and more patient'."]],
    ),
    R(
      "The Day the Lights Went Out (היום שבו האורות כבו)",
      "When the power failed in the whole city, people poured into the streets. Strangers shared candles, and neighbors who had never spoken sat together on steps. Looking up, many saw the stars for the first time. When the lights returned, there was almost a sigh of disappointment, and the city seemed louder than before.",
      "כשהחשמל נפל בכל העיר אנשים נשפכו לרחובות. זרים חלקו נרות, ושכנים שמעולם לא דיברו ישבו יחד על מדרגות. כשהביטו למעלה רבים ראו את הכוכבים בפעם הראשונה. כשהאורות חזרו נשמעה כמעט אנחה של אכזבה, והעיר נראתה רועשת יותר מקודם.",
      [["candle", "noun", "נר", "She lit a candle.", "נר"], ["disappointment", "noun", "הרגשה של אכזבה", "He showed disappointment.", "אכזבה"]],
      [["What did strangers share?", "מה זרים חלקו?", ["Candles", "Food", "Cars", "Houses"], ["נרות", "אוכל", "מכוניות", "בתים"], "כתוב 'shared candles'."], ["What did many see for the first time?", "מה רבים ראו בפעם הראשונה?", ["The stars", "The moon", "A comet", "A rainbow"], ["הכוכבים", "הירח", "שביט", "קשת"], "כתוב 'saw the stars for the first time'."]],
    ),
    R(
      "A Mountain Climber's Lesson (הלקח של מטפס הרים)",
      "After reaching the summit, a famous climber said that the most important decision of his life was the one he had made near the top a year earlier: to turn back. The weather was worsening, and he was tired. Many of his friends who continued did not return. He says that reaching the top is optional, but coming home is mandatory.",
      "אחרי שהגיע לפסגה מטפס מפורסם אמר שההחלטה החשובה ביותר בחייו הייתה זו שקיבל ליד הפסגה שנה קודם לכן: לחזור. מזג האוויר הידרדר, והוא היה עייף. רבים מחבריו שהמשיכו לא חזרו. הוא אומר שהגעה לפסגה היא רשות, אבל החזרה הביתה היא חובה.",
      [["summit", "noun", "הנקודה הגבוהה ביותר", "They reached the summit.", "פסגה"], ["optional", "adjective", "לא חובה", "Dessert is optional.", "רשות"]],
      [["What was his key decision?", "מהי ההחלטה החשובה שלו?", ["To turn back", "To continue", "To sleep", "To call"], ["לחזור", "להמשיך", "לישון", "להתקשר"], "כתוב 'to turn back'."], ["What is mandatory?", "מה חובה?", ["Coming home", "Reaching the top", "Winning", "Climbing fast"], ["לחזור הביתה", "להגיע לפסגה", "לנצח", "לטפס מהר"], "כתוב 'coming home is mandatory'."]],
    ),
    R(
      "The Last Page (העמוד האחרון)",
      "Reading a good book to the end brings a mixed feeling: satisfaction that the story is complete, and sadness that it is over. Some readers delay the last chapters for days, so as not to say goodbye to the characters. Perhaps this is the greatest compliment that a writer can receive.",
      "קריאת ספר טוב עד הסוף מביאה הרגשה מעורבת: סיפוק שהסיפור שלם ועצב שהוא נגמר. כמה קוראים דוחים את הפרקים האחרונים במשך ימים, כדי לא להיפרד מהדמויות. אולי זו המחמאה הגדולה ביותר שסופר יכול לקבל.",
      [["satisfaction", "noun", "הרגשה טובה אחרי הצלחה", "She felt great satisfaction.", "סיפוק"], ["compliment", "noun", "דברים טובים שאומרים", "Thank you for the compliment.", "מחמאה"]],
      [["What mixed feeling do readers have?", "איזו הרגשה מעורבת יש לקוראים?", ["Satisfaction and sadness", "Anger and fear", "Boredom", "Joy only"], ["סיפוק ועצב", "כעס ופחד", "שעמום", "שמחה בלבד"], "כתוב 'satisfaction... and sadness'."], ["What do some readers delay?", "מה חלק מהקוראים דוחים?", ["The last chapters", "The first chapter", "Buying", "Sleeping"], ["את הפרקים האחרונים", "את הפרק הראשון", "קנייה", "שינה"], "כתוב 'delay the last chapters'."]],
    ),
    R(
      "Working Together (עבודה משותפת)",
      "In one experiment, a group of strangers was asked to build a tower out of spaghetti and marshmallows. Teams of adults often argued about plans, while kindergarten children simply tried again and again, and built higher towers. The lesson, researchers say, is that testing ideas quickly beats debating them for too long.",
      "בניסוי אחד קבוצת זרים התבקשה לבנות מגדל מספגטי ומרשמלו. צוותי מבוגרים התווכחו לעיתים קרובות על תוכניות, בעוד ילדי גן פשוט ניסו שוב ושוב ובנו מגדלים גבוהים יותר. הלקח, אומרים החוקרים, הוא שבדיקת רעיונות במהירות עדיפה על ויכוח ממושך מדי.",
      [["tower", "noun", "מבנה גבוה", "They built a tall tower.", "מגדל"], ["debate", "verb", "להתווכח על רעיון", "They debated the plan.", "להתווכח"]],
      [["Who built higher towers?", "מי בנה מגדלים גבוהים יותר?", ["Kindergarten children", "Adults", "Engineers", "Teachers"], ["ילדי גן", "מבוגרים", "מהנדסים", "מורים"], "כתוב 'kindergarten children... higher towers'."], ["What is the lesson?", "מהו הלקח?", ["Test ideas quickly", "Plan for long", "Work alone", "Avoid risk"], ["לבדוק רעיונות מהר", "לתכנן הרבה", "לעבוד לבד", "להימנע מסיכון"], "כתוב 'testing ideas quickly beats debating'."]],
    ),
    R(
      "The Gardener of the Square (הגנן של הכיכר)",
      "Every dawn, an old gardener waters the flowers in the main square before the city wakes. Few people know his name, but everybody knows his work. When he fell ill last spring, the flowers began to dry, and neighbors quietly took over, one by one, until he returned.",
      "בכל יום עם עלות השחר גנן זקן משקה את הפרחים בכיכר הראשית לפני שהעיר מתעוררת. מעטים יודעים את שמו, אבל כולם מכירים את עבודתו. כשחלה באביב האחרון הפרחים התחילו להתייבש, ושכנים לקחו על עצמם בשקט את העבודה, אחד אחד, עד שחזר.",
      [["dawn", "noun", "תחילת הבוקר", "We woke at dawn.", "עלות השחר"], ["neighbor", "noun", "מי שגר קרוב", "My neighbor is kind.", "שכן"]],
      [["What does the gardener water?", "מה הגנן משקה?", ["The flowers", "The trees", "The grass", "The road"], ["הפרחים", "העצים", "הדשא", "הכביש"], "כתוב 'waters the flowers'."], ["What did neighbors do when he was ill?", "מה השכנים עשו כשחלה?", ["Took over", "Ignored it", "Cut the flowers", "Left"], ["לקחו על עצמם את העבודה", "התעלמו", "קטפו פרחים", "עזבו"], "כתוב 'quietly took over'."]],
    ),
    R(
      "A Teacher's Letter (מכתבה של מורה)",
      "On the last day of school, a teacher wrote a short letter to each student and put it in their bag. She listed one thing that she admired about them. Years later, many former students said that they still keep the letter, and that it helped them on days when they doubted themselves.",
      "ביום האחרון של הלימודים מורה כתבה מכתב קצר לכל תלמיד והניחה אותו בתיק שלו. היא רשמה דבר אחד שהעריצה בו. שנים אחר כך תלמידים לשעבר רבים אמרו שהם עדיין שומרים את המכתב, ושהוא עזר להם בימים שבהם פקפקו בעצמם.",
      [["admire", "verb", "להעריך מאוד", "I admire her courage.", "להעריץ"], ["doubt", "verb", "לא להיות בטוח", "She doubted herself.", "לפקפק"]],
      [["What did the teacher write?", "מה המורה כתבה?", ["A letter to each student", "A test", "A song", "A book"], ["מכתב לכל תלמיד", "מבחן", "שיר", "ספר"], "כתוב 'a short letter to each student'."], ["How did the letter help?", "איך המכתב עזר?", ["On days of self-doubt", "In exams", "In sport", "In cooking"], ["בימי ספק עצמי", "במבחנים", "בספורט", "בבישול"], "כתוב 'doubted themselves'."]],
    ),
  ],
};

export const MORE_LISTENINGS29 = {
  B2: [
    L(
      "Welcome to the final lecture in our series on world history. Today we ask a simple question: why do some cities survive for thousands of years while others disappear? The answer usually involves water, trade and strong walls. But above all, it involves people who decide, generation after generation, that the city is worth keeping.",
      "ברוכים הבאים להרצאה האחרונה בסדרה שלנו על ההיסטוריה העולמית. היום נשאל שאלה פשוטה: למה ערים מסוימות שורדות אלפי שנים ואחרות נעלמות? התשובה כוללת בדרך כלל מים, מסחר וחומות חזקות. אבל מעל הכול היא כוללת אנשים שמחליטים, דור אחרי דור, שהעיר שווה שימור.",
      [["What is the question?", "מהי השאלה?", ["Why some cities survive", "Why cities are big", "Why cities are old", "Why cities are loud"], ["למה ערים מסוימות שורדות", "למה ערים גדולות", "למה ערים עתיקות", "למה ערים רועשות"], "נאמר 'why do some cities survive'."], ["What matters most?", "מה הכי חשוב?", ["People who decide to keep it", "Walls", "Water", "Trade"], ["אנשים שמחליטים לשמר אותה", "חומות", "מים", "מסחר"], "נאמר 'above all... people'."]],
    ),
    L(
      "I was never good at school, and for years, I believed that I was not smart. Then, a teacher noticed that I could not read the board and sent me to get glasses. The next day, the world was sharp for the first time. My grades improved in a month, and I learned that sometimes the problem is not you, but your tools.",
      "אף פעם לא הייתי טוב בבית הספר, ובמשך שנים האמנתי שאני לא חכם. אז מורה שמה לב שאני לא יכול לקרוא את הלוח ושלחה אותי להשיג משקפיים. למחרת העולם היה חד בפעם הראשונה. הציונים שלי השתפרו תוך חודש, ולמדתי שלפעמים הבעיה היא לא אתה אלא הכלים שלך.",
      [["What could he not do?", "מה הוא לא יכול היה לעשות?", ["Read the board", "Write", "Hear", "Speak"], ["לקרוא את הלוח", "לכתוב", "לשמוע", "לדבר"], "נאמר 'could not read the board'."], ["What helped?", "מה עזר?", ["Glasses", "A tutor", "A book", "Medicine"], ["משקפיים", "מורה פרטי", "ספר", "תרופה"], "נאמר 'get glasses'."]],
    ),
    L(
      "This evening's concert will begin at half past seven. Please take your seats ten minutes earlier, as latecomers will not be admitted until the first piece is over. Photography and recording are not allowed. During the break, refreshments will be served in the lobby, and the second half will begin at nine.",
      "הקונצרט הערב יתחיל בשבע וחצי. אנא תפסו את מקומותיכם עשר דקות מוקדם יותר, כי מאחרים לא ייכנסו עד שהיצירה הראשונה תסתיים. צילום והקלטה אסורים. בהפסקה יוגשו כיבודים בלובי, והחלק השני יתחיל בתשע.",
      [["When does the concert begin?", "מתי הקונצרט מתחיל?", ["Half past seven", "Nine", "Six", "Ten"], ["שבע וחצי", "תשע", "שש", "עשר"], "נאמר 'half past seven'."], ["What is not allowed?", "מה אסור?", ["Photography and recording", "Talking", "Clapping", "Sitting"], ["צילום והקלטה", "דיבור", "מחיאות כפיים", "ישיבה"], "נאמר 'not allowed'."]],
    ),
    L(
      "Honey never spoils. Archaeologists have found jars of honey in ancient tombs that were thousands of years old, and the honey was still safe to eat. It contains very little water, and bees add a substance that stops bacteria from growing. It is one of the few foods that can last forever.",
      "דבש אף פעם לא מתקלקל. ארכאולוגים מצאו צנצנות דבש בקברים עתיקים בני אלפי שנים, והדבש עדיין היה בטוח לאכילה. יש בו מעט מאוד מים, והדבורים מוסיפות חומר שעוצר צמיחת חיידקים. זהו אחד מהמזונות המעטים שיכולים להחזיק לנצח.",
      [["Where was old honey found?", "איפה נמצא דבש ישן?", ["In ancient tombs", "In caves", "In markets", "In homes"], ["בקברים עתיקים", "במערות", "בשווקים", "בבתים"], "נאמר 'ancient tombs'."], ["Why does honey not spoil?", "למה דבש לא מתקלקל?", ["It has little water", "It is sweet", "It is cold", "It is dark"], ["יש בו מעט מים", "הוא מתוק", "הוא קר", "הוא כהה"], "נאמר 'very little water'."]],
    ),
    L(
      "When my grandfather arrived in this country, he had no money and did not speak the language. He found work carrying boxes, and in the evenings, he studied from a dictionary. Ten years later, he owned a small shop. He told me that nothing is impossible, as long as you are willing to start from the bottom.",
      "כשסבא שלי הגיע לארץ הזאת לא היה לו כסף והוא לא דיבר את השפה. הוא מצא עבודה בנשיאת קופסאות ובערבים למד ממילון. עשר שנים אחר כך היה בעליה של חנות קטנה. הוא אמר לי שאין דבר בלתי אפשרי כל עוד מוכנים להתחיל מלמטה.",
      [["What did he do in the evenings?", "מה הוא עשה בערבים?", ["Studied from a dictionary", "Rested", "Cooked", "Walked"], ["למד ממילון", "נח", "בישל", "הלך"], "נאמר 'studied from a dictionary'."], ["What did he own after ten years?", "מה היה לו אחרי עשר שנים?", ["A small shop", "A house", "A farm", "A factory"], ["חנות קטנה", "בית", "חווה", "מפעל"], "נאמר 'a small shop'."]],
    ),
    L(
      "In many cultures, there is a custom of removing shoes before entering a house. It keeps floors clean, but it also shows respect for the home and its owner. Visitors who forget are often forgiven, but a polite guest looks around at the door and follows the example of the others.",
      "בתרבויות רבות יש מנהג להוריד נעליים לפני כניסה לבית. זה שומר על רצפות נקיות, אבל מראה גם כבוד לבית ולבעליו. למבקרים ששוכחים סולחים לעיתים קרובות, אבל אורח מנומס מסתכל סביב בדלת ועושה כמו האחרים.",
      [["What is the custom?", "מהו המנהג?", ["Removing shoes", "Bringing gifts", "Bowing", "Knocking twice"], ["הורדת נעליים", "הבאת מתנות", "קידה", "דפיקה פעמיים"], "נאמר 'removing shoes'."], ["What does a polite guest do?", "מה אורח מנומס עושה?", ["Follows the others", "Asks loudly", "Ignores it", "Leaves"], ["עושה כמו האחרים", "שואל בקול", "מתעלם", "עוזב"], "נאמר 'follows the example of the others'."]],
    ),
    L(
      "The weather forecast for tomorrow is mixed. In the morning, expect light rain in the north and bright sunshine in the south. By noon, the clouds will move east, and temperatures will rise to twenty-five degrees. In the evening, a cool wind is likely, so take a jacket if you plan to go out.",
      "תחזית מזג האוויר למחר מעורבת. בבוקר צפו לגשם קל בצפון ושמש בהירה בדרום. עד הצהריים העננים יעברו מזרחה, והטמפרטורות יעלו לעשרים וחמש מעלות. בערב סביר שתהיה רוח קרירה, אז קחו מעיל אם אתם מתכננים לצאת.",
      [["What is the morning like in the north?", "איך הבוקר בצפון?", ["Light rain", "Sunshine", "Snow", "Fog"], ["גשם קל", "שמש", "שלג", "ערפל"], "נאמר 'light rain in the north'."], ["What should you take in the evening?", "מה לקחת בערב?", ["A jacket", "An umbrella", "A hat", "Sunglasses"], ["מעיל", "מטריה", "כובע", "משקפי שמש"], "נאמר 'take a jacket'."]],
    ),
    L(
      "I have been teaching for thirty years, and my best lesson was an accident. The projector broke, and I had nothing prepared. So I asked the students to explain the topic to each other. The room became noisy and alive, and they remembered far more than in any lecture. Since then, I talk less and ask more.",
      "אני מלמד שלושים שנה, והשיעור הטוב ביותר שלי קרה במקרה. המקרן התקלקל ולא היה לי דבר מוכן. אז ביקשתי מהתלמידים להסביר את הנושא זה לזה. החדר נעשה רועש וחי, והם זכרו הרבה יותר מבכל הרצאה. מאז אני מדבר פחות ושואל יותר.",
      [["What broke?", "מה התקלקל?", ["The projector", "The board", "A window", "A door"], ["המקרן", "הלוח", "חלון", "דלת"], "נאמר 'the projector broke'."], ["What does he do now?", "מה הוא עושה עכשיו?", ["Talks less and asks more", "Talks more", "Shows videos", "Gives tests"], ["מדבר פחות ושואל יותר", "מדבר יותר", "מציג סרטונים", "נותן מבחנים"], "נאמר 'I talk less and ask more'."]],
    ),
    L(
      "A new study of a thousand people found that those who spent at least two hours a week in nature felt healthier and happier. The time did not have to be in one visit, and it did not matter whether they hiked or just sat in a park. Even a small green space in the city appears to help.",
      "מחקר חדש של אלף אנשים מצא שאלה שבילו לפחות שעתיים בשבוע בטבע הרגישו בריאים ומאושרים יותר. הזמן לא היה חייב להיות בביקור אחד, ולא משנה אם טיילו או פשוט ישבו בפארק. נראה שאפילו מרחב ירוק קטן בעיר עוזר.",
      [["How much time helps?", "כמה זמן עוזר?", ["Two hours a week", "Two minutes", "A day", "A month"], ["שעתיים בשבוע", "שתי דקות", "יום", "חודש"], "נאמר 'two hours a week'."], ["Does it matter how they spent time?", "האם משנה איך בילו?", ["No", "Yes", "Only hiking", "Only sitting"], ["לא", "כן", "רק טיולים", "רק ישיבה"], "נאמר 'it did not matter whether they hiked or just sat'."]],
    ),
    L(
      "My grandmother had a rule about arguments: never go to bed angry. She and my grandfather were married for sixty years, and she said that this was the secret. Even when they disagreed deeply, they stayed up until they found a way to make peace. I try to follow her advice, though it often costs me sleep.",
      "לסבתא שלי היה כלל על ויכוחים: לעולם לא ללכת לישון כועסים. היא וסבא היו נשואים שישים שנה, והיא אמרה שזה הסוד. גם כשהיו ביניהם חילוקי דעות עמוקים הם נשארו ערים עד שמצאו דרך לעשות שלום. אני מנסה לעקוב אחר עצתה, אף שזה עולה לי לעיתים קרובות בשינה.",
      [["What was the rule?", "מהו הכלל?", ["Never go to bed angry", "Never argue", "Never shout", "Always agree"], ["לעולם לא ללכת לישון כועסים", "לעולם לא להתווכח", "לעולם לא לצעוק", "תמיד להסכים"], "נאמר 'never go to bed angry'."], ["How long were they married?", "כמה זמן היו נשואים?", ["Sixty years", "Six years", "Ten years", "Twenty years"], ["שישים שנה", "שש שנים", "עשר שנים", "עשרים שנה"], "נאמר 'sixty years'."]],
    ),
    L(
      "The museum has recently opened a room that is completely dark. Visitors walk through it holding a rope, and guides who are blind describe sounds, smells and textures. Most people leave the room quiet and thoughtful. They say that they now notice things around them that they never noticed with their eyes open.",
      "המוזיאון פתח לאחרונה חדר חשוך לחלוטין. מבקרים עוברים בו כשהם אוחזים בחבל, ומדריכים עיוורים מתארים צלילים, ריחות ומרקמים. רוב האנשים יוצאים מהחדר שקטים ומהורהרים. הם אומרים שעכשיו הם שמים לב לדברים סביבם שמעולם לא שמו לב אליהם בעיניים פקוחות.",
      [["What is special about the room?", "מה מיוחד בחדר?", ["It is completely dark", "It is huge", "It is cold", "It is silent"], ["הוא חשוך לחלוטין", "הוא ענק", "הוא קר", "הוא שקט"], "נאמר 'completely dark'."], ["Who are the guides?", "מי המדריכים?", ["Blind people", "Children", "Actors", "Teachers"], ["אנשים עיוורים", "ילדים", "שחקנים", "מורים"], "נאמר 'guides who are blind'."]],
    ),
    L(
      "Next week, our school will hold a book exchange. Students are invited to bring books that they have finished and take home ones that are new to them. There is no limit on how many you can bring, and everything is free. The books that remain at the end will go to the hospital library.",
      "בשבוע הבא בית הספר שלנו יקיים חילופי ספרים. תלמידים מוזמנים להביא ספרים שסיימו ולקחת הביתה ספרים חדשים להם. אין הגבלה על כמה ספרים אפשר להביא, והכול חינם. הספרים שיישארו בסוף יעברו לספריית בית החולים.",
      [["What will the school hold?", "מה בית הספר יקיים?", ["A book exchange", "A concert", "An exam", "A sale"], ["חילופי ספרים", "קונצרט", "מבחן", "מכירה"], "נאמר 'a book exchange'."], ["Where will leftover books go?", "לאן הספרים שנותרו ילכו?", ["The hospital library", "The trash", "The teachers", "A shop"], ["לספריית בית החולים", "לפח", "למורים", "לחנות"], "נאמר 'hospital library'."]],
    ),
    L(
      "Not long ago, people waited weeks for a letter to cross the ocean. Today, a message arrives in a second, and yet many feel that they communicate less deeply. A handwritten letter, with its slow rhythm, forced the writer to think. Perhaps we should write one by hand now and then, just to remember how it feels.",
      "לא מזמן אנשים חיכו שבועות שמכתב יחצה את האוקיינוס. היום הודעה מגיעה בשנייה, ובכל זאת רבים מרגישים שהם מתקשרים פחות לעומק. מכתב בכתב יד, עם הקצב האיטי שלו, אילץ את הכותב לחשוב. אולי כדאי שנכתוב אחד בכתב יד מדי פעם, רק כדי לזכור איך זה מרגיש.",
      [["How long did letters take?", "כמה זמן מכתבים לקחו?", ["Weeks", "Seconds", "Hours", "Years"], ["שבועות", "שניות", "שעות", "שנים"], "נאמר 'waited weeks'."], ["What did a handwritten letter force?", "מה מכתב בכתב יד אילץ?", ["The writer to think", "Speed", "Spelling", "Reading"], ["את הכותב לחשוב", "מהירות", "איות", "קריאה"], "נאמר 'forced the writer to think'."]],
    ),
    L(
      "Today, we will make a vegetable soup that anyone can prepare. Cut an onion, two carrots and a potato into small pieces, and cook them in a little oil. Add water, a bit of salt and some herbs, and let the soup simmer for thirty minutes. Serve it hot with fresh bread.",
      "היום נכין מרק ירקות שכל אחד יכול להכין. חתכו בצל, שני גזרים ותפוח אדמה לחתיכות קטנות ובשלו אותם בקצת שמן. הוסיפו מים, מעט מלח וכמה עשבי תיבול, ותנו למרק להתבשל על אש קטנה שלושים דקות. הגישו חם עם לחם טרי.",
      [["How long should the soup simmer?", "כמה זמן המרק מתבשל?", ["Thirty minutes", "Five minutes", "Two hours", "A day"], ["שלושים דקות", "חמש דקות", "שעתיים", "יום"], "נאמר 'thirty minutes'."], ["How is it served?", "איך מגישים?", ["Hot with fresh bread", "Cold", "With rice", "Without bread"], ["חם עם לחם טרי", "קר", "עם אורז", "בלי לחם"], "נאמר 'hot with fresh bread'."]],
    ),
    L(
      "A man in our village planted a tree every time a child was born. Over forty years, he planted more than a hundred, and today they form a small forest that the children call their birthday wood. Each family visits their tree on the child's birthday, and nobody dares to cut a single branch.",
      "אדם בכפר שלנו שתל עץ בכל פעם שנולד ילד. במשך ארבעים שנה שתל יותר ממאה, והיום הם יוצרים יער קטן שהילדים קוראים לו יער יום ההולדת. כל משפחה מבקרת בעץ שלה ביום ההולדת של הילד, ואיש אינו מעז לחתוך ענף אחד.",
      [["When did he plant a tree?", "מתי הוא שתל עץ?", ["When a child was born", "In spring", "On holidays", "Every day"], ["כשנולד ילד", "באביב", "בחגים", "כל יום"], "נאמר 'every time a child was born'."], ["What is the forest called?", "איך קוראים ליער?", ["Birthday wood", "Green park", "Old forest", "Village wood"], ["יער יום ההולדת", "פארק ירוק", "יער ישן", "יער הכפר"], "נאמר 'birthday wood'."]],
    ),
    L(
      "I used to dislike the rain until I moved to a dry country. After one year without a single storm, I started to miss the smell of wet earth and the sound on the roof. When the first rain finally came, I stood outside, laughing, and my neighbors thought that I was crazy. They were used to living without rain.",
      "פעם לא אהבתי גשם עד שעברתי למדינה יבשה. אחרי שנה בלי סערה אחת התחלתי להתגעגע לריח האדמה הרטובה ולצליל על הגג. כשהגשם הראשון סוף סוף בא עמדתי בחוץ וצחקתי, והשכנים חשבו שאני משוגע. הם היו רגילים לחיות בלי גשם.",
      [["Why did he miss the rain?", "למה הוא התגעגע לגשם?", ["A year without a storm", "He was sad", "It was hot", "He was ill"], ["שנה בלי סערה", "היה עצוב", "היה חם", "היה חולה"], "נאמר 'one year without a single storm'."], ["What did neighbors think?", "מה השכנים חשבו?", ["That he was crazy", "That he was ill", "That he was lost", "That he was rich"], ["שהוא משוגע", "שהוא חולה", "שהוא אבוד", "שהוא עשיר"], "נאמר 'thought that I was crazy'."]],
    ),
    L(
      "Good morning. In today's news, scientists announced that the glacier in the north is melting faster than predicted. The ice has lost a quarter of its thickness in only twenty years. Experts warn that sea levels may rise, and they call on governments to act. A full report will be published on Friday.",
      "בוקר טוב. בחדשות היום, מדענים הודיעו שהקרחון בצפון נמס מהר מהצפוי. הקרח איבד רבע מעוביו בעשרים שנה בלבד. מומחים מזהירים שמפלס הים עשוי לעלות, וקוראים לממשלות לפעול. דוח מלא יפורסם ביום שישי.",
      [["What is melting?", "מה נמס?", ["The glacier", "A river", "A lake", "Snow in town"], ["הקרחון", "נהר", "אגם", "שלג בעיר"], "נאמר 'the glacier in the north'."], ["When will the report come?", "מתי הדוח יגיע?", ["On Friday", "Today", "Next year", "Tomorrow"], ["ביום שישי", "היום", "בשנה הבאה", "מחר"], "נאמר 'on Friday'."]],
    ),
    L(
      "When I was a child, my father took me fishing every Sunday. We rarely caught anything. He said that the fish were not the point; the point was sitting together in the quiet. At the time, I was bored. Today, I would give almost anything for one more morning on that lake.",
      "כשהייתי ילד אבא לקח אותי לדוג כל יום ראשון. כמעט אף פעם לא תפסנו דבר. הוא אמר שהדגים אינם העניין; העניין הוא לשבת יחד בשקט. אז השתעממתי. היום הייתי נותן כמעט הכול עבור בוקר אחד נוסף באגם ההוא.",
      [["What did they do on Sundays?", "מה עשו בימי ראשון?", ["Went fishing", "Went shopping", "Played soccer", "Cooked"], ["יצאו לדוג", "יצאו לקניות", "שיחקו כדורגל", "בישלו"], "נאמר 'fishing every Sunday'."], ["What was the point, according to his father?", "מה היה העניין לדברי אביו?", ["Sitting together in the quiet", "Catching fish", "Winning", "Learning"], ["לשבת יחד בשקט", "לתפוס דגים", "לנצח", "ללמוד"], "נאמר 'sitting together in the quiet'."]],
    ),
    L(
      "Experts advise that you check your smoke alarm once a month. Press the test button and listen for a loud sound. If it is weak, change the battery at once. It is a task that takes less than a minute, and it can save your life and the lives of the people in your home.",
      "מומחים ממליצים לבדוק את גלאי העשן פעם בחודש. לחצו על כפתור הבדיקה והאזינו לצליל חזק. אם הוא חלש החליפו את הסוללה מיד. זו משימה שלוקחת פחות מדקה, והיא יכולה להציל את חייכם ואת חיי האנשים בביתכם.",
      [["How often should you check?", "באיזו תדירות לבדוק?", ["Once a month", "Once a year", "Daily", "Never"], ["פעם בחודש", "פעם בשנה", "יום יום", "אף פעם"], "נאמר 'once a month'."], ["What if the sound is weak?", "מה אם הצליל חלש?", ["Change the battery", "Ignore it", "Buy a new house", "Call the police"], ["להחליף סוללה", "להתעלם", "לקנות בית חדש", "להתקשר למשטרה"], "נאמר 'change the battery'."]],
    ),
    L(
      "In the old days, a wedding in our village lasted a whole week. Relatives walked for days to arrive, and the entire community cooked together. Nowadays, weddings are shorter and often held in halls, but many families still try to keep one old tradition: the song that the grandmothers sing to the bride.",
      "בימים עברו חתונה בכפר שלנו נמשכה שבוע שלם. קרובים הלכו ימים כדי להגיע, והקהילה כולה בישלה יחד. בימינו חתונות קצרות יותר ולעיתים קרובות מתקיימות באולמות, אבל משפחות רבות עדיין מנסות לשמור מסורת ישנה אחת: השיר ששרות הסבתות לכלה.",
      [["How long did old weddings last?", "כמה זמן חתונות ישנות נמשכו?", ["A whole week", "A day", "An hour", "A month"], ["שבוע שלם", "יום", "שעה", "חודש"], "נאמר 'a whole week'."], ["Which tradition remains?", "איזו מסורת נשארת?", ["The grandmothers' song", "The long walk", "The big meal", "The dance"], ["שיר הסבתות", "ההליכה הארוכה", "הארוחה הגדולה", "הריקוד"], "נאמר 'the song that the grandmothers sing'."]],
    ),
    L(
      "I admire people who can say, I do not know. In a world where everyone pretends to have answers, such honesty is rare. My professor used to say it often, and instead of losing respect, he gained ours. A good teacher, he said, is not the one with every answer, but the one who is curious about the question.",
      "אני מעריץ אנשים שיכולים לומר: אני לא יודע. בעולם שבו כולם מעמידים פנים שיש להם תשובות, כנות כזאת נדירה. הפרופסור שלי אמר זאת לעיתים קרובות, ובמקום לאבד כבוד הוא הרוויח את שלנו. מורה טוב, אמר, אינו מי שיש לו כל תשובה אלא מי שסקרן לגבי השאלה.",
      [["Who does he admire?", "את מי הוא מעריץ?", ["People who say I do not know", "Rich people", "Fast talkers", "Teachers"], ["אנשים שאומרים אני לא יודע", "עשירים", "מדברים מהר", "מורים"], "נאמר 'say, I do not know'."], ["What is a good teacher like?", "איזה אדם הוא מורה טוב?", ["Curious about the question", "Always right", "Strict", "Quiet"], ["סקרן לגבי השאלה", "תמיד צודק", "קפדן", "שקט"], "נאמר 'curious about the question'."]],
    ),
    L(
      "There is a small cafe on the corner of my street where the owner remembers every customer's order. When I enter, she is already pouring my coffee. It costs the same as in any other place, but I would not trade the feeling of being known. In a big city, it is a luxury worth much more.",
      "יש בית קפה קטן בפינת הרחוב שלי שבעלת המקום זוכרת את ההזמנה של כל לקוח. כשאני נכנס היא כבר מוזגת לי קפה. זה עולה אותו דבר כמו בכל מקום אחר, אבל לא הייתי מחליף את ההרגשה של להיות מוכר. בעיר גדולה אלה מותרות ששווים הרבה יותר.",
      [["What does the owner remember?", "מה בעלת המקום זוכרת?", ["Every order", "Names only", "The news", "The weather"], ["כל הזמנה", "שמות בלבד", "חדשות", "מזג אוויר"], "נאמר 'remembers every customer's order'."], ["What is the luxury?", "מהם המותרות?", ["Being known", "Cheap coffee", "A big shop", "Speed"], ["להיות מוכר", "קפה זול", "חנות גדולה", "מהירות"], "נאמר 'the feeling of being known'."]],
    ),
    L(
      "Climbing a tree seems simple, but children who do it develop balance, courage and a sense of space. Many playgrounds now have low climbing structures instead of tall equipment, but some teachers say that real trees are best. A branch moves, bends and teaches in ways that metal cannot.",
      "טיפוס על עץ נראה פשוט, אבל ילדים שעושים זאת מפתחים שיווי משקל, אומץ ותחושת מרחב. בגני שעשועים רבים יש עכשיו מתקני טיפוס נמוכים במקום ציוד גבוה, אבל כמה מורים אומרים שעצים אמיתיים הם הטובים ביותר. ענף זז, מתכופף ומלמד בדרכים שמתכת לא יכולה.",
      [["What do children develop?", "מה ילדים מפתחים?", ["Balance and courage", "Speed", "Memory", "Strength only"], ["שיווי משקל ואומץ", "מהירות", "זיכרון", "כוח בלבד"], "נאמר 'balance, courage and a sense of space'."], ["What do some teachers prefer?", "מה כמה מורים מעדיפים?", ["Real trees", "Metal frames", "Indoor games", "Screens"], ["עצים אמיתיים", "מתקני מתכת", "משחקי פנים", "מסכים"], "נאמר 'real trees are best'."]],
    ),
    L(
      "To save energy at home, start with simple steps. Turn off lights when you leave a room, and unplug devices that you do not use. Wash clothes at a lower temperature, and dry them in the sun. These habits cost nothing, and together they can reduce your electricity bill by a noticeable amount.",
      "כדי לחסוך באנרגיה בבית, התחילו בצעדים פשוטים. כבו אורות כשאתם יוצאים מחדר, ונתקו מכשירים שאינכם משתמשים בהם. כבסו בטמפרטורה נמוכה יותר וייבשו בשמש. ההרגלים האלה לא עולים כלום, ויחד הם יכולים להפחית את חשבון החשמל בסכום ניכר.",
      [["What should you do with lights?", "מה לעשות עם האורות?", ["Turn them off", "Keep them on", "Change them", "Paint them"], ["לכבות אותם", "להשאיר דולקים", "להחליף", "לצבוע"], "נאמר 'turn off lights'."], ["How much do these habits cost?", "כמה ההרגלים עולים?", ["Nothing", "A lot", "A little", "A fortune"], ["כלום", "הרבה", "מעט", "הון"], "נאמר 'cost nothing'."]],
    ),
    L(
      "We spend a third of our lives asleep, yet we rarely think about how we do it. A good mattress, a quiet room and a regular routine matter more than expensive gadgets. If you wake up tired, try going to bed fifteen minutes earlier each week until you find the amount of sleep that suits you.",
      "אנחנו מבלים שליש מחיינו בשינה, ובכל זאת לעיתים רחוקות חושבים איך אנחנו עושים זאת. מזרן טוב, חדר שקט ושגרה קבועה חשובים יותר ממכשירים יקרים. אם אתם מתעוררים עייפים, נסו ללכת לישון חמש עשרה דקות מוקדם יותר בכל שבוע עד שתמצאו את כמות השינה שמתאימה לכם.",
      [["How much of our lives do we spend asleep?", "כמה מהחיים אנחנו ישנים?", ["A third", "A half", "A tenth", "A quarter"], ["שליש", "חצי", "עשירית", "רבע"], "נאמר 'a third of our lives'."], ["What should you try if tired?", "מה לנסות אם עייפים?", ["Go to bed earlier", "Drink coffee", "Nap more", "Work less"], ["ללכת לישון מוקדם יותר", "לשתות קפה", "לנמנם יותר", "לעבוד פחות"], "נאמר 'going to bed fifteen minutes earlier'."]],
    ),
    L(
      "As the last speaker of the evening, I wish to thank everyone who helped us over the past year. Volunteers gave their weekends, teachers gave their patience, and families gave their trust. We started with a few chairs in an empty room, and today we have a school. I am proud of every one of you.",
      "כדובר האחרון הערב אני רוצה להודות לכל מי שעזר לנו בשנה האחרונה. מתנדבים נתנו את סופי השבוע שלהם, מורים נתנו את הסבלנות שלהם, ומשפחות נתנו את האמון שלהן. התחלנו עם כמה כיסאות בחדר ריק, והיום יש לנו בית ספר. אני גאה בכל אחד מכם.",
      [["What did volunteers give?", "מה מתנדבים נתנו?", ["Their weekends", "Money", "Books", "Food"], ["את סופי השבוע", "כסף", "ספרים", "אוכל"], "נאמר 'volunteers gave their weekends'."], ["What did they start with?", "במה התחילו?", ["A few chairs in an empty room", "A big building", "A lot of money", "A park"], ["כמה כיסאות בחדר ריק", "בניין גדול", "הרבה כסף", "פארק"], "נאמר 'a few chairs in an empty room'."]],
    ),
    L(
      "Last night, I dreamed that I could fly. I rose above the roofs of the city and looked down at the lights. Nobody was afraid, and nobody was in a hurry. When I woke up, I felt strangely calm, as if the dream had washed my worries away. I wish that I could dream it again.",
      "אמש חלמתי שאני יכול לעוף. עליתי מעל גגות העיר והסתכלתי למטה על האורות. אף אחד לא פחד ואף אחד לא מיהר. כשהתעוררתי הרגשתי רגוע בצורה מוזרה, כאילו החלום שטף את דאגותיי. הלוואי שאוכל לחלום אותו שוב.",
      [["What could he do in the dream?", "מה הוא יכול היה לעשות בחלום?", ["Fly", "Swim", "Run fast", "Sing"], ["לעוף", "לשחות", "לרוץ מהר", "לשיר"], "נאמר 'I could fly'."], ["How did he feel when he woke?", "איך הרגיש כשהתעורר?", ["Calm", "Afraid", "Angry", "Hungry"], ["רגוע", "מפוחד", "כועס", "רעב"], "נאמר 'strangely calm'."]],
    ),
    L(
      "The train to the coast leaves from platform three at ten past nine. Please note that the first two cars are reserved for people with bicycles. Tickets must be shown to the conductor on request. We wish you a pleasant journey and remind you to take all your belongings with you when you leave.",
      "הרכבת לחוף יוצאת מרציף שלוש בתשע ועשר. שימו לב ששני הקרונות הראשונים שמורים לאנשים עם אופניים. יש להציג כרטיסים לכרטיסן לפי בקשה. אנו מאחלים לכם נסיעה נעימה ומזכירים לקחת את כל חפציכם בעת היציאה.",
      [["Which platform?", "איזה רציף?", ["Three", "Nine", "Ten", "One"], ["שלוש", "תשע", "עשר", "אחד"], "נאמר 'platform three'."], ["Who uses the first cars?", "מי משתמש בקרונות הראשונים?", ["People with bicycles", "Children", "Workers", "Tourists"], ["אנשים עם אופניים", "ילדים", "עובדים", "תיירים"], "נאמר 'reserved for people with bicycles'."]],
    ),
    L(
      "My best friend and I met on the first day of school because we both forgot our lunch. We shared one sandwich and laughed about it. Thirty years later, we still joke about that sandwich. It taught me that great friendships often begin with small, ordinary moments that nobody plans.",
      "החבר הכי טוב שלי ואני נפגשנו ביום הראשון בבית הספר כי שנינו שכחנו את ארוחת הצהריים. חלקנו כריך אחד וצחקנו על זה. שלושים שנה אחר כך אנחנו עדיין מתבדחים על הכריך הזה. זה לימד אותי שחברויות נהדרות מתחילות לעיתים קרובות ברגעים קטנים ורגילים שאיש לא מתכנן.",
      [["Why did they meet?", "למה הם נפגשו?", ["Both forgot lunch", "Same class", "Same street", "A game"], ["שניהם שכחו ארוחה", "אותה כיתה", "אותו רחוב", "משחק"], "נאמר 'both forgot our lunch'."], ["How long have they been friends?", "כמה זמן הם חברים?", ["Thirty years", "Three years", "One day", "Ten years"], ["שלושים שנה", "שלוש שנים", "יום", "עשר שנים"], "נאמר 'thirty years later'."]],
    ),
    L(
      "Experts say that children who help with housework grow up to be more responsible adults. Even a three-year-old can put toys away, and a seven-year-old can set the table. The key is to give a task that matches their age and to say thank you, so that they feel that their work matters.",
      "מומחים אומרים שילדים שעוזרים בעבודות הבית גדלים להיות מבוגרים אחראים יותר. אפילו ילד בן שלוש יכול להחזיר צעצועים למקומם, וילד בן שבע יכול לערוך את השולחן. המפתח הוא לתת משימה שמתאימה לגילם ולומר תודה, כדי שירגישו שהעבודה שלהם חשובה.",
      [["What can a three-year-old do?", "מה ילד בן שלוש יכול לעשות?", ["Put toys away", "Cook", "Wash dishes", "Drive"], ["להחזיר צעצועים", "לבשל", "לשטוף כלים", "לנהוג"], "נאמר 'put toys away'."], ["What is the key?", "מהו המפתח?", ["A task that matches their age", "A prize", "A strict rule", "A long list"], ["משימה שמתאימה לגיל", "פרס", "כלל קפדני", "רשימה ארוכה"], "נאמר 'matches their age'."]],
    ),
  ],
};
