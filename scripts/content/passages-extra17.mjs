// Round 17 of additional Reading and Listening content — B1, batch 1 (30 + 30).
//
// Starts filling the B1 course so a learner meets a hand-written passage each
// day instead of the generated word-of-the-day text. Fully bilingual, two
// questions per item with the right answer first (the generator shuffles the
// options), every explanation quoting the text. Everyday themes: routines,
// home, work, shopping, food. Written from the A1, A2 and B1 word cards;
// `node scripts/check-curated.mjs B1` verifies that the app's gate lets each
// item through.

const Q = ([question, questionHe, options, optionsHe, explanation]) => ({ question, questionHe, options, optionsHe, correctIndex: 0, explanation });
const R = (title, text, textHe, glossary, questions) => ({
  title,
  text,
  textHe,
  glossary: glossary.map(([word, partOfSpeech, definition, example, translation]) => ({ word, partOfSpeech, definition, example, translation })),
  questions: questions.map(Q),
});
const L = (transcript, transcriptHe, questions) => ({ transcript, transcriptHe, questions: questions.map(Q) });

export const MORE_READINGS17 = {
  B1: [
    R(
      "The Early Bus (האוטובוס המוקדם)",
      "Every morning I take the first bus at a quarter to six. At that hour the streets are empty and the driver always greets me with a smile. I used to hate waking up so early, but now I enjoy the quiet. I read a few pages of my book, and by the time I reach work I already feel that the day has started well.",
      "בכל בוקר אני לוקח את האוטובוס הראשון בחמש וארבעים וחמש. בשעה הזאת הרחובות ריקים והנהג תמיד מקבל אותי בחיוך. פעם שנאתי לקום כל כך מוקדם, אבל עכשיו אני נהנה מהשקט. אני קורא כמה עמודים מהספר שלי, וכשאני מגיע לעבודה אני כבר מרגיש שהיום התחיל טוב.",
      [["greet", "verb", "להגיד שלום", "She greets everyone at the door.", "לקבל בברכה"], ["quiet", "noun", "מצב בלי רעש", "I enjoy the quiet.", "שקט"]],
      [["What time does the writer take the bus?", "באיזו שעה הכותב לוקח את האוטובוס?", ["At a quarter to six", "At six thirty", "At noon", "At midnight"], ["בחמש וארבעים וחמש", "בשש וחצי", "בצהריים", "בחצות"], "כתוב 'the first bus at a quarter to six'."], ["How does the writer feel about waking up early now?", "איך הכותב מרגיש עכשיו לגבי קימה מוקדמת?", ["He enjoys the quiet", "He still hates it", "He is afraid", "He is angry"], ["הוא נהנה מהשקט", "הוא עדיין שונא את זה", "הוא מפחד", "הוא כועס"], "כתוב 'now I enjoy the quiet'."]],
    ),
    R(
      "A Messy Kitchen (מטבח מבולגן)",
      "After the party, our kitchen looked like a storm had passed through. There were plates on every table and glasses in the sink. My sister suggested leaving it until the morning, but I knew that would only make the work harder. So we turned on some music and cleaned together. In half an hour everything was done, and we were laughing.",
      "אחרי המסיבה המטבח שלנו נראה כאילו סערה עברה בו. היו צלחות על כל שולחן וכוסות בכיור. אחותי הציעה להשאיר את זה עד הבוקר, אבל ידעתי שזה רק יקשה על העבודה. אז הפעלנו מוזיקה ונקינו ביחד. תוך חצי שעה הכול היה גמור, וצחקנו.",
      [["storm", "noun", "מזג אוויר חזק עם רוח וגשם", "A storm passed through the town.", "סערה"], ["sink", "noun", "מקום לשטוף בו כלים", "The glasses are in the sink.", "כיור"]],
      [["Why did the writer not want to wait until morning?", "למה הכותב לא רצה לחכות עד הבוקר?", ["It would make the work harder", "He was very tired", "The music was too loud", "There was no water"], ["זה יקשה על העבודה", "הוא היה עייף מאוד", "המוזיקה הייתה חזקה מדי", "לא היו מים"], "כתוב 'that would only make the work harder'."], ["How long did the cleaning take?", "כמה זמן לקח הניקיון?", ["Half an hour", "Two hours", "All night", "Five minutes"], ["חצי שעה", "שעתיים", "כל הלילה", "חמש דקות"], "כתוב 'In half an hour everything was done'."]],
    ),
    R(
      "Shopping With a List (קניות עם רשימה)",
      "I never go to the supermarket without a list. Last year I went without one and came home with chocolate, three kinds of cheese and no bread. A list helps me remember what I really need, and it also saves money. I write it on my phone during the week, whenever I notice that something has run out.",
      "אני אף פעם לא הולך לסופרמרקט בלי רשימה. בשנה שעברה הלכתי בלי אחת וחזרתי הביתה עם שוקולד, שלושה סוגי גבינה וללא לחם. רשימה עוזרת לי לזכור מה אני באמת צריך, והיא גם חוסכת כסף. אני כותב אותה בטלפון במהלך השבוע, בכל פעם שאני שם לב שמשהו נגמר.",
      [["list", "noun", "דברים כתובים בשורות", "I wrote a list of things to buy.", "רשימה"], ["notice", "verb", "לראות ולשים לב", "I notice that the milk has run out.", "לשים לב"]],
      [["What happened when the writer went without a list?", "מה קרה כשהכותב הלך בלי רשימה?", ["He forgot to buy bread", "He bought too much bread", "He lost his money", "He did not go in"], ["הוא שכח לקנות לחם", "הוא קנה יותר מדי לחם", "הוא איבד את הכסף", "הוא לא נכנס"], "כתוב 'came home with chocolate... and no bread'."], ["Where does the writer keep his list?", "איפה הכותב שומר את הרשימה?", ["On his phone", "On the fridge", "In his bag", "In a book"], ["בטלפון שלו", "על המקרר", "בתיק שלו", "בספר"], "כתוב 'I write it on my phone'."]],
    ),
    R(
      "The Broken Phone (הטלפון השבור)",
      "On Monday I dropped my phone on the stairs, and the screen broke into many small pieces. At first I was upset, but then I noticed something strange. For two days I had no messages, no news and no pictures to look at. I talked more with my family and slept better. When the new phone arrived, I decided to use it less.",
      "ביום שני הפלתי את הטלפון שלי במדרגות, והמסך נשבר להרבה חתיכות קטנות. בהתחלה הייתי נסער, אבל אז שמתי לב למשהו מוזר. במשך יומיים לא היו לי הודעות, חדשות או תמונות להסתכל עליהן. דיברתי יותר עם המשפחה שלי וישנתי טוב יותר. כשהטלפון החדש הגיע, החלטתי להשתמש בו פחות.",
      [["screen", "noun", "החלק של הטלפון שמסתכלים עליו", "The screen is broken.", "מסך"], ["upset", "adjective", "עצוב וכועס", "I was upset about the news.", "נסער"]],
      [["What did the writer do with his time without a phone?", "מה הכותב עשה בזמנו בלי טלפון?", ["Talked more with his family", "Went on a trip", "Worked more", "Watched TV all day"], ["דיבר יותר עם המשפחה שלו", "יצא לטיול", "עבד יותר", "צפה בטלוויזיה כל היום"], "כתוב 'I talked more with my family'."], ["What did he decide at the end?", "מה הוא החליט בסוף?", ["To use the phone less", "To buy two phones", "To stop talking", "To sell the phone"], ["להשתמש בטלפון פחות", "לקנות שני טלפונים", "להפסיק לדבר", "למכור את הטלפון"], "כתוב 'I decided to use it less'."]],
    ),
    R(
      "Making Bread at Home (אפיית לחם בבית)",
      "Last winter I started making bread at home. The first loaf was as hard as a rock, and my husband laughed when he tried to cut it. But I did not give up. I read about the right amount of water and learned to wait patiently while the dough rises. Now our whole house smells wonderful on Saturday mornings.",
      "בחורף שעבר התחלתי לאפות לחם בבית. הכיכר הראשונה הייתה קשה כמו סלע, והבעל שלי צחק כשניסה לחתוך אותה. אבל לא ויתרתי. קראתי על הכמות הנכונה של מים ולמדתי לחכות בסבלנות בזמן שהבצק תופח. עכשיו כל הבית שלנו מריח נפלא בשבת בבוקר.",
      [["loaf", "noun", "לחם שלם אחד", "She baked a loaf of bread.", "כיכר"], ["dough", "noun", "תערובת של קמח ומים לפני האפייה", "The dough rises slowly.", "בצק"]],
      [["What was wrong with the first loaf?", "מה היה לא בסדר בכיכר הראשונה?", ["It was very hard", "It was too small", "It was burned black", "It was raw inside"], ["היא הייתה קשה מאוד", "היא הייתה קטנה מדי", "היא נשרפה", "היא הייתה לא אפויה"], "כתוב 'as hard as a rock'."], ["When does the house smell wonderful?", "מתי הבית מריח נפלא?", ["On Saturday mornings", "Every evening", "In summer", "On Saturday nights"], ["בשבת בבוקר", "כל ערב", "בקיץ", "במוצאי שבת"], "כתוב 'on Saturday mornings'."]],
    ),
    R(
      "A New Job (עבודה חדשה)",
      "Two weeks ago I started a new job in a small office near the station. Everyone was friendly, but I felt nervous because I did not know the work. My manager told me not to worry and gave me a simple task to start with. By Friday I understood how things worked, and I was even able to help a new colleague.",
      "לפני שבועיים התחלתי עבודה חדשה במשרד קטן ליד התחנה. כולם היו ידידותיים, אבל הרגשתי לחוץ כי לא הכרתי את העבודה. המנהלת שלי אמרה לי לא לדאוג ונתנה לי משימה פשוטה להתחיל. עד יום שישי הבנתי איך הדברים עובדים, ואפילו הצלחתי לעזור לעמית חדש.",
      [["manager", "noun", "מי שמנהל אנשים בעבודה", "My manager is very kind.", "מנהלת"], ["colleague", "noun", "אדם שעובד איתך", "A colleague helped me.", "עמית"]],
      [["How did the writer feel at first?", "איך הכותב הרגיש בהתחלה?", ["Nervous", "Bored", "Angry", "Sleepy"], ["לחוץ", "משועמם", "כועס", "ישנוני"], "כתוב 'I felt nervous'."], ["What could the writer do by Friday?", "מה הכותב יכול היה לעשות עד יום שישי?", ["Help a new colleague", "Run the office", "Take a vacation", "Change the rules"], ["לעזור לעמית חדש", "לנהל את המשרד", "לצאת לחופשה", "לשנות את הכללים"], "כתוב 'able to help a new colleague'."]],
    ),
    R(
      "The Neighbors' Dog (הכלב של השכנים)",
      "Our neighbors have a big, friendly dog that barks every time someone walks past the gate. At first the noise annoyed me, especially in the early morning. Then one evening the dog barked in a different way, and I went outside to look. A small child had wandered into the road. Since that day I have never been angry at the dog again.",
      "לשכנים שלנו יש כלב גדול וידידותי שנובח בכל פעם שמישהו עובר ליד השער. בהתחלה הרעש הפריע לי, במיוחד בבוקר מוקדם. ואז ערב אחד הכלב נבח בצורה אחרת, ויצאתי להסתכל. ילד קטן שוטט לתוך הכביש. מאותו יום אני אף פעם לא כועס על הכלב.",
      [["bark", "verb", "להשמיע קול של כלב", "The dog barks at night.", "לנבוח"], ["wander", "verb", "ללכת בלי יעד", "The child wandered away.", "לשוטט"]],
      [["Why did the writer go outside one evening?", "למה הכותב יצא החוצה ערב אחד?", ["The dog barked in a different way", "He wanted to walk", "A friend called", "It started to rain"], ["הכלב נבח בצורה אחרת", "הוא רצה לטייל", "חבר התקשר", "התחיל גשם"], "כתוב 'barked in a different way'."], ["What had happened?", "מה קרה?", ["A child had gone into the road", "The dog was lost", "A car had broken down", "The gate was open"], ["ילד נכנס לכביש", "הכלב הלך לאיבוד", "מכונית התקלקלה", "השער היה פתוח"], "כתוב 'A small child had wandered into the road'."]],
    ),
    R(
      "The Weekend Market (השוק של סוף השבוע)",
      "On Saturdays the square in front of our building turns into a market. Farmers bring fresh vegetables, fruit and cheese from the villages around the city. I like to talk with the sellers and try small pieces of everything. The prices are not always lower than in the supermarket, but the food tastes better and I know where it comes from.",
      "בשבתות הכיכר מול הבניין שלנו הופכת לשוק. חקלאים מביאים ירקות, פירות וגבינה טריים מהכפרים סביב העיר. אני אוהב לדבר עם המוכרים ולטעום חתיכות קטנות מכל דבר. המחירים לא תמיד נמוכים יותר מאשר בסופרמרקט, אבל האוכל טעים יותר ואני יודע מאיפה הוא בא.",
      [["farmer", "noun", "אדם שמגדל אוכל", "The farmer sells vegetables.", "חקלאי"], ["fresh", "adjective", "חדש ולא ישן", "I bought fresh fruit.", "טרי"]],
      [["Where does the market take place?", "איפה השוק מתקיים?", ["In the square in front of the building", "Inside the supermarket", "By the sea", "In a school"], ["בכיכר מול הבניין", "בתוך הסופרמרקט", "ליד הים", "בבית ספר"], "כתוב 'the square in front of our building'."], ["Why does the writer like the market?", "למה הכותב אוהב את השוק?", ["The food tastes better", "Everything is cheaper", "It is open every day", "It is very quiet"], ["האוכל טעים יותר", "הכול זול יותר", "הוא פתוח כל יום", "הוא שקט מאוד"], "כתוב 'the food tastes better'."]],
    ),
    R(
      "Lost Keys (מפתחות שאבדו)",
      "I spent twenty minutes looking for my keys one morning last month. I checked my bag, my coat and every table in the house. In the end I found them in the refrigerator, next to the milk. I must have put them there while I was thinking about something else. Since then I have kept a small bowl near the door, and the keys always go in it.",
      "ביליתי עשרים דקות בחיפוש אחר המפתחות שלי בוקר אחד בחודש שעבר. בדקתי בתיק, במעיל ועל כל שולחן בבית. בסוף מצאתי אותם במקרר, ליד החלב. כנראה שמתי אותם שם בזמן שחשבתי על משהו אחר. מאז אני מחזיק קערה קטנה ליד הדלת, ואני תמיד שם בה את המפתחות.",
      [["refrigerator", "noun", "מכשיר שמחזיק אוכל קר", "The milk is in the refrigerator.", "מקרר"], ["bowl", "noun", "כלי עגול לאוכל", "Put the keys in the bowl.", "קערה"]],
      [["Where did the writer find the keys?", "איפה הכותב מצא את המפתחות?", ["In the refrigerator", "In his coat", "In his bag", "On a table"], ["במקרר", "במעיל שלו", "בתיק שלו", "על שולחן"], "כתוב 'found them in the refrigerator'."], ["What does the writer do now?", "מה הכותב עושה עכשיו?", ["Keeps a bowl near the door", "Carries two keys", "Leaves the door open", "Buys a new lock"], ["מחזיק קערה ליד הדלת", "נושא שני מפתחות", "משאיר את הדלת פתוחה", "קונה מנעול חדש"], "כתוב 'I have kept a small bowl near the door'."]],
    ),
    R(
      "Cooking With Grandma (מבשלים עם סבתא)",
      "Every Sunday I go to my grandmother's house, and we cook together. She never uses a recipe. When I ask her how much salt to add, she says, \u201cJust enough.\u201d At first this drove me crazy, but slowly I started to understand. You taste, you smell, you feel the food. Last week she told me that my soup was better than hers, and I almost cried.",
      "בכל יום ראשון אני הולך לבית של סבתא שלי, ואנחנו מבשלים ביחד. היא אף פעם לא משתמשת במתכון. כשאני שואל אותה כמה מלח להוסיף, היא אומרת, \u201cבדיוק מספיק.\u201d בהתחלה זה הוציא אותי מדעתי, אבל לאט לאט התחלתי להבין. טועמים, מריחים, מרגישים את האוכל. בשבוע שעבר היא אמרה לי שהמרק שלי טוב יותר משלה, ואני כמעט בכיתי.",
      [["recipe", "noun", "הוראות איך להכין אוכל", "I follow the recipe.", "מתכון"], ["taste", "verb", "לנסות אוכל בפה", "Taste the soup, please.", "לטעום"]],
      [["Does the grandmother use a recipe?", "האם סבתא משתמשת במתכון?", ["No, never", "Yes, always", "Sometimes", "Only for soup"], ["לא, אף פעם", "כן, תמיד", "לפעמים", "רק למרק"], "כתוב 'She never uses a recipe'."], ["What did she say about the soup?", "מה היא אמרה על המרק?", ["It was better than hers", "It needed more salt", "It was too hot", "It was bad"], ["הוא טוב יותר משלה", "צריך יותר מלח", "הוא חם מדי", "הוא רע"], "כתוב 'my soup was better than hers'."]],
    ),
    R(
      "Waiting for the Doctor (מחכים לרופא)",
      "I had to wait almost an hour at the doctor's office yesterday. At first I looked at my phone, but the battery died. So I started to watch the other people in the room. An old man was doing a crossword, and a little girl was drawing a horse. When my name was called, I was almost sorry to go in. It was the most interesting hour of my week.",
      "אתמול הייתי צריך לחכות כמעט שעה במרפאה. בהתחלה הסתכלתי בטלפון, אבל הסוללה נגמרה. אז התחלתי להסתכל על האנשים האחרים בחדר. איש זקן פתר תשבץ, וילדה קטנה צירה סוס. כששמי נקרא, כמעט הצטערתי להיכנס. זו הייתה השעה הכי מעניינת של השבוע שלי.",
      [["battery", "noun", "מה שנותן חשמל לטלפון", "The battery is dead.", "סוללה"], ["crossword", "noun", "משחק מילים בריבועים", "He does a crossword every day.", "תשבץ"]],
      [["Why did the writer stop using his phone?", "למה הכותב הפסיק להשתמש בטלפון?", ["The battery died", "It was too loud", "He lost it", "The doctor asked"], ["הסוללה נגמרה", "הוא היה חזק מדי", "הוא איבד אותו", "הרופא ביקש"], "כתוב 'the battery died'."], ["What was the girl doing?", "מה הילדה עשתה?", ["Drawing a horse", "Reading a book", "Sleeping", "Playing a game"], ["מציירת סוס", "קוראת ספר", "ישנה", "משחקת משחק"], "כתוב 'a little girl was drawing a horse'."]],
    ),
    R(
      "A Rainy Day Plan (תוכנית ליום גשום)",
      "When the weather is bad, my children get bored quickly. So we made a rule: on rainy days, everyone chooses one activity. Last Sunday my son chose a board game, my daughter wanted to bake cookies, and I picked a puzzle. We did all three. By the evening the rain had stopped, but nobody wanted to go outside. We had too much fun at home.",
      "כשמזג האוויר רע, הילדים שלי משתעממים מהר. אז קבענו כלל: בימים גשומים כל אחד בוחר פעילות אחת. ביום ראשון האחרון הבן שלי בחר משחק לוח, הבת שלי רצתה לאפות עוגיות, ואני בחרתי פאזל. עשינו את שלושתם. עד הערב הגשם פסק, אבל אף אחד לא רצה לצאת. היה לנו יותר מדי כיף בבית.",
      [["rule", "noun", "הנחיה מה מותר ומה אסור", "We have a rule at home.", "כלל"], ["puzzle", "noun", "משחק של חלקים שמרכיבים לתמונה", "We finished the puzzle.", "פאזל"]],
      [["What is the family's rule for rainy days?", "מה הכלל של המשפחה בימים גשומים?", ["Everyone chooses one activity", "Everyone stays in bed", "They go to the movies", "They clean the house"], ["כל אחד בוחר פעילות אחת", "כולם נשארים במיטה", "הם הולכים לקולנוע", "הם מנקים את הבית"], "כתוב 'everyone chooses one activity'."], ["Why did nobody want to go outside in the evening?", "למה אף אחד לא רצה לצאת בערב?", ["They were having fun at home", "It was still raining", "They were tired", "It was too cold"], ["הם נהנו בבית", "עדיין ירד גשם", "הם היו עייפים", "היה קר מדי"], "כתוב 'We had too much fun at home'."]],
    ),
    R(
      "The Lunch Break (הפסקת הצהריים)",
      "For years I ate lunch at my desk while answering emails. I thought it saved time. Then a colleague invited me to a nearby park, and I started going every day. Twenty minutes of walking and fresh air changed my afternoons completely. I feel less tired, and I make fewer mistakes. A proper break turns out to be part of good work, not an enemy of it.",
      "במשך שנים אכלתי ארוחת צהריים ליד השולחן בזמן שעניתי למיילים. חשבתי שזה חוסך זמן. ואז עמית הזמין אותי לפארק הקרוב, והתחלתי ללכת כל יום. עשרים דקות של הליכה ואוויר צח שינו את אחר הצהריים שלי לגמרי. אני פחות עייף ועושה פחות טעויות. מתברר שהפסקה אמיתית היא חלק מעבודה טובה, לא אויבת שלה.",
      [["desk", "noun", "שולחן עבודה", "I eat lunch at my desk.", "שולחן עבודה"], ["mistake", "noun", "דבר שנעשה לא נכון", "I made a mistake.", "טעות"]],
      [["What did the writer use to do at lunch?", "מה הכותב נהג לעשות בצהריים?", ["Answer emails at his desk", "Go to the park", "Sleep", "Talk with friends"], ["לענות למיילים ליד השולחן", "ללכת לפארק", "לישון", "לדבר עם חברים"], "כתוב 'ate lunch at my desk while answering emails'."], ["What changed after the walks?", "מה השתנה אחרי ההליכות?", ["He makes fewer mistakes", "He works longer", "He eats less", "He talks more"], ["הוא עושה פחות טעויות", "הוא עובד יותר זמן", "הוא אוכל פחות", "הוא מדבר יותר"], "כתוב 'I make fewer mistakes'."]],
    ),
    R(
      "Moving Day (יום המעבר)",
      "Moving to a new apartment is always harder than people expect. We packed for three days, yet on the last morning we still found boxes we had not touched. My brother brought his truck, and four friends came to help carry the furniture. By the evening our new living room was full of boxes, and we ate pizza on the floor, too tired to look for the plates.",
      "מעבר לדירה חדשה הוא תמיד קשה יותר ממה שאנשים מצפים. ארזנו שלושה ימים, ובכל זאת בבוקר האחרון מצאנו קופסאות שלא נגענו בהן. אחי הביא את המשאית שלו, וארבעה חברים באו לעזור לשאת את הרהיטים. עד הערב הסלון החדש שלנו היה מלא קופסאות, ואכלנו פיצה על הרצפה, עייפים מדי כדי לחפש את הצלחות.",
      [["pack", "verb", "לשים דברים בקופסאות", "We packed our clothes.", "לארוז"], ["furniture", "noun", "שולחנות, כיסאות וארונות", "The furniture is heavy.", "רהיטים"]],
      [["How long did the family pack?", "כמה זמן המשפחה ארזה?", ["Three days", "One hour", "A week", "One night"], ["שלושה ימים", "שעה אחת", "שבוע", "לילה אחד"], "כתוב 'packed for three days'."], ["What did they eat in the evening?", "מה הם אכלו בערב?", ["Pizza on the floor", "Soup at the table", "Salad", "Nothing"], ["פיצה על הרצפה", "מרק ליד השולחן", "סלט", "כלום"], "כתוב 'we ate pizza on the floor'."]],
    ),
    R(
      "An Evening Class (קורס ערב)",
      "After a long day at work, going to an evening class sounded like a bad idea. But I had always wanted to learn how to draw, so I signed up. The first night I could hardly hold the pencil correctly. The teacher said everyone starts that way. Three months later, I drew a picture of my cat, and my wife hung it on the wall of the kitchen.",
      "אחרי יום עבודה ארוך, ללכת לקורס ערב נשמע כמו רעיון גרוע. אבל תמיד רציתי ללמוד לצייר, אז נרשמתי. בערב הראשון בקושי הצלחתי להחזיק את העיפרון נכון. המורה אמרה שכולם מתחילים ככה. שלושה חודשים אחר כך ציירתי תמונה של החתול שלי, והאישה שלי תלתה אותה על קיר המטבח.",
      [["class", "noun", "קבוצה שלומדת ביחד", "I go to a class on Tuesdays.", "קורס"], ["hang", "verb", "לתלות על קיר", "She hung a picture.", "לתלות"]],
      [["Why did the writer join the class?", "למה הכותב הצטרף לקורס?", ["He wanted to learn to draw", "He needed a job", "His wife asked him", "He was bored"], ["הוא רצה ללמוד לצייר", "הוא היה צריך עבודה", "אשתו ביקשה", "הוא השתעמם"], "כתוב 'wanted to learn how to draw'."], ["What did he draw after three months?", "מה הוא צייר אחרי שלושה חודשים?", ["His cat", "His wife", "The teacher", "A horse"], ["את החתול שלו", "את אשתו", "את המורה", "סוס"], "כתוב 'a picture of my cat'."]],
    ),
    R(
      "The Train Delay (איחור הרכבת)",
      "Our train was forty minutes late, and the platform was full of people looking at the board. Some complained, and others just sat and read. A woman next to me shared her coffee with a stranger who had forgotten his wallet. By the time the train arrived, half of the people on the platform were talking to each other. A small problem had made us all a bit friendlier.",
      "הרכבת שלנו איחרה בארבעים דקות, והרציף היה מלא באנשים שהסתכלו בלוח. חלקם התלוננו, ואחרים פשוט ישבו וקראו. אישה לידי התחלקה בקפה שלה עם זר ששכח את הארנק שלו. כשהרכבת הגיעה, חצי מהאנשים ברציף דיברו זה עם זה. בעיה קטנה גרמה לכולנו להיות קצת יותר ידידותיים.",
      [["platform", "noun", "המקום שבו עומדים לפני הרכבת", "We waited on the platform.", "רציף"], ["stranger", "noun", "אדם שאתה לא מכיר", "A stranger helped me.", "זר"]],
      [["How late was the train?", "כמה איחרה הרכבת?", ["Forty minutes", "Four minutes", "Four hours", "Ten minutes"], ["ארבעים דקות", "ארבע דקות", "ארבע שעות", "עשר דקות"], "כתוב 'forty minutes late'."], ["What did the woman do?", "מה האישה עשתה?", ["Shared her coffee", "Called a taxi", "Complained loudly", "Left the platform"], ["התחלקה בקפה שלה", "הזמינה מונית", "התלוננה בקול", "עזבה את הרציף"], "כתוב 'shared her coffee with a stranger'."]],
    ),
    R(
      "Learning to Swim (לומדים לשחות)",
      "I never learned to swim as a child, and for years I told people I just did not like the water. The truth was that I was afraid. At forty I finally joined a class with six other adults. In the first lesson, we only stood in the shallow end and blew bubbles. It felt silly, but it worked. Now I can swim two lengths of the pool without stopping.",
      "אף פעם לא למדתי לשחות כילד, ובמשך שנים אמרתי לאנשים שאני פשוט לא אוהב את המים. האמת הייתה שפחדתי. בגיל ארבעים סוף סוף הצטרפתי לקורס עם שישה מבוגרים אחרים. בשיעור הראשון רק עמדנו בחלק הרדוד ונשפנו בועות. זה הרגיש מטופש, אבל זה עבד. עכשיו אני יכול לשחות שני אורכים של הבריכה בלי לעצור.",
      [["shallow", "adjective", "לא עמוק", "The water is shallow here.", "רדוד"], ["bubble", "noun", "כדור קטן של אוויר במים", "He blew bubbles in the water.", "בועה"]],
      [["Why did the writer say he did not like water?", "למה הכותב אמר שהוא לא אוהב מים?", ["He was really afraid", "He was allergic", "He lived far from the sea", "He was always cold"], ["הוא באמת פחד", "הוא היה אלרגי", "הוא גר רחוק מהים", "תמיד היה לו קר"], "כתוב 'The truth was that I was afraid'."], ["What did the class do in the first lesson?", "מה הקבוצה עשתה בשיעור הראשון?", ["Blew bubbles in the shallow end", "Swam two lengths", "Jumped from a board", "Watched a video"], ["נשפה בועות בחלק הרדוד", "שחתה שני אורכים", "קפצה ממקפצה", "צפתה בסרטון"], "כתוב 'stood in the shallow end and blew bubbles'."]],
    ),
    R(
      "The Birthday Surprise (הפתעה ליום הולדת)",
      "For my mother's sixtieth birthday we planned a surprise. My brother kept her busy at the cafe while the rest of us decorated her living room. We hid behind the sofa and waited. When she opened the door, she screamed so loudly that the neighbor came running. Then she laughed until she cried, and we all had a piece of the biggest cake I have ever seen.",
      "ליום הולדתה השישים של אמא שלי תכננו הפתעה. אחי העסיק אותה בבית הקפה בזמן שהשאר קישטנו את הסלון שלה. התחבאנו מאחורי הספה וחיכינו. כשהיא פתחה את הדלת, היא צרחה כל כך חזק שהשכן בא בריצה. אז היא צחקה עד שבכתה, וכולנו אכלנו חתיכה מהעוגה הגדולה ביותר שראיתי.",
      [["decorate", "verb", "לקשט מקום", "We decorated the room.", "לקשט"], ["scream", "verb", "לצעוק חזק", "She screamed with joy.", "לצרוח"]],
      [["Where was the mother while the family decorated?", "איפה האמא הייתה בזמן שהמשפחה קישטה?", ["At the cafe with her son", "At work", "At home", "In the park"], ["בבית הקפה עם בנה", "בעבודה", "בבית", "בפארק"], "כתוב 'kept her busy at the cafe'."], ["Why did the neighbor come running?", "למה השכן בא בריצה?", ["She screamed loudly", "He was invited", "There was a fire", "He smelled the cake"], ["היא צרחה חזק", "הוא הוזמן", "הייתה שריפה", "הוא הריח את העוגה"], "כתוב 'she screamed so loudly that the neighbor came running'."]],
    ),
    R(
      "A Lesson in Patience (שיעור בסבלנות)",
      "Teaching my father to use a smartphone took a whole month. He pressed the wrong buttons, deleted photos by accident and called me at two in the morning. I lost my patience several times. Then I remembered how long he had waited for me to learn to tie my shoes. After that I spoke more slowly, and he finally sent his first message: \u201cThank you, my son.\u201d",
      "ללמד את אבא שלי להשתמש בסמארטפון לקח חודש שלם. הוא לחץ על כפתורים לא נכונים, מחק תמונות בטעות והתקשר אליי בשתיים בלילה. איבדתי את הסבלנות כמה פעמים. אז נזכרתי כמה זמן הוא חיכה שאלמד לקשור שרוכים. אחרי זה דיברתי לאט יותר, והוא סוף סוף שלח את ההודעה הראשונה שלו: \u201cתודה, בני.\u201d",
      [["patience", "noun", "היכולת לחכות בלי כעס", "Teaching needs patience.", "סבלנות"], ["delete", "verb", "למחוק", "I deleted the file by accident.", "למחוק"]],
      [["How long did the lessons take?", "כמה זמן לקחו השיעורים?", ["A whole month", "One day", "Two hours", "A year"], ["חודש שלם", "יום אחד", "שעתיים", "שנה"], "כתוב 'took a whole month'."], ["What made the writer more patient?", "מה גרם לכותב להיות סבלני יותר?", ["He remembered his father waiting for him", "He took a break", "His father paid him", "He changed phones"], ["הוא נזכר שאביו חיכה לו", "הוא לקח הפסקה", "אביו שילם לו", "הוא החליף טלפון"], "כתוב 'how long he had waited for me to learn'."]],
    ),
    R(
      "The Corner Cafe (בית הקפה בפינה)",
      "There is a small cafe on the corner of our street that has been open for thirty years. The owner knows every customer by name and remembers how each of them likes their coffee. When a big chain opened nearby, people said he would close. Instead, more people came, because they wanted a place where someone knew them. Sometimes good service is worth more than a low price.",
      "יש בית קפה קטן בפינת הרחוב שלנו שפתוח כבר שלושים שנה. הבעלים מכיר כל לקוח בשמו וזוכר איך כל אחד אוהב את הקפה שלו. כשרשת גדולה נפתחה בקרבת מקום, אנשים אמרו שהוא ייסגר. במקום זה באו עוד אנשים, כי הם רצו מקום שבו מישהו מכיר אותם. לפעמים שירות טוב שווה יותר ממחיר נמוך.",
      [["owner", "noun", "מי שהמקום שייך לו", "The owner works every day.", "בעלים"], ["customer", "noun", "מי שקונה בחנות", "Every customer gets a smile.", "לקוח"]],
      [["How long has the cafe been open?", "כמה זמן בית הקפה פתוח?", ["Thirty years", "Three years", "Ten years", "One year"], ["שלושים שנה", "שלוש שנים", "עשר שנים", "שנה אחת"], "כתוב 'open for thirty years'."], ["Why did more people come after the chain opened?", "למה באו עוד אנשים אחרי שהרשת נפתחה?", ["They wanted a place where someone knew them", "The coffee was cheaper", "The cafe was bigger", "There was music"], ["הם רצו מקום שבו מכירים אותם", "הקפה היה זול יותר", "בית הקפה היה גדול יותר", "הייתה מוזיקה"], "כתוב 'a place where someone knew them'."]],
    ),
    R(
      "Fixing a Bike (מתקנים אופניים)",
      "My old bike had been in the garage for two years when I decided to fix it. I watched a few videos, bought a new chain and spent a Saturday with oil on my hands. When I finally rode it down the street, the wheels made a funny noise, but it worked. I felt prouder than when I bought my first car. Some things are better when you do them yourself.",
      "האופניים הישנים שלי היו במחסן שנתיים כשהחלטתי לתקן אותם. צפיתי בכמה סרטונים, קניתי שרשרת חדשה וביליתי שבת עם שמן על הידיים. כשסוף סוף רכבתי עליהם ברחוב, הגלגלים השמיעו רעש מצחיק, אבל זה עבד. הרגשתי גאה יותר מאשר כשקניתי את המכונית הראשונה שלי. יש דברים שעדיף לעשות בעצמך.",
      [["chain", "noun", "חלק מתכת שמחבר את הפדלים לגלגל", "The bike needs a new chain.", "שרשרת"], ["proud", "adjective", "מרוצה ממה שעשית", "I am proud of my work.", "גאה"]],
      [["How long was the bike in the garage?", "כמה זמן האופניים היו במחסן?", ["Two years", "Two days", "Ten years", "Two weeks"], ["שנתיים", "יומיים", "עשר שנים", "שבועיים"], "כתוב 'in the garage for two years'."], ["How did the writer feel at the end?", "איך הכותב הרגיש בסוף?", ["Proud", "Ashamed", "Bored", "Worried"], ["גאה", "מתבייש", "משועמם", "מודאג"], "כתוב 'I felt prouder than when I bought my first car'."]],
    ),
    R(
      "The Quiet Library (הספרייה השקטה)",
      "During exams I study in the city library because my apartment is too noisy. The big reading room is silent, and everyone there is working hard, which makes me work harder too. I always sit near the window. Between two chapters I look at the trees outside, and my mind rests. When I leave in the evening, I feel tired but satisfied.",
      "בתקופת המבחנים אני לומד בספרייה העירונית כי הדירה שלי רועשת מדי. חדר הקריאה הגדול שקט, וכולם שם עובדים קשה, מה שגורם גם לי לעבוד קשה יותר. אני תמיד יושב ליד החלון. בין שני פרקים אני מסתכל על העצים בחוץ, והמוח שלי נח. כשאני יוצא בערב, אני עייף אבל מרוצה.",
      [["silent", "adjective", "בלי שום קול", "The room is silent.", "שקט"], ["satisfied", "adjective", "מרוצה", "I feel satisfied with my work.", "מרוצה"]],
      [["Why does the writer study in the library?", "למה הכותב לומד בספרייה?", ["His apartment is too noisy", "It is free", "His friends are there", "It is near the sea"], ["הדירה שלו רועשת מדי", "זה בחינם", "החברים שלו שם", "זה ליד הים"], "כתוב 'my apartment is too noisy'."], ["What does he do between chapters?", "מה הוא עושה בין פרקים?", ["Looks at the trees", "Calls a friend", "Eats lunch", "Sleeps"], ["מסתכל על העצים", "מתקשר לחבר", "אוכל ארוחת צהריים", "ישן"], "כתוב 'I look at the trees outside'."]],
    ),
    R(
      "A Long Phone Call (שיחת טלפון ארוכה)",
      "Yesterday my best friend called me from abroad, and we talked for three hours. We had not spoken for months, so there was a lot to say. We laughed about old school stories, and she told me about her new life in a different country. When I looked at the clock, it was after midnight. I was tired the next day, but it was worth it.",
      "אתמול החברה הכי טובה שלי התקשרה אליי מחו״ל, ודיברנו שלוש שעות. לא דיברנו חודשים, אז היה הרבה מה להגיד. צחקנו על סיפורים ישנים מבית הספר, והיא סיפרה לי על החיים החדשים שלה במדינה אחרת. כשהסתכלתי בשעון, כבר עברה חצות. למחרת הייתי עייפה, אבל זה היה שווה את זה.",
      [["abroad", "adverb", "במדינה אחרת", "She lives abroad.", "בחו״ל"], ["worth", "adjective", "מספיק טוב בשביל המאמץ", "The trip was worth it.", "שווה"]],
      [["How long was the call?", "כמה זמן נמשכה השיחה?", ["Three hours", "Three minutes", "One hour", "All day"], ["שלוש שעות", "שלוש דקות", "שעה אחת", "כל היום"], "כתוב 'we talked for three hours'."], ["Why was there so much to say?", "למה היה כל כך הרבה מה להגיד?", ["They had not spoken for months", "They were angry", "They were new friends", "They had a problem"], ["הן לא דיברו חודשים", "הן היו כועסות", "הן היו חברות חדשות", "הייתה להן בעיה"], "כתוב 'We had not spoken for months'."]],
    ),
    R(
      "The Garden Gate (שער הגינה)",
      "The gate of our garden had been broken for a year. Every time we opened it, it made a terrible sound. My husband kept saying he would fix it next weekend. Finally, my daughter found some oil in the garage and fixed it in two minutes. We all stood there and listened to the silence. It was hard to believe that we had waited so long for such a simple job.",
      "שער הגינה שלנו היה שבור במשך שנה. בכל פעם שפתחנו אותו הוא השמיע קול נורא. הבעל שלי כל הזמן אמר שיתקן אותו בסוף השבוע הבא. לבסוף הבת שלי מצאה קצת שמן במחסן ותיקנה אותו בשתי דקות. כולנו עמדנו שם והקשבנו לשקט. היה קשה להאמין שחיכינו כל כך הרבה זמן למשימה כל כך פשוטה.",
      [["gate", "noun", "דלת בגדר", "Please close the gate.", "שער"], ["oil", "noun", "נוזל שמחליק חלקים", "A little oil fixed the noise.", "שמן"]],
      [["Who fixed the gate?", "מי תיקן את השער?", ["The daughter", "The husband", "A neighbor", "A worker"], ["הבת", "הבעל", "שכן", "פועל"], "כתוב 'my daughter... fixed it in two minutes'."], ["How long did the job take?", "כמה זמן לקחה העבודה?", ["Two minutes", "Two hours", "Two days", "Two weeks"], ["שתי דקות", "שעתיים", "יומיים", "שבועיים"], "כתוב 'fixed it in two minutes'."]],
    ),
    R(
      "Starting to Run (מתחילים לרוץ)",
      "Six months ago I could not run for even one minute. I started with a simple plan: run for one minute, walk for two, and repeat it ten times. It felt slow, but I never skipped a day. After a month I ran for five minutes without stopping. Last Sunday I finished my first ten-kilometer race. I was last, but I did not care. I had finished.",
      "לפני חצי שנה לא יכולתי לרוץ אפילו דקה אחת. התחלתי בתוכנית פשוטה: לרוץ דקה, ללכת שתיים, ולחזור על זה עשר פעמים. זה הרגיש איטי, אבל לא דילגתי על אף יום. אחרי חודש רצתי חמש דקות בלי לעצור. ביום ראשון האחרון סיימתי את המרוץ הראשון שלי של עשרה קילומטרים. הייתי אחרון, אבל לא אכפת לי. סיימתי.",
      [["skip", "verb", "לא לעשות משהו שתכננת", "I never skip a lesson.", "לדלג"], ["race", "noun", "תחרות ריצה", "She won the race.", "מרוץ"]],
      [["What was the writer's plan?", "מה הייתה התוכנית של הכותב?", ["Run one minute, walk two", "Run all day", "Walk ten minutes", "Run once a week"], ["לרוץ דקה, ללכת שתיים", "לרוץ כל היום", "ללכת עשר דקות", "לרוץ פעם בשבוע"], "כתוב 'run for one minute, walk for two'."], ["How did he finish the race?", "איך הוא סיים את המרוץ?", ["Last, but he finished", "First", "He did not finish", "In the middle"], ["אחרון, אבל סיים", "ראשון", "הוא לא סיים", "באמצע"], "כתוב 'I was last, but... I had finished'."]],
    ),
    R(
      "The Wrong Bus (האוטובוס הלא נכון)",
      "On my first day in the city, I took the wrong bus and ended up in a part of town I did not know. I was afraid at first, but I decided to walk and look around. I found a small bakery, a quiet park and a street full of old houses. When I finally got home, I was two hours late. I still think it was the best mistake of my life.",
      "ביום הראשון שלי בעיר לקחתי את האוטובוס הלא נכון ומצאתי את עצמי באזור שלא הכרתי. בהתחלה פחדתי, אבל החלטתי ללכת ולהסתכל סביב. מצאתי מאפייה קטנה, פארק שקט ורחוב מלא בתים ישנים. כשסוף סוף הגעתי הביתה, איחרתי בשעתיים. אני עדיין חושב שזו הייתה הטעות הכי טובה בחיי.",
      [["bakery", "noun", "חנות שמוכרת לחם ועוגות", "The bakery smells wonderful.", "מאפייה"], ["end up", "phrasal verb", "להגיע למקום בלי תכנון", "We ended up in a small town.", "למצוא את עצמך"]],
      [["What did the writer do when he got lost?", "מה הכותב עשה כשהלך לאיבוד?", ["Walked and looked around", "Called a taxi", "Went back at once", "Waited at the stop"], ["הלך והסתכל סביב", "הזמין מונית", "חזר מיד", "חיכה בתחנה"], "כתוב 'I decided to walk and look around'."], ["How does he feel about the mistake now?", "איך הוא מרגיש לגבי הטעות עכשיו?", ["It was the best mistake of his life", "It was a terrible day", "He is angry", "He never talks about it"], ["זו הייתה הטעות הכי טובה בחייו", "זה היה יום נורא", "הוא כועס", "הוא אף פעם לא מדבר על זה"], "כתוב 'the best mistake of my life'."]],
    ),
    R(
      "A Good Neighbor (שכן טוב)",
      "When I broke my leg last winter, my neighbor knocked on my door the next day. He brought soup and asked if I needed anything from the shop. For six weeks he did my shopping, took out my garbage and sometimes stayed to talk. I had lived next to him for years and had never said more than hello. Now we are real friends.",
      "כששברתי את הרגל בחורף שעבר, השכן שלי דפק בדלת שלי למחרת. הוא הביא מרק ושאל אם אני צריך משהו מהחנות. במשך שישה שבועות הוא עשה לי קניות, הוציא את האשפה ולפעמים נשאר לדבר. גרתי לידו שנים ולא אמרתי יותר מ״שלום״. עכשיו אנחנו חברים אמיתיים.",
      [["knock", "verb", "לדפוק על דלת", "Someone knocked on the door.", "לדפוק"], ["garbage", "noun", "פסולת בבית", "He took out the garbage.", "אשפה"]],
      [["What did the neighbor bring?", "מה השכן הביא?", ["Soup", "Flowers", "A book", "A cake"], ["מרק", "פרחים", "ספר", "עוגה"], "כתוב 'He brought soup'."], ["How long did he help?", "כמה זמן הוא עזר?", ["Six weeks", "One day", "One year", "Two hours"], ["שישה שבועות", "יום אחד", "שנה", "שעתיים"], "כתוב 'For six weeks he did my shopping'."]],
    ),
    R(
      "The Last Piece of Cake (החתיכה האחרונה של העוגה)",
      "In our house, the last piece of cake always causes a small war. My brother thinks it belongs to the oldest, I say it belongs to the youngest, and my mother says it belongs to whoever washes the dishes. Last night we solved the problem in a new way: we cut the piece into three parts. It was not perfect, but nobody was angry.",
      "בבית שלנו, החתיכה האחרונה של העוגה תמיד גורמת למלחמה קטנה. אחי חושב שהיא שייכת לבכור, אני אומר שהיא שייכת לצעיר, ואמא שלי אומרת שהיא שייכת למי ששוטף את הכלים. אתמול בלילה פתרנו את הבעיה בדרך חדשה: חתכנו את החתיכה לשלושה חלקים. זה לא היה מושלם, אבל אף אחד לא כעס.",
      [["belong", "verb", "להיות שייך", "This book belongs to me.", "להשתייך"], ["solve", "verb", "למצוא פתרון", "We solved the problem.", "לפתור"]],
      [["What does the mother say about the cake?", "מה האמא אומרת על העוגה?", ["It belongs to whoever washes the dishes", "It belongs to her", "It belongs to the youngest", "It belongs to nobody"], ["היא שייכת למי ששוטף כלים", "היא שייכת לה", "היא שייכת לצעיר", "היא לא שייכת לאף אחד"], "כתוב 'whoever washes the dishes'."], ["How did they solve the problem?", "איך הם פתרו את הבעיה?", ["They cut it into three parts", "They threw it away", "They gave it to a neighbor", "They ate it fast"], ["הם חתכו אותה לשלושה חלקים", "הם זרקו אותה", "הם נתנו אותה לשכן", "הם אכלו אותה מהר"], "כתוב 'cut the piece into three parts'."]],
    ),
    R(
      "Learning From Mistakes (לומדים מטעויות)",
      "In my first week as a cook, I burned the soup, dropped a tray and sent the wrong dish to a customer. I wanted to quit. The chef called me to the kitchen and said, \u201cEveryone here has done worse.\u201d He told me to write down each mistake and what I learned from it. After a year, my notebook was full, and I was the one teaching the new cooks.",
      "בשבוע הראשון שלי כטבח שרפתי את המרק, הפלתי מגש ושלחתי מנה לא נכונה ללקוח. רציתי להתפטר. השף קרא לי למטבח ואמר, \u201cכולם כאן עשו דברים גרועים יותר.\u201d הוא אמר לי לכתוב כל טעות ומה למדתי ממנה. אחרי שנה המחברת שלי הייתה מלאה, ואני הייתי זה שלימד את הטבחים החדשים.",
      [["quit", "verb", "להפסיק עבודה", "He quit his job last year.", "להתפטר"], ["chef", "noun", "טבח ראשי", "The chef is cooking fish.", "שף"]],
      [["What did the chef tell the writer to do?", "מה השף אמר לכותב לעשות?", ["Write down each mistake", "Go home", "Cook more soup", "Talk to the customer"], ["לכתוב כל טעות", "ללכת הביתה", "לבשל עוד מרק", "לדבר עם הלקוח"], "כתוב 'write down each mistake'."], ["What was the writer doing after a year?", "מה הכותב עשה אחרי שנה?", ["Teaching new cooks", "Looking for a job", "Washing dishes", "Writing a book"], ["מלמד טבחים חדשים", "מחפש עבודה", "שוטף כלים", "כותב ספר"], "כתוב 'I was the one teaching the new cooks'."]],
    ),
    R(
      "Sunday Dinner (ארוחת ערב של יום ראשון)",
      "Every Sunday evening our whole family eats dinner together, with no phones on the table. At first the children complained, but now they bring their own stories to share. We talk about school, about work and about silly things we saw during the week. It is only one hour, but it is the hour that holds the family together.",
      "בכל יום ראשון בערב כל המשפחה שלנו אוכלת ארוחת ערב ביחד, בלי טלפונים על השולחן. בהתחלה הילדים התלוננו, אבל עכשיו הם מביאים סיפורים משלהם לשתף. אנחנו מדברים על בית הספר, על העבודה ועל דברים מטופשים שראינו במהלך השבוע. זו רק שעה אחת, אבל זו השעה שמחזיקה את המשפחה ביחד.",
      [["share", "verb", "לתת לאחרים חלק", "I share my stories.", "לשתף"], ["silly", "adjective", "מצחיק ולא רציני", "That was a silly joke.", "מטופש"]],
      [["What is the rule at the dinner table?", "מה הכלל בשולחן?", ["No phones", "No talking", "No dessert", "No children"], ["בלי טלפונים", "בלי לדבר", "בלי קינוח", "בלי ילדים"], "כתוב 'with no phones on the table'."], ["How long is the dinner?", "כמה זמן נמשכת הארוחה?", ["About one hour", "All night", "Ten minutes", "Two hours"], ["בערך שעה", "כל הלילה", "עשר דקות", "שעתיים"], "כתוב 'It is only one hour'."]],
    ),
  ],
};

