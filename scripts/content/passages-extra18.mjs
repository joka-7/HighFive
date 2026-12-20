// Round 18 of additional Reading and Listening content — A2, batch 4.
//
// The last A2 batch: with rounds 15–17 it gives each of the 199 A2 course days
// its own reading and listening. Same shape: fully bilingual, two questions per
// item, every explanation quoting the text, written from the A1 and A2 word
// cards so the vocabulary gate (CURATED_TOLERANCE in src/services/content.ts)
// and the level rules in `npm run content:audit` let each item through. Topics
// are tracked in docs/CONTENT-TOPICS.md.

const R = (title, text, textHe, glossary, questions) => ({ title, text, textHe, glossary, questions });
const g = (word, partOfSpeech, definition, example, translation) => ({ word, partOfSpeech, definition, example, translation });
const L = (transcript, transcriptHe, questions) => ({ transcript, transcriptHe, questions });

// The right answer is written first and moved to a rotating position, so the
// correct option is not always the first one shown.
let slot = 2;
const q = (question, questionHe, right, rightHe, wrong, wrongHe, explanation) => {
  const at = slot++ % 4;
  const place = (a, r) => [...a.slice(0, at), r, ...a.slice(at)];
  return { question, questionHe, options: place(wrong, right), optionsHe: place(wrongHe, rightHe), correctIndex: at, explanation };
};

