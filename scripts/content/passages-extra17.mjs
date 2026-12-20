// Round 17 of additional Reading and Listening content — A2, batch 3.
//
// Continues round 16 toward one reading and one listening for each of the 199
// A2 course days. Same shape: fully bilingual, two questions per item, every
// explanation quoting the text, written from the A1 and A2 word cards so the
// vocabulary gate (CURATED_TOLERANCE in src/services/content.ts) and the level
// rules in `npm run content:audit` let each item through. Topics are tracked in
// docs/CONTENT-TOPICS.md.

const R = (title, text, textHe, glossary, questions) => ({ title, text, textHe, glossary, questions });
const g = (word, partOfSpeech, definition, example, translation) => ({ word, partOfSpeech, definition, example, translation });
const L = (transcript, transcriptHe, questions) => ({ transcript, transcriptHe, questions });

// The right answer is written first and moved to a rotating position, so the
// correct option is not always the first one shown.
let slot = 1;
const q = (question, questionHe, right, rightHe, wrong, wrongHe, explanation) => {
  const at = slot++ % 4;
  const place = (a, r) => [...a.slice(0, at), r, ...a.slice(at)];
  return { question, questionHe, options: place(wrong, right), optionsHe: place(wrongHe, rightHe), correctIndex: at, explanation };
};