export const MORE_LISTENINGS17 = {
  B1: [
    L(
      "Good evening, passengers. The train to the airport has been delayed by about fifteen minutes because of a problem on the line. We are sorry for the trouble. Please stay on the platform, and listen for the next announcement.",
      "ערב טוב, נוסעים. הרכבת לשדה התעופה מתעכבת בכחמש עשרה דקות בגלל בעיה בקו. אנחנו מצטערים על אי-הנוחות. אנא הישארו ברציף והקשיבו להודעה הבאה.",
      [["How long is the delay?", "כמה זמן העיכוב?", ["About fifteen minutes", "About one hour", "Five minutes", "All night"], ["בערך חמש עשרה דקות", "בערך שעה", "חמש דקות", "כל הלילה"], "נאמר 'about fifteen minutes'."], ["What should passengers do?", "מה הנוסעים צריכים לעשות?", ["Stay on the platform", "Go home", "Take a taxi", "Call the airport"], ["להישאר ברציף", "ללכת הביתה", "לקחת מונית", "להתקשר לשדה התעופה"], "נאמר 'Please stay on the platform'."]],
    ),
    L(
      "Hi, this is Anna from the dentist's office. I am calling about your appointment tomorrow at ten. The doctor has to leave early, so can we move it to nine? Please call me back before five today.",
      "שלום, זו אנה ממרפאת השיניים. אני מתקשרת בקשר לתור שלך מחר בעשר. הרופא צריך לצאת מוקדם, אז אפשר להזיז אותו לתשע? בבקשה תתקשר אליי בחזרה לפני חמש היום.",
      [["Why does she call?", "למה היא מתקשרת?", ["To change an appointment", "To sell something", "To say thank you", "To ask for money"], ["לשנות תור", "למכור משהו", "להגיד תודה", "לבקש כסף"], "נאמר 'can we move it to nine?'."], ["When should he call back?", "מתי הוא צריך להתקשר בחזרה?", ["Before five today", "Tomorrow morning", "Next week", "After nine"], ["לפני חמש היום", "מחר בבוקר", "בשבוע הבא", "אחרי תשע"], "נאמר 'call me back before five today'."]],
    ),
    L(
      "Today the weather will be cloudy in the morning, with some rain around noon. In the afternoon the sky will clear up, and the temperature will rise to twenty-two degrees. Tomorrow looks sunny and warm.",
      "היום מזג האוויר יהיה מעונן בבוקר, עם קצת גשם בסביבות הצהריים. אחר הצהריים השמיים יתבהרו, והטמפרטורה תעלה לעשרים ושתיים מעלות. מחר נראה שמשי וחם.",
      [["When will it rain?", "מתי ירד גשם?", ["Around noon", "In the evening", "At night", "All day"], ["בסביבות הצהריים", "בערב", "בלילה", "כל היום"], "נאמר 'some rain around noon'."], ["What will tomorrow be like?", "איך יהיה מחר?", ["Sunny and warm", "Cold and rainy", "Windy", "Cloudy"], ["שמשי וחם", "קר וגשום", "סוער", "מעונן"], "נאמר 'Tomorrow looks sunny and warm'."]],
    ),
    L(
      "I would like to return this shirt, please. I bought it last week, but it is too small. I still have the receipt. Could I get a bigger size, or do you prefer to give me my money back?",
      "אני רוצה להחזיר את החולצה הזאת, בבקשה. קניתי אותה בשבוע שעבר, אבל היא קטנה מדי. עדיין יש לי את הקבלה. אפשר לקבל מידה גדולה יותר, או שאתם מעדיפים להחזיר לי את הכסף?",
      [["Why does he want to return the shirt?", "למה הוא רוצה להחזיר את החולצה?", ["It is too small", "It is dirty", "It is the wrong color", "It is too expensive"], ["היא קטנה מדי", "היא מלוכלכת", "היא בצבע לא נכון", "היא יקרה מדי"], "נאמר 'it is too small'."], ["What does he still have?", "מה עדיין יש לו?", ["The receipt", "The box", "A friend", "A coupon"], ["הקבלה", "הקופסה", "חבר", "קופון"], "נאמר 'I still have the receipt'."]],
    ),
    L(
      "Welcome to the museum. The tour begins in five minutes at the main entrance, and it lasts about an hour. Please do not touch the pictures, and turn off your phones. You can take photos, but not with a flash.",
      "ברוכים הבאים למוזיאון. הסיור מתחיל בעוד חמש דקות בכניסה הראשית, והוא נמשך בערך שעה. בבקשה אל תיגעו בתמונות, וכבו את הטלפונים. אפשר לצלם, אבל לא עם פלאש.",
      [["How long is the tour?", "כמה זמן נמשך הסיור?", ["About an hour", "Five minutes", "All day", "Two hours"], ["בערך שעה", "חמש דקות", "כל היום", "שעתיים"], "נאמר 'lasts about an hour'."], ["What is not allowed?", "מה אסור?", ["Photos with a flash", "Photos at all", "Talking", "Walking"], ["תמונות עם פלאש", "תמונות בכלל", "לדבר", "ללכת"], "נאמר 'but not with a flash'."]],
    ),
    L(
      "Mom, I am at the station, but the train to the city is full. I will wait for the next one, so I will be home about an hour later than I said. Do not worry about dinner. I will eat something here.",
      "אמא, אני בתחנה, אבל הרכבת לעיר מלאה. אחכה לבאה, אז אגיע הביתה בערך שעה אחרי מה שאמרתי. אל תדאגי לארוחת ערב. אאכל משהו כאן.",
      [["Why will she be late?", "למה היא תאחר?", ["The train is full", "She missed the bus", "She is sick", "She has homework"], ["הרכבת מלאה", "היא פספסה את האוטובוס", "היא חולה", "יש לה שיעורי בית"], "נאמר 'the train to the city is full'."], ["What will she do about dinner?", "מה היא תעשה לגבי ארוחת הערב?", ["Eat something at the station", "Cook at home", "Skip it", "Go to a restaurant with Mom"], ["תאכל משהו בתחנה", "תבשל בבית", "תדלג עליה", "תלך למסעדה עם אמא"], "נאמר 'I will eat something here'."]],
    ),
    L(
      "The bakery on Park Street has a special offer this week. If you buy two loaves of bread, you get a third one free. The offer is only for the mornings, and it ends on Friday. Come early, because the bread sells out quickly.",
      "במאפייה ברחוב הפארק יש הצעה מיוחדת השבוע. אם קונים שתי כיכרות לחם, מקבלים שלישית בחינם. ההצעה רק לבקרים, והיא נגמרת ביום שישי. בואו מוקדם, כי הלחם נגמר מהר.",
      [["What is the offer?", "מהי ההצעה?", ["Buy two loaves, get one free", "Half price on cake", "Free coffee", "Buy one, get two"], ["קונים שתי כיכרות ומקבלים אחת בחינם", "חצי מחיר על עוגה", "קפה בחינם", "קונים אחת ומקבלים שתיים"], "נאמר 'buy two loaves of bread, you get a third one free'."], ["When does the offer end?", "מתי ההצעה נגמרת?", ["On Friday", "On Monday", "Today", "Next month"], ["ביום שישי", "ביום שני", "היום", "בחודש הבא"], "נאמר 'it ends on Friday'."]],
    ),
    L(
      "Excuse me, is this seat free? I have a very heavy bag, and I cannot find another place. Thank you so much. Are you also going to the end of the line? I always get nervous that I will miss my stop.",
      "סליחה, המקום הזה פנוי? יש לי תיק כבד מאוד ואני לא מוצא מקום אחר. תודה רבה. גם אתה נוסע עד סוף הקו? אני תמיד חושש שאפספס את התחנה שלי.",
      [["Why does he ask for the seat?", "למה הוא מבקש את המקום?", ["His bag is heavy", "He is tired", "He is old", "He wants to talk"], ["התיק שלו כבד", "הוא עייף", "הוא זקן", "הוא רוצה לדבר"], "נאמר 'I have a very heavy bag'."], ["What is he nervous about?", "ממה הוא חושש?", ["Missing his stop", "The driver", "The price", "The weather"], ["לפספס את התחנה", "הנהג", "המחיר", "מזג האוויר"], "נאמר 'I will miss my stop'."]],
    ),
    L(
      "This morning I got up late, and I missed my bus. Then it started to rain, and I did not have an umbrella. By the time I got to the office, I was soaking wet and my manager was already waiting for me. It was not the best Monday.",
      "הבוקר קמתי מאוחר ופספסתי את האוטובוס. אחר כך התחיל גשם ולא הייתה לי מטריה. עד שהגעתי למשרד הייתי רטוב לגמרי והמנהלת שלי כבר חיכתה לי. זה לא היה יום שני הכי טוב.",
      [["What happened first?", "מה קרה קודם?", ["He got up late", "It rained", "He met his manager", "He lost his umbrella"], ["הוא קם מאוחר", "ירד גשם", "הוא פגש את המנהלת", "הוא איבד מטריה"], "נאמר 'I got up late'."], ["Who was waiting at the office?", "מי חיכה במשרד?", ["His manager", "His wife", "A friend", "A customer"], ["המנהלת שלו", "אשתו", "חבר", "לקוח"], "נאמר 'my manager was already waiting'."]],
    ),
    L(
      "For the soup, you need two onions, three carrots and a little salt. First, cut the vegetables into small pieces. Then put them in a pot with water and cook for thirty minutes. Taste it at the end, and add more salt if you need to.",
      "למרק אתם צריכים שני בצלים, שלושה גזרים וקצת מלח. קודם חתכו את הירקות לחתיכות קטנות. אחר כך שימו אותם בסיר עם מים ובשלו שלושים דקות. טעמו בסוף, והוסיפו עוד מלח אם צריך.",
      [["How long do you cook the soup?", "כמה זמן מבשלים את המרק?", ["Thirty minutes", "Three hours", "Ten minutes", "One day"], ["שלושים דקות", "שלוש שעות", "עשר דקות", "יום אחד"], "נאמר 'cook for thirty minutes'."], ["What should you do at the end?", "מה צריך לעשות בסוף?", ["Taste it", "Throw it away", "Add sugar", "Freeze it"], ["לטעום", "לזרוק", "להוסיף סוכר", "להקפיא"], "נאמר 'Taste it at the end'."]],
    ),
    L(
      "My neighbor's music was so loud last night that I could not sleep. I knocked on his door at midnight, and he was very polite. He did not know that the walls were so thin. He promised to use headphones from now on.",
      "המוזיקה של השכן שלי הייתה כל כך חזקה אתמול בלילה שלא יכולתי לישון. דפקתי בדלת שלו בחצות, והוא היה מנומס מאוד. הוא לא ידע שהקירות כל כך דקים. הוא הבטיח להשתמש באוזניות מעכשיו.",
      [["What was the problem?", "מה הייתה הבעיה?", ["Loud music at night", "A broken door", "A dog", "A party"], ["מוזיקה חזקה בלילה", "דלת שבורה", "כלב", "מסיבה"], "נאמר 'music was so loud'."], ["What did the neighbor promise?", "מה השכן הבטיח?", ["To use headphones", "To move away", "To stop music forever", "To buy thick walls"], ["להשתמש באוזניות", "לעבור דירה", "להפסיק עם מוזיקה לתמיד", "לקנות קירות עבים"], "נאמר 'to use headphones from now on'."]],
    ),
    L(
      "Hello, I would like to book a table for four people tonight at eight. We would like to sit outside if possible. One of us does not eat meat, so do you have vegetarian dishes? Thank you, that sounds perfect.",
      "שלום, אני רוצה להזמין שולחן לארבעה אנשים הערב בשמונה. נשמח לשבת בחוץ אם אפשר. אחד מאיתנו לא אוכל בשר, אז יש לכם מנות צמחוניות? תודה, זה נשמע מושלם.",
      [["How many people are coming?", "כמה אנשים באים?", ["Four", "Two", "Six", "Eight"], ["ארבעה", "שניים", "שישה", "שמונה"], "נאמר 'a table for four people'."], ["Where do they want to sit?", "איפה הם רוצים לשבת?", ["Outside", "Near the door", "In the kitchen", "Upstairs"], ["בחוץ", "ליד הדלת", "במטבח", "למעלה"], "נאמר 'sit outside if possible'."]],
    ),
    L(
      "Attention, students. Tomorrow's school trip has been moved to Thursday because of the weather forecast. Please bring a lunch, a bottle of water and a warm jacket. The bus leaves at eight o'clock, and we will not wait for anyone.",
      "תשומת לב, תלמידים. הטיול של בית הספר שתוכנן למחר הועבר ליום חמישי בגלל תחזית מזג האוויר. בבקשה הביאו ארוחת צהריים, בקבוק מים וז׳קט חם. האוטובוס יוצא בשמונה, ולא נחכה לאף אחד.",
      [["Why is the trip moved?", "למה הטיול מועבר?", ["The weather forecast", "A strike", "A holiday", "A broken bus"], ["תחזית מזג האוויר", "שביתה", "חג", "אוטובוס שבור"], "נאמר 'because of the weather forecast'."], ["What time does the bus leave?", "באיזו שעה האוטובוס יוצא?", ["At eight o'clock", "At noon", "At nine", "At seven"], ["בשמונה", "בצהריים", "בתשע", "בשבע"], "נאמר 'The bus leaves at eight o'clock'."]],
    ),
    L(
      "I have been learning the guitar for six months now. At first my fingers hurt, and the songs sounded terrible. Now I can play three songs without looking at the book. Next month I am going to play for my family at my mother's birthday.",
      "אני לומד גיטרה כבר שישה חודשים. בהתחלה האצבעות שלי כאבו והשירים נשמעו נורא. עכשיו אני יכול לנגן שלושה שירים בלי להסתכל בספר. בחודש הבא אני הולך לנגן למשפחה שלי ביום ההולדת של אמא שלי.",
      [["How long has he been learning?", "כמה זמן הוא לומד?", ["Six months", "Six days", "Six years", "One month"], ["שישה חודשים", "שישה ימים", "שש שנים", "חודש"], "נאמר 'for six months now'."], ["Where will he play next month?", "איפה הוא ינגן בחודש הבא?", ["At his mother's birthday", "At school", "On the street", "At a cafe"], ["ביום ההולדת של אמא", "בבית ספר", "ברחוב", "בבית קפה"], "נאמר 'at my mother's birthday'."]],
    ),
    L(
      "The shop will be closed on Monday because of the national holiday. On Tuesday we will open one hour later, at ten, so that all workers can rest. If you need something urgent, you can order online, and we will send it on Wednesday.",
      "החנות תהיה סגורה ביום שני בגלל החג הלאומי. ביום שלישי נפתח שעה מאוחר יותר, בעשר, כדי שכל העובדים יוכלו לנוח. אם אתם צריכים משהו דחוף, אפשר להזמין באינטרנט, ואנחנו נשלח ביום רביעי.",
      [["Why is the shop closed on Monday?", "למה החנות סגורה ביום שני?", ["A national holiday", "Repairs", "A storm", "A sale"], ["חג לאומי", "תיקונים", "סערה", "מבצע"], "נאמר 'because of the national holiday'."], ["When will they send online orders?", "מתי ישלחו הזמנות מהאינטרנט?", ["On Wednesday", "On Monday", "Today", "On Friday"], ["ביום רביעי", "ביום שני", "היום", "ביום שישי"], "נאמר 'we will send it on Wednesday'."]],
    ),
    L(
      "When I was a child, my grandfather used to take me fishing every summer. We would get up before the sun, sit by the lake and wait for hours. We rarely caught anything, but I loved those mornings. He told me stories, and I listened.",
      "כשהייתי ילד, סבא שלי היה לוקח אותי לדוג כל קיץ. היינו קמים לפני השמש, יושבים ליד האגם ומחכים שעות. כמעט אף פעם לא תפסנו כלום, אבל אהבתי את הבקרים האלה. הוא סיפר לי סיפורים, ואני הקשבתי.",
      [["What did they do in the summer?", "מה הם עשו בקיץ?", ["Went fishing", "Went swimming", "Played soccer", "Stayed home"], ["הלכו לדוג", "הלכו לשחות", "שיחקו כדורגל", "נשארו בבית"], "נאמר 'take me fishing every summer'."], ["Why did the speaker love those mornings?", "למה הדובר אהב את הבקרים האלה?", ["His grandfather told him stories", "They caught many fish", "It was warm", "He slept late"], ["סבא סיפר לו סיפורים", "הם תפסו הרבה דגים", "היה חם", "הוא ישן עד מאוחר"], "נאמר 'He told me stories, and I listened'."]],
    ),
    L(
      "Dear customers, we are sorry to tell you that the elevator in the shopping center is out of order. Please use the stairs, or the escalator near the east entrance. If you need help with a stroller, ask any of our workers.",
      "לקוחות יקרים, אנו מצטערים להודיע שהמעלית במרכז הקניות מקולקלת. בבקשה השתמשו במדרגות או במדרגות הנעות ליד הכניסה המזרחית. אם אתם צריכים עזרה עם עגלת תינוק, פנו לכל אחד מהעובדים שלנו.",
      [["What is the problem?", "מהי הבעיה?", ["The elevator is broken", "The doors are closed", "There is a fire", "The lights are off"], ["המעלית מקולקלת", "הדלתות סגורות", "יש שריפה", "האורות כבויים"], "נאמר 'the elevator... is out of order'."], ["Who can help with a stroller?", "מי יכול לעזור עם עגלה?", ["Any worker", "Only the manager", "Nobody", "The police"], ["כל עובד", "רק המנהל", "אף אחד", "המשטרה"], "נאמר 'ask any of our workers'."]],
    ),
    L(
      "I have a headache and a sore throat, and I think I am getting a cold. The pharmacist told me to drink a lot of water and to rest for two days. She also gave me some tablets, but only if the pain gets worse.",
      "יש לי כאב ראש וכאב גרון, ואני חושב שאני מתקרר. הרוקחת אמרה לי לשתות הרבה מים ולנוח יומיים. היא גם נתנה לי כמה כדורים, אבל רק אם הכאב יחמיר.",
      [["What did the pharmacist advise?", "מה הרוקחת יעצה?", ["Drink water and rest", "Go to work", "Eat ice cream", "Run every day"], ["לשתות מים ולנוח", "ללכת לעבודה", "לאכול גלידה", "לרוץ כל יום"], "נאמר 'drink a lot of water and to rest'."], ["When should he take the tablets?", "מתי הוא צריך לקחת את הכדורים?", ["If the pain gets worse", "Every hour", "Before sleep only", "Never"], ["אם הכאב יחמיר", "כל שעה", "רק לפני השינה", "אף פעם"], "נאמר 'only if the pain gets worse'."]],
    ),
    L(
      "Last weekend we visited my aunt in the countryside. She has a small farm with chickens, two goats and a very old horse. In the morning my children collected eggs, and in the afternoon we picked apples. They did not want to go home.",
      "בסוף השבוע האחרון ביקרנו את הדודה שלי בכפר. יש לה משק קטן עם תרנגולות, שתי עזים וסוס זקן מאוד. בבוקר הילדים שלי אספו ביצים, ואחר הצהריים קטפנו תפוחים. הם לא רצו ללכת הביתה.",
      [["Where does the aunt live?", "איפה הדודה גרה?", ["In the countryside", "In a big city", "By the sea", "Abroad"], ["בכפר", "בעיר גדולה", "ליד הים", "בחו״ל"], "נאמר 'my aunt in the countryside'."], ["What did the children do in the morning?", "מה הילדים עשו בבוקר?", ["Collected eggs", "Picked apples", "Rode the horse", "Cooked"], ["אספו ביצים", "קטפו תפוחים", "רכבו על הסוס", "בישלו"], "נאמר 'collected eggs'."]],
    ),
    L(
      "The new swimming pool opens next Monday. It has six lanes, a small pool for children and a cafe on the second floor. The first week is free for everyone who lives in the neighborhood. After that, a monthly ticket costs forty dollars.",
      "הבריכה החדשה נפתחת ביום שני הבא. יש בה שישה מסלולים, בריכה קטנה לילדים ובית קפה בקומה השנייה. השבוע הראשון חינם לכל מי שגר בשכונה. אחר כך כרטיס חודשי עולה ארבעים דולר.",
      [["When does the pool open?", "מתי הבריכה נפתחת?", ["Next Monday", "Tomorrow", "Next year", "Today"], ["ביום שני הבא", "מחר", "בשנה הבאה", "היום"], "נאמר 'opens next Monday'."], ["How much is a monthly ticket?", "כמה עולה כרטיס חודשי?", ["Forty dollars", "Four dollars", "Free", "A hundred dollars"], ["ארבעים דולר", "ארבעה דולר", "חינם", "מאה דולר"], "נאמר 'costs forty dollars'."]],
    ),
    L(
      "I went to the market to buy fruit, but I left my wallet at home. The seller saw my face and said, \u201cTake what you need, and pay me tomorrow.\u201d I could not believe it. The next day I came back with the money and a bag of cookies for him.",
      "הלכתי לשוק לקנות פירות, אבל שכחתי את הארנק בבית. המוכר ראה את הפנים שלי ואמר, \u201cקח מה שאתה צריך ותשלם לי מחר.\u201d לא האמנתי. למחרת חזרתי עם הכסף ושקית עוגיות בשבילו.",
      [["What did the speaker leave at home?", "מה הדובר השאיר בבית?", ["His wallet", "His phone", "His keys", "His bag"], ["את הארנק", "את הטלפון", "את המפתחות", "את התיק"], "נאמר 'I left my wallet at home'."], ["What did he bring the next day?", "מה הוא הביא למחרת?", ["Money and cookies", "Only money", "Fruit", "A letter"], ["כסף ועוגיות", "רק כסף", "פירות", "מכתב"], "נאמר 'the money and a bag of cookies'."]],
    ),
    L(
      "To get to the post office, go straight until you see a big red building. Turn left after the bank, and walk for about two hundred meters. The post office is next to the pharmacy, across from the small park. You cannot miss it.",
      "כדי להגיע לדואר, לכו ישר עד שתראו בניין אדום גדול. פנו שמאלה אחרי הבנק, והמשיכו כמאתיים מטר. הדואר ליד בית המרקחת, מול הפארק הקטן. אי אפשר לפספס אותו.",
      [["Where do you turn left?", "איפה פונים שמאלה?", ["After the bank", "Before the pharmacy", "At the park", "At the red building"], ["אחרי הבנק", "לפני בית המרקחת", "בפארק", "בבניין האדום"], "נאמר 'Turn left after the bank'."], ["What is across from the post office?", "מה נמצא מול הדואר?", ["A small park", "A bank", "A school", "A cafe"], ["פארק קטן", "בנק", "בית ספר", "בית קפה"], "נאמר 'across from the small park'."]],
    ),
    L(
      "My brother and I share a room, and we always argue about the window. He likes it open at night, and I like it closed. Last week we found a solution. We open it halfway, and each of us has an extra blanket if it gets cold.",
      "אחי ואני חולקים חדר, ותמיד רבים על החלון. הוא אוהב אותו פתוח בלילה, ואני אוהב אותו סגור. בשבוע שעבר מצאנו פתרון. אנחנו פותחים אותו חצי, ולכל אחד יש שמיכה נוספת אם קר.",
      [["What do they argue about?", "על מה הם רבים?", ["The window", "The TV", "The bed", "The light"], ["החלון", "הטלוויזיה", "המיטה", "האור"], "נאמר 'argue about the window'."], ["What is their solution?", "מהו הפתרון שלהם?", ["Open it halfway", "Close it always", "Sleep in different rooms", "Buy a fan"], ["לפתוח אותו חצי", "לסגור אותו תמיד", "לישון בחדרים שונים", "לקנות מאוורר"], "נאמר 'We open it halfway'."]],
    ),
    L(
      "I am sorry I could not come to the meeting this morning. My car would not start, and I had to wait for a mechanic. He said that the battery was old and changed it in ten minutes. I will be at the office after lunch.",
      "אני מצטער שלא יכולתי לבוא לפגישה הבוקר. המכונית שלי לא התניעה והייתי צריך לחכות למכונאי. הוא אמר שהמצבר ישן והחליף אותו בעשר דקות. אהיה במשרד אחרי ארוחת הצהריים.",
      [["Why did he miss the meeting?", "למה הוא פספס את הפגישה?", ["His car would not start", "He was sick", "He forgot", "He was on vacation"], ["המכונית לא התניעה", "הוא היה חולה", "הוא שכח", "הוא היה בחופשה"], "נאמר 'My car would not start'."], ["When will he arrive?", "מתי הוא יגיע?", ["After lunch", "Tomorrow", "Before noon", "Tonight"], ["אחרי ארוחת הצהריים", "מחר", "לפני הצהריים", "הערב"], "נאמר 'after lunch'."]],
    ),
    L(
      "Last night I watched a movie about a man who lost his memory. At the beginning it was slow, and I almost fell asleep. But in the second half, everything changed, and the ending surprised me completely. I would recommend it to anyone who enjoys a good mystery.",
      "אמש צפיתי בסרט על איש שאיבד את זיכרונו. בהתחלה הוא היה איטי, וכמעט נרדמתי. אבל בחצי השני הכול השתנה, והסוף הפתיע אותי לגמרי. הייתי ממליץ עליו לכל מי שאוהב תעלומה טובה.",
      [["How was the beginning?", "איך הייתה ההתחלה?", ["Slow", "Funny", "Scary", "Very fast"], ["איטית", "מצחיקה", "מפחידה", "מהירה מאוד"], "נאמר 'At the beginning it was slow'."], ["Who would he recommend it to?", "למי הוא ימליץ?", ["People who enjoy mystery", "Young children", "Nobody", "Sleepy people"], ["אנשים שאוהבים מסתורין", "ילדים קטנים", "אף אחד", "אנשים ישנוניים"], "נאמר 'anyone who enjoys a good mystery'."]],
    ),
    L(
      "Every year our town holds a big street festival in July. There is live music, food from all over the world and games for children. The main road is closed to cars for the whole weekend. Last year more than ten thousand people came.",
      "בכל שנה העיר שלנו מקיימת פסטיבל רחוב גדול ביולי. יש מוזיקה חיה, אוכל מכל העולם ומשחקים לילדים. הכביש הראשי סגור למכוניות כל סוף השבוע. בשנה שעברה באו יותר מעשרת אלפים אנשים.",
      [["When is the festival?", "מתי הפסטיבל?", ["In July", "In winter", "In May", "In December"], ["ביולי", "בחורף", "במאי", "בדצמבר"], "נאמר 'in July'."], ["How many people came last year?", "כמה אנשים באו בשנה שעברה?", ["More than ten thousand", "About a hundred", "Two thousand", "Fifty"], ["יותר מעשרת אלפים", "בערך מאה", "אלפיים", "חמישים"], "נאמר 'more than ten thousand people'."]],
    ),
    L(
      "Dad, can you pick me up at six instead of five? The teacher wants us to stay and finish the project. If you cannot, I can take the bus, but then I will arrive after dark. Please text me when you read this.",
      "אבא, אתה יכול לאסוף אותי בשש במקום בחמש? המורה רוצה שנישאר ונסיים את הפרויקט. אם אתה לא יכול, אני יכולה לקחת אוטובוס, אבל אז אגיע אחרי שחשוך. בבקשה שלח לי הודעה כשתקרא את זה.",
      [["Why does she want to be picked up later?", "למה היא רוצה שיאספו אותה מאוחר יותר?", ["To finish a project", "To see a friend", "To go shopping", "To eat dinner"], ["לסיים פרויקט", "לפגוש חברה", "לעשות קניות", "לאכול ארוחת ערב"], "נאמר 'stay and finish the project'."], ["What is her other option?", "מהי האפשרות האחרת שלה?", ["Take the bus", "Walk", "Take a taxi", "Stay the night"], ["לקחת אוטובוס", "ללכת ברגל", "לקחת מונית", "להישאר ללון"], "נאמר 'I can take the bus'."]],
    ),
    L(
      "At first I thought my new roommate was shy because he almost never spoke. But after two weeks I found out that he just likes to think before he answers. Now we talk every evening in the kitchen, and I have learned that quiet people often have the best stories.",
      "בהתחלה חשבתי שהשותף החדש שלי ביישן כי הוא כמעט אף פעם לא דיבר. אבל אחרי שבועיים גיליתי שהוא פשוט אוהב לחשוב לפני שהוא עונה. עכשיו אנחנו מדברים כל ערב במטבח, ולמדתי שלאנשים שקטים יש לעיתים קרובות את הסיפורים הכי טובים.",
      [["What did the speaker think at first?", "מה הדובר חשב בהתחלה?", ["The roommate was shy", "The roommate was angry", "The roommate was rich", "The roommate was lazy"], ["השותף ביישן", "השותף כועס", "השותף עשיר", "השותף עצלן"], "נאמר 'I thought my new roommate was shy'."], ["Where do they talk now?", "איפה הם מדברים עכשיו?", ["In the kitchen", "In the garden", "At work", "In the car"], ["במטבח", "בגינה", "בעבודה", "במכונית"], "נאמר 'in the kitchen'."]],
    ),
  ],
};