// --- READING ---------------------------------------------------------------
export const MORE_READINGS18 = {
  A2: [
    R(
      "A Dry Summer (קיץ יבש)",
      "This summer it did not rain for four months. The grass in our garden turned brown, and my father asked us to use less water. We took short showers and watered the plants only in the evening. When the first rain came, everybody in the street went outside to look at the sky.",
      "בקיץ הזה לא ירד גשם ארבעה חודשים. הדשא בגינה שלנו הפך לחום, ואבא ביקש מאיתנו להשתמש בפחות מים. התקלחנו מקלחות קצרות והשקינו את הצמחים רק בערב. כשהגשם הראשון הגיע, כולם ברחוב יצאו החוצה להסתכל בשמיים.",
      [g("grass", "noun", "צמח ירוק נמוך", "The grass turned brown.", "דשא"), g("less", "adverb", "פחות", "We use less water.", "פחות")],
      [q("How long did it not rain?", "כמה זמן לא ירד גשם?", "Four months", "ארבעה חודשים", ["Four days", "One year", "Two weeks"], ["ארבעה ימים", "שנה", "שבועיים"], "כתוב 'for four months'."), q("When did they water the plants?", "מתי הם השקו את הצמחים?", "Only in the evening", "רק בערב", ["Every morning", "At noon", "Never"], ["כל בוקר", "בצהריים", "אף פעם"], "כתוב 'only in the evening'.")],
    ),
    R(
      "Recycling Day (יום מיחזור)",
      "Our town has a recycling day every month. People bring old paper, glass and plastic bottles to the yard behind the school. Last time, my class collected two hundred bottles. The city gave us some money, and we used it to buy plants for the school garden.",
      "בעיר שלנו יש יום מיחזור בכל חודש. אנשים מביאים נייר ישן, זכוכית ובקבוקי פלסטיק לחצר שמאחורי בית הספר. בפעם האחרונה הכיתה שלי אספה מאתיים בקבוקים. העירייה נתנה לנו קצת כסף, והשתמשנו בו כדי לקנות צמחים לגינת בית הספר.",
      [g("recycle", "verb", "להשתמש שוב בחומר ישן", "We recycle paper and glass.", "למחזר"), g("plastic", "noun", "חומר שממנו עושים בקבוקים", "People bring plastic bottles.", "פלסטיק")],
      [q("How many bottles did the class collect?", "כמה בקבוקים הכיתה אספה?", "Two hundred", "מאתיים", ["Twenty", "Two thousand", "Fifty"], ["עשרים", "אלפיים", "חמישים"], "כתוב 'two hundred bottles'."), q("What did they buy with the money?", "מה הם קנו בכסף?", "Plants for the school garden", "צמחים לגינת בית הספר", ["New books", "A football", "Food for a party"], ["ספרים חדשים", "כדורגל", "אוכל למסיבה"], "כתוב 'plants for the school garden'.")],
    ),
    R(
      "The Street Festival (פסטיבל הרחוב)",
      "Once a year, our street closes to cars for a big festival. There are tables with food from many countries, and a stage with music and dance. Children paint their faces and play games on the road. I like it because I meet neighbours I never see in the building.",
      "פעם בשנה הרחוב שלנו נסגר לרכבים לפסטיבל גדול. יש שולחנות עם אוכל מהרבה מדינות, ובמה עם מוזיקה וריקוד. ילדים מציירים על הפנים שלהם ומשחקים בכביש. אני אוהב את זה כי אני פוגש שכנים שאני אף פעם לא רואה בבניין.",
      [g("festival", "noun", "אירוע גדול עם הרבה אנשים", "Our street has a big festival.", "פסטיבל"), g("stage", "noun", "מקום מוגבה להופעות", "There is a stage with music.", "במה")],
      [q("How often is the festival?", "באיזו תדירות הפסטיבל?", "Once a year", "פעם בשנה", ["Every week", "Every day", "Twice a month"], ["כל שבוע", "כל יום", "פעמיים בחודש"], "כתוב 'Once a year'."), q("Why does the writer like it?", "למה הכותב אוהב אותו?", "He meets neighbours he never sees", "הוא פוגש שכנים שהוא אף פעם לא רואה", ["The food is free", "There is no school", "He gets presents"], ["האוכל חינם", "אין לימודים", "הוא מקבל מתנות"], "כתוב 'I meet neighbours I never see'.")],
    ),
    R(
      "The Fire Truck Visit (ביקור כבאית)",
      "Last week a fire truck came to our school. The firefighters showed us their big hoses and let us sit in the truck. One of them told us what to do if there is a fire at home. Now I know that I must stay low and go outside quickly.",
      "בשבוע שעבר כבאית הגיעה לבית הספר שלנו. הכבאים הראו לנו את הצינורות הגדולים שלהם ונתנו לנו לשבת בכבאית. אחד מהם סיפר לנו מה לעשות אם יש שריפה בבית. עכשיו אני יודע שצריך להישאר נמוך ולצאת החוצה מהר.",
      [g("fire", "noun", "להבות חמות", "What do you do if there is a fire?", "שריפה"), g("firefighter", "noun", "מי שמכבה שריפות", "The firefighters showed us the truck.", "כבאי")],
      [q("What did the firefighters let the children do?", "מה הכבאים נתנו לילדים לעשות?", "Sit in the truck", "לשבת בכבאית", ["Drive the truck", "Wear their hats", "Put out a fire"], ["לנהוג בכבאית", "ללבוש את הכובעים שלהם", "לכבות שריפה"], "כתוב 'let us sit in the truck'."), q("What must you do in a fire?", "מה צריך לעשות בשריפה?", "Stay low and go outside", "להישאר נמוך ולצאת החוצה", ["Hide in a room", "Open all the windows", "Wait for help"], ["להסתתר בחדר", "לפתוח את כל החלונות", "לחכות לעזרה"], "כתוב 'stay low and go outside quickly'.")],
    ),
    R(
      "Helping at the Animal Shelter (עוזרים במקלט לחיות)",
      "Every Sunday I help at the animal shelter near my home. I give food to the dogs and walk the small ones around the yard. There is one old dog called Bobi, who is always waiting for me at the gate. Last month a family took him home, and I was happy and sad at the same time.",
      "בכל יום ראשון אני עוזר במקלט החיות שליד הבית שלי. אני נותן אוכל לכלבים ומטייל עם הקטנים בחצר. יש כלב זקן אחד בשם בובי, שתמיד מחכה לי בשער. בחודש שעבר משפחה לקחה אותו הביתה, ושמחתי ועצבתי באותו זמן.",
      [g("shelter", "noun", "מקום לחיות בלי בית", "I help at the animal shelter.", "מקלט"), g("walk", "verb", "לטייל עם בעל חיים", "I walk the small ones around the yard.", "לטייל")],
      [q("What does the writer do on Sundays?", "מה הכותב עושה בימי ראשון?", "Helps at an animal shelter", "עוזר במקלט לחיות", ["Goes to school", "Visits his grandmother", "Plays football"], ["הולך לבית הספר", "מבקר את סבתו", "משחק כדורגל"], "כתוב 'I help at the animal shelter'."), q("What happened to Bobi?", "מה קרה לבובי?", "A family took him home", "משפחה לקחה אותו הביתה", ["He got ill", "He ran away", "He moved to another shelter"], ["הוא חלה", "הוא ברח", "הוא עבר למקלט אחר"], "כתוב 'a family took him home'.")],
    ),
    R(
      "The Big Run (הריצה הגדולה)",
      "Last month our town had a big run, and more than five hundred people ran. The money was for children who are ill. I ran with my father, and we did five kilometers in forty minutes. We were tired at the end, but we felt proud.",
      "בחודש שעבר הייתה בעיר שלנו ריצה גדולה, ויותר מחמש מאות אנשים רצו. הכסף היה בשביל ילדים חולים. רצתי עם אבא שלי, ועשינו חמישה קילומטרים בארבעים דקות. היינו עייפים בסוף, אבל הרגשנו גאים.",
      [g("proud", "adjective", "שמח בגלל משהו שעשינו", "We felt proud.", "גאה"), g("kilometer", "noun", "אלף מטרים", "We ran five kilometers.", "קילומטר")],
      [q("Who was the money for?", "בשביל מי הכסף היה?", "Children who are ill", "ילדים חולים", ["The school", "Old people", "Animals"], ["בית הספר", "אנשים מבוגרים", "חיות"], "כתוב 'for children who are ill'."), q("How long did the writer run?", "כמה זמן הכותב רץ?", "Forty minutes", "ארבעים דקות", ["One hour", "Ten minutes", "Two hours"], ["שעה", "עשר דקות", "שעתיים"], "כתוב 'five kilometers in forty minutes'.")],
    ),
    R(
      "New Year's Eve (ערב ראש השנה האזרחית)",
      "On the last night of the year, we stayed up late to watch the fireworks. My cousins came, and we ate pizza and played games. At midnight we counted down from ten and shouted, \"Happy New Year!\" I was so sleepy the next day that I slept until noon.",
      "בלילה האחרון של השנה נשארנו ערים עד מאוחר לראות זיקוקים. בני הדוד שלי באו, ואכלנו פיצה ושיחקנו משחקים. בחצות ספרנו לאחור מעשר וצעקנו, \"שנה טובה!\" הייתי כל כך ישנוני למחרת שישנתי עד הצהריים.",
      [g("fireworks", "noun", "אורות צבעוניים בשמיים בחגיגה", "We watched the fireworks.", "זיקוקים"), g("midnight", "noun", "שתים עשרה בלילה", "At midnight we counted down.", "חצות")],
      [q("What did they do at midnight?", "מה הם עשו בחצות?", "Counted down and shouted", "ספרו לאחור וצעקו", ["Went to sleep", "Ate dinner", "Opened presents"], ["הלכו לישון", "אכלו ארוחת ערב", "פתחו מתנות"], "כתוב 'counted down from ten and shouted'."), q("When did the writer wake up?", "מתי הכותב התעורר?", "At noon", "בצהריים", ["At six", "At midnight", "At ten at night"], ["בשש", "בחצות", "בעשר בלילה"], "כתוב 'slept until noon'.")],
    ),
    R(
      "The Last Day of School (היום האחרון ללימודים)",
      "On the last day of school we did not have any lessons. The teacher gave us our reports, and we had a party in the yard. I said goodbye to my friends and hugged my favourite teacher. For the next two months I will not think about homework at all.",
      "ביום האחרון ללימודים לא היו לנו שיעורים בכלל. המורה נתנה לנו את התעודות, ועשינו מסיבה בחצר. נפרדתי מהחברים שלי וחיבקתי את המורה האהובה עליי. בחודשיים הקרובים לא אחשוב על שיעורי בית בכלל.",
      [g("report", "noun", "דף עם ציונים", "The teacher gave us our reports.", "תעודה"), g("hug", "verb", "לחבק", "I hugged my favourite teacher.", "לחבק")],
      [q("What did the teacher give the children?", "מה המורה נתנה לילדים?", "Their reports", "את התעודות שלהם", ["Homework", "Books", "Presents"], ["שיעורי בית", "ספרים", "מתנות"], "כתוב 'gave us our reports'."), q("How long is the holiday?", "כמה זמן החופשה?", "Two months", "חודשיים", ["Two weeks", "One day", "Six months"], ["שבועיים", "יום אחד", "שישה חודשים"], "כתוב 'the next two months'.")],
    ),
    R(
      "Waiting for the Results (מחכים לתוצאות)",
      "Yesterday I took my English exam, and today I am waiting for the result. I cannot read or watch TV, because I keep thinking about it. My mother says that worrying does not change the mark. At four o'clock the teacher wrote to us, and I got eighty-five!",
      "אתמול עשיתי את מבחן האנגלית, והיום אני מחכה לתוצאה. אני לא יכול לקרוא או לראות טלוויזיה, כי אני כל הזמן חושב על זה. אמא שלי אומרת שדאגה לא משנה את הציון. בארבע המורה כתבה לנו, וקיבלתי שמונים וחמש!",
      [g("exam", "noun", "מבחן גדול", "I took my English exam.", "בחינה"), g("worry", "verb", "לחשוב על דברים רעים", "Worrying does not change the mark.", "לדאוג")],
      [q("What did Mom say?", "מה אמא אמרה?", "Worrying does not change the mark", "דאגה לא משנה את הציון", ["You will fail", "Study more", "Watch TV"], ["תיכשל", "תלמד יותר", "תראה טלוויזיה"], "כתוב 'worrying does not change the mark'."), q("What mark did the writer get?", "איזה ציון הכותב קיבל?", "Eighty-five", "שמונים וחמש", ["Fifty-eight", "Ninety", "Seventy"], ["חמישים ושמונה", "תשעים", "שבעים"], "כתוב 'I got eighty-five'.")],
    ),
    R(
      "A Surprise Visit (ביקור מפתיע)",
      "On Friday afternoon the doorbell rang. I opened the door and saw my uncle from America. He did not tell us he was coming, because he wanted to surprise us. My mother laughed and cried, and then she started to cook for ten people.",
      "ביום שישי אחר הצהריים צלצל הפעמון. פתחתי את הדלת וראיתי את הדוד שלי מאמריקה. הוא לא אמר לנו שהוא בא, כי רצה להפתיע אותנו. אמא שלי צחקה ובכתה, ואז התחילה לבשל לעשרה אנשים.",
      [g("surprise", "verb", "לעשות משהו שאנשים לא מצפים לו", "He wanted to surprise us.", "להפתיע"), g("doorbell", "noun", "כפתור שמצלצל ליד הדלת", "The doorbell rang.", "פעמון")],
      [q("Who was at the door?", "מי היה ליד הדלת?", "The writer's uncle", "הדוד של הכותב", ["A neighbour", "A teacher", "A friend"], ["שכן", "מורה", "חבר"], "כתוב 'my uncle from America'."), q("What did Mom do?", "מה אמא עשתה?", "Started to cook for ten", "התחילה לבשל לעשרה", ["Called the family", "Went to the shop", "Went to sleep"], ["התקשרה למשפחה", "הלכה לחנות", "הלכה לישון"], "כתוב 'started to cook for ten people'.")],
    ),
    R(
      "The Old Photo Album (אלבום התמונות הישן)",
      "On a rainy afternoon, my mother took out the old photo album. There was a picture of her as a little girl with two long braids. We looked at pictures of my grandparents when they were young. I did not know that my grandfather once had so much hair.",
      "בצהריים גשומים אמא שלי הוציאה את אלבום התמונות הישן. הייתה בו תמונה שלה כילדה קטנה עם שתי צמות ארוכות. הסתכלנו על תמונות של סבא וסבתא שלי כשהיו צעירים. לא ידעתי שלסבא שלי היה פעם כל כך הרבה שיער.",
      [g("album", "noun", "ספר לתמונות", "My mother took out the photo album.", "אלבום"), g("young", "adjective", "לא זקן", "They were young in the pictures.", "צעיר")],
      [q("What was in the picture of Mom?", "מה היה בתמונה של אמא?", "She was a little girl with long braids", "היא הייתה ילדה קטנה עם צמות ארוכות", ["She was at a wedding", "She was with a dog", "She was on a beach"], ["היא הייתה בחתונה", "היא הייתה עם כלב", "היא הייתה בחוף"], "כתוב 'a little girl with two long braids'."), q("What did the writer not know?", "מה הכותב לא ידע?", "That Grandpa had a lot of hair", "שלסבא היה הרבה שיער", ["That Mom had a sister", "That Grandma was a teacher", "That Dad was shy"], ["שלאמא הייתה אחות", "שסבתא הייתה מורה", "שאבא היה ביישן"], "כתוב 'my grandfather once had so much hair'.")],
    ),
    R(
      "A Quiet Library (ספרייה שקטה)",
      "I like to do my homework in the town library. It is quiet, and the chairs are comfortable. A woman at the desk always helps me find the right books. Yesterday I stayed there for three hours, and I did not even look at my phone.",
      "אני אוהב להכין שיעורי בית בספרייה העירונית. שקט שם, והכיסאות נוחים. אישה בדלפק תמיד עוזרת לי למצוא את הספרים הנכונים. אתמול נשארתי שם שלוש שעות, ואפילו לא הסתכלתי בטלפון.",
      [g("comfortable", "adjective", "נעים לשבת בו", "The chairs are comfortable.", "נוח"), g("homework", "noun", "עבודה שעושים בבית", "I do my homework in the library.", "שיעורי בית")],
      [q("Why does the writer like the library?", "למה הכותב אוהב את הספרייה?", "It is quiet and comfortable", "שקט ונוח שם", ["It is cheap", "It is near the sea", "It has a cafe"], ["זה זול", "זה ליד הים", "יש שם בית קפה"], "כתוב 'It is quiet, and the chairs are comfortable'."), q("How long did he stay yesterday?", "כמה זמן הוא נשאר אתמול?", "Three hours", "שלוש שעות", ["One hour", "All day", "Ten minutes"], ["שעה", "כל היום", "עשר דקות"], "כתוב 'for three hours'.")],
    ),
    R(
      "My Little Cousin (בן הדוד הקטן שלי)",
      "My little cousin is three years old, and he asks a hundred questions a day. Why is the sky blue? Where does the sun sleep? Last night he asked why my nose is so big. I did not know what to answer, so I gave him a biscuit.",
      "בן הדוד הקטן שלי בן שלוש, והוא שואל מאה שאלות ביום. למה השמיים כחולים? איפה השמש ישנה? אמש הוא שאל למה האף שלי כל כך גדול. לא ידעתי מה לענות, אז נתתי לו עוגייה.",
      [g("question", "noun", "משהו ששואלים", "He asks a hundred questions.", "שאלה"), g("biscuit", "noun", "עוגייה יבשה", "I gave him a biscuit.", "עוגייה")],
      [q("How old is the little cousin?", "בן כמה בן הדוד הקטן?", "Three", "שלוש", ["Thirteen", "Eight", "One"], ["שלוש עשרה", "שמונה", "אחת"], "כתוב 'three years old'."), q("What did the writer do at the end?", "מה הכותב עשה בסוף?", "Gave him a biscuit", "נתן לו עוגייה", ["Laughed at him", "Told him a story", "Went to bed"], ["צחק עליו", "סיפר לו סיפור", "הלך לישון"], "כתוב 'I gave him a biscuit'.")],
    ),
    R(
      "Wrong Size (מידה לא נכונה)",
      "I bought a pair of jeans in the shop, but when I got home, they were too tight. The next day I went back with the receipt. The woman was very nice, and she gave me a bigger size. Now they fit well, and I wear them every weekend.",
      "קניתי זוג ג'ינס בחנות, אבל כשהגעתי הביתה הם היו צמודים מדי. למחרת חזרתי עם הקבלה. האישה הייתה נחמדה מאוד, והיא נתנה לי מידה גדולה יותר. עכשיו הם מתאימים היטב, ואני לובש אותם בכל סוף שבוע.",
      [g("size", "noun", "כמה גדול משהו", "She gave me a bigger size.", "מידה"), g("tight", "adjective", "צמוד מדי", "The jeans were too tight.", "צמוד")],
      [q("What was wrong with the jeans?", "מה היה לא בסדר עם הג'ינס?", "They were too tight", "הם היו צמודים מדי", ["They were dirty", "They were too long", "They were the wrong color"], ["הם היו מלוכלכים", "הם היו ארוכים מדי", "הם היו בצבע הלא נכון"], "כתוב 'they were too tight'."), q("What did the writer take back to the shop?", "מה הכותב לקח חזרה לחנות?", "The receipt", "את הקבלה", ["A friend", "A phone", "A bag of money"], ["חבר", "טלפון", "שקית כסף"], "כתוב 'went back with the receipt'.")],
    ),
    R(
      "The School Garden (גינת בית הספר)",
      "At the back of our school there is a small garden. Each class has its own part, and ours has carrots and beans. We water the plants every Monday, and we pick the vegetables in spring. Last year we made a big salad and shared it with the whole school.",
      "בחלק האחורי של בית הספר שלנו יש גינה קטנה. לכל כיתה יש חלק משלה, ולנו יש גזר ושעועית. אנחנו משקים את הצמחים בכל יום שני, וקוטפים את הירקות באביב. בשנה שעברה הכנו סלט גדול וחילקנו אותו לכל בית הספר.",
      [g("carrot", "noun", "ירק כתום", "Our part has carrots.", "גזר"), g("share", "verb", "לתת לאחרים חלק", "We shared the salad with the school.", "לחלוק")],
      [q("What grows in the writer's class garden?", "מה גדל בגינה של הכיתה של הכותב?", "Carrots and beans", "גזר ושעועית", ["Flowers", "Apples", "Potatoes"], ["פרחים", "תפוחים", "תפוחי אדמה"], "כתוב 'carrots and beans'."), q("What did they do with the vegetables last year?", "מה הם עשו עם הירקות בשנה שעברה?", "Made a salad for the school", "הכינו סלט לכל בית הספר", ["Sold them", "Took them home", "Cooked soup"], ["מכרו אותם", "לקחו אותם הביתה", "בישלו מרק"], "כתוב 'made a big salad and shared it'.")],
    ),
    R(
      "A Pen Friend (חבר לעט)",
      "Our English teacher gave each of us a pen friend from another country. Mine is a girl called Emma, and she lives in a small town in England. We write to each other every two weeks, and she tells me about her school and her cat. I tell her about the sea and the food we eat here.",
      "המורה שלנו לאנגלית נתנה לכל אחד מאיתנו חבר לעט מארץ אחרת. שלי היא ילדה בשם אמה, והיא גרה בעיירה קטנה באנגליה. אנחנו כותבים אחת לשנייה כל שבועיים, והיא מספרת לי על בית הספר שלה ועל החתול שלה. אני מספר לה על הים ועל האוכל שאנחנו אוכלים כאן.",
      [g("pen friend", "noun", "חבר שכותבים לו מכתבים", "I have a pen friend in England.", "חבר לעט"), g("each", "adjective", "כל אחד מקבוצה", "She gave each of us a friend.", "כל")],
      [q("Where does Emma live?", "איפה אמה גרה?", "In a small town in England", "בעיירה קטנה באנגליה", ["In a big city", "In America", "Near the sea"], ["בעיר גדולה", "באמריקה", "ליד הים"], "כתוב 'a small town in England'."), q("How often do they write?", "באיזו תדירות הם כותבים?", "Every two weeks", "כל שבועיים", ["Every day", "Once a year", "Every month"], ["כל יום", "פעם בשנה", "כל חודש"], "כתוב 'every two weeks'.")],
    ),
    R(
      "Missing the Bus (מפספסים את האוטובוס)",
      "I woke up late this morning, and I ran to the bus stop. The bus was just leaving, and the driver did not see me. I waited twenty minutes for the next one and was late for school. My teacher was not angry, because I told her the truth.",
      "התעוררתי באיחור הבוקר, ורצתי לתחנת האוטובוס. האוטובוס בדיוק יצא, והנהג לא ראה אותי. חיכיתי עשרים דקות לאוטובוס הבא ואיחרתי לבית הספר. המורה לא כעסה, כי אמרתי לה את האמת.",
      [g("truth", "noun", "מה שנכון", "I told her the truth.", "אמת"), g("late", "adjective", "אחרי הזמן", "I was late for school.", "באיחור")],
      [q("How long did the writer wait?", "כמה זמן הכותב חיכה?", "Twenty minutes", "עשרים דקות", ["Two hours", "Five minutes", "One hour"], ["שעתיים", "חמש דקות", "שעה"], "כתוב 'waited twenty minutes'."), q("Why was the teacher not angry?", "למה המורה לא כעסה?", "He told her the truth", "הוא אמר לה את האמת", ["He brought a letter", "She was kind to all", "It was not the first time"], ["הוא הביא מכתב", "היא נחמדה לכולם", "זו לא הייתה הפעם הראשונה"], "כתוב 'I told her the truth'.")],
    ),
    R(
      "Learning to Ride a Horse (לומדים לרכוב על סוס)",
      "During the holiday I went to a farm to learn how to ride a horse. My horse was white, and its name was Star. At first I was afraid to sit on its back, but the teacher held the rope. By the end of the week I could ride alone around the yard.",
      "בחופשה נסעתי לחווה כדי ללמוד לרכוב על סוס. הסוס שלי היה לבן, והשם שלו היה כוכב. בהתחלה פחדתי לשבת על הגב שלו, אבל המורה החזיקה את החבל. עד סוף השבוע יכולתי לרכוב לבד סביב החצר.",
      [g("horse", "noun", "חיה גדולה שרוכבים עליה", "I learned to ride a horse.", "סוס"), g("rope", "noun", "חבל עבה", "The teacher held the rope.", "חבל")],
      [q("What was the horse's name?", "מה היה שם הסוס?", "Star", "כוכב", ["Snow", "Moon", "Sun"], ["שלג", "ירח", "שמש"], "כתוב 'its name was Star'."), q("What could the writer do by the end of the week?", "מה הכותב יכול היה לעשות עד סוף השבוע?", "Ride alone", "לרכוב לבד", ["Jump over a wall", "Ride fast", "Feed all the horses"], ["לקפוץ מעל חומה", "לרכוב מהר", "להאכיל את כל הסוסים"], "כתוב 'ride alone around the yard'.")],
    ),
    R(
      "My Grandfather's Watch (השעון של סבא)",
      "My grandfather has an old gold watch that he got from his father. He showed it to me last week and told me its story. It stopped working years ago, but he keeps it in a small box. He says that one day it will be mine.",
      "לסבא שלי יש שעון זהב ישן שקיבל מאבא שלו. הוא הראה לי אותו בשבוע שעבר וסיפר לי את הסיפור שלו. הוא הפסיק לעבוד לפני שנים, אבל סבא שומר אותו בקופסה קטנה. הוא אומר שיום אחד הוא יהיה שלי.",
      [g("watch", "noun", "שעון שעל היד", "He has an old gold watch.", "שעון יד"), g("gold", "noun", "מתכת צהובה ויקרה", "The watch is gold.", "זהב")],
      [q("Does the watch work?", "האם השעון עובד?", "No, it stopped years ago", "לא, הוא הפסיק לפני שנים", ["Yes, it is new", "Yes, but it is slow", "It works only at night"], ["כן, הוא חדש", "כן, אבל הוא איטי", "הוא עובד רק בלילה"], "כתוב 'It stopped working years ago'."), q("What does Grandpa say?", "מה סבא אומר?", "One day it will be the writer's", "יום אחד זה יהיה של הכותב", ["He will sell it", "It will go to his sister", "He will lose it"], ["הוא ימכור אותו", "הוא יעבור לאחותו", "הוא יאבד אותו"], "כתוב 'one day it will be mine'.")],
    ),
    R(
      "A Bad Haircut (תספורת גרועה)",
      "My little brother wanted to cut his own hair, so he took my mother's scissors. When she saw him, he had a big hole in the front. We took him to the hairdresser, and she cut everything short. He looked like a different boy, and he did not stop smiling.",
      "אחי הקטן רצה לגזור לעצמו את השיער, אז הוא לקח את המספריים של אמא. כשהיא ראתה אותו, היה לו חור גדול מלפנים. לקחנו אותו למספרה, והיא גזרה הכול קצר. הוא נראה כמו ילד אחר, והוא לא הפסיק לחייך.",
      [g("scissors", "noun", "כלי לחיתוך נייר", "He took my mother's scissors.", "מספריים"), g("hairdresser", "noun", "מי שגוזר שיער", "We took him to the hairdresser.", "ספר")],
      [q("What did the little brother do?", "מה האח הקטן עשה?", "Cut his own hair", "גזר לעצמו את השיער", ["Cut a sofa", "Painted his face", "Lost the scissors"], ["חתך ספה", "צבע את הפנים", "איבד את המספריים"], "כתוב 'wanted to cut his own hair'."), q("How did the hairdresser fix it?", "איך הספרית תיקנה את זה?", "She cut everything short", "היא גזרה הכול קצר", ["She used a hat", "She painted it", "She did nothing"], ["היא השתמשה בכובע", "היא צבעה אותו", "היא לא עשתה כלום"], "כתוב 'she cut everything short'.")],
    ),
    R(
      "Learning to Make Pancakes (לומדים להכין פנקייק)",
      "On Sunday morning I decided to make pancakes for my family. I mixed flour, milk and eggs in a big bowl. The first pancake was black, and the second was too thick. By the end I knew what to do, and everyone said they were delicious.",
      "ביום ראשון בבוקר החלטתי להכין פנקייק למשפחה שלי. ערבבתי קמח, חלב וביצים בקערה גדולה. הפנקייק הראשון היה שחור, והשני היה עבה מדי. עד הסוף כבר ידעתי מה לעשות, וכולם אמרו שהם טעימים.",
      [g("pancake", "noun", "עוגה דקה ועגולה למחבת", "I made pancakes for my family.", "פנקייק"), g("thick", "adjective", "לא דק", "The second one was too thick.", "עבה")],
      [q("What was wrong with the first pancake?", "מה היה לא בסדר עם הפנקייק הראשון?", "It was black", "הוא היה שחור", ["It was cold", "It was too big", "It was too sweet"], ["הוא היה קר", "הוא היה גדול מדי", "הוא היה מתוק מדי"], "כתוב 'The first pancake was black'."), q("What did everyone say at the end?", "מה כולם אמרו בסוף?", "They were delicious", "הם טעימים", ["They were too thin", "They were cold", "They were too sweet"], ["הם דקים מדי", "הם קרים", "הם מתוקים מדי"], "כתוב 'everyone said they were delicious'.")],
    ),
    R(
      "The School Show (הצגת בית הספר)",
      "For two months our class practiced a play about a king and a clever girl. I had a small part, and I only said two sentences. On the night of the show, my legs were shaking, but I spoke clearly. After the play my parents hugged me and said I was the best king ever.",
      "במשך חודשיים הכיתה שלנו התאמנה על הצגה על מלך ועל ילדה חכמה. היה לי תפקיד קטן, ואמרתי רק שני משפטים. בערב ההצגה הרגליים שלי רעדו, אבל דיברתי בבירור. אחרי ההצגה ההורים שלי חיבקו אותי ואמרו שאני המלך הכי טוב אי פעם.",
      [g("play", "noun", "סיפור שמציגים על במה", "Our class practiced a play.", "הצגה"), g("clearly", "adverb", "בצורה שקל להבין", "I spoke clearly.", "בבירור")],
      [q("How many sentences did the writer say?", "כמה משפטים הכותב אמר?", "Two", "שניים", ["Ten", "Five", "Twenty"], ["עשרה", "חמישה", "עשרים"], "כתוב 'I only said two sentences'."), q("What did the parents say?", "מה ההורים אמרו?", "He was the best king ever", "הוא המלך הכי טוב אי פעם", ["He was too quiet", "He forgot the words", "He was late"], ["הוא היה שקט מדי", "הוא שכח את המילים", "הוא איחר"], "כתוב 'the best king ever'.")],
    ),
    R(
      "A Long Phone Call (שיחת טלפון ארוכה)",
      "Last night I talked to my best friend on the phone for two hours. We spoke about school, about music and about a boy in her class. My father knocked on the door three times to say it was time to sleep. At the end my phone was hot, and my ear was red.",
      "אמש דיברתי עם החברה הכי טובה שלי בטלפון שעתיים. דיברנו על בית הספר, על מוזיקה ועל ילד בכיתה שלה. אבא דפק על הדלת שלוש פעמים כדי להגיד שהגיע הזמן לישון. בסוף הטלפון שלי היה חם, והאוזן שלי הייתה אדומה.",
      [g("knock", "verb", "לדפוק על דלת", "My father knocked on the door.", "לדפוק"), g("ear", "noun", "חלק בראש ששומע", "My ear was red.", "אוזן")],
      [q("How long was the call?", "כמה זמן נמשכה השיחה?", "Two hours", "שעתיים", ["Ten minutes", "Five hours", "One minute"], ["עשר דקות", "חמש שעות", "דקה"], "כתוב 'for two hours'."), q("Why did the father knock?", "למה אבא דפק?", "It was time to sleep", "הגיע הזמן לישון", ["The dinner was ready", "He needed the phone", "Someone was at the door"], ["ארוחת הערב הייתה מוכנה", "הוא היה צריך את הטלפון", "מישהו היה ליד הדלת"], "כתוב 'it was time to sleep'.")],
    ),
    R(
      "A Walk with Grandpa (טיול עם סבא)",
      "Every Saturday I take a slow walk with my grandfather. He has a stick, and he stops every few minutes to rest. On the way he tells me stories about the town when he was a boy. I do not mind going slowly, because I love his voice.",
      "בכל שבת אני מטייל בהליכה איטית עם סבא שלי. יש לו מקל, והוא עוצר כל כמה דקות לנוח. בדרך הוא מספר לי סיפורים על העיר כשהיה ילד. אני לא מתלונן על ההליכה האיטית, כי אני אוהב את הקול שלו.",
      [g("stick", "noun", "מקל שעוזר ללכת", "He has a stick.", "מקל"), g("rest", "verb", "לנוח", "He stops to rest.", "לנוח")],
      [q("What does Grandpa have?", "מה יש לסבא?", "A stick", "מקל", ["A dog", "A bike", "A hat"], ["כלב", "אופניים", "כובע"], "כתוב 'He has a stick'."), q("What does he tell the writer on the way?", "מה הוא מספר לכותב בדרך?", "Stories about the town", "סיפורים על העיר", ["Jokes", "Songs", "News"], ["בדיחות", "שירים", "חדשות"], "כתוב 'stories about the town when he was a boy'.")],
    ),
    R(
      "A Missing Sock (גרב שחסרה)",
      "Every time I wash my clothes, one of my socks disappears. I have looked under the bed, behind the machine and in my bag. My sister says that a small animal eats them. Yesterday I found three single socks in a box, and I wear them all together.",
      "בכל פעם שאני מכבס את הבגדים שלי, גרב אחת נעלמת. חיפשתי מתחת למיטה, מאחורי המכונה ובתיק שלי. אחותי אומרת שחיה קטנה אוכלת אותן. אתמול מצאתי שלוש גרביים בודדות בקופסה, ואני לובש את כולן ביחד.",
      [g("sock", "noun", "בגד לרגל", "One of my socks disappears.", "גרב"), g("disappear", "verb", "להיעלם", "My sock disappears every time.", "להיעלם")],
      [q("What does the sister say?", "מה האחות אומרת?", "A small animal eats them", "חיה קטנה אוכלת אותן", ["The dog takes them", "They are in the sea", "Mom hides them"], ["הכלב לוקח אותן", "הן בים", "אמא מחביאה אותן"], "כתוב 'a small animal eats them'."), q("What did the writer find yesterday?", "מה הכותב מצא אתמול?", "Three single socks", "שלוש גרביים בודדות", ["His missing sock", "A new pair", "Ten socks"], ["את הגרב החסרה", "זוג חדש", "עשר גרביים"], "כתוב 'three single socks in a box'.")],
    ),
    R(
      "The Open Window (החלון הפתוח)",
      "On a hot night I left my window open, and a bird flew into my room. It sat on my desk and looked at me. I did not move for ten minutes, and then I opened the door slowly. The bird flew out, and I closed the window.",
      "בלילה חם השארתי את החלון פתוח, וציפור עפה לתוך החדר שלי. היא ישבה על השולחן והסתכלה עליי. לא זזתי עשר דקות, ואז פתחתי את הדלת לאט. הציפור עפה החוצה, וסגרתי את החלון.",
      [g("bird", "noun", "חיה עם כנפיים", "A bird flew into my room.", "ציפור"), g("window", "noun", "פתח בקיר עם זכוכית", "I closed the window.", "חלון")],
      [q("Where did the bird sit?", "איפה הציפור ישבה?", "On the desk", "על השולחן", ["On the bed", "On the lamp", "On the floor"], ["על המיטה", "על המנורה", "על הרצפה"], "כתוב 'It sat on my desk'."), q("What did the writer do at the end?", "מה הכותב עשה בסוף?", "Closed the window", "סגר את החלון", ["Took a photo", "Called his mother", "Fed the bird"], ["צילם", "התקשר לאמא שלו", "האכיל את הציפור"], "כתוב 'I closed the window'.")],
    ),
    R(
      "Making a Birthday Card (מכינים כרטיס ברכה)",
      "For my mother's birthday, I decided to make a card by hand. I used colored paper, glue and small stars. On the front I drew our family in front of our house. When she read it, she put it on the fridge and said she would keep it forever.",
      "ליום ההולדת של אמא החלטתי להכין כרטיס ברכה ביד. השתמשתי בנייר צבעוני, דבק וכוכבים קטנים. על הקדמה ציירתי את המשפחה שלנו מול הבית. כשהיא קראה אותו, היא שמה אותו על המקרר ואמרה שתשמור אותו לתמיד.",
      [g("glue", "noun", "מה שמדביק דברים", "I used colored paper and glue.", "דבק"), g("card", "noun", "נייר מקופל עם ברכה", "I made a birthday card.", "כרטיס ברכה")],
      [q("What did the writer draw on the front?", "מה הכותב צייר על הקדמה?", "The family in front of the house", "את המשפחה מול הבית", ["A cake", "A dog", "A flower"], ["עוגה", "כלב", "פרח"], "כתוב 'our family in front of our house'."), q("Where did Mom put the card?", "איפה אמא שמה את הכרטיס?", "On the fridge", "על המקרר", ["In a box", "In the yard", "On the table"], ["בקופסה", "בחצר", "על השולחן"], "כתוב 'put it on the fridge'.")],
    ),
    R(
      "A Day Without Phones (יום בלי טלפונים)",
      "Our teacher asked the class to spend one day without phones. At first I felt strange, and I kept looking for mine. In the afternoon I rode my bike, and in the evening I talked with my family at dinner. I did not want to say it, but it was a good day.",
      "המורה שלנו ביקשה מהכיתה לבלות יום אחד בלי טלפונים. בהתחלה הרגשתי מוזר, והמשכתי לחפש את שלי. אחר הצהריים רכבתי על האופניים, ובערב דיברתי עם המשפחה שלי בארוחת הערב. לא רציתי להגיד את זה, אבל זה היה יום טוב.",
      [g("strange", "adjective", "לא רגיל", "At first I felt strange.", "מוזר"), g("without", "preposition", "לא עם", "We spent a day without phones.", "בלי")],
      [q("What did the teacher ask?", "מה המורה ביקשה?", "To spend a day without phones", "לבלות יום בלי טלפונים", ["To buy new phones", "To write a story", "To stay at school"], ["לקנות טלפונים חדשים", "לכתוב סיפור", "להישאר בבית הספר"], "כתוב 'one day without phones'."), q("What did the writer do in the afternoon?", "מה הכותב עשה אחר הצהריים?", "Rode his bike", "רכב על האופניים", ["Watched TV", "Slept", "Played a game"], ["צפה בטלוויזיה", "ישן", "שיחק משחק"], "כתוב 'I rode my bike'.")],
    ),
    R(
      "The Shopping List (רשימת הקניות)",
      "My mother gave me a shopping list and some money. I had to buy bread, milk, eggs and a bag of rice. At the shop I lost the list, so I tried to remember everything. I came home with bread, milk and eggs, but I forgot the rice.",
      "אמא נתנה לי רשימת קניות וקצת כסף. הייתי צריך לקנות לחם, חלב, ביצים ושקית אורז. בחנות איבדתי את הרשימה, אז ניסיתי לזכור הכול. חזרתי הביתה עם לחם, חלב וביצים, אבל שכחתי את האורז.",
      [g("list", "noun", "דף עם דברים שצריך לקנות", "She gave me a shopping list.", "רשימה"), g("rice", "noun", "גרגירים לבנים שאוכלים", "I forgot the rice.", "אורז")],
      [q("What did the writer lose?", "מה הכותב איבד?", "The list", "את הרשימה", ["The money", "His bag", "His phone"], ["את הכסף", "את התיק שלו", "את הטלפון שלו"], "כתוב 'I lost the list'."), q("What did he forget to buy?", "מה הוא שכח לקנות?", "Rice", "אורז", ["Milk", "Eggs", "Bread"], ["חלב", "ביצים", "לחם"], "כתוב 'I forgot the rice'.")],
    ),
    R(
      "A Walk to School (הליכה לבית הספר)",
      "I live near my school, so I walk every morning. On the way I pass a shop, a small park and an old tree. I like to say good morning to the old man who sits on the bench. He always waves and says, \"Have a good day, young man.\"",
      "אני גר קרוב לבית הספר, אז אני הולך ברגל כל בוקר. בדרך אני עובר חנות, פארק קטן ועץ ישן. אני אוהב להגיד בוקר טוב לזקן שיושב על הספסל. הוא תמיד מנופף ואומר, \"שיהיה לך יום טוב, בחור צעיר.\"",
      [g("bench", "noun", "מושב ארוך בחוץ", "The old man sits on the bench.", "ספסל"), g("wave", "verb", "להזיז יד לשלום", "He always waves.", "לנופף")],
      [q("How does the writer go to school?", "איך הכותב הולך לבית הספר?", "He walks", "הוא הולך ברגל", ["By bus", "By bike", "By car"], ["באוטובוס", "באופניים", "באוטו"], "כתוב 'I walk every morning'."), q("What does the old man say?", "מה הזקן אומר?", "Have a good day", "שיהיה לך יום טוב", ["Hurry up", "Go home", "Come here"], ["תמהר", "לך הביתה", "בוא הנה"], "כתוב 'Have a good day, young man'.")],
    ),
    R(
      "The New Neighbours (השכנים החדשים)",
      "A new family moved into the apartment above ours. They have two children, a girl of ten and a boy of five. Yesterday my mother made a cake and took it to them. They were very happy, and now the children play with my little sister every afternoon.",
      "משפחה חדשה עברה לדירה שמעלינו. יש להם שני ילדים, ילדה בת עשר וילד בן חמש. אתמול אמא שלי הכינה עוגה והביאה להם. הם שמחו מאוד, ועכשיו הילדים משחקים עם אחותי הקטנה בכל אחר צהריים.",
      [g("apartment", "noun", "בית בתוך בניין", "They moved into the apartment above.", "דירה"), g("above", "preposition", "מעל", "They live above us.", "מעל")],
      [q("What did Mom take to the new family?", "מה אמא הביאה למשפחה החדשה?", "A cake", "עוגה", ["A plant", "A book", "Some bread"], ["צמח", "ספר", "קצת לחם"], "כתוב 'made a cake and took it to them'."), q("How old is the girl?", "בת כמה הילדה?", "Ten", "עשר", ["Five", "Fifteen", "Two"], ["חמש", "חמש עשרה", "שתיים"], "כתוב 'a girl of ten'.")],
    ),
    R(
      "A Present for Dad (מתנה לאבא)",
      "Dad's birthday was last Sunday, and I did not have much money. I looked for a gift for two days. In the end I made him a photo frame from paper and put a picture of us inside. He put it on his desk at work, and he shows it to everybody.",
      "יום ההולדת של אבא היה ביום ראשון שעבר, ולא היה לי הרבה כסף. חיפשתי מתנה יומיים. בסוף הכנתי לו מסגרת לתמונה מנייר ושמתי בפנים תמונה שלנו. הוא שם אותה על השולחן בעבודה, והוא מראה אותה לכולם.",
      [g("frame", "noun", "מסגרת סביב תמונה", "I made him a photo frame.", "מסגרת"), g("gift", "noun", "מתנה", "I looked for a gift for two days.", "מתנה")],
      [q("What did the writer make for Dad?", "מה הכותב הכין לאבא?", "A photo frame", "מסגרת לתמונה", ["A cake", "A card", "A shirt"], ["עוגה", "כרטיס ברכה", "חולצה"], "כתוב 'I made him a photo frame'."), q("Where did Dad put the gift?", "איפה אבא שם את המתנה?", "On his desk at work", "על השולחן בעבודה", ["On the fridge", "In his car", "In a box"], ["על המקרר", "באוטו שלו", "בקופסה"], "כתוב 'on his desk at work'.")],
    ),
    R(
      "The Lost Kitten (החתולה האבודה)",
      "On Tuesday night I heard a small sound outside my window. I went out and found a kitten under a car. It was cold and hungry, so I gave it some milk. Now it lives with us, and my little sister calls it Pepper.",
      "בלילה של יום שלישי שמעתי קול קטן מחוץ לחלון. יצאתי ומצאתי חתלתול מתחת למכונית. הוא היה קר ורעב, אז נתתי לו קצת חלב. עכשיו הוא גר אצלנו, ואחותי הקטנה קוראת לו פלפל.",
      [g("kitten", "noun", "חתול קטן מאוד", "I found a kitten under a car.", "חתלתול"), g("sound", "noun", "מה ששומעים", "I heard a small sound.", "קול")],
      [q("Where was the kitten?", "איפה היה החתלתול?", "Under a car", "מתחת למכונית", ["In a tree", "In a box", "On the roof"], ["על עץ", "בקופסה", "על הגג"], "כתוב 'under a car'."), q("What did the writer give it?", "מה הכותב נתן לו?", "Some milk", "קצת חלב", ["Some fish", "A bath", "A toy"], ["קצת דג", "אמבטיה", "צעצוע"], "כתוב 'I gave it some milk'.")],
    ),
    R(
      "Cleaning My Room (מנקים את החדר)",
      "My room was so messy that I could not find my shoes. On Saturday I decided to clean it. I put the clothes in the closet, the books on the shelf and the toys in a big box. It took three hours, but now I can see the floor again.",
      "החדר שלי היה כל כך מבולגן שלא מצאתי את הנעליים שלי. בשבת החלטתי לנקות אותו. שמתי את הבגדים בארון, את הספרים על המדף ואת הצעצועים בקופסה גדולה. זה לקח שלוש שעות, אבל עכשיו אני רואה שוב את הרצפה.",
      [g("messy", "adjective", "לא מסודר", "My room was so messy.", "מבולגן"), g("shelf", "noun", "לוח לספרים על הקיר", "I put the books on the shelf.", "מדף")],
      [q("Why did the writer clean the room?", "למה הכותב ניקה את החדר?", "It was too messy", "הוא היה מבולגן מדי", ["Guests were coming", "Mom asked", "He was bored"], ["אורחים באו", "אמא ביקשה", "הוא השתעמם"], "כתוב 'so messy that I could not find my shoes'."), q("Where did the toys go?", "לאן הצעצועים הלכו?", "In a big box", "בקופסה גדולה", ["On the shelf", "In the closet", "Under the bed"], ["על המדף", "בארון", "מתחת למיטה"], "כתוב 'the toys in a big box'.")],
    ),
    R(
      "Helping Grandma with Her Phone (עוזרים לסבתא עם הטלפון)",
      "My grandmother just got a new phone, and she does not know how to use it. Every Sunday I sit with her and show her one thing. Last week I taught her how to send a message. Now she writes to me every night, and her messages are long and full of hearts.",
      "סבתא שלי קיבלה טלפון חדש, והיא לא יודעת איך להשתמש בו. בכל יום ראשון אני יושב איתה ומראה לה דבר אחד. בשבוע שעבר לימדתי אותה לשלוח הודעה. עכשיו היא כותבת לי כל לילה, וההודעות שלה ארוכות ומלאות לבבות.",
      [g("teach", "verb", "לעזור למישהו ללמוד", "I taught her how to send a message.", "ללמד"), g("heart", "noun", "צורה אדומה שמסמלת אהבה", "Her messages are full of hearts.", "לב")],
      [q("When does the writer help Grandma?", "מתי הכותב עוזר לסבתא?", "Every Sunday", "בכל יום ראשון", ["Every night", "Every morning", "Once a year"], ["כל לילה", "כל בוקר", "פעם בשנה"], "כתוב 'Every Sunday'."), q("What did he teach her last week?", "מה הוא לימד אותה בשבוע שעבר?", "How to send a message", "איך לשלוח הודעה", ["How to take a photo", "How to call", "How to play a game"], ["איך לצלם", "איך להתקשר", "איך לשחק משחק"], "כתוב 'how to send a message'.")],
    ),
    R(
      "A Rainy Walk Home (הליכה גשומה הביתה)",
      "It started to rain when I left school, and I did not have an umbrella. By the time I got to the corner, my shoes were wet and my bag was heavy. My neighbour saw me and let me stand under her big umbrella. We walked home together and talked about our week.",
      "התחיל גשם כשיצאתי מבית הספר, ולא הייתה לי מטרייה. עד שהגעתי לפינה, הנעליים שלי היו רטובות והתיק כבד. השכנה שלי ראתה אותי והסכימה שאעמוד מתחת למטרייה הגדולה שלה. הלכנו הביתה ביחד ודיברנו על השבוע שלנו.",
      [g("wet", "adjective", "מלא מים", "My shoes were wet.", "רטוב"), g("corner", "noun", "המקום שבו שני רחובות נפגשים", "I got to the corner.", "פינה")],
      [q("Why were the writer's shoes wet?", "למה הנעליים של הכותב היו רטובות?", "It was raining and he had no umbrella", "ירד גשם ולא הייתה לו מטרייה", ["He fell in a river", "He washed them", "He walked in the sea"], ["הוא נפל לנהר", "הוא שטף אותן", "הוא הלך בים"], "כתוב 'did not have an umbrella'."), q("Who helped the writer?", "מי עזרה לכותב?", "A neighbour", "שכנה", ["A teacher", "His sister", "A taxi driver"], ["מורה", "אחותו", "נהג מונית"], "כתוב 'My neighbour saw me'.")],
    ),
    R(
      "Hot Chocolate on a Cold Day (שוקו חם ביום קר)",
      "Yesterday was the coldest day of the year, and I came home with red cheeks. My mother was waiting with a big cup of hot chocolate. I held it with both hands and sat next to the heater. For a few minutes, nobody in the house said anything, and it was perfect.",
      "אתמול היה היום הקר ביותר בשנה, וחזרתי הביתה עם לחיים אדומות. אמא שלי חיכתה עם כוס גדולה של שוקו חם. החזקתי אותה בשתי ידיים וישבתי ליד התנור. כמה דקות אף אחד בבית לא אמר כלום, וזה היה מושלם.",
      [g("cheek", "noun", "חלק בפנים ליד האף", "I came home with red cheeks.", "לחי"), g("heater", "noun", "מכשיר שמחמם את החדר", "I sat next to the heater.", "תנור חימום")],
      [q("What was waiting for the writer?", "מה חיכה לכותב?", "A cup of hot chocolate", "כוס שוקו חם", ["A hot soup", "A hot bath", "A warm blanket"], ["מרק חם", "אמבטיה חמה", "שמיכה חמה"], "כתוב 'a big cup of hot chocolate'."), q("What was the house like for a few minutes?", "איך היה הבית כמה דקות?", "Quiet", "שקט", ["Loud", "Dark", "Cold"], ["רועש", "חשוך", "קר"], "כתוב 'nobody in the house said anything'.")],
    ),
  ],
};