// --- READING ---------------------------------------------------------------
export const MORE_READINGS17 = {
  A2: [
    R(
      "A Funny Mistake (טעות מצחיקה)",
      "Yesterday I sent a message to my teacher, but I wanted to send it to my sister. It said, \"I will be home late, and please save me some cake.\" The teacher answered, \"I will try.\" Now everybody in the class knows about my mistake.",
      "אתמול שלחתי הודעה למורה שלי, אבל רציתי לשלוח אותה לאחותי. היה כתוב בה, \"אגיע הביתה מאוחר, ובבקשה שמרי לי קצת עוגה.\" המורה ענתה, \"אנסה.\" עכשיו כל הכיתה יודעת על הטעות שלי.",
      [g("message", "noun", "דברים שכותבים ושולחים", "I sent a message to my teacher.", "הודעה"), g("answer", "verb", "להגיב למישהו", "The teacher answered.", "לענות")],
      [q("Who did the writer want to send the message to?", "למי הכותב רצה לשלוח את ההודעה?", "His sister", "לאחותו", ["His teacher", "His mother", "His friend"], ["למורה שלו", "לאמא שלו", "לחבר שלו"], "כתוב 'I wanted to send it to my sister'."), q("What did the teacher answer?", "מה המורה ענתה?", "I will try", "אנסה", ["No, thank you", "Come home", "That is wrong"], ["לא, תודה", "בוא הביתה", "זה לא נכון"], "כתוב 'I will try'.")],
    ),
    R(
      "Meeting an Old Friend (פוגשים חבר ותיק)",
      "Last Friday I met my old friend Omer at the shopping center. We were in the same class when we were seven, but then he moved to another city. We talked for an hour and drank coffee. Now we plan to meet every month.",
      "ביום שישי שעבר פגשתי את חברי הוותיק עומר בקניון. היינו באותה כיתה כשהיינו בני שבע, אבל אחר כך הוא עבר לעיר אחרת. דיברנו שעה ושתינו קפה. עכשיו אנחנו מתכננים להיפגש כל חודש.",
      [g("plan", "verb", "לחשוב מה לעשות בעתיד", "We plan to meet every month.", "לתכנן"), g("move", "verb", "לעבור לגור במקום אחר", "He moved to another city.", "לעבור דירה")],
      [q("How old were they when they were in the same class?", "בני כמה הם היו כשלמדו באותה כיתה?", "Seven", "שבע", ["Ten", "Fifteen", "Four"], ["עשר", "חמש עשרה", "ארבע"], "כתוב 'when we were seven'."), q("What do they plan now?", "מה הם מתכננים עכשיו?", "To meet every month", "להיפגש כל חודש", ["To move house", "To go abroad", "To change school"], ["לעבור דירה", "לנסוע לחו\"ל", "להחליף בית ספר"], "כתוב 'plan to meet every month'.")],
    ),
    R(
      "A Kind Stranger (אדם זר ונחמד)",
      "I was carrying three heavy bags when one of them broke. The apples rolled all over the street. A man I did not know stopped and helped me pick them up. He even gave me one of his bags, and then he left before I could thank him.",
      "נשאתי שלוש שקיות כבדות כשאחת מהן נקרעה. התפוחים התגלגלו בכל הרחוב. גבר שלא הכרתי עצר ועזר לי לאסוף אותם. הוא אפילו נתן לי אחת מהשקיות שלו, ואז הלך לפני שהספקתי להגיד תודה.",
      [g("stranger", "noun", "מישהו שאנחנו לא מכירים", "A kind stranger helped me.", "אדם זר"), g("heavy", "adjective", "קשה לשאת", "I was carrying heavy bags.", "כבד")],
      [q("What fell on the street?", "מה נפל ברחוב?", "Apples", "תפוחים", ["Books", "Eggs", "Bottles"], ["ספרים", "ביצים", "בקבוקים"], "כתוב 'The apples rolled all over the street'."), q("What did the man give the writer?", "מה האיש נתן לכותב?", "A bag", "שקית", ["Money", "A phone", "A drink"], ["כסף", "טלפון", "משקה"], "כתוב 'gave me one of his bags'.")],
    ),
    R(
      "Saying Sorry (מבקשים סליחה)",
      "I was angry with my brother, and I said some bad words to him. Later I felt terrible. At night I went to his room and said, \"I am sorry.\" He smiled and said it was all right, and we watched a film together.",
      "כעסתי על אחי, ואמרתי לו כמה מילים לא יפות. אחר כך הרגשתי נורא. בלילה נכנסתי לחדר שלו ואמרתי, \"אני מצטער.\" הוא חייך ואמר שזה בסדר, וראינו סרט ביחד.",
      [g("angry", "adjective", "כועס", "I was angry with my brother.", "כועס"), g("terrible", "adjective", "גרוע מאוד", "Later I felt terrible.", "נורא")],
      [q("Why did the writer feel terrible?", "למה הכותב הרגיש נורא?", "He said bad words to his brother", "הוא אמר מילים לא יפות לאחיו", ["He lost a game", "He failed a test", "He broke a window"], ["הוא הפסיד במשחק", "הוא נכשל במבחן", "הוא שבר חלון"], "כתוב 'I said some bad words to him'."), q("What did they do together?", "מה הם עשו ביחד?", "Watched a film", "ראו סרט", ["Played football", "Cooked dinner", "Went for a walk"], ["שיחקו כדורגל", "בישלו ארוחת ערב", "יצאו להליכה"], "כתוב 'we watched a film together'.")],
    ),
    R(
      "A Bad Mood (מצב רוח רע)",
      "Today I woke up in a bad mood, and I did not know why. Nothing was wrong, but I did not want to talk to anybody. My mother gave me a cup of tea and left me alone. After an hour I felt a little better.",
      "היום התעוררתי במצב רוח רע, ולא ידעתי למה. שום דבר לא היה לא בסדר, אבל לא רציתי לדבר עם אף אחד. אמא שלי נתנה לי כוס תה והשאירה אותי לבד. אחרי שעה הרגשתי קצת יותר טוב.",
      [g("mood", "noun", "איך אנחנו מרגישים", "I woke up in a bad mood.", "מצב רוח"), g("alone", "adverb", "בלי אנשים אחרים", "She left me alone.", "לבד")],
      [q("What did Mom give the writer?", "מה אמא נתנה לכותב?", "A cup of tea", "כוס תה", ["A hug and a book", "Some money", "A phone"], ["חיבוק וספר", "קצת כסף", "טלפון"], "כתוב 'a cup of tea'."), q("How did the writer feel after an hour?", "איך הכותב הרגיש אחרי שעה?", "A little better", "קצת יותר טוב", ["Much worse", "Very angry", "Sleepy"], ["הרבה יותר גרוע", "כועס מאוד", "ישנוני"], "כתוב 'a little better'.")],
    ),
    R(
      "Feeling Nervous (מרגישים לחוץ)",
      "Tomorrow I have to speak in front of the whole class. I am so nervous that I cannot eat. My brother told me to practice in front of the mirror. I tried it three times, and now I feel a bit more ready.",
      "מחר אני צריך לדבר מול כל הכיתה. אני כל כך לחוץ שאני לא יכול לאכול. אחי אמר לי להתאמן מול המראה. ניסיתי שלוש פעמים, ועכשיו אני מרגיש קצת יותר מוכן.",
      [g("nervous", "adjective", "לחוץ לפני משהו חשוב", "I am so nervous.", "לחוץ"), g("practice", "verb", "לעשות שוב ושוב כדי להשתפר", "I practice in front of the mirror.", "להתאמן")],
      [q("What does the writer have to do tomorrow?", "מה הכותב צריך לעשות מחר?", "Speak in front of the class", "לדבר מול הכיתה", ["Take a test", "Visit a doctor", "Play a game"], ["לעשות מבחן", "לבקר רופא", "לשחק משחק"], "כתוב 'speak in front of the whole class'."), q("What did the brother say?", "מה האח אמר?", "Practice in front of the mirror", "להתאמן מול המראה", ["Do not go", "Stay at home", "Eat more"], ["לא ללכת", "להישאר בבית", "לאכול יותר"], "כתוב 'practice in front of the mirror'.")],
    ),
    R(
      "Keeping a Promise (עומדים בהבטחה)",
      "I told my little sister that I would take her to the park on Saturday. On Saturday morning it was cold and I wanted to stay in bed. But a promise is a promise, so I got up. We played for two hours, and she held my hand all the way home.",
      "אמרתי לאחותי הקטנה שאקח אותה לפארק בשבת. בשבת בבוקר היה קר ורציתי להישאר במיטה. אבל הבטחה היא הבטחה, אז קמתי. שיחקנו שעתיים, והיא החזיקה לי את היד כל הדרך הביתה.",
      [g("promise", "noun", "מילה שאנחנו נותנים שנעשה משהו", "A promise is a promise.", "הבטחה"), g("hold", "verb", "לאחוז ביד", "She held my hand.", "להחזיק")],
      [q("Where did the writer take his sister?", "לאן הכותב לקח את אחותו?", "To the park", "לפארק", ["To the beach", "To the zoo", "To school"], ["לחוף", "לגן החיות", "לבית הספר"], "כתוב 'take her to the park'."), q("Why did he want to stay in bed?", "למה הוא רצה להישאר במיטה?", "It was cold", "היה קר", ["He was ill", "He was sad", "He was late"], ["הוא היה חולה", "הוא היה עצוב", "הוא איחר"], "כתוב 'it was cold'.")],
    ),
    R(
      "A Good Neighbour (שכנה טובה)",
      "Mrs. Cohen lives next door, and she is eighty years old. Every week I go to her house and help her with her shopping. She always gives me a small cake and tells me stories about the old days. I think she is the best neighbour in the building.",
      "גברת כהן גרה בדלת ליד, והיא בת שמונים. בכל שבוע אני הולך לבית שלה ועוזר לה בקניות. היא תמיד נותנת לי עוגה קטנה ומספרת לי סיפורים על הימים ההם. אני חושב שהיא השכנה הטובה ביותר בבניין.",
      [g("neighbour", "noun", "מי שגר לידנו", "Mrs. Cohen is my neighbour.", "שכן"), g("shopping", "noun", "קניית דברים", "I help her with her shopping.", "קניות")],
      [q("How old is Mrs. Cohen?", "בת כמה גברת כהן?", "Eighty", "שמונים", ["Eighteen", "Sixty", "Forty"], ["שמונה עשרה", "שישים", "ארבעים"], "כתוב 'she is eighty years old'."), q("What does she give the writer?", "מה היא נותנת לכותב?", "A small cake", "עוגה קטנה", ["A book", "Some money", "A flower"], ["ספר", "קצת כסף", "פרח"], "כתוב 'gives me a small cake'.")],
    ),
    R(
      "The New Baby (התינוק החדש)",
      "My aunt had a baby boy last week. We went to the hospital to see him, and he was very small and very quiet. I held him for a minute, and I was afraid to move. His name is Yoav, and he has my aunt's eyes.",
      "דודה שלי ילדה בן בשבוע שעבר. הלכנו לבית החולים לראות אותו, והוא היה קטן מאוד ושקט מאוד. החזקתי אותו דקה, וחששתי לזוז. קוראים לו יואב, ויש לו את העיניים של דודה שלי.",
      [g("baby", "noun", "ילד קטן מאוד", "My aunt had a baby boy.", "תינוק"), g("hospital", "noun", "מקום לחולים", "We went to the hospital.", "בית חולים")],
      [q("What is the baby's name?", "איך קוראים לתינוק?", "Yoav", "יואב", ["Omer", "Noam", "Dan"], ["עומר", "נעם", "דן"], "כתוב 'His name is Yoav'."), q("How did the writer feel when holding the baby?", "איך הכותב הרגיש כשהחזיק את התינוק?", "Afraid to move", "מפחד לזוז", ["Very angry", "Bored", "Hungry"], ["כועס מאוד", "משועמם", "רעב"], "כתוב 'I was afraid to move'.")],
    ),
    R(
      "My Cousin's Visit (הביקור של בן הדוד)",
      "My cousin Amir came to stay with us for the holidays. He lives in a small village, so he loves the big city. We took the train, went to the cinema and ate pizza every night. When he left, my room felt very quiet.",
      "בן הדוד שלי אמיר בא להתארח אצלנו בחופשה. הוא גר בכפר קטן, ולכן הוא אוהב את העיר הגדולה. נסענו ברכבת, הלכנו לקולנוע ואכלנו פיצה כל ערב. כשהוא עזב, החדר שלי הרגיש שקט מאוד.",
      [g("cousin", "noun", "הילד של הדוד או הדודה", "My cousin came to stay.", "בן דוד"), g("village", "noun", "עיירה קטנה מאוד", "He lives in a small village.", "כפר")],
      [q("Where does Amir live?", "איפה אמיר גר?", "In a small village", "בכפר קטן", ["In a big city", "In a different country", "In the writer's house"], ["בעיר גדולה", "בארץ אחרת", "בבית של הכותב"], "כתוב 'He lives in a small village'."), q("What did they eat every night?", "מה הם אכלו כל ערב?", "Pizza", "פיצה", ["Fish", "Soup", "Salad"], ["דג", "מרק", "סלט"], "כתוב 'ate pizza every night'.")],
    ),
    R(
      "A Slow Internet (אינטרנט איטי)",
      "The internet at our house was very slow last night. I wanted to watch a film, but it stopped every minute. My father called the company, and they said there was a problem in our street. This morning it works again, and I can finish the film.",
      "האינטרנט בבית שלנו היה איטי מאוד אתמול בלילה. רציתי לראות סרט, אבל הוא נעצר כל דקה. אבא התקשר לחברה, והם אמרו שיש בעיה ברחוב שלנו. הבוקר הוא עובד שוב, ואני יכול לסיים את הסרט.",
      [g("internet", "noun", "הרשת שמחברת מחשבים", "The internet was slow.", "אינטרנט"), g("company", "noun", "עסק גדול", "My father called the company.", "חברה")],
      [q("What happened to the film?", "מה קרה לסרט?", "It stopped every minute", "הוא נעצר כל דקה", ["It was boring", "It ended early", "It was too loud"], ["הוא היה משעמם", "הוא נגמר מוקדם", "הוא היה חזק מדי"], "כתוב 'it stopped every minute'."), q("Where was the problem?", "איפה הייתה הבעיה?", "In their street", "ברחוב שלהם", ["In the writer's phone", "At school", "In the whole country"], ["בטלפון של הכותב", "בבית הספר", "בכל המדינה"], "כתוב 'a problem in our street'.")],
    ),
    R(
      "The Video Call (שיחת וידאו)",
      "Every Sunday we have a video call with my grandparents in another country. My grandmother always holds the phone too close, and we only see her nose. Grandpa shows us his garden, and the little ones tell them about school. It is not the same as a visit, but we are happy to see them.",
      "בכל יום ראשון יש לנו שיחת וידאו עם סבא וסבתא שלי בארץ אחרת. סבתא תמיד מחזיקה את הטלפון קרוב מדי, ורואים רק את האף שלה. סבא מראה לנו את הגינה שלו, והקטנים מספרים להם על בית הספר. זה לא כמו ביקור, אבל אנחנו שמחים לראות אותם.",
      [g("country", "noun", "מדינה", "My grandparents live in another country.", "מדינה"), g("close", "adverb", "קרוב", "She holds the phone too close.", "קרוב")],
      [q("Why do they only see Grandma's nose?", "למה רואים רק את האף של סבתא?", "She holds the phone too close", "היא מחזיקה את הטלפון קרוב מדי", ["The phone is broken", "She is shy", "It is dark"], ["הטלפון שבור", "היא ביישנית", "חשוך"], "כתוב 'holds the phone too close'."), q("What does Grandpa show them?", "מה סבא מראה להם?", "His garden", "את הגינה שלו", ["His car", "His dog", "His new house"], ["את האוטו שלו", "את הכלב שלו", "את הבית החדש שלו"], "כתוב 'shows us his garden'.")],
    ),
    R(
      "A Lost Password (סיסמה שנשכחה)",
      "I wanted to open my email, but I forgot my password. I tried my name, my birthday and my dog's name, but nothing worked. In the end I asked the website to send me a new one. Now I write my passwords in a small book and keep it in a safe place.",
      "רציתי לפתוח את האימייל שלי, אבל שכחתי את הסיסמה. ניסיתי את השם שלי, את יום ההולדת ואת השם של הכלב, אבל שום דבר לא עבד. בסוף ביקשתי מהאתר שישלח לי חדשה. עכשיו אני כותב את הסיסמאות שלי בספר קטן ושומר אותו במקום בטוח.",
      [g("password", "noun", "מילה סודית כדי להיכנס", "I forgot my password.", "סיסמה"), g("safe", "adjective", "מוגן, בלי סכנה", "I keep it in a safe place.", "בטוח")],
      [q("What did the writer forget?", "מה הכותב שכח?", "His password", "את הסיסמה שלו", ["His phone", "His email address", "His key"], ["את הטלפון שלו", "את כתובת האימייל שלו", "את המפתח שלו"], "כתוב 'I forgot my password'."), q("What does he do now?", "מה הוא עושה עכשיו?", "Writes passwords in a small book", "כותב סיסמאות בספר קטן", ["Uses one password", "Asks a friend", "Never uses email"], ["משתמש בסיסמה אחת", "שואל חבר", "לא משתמש באימייל"], "כתוב 'write my passwords in a small book'.")],
    ),
    R(
      "Charging the Phone (טוענים את הטלפון)",
      "My phone went dead in the middle of the day, and I did not have a charger. I asked three people at the mall, and the fourth one said yes. I sat next to the wall for twenty minutes and waited. Now I always put a small charger in my bag.",
      "הטלפון שלי כבה באמצע היום, ולא היה לי מטען. שאלתי שלושה אנשים בקניון, והרביעי אמר כן. ישבתי ליד הקיר עשרים דקות וחיכיתי. עכשיו אני תמיד שם מטען קטן בתיק.",
      [g("charger", "noun", "מכשיר שנותן חשמל לטלפון", "I did not have a charger.", "מטען"), g("wall", "noun", "קיר", "I sat next to the wall.", "קיר")],
      [q("How many people did the writer ask?", "כמה אנשים הכותב שאל?", "Four", "ארבעה", ["Two", "Ten", "One"], ["שניים", "עשרה", "אחד"], "כתוב 'asked three people... the fourth one said yes'."), q("What does the writer do now?", "מה הכותב עושה עכשיו?", "Carries a small charger", "לוקח מטען קטן", ["Turns off the phone", "Stays at home", "Buys a new phone"], ["מכבה את הטלפון", "נשאר בבית", "קונה טלפון חדש"], "כתוב 'I always put a small charger in my bag'.")],
    ),
    R(
      "Learning to Type (לומדים להקליד)",
      "At school we have a lesson to learn how to type fast. At first I used only two fingers, and I looked at the keys all the time. After a month I use all my fingers and I do not look down. My teacher says I am now the fastest in the class.",
      "בבית הספר יש לנו שיעור שבו לומדים להקליד מהר. בהתחלה השתמשתי רק בשתי אצבעות, והסתכלתי על המקשים כל הזמן. אחרי חודש אני משתמש בכל האצבעות ולא מסתכל למטה. המורה שלי אומרת שאני עכשיו המהיר ביותר בכיתה.",
      [g("type", "verb", "לכתוב על מקלדת", "We learn how to type fast.", "להקליד"), g("finger", "noun", "חלק של היד", "I use all my fingers.", "אצבע")],
      [q("How many fingers did the writer use at first?", "בכמה אצבעות הכותב השתמש בהתחלה?", "Two", "שתיים", ["Ten", "One", "Five"], ["עשר", "אחת", "חמש"], "כתוב 'only two fingers'."), q("What does the teacher say?", "מה המורה אומרת?", "The writer is the fastest", "הכותב המהיר ביותר", ["The writer is slow", "The writer must stop", "The writer is lazy"], ["הכותב איטי", "הכותב חייב להפסיק", "הכותב עצלן"], "כתוב 'the fastest in the class'.")],
    ),
    R(
      "A Photo on My Phone (תמונה בטלפון שלי)",
      "Yesterday I found an old photo on my phone. It was a picture of me and my friends at the beach three years ago. We were all small, and we had big smiles. I sent it to everybody, and they all answered with a funny face.",
      "אתמול מצאתי תמונה ישנה בטלפון שלי. זו הייתה תמונה שלי ושל החברים שלי בחוף לפני שלוש שנים. כולנו היינו קטנים, והיו לנו חיוכים גדולים. שלחתי אותה לכולם, וכולם ענו עם פרצוף מצחיק.",
      [g("photo", "noun", "תמונה שצולמה במצלמה", "I found an old photo.", "תצלום"), g("funny", "adjective", "גורם לצחוק", "They answered with a funny face.", "מצחיק")],
      [q("Where was the photo taken?", "איפה התמונה צולמה?", "At the beach", "בחוף", ["At school", "At home", "At a party"], ["בבית הספר", "בבית", "במסיבה"], "כתוב 'at the beach three years ago'."), q("What did the friends do?", "מה החברים עשו?", "They sent a funny face", "הם שלחו פרצוף מצחיק", ["They called the writer", "They did not answer", "They were angry"], ["הם התקשרו לכותב", "הם לא ענו", "הם כעסו"], "כתוב 'answered with a funny face'.")],
    ),
    R(
      "The Computer Game (משחק המחשב)",
      "My brother plays a computer game every afternoon. Last week my parents said he plays too much, so now he can play only one hour a day. At first he was angry, but now he goes outside to play football with his friends. He says he feels much better.",
      "אחי משחק במשחק מחשב כל אחר צהריים. בשבוע שעבר ההורים שלי אמרו שהוא משחק יותר מדי, ולכן עכשיו הוא יכול לשחק רק שעה ביום. בהתחלה הוא כעס, אבל עכשיו הוא יוצא החוצה לשחק כדורגל עם החברים. הוא אומר שהוא מרגיש הרבה יותר טוב.",
      [g("game", "noun", "משהו שמשחקים בו", "He plays a computer game.", "משחק"), g("outside", "adverb", "מחוץ לבית", "He goes outside to play.", "בחוץ")],
      [q("How long can he play now?", "כמה זמן הוא יכול לשחק עכשיו?", "One hour a day", "שעה ביום", ["All day", "Three hours", "Ten minutes"], ["כל היום", "שלוש שעות", "עשר דקות"], "כתוב 'only one hour a day'."), q("What does he do instead?", "מה הוא עושה במקום זה?", "Plays football outside", "משחק כדורגל בחוץ", ["Watches TV", "Sleeps", "Reads books"], ["צופה בטלוויזיה", "ישן", "קורא ספרים"], "כתוב 'goes outside to play football'.")],
    ),
    R(
      "A Wrong Number (מספר לא נכון)",
      "Yesterday the phone rang and a woman said, \"Hello, is that the pizza shop?\" I told her she had the wrong number. A minute later she called again, and again after that. At last I said, \"Okay, I will bring you a pizza,\" and we both laughed.",
      "אתמול הטלפון צלצל ואישה אמרה, \"שלום, זו חנות הפיצה?\" אמרתי לה שהמספר לא נכון. דקה אחר כך היא התקשרה שוב, ושוב אחרי זה. בסוף אמרתי, \"בסדר, אביא לך פיצה,\" ושנינו צחקנו.",
      [g("wrong", "adjective", "לא נכון", "She had the wrong number.", "שגוי"), g("laugh", "verb", "לעשות קול כשמשהו מצחיק", "We both laughed.", "לצחוק")],
      [q("What did the woman want?", "מה האישה רצתה?", "The pizza shop", "את חנות הפיצה", ["A taxi", "The school", "A doctor"], ["מונית", "את בית הספר", "רופא"], "כתוב 'is that the pizza shop?'."), q("How did it end?", "איך זה נגמר?", "They laughed", "הם צחקו", ["She shouted", "He called the police", "She stopped calling"], ["היא צעקה", "הוא התקשר למשטרה", "היא הפסיקה להתקשר"], "כתוב 'we both laughed'.")],
    ),
    R(
      "Learning Chess (לומדים שחמט)",
      "My grandfather is teaching me how to play chess. He says the most important thing is to think before you move. I lost the first ten games, but yesterday I won. Grandpa smiled and said, \"Now the real game begins.\"",
      "סבא שלי מלמד אותי לשחק שחמט. הוא אומר שהדבר החשוב ביותר הוא לחשוב לפני שזזים. הפסדתי בעשרת המשחקים הראשונים, אבל אתמול ניצחתי. סבא חייך ואמר, \"עכשיו המשחק האמיתי מתחיל.\"",
      [g("chess", "noun", "משחק לוח לשני שחקנים", "My grandfather teaches me chess.", "שחמט"), g("important", "adjective", "שווה לתת לו תשומת לב", "The most important thing is to think.", "חשוב")],
      [q("What does Grandpa say is most important?", "מה סבא אומר שהוא החשוב ביותר?", "To think before you move", "לחשוב לפני שזזים", ["To play fast", "To win", "To be quiet"], ["לשחק מהר", "לנצח", "להיות שקט"], "כתוב 'think before you move'."), q("How many games did the writer lose first?", "בכמה משחקים הכותב הפסיד קודם?", "Ten", "עשרה", ["One", "Three", "Twenty"], ["אחד", "שלושה", "עשרים"], "כתוב 'lost the first ten games'.")],
    ),
    R(
      "Painting a Picture (מציירים ציור)",
      "On Saturday I painted a picture of our garden. I used green for the trees, yellow for the flowers and blue for the sky. It took me three hours, and my hands were full of color. My mother put the picture on the kitchen wall.",
      "בשבת ציירתי ציור של הגינה שלנו. השתמשתי בירוק לעצים, בצהוב לפרחים ובכחול לשמיים. זה לקח לי שלוש שעות, והידיים שלי היו מלאות צבע. אמא שמה את הציור על קיר המטבח.",
      [g("picture", "noun", "ציור או תצלום", "I painted a picture of our garden.", "תמונה"), g("color", "noun", "אדום, כחול, צהוב וכו'", "My hands were full of color.", "צבע")],
      [q("What did the writer paint?", "מה הכותב צייר?", "The garden", "את הגינה", ["The sea", "A person", "The school"], ["את הים", "אדם", "את בית הספר"], "כתוב 'a picture of our garden'."), q("Where did Mom put the picture?", "איפה אמא שמה את התמונה?", "On the kitchen wall", "על קיר המטבח", ["In the bedroom", "In a box", "In the yard"], ["בחדר השינה", "בקופסה", "בחצר"], "כתוב 'on the kitchen wall'.")],
    ),
    R(
      "A Book I Love (ספר שאני אוהב)",
      "My favourite book is about a boy who finds a map in his grandfather's house. The map takes him to a secret place near the sea. I have read the book four times, and each time I find something new. I always tell my friends to read it.",
      "הספר האהוב עליי עוסק בילד שמוצא מפה בבית של סבא שלו. המפה לוקחת אותו למקום סודי ליד הים. קראתי את הספר ארבע פעמים, ובכל פעם אני מוצא משהו חדש. אני תמיד אומר לחברים שלי לקרוא אותו.",
      [g("map", "noun", "ציור שמראה איך להגיע למקום", "The boy finds a map.", "מפה"), g("secret", "adjective", "שאף אחד לא יודע עליו", "It is a secret place.", "סודי")],
      [q("What does the boy find?", "מה הילד מוצא?", "A map", "מפה", ["A coin", "A key", "A letter"], ["מטבע", "מפתח", "מכתב"], "כתוב 'finds a map'."), q("How many times has the writer read the book?", "כמה פעמים הכותב קרא את הספר?", "Four times", "ארבע פעמים", ["Once", "Twice", "Ten times"], ["פעם אחת", "פעמיים", "עשר פעמים"], "כתוב 'read the book four times'.")],
    ),
    R(
      "Knitting with Grandma (סורגים עם סבתא)",
      "Grandma is teaching me how to make a scarf with wool. At first all my lines were crooked, and she laughed. Now I can make a straight line, and I am making a red scarf for my father. I hope it will be ready before winter.",
      "סבתא מלמדת אותי איך לסרוג צעיף מצמר. בהתחלה כל השורות שלי היו עקומות, והיא צחקה. עכשיו אני יכול לסרוג שורה ישרה, ואני סורג צעיף אדום לאבא שלי. אני מקווה שהוא יהיה מוכן לפני החורף.",
      [g("wool", "noun", "חומר רך מכבשים", "I make a scarf with wool.", "צמר"), g("straight", "adjective", "לא עקום", "I can make a straight line.", "ישר")],
      [q("Who is the scarf for?", "בשביל מי הצעיף?", "The writer's father", "אבא של הכותב", ["Grandma", "The writer's sister", "A friend"], ["סבתא", "אחותו של הכותב", "חבר"], "כתוב 'a red scarf for my father'."), q("What was the problem at first?", "מה הייתה הבעיה בהתחלה?", "The lines were crooked", "השורות היו עקומות", ["The wool was old", "It was too hot", "The scarf was too small"], ["הצמר היה ישן", "היה חם מדי", "הצעיף היה קטן מדי"], "כתוב 'all my lines were crooked'.")],
    ),
    R(
      "Playing Cards (משחקים בקלפים)",
      "On rainy days my family plays cards at the kitchen table. My father always says he will win, but my mother wins most of the time. We play for fun, not for money. Last night my little brother won, and he did a dance around the room.",
      "בימים גשומים המשפחה שלי משחקת בקלפים ליד שולחן המטבח. אבא תמיד אומר שהוא ינצח, אבל אמא מנצחת רוב הזמן. אנחנו משחקים בשביל הכיף, לא בשביל כסף. אתמול בלילה אחי הקטן ניצח, והוא רקד בכל החדר.",
      [g("cards", "noun", "קלפים למשחק", "My family plays cards.", "קלפים"), g("win", "verb", "להצליח במשחק", "My mother wins most of the time.", "לנצח")],
      [q("Who wins most of the time?", "מי מנצח רוב הזמן?", "Mother", "אמא", ["Father", "The little brother", "The writer"], ["אבא", "האח הקטן", "הכותב"], "כתוב 'my mother wins most of the time'."), q("What did the little brother do after he won?", "מה האח הקטן עשה אחרי שניצח?", "He danced", "הוא רקד", ["He cried", "He went to sleep", "He called a friend"], ["הוא בכה", "הוא הלך לישון", "הוא התקשר לחבר"], "כתוב 'he did a dance around the room'.")],
    ),
    R(
      "The Drum Class (שיעור תופים)",
      "I started to learn the drums three months ago. At home I practice on a pillow, because the real drums are too loud for the neighbours. My teacher says I have a good feeling for music. Next month I will play in the school show.",
      "התחלתי ללמוד תופים לפני שלושה חודשים. בבית אני מתאמן על כרית, כי התופים האמיתיים חזקים מדי לשכנים. המורה שלי אומר שיש לי תחושה טובה למוזיקה. בחודש הבא אנגן בהופעה של בית הספר.",
      [g("drums", "noun", "כלי נגינה שמכים עליו", "I started to learn the drums.", "תופים"), g("pillow", "noun", "מה שמניחים מתחת לראש בשינה", "I practice on a pillow.", "כרית")],
      [q("Why does the writer practice on a pillow?", "למה הכותב מתאמן על כרית?", "The drums are too loud for the neighbours", "התופים חזקים מדי לשכנים", ["He has no drums", "The pillow is soft", "His mother asked"], ["אין לו תופים", "הכרית רכה", "אמא ביקשה"], "כתוב 'too loud for the neighbours'."), q("When will he play in the show?", "מתי הוא ינגן בהופעה?", "Next month", "בחודש הבא", ["Tomorrow", "Next year", "Next week"], ["מחר", "בשנה הבאה", "בשבוע הבא"], "כתוב 'Next month I will play'.")],
    ),
    R(
      "Fishing with Dad (דגים עם אבא)",
      "Last Saturday my father and I went fishing at the lake. We woke up before the sun and sat quietly by the water. For three hours we caught nothing, but then my line moved. It was a small fish, and I let it go back into the lake.",
      "בשבת שעברה אבא ואני יצאנו לדוג באגם. קמנו לפני השמש וישבנו בשקט ליד המים. במשך שלוש שעות לא תפסנו כלום, אבל אז החוט שלי זז. זה היה דג קטן, ושחררתי אותו חזרה לאגם.",
      [g("lake", "noun", "מים גדולים באמצע היבשה", "We went fishing at the lake.", "אגם"), g("fish", "noun", "חיה שחיה במים", "It was a small fish.", "דג")],
      [q("How long did they catch nothing?", "כמה זמן הם לא תפסו כלום?", "Three hours", "שלוש שעות", ["One hour", "All day", "Ten minutes"], ["שעה", "כל היום", "עשר דקות"], "כתוב 'For three hours we caught nothing'."), q("What did the writer do with the fish?", "מה הכותב עשה עם הדג?", "Let it go", "שחרר אותו", ["Cooked it", "Took it home", "Sold it"], ["בישל אותו", "לקח אותו הביתה", "מכר אותו"], "כתוב 'I let it go back into the lake'.")],
    ),
    R(
      "Gardening on the Balcony (גינה במרפסת)",
      "We do not have a garden, but we have a big balcony. My mother grows tomatoes, onions and small flowers in pots. Every morning I give them water before school. Last week we ate our first tomato, and it tasted wonderful.",
      "אין לנו גינה, אבל יש לנו מרפסת גדולה. אמא שלי מגדלת עגבניות, בצל ופרחים קטנים בעציצים. בכל בוקר אני נותן להם מים לפני בית הספר. בשבוע שעבר אכלנו את העגבנייה הראשונה שלנו, והיא הייתה טעימה להפליא.",
      [g("balcony", "noun", "חלק פתוח של דירה", "We have a big balcony.", "מרפסת"), g("grow", "verb", "לטפח צמחים", "My mother grows tomatoes.", "לגדל")],
      [q("Where does the family grow plants?", "איפה המשפחה מגדלת צמחים?", "On the balcony", "במרפסת", ["In a big garden", "On the roof", "At school"], ["בגינה גדולה", "על הגג", "בבית הספר"], "כתוב 'a big balcony'."), q("What does the writer do every morning?", "מה הכותב עושה כל בוקר?", "Gives the plants water", "משקה את הצמחים", ["Cuts flowers", "Picks tomatoes", "Cleans the pots"], ["חותך פרחים", "קוטף עגבניות", "מנקה את העציצים"], "כתוב 'I give them water before school'.")],
    ),
    R(
      "Flying a Kite (מעיפים עפיפון)",
      "On a windy day at the beach, my uncle brought a big red kite. He showed me how to hold the string and run into the wind. The kite went up and up until it was very small in the sky. Then the string broke, and we watched it fly far away.",
      "ביום סוער בחוף, דוד שלי הביא עפיפון אדום גדול. הוא הראה לי איך להחזיק את החוט ולרוץ אל הרוח. העפיפון עלה וגבה עד שהיה קטן מאוד בשמיים. אז החוט נקרע, והסתכלנו עליו עף רחוק.",
      [g("kite", "noun", "משחק שעף ברוח", "My uncle brought a big kite.", "עפיפון"), g("string", "noun", "חוט דק", "He showed me how to hold the string.", "חוט")],
      [q("What color was the kite?", "באיזה צבע היה העפיפון?", "Red", "אדום", ["Blue", "Green", "Yellow"], ["כחול", "ירוק", "צהוב"], "כתוב 'a big red kite'."), q("What happened at the end?", "מה קרה בסוף?", "The string broke", "החוט נקרע", ["The kite fell in the sea", "It started to rain", "The uncle went home"], ["העפיפון נפל לים", "התחיל גשם", "הדוד הלך הביתה"], "כתוב 'the string broke'.")],
    ),
    R(
      "Movie Night (ערב סרט)",
      "Every Thursday we have movie night at home. We take turns to choose the film, and my father makes snacks in the kitchen. We turn off the lights and sit together on the sofa. Last week my sister chose a sad film, and we all cried.",
      "בכל יום חמישי יש לנו ערב סרט בבית. אנחנו מתחלפים בבחירת הסרט, ואבא מכין חטיפים במטבח. אנחנו מכבים את האורות ויושבים ביחד על הספה. בשבוע שעבר אחותי בחרה סרט עצוב, וכולנו בכינו.",
      [g("turn", "noun", "התור שלך לעשות משהו", "We take turns to choose.", "תור"), g("sad", "adjective", "לא שמח", "My sister chose a sad film.", "עצוב")],
      [q("When is movie night?", "מתי ערב הסרט?", "Every Thursday", "בכל יום חמישי", ["Every Monday", "Every Saturday", "Every day"], ["בכל יום שני", "בכל שבת", "כל יום"], "כתוב 'Every Thursday'."), q("Why did they cry last week?", "למה הם בכו בשבוע שעבר?", "The film was sad", "הסרט היה עצוב", ["They were tired", "The film was funny", "They were hungry"], ["הם היו עייפים", "הסרט היה מצחיק", "הם היו רעבים"], "כתוב 'a sad film'.")],
    ),
    R(
      "Dance Class (שיעור ריקוד)",
      "My sister goes to a dance class twice a week. At first she was shy and stood at the back. Now she is not afraid, and she dances in the front row. Next month she will dance in a show, and the whole family will come to watch.",
      "אחותי הולכת לשיעור ריקוד פעמיים בשבוע. בהתחלה היא הייתה ביישנית ועמדה מאחור. עכשיו היא לא מפחדת, והיא רוקדת בשורה הראשונה. בחודש הבא היא תרקוד בהופעה, וכל המשפחה תבוא לצפות.",
      [g("shy", "adjective", "מתביישים לדבר עם אנשים", "At first she was shy.", "ביישן"), g("row", "noun", "אנשים בקו אחד", "She dances in the front row.", "שורה")],
      [q("How often does she go to dance class?", "באיזו תדירות היא הולכת לשיעור ריקוד?", "Twice a week", "פעמיים בשבוע", ["Every day", "Once a month", "Three times a week"], ["כל יום", "פעם בחודש", "שלוש פעמים בשבוע"], "כתוב 'twice a week'."), q("Where does she stand now?", "איפה היא עומדת עכשיו?", "In the front row", "בשורה הראשונה", ["At the back", "Outside", "On the left"], ["מאחור", "בחוץ", "משמאל"], "כתוב 'dances in the front row'.")],
    ),
    R(
      "Running in the Park (רצים בפארק)",
      "I run in the park every Tuesday and Thursday with my neighbour. We start slowly and talk, and then we run faster. A few weeks ago I could only run for five minutes. Now I can run for half an hour without stopping.",
      "אני רץ בפארק בכל יום שלישי וחמישי עם השכן שלי. אנחנו מתחילים לאט ומדברים, ואחר כך רצים מהר יותר. לפני כמה שבועות יכולתי לרוץ רק חמש דקות. עכשיו אני יכול לרוץ חצי שעה בלי לעצור.",
      [g("slowly", "adverb", "לא מהר", "We start slowly.", "לאט"), g("stop", "verb", "להפסיק לזוז", "I can run without stopping.", "לעצור")],
      [q("Who does the writer run with?", "עם מי הכותב רץ?", "His neighbour", "השכן שלו", ["His brother", "His teacher", "His dog"], ["אחיו", "המורה שלו", "הכלב שלו"], "כתוב 'with my neighbour'."), q("How long can he run now?", "כמה זמן הוא יכול לרוץ עכשיו?", "Half an hour", "חצי שעה", ["Five minutes", "Two hours", "One minute"], ["חמש דקות", "שעתיים", "דקה"], "כתוב 'half an hour without stopping'.")],
    ),
    R(
      "Collecting Stamps (אוספים בולים)",
      "My grandfather collects stamps from all over the world. He keeps them in big books and knows the story of every one. Last week he gave me a stamp from Japan, and it has a picture of a bird. I put it in a special box and I will never lose it.",
      "סבא שלי אוסף בולים מכל העולם. הוא שומר אותם בספרים גדולים ויודע את הסיפור של כל אחד. בשבוע שעבר הוא נתן לי בול מיפן, ויש עליו תמונה של ציפור. שמתי אותו בקופסה מיוחדת ולעולם לא אאבד אותו.",
      [g("stamp", "noun", "מדבקה קטנה על מכתב", "He collects stamps.", "בול"), g("collect", "verb", "לשמור הרבה דברים מאותו סוג", "My grandfather collects stamps.", "לאסוף")],
      [q("Where is the stamp from?", "מאיפה הבול?", "Japan", "יפן", ["Italy", "Brazil", "Egypt"], ["איטליה", "ברזיל", "מצרים"], "כתוב 'a stamp from Japan'."), q("What is on the stamp?", "מה מופיע על הבול?", "A bird", "ציפור", ["A flower", "A boat", "A king"], ["פרח", "סירה", "מלך"], "כתוב 'a picture of a bird'.")],
    ),
    R(
      "The Magic Show (הצגת קסמים)",
      "At my cousin's birthday there was a magic show. The man took a coin from my ear and made a rabbit come out of a hat. We all laughed and said, \"wow!\" I still do not know how he did it.",
      "ביום ההולדת של בן הדוד שלי הייתה הצגת קסמים. האיש הוציא מטבע מהאוזן שלי והוציא ארנב מכובע. כולנו צחקנו ואמרנו וואו. אני עדיין לא יודע איך הוא עשה את זה.",
      [g("magic", "noun", "טריקים שנראים בלתי אפשריים", "There was a magic show.", "קסם"), g("rabbit", "noun", "חיה קטנה עם אוזניים ארוכות", "A rabbit came out of a hat.", "ארנב")],
      [q("What came out of the hat?", "מה יצא מהכובע?", "A rabbit", "ארנב", ["A bird", "A coin", "A flower"], ["ציפור", "מטבע", "פרח"], "כתוב 'a rabbit come out of a hat'."), q("Where did the man take the coin from?", "מאיפה האיש הוציא את המטבע?", "The writer's ear", "האוזן של הכותב", ["His pocket", "A box", "The table"], ["הכיס שלו", "קופסה", "השולחן"], "כתוב 'took a coin from my ear'.")],
    ),
    R(
      "A Windy Day (יום סוער)",
      "Yesterday the wind was so strong that I could hardly walk to school. My hat flew away, and I ran after it down the street. A man caught it and gave it back with a smile. When I arrived, my hair looked like a bird's nest.",
      "אתמול הרוח הייתה כל כך חזקה שבקושי יכולתי ללכת לבית הספר. הכובע שלי עף, ורצתי אחריו ברחוב. איש תפס אותו והחזיר לי אותו עם חיוך. כשהגעתי, השיער שלי נראה כמו קן ציפורים.",
      [g("wind", "noun", "אוויר שזז חזק", "The wind was very strong.", "רוח"), g("catch", "verb", "לתפוס משהו שעף", "A man caught my hat.", "לתפוס")],
      [q("What flew away?", "מה עף?", "The writer's hat", "הכובע של הכותב", ["His bag", "His coat", "His book"], ["התיק שלו", "המעיל שלו", "הספר שלו"], "כתוב 'My hat flew away'."), q("Who gave it back?", "מי החזיר אותו?", "A man", "איש", ["A teacher", "A friend", "A girl"], ["מורה", "חבר", "ילדה"], "כתוב 'A man caught it and gave it back'.")],
    ),
    R(
      "The First Rain (הגשם הראשון)",
      "After a long dry summer, the first rain came last night. I opened my window and listened to the sound. The street smelled fresh, and in the morning there were small puddles everywhere. My little brother jumped in every single one.",
      "אחרי קיץ יבש וארוך, הגשם הראשון הגיע אמש. פתחתי את החלון והקשבתי לקול. הרחוב הריח רענן, ובבוקר היו שלוליות קטנות בכל מקום. אחי הקטן קפץ בכל אחת מהן.",
      [g("puddle", "noun", "מים קטנים על הכביש", "There were puddles everywhere.", "שלולית"), g("fresh", "adjective", "נקי וחדש", "The street smelled fresh.", "רענן")],
      [q("When did the first rain come?", "מתי הגשם הראשון הגיע?", "Last night", "אמש", ["This morning", "Last week", "Yesterday afternoon"], ["הבוקר", "בשבוע שעבר", "אתמול אחר הצהריים"], "כתוב 'came last night'."), q("What did the little brother do?", "מה האח הקטן עשה?", "Jumped in the puddles", "קפץ בשלוליות", ["Stayed in bed", "Drew a picture", "Ran to school"], ["נשאר במיטה", "צייר ציור", "רץ לבית הספר"], "כתוב 'jumped in every single one'.")],
    ),
    R(
      "A Hot Night (לילה חם)",
      "It was so hot last night that I could not sleep. I opened all the windows, but there was no wind. At two in the morning I went to the kitchen and ate ice cream from the fridge. At last I fell asleep on the sofa, under the fan.",
      "היה כל כך חם אמש שלא יכולתי לישון. פתחתי את כל החלונות, אבל לא הייתה רוח. בשתיים בלילה הלכתי למטבח ואכלתי גלידה מהמקרר. לבסוף נרדמתי על הספה, מתחת למאוורר.",
      [g("fan", "noun", "מכשיר שמזיז אוויר", "I fell asleep under the fan.", "מאוורר"), g("fridge", "noun", "מקום שמחזיק אוכל קר", "I took ice cream from the fridge.", "מקרר")],
      [q("Why could the writer not sleep?", "למה הכותב לא הצליח לישון?", "It was very hot", "היה חם מאוד", ["It was noisy", "He was hungry", "He was afraid"], ["היה רועש", "הוא היה רעב", "הוא פחד"], "כתוב 'so hot last night'."), q("Where did the writer fall asleep?", "איפה הכותב נרדם?", "On the sofa", "על הספה", ["In his bed", "On the balcony", "In the kitchen"], ["במיטה שלו", "במרפסת", "במטבח"], "כתוב 'fell asleep on the sofa'.")],
    ),
    R(
      "Snow on the Mountain (שלג בהר)",
      "Last winter we went to the mountain in the north to see the snow. My brother and I made a snowman and played in the snow all morning. My hands were so cold that I could not feel them. In the cafe we had hot chocolate and dried our gloves.",
      "בחורף שעבר הלכנו להר בצפון לראות שלג. אחי ואני בנינו איש שלג ושיחקנו בשלג כל הבוקר. הידיים שלי היו כל כך קרות שלא הרגשתי אותן. בבית הקפה שתינו שוקו חם וייבשנו את הכפפות.",
      [g("snow", "noun", "קרח לבן שיורד מהשמיים", "We went to see the snow.", "שלג"), g("glove", "noun", "בגד ליד", "We dried our gloves.", "כפפה")],
      [q("What did the brothers make?", "מה האחים בנו?", "A snowman", "איש שלג", ["A boat", "A car", "A house"], ["סירה", "אוטו", "בית"], "כתוב 'made a snowman'."), q("What did they have in the cafe?", "מה היה להם בבית הקפה?", "Hot chocolate", "שוקו חם", ["Tea", "Orange juice", "Coffee"], ["תה", "מיץ תפוזים", "קפה"], "כתוב 'hot chocolate'.")],
    ),
    R(
      "A Storm at Night (סערה בלילה)",
      "Last night there was a big storm. The thunder was so loud that the windows shook. My little sister came to my bed because she was afraid. I told her a story, and in the end we both fell asleep.",
      "אמש הייתה סערה גדולה. הרעם היה כל כך חזק שהחלונות רעדו. אחותי הקטנה באה למיטה שלי כי פחדה. סיפרתי לה סיפור, ובסוף שתינו נרדמנו.",
      [g("storm", "noun", "מזג אוויר עם רוח וגשם חזקים", "There was a big storm.", "סערה"), g("thunder", "noun", "הקול החזק בסערה", "The thunder was very loud.", "רעם")],
      [q("Why did the sister come to the writer's bed?", "למה האחות באה למיטה של הכותב?", "She was afraid", "היא פחדה", ["She was cold", "She was hungry", "She wanted to play"], ["היא הייתה קרה", "היא הייתה רעבה", "היא רצתה לשחק"], "כתוב 'because she was afraid'."), q("What did the writer do?", "מה הכותב עשה?", "Told her a story", "סיפר לה סיפור", ["Called Mom", "Turned on the light", "Went outside"], ["התקשר לאמא", "הדליק את האור", "יצא החוצה"], "כתוב 'I told her a story'.")],
    ),
    R(
      "The Rainbow (קשת בענן)",
      "After the rain stopped, a big rainbow appeared over our school. All the children ran into the yard to look at it. We counted seven colors, but some of us only saw six. Our teacher said that every person sees colors a little differently.",
      "אחרי שהגשם נפסק, קשת גדולה הופיעה מעל בית הספר שלנו. כל הילדים רצו לחצר כדי להסתכל עליה. ספרנו שבעה צבעים, אבל חלק מאיתנו ראו רק שישה. המורה שלנו אמרה שכל אדם רואה צבעים קצת אחרת.",
      [g("rainbow", "noun", "קשת צבעונית בשמיים", "A rainbow appeared.", "קשת בענן"), g("appear", "verb", "להופיע", "A rainbow appeared over our school.", "להופיע")],
      [q("How many colors did most children count?", "כמה צבעים רוב הילדים ספרו?", "Seven", "שבעה", ["Three", "Ten", "Two"], ["שלושה", "עשרה", "שניים"], "כתוב 'We counted seven colors'."), q("What did the teacher say?", "מה המורה אמרה?", "People see colors a little differently", "אנשים רואים צבעים קצת אחרת", ["The rainbow is not real", "It will rain again", "Go back inside"], ["הקשת לא אמיתית", "ירד שוב גשם", "חזרו פנימה"], "כתוב 'every person sees colors a little differently'.")],
    ),
  ],
};