// --- LISTENING -------------------------------------------------------------
export const MORE_LISTENINGS18 = {
  A2: [
    L(
      "Hello, this is the book shop. The book you ordered has arrived. It is the one about the history of the sea. You can pick it up at any time this week. If you also want a map, we have a nice one on sale.",
      "שלום, זו חנות הספרים. הספר שהזמנת הגיע. זה הספר על ההיסטוריה של הים. אפשר לבוא לקחת אותו בכל זמן השבוע. אם אתה רוצה גם מפה, יש לנו אחת יפה במבצע.",
      [q("What has arrived?", "מה הגיע?", "The book that was ordered", "הספר שהוזמן", ["A new map", "A magazine", "A letter"], ["מפה חדשה", "מגזין", "מכתב"], "נאמר 'The book you ordered has arrived'."), q("What is on sale?", "מה במבצע?", "A map", "מפה", ["A pen", "A bag", "A game"], ["עט", "תיק", "משחק"], "נאמר 'a nice one on sale'.")],
    ),
    L(
      "Hi, it is Gal. I am at the beach, and the water is wonderful. There are not many people, and the sun is not too hot. Why don't you come and join me? I am by the big rock, and I have a big umbrella.",
      "היי, זה גל. אני בחוף, והמים נהדרים. אין הרבה אנשים, והשמש לא חמה מדי. למה שלא תבוא ותצטרף אליי? אני ליד הסלע הגדול, ויש לי מטרייה גדולה.",
      [q("Where is Gal?", "איפה גל?", "At the beach", "בחוף", ["At the park", "At home", "At school"], ["בפארק", "בבית", "בבית הספר"], "נאמר 'I am at the beach'."), q("What does Gal ask?", "מה גל מבקש?", "To come and join him", "לבוא ולהצטרף אליו", ["To bring food", "To call his mother", "To stay at home"], ["להביא אוכל", "להתקשר לאמא שלו", "להישאר בבית"], "נאמר 'come and join me'.")],
    ),
    L(
      "Welcome to the city tour bus. Please sit down and put on your seat belts. On the left, you will see the old market, and on the right the big mosque and the church. The tour takes ninety minutes, and there is water at the front.",
      "ברוכים הבאים לאוטובוס הסיור בעיר. בבקשה שבו וחגרו חגורות. משמאל תראו את השוק הישן, ומימין את המסגד הגדול ואת הכנסייה. הסיור נמשך תשעים דקות, ויש מים בחזית.",
      [q("How long is the tour?", "כמה זמן הסיור?", "Ninety minutes", "תשעים דקות", ["Nine minutes", "Two days", "One hour"], ["תשע דקות", "יומיים", "שעה"], "נאמר 'ninety minutes'."), q("What should passengers do first?", "מה הנוסעים צריכים לעשות קודם?", "Sit down and put on seat belts", "לשבת ולחגור חגורות", ["Buy a ticket", "Stand at the front", "Take photos"], ["לקנות כרטיס", "לעמוד בחזית", "לצלם"], "נאמר 'sit down and put on your seat belts'.")],
    ),
    L(
      "Hello, this is the vegetable shop. The tomatoes you wanted are finished, but we have very good red peppers. They are fresh from the farm this morning. If you want, we can keep some for you. They cost eight shekels a kilo.",
      "שלום, זו חנות הירקות. העגבניות שרצית נגמרו, אבל יש לנו פלפלים אדומים טובים מאוד. הם טריים מהחווה הבוקר. אם אתה רוצה, אפשר לשמור לך כמה. הם עולים שמונה שקלים לקילו.",
      [q("What is finished?", "מה נגמר?", "The tomatoes", "העגבניות", ["The peppers", "The apples", "The onions"], ["הפלפלים", "התפוחים", "הבצלים"], "נאמר 'The tomatoes you wanted are finished'."), q("How much are the peppers?", "כמה עולים הפלפלים?", "Eight shekels a kilo", "שמונה שקלים לקילו", ["Two shekels", "Eighty shekels", "Five shekels a kilo"], ["שני שקלים", "שמונים שקלים", "חמישה שקלים לקילו"], "נאמר 'eight shekels a kilo'.")],
    ),
    L(
      "Hi, it is Mom. I just talked to the teacher about your marks. She says you are doing much better in math, and she is very pleased. I am so proud of you. Tonight we will go out for pizza to celebrate.",
      "היי, זו אמא. הרגע דיברתי עם המורה על הציונים שלך. היא אומרת שאתה מצליח הרבה יותר במתמטיקה, והיא מרוצה מאוד. אני כל כך גאה בך. הערב נצא לפיצה כדי לחגוג.",
      [q("What did the teacher say?", "מה המורה אמרה?", "He is doing much better in math", "הוא מצליח הרבה יותר במתמטיקה", ["He is late every day", "He needs more homework", "He talks too much"], ["הוא מאחר כל יום", "הוא צריך עוד שיעורי בית", "הוא מדבר יותר מדי"], "נאמר 'doing much better in math'."), q("How will they celebrate?", "איך הם יחגגו?", "Go out for pizza", "ייצאו לפיצה", ["Go to the cinema", "Have a party", "Buy a present"], ["ילכו לקולנוע", "יעשו מסיבה", "יקנו מתנה"], "נאמר 'go out for pizza to celebrate'.")],
    ),
    L(
      "Good evening, ladies and gentlemen. The concert will start in ten minutes. Please find your seats and turn off your phones. There will be a short break after the first hour. You can buy drinks in the hall during the break.",
      "ערב טוב, גבירותי ורבותי. הקונצרט יתחיל בעוד עשר דקות. בבקשה מצאו את המקומות שלכם וכבו את הטלפונים. תהיה הפסקה קצרה אחרי השעה הראשונה. אפשר לקנות משקאות באולם בזמן ההפסקה.",
      [q("When will the concert start?", "מתי הקונצרט יתחיל?", "In ten minutes", "בעוד עשר דקות", ["In one hour", "Tomorrow", "In two minutes"], ["בעוד שעה", "מחר", "בעוד שתי דקות"], "נאמר 'in ten minutes'."), q("When is the break?", "מתי ההפסקה?", "After the first hour", "אחרי השעה הראשונה", ["Before the music", "At the end", "Never"], ["לפני המוזיקה", "בסוף", "אף פעם"], "נאמר 'after the first hour'.")],
    ),
    L(
      "Hello, this is Danny from number four. My water is running into the kitchen, and I think something in the wall is broken. Do you know a good man to call at this time of night? I do not want to wake up the building, but I need some help.",
      "שלום, כאן דני ממספר ארבע. מים זורמים אליי למטבח, ואני חושב שמשהו בקיר שבור. אתה מכיר איש טוב להתקשר אליו בשעה כזאת בלילה? אני לא רוצה להעיר את הבניין, אבל אני צריך עזרה.",
      [q("What is Danny's problem?", "מה הבעיה של דני?", "Water is running into his kitchen", "מים זורמים למטבח שלו", ["His lights are off", "His door is broken", "His phone is lost"], ["האורות שלו כבויים", "הדלת שלו שבורה", "הטלפון שלו אבד"], "נאמר 'water is running into the kitchen'."), q("Why does he not want to call everyone?", "למה הוא לא רוצה להעיר את כולם?", "It is the middle of the night", "זה באמצע הלילה", ["He is shy", "It is too far", "He has no number"], ["הוא ביישן", "זה רחוק מדי", "אין לו מספר"], "נאמר 'at this time of night... wake up the building'.")],
    ),
    L(
      "Hi, it is Noga. I am so excited. My uncle gave me tickets to the football match on Saturday, and I can bring a friend. It is the big game between the two best teams. Do you want to come with me? Please say yes!",
      "היי, זאת נוגה. אני כל כך נרגשת. הדוד שלי נתן לי כרטיסים למשחק הכדורגל בשבת, ואני יכולה להביא חבר. זה המשחק הגדול בין שתי הקבוצות הטובות ביותר. אתה רוצה לבוא איתי? בבקשה תגיד כן!",
      [q("What did Noga get?", "מה נוגה קיבלה?", "Tickets to a football match", "כרטיסים למשחק כדורגל", ["A new ball", "A football shirt", "A free trip"], ["כדור חדש", "חולצת כדורגל", "טיול חינם"], "נאמר 'tickets to the football match'."), q("Who gave them to her?", "מי נתן לה אותם?", "Her uncle", "הדוד שלה", ["Her father", "Her teacher", "A friend"], ["אבא שלה", "המורה שלה", "חבר"], "נאמר 'My uncle gave me tickets'.")],
    ),
    L(
      "This is a message from the city. Next week we are going to clean the beach. If you want to help, come on Friday at eight in the morning. We will give you gloves, bags and water. All the children who help will get a free ice cream.",
      "זו הודעה מהעירייה. בשבוע הבא ננקה את החוף. אם אתם רוצים לעזור, בואו ביום שישי בשמונה בבוקר. נתן לכם כפפות, שקיות ומים. כל הילדים שיעזרו יקבלו גלידה חינם.",
      [q("When will they clean the beach?", "מתי הם ינקו את החוף?", "On Friday at eight", "ביום שישי בשמונה", ["On Monday", "On Sunday evening", "On Friday at noon"], ["ביום שני", "ביום ראשון בערב", "ביום שישי בצהריים"], "נאמר 'on Friday at eight in the morning'."), q("What will the helping children get?", "מה הילדים שיעזרו יקבלו?", "A free ice cream", "גלידה חינם", ["A hat", "A book", "A shirt"], ["כובע", "ספר", "חולצה"], "נאמר 'a free ice cream'.")],
    ),
    L(
      "Hi, this is Tamir. I am calling because I found your phone on the bus yesterday. The screen is broken, but it still works. I am going to be at the bus station tomorrow at five. If you come there, I can give it back to you.",
      "היי, זה תמיר. אני מתקשר כי מצאתי את הטלפון שלך באוטובוס אתמול. המסך שבור, אבל הוא עדיין עובד. אני אהיה מחר בחמש בתחנת האוטובוסים. אם תבוא לשם, אוכל להחזיר לך אותו.",
      [q("Where did Tamir find the phone?", "איפה תמיר מצא את הטלפון?", "On the bus", "באוטובוס", ["At school", "At the beach", "In the shop"], ["בבית הספר", "בחוף", "בחנות"], "נאמר 'on the bus yesterday'."), q("What is wrong with the phone?", "מה לא בסדר בטלפון?", "The screen is broken", "המסך שבור", ["It is wet", "It is very old", "It is dead"], ["הוא רטוב", "הוא ישן מאוד", "הוא כבוי"], "נאמר 'The screen is broken'.")],
    ),
    L(
      "Welcome to the art class. Today we will draw a bowl of fruit. Please sit in a circle around the table. Use your pencil first, and then add color. Do not worry if your picture does not look like mine. Every drawing is different, and that is good.",
      "ברוכים הבאים לשיעור האמנות. היום נצייר קערת פירות. בבקשה שבו במעגל סביב השולחן. השתמשו קודם בעיפרון, ואז הוסיפו צבע. אל תדאגו אם התמונה שלכם לא נראית כמו שלי. כל ציור שונה, וזה טוב.",
      [q("What will the class draw?", "מה הכיתה תצייר?", "A bowl of fruit", "קערת פירות", ["A face", "A house", "A tree"], ["פנים", "בית", "עץ"], "נאמר 'a bowl of fruit'."), q("What should the students use first?", "במה התלמידים צריכים להשתמש קודם?", "A pencil", "עיפרון", ["Paint", "Glue", "Scissors"], ["צבע", "דבק", "מספריים"], "נאמר 'Use your pencil first'.")],
    ),
    L(
      "Hello, this is the train company. Because of a problem on the line, all trains to the north will leave from platform eight today. They will leave ten minutes later than usual. We are sorry for the change. Please look at the screen for more news.",
      "שלום, זו חברת הרכבות. בגלל בעיה בקו, כל הרכבות לצפון ייצאו היום מרציף שמונה. הן ייצאו עשר דקות מאוחר מהרגיל. אנחנו מצטערים על השינוי. בבקשה הסתכלו על המסך לעוד חדשות.",
      [q("Which platform will the trains leave from?", "מאיזה רציף הרכבות ייצאו?", "Platform eight", "רציף שמונה", ["Platform two", "Platform eighteen", "Platform one"], ["רציף שתיים", "רציף שמונה עשרה", "רציף אחד"], "נאמר 'platform eight'."), q("How much later than usual?", "כמה מאוחר מהרגיל?", "Ten minutes", "עשר דקות", ["One hour", "Two minutes", "Half a day"], ["שעה", "שתי דקות", "חצי יום"], "נאמר 'ten minutes later than usual'.")],
    ),
    L(
      "Hi, it is Yoni. I just got home from the dentist, and my mouth feels strange. I cannot drink or eat anything for two hours. Please do not laugh when I speak, because I sound funny. I will call you again this evening.",
      "היי, זה יוני. הרגע חזרתי הביתה מרופא השיניים, והפה שלי מרגיש מוזר. אני לא יכול לשתות או לאכול כלום שעתיים. בבקשה אל תצחק כשאני מדבר, כי אני נשמע מצחיק. אתקשר אליך שוב הערב.",
      [q("Where was Yoni?", "איפה יוני היה?", "At the dentist", "אצל רופא השיניים", ["At school", "At the shop", "At the beach"], ["בבית הספר", "בחנות", "בחוף"], "נאמר 'just got home from the dentist'."), q("How long can he not eat or drink?", "כמה זמן הוא לא יכול לאכול או לשתות?", "Two hours", "שעתיים", ["One day", "Ten minutes", "A week"], ["יום", "עשר דקות", "שבוע"], "נאמר 'for two hours'.")],
    ),
    L(
      "Good morning, everyone. Today in our shop, all the vegetables are half price until noon. We also have free bread with any milk you buy. The shop is open until nine tonight. Please remember to bring your shopping bags.",
      "בוקר טוב, לכולם. היום בחנות שלנו, כל הירקות במחצית המחיר עד הצהריים. יש לנו גם לחם חינם עם כל חלב שתקנו. החנות פתוחה עד תשע הערב. בבקשה זכרו להביא את שקיות הקניות.",
      [q("What is half price?", "מה במחצית המחיר?", "All the vegetables", "כל הירקות", ["All the milk", "All the bread", "The meat"], ["כל החלב", "כל הלחם", "הבשר"], "נאמר 'all the vegetables are half price'."), q("What do you get with milk?", "מה מקבלים עם חלב?", "Free bread", "לחם חינם", ["Free cheese", "Free eggs", "A free bag"], ["גבינה חינם", "ביצים חינם", "שקית חינם"], "נאמר 'free bread with any milk'.")],
    ),
    L(
      "Hi, it is your cousin Lior. We are all at Grandma's house, and we are making a big surprise for her birthday. We need your help with the cake. Please come before five and bring some candles. Do not tell Grandma, because it is a secret!",
      "היי, זה בן הדוד שלך ליאור. כולנו בבית של סבתא, ואנחנו מכינים לה הפתעה גדולה ליום ההולדת. אנחנו צריכים עזרה עם העוגה. בבקשה בוא לפני חמש והבא כמה נרות. אל תגיד לסבתא, כי זה סוד!",
      [q("What is the surprise for?", "בשביל מה ההפתעה?", "Grandma's birthday", "יום ההולדת של סבתא", ["A wedding", "A holiday", "A new house"], ["חתונה", "חג", "בית חדש"], "נאמר 'surprise for her birthday'."), q("What should the cousin bring?", "מה בן הדוד צריך להביא?", "Candles", "נרות", ["Flowers", "A present", "Music"], ["פרחים", "מתנה", "מוזיקה"], "נאמר 'bring some candles'.")],
    ),
    L(
      "Hello, passengers. This is a short message from the driver. The road ahead is closed because of a small accident. We will take another road, and it will add about twenty minutes to the trip. Please stay in your seats. Thank you for waiting.",
      "שלום, נוסעים. זו הודעה קצרה מהנהג. הכביש שלפנינו סגור בגלל תאונה קטנה. ניסע בכביש אחר, וזה יוסיף בערך עשרים דקות לנסיעה. בבקשה הישארו במושבים. תודה על ההמתנה.",
      [q("Why is the road closed?", "למה הכביש סגור?", "Because of a small accident", "בגלל תאונה קטנה", ["Because of a storm", "For a market", "For road work"], ["בגלל סערה", "בגלל שוק", "בגלל עבודות כביש"], "נאמר 'because of a small accident'."), q("How much time will it add?", "כמה זמן זה יוסיף?", "About twenty minutes", "בערך עשרים דקות", ["Two hours", "One minute", "A whole day"], ["שעתיים", "דקה", "יום שלם"], "נאמר 'about twenty minutes'.")],
    ),
    L(
      "Hi, this is Ofer from the football club. Next year we are starting a new team for boys and girls aged eight and nine. Practice will be on Tuesday and Thursday at four. It costs one hundred shekels a month. If you are interested, call me or come to the field.",
      "היי, זה עופר ממועדון הכדורגל. בשנה הבאה אנחנו פותחים קבוצה חדשה לילדים בני שמונה ותשע. האימונים יהיו ביום שלישי וחמישי בארבע. זה עולה מאה שקלים בחודש. אם זה מעניין אתכם, התקשרו אליי או בואו למגרש.",
      [q("Who is the new team for?", "בשביל מי הקבוצה החדשה?", "Boys and girls aged eight and nine", "בנים ובנות בני שמונה ותשע", ["Teenagers", "Old people", "Girls only"], ["בני נוער", "אנשים מבוגרים", "בנות בלבד"], "נאמר 'boys and girls aged eight and nine'."), q("How much does it cost?", "כמה זה עולה?", "A hundred shekels a month", "מאה שקלים בחודש", ["Ten shekels", "Five hundred shekels", "It is free"], ["עשרה שקלים", "חמש מאות שקלים", "זה חינם"], "נאמר 'one hundred shekels a month'.")],
    ),
    L(
      "Hello, this is the museum. The picture you asked about was painted a long time ago by a famous man. It shows a woman by a window and a cat on a chair. It is on the first floor, in room four. The museum is open until six.",
      "שלום, זה המוזיאון. התמונה ששאלת עליה צוירה לפני הרבה זמן על ידי איש מפורסם. היא מראה אישה ליד חלון וחתול על כיסא. היא בקומה הראשונה, בחדר ארבע. המוזיאון פתוח עד שש.",
      [q("What does the picture show?", "מה התמונה מראה?", "A woman by a window and a cat", "אישה ליד חלון וחתול", ["A boat on the sea", "A boy and a horse", "A king"], ["סירה בים", "ילד וסוס", "מלך"], "נאמר 'a woman by a window and a cat on a chair'."), q("Where is the picture?", "איפה התמונה?", "On the first floor, in room four", "בקומה הראשונה, בחדר ארבע", ["On the roof", "In the cafe", "In the yard"], ["על הגג", "בבית הקפה", "בחצר"], "נאמר 'on the first floor, in room four'.")],
    ),
    L(
      "Hi, it is Dana. I have a problem. I put my keys in my bag, and now they are gone. I looked everywhere, and I am already late for work. Do you have another key to my apartment? Please call me as soon as you can.",
      "היי, זאת דנה. יש לי בעיה. שמתי את המפתחות בתיק, ועכשיו הם נעלמו. חיפשתי בכל מקום, ואני כבר מאחרת לעבודה. יש לך מפתח נוסף לדירה שלי? בבקשה התקשר אליי ברגע שתוכל.",
      [q("What is the problem?", "מה הבעיה?", "She lost her keys", "היא איבדה את המפתחות", ["Her car is old", "Her phone is lost", "She missed a train"], ["האוטו שלה ישן", "הטלפון שלה אבד", "היא פספסה רכבת"], "נאמר 'now they are gone'."), q("What does she ask for?", "מה היא מבקשת?", "Another key", "מפתח נוסף", ["A taxi", "Some money", "A ride"], ["מונית", "קצת כסף", "הסעה"], "נאמר 'another key to my apartment'.")],
    ),
    L(
      "Welcome to the museum shop. All books are half price today. We also have small models and games for children. If you spend more than one hundred shekels, you get a free bag. We close at five, so please do not take too long.",
      "ברוכים הבאים לחנות המוזיאון. כל הספרים במחצית המחיר היום. יש לנו גם דגמים קטנים ומשחקים לילדים. אם תוציאו יותר ממאה שקלים, תקבלו שקית חינם. אנחנו נסגרים בחמש, אז בבקשה אל תאריכו.",
      [q("How much are the books today?", "כמה עולים הספרים היום?", "Half price", "מחצית המחיר", ["The same price", "Double the price", "Free"], ["אותו מחיר", "פי שניים", "חינם"], "נאמר 'half price today'."), q("When do you get a free bag?", "מתי מקבלים שקית חינם?", "When you spend more than a hundred", "כשמוציאים יותר ממאה", ["When you buy a game", "On Sunday only", "When you ask"], ["כשקונים משחק", "רק ביום ראשון", "כשמבקשים"], "נאמר 'more than one hundred shekels'.")],
    ),
    L(
      "Hi, it is Maya. My train stopped between two stations, and we have not moved for twenty minutes. The driver says we will go again soon. I am going to be late for the test, so can you tell the teacher? Thank you, and see you later.",
      "היי, זאת מאיה. הרכבת שלי עצרה בין שתי תחנות, ולא זזנו עשרים דקות. הנהג אומר שניסע שוב בקרוב. אני הולכת לאחר למבחן, אז אתה יכול להגיד למורה? תודה, ונתראה אחר כך.",
      [q("Where is Maya?", "איפה מאיה?", "On a train", "ברכבת", ["On a bus", "At school", "In a taxi"], ["באוטובוס", "בבית הספר", "במונית"], "נאמר 'My train stopped between two stations'."), q("What does she ask her friend to do?", "מה היא מבקשת מהחבר לעשות?", "Tell the teacher", "להגיד למורה", ["Take her test", "Call her mother", "Wait outside"], ["לעשות את המבחן שלה", "להתקשר לאמא שלה", "לחכות בחוץ"], "נאמר 'can you tell the teacher'.")],
    ),
    L(
      "Hello, this is the dentist. I want to remind you about your appointment on Wednesday at nine. Please do not eat anything for one hour before you come. If you cannot come, please tell us a day before. Have a good day.",
      "שלום, זה רופא השיניים. אני רוצה להזכיר לך את התור שלך ביום רביעי בתשע. בבקשה אל תאכל כלום שעה לפני שאתה בא. אם אתה לא יכול לבוא, בבקשה תגיד לנו יום לפני. שיהיה לך יום טוב.",
      [q("When is the appointment?", "מתי התור?", "On Wednesday at nine", "ביום רביעי בתשע", ["On Monday at nine", "On Friday at ten", "On Wednesday at six"], ["ביום שני בתשע", "ביום שישי בעשר", "ביום רביעי בשש"], "נאמר 'on Wednesday at nine'."), q("What should the patient not do?", "מה המטופל לא צריך לעשות?", "Eat for one hour before", "לאכול שעה לפני", ["Take a taxi", "Bring a friend", "Wear a hat"], ["לקחת מונית", "להביא חבר", "ללבוש כובע"], "נאמר 'do not eat anything for one hour'.")],
    ),
    L(
      "Hi, it is Sharon. I want to invite you to my house on Friday night. We will make a big dinner with fish, salad and rice. After that we can play board games or watch a film. You can sleep over if you want. Please tell me by tomorrow.",
      "היי, זאת שרון. אני רוצה להזמין אותך לבית שלי בליל שישי. נכין ארוחת ערב גדולה עם דג, סלט ואורז. אחר כך נוכל לשחק משחקי קופסה או לראות סרט. אפשר גם להישאר לישון. בבקשה תגיד לי עד מחר.",
      [q("What will they eat?", "מה הם יאכלו?", "Fish, salad and rice", "דג, סלט ואורז", ["Pizza", "Soup", "Meat and potatoes"], ["פיצה", "מרק", "בשר ותפוחי אדמה"], "נאמר 'fish, salad and rice'."), q("What can the friend do if he wants?", "מה החבר יכול לעשות אם הוא רוצה?", "Sleep over", "להישאר לישון", ["Cook", "Stay a week", "Bring his dog"], ["לבשל", "להישאר שבוע", "להביא את הכלב שלו"], "נאמר 'sleep over if you want'.")],
    ),
    L(
      "Attention, please. A small boy with a red jacket is looking for his mother. He is about five years old, and his name is Adam. He is now at the information desk, near the main door. If you are his mother, please come at once.",
      "לתשומת לבכם, בבקשה. ילד קטן עם ז'קט אדום מחפש את אמא שלו. הוא בן חמש בערך, וקוראים לו אדם. הוא עכשיו בדלפק המידע, ליד הדלת הראשית. אם את אמא שלו, בבקשה בואי מיד.",
      [q("What color is the boy's jacket?", "באיזה צבע הז'קט של הילד?", "Red", "אדום", ["Blue", "Green", "Black"], ["כחול", "ירוק", "שחור"], "נאמר 'a red jacket'."), q("Where is the boy now?", "איפה הילד עכשיו?", "At the information desk", "בדלפק המידע", ["At the door", "In the cafe", "In a shop"], ["ליד הדלת", "בבית הקפה", "בחנות"], "נאמר 'at the information desk'.")],
    ),
    L(
      "Hi, this is Dad. I am at the gas station, and I cannot find my wallet. I think I left it at home. Could you check if it is on the kitchen table? If it is, please bring it to me. I am at the station near the bridge.",
      "היי, זה אבא. אני בתחנת הדלק, ואני לא מוצא את הארנק שלי. אני חושב ששכחתי אותו בבית. תוכל לבדוק אם הוא על שולחן המטבח? אם כן, בבקשה הבא אותו אליי. אני בתחנה ליד הגשר.",
      [q("What has Dad lost?", "מה אבא איבד?", "His wallet", "את הארנק שלו", ["His keys", "His phone", "His coat"], ["את המפתחות שלו", "את הטלפון שלו", "את המעיל שלו"], "נאמר 'I cannot find my wallet'."), q("Where should the child look?", "איפה הילד צריך לחפש?", "On the kitchen table", "על שולחן המטבח", ["In the car", "In the bedroom", "In the garden"], ["באוטו", "בחדר השינה", "בגינה"], "נאמר 'on the kitchen table'.")],
    ),
    L(
      "Good afternoon. This is the hospital. Your grandfather is feeling better, and he can go home tomorrow morning. He needs to rest for a week and take his medicine. You can come to see him today from three to six. Please bring his glasses.",
      "צהריים טובים. זה בית החולים. סבא שלך מרגיש טוב יותר, והוא יכול ללכת הביתה מחר בבוקר. הוא צריך לנוח שבוע ולקחת את התרופה שלו. אפשר לבוא לראות אותו היום משלוש עד שש. בבקשה הביאו את המשקפיים שלו.",
      [q("When can the grandfather go home?", "מתי הסבא יכול ללכת הביתה?", "Tomorrow morning", "מחר בבוקר", ["Today", "Next week", "Tonight"], ["היום", "בשבוע הבא", "הלילה"], "נאמר 'go home tomorrow morning'."), q("What should the family bring?", "מה המשפחה צריכה להביא?", "His glasses", "את המשקפיים שלו", ["His coat", "Some food", "His phone"], ["את המעיל שלו", "קצת אוכל", "את הטלפון שלו"], "נאמר 'bring his glasses'.")],
    ),
    L(
      "Welcome to the bike path. Please keep to the right and ring your bell when you want to pass. People on foot go first. The path is ten kilometers long, and there are two places with water on the way. Have a safe ride.",
      "ברוכים הבאים לשביל האופניים. בבקשה שמרו על הצד הימני וצלצלו בפעמון כשאתם רוצים לעקוף. אנשים ברגל עוברים ראשונים. אורך השביל עשרה קילומטרים, ויש שני מקומות עם מים בדרך. נסיעה בטוחה.",
      [q("Which side should people on bikes keep to?", "באיזה צד אנשים על אופניים צריכים להישאר?", "The right", "הימני", ["The left", "The middle", "Either side"], ["השמאלי", "האמצע", "כל צד"], "נאמר 'keep to the right'."), q("How long is the path?", "מה אורך השביל?", "Ten kilometers", "עשרה קילומטרים", ["One kilometer", "A hundred kilometers", "Two kilometers"], ["קילומטר אחד", "מאה קילומטרים", "שני קילומטרים"], "נאמר 'ten kilometers long'.")],
    ),
    L(
      "Hi, it is Rotem. I am sorry, but I cannot come to your party on Saturday. My grandmother is ill, and we are going to see her. I bought you a small present, and I will give it to you on Monday. I hope you have a great time.",
      "היי, זאת רותם. אני מצטערת, אבל אני לא יכולה לבוא למסיבה שלך בשבת. סבתא שלי חולה, ואנחנו נוסעים לראות אותה. קניתי לך מתנה קטנה, ואתן לך אותה ביום שני. אני מקווה שתהיה לך מסיבה נהדרת.",
      [q("Why can Rotem not come?", "למה רותם לא יכולה לבוא?", "Her grandmother is ill", "סבתא שלה חולה", ["She has a test", "She is on a trip", "She is busy"], ["יש לה מבחן", "היא בטיול", "היא עסוקה"], "נאמר 'My grandmother is ill'."), q("When will she give the present?", "מתי היא תיתן את המתנה?", "On Monday", "ביום שני", ["On Saturday", "Tomorrow", "Next year"], ["בשבת", "מחר", "בשנה הבאה"], "נאמר 'on Monday'.")],
    ),
    L(
      "Good morning. This is the school office. We want to remind everybody that next Thursday is a short day. The lessons finish at twelve, and the buses will leave at half past twelve. Please make sure that your child has money for the bus.",
      "בוקר טוב. זה משרד בית הספר. אנחנו רוצים להזכיר לכולם שיום חמישי הבא הוא יום קצר. השיעורים מסתיימים בשתים עשרה, והאוטובוסים ייצאו בשתים עשרה וחצי. בבקשה ודאו שלילד שלכם יש כסף לאוטובוס.",
      [q("When do lessons finish next Thursday?", "מתי השיעורים מסתיימים ביום חמישי הבא?", "At twelve", "בשתים עשרה", ["At two", "At one", "At four"], ["בשתיים", "באחת", "בארבע"], "נאמר 'finish at twelve'."), q("What must children have?", "מה לילדים חייב להיות?", "Money for the bus", "כסף לאוטובוס", ["A hat", "A packed lunch", "A letter"], ["כובע", "ארוחת צהריים ארוזה", "מכתב"], "נאמר 'money for the bus'.")],
    ),
    L(
      "Hi, it is Maor. I just finished the book you lent me, and I loved it. The end was a surprise, and I read it twice. Do you have another one by the same writer? I can come and get it on Sunday after school.",
      "היי, זה מאור. הרגע סיימתי את הספר שהשאלת לי, ואהבתי אותו. הסוף היה הפתעה, וקראתי אותו פעמיים. יש לך עוד אחד של אותו סופר? אני יכול לבוא לקחת אותו ביום ראשון אחרי בית הספר.",
      [q("What did Maor think about the book?", "מה מאור חשב על הספר?", "He loved it", "הוא אהב אותו", ["It was boring", "It was too long", "It was too hard"], ["הוא היה משעמם", "הוא היה ארוך מדי", "הוא היה קשה מדי"], "נאמר 'I loved it'."), q("What does Maor ask for?", "מה מאור מבקש?", "Another book by the same writer", "עוד ספר של אותו סופר", ["Some money", "A film", "A new pen"], ["קצת כסף", "סרט", "עט חדש"], "נאמר 'another one by the same writer'.")],
    ),
    L(
      "Hello, this is the bus station. A small black bag was found on the number nine bus this morning. It has a notebook, a blue pen and a water bottle inside. If it is yours, please come to the office at the main gate. We are open until eight.",
      "שלום, זו תחנת האוטובוסים. תיק שחור קטן נמצא באוטובוס מספר תשע הבוקר. יש בו מחברת, עט כחול ובקבוק מים. אם הוא שלך, בבקשה בוא למשרד בשער הראשי. אנחנו פתוחים עד שמונה.",
      [q("What is in the bag?", "מה יש בתיק?", "A notebook, a pen and a bottle", "מחברת, עט ובקבוק", ["A phone and money", "A book and a hat", "Food and keys"], ["טלפון וכסף", "ספר וכובע", "אוכל ומפתחות"], "נאמר 'a notebook, a blue pen and a water bottle'."), q("Until when is the office open?", "עד מתי המשרד פתוח?", "Until eight", "עד שמונה", ["Until noon", "Until four", "All night"], ["עד הצהריים", "עד ארבע", "כל הלילה"], "נאמר 'open until eight'.")],
    ),
    L(
      "Good evening. Welcome to our small hotel. Dinner is served from six to eight in the garden. Tonight there is a barbecue with chicken and vegetables. Tomorrow morning we can plan a trip to the river for you. Please ask at the front desk.",
      "ערב טוב. ברוכים הבאים למלון הקטן שלנו. ארוחת הערב מוגשת משש עד שמונה בגינה. הערב יש מנגל עם עוף וירקות. מחר בבוקר אפשר לארגן לכם טיול לנהר. בבקשה שאלו בדלפק הקבלה.",
      [q("Where is dinner served?", "איפה ארוחת הערב מוגשת?", "In the garden", "בגינה", ["In the room", "On the roof", "At the beach"], ["בחדר", "על הגג", "בחוף"], "נאמר 'in the garden'."), q("What is there tonight?", "מה יש הערב?", "A barbecue", "מנגל", ["A film", "A dance", "A concert"], ["סרט", "ריקוד", "קונצרט"], "נאמר 'a barbecue with chicken and vegetables'.")],
    ),
    L(
      "Hi, it is Shir. I made a big mistake. I wrote the wrong day on the card I sent, and now everybody thinks the party is on Friday. It is really on Saturday. Can you help me call all our friends tonight and tell them the right day?",
      "היי, זאת שיר. עשיתי טעות גדולה. כתבתי את היום הלא נכון בכרטיס ההזמנה, ועכשיו כולם חושבים שהמסיבה ביום שישי. היא באמת בשבת. אתה יכול לעזור לי להתקשר לכל החברים שלנו הערב ולהגיד להם את היום הנכון?",
      [q("What was Shir's mistake?", "מה הייתה הטעות של שיר?", "She wrote the wrong day", "היא כתבה את היום הלא נכון", ["She lost the card", "She forgot the food", "She booked the wrong place"], ["היא איבדה את ההזמנה", "היא שכחה את האוכל", "היא הזמינה את המקום הלא נכון"], "נאמר 'wrote the wrong day on the card I sent'."), q("When is the party really?", "מתי המסיבה באמת?", "On Saturday", "בשבת", ["On Friday", "On Sunday", "On Monday"], ["ביום שישי", "ביום ראשון", "ביום שני"], "נאמר 'It is really on Saturday'.")],
    ),
    L(
      "Welcome to the hospital garden. This is a quiet place for patients and families. Please walk slowly and do not shout. You can sit on the benches and have a drink from the small cafe. The garden closes at dark.",
      "ברוכים הבאים לגינת בית החולים. זה מקום שקט למטופלים ולמשפחות. בבקשה לכו לאט ואל תצעקו. אפשר לשבת על הספסלים ולשתות משהו מבית הקפה הקטן. הגינה נסגרת עם חשכה.",
      [q("What should visitors not do?", "מה מבקרים לא צריכים לעשות?", "Shout", "לצעוק", ["Sit down", "Drink", "Walk"], ["לשבת", "לשתות", "ללכת"], "נאמר 'do not shout'."), q("When does the garden close?", "מתי הגינה נסגרת?", "At dark", "עם חשכה", ["At noon", "At six", "At midnight"], ["בצהריים", "בשש", "בחצות"], "נאמר 'closes at dark'.")],
    ),
    L(
      "Hi, it is Ido. I had a hard day at school today. We had two tests, and then I lost my bag on the way home. A kind woman found it and called my mother. Now I am home, and I just want to eat something and go to bed.",
      "היי, זה עידו. היה לי יום קשה בבית הספר היום. היו לנו שני מבחנים, ואז איבדתי את התיק בדרך הביתה. אישה נחמדה מצאה אותו והתקשרה לאמא שלי. עכשיו אני בבית, ואני רק רוצה לאכול משהו וללכת לישון.",
      [q("How many tests did Ido have?", "כמה מבחנים היו לעידו?", "Two", "שניים", ["One", "Four", "Five"], ["אחד", "ארבעה", "חמישה"], "נאמר 'two tests'."), q("Who found his bag?", "מי מצאה את התיק שלו?", "A kind woman", "אישה נחמדה", ["A teacher", "A friend", "A policeman"], ["מורה", "חבר", "שוטר"], "נאמר 'A kind woman found it'.")],
    ),
    L(
      "Hello, this is the swimming teacher. Next week there is a test for the yellow group. Each child must swim across the pool two times without stopping. Please make sure your child comes with a swimming hat and a towel. Good luck to everyone.",
      "שלום, זה מורה השחייה. בשבוע הבא יש מבחן לקבוצה הצהובה. כל ילד צריך לשחות לרוחב הבריכה פעמיים בלי לעצור. בבקשה ודאו שהילד שלכם בא עם כובע שחייה ומגבת. בהצלחה לכולם.",
      [q("How many times must each child swim across?", "כמה פעמים כל ילד צריך לשחות לרוחב?", "Two times", "פעמיים", ["One time", "Ten times", "Half the pool"], ["פעם אחת", "עשר פעמים", "חצי בריכה"], "נאמר 'across the pool two times'."), q("What must children bring?", "מה ילדים צריכים להביא?", "A swimming hat and a towel", "כובע שחייה ומגבת", ["A ball", "Food", "A game"], ["כדור", "אוכל", "משחק"], "נאמר 'a swimming hat and a towel'.")],
    ),
    L(
      "Good morning, and thank you for calling the cinema. Today we have three films. The funny one starts at four, the adventure at six, and the night film at nine. Children under twelve cannot watch the night film. Tickets cost thirty shekels.",
      "בוקר טוב, ותודה שהתקשרתם לקולנוע. היום יש לנו שלושה סרטים. המצחיק מתחיל בארבע, סרט ההרפתקאות בשש, וסרט הלילה בתשע. ילדים מתחת לגיל שתים עשרה לא יכולים לראות את סרט הלילה. כרטיסים עולים שלושים שקלים.",
      [q("What time is the funny film?", "באיזו שעה הסרט המצחיק?", "At four", "בארבע", ["At six", "At nine", "At noon"], ["בשש", "בתשע", "בצהריים"], "נאמר 'The funny one starts at four'."), q("Who cannot watch the night film?", "מי לא יכול לראות את סרט הלילה?", "Children under twelve", "ילדים מתחת לגיל שתים עשרה", ["Old people", "Teachers", "Everyone"], ["אנשים מבוגרים", "מורים", "כולם"], "נאמר 'Children under twelve cannot watch'.")],
    ),
    L(
      "Hi, it is Mom. I am at the market, and I found some beautiful fish. I am going to make your favourite dinner tonight. Can you go to the shop on the corner and buy some lemons and a bag of potatoes? I will be home in an hour.",
      "היי, זו אמא. אני בשוק, ומצאתי דגים יפים. אני הולכת להכין הערב את ארוחת הערב האהובה עליך. אתה יכול ללכת לחנות בפינה ולקנות כמה לימונים ושקית תפוחי אדמה? אהיה בבית בעוד שעה.",
      [q("What will Mom make tonight?", "מה אמא תכין הערב?", "Fish for dinner", "דג לארוחת ערב", ["Soup", "Chicken", "A cake"], ["מרק", "עוף", "עוגה"], "נאמר 'beautiful fish... your favourite dinner'."), q("What does she want the child to buy?", "מה היא רוצה שהילד יקנה?", "Lemons and potatoes", "לימונים ותפוחי אדמה", ["Bread and milk", "Rice and tomatoes", "Eggs and cheese"], ["לחם וחלב", "אורז ועגבניות", "ביצים וגבינה"], "נאמר 'some lemons and a bag of potatoes'.")],
    ),
    L(
      "Hello, welcome to the office for lost things. Please tell me what you lost, where you lost it and when. We write everything in this book. If we find your thing, we will call you within two days. If we do not, you can come back next week.",
      "שלום, ברוכים הבאים למשרד האבדות. בבקשה ספרו לי מה איבדתם, איפה איבדתם ומתי. אנחנו כותבים הכול בספר הזה. אם נמצא את הדבר שלכם, נתקשר אליכם תוך יומיים. אם לא, אפשר לחזור בשבוע הבא.",
      [q("What does the worker write in the book?", "מה העובד כותב בספר?", "What, where and when you lost something", "מה, איפה ומתי איבדתם משהו", ["Your name only", "Your address only", "Your age"], ["את השם שלכם בלבד", "את הכתובת שלכם בלבד", "את הגיל שלכם"], "נאמר 'what you lost, where you lost it and when'."), q("When will they call if they find it?", "מתי הם יתקשרו אם ימצאו?", "Within two days", "תוך יומיים", ["Within an hour", "In a month", "Never"], ["תוך שעה", "בעוד חודש", "אף פעם"], "נאמר 'within two days'.")],
    ),
    L(
      "Hi, class, this is your teacher with a short message. Tomorrow we have the English test. Please bring two pens and a pencil, and do not forget your glasses if you need them. You can use the first ten minutes to read the questions. Good luck, and sleep well tonight.",
      "היי, כיתה, זו המורה שלכם עם הודעה קצרה. מחר יש לנו את מבחן האנגלית. בבקשה הביאו שני עטים ועיפרון, ואל תשכחו את המשקפיים אם אתם צריכים. אפשר להשתמש בעשר הדקות הראשונות כדי לקרוא את השאלות. בהצלחה, ותישנו טוב הלילה.",
      [q("What is tomorrow?", "מה מחר?", "The English test", "מבחן האנגלית", ["A trip", "A party", "A holiday"], ["טיול", "מסיבה", "חג"], "נאמר 'Tomorrow we have the English test'."), q("What can students do in the first ten minutes?", "מה התלמידים יכולים לעשות בעשר הדקות הראשונות?", "Read the questions", "לקרוא את השאלות", ["Talk to friends", "Eat lunch", "Draw"], ["לדבר עם חברים", "לאכול ארוחת צהריים", "לצייר"], "נאמר 'read the questions'.")],
    ),
    L(
      "Hello, this is the sports center. The football field is closed today because of the rain. All the games are moved to Thursday at the same time. If you cannot come on Thursday, please call us before tomorrow. We are sorry for the change.",
      "שלום, זה מרכז הספורט. מגרש הכדורגל סגור היום בגלל הגשם. כל המשחקים עוברים ליום חמישי באותה שעה. אם אתם לא יכולים לבוא ביום חמישי, בבקשה התקשרו אלינו לפני מחר. אנחנו מצטערים על השינוי.",
      [q("Why is the field closed?", "למה המגרש סגור?", "Because of the rain", "בגלל הגשם", ["Because of a test", "Because of a party", "Because of the heat"], ["בגלל מבחן", "בגלל מסיבה", "בגלל החום"], "נאמר 'closed today because of the rain'."), q("When are the games now?", "מתי המשחקים עכשיו?", "On Thursday", "ביום חמישי", ["Today", "On Sunday", "Next month"], ["היום", "ביום ראשון", "בחודש הבא"], "נאמר 'moved to Thursday'.")],
    ),
  ],
};