// --- LISTENING -------------------------------------------------------------
export const MORE_LISTENINGS17 = {
  A2: [
    L(
      "Hello, this is the doctor's office. I am calling about your appointment tomorrow at four. Your usual doctor is ill, so another doctor will see you. If you prefer a different day, please call us back. The number is on our website.",
      "שלום, זה משרד הרופא. אני מתקשרת בקשר לתור שלך מחר בארבע. הרופא הרגיל שלך חולה, ולכן רופא אחר יראה אותך. אם אתה מעדיף יום אחר, בבקשה חזור אלינו. המספר באתר שלנו.",
      [q("When is the appointment?", "מתי התור?", "Tomorrow at four", "מחר בארבע", ["Today at four", "Tomorrow at ten", "On Friday"], ["היום בארבע", "מחר בעשר", "ביום שישי"], "נאמר 'tomorrow at four'."), q("Why will a different doctor see the patient?", "למה רופא אחר יראה את המטופל?", "The usual doctor is ill", "הרופא הרגיל חולה", ["He is on holiday", "He left the job", "He is late"], ["הוא בחופשה", "הוא עזב את העבודה", "הוא מאחר"], "נאמר 'is ill'.")],
    ),
    L(
      "Hi, everyone. My name is Dana, and I live in apartment six. On Saturday it is my birthday, and I am going to have a small party in the evening. There may be some music, so I am sorry for the noise. You are all welcome to come and have a piece of cake.",
      "היי לכולם. קוראים לי דנה, ואני גרה בדירה שש. בשבת יש לי יום הולדת, ואני הולכת לעשות מסיבה קטנה בערב. אולי תהיה מוזיקה, ולכן אני מתנצלת על הרעש. כולכם מוזמנים לבוא ולאכול חתיכת עוגה.",
      [q("Which apartment does Dana live in?", "באיזו דירה דנה גרה?", "Number six", "מספר שש", ["Number two", "Number ten", "Number sixteen"], ["מספר שתיים", "מספר עשר", "מספר שש עשרה"], "נאמר 'apartment six'."), q("What does she offer her neighbours?", "מה היא מציעה לשכנים שלה?", "A piece of cake", "חתיכת עוגה", ["A free ticket", "A meal", "A present"], ["כרטיס חינם", "ארוחה", "מתנה"], "נאמר 'a piece of cake'.")],
    ),
    L(
      "Excuse me, I have lost my cat. She is small and grey, and she has a white spot on her nose. Her name is Mitzi. I last saw her yesterday near the park. If you see her, please call me. My number is on this paper.",
      "סליחה, איבדתי את החתולה שלי. היא קטנה ואפורה, ויש לה כתם לבן על האף. קוראים לה מיצי. ראיתי אותה לאחרונה אתמול ליד הפארק. אם אתם רואים אותה, בבקשה התקשרו אליי. המספר שלי על הנייר הזה.",
      [q("What does the cat look like?", "איך החתולה נראית?", "Small and grey, with a white nose spot", "קטנה ואפורה, עם כתם לבן על האף", ["Big and black", "Small and brown", "White with big eyes"], ["גדולה ושחורה", "קטנה וחומה", "לבנה עם עיניים גדולות"], "נאמר 'small and grey... white spot on her nose'."), q("Where did the woman see her last?", "איפה האישה ראתה אותה לאחרונה?", "Near the park", "ליד הפארק", ["At school", "In the market", "At home"], ["בבית הספר", "בשוק", "בבית"], "נאמר 'near the park'.")],
    ),
    L(
      "Hello, this is the school office. The class play is on Thursday at six in the evening. Tickets are free, but you must take one at the front desk. Each family can have four tickets. The doors open at half past five.",
      "שלום, זה משרד בית הספר. ההצגה של הכיתה תתקיים ביום חמישי בשש בערב. הכרטיסים חינם, אבל צריך לקחת כרטיס בדלפק הקבלה. כל משפחה יכולה לקבל ארבעה כרטיסים. הדלתות נפתחות בחמש וחצי.",
      [q("How much are the tickets?", "כמה עולים הכרטיסים?", "They are free", "הם חינם", ["Ten shekels", "Twenty shekels", "Five shekels"], ["עשרה שקלים", "עשרים שקלים", "חמישה שקלים"], "נאמר 'Tickets are free'."), q("How many tickets can a family have?", "כמה כרטיסים משפחה יכולה לקבל?", "Four", "ארבעה", ["Two", "Six", "One"], ["שניים", "שישה", "אחד"], "נאמר 'four tickets'.")],
    ),
    L(
      "Hi, this is the bike shop. Your bike is ready. We changed the front wheel and fixed the brakes. It costs one hundred and twenty shekels. We are open until seven today, and tomorrow from nine to five.",
      "היי, זו חנות האופניים. האופניים שלך מוכנים. החלפנו את הגלגל הקדמי ותיקנו את הבלמים. זה עולה מאה ועשרים שקלים. אנחנו פתוחים היום עד שבע, ומחר מתשע עד חמש.",
      [q("What did the shop change?", "מה החנות החליפה?", "The front wheel", "את הגלגל הקדמי", ["The seat", "The bell", "The light"], ["את המושב", "את הפעמון", "את האור"], "נאמר 'changed the front wheel'."), q("How much does it cost?", "כמה זה עולה?", "A hundred and twenty shekels", "מאה ועשרים שקלים", ["Twelve shekels", "Two hundred shekels", "Fifty shekels"], ["שנים עשר שקלים", "מאתיים שקלים", "חמישים שקלים"], "נאמר 'one hundred and twenty shekels'.")],
    ),
    L(
      "Welcome to the camp. Here are the rules. First, always stay with your group. Second, never go into the water without a teacher. Third, keep the camp clean and do not leave food outside. Dinner is at seven, and everybody must be in bed by ten.",
      "ברוכים הבאים לקייטנה. הנה הכללים. ראשית, תמיד הישארו עם הקבוצה שלכם. שנית, לעולם אל תיכנסו למים בלי מורה. שלישית, שמרו על נקיון המחנה ואל תשאירו אוכל בחוץ. ארוחת הערב בשבע, וכולם חייבים להיות במיטה עד עשר.",
      [q("When must everybody be in bed?", "מתי כולם חייבים להיות במיטה?", "By ten", "עד עשר", ["By seven", "By midnight", "By nine"], ["עד שבע", "עד חצות", "עד תשע"], "נאמר 'in bed by ten'."), q("What is the rule about the water?", "מה הכלל לגבי המים?", "Never go in without a teacher", "לעולם לא להיכנס בלי מורה", ["Always swim alone", "Do not drink it", "Wash in it"], ["תמיד לשחות לבד", "לא לשתות אותם", "להתרחץ בהם"], "נאמר 'never go into the water without a teacher'.")],
    ),
    L(
      "Hi, it is Nir. I am at the train station, and my train is late again. I think I will arrive at your house at about nine, not eight. Please start dinner without me. I am bringing a cake from the shop near the station.",
      "היי, זה ניר. אני בתחנת הרכבת, והרכבת שלי מאחרת שוב. אני חושב שאגיע לבית שלך בערך בתשע, לא בשמונה. בבקשה תתחילו את ארוחת הערב בלעדיי. אני מביא עוגה מהחנות שליד התחנה.",
      [q("When will Nir arrive?", "מתי ניר יגיע?", "At about nine", "בערך בתשע", ["At eight", "At ten", "Tomorrow"], ["בשמונה", "בעשר", "מחר"], "נאמר 'at about nine, not eight'."), q("What is he bringing?", "מה הוא מביא?", "A cake", "עוגה", ["Flowers", "Bread", "A game"], ["פרחים", "לחם", "משחק"], "נאמר 'I am bringing a cake'.")],
    ),
    L(
      "Good morning, and welcome to the sports center. The swimming lesson for beginners is at ten in the pool. The lesson for older children is at eleven. Please take a shower before you go in, and leave your shoes in the box by the door.",
      "בוקר טוב, וברוכים הבאים למרכז הספורט. שיעור השחייה למתחילים הוא בעשר בבריכה. השיעור לילדים גדולים יותר הוא באחת עשרה. בבקשה התקלחו לפני שאתם נכנסים, והשאירו את הנעליים בארגז ליד הדלת.",
      [q("When is the lesson for beginners?", "מתי השיעור למתחילים?", "At ten", "בעשר", ["At eleven", "At nine", "At noon"], ["באחת עשרה", "בתשע", "בצהריים"], "נאמר 'for beginners is at ten'."), q("Where should people leave their shoes?", "איפה אנשים צריכים להשאיר את הנעליים?", "In the box by the door", "בארגז ליד הדלת", ["In the pool", "In the car", "At home"], ["בבריכה", "באוטו", "בבית"], "נאמר 'in the box by the door'.")],
    ),
    L(
      "Hello, this is Mr. Ben from the next building. Somebody left a blue bicycle in front of my door, and I cannot get out. If it is yours, please move it today. If not, I will call the city. Thank you very much.",
      "שלום, כאן מר בן מהבניין הסמוך. מישהו השאיר אופניים כחולים מול הדלת שלי, ואני לא יכול לצאת. אם הם שלך, בבקשה הזיזו אותם היום. אם לא, אתקשר לעירייה. תודה רבה.",
      [q("What is in front of Mr. Ben's door?", "מה נמצא מול הדלת של מר בן?", "A blue bicycle", "אופניים כחולים", ["A big box", "A black car", "A dog"], ["קופסה גדולה", "אוטו שחור", "כלב"], "נאמר 'a blue bicycle'."), q("What will he do if nobody moves it?", "מה הוא יעשה אם אף אחד לא יזיז אותם?", "Call the city", "יתקשר לעירייה", ["Take it home", "Sell it", "Break it"], ["יקח אותם הביתה", "ימכור אותם", "ישבור אותם"], "נאמר 'I will call the city'.")],
    ),
    L(
      "Hi, this is Aunt Ruth. I just bought a new apartment, and I want to invite you all for the first dinner. It is on the third floor, and there is no lift, so please do not bring heavy things. Come on Friday at seven, and bring your good mood.",
      "היי, זו דודה רות. בדיוק קניתי דירה חדשה, ואני רוצה להזמין את כולכם לארוחת הערב הראשונה. היא בקומה השלישית, ואין מעלית, אז בבקשה אל תביאו דברים כבדים. בואו ביום שישי בשבע, והביאו מצב רוח טוב.",
      [q("Why should they not bring heavy things?", "למה לא להביא דברים כבדים?", "There is no lift", "אין מעלית", ["The door is small", "It is far", "It is raining"], ["הדלת קטנה", "זה רחוק", "יורד גשם"], "נאמר 'there is no lift'."), q("When is the dinner?", "מתי ארוחת הערב?", "On Friday at seven", "ביום שישי בשבע", ["On Monday", "On Sunday at six", "Tomorrow at noon"], ["ביום שני", "ביום ראשון בשש", "מחר בצהריים"], "נאמר 'Friday at seven'.")],
    ),
    L(
      "Welcome to the zoo. The big cats eat at eleven, and the monkeys eat at noon. The bird show starts at two near the lake. Please do not give food to the animals, and keep your hands away from the fence. Have a wonderful day.",
      "ברוכים הבאים לגן החיות. החתולים הגדולים אוכלים באחת עשרה, והקופים אוכלים בצהריים. הצגת הציפורים מתחילה בשתיים ליד האגם. בבקשה אל תתנו אוכל לחיות, והרחיקו את הידיים מהגדר. שיהיה לכם יום נפלא.",
      [q("When do the monkeys eat?", "מתי הקופים אוכלים?", "At noon", "בצהריים", ["At eleven", "At two", "At six"], ["באחת עשרה", "בשתיים", "בשש"], "נאמר 'monkeys eat at noon'."), q("Where is the bird show?", "איפה הצגת הציפורים?", "Near the lake", "ליד האגם", ["At the gate", "At the cafe", "Next to the cats"], ["בשער", "בבית הקפה", "ליד החתולים"], "נאמר 'near the lake'.")],
    ),
    L(
      "Hi, it is Mom. I am at the shop, and they have your size in the blue sports shoes. They cost two hundred shekels, which is a bit expensive. Do you want me to buy them or should I look in another shop? Please send me a message soon.",
      "היי, זו אמא. אני בחנות, ויש להם את המידה שלך בנעלי הספורט הכחולות. הן עולות מאתיים שקלים, וזה קצת יקר. אתה רוצה שאקנה אותן או שאחפש בחנות אחרת? בבקשה שלח לי הודעה בקרוב.",
      [q("What does Mom ask?", "מה אמא שואלת?", "If he wants the shoes", "אם הוא רוצה את הנעליים", ["Where he is", "What he wants to eat", "When he will be home"], ["איפה הוא", "מה הוא רוצה לאכול", "מתי הוא יהיה בבית"], "נאמר 'Do you want me to buy them'."), q("How much are the shoes?", "כמה עולות הנעליים?", "Two hundred shekels", "מאתיים שקלים", ["Twenty shekels", "A hundred shekels", "Four hundred shekels"], ["עשרים שקלים", "מאה שקלים", "ארבע מאות שקלים"], "נאמר 'two hundred shekels'.")],
    ),
    L(
      "This is a message for all passengers on the ferry. The sea is not calm today, so please sit down and hold on. Do not walk around while the boat is moving. We will arrive on the island in thirty minutes. Thank you for traveling with us.",
      "זו הודעה לכל הנוסעים במעבורת. הים לא רגוע היום, אז בבקשה שבו והחזיקו חזק. אל תסתובבו בזמן שהסירה נוסעת. נגיע לאי בעוד שלושים דקות. תודה שנסעתם איתנו.",
      [q("Why should passengers sit down?", "למה נוסעים צריכים לשבת?", "The sea is not calm", "הים לא רגוע", ["The boat is full", "It is late", "The captain is tired"], ["המעבורת מלאה", "מאוחר", "הקברניט עייף"], "נאמר 'The sea is not calm'."), q("How long until they arrive?", "כמה זמן עד שיגיעו?", "Thirty minutes", "שלושים דקות", ["Three hours", "Ten minutes", "One day"], ["שלוש שעות", "עשר דקות", "יום אחד"], "נאמר 'in thirty minutes'.")],
    ),
    L(
      "Hello, I would like to ask about the English course. How much does it cost, and how long is each lesson? I am sixteen, and I have studied English for six years. I can come on Monday and Wednesday after school. Please call me back on this number.",
      "שלום, הייתי רוצה לשאול על קורס האנגלית. כמה הוא עולה, וכמה זמן נמשך כל שיעור? אני בן שש עשרה, ולמדתי אנגלית שש שנים. אני יכול לבוא ביום שני וביום רביעי אחרי בית הספר. בבקשה חזרו אליי במספר הזה.",
      [q("How old is the boy?", "בן כמה הילד?", "Sixteen", "שש עשרה", ["Six", "Sixty", "Twenty"], ["שש", "שישים", "עשרים"], "נאמר 'I am sixteen'."), q("When can he come?", "מתי הוא יכול לבוא?", "Monday and Wednesday", "ביום שני וביום רביעי", ["Every day", "Friday only", "Sunday and Thursday"], ["כל יום", "רק ביום שישי", "ביום ראשון וחמישי"], "נאמר 'Monday and Wednesday after school'.")],
    ),
    L(
      "Good evening. This is the weather for the weekend. On Friday it will be sunny and warm. On Saturday there will be clouds in the north and some rain in the afternoon. On Sunday the sun comes back, and it will be a good day for the beach.",
      "ערב טוב. זו תחזית מזג האוויר לסוף השבוע. ביום שישי יהיה שמשי וחמים. בשבת יהיו עננים בצפון וקצת גשם אחר הצהריים. ביום ראשון השמש חוזרת, ויהיה יום טוב לחוף.",
      [q("What will the weather be on Saturday?", "איך יהיה מזג האוויר בשבת?", "Clouds and some rain", "עננים וקצת גשם", ["Hot and sunny", "Snow", "Very windy"], ["חם ושמשי", "שלג", "סוער מאוד"], "נאמר 'clouds... some rain in the afternoon'."), q("When is a good day for the beach?", "מתי זה יום טוב לחוף?", "Sunday", "יום ראשון", ["Saturday", "Monday", "Thursday"], ["שבת", "יום שני", "יום חמישי"], "נאמר 'On Sunday... a good day for the beach'.")],
    ),
    L(
      "Hi, it is Liat. I am calling about the history homework. Do we have to write one page or two? And is it about the old city or about the museum? I was ill on Tuesday, so I did not hear what the teacher said. Thank you so much.",
      "היי, זאת ליאת. אני מתקשרת בקשר לשיעורי הבית בהיסטוריה. צריך לכתוב עמוד אחד או שניים? וזה על העיר העתיקה או על המוזיאון? הייתי חולה ביום שלישי, אז לא שמעתי מה המורה אמרה. תודה רבה.",
      [q("Why does Liat call?", "למה ליאת מתקשרת?", "To ask about the homework", "כדי לשאול על שיעורי הבית", ["To say hello", "To invite a friend", "To say sorry"], ["כדי להגיד שלום", "כדי להזמין חבר", "כדי להתנצל"], "נאמר 'calling about the history homework'."), q("Why does she not know about it?", "למה היא לא יודעת על זה?", "She was ill on Tuesday", "היא הייתה חולה ביום שלישי", ["She was late", "She lost her book", "She was on a trip"], ["היא איחרה", "היא איבדה את הספר", "היא הייתה בטיול"], "נאמר 'I was ill on Tuesday'.")],
    ),
    L(
      "Welcome to the town market. Today the fruit is very cheap because it is the last day of the week. Apples are five shekels a kilo, and oranges are four. At the end of the street you can find fresh fish and cheese. Please bring your own bags.",
      "ברוכים הבאים לשוק העיר. היום הפירות זולים מאוד כי זה היום האחרון של השבוע. תפוחים עולים חמישה שקלים לקילו, ותפוזים ארבעה. בסוף הרחוב אפשר למצוא דגים טריים וגבינה. בבקשה הביאו שקיות משלכם.",
      [q("How much are apples?", "כמה עולים תפוחים?", "Five shekels a kilo", "חמישה שקלים לקילו", ["Four shekels a kilo", "Ten shekels a kilo", "One shekel"], ["ארבעה שקלים לקילו", "עשרה שקלים לקילו", "שקל אחד"], "נאמר 'Apples are five shekels a kilo'."), q("What should people bring?", "מה אנשים צריכים להביא?", "Their own bags", "שקיות משלהם", ["Water", "A map", "Coins only"], ["מים", "מפה", "רק מטבעות"], "נאמר 'bring your own bags'.")],
    ),
    L(
      "Hi, it is your brother. I have some great news. I passed my driving test today, so now I can drive the car! I will take you to school tomorrow if you like. Mom and Dad are very happy. We will have a family dinner tonight to celebrate.",
      "היי, זה אחיך. יש לי חדשות מצוינות. עברתי היום את מבחן הנהיגה, אז עכשיו אני יכול לנהוג באוטו! אקח אותך מחר לבית הספר אם תרצה. אמא ואבא שמחים מאוד. נעשה הערב ארוחת ערב משפחתית כדי לחגוג.",
      [q("What was the brother's news?", "מה החדשות של האח?", "He passed his driving test", "הוא עבר את מבחן הנהיגה", ["He bought a car", "He got a job", "He won a game"], ["הוא קנה אוטו", "הוא קיבל עבודה", "הוא ניצח במשחק"], "נאמר 'I passed my driving test'."), q("What will the family do tonight?", "מה המשפחה תעשה הערב?", "Have a family dinner", "תאכל ארוחת ערב משפחתית", ["Go to the cinema", "Go on a trip", "Wash the car"], ["תלך לקולנוע", "תצא לטיול", "תשטוף את האוטו"], "נאמר 'a family dinner tonight to celebrate'.")],
    ),
    L(
      "Attention, please. Today the library will close at one o'clock, not at six. We have a small problem with the computers, and the workers need to fix them. You can still return books at the desk until noon. The library will open as usual tomorrow.",
      "לתשומת לבכם, בבקשה. היום הספרייה תיסגר באחת, לא בשש. יש לנו בעיה קטנה במחשבים, והעובדים צריכים לתקן אותם. עדיין אפשר להחזיר ספרים בדלפק עד הצהריים. מחר הספרייה תיפתח כרגיל.",
      [q("When will the library close today?", "מתי הספרייה תיסגר היום?", "At one o'clock", "באחת", ["At six", "At noon", "At nine"], ["בשש", "בצהריים", "בתשע"], "נאמר 'close at one o'clock, not at six'."), q("What is the problem?", "מה הבעיה?", "The computers", "המחשבים", ["The lights", "The roof", "The books"], ["האורות", "הגג", "הספרים"], "נאמר 'a small problem with the computers'.")],
    ),
    L(
      "Hello, this is Yossi from the building committee. On Sunday we are going to paint the stairs. Please do not leave anything on the stairs on Saturday night. The paint will be wet for one day, so you can use the lift. We are sorry for the trouble.",
      "שלום, כאן יוסי מוועד הבית. ביום ראשון אנחנו הולכים לצבוע את המדרגות. בבקשה אל תשאירו שום דבר במדרגות במוצאי שבת. הצבע יהיה רטוב יום אחד, אז אפשר להשתמש במעלית. אנחנו מצטערים על הטרחה.",
      [q("What will they paint?", "מה הם יצבעו?", "The stairs", "את המדרגות", ["The roof", "The doors", "The windows"], ["את הגג", "את הדלתות", "את החלונות"], "נאמר 'paint the stairs'."), q("What can people use for one day?", "במה אנשים יכולים להשתמש ליום אחד?", "The lift", "המעלית", ["The back door", "The roof", "The yard"], ["הדלת האחורית", "הגג", "החצר"], "נאמר 'you can use the lift'.")],
    ),
    L(
      "Hi, it is Maya. I am so sorry, but I forgot your birthday present at home. I will bring it to you tomorrow after school, I promise. It is a book about the sea, and I think you will like it. Happy birthday again, and have a great party.",
      "היי, זאת מאיה. אני מצטערת מאוד, אבל שכחתי את מתנת יום ההולדת שלך בבית. אביא לך אותה מחר אחרי בית הספר, אני מבטיחה. זה ספר על הים, ואני חושבת שתאהב אותו. יום הולדת שמח שוב, ושתהיה לך מסיבה נהדרת.",
      [q("What did Maya forget?", "מה מאיה שכחה?", "The birthday present", "את מתנת יום ההולדת", ["The party", "Her phone", "The cake"], ["את המסיבה", "את הטלפון שלה", "את העוגה"], "נאמר 'I forgot your birthday present'."), q("What is the present?", "מהי המתנה?", "A book about the sea", "ספר על הים", ["A game", "A shirt", "A watch"], ["משחק", "חולצה", "שעון"], "נאמר 'a book about the sea'.")],
    ),
    L(
      "Good afternoon, passengers. We are now flying over the mountains. If you look out of the window on the left, you can see the snow. The weather in the city is sunny, and the time there is ten past three. We will land in forty minutes.",
      "צהריים טובים, נוסעים. אנחנו טסים כעת מעל ההרים. אם תסתכלו מהחלון שמשמאל, תוכלו לראות את השלג. מזג האוויר בעיר שמשי, והשעה שם שלוש ועשר. ננחת בעוד ארבעים דקות.",
      [q("What can passengers see on the left?", "מה הנוסעים יכולים לראות משמאל?", "Snow", "שלג", ["The sea", "A city", "A river"], ["את הים", "עיר", "נהר"], "נאמר 'you can see the snow'."), q("What is the weather in the city?", "איך מזג האוויר בעיר?", "Sunny", "שמשי", ["Rainy", "Cold and foggy", "Windy"], ["גשום", "קר וערפילי", "סוער"], "נאמר 'sunny'.")],
    ),
    L(
      "Hello, this is a message for the parents of the football team. Because of the heat, tomorrow's game will start at six in the evening, not at noon. Please bring plenty of water for the children. The game is still at the same field near the school.",
      "שלום, זו הודעה להורי קבוצת הכדורגל. בגלל החום, המשחק של מחר יתחיל בשש בערב, לא בצהריים. בבקשה הביאו הרבה מים לילדים. המשחק עדיין באותו מגרש ליד בית הספר.",
      [q("Why is the game later?", "למה המשחק מאוחר יותר?", "Because of the heat", "בגלל החום", ["Because of the rain", "The field is closed", "The coach is ill"], ["בגלל הגשם", "המגרש סגור", "המאמן חולה"], "נאמר 'Because of the heat'."), q("When will the game start?", "מתי המשחק יתחיל?", "At six in the evening", "בשש בערב", ["At noon", "At nine", "At four"], ["בצהריים", "בתשע", "בארבע"], "נאמר 'at six in the evening'.")],
    ),
    L(
      "Hi, it is Eli. I am at the supermarket, and I cannot find the rice you asked for. There is only brown rice and very small packs. Do you want me to take the brown rice? Also, they have a sale on chicken, so I can buy two for the price of one.",
      "היי, זה אלי. אני בסופרמרקט, ואני לא מוצא את האורז שביקשת. יש רק אורז מלא וחבילות קטנות מאוד. אתה רוצה שאקח את האורז המלא? וגם, יש להם מבצע על עוף, אז אפשר לקנות שניים במחיר של אחד.",
      [q("What problem does Eli have?", "מה הבעיה של אלי?", "He cannot find the rice", "הוא לא מוצא את האורז", ["He lost his money", "The shop is closed", "He lost his bag"], ["הוא איבד את הכסף", "החנות סגורה", "הוא איבד את התיק"], "נאמר 'I cannot find the rice'."), q("What is on sale?", "מה במבצע?", "Chicken", "עוף", ["Fish", "Milk", "Bread"], ["דג", "חלב", "לחם"], "נאמר 'a sale on chicken'.")],
    ),
    L(
      "Good morning, class. Today I want to tell you about our class trip. We will go to the sea in two weeks, on Wednesday. The bus leaves at eight, and we come back at four. Please give me the permission paper from your parents by Friday.",
      "בוקר טוב, כיתה. היום אני רוצה לספר לכם על טיול הכיתה שלנו. נלך לים בעוד שבועיים, ביום רביעי. האוטובוס יוצא בשמונה, ואנחנו חוזרים בארבע. בבקשה תנו לי את דף ההסכמה מההורים עד יום שישי.",
      [q("When is the trip?", "מתי הטיול?", "In two weeks, on Wednesday", "בעוד שבועיים, ביום רביעי", ["Tomorrow", "Next month", "On Friday"], ["מחר", "בחודש הבא", "ביום שישי"], "נאמר 'in two weeks, on Wednesday'."), q("What must the students give the teacher?", "מה התלמידים צריכים לתת למורה?", "A paper from their parents", "דף מההורים", ["Some money", "A photo", "A book"], ["קצת כסף", "תמונה", "ספר"], "נאמר 'the permission paper from your parents'.")],
    ),
    L(
      "Hello, this is the coffee shop on the corner. We found a pink scarf on one of our chairs yesterday. It is soft, and it has small white flowers on it. If it is yours, you can come and take it at any time. We are open from seven to seven.",
      "שלום, זה בית הקפה בפינה. מצאנו אתמול צעיף ורוד על אחד הכיסאות שלנו. הוא רך, ויש עליו פרחים לבנים קטנים. אם הוא שלך, אפשר לבוא ולקחת אותו בכל זמן. אנחנו פתוחים משבע עד שבע.",
      [q("What did the shop find?", "מה בית הקפה מצא?", "A pink scarf", "צעיף ורוד", ["A blue hat", "A green bag", "A black coat"], ["כובע כחול", "תיק ירוק", "מעיל שחור"], "נאמר 'a pink scarf'."), q("What is on the scarf?", "מה יש על הצעיף?", "Small white flowers", "פרחים לבנים קטנים", ["Big stars", "Red lines", "Blue letters"], ["כוכבים גדולים", "פסים אדומים", "אותיות כחולות"], "נאמר 'small white flowers on it'.")],
    ),
    L(
      "Hi, it is Grandpa. Grandma and I are going to visit you next week, from Tuesday to Friday. We are coming by train, and we will arrive at about noon. Please do not make a big lunch, because we will eat on the train. I cannot wait to see you all.",
      "היי, זה סבא. סבתא ואני נבוא לבקר אתכם בשבוע הבא, מיום שלישי עד יום שישי. אנחנו מגיעים ברכבת, ונגיע בערך בצהריים. בבקשה אל תכינו ארוחת צהריים גדולה, כי נאכל ברכבת. אני לא יכול לחכות לראות את כולכם.",
      [q("How long will the grandparents stay?", "כמה זמן הסבא והסבתא יישארו?", "From Tuesday to Friday", "מיום שלישי עד יום שישי", ["One night", "Two weeks", "One month"], ["לילה אחד", "שבועיים", "חודש"], "נאמר 'from Tuesday to Friday'."), q("How are they coming?", "איך הם מגיעים?", "By train", "ברכבת", ["By car", "By bus", "By plane"], ["באוטו", "באוטובוס", "במטוס"], "נאמר 'We are coming by train'.")],
    ),
    L(
      "Welcome to the nature walk. Please stay on the path, because the plants on both sides are special. If you see a snake, stay calm and walk away slowly. Do not pick the flowers or take any stones home. The walk is two kilometers long and takes one hour.",
      "ברוכים הבאים להליכה בטבע. בבקשה הישארו על השביל, כי הצמחים משני הצדדים מיוחדים. אם אתם רואים נחש, הישארו רגועים והתרחקו לאט. אל תקטפו פרחים ואל תיקחו אבנים הביתה. ההליכה באורך שני קילומטרים ונמשכת שעה.",
      [q("What should people do if they see a snake?", "מה אנשים צריכים לעשות אם הם רואים נחש?", "Stay calm and walk away slowly", "להישאר רגועים ולהתרחק לאט", ["Run fast", "Shout loudly", "Take a photo up close"], ["לרוץ מהר", "לצעוק חזק", "לצלם מקרוב"], "נאמר 'stay calm and walk away slowly'."), q("How long is the walk?", "כמה זמן ההליכה?", "One hour", "שעה", ["Five hours", "Ten minutes", "All day"], ["חמש שעות", "עשר דקות", "כל היום"], "נאמר 'takes one hour'.")],
    ),
    L(
      "Hello, this is the school bus company. Because of the rain, there is a delay on the road near the bridge. Bus number seven will be fifteen minutes late tomorrow morning. Please wait at the stop and keep your umbrella with you. Thank you for understanding.",
      "שלום, זו חברת אוטובוסי בית הספר. בגלל הגשם, יש עיכוב בכביש ליד הגשר. אוטובוס מספר שבע יאחר בחמש עשרה דקות מחר בבוקר. בבקשה המתינו בתחנה והחזיקו את המטרייה איתכם. תודה על ההבנה.",
      [q("Which bus will be late?", "איזה אוטובוס יאחר?", "Number seven", "מספר שבע", ["Number two", "Number seventeen", "Number twelve"], ["מספר שתיים", "מספר שבע עשרה", "מספר שתים עשרה"], "נאמר 'Bus number seven'."), q("Why is there a delay?", "למה יש עיכוב?", "Because of the rain", "בגלל הגשם", ["Because of a strike", "A road accident", "The bus is broken"], ["בגלל שביתה", "תאונת דרכים", "האוטובוס מקולקל"], "נאמר 'Because of the rain'.")],
    ),
    L(
      "Hi, it is Tal. I want to ask you something. Next Saturday is my sister's birthday, and I want to buy her a gift. She likes music and books. Can you come with me to the mall on Thursday after school and help me choose? I will buy you a drink after that.",
      "היי, זה טל. אני רוצה לשאול אותך משהו. בשבת הבאה יום ההולדת של אחותי, ואני רוצה לקנות לה מתנה. היא אוהבת מוזיקה וספרים. אתה יכול לבוא איתי לקניון ביום חמישי אחרי בית הספר ולעזור לי לבחור? אקנה לך משקה אחרי זה.",
      [q("What does Tal need to buy?", "מה טל צריך לקנות?", "A gift for his sister", "מתנה לאחותו", ["A drink", "A phone", "A new bag"], ["משקה", "טלפון", "תיק חדש"], "נאמר 'buy her a gift'."), q("What does Tal offer his friend?", "מה טל מציע לחבר שלו?", "A drink", "משקה", ["A book", "Some money", "A ticket"], ["ספר", "קצת כסף", "כרטיס"], "נאמר 'I will buy you a drink'.")],
    ),
    L(
      "This is the school nurse. A few children in the school have a cold, so please wash your hands often and do not share your bottle. If you feel ill, tell your teacher at once. Stay at home if you have a high temperature. Thank you, and stay healthy.",
      "זו אחות בית הספר. כמה ילדים בבית הספר מצוננים, ולכן בבקשה שטפו ידיים לעתים קרובות ואל תתחלקו בבקבוק. אם אתם מרגישים חולים, אמרו למורה מיד. הישארו בבית אם יש לכם חום גבוה. תודה, והישארו בריאים.",
      [q("What should children not share?", "מה ילדים לא צריכים לחלוק?", "Their bottle", "את הבקבוק שלהם", ["Their books", "Their toys", "Their lunch"], ["את הספרים שלהם", "את הצעצועים שלהם", "את ארוחת הצהריים שלהם"], "נאמר 'do not share your bottle'."), q("When should a child stay at home?", "מתי ילד צריך להישאר בבית?", "With a high temperature", "עם חום גבוה", ["When it rains", "After a game", "When tired"], ["כשיורד גשם", "אחרי משחק", "כשהוא עייף"], "נאמר 'Stay at home if you have a high temperature'.")],
    ),
    L(
      "Hello, this is Mr. Green, your son's music teacher. I wanted to tell you that he is doing very well on the piano. He practices every day, and he learned a new song this week. If he keeps going like this, he can play in the school show.",
      "שלום, כאן מר גרין, מורה למוזיקה של בנך. רציתי להגיד לכם שהוא מצליח מאוד בפסנתר. הוא מתאמן כל יום, ולמד שיר חדש השבוע. אם הוא ימשיך כך, הוא יכול לנגן בהופעה של בית הספר.",
      [q("What does the teacher say about the boy?", "מה המורה אומר על הילד?", "He is doing very well", "הוא מצליח מאוד", ["He is always late", "He does not practice", "He is too loud"], ["הוא תמיד מאחר", "הוא לא מתאמן", "הוא רועש מדי"], "נאמר 'doing very well on the piano'."), q("What could the boy do?", "מה הילד יכול לעשות?", "Play in the school show", "לנגן בהופעה של בית הספר", ["Win money", "Go to another school", "Teach other children"], ["לזכות בכסף", "ללכת לבית ספר אחר", "ללמד ילדים אחרים"], "נאמר 'play in the school show'.")],
    ),
    L(
      "Hi, this is the sandwich shop. You ordered a cheese sandwich, but we only have a chicken one now. I am very sorry. Do you want the chicken sandwich, or should we put the cheese one on tomorrow's order? You can choose, and we will give you a free coffee.",
      "היי, זו חנות הכריכים. הזמנת כריך גבינה, אבל עכשיו יש לנו רק כריך עוף. אני מצטערת מאוד. אתה רוצה את כריך העוף, או שנכניס את כריך הגבינה להזמנה של מחר? אתה יכול לבחור, ונתן לך קפה חינם.",
      [q("What is the problem?", "מה הבעיה?", "There is no cheese sandwich", "אין כריך גבינה", ["The shop is closed", "The bread is old", "The price is higher"], ["החנות סגורה", "הלחם ישן", "המחיר גבוה יותר"], "נאמר 'we only have a chicken one now'."), q("What will the customer get for free?", "מה הלקוח יקבל בחינם?", "A coffee", "קפה", ["A cake", "A drink and a cake", "A second sandwich"], ["עוגה", "משקה ועוגה", "כריך שני"], "נאמר 'a free coffee'.")],
    ),
    L(
      "Good evening, everyone. Tonight's dinner is a special one, because my daughter finished school today. She had very good marks, and we are all proud of her. Please raise your glasses and say, \"To the future!\" Now let's eat and enjoy the evening.",
      "ערב טוב לכולם. ארוחת הערב היום מיוחדת, כי בתי סיימה היום את בית הספר. היו לה ציונים טובים מאוד, ואנחנו כולנו גאים בה. בבקשה הרימו את הכוסות ואמרו, \"לעתיד!\" עכשיו בואו נאכל ונהנה מהערב.",
      [q("Why is the dinner special?", "למה ארוחת הערב מיוחדת?", "The daughter finished school", "הבת סיימה את בית הספר", ["It is a birthday", "It is a wedding", "It is a holiday"], ["זה יום הולדת", "זו חתונה", "זה חג"], "נאמר 'my daughter finished school today'."), q("What do the guests say?", "מה האורחים אומרים?", "To the future!", "לעתיד!", ["Happy birthday!", "Good luck!", "Thank you!"], ["יום הולדת שמח!", "בהצלחה!", "תודה!"], "נאמר 'To the future!'.")],
    ),
    L(
      "Welcome to the information desk. If you need a taxi, the stand is outside on the left. The buses to the city leave from the second gate. The toilets are down the stairs and to the right. If you are lost, please ask me, and I will be happy to help.",
      "ברוכים הבאים לדלפק המידע. אם אתם צריכים מונית, התחנה בחוץ משמאל. האוטובוסים לעיר יוצאים מהשער השני. השירותים במורד המדרגות ומימין. אם הלכתם לאיבוד, בבקשה שאלו אותי, ואשמח לעזור.",
      [q("Where is the taxi stand?", "איפה תחנת המוניות?", "Outside on the left", "בחוץ משמאל", ["Down the stairs", "At the second gate", "On the right"], ["במורד המדרגות", "בשער השני", "מימין"], "נאמר 'outside on the left'."), q("Where do the buses leave from?", "מאיפה האוטובוסים יוצאים?", "The second gate", "השער השני", ["The first gate", "The front desk", "The roof"], ["השער הראשון", "דלפק הקבלה", "הגג"], "נאמר 'from the second gate'.")],
    ),
    L(
      "Hi, it is Dad. I am on my way home, and I am going to be a little late. There is a lot of traffic near the mall. Please do not wait for me for dinner. I will eat when I arrive, and then I can help you with your math homework.",
      "היי, זה אבא. אני בדרך הביתה, ואאחר קצת. יש הרבה פקקים ליד הקניון. בבקשה אל תחכו לי עם ארוחת הערב. אוכל כשאגיע, ואז אוכל לעזור לך בשיעורי הבית במתמטיקה.",
      [q("Why is Dad late?", "למה אבא מאחר?", "There is a lot of traffic", "יש הרבה פקקים", ["His car is broken", "He is at a meeting", "He is shopping"], ["האוטו שלו מקולקל", "הוא בפגישה", "הוא בקניות"], "נאמר 'a lot of traffic near the mall'."), q("What will Dad help with later?", "במה אבא יעזור אחר כך?", "Math homework", "שיעורי בית במתמטיקה", ["Cooking", "Cleaning", "A drawing"], ["בישול", "ניקיון", "ציור"], "נאמר 'help you with your math homework'.")],
    ),
    L(
      "Good morning, and welcome to our school. Today is the open day for new students. First there is a tour of the classrooms, then a short show in the hall. After that you can meet the teachers and ask any question. There are drinks and cake in the yard.",
      "בוקר טוב, וברוכים הבאים לבית הספר שלנו. היום הוא יום פתוח לתלמידים חדשים. קודם יש סיור בכיתות, אחר כך הצגה קצרה באולם. אחרי זה אפשר לפגוש את המורים ולשאול כל שאלה. יש משקאות ועוגה בחצר.",
      [q("What comes first?", "מה בא קודם?", "A tour of the classrooms", "סיור בכיתות", ["A show", "Cake in the yard", "A test"], ["הצגה", "עוגה בחצר", "מבחן"], "נאמר 'First there is a tour of the classrooms'."), q("Where are the drinks and cake?", "איפה המשקאות והעוגה?", "In the yard", "בחצר", ["In the hall", "In the library", "In the classroom"], ["באולם", "בספרייה", "בכיתה"], "נאמר 'in the yard'.")],
    ),
    L(
      "Hello, this is the water company. Tomorrow morning there will be no water in your street from eight until noon. We are fixing a big problem under the road. Please fill some bottles tonight, and thank you for your help.",
      "שלום, זו חברת המים. מחר בבוקר לא יהיו מים ברחוב שלכם משמונה עד הצהריים. אנחנו מתקנים בעיה גדולה מתחת לכביש. בבקשה מלאו כמה בקבוקים הלילה, ותודה על העזרה.",
      [q("When will there be no water?", "מתי לא יהיו מים?", "Tomorrow from eight until noon", "מחר משמונה עד הצהריים", ["All week", "Tonight", "Tomorrow evening"], ["כל השבוע", "הלילה", "מחר בערב"], "נאמר 'from eight until noon'."), q("What should people do tonight?", "מה אנשים צריכים לעשות הלילה?", "Fill some bottles", "למלא כמה בקבוקים", ["Go to the sea", "Buy a new tap", "Call the company"], ["ללכת לים", "לקנות ברז חדש", "להתקשר לחברה"], "נאמר 'fill some bottles tonight'.")],
    ),
    L(
      "Hi, it is Rami. I am sorry about yesterday. I said some things that I did not mean, and I felt bad all night. Can we meet after school and talk? I will buy you a drink at the cafe. You are one of my best friends, and I do not want to lose you.",
      "היי, זה רמי. אני מצטער על אתמול. אמרתי כמה דברים שלא התכוונתי אליהם, והרגשתי רע כל הלילה. אפשר להיפגש אחרי בית הספר ולדבר? אקנה לך משקה בבית הקפה. אתה אחד מהחברים הכי טובים שלי, ואני לא רוצה לאבד אותך.",
      [q("Why does Rami call?", "למה רמי מתקשר?", "To say sorry", "כדי להתנצל", ["To ask for money", "To invite to a party", "To ask about homework"], ["כדי לבקש כסף", "כדי להזמין למסיבה", "כדי לשאול על שיעורי בית"], "נאמר 'I am sorry about yesterday'."), q("Where does Rami want to meet?", "איפה רמי רוצה להיפגש?", "At the cafe", "בבית הקפה", ["At school", "At the park", "At home"], ["בבית הספר", "בפארק", "בבית"], "נאמר 'a drink at the cafe'.")],
    ),
    L(
      "Welcome to our cooking show. Today we will make a tomato salad. First, cut four tomatoes and one onion. Then add a little oil, some salt and fresh green leaves. Mix it all in a big bowl, and serve it cold. It is easy, and it is ready in ten minutes.",
      "ברוכים הבאים לתוכנית הבישול שלנו. היום נכין סלט עגבניות. קודם חתכו ארבע עגבניות ובצל אחד. אחר כך הוסיפו מעט שמן, קצת מלח ועלים ירוקים טריים. ערבבו הכול בקערה גדולה, והגישו קר. זה קל, ומוכן בעשר דקות.",
      [q("What are we making?", "מה אנחנו מכינים?", "A tomato salad", "סלט עגבניות", ["A soup", "A cake", "A sandwich"], ["מרק", "עוגה", "כריך"], "נאמר 'a tomato salad'."), q("How long does it take?", "כמה זמן זה לוקח?", "Ten minutes", "עשר דקות", ["One hour", "Two minutes", "Half a day"], ["שעה", "שתי דקות", "חצי יום"], "נאמר 'ready in ten minutes'.")],
    ),
  ],
};
