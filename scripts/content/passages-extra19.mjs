// Round 19 of additional Reading and Listening content — B1, batch 3 (30 + 30).
//
// Same shape as rounds 17 and 18. Themes: health, sport, food and the body.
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

export const MORE_READINGS19 = {
  B1: [
    R(
      "Sleeping Better (לישון טוב יותר)",
      "For years I slept badly and blamed my job. Then a doctor asked me a simple question: what do you do in the hour before bed? I watched videos on my phone in the dark. After I switched to reading a paper book with a small lamp, I fell asleep faster. It was a small change, but it gave me back my nights.",
      "במשך שנים ישנתי גרוע והאשמתי את העבודה שלי. אז רופא שאל אותי שאלה פשוטה: מה אתה עושה בשעה שלפני השינה? צפיתי בסרטונים בטלפון בחושך. אחרי שעברתי לקריאת ספר מנייר עם מנורה קטנה, נרדמתי מהר יותר. זה היה שינוי קטן, אבל זה החזיר לי את הלילות.",
      [["blame", "verb", "להגיד שמישהו אשם", "Do not blame me.", "להאשים"], ["lamp", "noun", "אור קטן ליד המיטה", "Turn on the lamp.", "מנורה"]],
      [["What did the writer do before bed?", "מה הכותב עשה לפני השינה?", ["Watched videos on his phone", "Ate dinner", "Went for a walk", "Cleaned the house"], ["צפה בסרטונים בטלפון", "אכל ארוחת ערב", "יצא לטיול", "ניקה את הבית"], "כתוב 'I watched videos on my phone'."], ["What helped him sleep?", "מה עזר לו לישון?", ["Reading a paper book", "A new bed", "A pill", "Music"], ["קריאת ספר מנייר", "מיטה חדשה", "כדור", "מוזיקה"], "כתוב 'reading a paper book with a small lamp'."]],
    ),
    R(
      "The Broken Arm (היד השבורה)",
      "I broke my arm falling off a bike, and for six weeks I could not write, cook or even tie my shoes. I learned how many things we do without thinking. My friends helped, but I also learned to ask for help, which was not easy for me. When the cast came off, my arm looked thin and weak, but I felt strangely grateful.",
      "שברתי את היד כשנפלתי מאופניים, ובמשך שישה שבועות לא יכולתי לכתוב, לבשל או אפילו לקשור שרוכים. למדתי כמה דברים אנחנו עושים בלי לחשוב. החברים עזרו, אבל למדתי גם לבקש עזרה, וזה לא היה קל לי. כשהגבס ירד, היד שלי נראתה דקה וחלשה, אבל הרגשתי תחושת הכרת תודה מוזרה.",
      [["cast", "noun", "חומר קשה שמגן על עצם שבורה", "He wore a cast for a month.", "גבס"], ["grateful", "adjective", "מרגיש תודה", "I am grateful for your help.", "אסיר תודה"]],
      [["How long could he not use the arm?", "כמה זמן הוא לא יכול היה להשתמש ביד?", ["Six weeks", "Six days", "Six months", "One week"], ["שישה שבועות", "שישה ימים", "שישה חודשים", "שבוע"], "כתוב 'for six weeks'."], ["What was not easy for him?", "מה לא היה קל לו?", ["Asking for help", "Reading", "Walking", "Sleeping"], ["לבקש עזרה", "לקרוא", "ללכת", "לישון"], "כתוב 'learned to ask for help, which was not easy'."]],
    ),
    R(
      "Eating Less Sugar (לאכול פחות סוכר)",
      "I used to put three spoons of sugar in my coffee and eat something sweet after every meal. When the doctor said my blood sugar was too high, I decided to try a month without candy. The first week was terrible. By the third week, an apple tasted incredibly sweet to me. My taste had changed, and so had my energy.",
      "נהגתי לשים שלוש כפיות סוכר בקפה ולאכול משהו מתוק אחרי כל ארוחה. כשהרופא אמר שרמת הסוכר בדם שלי גבוהה מדי, החלטתי לנסות חודש בלי מתוקים. השבוע הראשון היה נורא. בשבוע השלישי תפוח כבר היה מתוק להפליא בעיניי. הטעם שלי השתנה, וכך גם האנרגיה שלי.",
      [["sweet", "adjective", "בטעם סוכר", "This cake is very sweet.", "מתוק"], ["energy", "noun", "כוח לעשות דברים", "I have a lot of energy.", "אנרגיה"]],
      [["How much sugar did he put in coffee?", "כמה סוכר הוא שם בקפה?", ["Three spoons", "One spoon", "None", "Ten spoons"], ["שלוש כפיות", "כפית אחת", "בכלל לא", "עשר כפיות"], "כתוב 'three spoons of sugar'."], ["What happened by the third week?", "מה קרה עד השבוע השלישי?", ["An apple tasted very sweet", "He stopped his diet", "He lost his job", "He felt sick"], ["תפוח היה מתוק מאוד", "הוא הפסיק את הדיאטה", "הוא איבד את העבודה", "הוא הרגיש חולה"], "כתוב 'an apple tasted incredibly sweet'."]],
    ),
    R(
      "My Grandmother's Walk (ההליכה של סבתא)",
      "My grandmother is eighty-three, and every morning she walks to the end of the street and back. It takes her forty minutes, because she stops to talk with everybody. When I ask her why she does not take the bus, she says that legs are like keys: if you do not use them, they rust. I believe her. She is healthier than I am.",
      "סבתא שלי בת שמונים ושלוש, ובכל בוקר היא הולכת עד סוף הרחוב וחזרה. זה לוקח לה ארבעים דקות, כי היא עוצרת לדבר עם כולם. כשאני שואל אותה למה היא לא לוקחת אוטובוס, היא אומרת שרגליים הן כמו מפתחות: אם לא משתמשים בהן, הן מתחלדות. אני מאמין לה. היא בריאה יותר ממני.",
      [["rust", "verb", "להתקלקל בגלל חלודה", "The old key will rust.", "להתחלד"], ["healthy", "adjective", "לא חולה", "She is a healthy woman.", "בריא"]],
      [["How old is the grandmother?", "בת כמה סבתא?", ["Eighty-three", "Sixty", "Ninety", "Seventy"], ["שמונים ושלוש", "שישים", "תשעים", "שבעים"], "כתוב 'eighty-three'."], ["Why does the walk take forty minutes?", "למה ההליכה לוקחת ארבעים דקות?", ["She stops to talk with everybody", "She walks slowly", "It is far", "She gets lost"], ["היא עוצרת לדבר עם כולם", "היא הולכת לאט", "זה רחוק", "היא הולכת לאיבוד"], "כתוב 'she stops to talk with everybody'."]],
    ),
    R(
      "The Team Game (משחק הקבוצה)",
      "I joined a basketball team at forty, and I was by far the oldest player. The first month I could hardly breathe, and the young players passed the ball to me out of pity. Then one night I scored the winning points. Nobody laughed. They lifted me on their shoulders, and I thought I would cry.",
      "הצטרפתי לקבוצת כדורסל בגיל ארבעים, והייתי בהפרש גדול השחקן הכי מבוגר. בחודש הראשון בקושי יכולתי לנשום, והשחקנים הצעירים העבירו לי את הכדור מרחמים. ואז באחד הלילות קלעתי את נקודות הניצחון. אף אחד לא צחק. הם הרימו אותי על הכתפיים, וחשבתי שאבכה.",
      [["pity", "noun", "תחושת צער על מישהו", "He helped me out of pity.", "רחמים"], ["score", "verb", "להשיג נקודה", "She scored two points.", "לקלוע"]],
      [["How old was the writer?", "בן כמה היה הכותב?", ["Forty", "Twenty", "Sixty", "Thirty"], ["ארבעים", "עשרים", "שישים", "שלושים"], "כתוב 'at forty'."], ["What happened one night?", "מה קרה באחד הלילות?", ["He scored the winning points", "He got hurt", "He quit", "He lost the ball"], ["הוא קלע את נקודות הניצחון", "הוא נפצע", "הוא פרש", "הוא איבד את הכדור"], "כתוב 'I scored the winning points'."]],
    ),
    R(
      "Visiting the Dentist (ביקור אצל רופא השיניים)",
      "I was afraid of the dentist for twenty years, and my teeth paid the price. Finally, a friend came with me and held my hand. The dentist was gentle, explained everything before he did it and let me raise a hand whenever I needed a break. It was not painful at all. I wasted two decades on fear.",
      "פחדתי מרופא השיניים עשרים שנה, והשיניים שלי שילמו את המחיר. לבסוף חבר בא איתי והחזיק לי את היד. רופא השיניים היה עדין, הסביר הכול לפני שעשה זאת ואיפשר לי להרים יד כשהייתי צריך הפסקה. זה בכלל לא היה כואב. בזבזתי שני עשורים על פחד.",
      [["gentle", "adjective", "עדין ולא חזק", "Be gentle with the baby.", "עדין"], ["wasted", "verb", "בזבז", "I wasted my time.", "בזבז"]],
      [["How long was he afraid of the dentist?", "כמה זמן הוא פחד מרופא השיניים?", ["Twenty years", "Two days", "One year", "Five years"], ["עשרים שנה", "יומיים", "שנה", "חמש שנים"], "כתוב 'for twenty years'."], ["What could he do when he needed a break?", "מה הוא יכול היה לעשות כשהיה צריך הפסקה?", ["Raise a hand", "Leave", "Shout", "Call a friend"], ["להרים יד", "לעזוב", "לצעוק", "להתקשר לחבר"], "כתוב 'raise a hand whenever I needed a break'."]],
    ),
    R(
      "Learning to Cook for One (ללמוד לבשל לאדם אחד)",
      "When my children left home, I did not know how to cook for just one person. My first attempts gave me enough food for a week. Slowly, I learned to make smaller portions and to freeze the rest. Now I enjoy cooking for myself, and I light a candle on the table, because I deserve a nice dinner as much as any guest.",
      "כשהילדים שלי עזבו את הבית, לא ידעתי איך לבשל לאדם אחד בלבד. הניסיונות הראשונים שלי נתנו לי אוכל לשבוע. לאט לאט למדתי להכין מנות קטנות יותר ולהקפיא את השאר. עכשיו אני נהנה לבשל לעצמי, ואני מדליק נר על השולחן, כי מגיעה לי ארוחה נעימה כמו לכל אורח.",
      [["portion", "noun", "כמות אוכל לאדם אחד", "A small portion of rice.", "מנה"], ["deserve", "verb", "כשמגיע לך משהו", "You deserve a rest.", "להיות ראוי ל-"]],
      [["What was the problem at first?", "מה הייתה הבעיה בהתחלה?", ["Too much food", "Too little food", "No kitchen", "No time"], ["יותר מדי אוכל", "מעט מדי אוכל", "אין מטבח", "אין זמן"], "כתוב 'enough food for a week'."], ["What does the writer put on the table?", "מה הכותב שם על השולחן?", ["A candle", "Flowers", "A book", "A phone"], ["נר", "פרחים", "ספר", "טלפון"], "כתוב 'I light a candle on the table'."]],
    ),
    R(
      "A Cold in the Summer (הצטננות בקיץ)",
      "Everyone says that you catch a cold in winter, but I always get sick in July. The reason is the air conditioning. I walk from the hot street into a cold office, and my body cannot adjust. This year I keep a thin sweater at my desk and drink warm tea. So far it has worked, and my nose is thankful.",
      "כולם אומרים שמצטננים בחורף, אבל אני תמיד חולה ביולי. הסיבה היא המזגן. אני עובר מהרחוב החם למשרד קר, והגוף לא מצליח להסתגל. השנה אני שומר סוודר דק ליד השולחן ושותה תה חם. עד עכשיו זה עבד, והאף שלי אסיר תודה.",
      [["adjust", "verb", "להתרגל למצב חדש", "My eyes adjust to the dark.", "להסתגל"], ["sweater", "noun", "בגד חם מצמר", "Put on a sweater.", "סוודר"]],
      [["When does the writer get sick?", "מתי הכותב חולה?", ["In July", "In winter", "In spring", "In December"], ["ביולי", "בחורף", "באביב", "בדצמבר"], "כתוב 'I always get sick in July'."], ["What is the reason?", "מהי הסיבה?", ["The air conditioning", "The sun", "The food", "The water"], ["המזגן", "השמש", "האוכל", "המים"], "כתוב 'The reason is the air conditioning'."]],
    ),
    R(
      "The Morning Stretch (מתיחות בוקר)",
      "Ten minutes of stretching each morning changed my back. I used to wake up stiff, and by noon, I was in pain. I found a few easy exercises on the internet and did them next to my bed. After two weeks, I could touch my toes. My doctor was surprised, and so was I. The best medicine is sometimes the cheapest.",
      "עשר דקות של מתיחות בכל בוקר שינו את הגב שלי. נהגתי להתעורר נוקשה, ועד הצהריים כבר היו לי כאבים. מצאתי כמה תרגילים קלים באינטרנט ועשיתי אותם ליד המיטה. אחרי שבועיים יכולתי לגעת באצבעות הרגליים. הרופא שלי הופתע, וגם אני. התרופה הטובה ביותר היא לפעמים הזולה ביותר.",
      [["stretch", "verb", "למתוח את הגוף", "Stretch your arms.", "להימתח"], ["stiff", "adjective", "קשה לתנועה", "My back is stiff.", "נוקשה"]],
      [["How long are the exercises?", "כמה זמן נמשכים התרגילים?", ["Ten minutes", "One hour", "Two hours", "One minute"], ["עשר דקות", "שעה", "שעתיים", "דקה"], "כתוב 'Ten minutes of stretching'."], ["What could he do after two weeks?", "מה הוא יכול היה לעשות אחרי שבועיים?", ["Touch his toes", "Run a race", "Lift a car", "Swim far"], ["לגעת באצבעות הרגליים", "לרוץ מרוץ", "להרים מכונית", "לשחות רחוק"], "כתוב 'I could touch my toes'."]],
    ),
    R(
      "The Salad Lunch (ארוחת צהריים של סלט)",
      "My colleagues laughed when I started bringing salad to work. They went to a restaurant and came back sleepy, while I stayed awake all afternoon. After a month, three of them asked me for ideas. Now we take turns preparing big bowls of salad on Mondays. I did not plan to start a trend, but I am happy with it.",
      "העמיתים שלי צחקו כשהתחלתי להביא סלט לעבודה. הם הלכו למסעדה וחזרו ישנוניים, ואני נשארתי ער כל אחר הצהריים. אחרי חודש שלושה מהם ביקשו ממני רעיונות. עכשיו אנחנו מכינים לסירוגין קערות גדולות של סלט בימי שני. לא תכננתי להתחיל מגמה, אבל אני שמח.",
      [["trend", "noun", "משהו שהרבה אנשים מתחילים לעשות", "It is a new trend.", "מגמה"], ["sleepy", "adjective", "רוצה לישון", "I feel sleepy after lunch.", "ישנוני"]],
      [["Why did the colleagues laugh?", "למה העמיתים צחקו?", ["He brought salad to work", "He was late", "He was tired", "He sang"], ["הוא הביא סלט לעבודה", "הוא איחר", "הוא היה עייף", "הוא שר"], "כתוב 'when I started bringing salad'."], ["What do they do on Mondays now?", "מה הם עושים עכשיו בימי שני?", ["Take turns preparing salad", "Eat at a restaurant", "Skip lunch", "Go jogging"], ["מכינים סלט לסירוגין", "אוכלים במסעדה", "מדלגים על ארוחת צהריים", "הולכים לרוץ"], "כתוב 'take turns preparing big bowls of salad'."]],
    ),
    R(
      "Learning Yoga (לומדים יוגה)",
      "I thought yoga was only for people who could already bend like rubber. At my first class, I fell over twice, and everyone around me was calm. The teacher smiled and said that yoga is not about the shape but about breathing. After three months my shoulders were lower, I slept better and I could finally stand on one leg for half a minute.",
      "חשבתי שיוגה היא רק לאנשים שכבר יכולים להתכופף כמו גומי. בשיעור הראשון שלי נפלתי פעמיים, וכולם סביבי היו רגועים. המורה חייכה ואמרה שיוגה אינה עניין של צורה אלא של נשימה. אחרי שלושה חודשים הכתפיים שלי היו נמוכות יותר, ישנתי טוב יותר ויכולתי סוף סוף לעמוד על רגל אחת חצי דקה.",
      [["bend", "verb", "לשנות צורה בלי לשבור", "Bend your knees.", "להתכופף"], ["breathing", "noun", "הכנסה והוצאה של אוויר", "Slow breathing helps.", "נשימה"]],
      [["What did the writer think about yoga?", "מה הכותב חשב על יוגה?", ["Only for flexible people", "It was boring", "It was dangerous", "It was expensive"], ["רק לאנשים גמישים", "משעממת", "מסוכנת", "יקרה"], "כתוב 'only for people who could already bend'."], ["What is yoga about, according to the teacher?", "מה העיקר ביוגה, לפי המורה?", ["Breathing", "Shape", "Speed", "Strength"], ["נשימה", "צורה", "מהירות", "כוח"], "כתוב 'not about the shape but about breathing'."]],
    ),
    R(
      "The Doctor's Advice (העצה של הרופאה)",
      "My doctor never gives me pills first. She asks about my sleep, my food and my stress. When I complained about headaches, she told me to drink more water and to spend less time at the computer. I rolled my eyes, but two weeks later, my headaches were gone. Sometimes the simplest advice is also the hardest to follow.",
      "הרופאה שלי אף פעם לא נותנת לי כדורים קודם. היא שואלת על השינה, האוכל והלחץ שלי. כשהתלוננתי על כאבי ראש, היא אמרה לי לשתות יותר מים ולבלות פחות זמן ליד המחשב. גלגלתי עיניים, אבל שבועיים אחר כך כאבי הראש נעלמו. לפעמים העצה הפשוטה ביותר היא גם הקשה ביותר לביצוע.",
      [["complain", "verb", "להגיד שמשהו לא טוב", "He complained about the noise.", "להתלונן"], ["headache", "noun", "כאב בראש", "I have a headache.", "כאב ראש"]],
      [["What did the doctor advise?", "מה הרופאה יעצה?", ["Drink more water", "Take pills", "Sleep more", "Eat less"], ["לשתות יותר מים", "לקחת כדורים", "לישון יותר", "לאכול פחות"], "כתוב 'drink more water'."], ["What happened after two weeks?", "מה קרה אחרי שבועיים?", ["The headaches were gone", "The headaches got worse", "He changed doctors", "He took pills"], ["כאבי הראש נעלמו", "כאבי הראש החמירו", "הוא החליף רופאה", "הוא לקח כדורים"], "כתוב 'my headaches were gone'."]],
    ),
    R(
      "Running With a Friend (רצים עם חבר)",
      "I could never run alone because I always found a reason to stay home. So my friend and I agreed to meet at six every morning. When it was raining, I almost stayed in bed, but I knew that he was waiting. Neither of us wants to be the one who cancels. A promise to someone else is stronger than a promise to myself.",
      "אף פעם לא הצלחתי לרוץ לבד כי תמיד מצאתי סיבה להישאר בבית. אז החבר שלי ואני הסכמנו להיפגש בשש בכל בוקר. כשירד גשם כמעט נשארתי במיטה, אבל ידעתי שהוא מחכה. אף אחד מאיתנו לא רוצה להיות זה שמבטל. הבטחה למישהו אחר חזקה יותר מהבטחה לעצמי.",
      [["agree", "verb", "להגיד כן להצעה", "We agreed to meet.", "להסכים"], ["promise", "noun", "אמירה שתעשה משהו", "He kept his promise.", "הבטחה"]],
      [["Why does he run with a friend?", "למה הוא רץ עם חבר?", ["He cannot run alone", "His friend is fast", "It is safer", "It is cheaper"], ["הוא לא יכול לרוץ לבד", "החבר מהיר", "זה בטוח יותר", "זה זול יותר"], "כתוב 'I could never run alone'."], ["What is stronger than a promise to oneself?", "מה חזק יותר מהבטחה לעצמך?", ["A promise to someone else", "A bigger prize", "A rule", "A watch"], ["הבטחה למישהו אחר", "פרס גדול יותר", "כלל", "שעון"], "כתוב 'A promise to someone else is stronger'."]],
    ),
    R(
      "The Healthy Breakfast (ארוחת בוקר בריאה)",
      "For a long time I skipped breakfast because I never felt hungry in the morning. By ten, I was tired and bad-tempered. A friend suggested a simple breakfast of eggs and fruit. At first I forced myself to eat, but soon I began to look forward to it. Now my mornings are calmer, and I do not need three cups of coffee.",
      "הרבה זמן דילגתי על ארוחת בוקר כי אף פעם לא הרגשתי רעב בבוקר. בעשר כבר הייתי עייף ועצבני. חבר הציע ארוחת בוקר פשוטה של ביצים ופירות. בהתחלה אילצתי את עצמי לאכול, אבל עד מהרה התחלתי לצפות לה. עכשיו הבקרים שלי רגועים יותר ואני לא צריך שלוש כוסות קפה.",
      [["skip", "verb", "לא לעשות משהו", "I skip lunch sometimes.", "לדלג"], ["calm", "adjective", "שקט ולא לחוץ", "She is calm today.", "רגוע"]],
      [["Why did he skip breakfast?", "למה הוא דילג על ארוחת בוקר?", ["He did not feel hungry", "He had no time", "He had no money", "He disliked eggs"], ["הוא לא הרגיש רעב", "לא היה לו זמן", "לא היה לו כסף", "הוא לא אהב ביצים"], "כתוב 'I never felt hungry in the morning'."], ["What does he eat now?", "מה הוא אוכל עכשיו?", ["Eggs and fruit", "Cake", "Only coffee", "Cereal"], ["ביצים ופירות", "עוגה", "רק קפה", "דגנים"], "כתוב 'a simple breakfast of eggs and fruit'."]],
    ),
    R(
      "A Hospital Visit (ביקור בבית חולים)",
      "I went to the hospital to visit my uncle after his operation. The corridors smelled of soap, and the nurses were busy but kind. My uncle was pale, yet he joked with me about the food. I brought him a book, and he said he would rather have a cheese sandwich. We shared one that I hid in my coat.",
      "הלכתי לבית החולים לבקר את הדוד שלי אחרי הניתוח. במסדרונות היה ריח של סבון, והאחיות היו עסוקות אבל אדיבות. הדוד שלי היה חיוור, אבל הוא התבדח איתי על האוכל. הבאתי לו ספר, והוא אמר שהיה מעדיף כריך גבינה. חלקנו אחד שהסתרתי במעיל.",
      [["operation", "noun", "טיפול רפואי עם חיתוך", "He had an operation.", "ניתוח"], ["pale", "adjective", "בלי צבע בפנים", "She looks pale.", "חיוור"]],
      [["Why did the writer visit the hospital?", "למה הכותב ביקר בבית החולים?", ["To see his uncle", "To work", "To get a check-up", "To see a friend"], ["לראות את הדוד שלו", "לעבוד", "לעבור בדיקה", "לראות חבר"], "כתוב 'to visit my uncle after his operation'."], ["What did the uncle want instead of a book?", "מה הדוד רצה במקום ספר?", ["A cheese sandwich", "A newspaper", "A drink", "Fruit"], ["כריך גבינה", "עיתון", "משקה", "פירות"], "כתוב 'he would rather have a cheese sandwich'."]],
    ),
    R(
      "Swimming in Winter (שחייה בחורף)",
      "My neighbors swim in the sea every morning, even in January. When I first saw them, I thought they were crazy. One day I tried it and screamed from the cold. But when I came out, my whole body felt alive, and I was warm for hours. I will not say it is for everyone, but for me it is better than coffee.",
      "השכנים שלי שוחים בים כל בוקר, אפילו בינואר. כשראיתי אותם לראשונה, חשבתי שהם משוגעים. יום אחד ניסיתי וצרחתי מהקור. אבל כשיצאתי, כל הגוף שלי הרגיש חי, והיה לי חם שעות. לא אגיד שזה לכולם, אבל בשבילי זה טוב יותר מקפה.",
      [["alive", "adjective", "חי ומלא אנרגיה", "I feel alive today.", "חי"], ["crazy", "adjective", "לא הגיוני", "That is a crazy idea.", "משוגע"]],
      [["When do the neighbors swim?", "מתי השכנים שוחים?", ["Every morning, even in January", "Only in summer", "On weekends", "At night"], ["כל בוקר, אפילו בינואר", "רק בקיץ", "בסוף שבוע", "בלילה"], "כתוב 'every morning, even in January'."], ["How did the writer feel after swimming?", "איך הכותב הרגיש אחרי השחייה?", ["Alive and warm", "Sick", "Sleepy", "Angry"], ["חי וחם", "חולה", "ישנוני", "כועס"], "כתוב 'my whole body felt alive'."]],
    ),
    R(
      "The Vegetable Garden Diet (תזונה מהגינה)",
      "Since I started growing my own vegetables, I eat differently. A tomato from the garden tastes like a different fruit from the one in the store. I also eat more of them, because I do not want any to go bad. My daughter, who never touched vegetables, now asks to pick the beans with me.",
      "מאז שהתחלתי לגדל ירקות בעצמי, אני אוכל אחרת. עגבנייה מהגינה טעמה כמו פרי אחר מזו שבחנות. אני גם אוכל יותר מהם, כי אני לא רוצה שיתקלקלו. הבת שלי, שמעולם לא נגעה בירקות, מבקשת עכשיו לקטוף איתי את השעועית.",
      [["grow", "verb", "לגרום לצמח לגדול", "We grow vegetables.", "לגדל"], ["bean", "noun", "זרע ירוק או חום לאכילה", "She likes green beans.", "שעועית"]],
      [["How does the garden tomato taste?", "איך טעם העגבנייה מהגינה?", ["Like a different fruit", "Bad", "The same as the store", "Sour"], ["כמו פרי אחר", "רע", "כמו בחנות", "חמוץ"], "כתוב 'tastes like a different fruit'."], ["What does the daughter ask for now?", "מה הבת מבקשת עכשיו?", ["To pick beans", "To eat candy", "To cook", "To go to the store"], ["לקטוף שעועית", "לאכול מתוקים", "לבשל", "ללכת לחנות"], "כתוב 'asks to pick the beans with me'."]],
    ),
    R(
      "Quitting Coffee (מפסיקים לשתות קפה)",
      "I decided to stop drinking coffee for a month, mainly to see if I could. The first three days gave me a terrible headache. Then I slowly felt calmer, and I slept deeper. I missed the smell and the warm cup, so I switched to herbal tea. After the month, I returned to coffee, but only one cup a day, and I enjoy it much more.",
      "החלטתי להפסיק לשתות קפה חודש, בעיקר כדי לראות אם אני יכול. שלושת הימים הראשונים נתנו לי כאב ראש נורא. אחר כך, לאט לאט, הרגשתי רגוע יותר והשינה שלי הייתה עמוקה יותר. התגעגעתי לריח ולכוס החמה, אז עברתי לתה צמחים. אחרי החודש חזרתי לקפה, אבל רק כוס אחת ביום, ואני נהנה ממנו הרבה יותר.",
      [["herbal", "adjective", "עשוי מצמחים", "I drink herbal tea.", "של צמחים"], ["switch", "verb", "לעבור לדבר אחר", "She switched to tea.", "לעבור"]],
      [["What did he miss?", "למה הוא התגעגע?", ["The smell and the warm cup", "The taste of sugar", "The noise", "His friends"], ["לריח ולכוס החמה", "לטעם הסוכר", "לרעש", "לחברים"], "כתוב 'missed the smell and the warm cup'."], ["How much coffee does he drink now?", "כמה קפה הוא שותה עכשיו?", ["One cup a day", "Five cups", "None", "Two cups"], ["כוס אחת ביום", "חמש כוסות", "בכלל לא", "שתי כוסות"], "כתוב 'only one cup a day'."]],
    ),
    R(
      "Hiking With a Bad Knee (טיול עם ברך כואבת)",
      "After my knee operation, I thought my hiking days were over. My doctor, however, told me to start with short walks on flat paths. I walked a little further each week. Six months later I climbed a small hill, slowly and carefully. At the top, I sat on a rock and felt the kind of happiness that only comes after a long struggle.",
      "אחרי הניתוח בברך חשבתי שימי הטיולים שלי נגמרו. אבל הרופא אמר לי להתחיל בהליכות קצרות בשבילים שטוחים. הלכתי קצת יותר רחוק בכל שבוע. חצי שנה אחר כך טיפסתי על גבעה קטנה, לאט ובזהירות. בפסגה ישבתי על סלע והרגשתי את סוג האושר שבא רק אחרי מאבק ארוך.",
      [["knee", "noun", "המפרק באמצע הרגל", "My knee hurts.", "ברך"], ["struggle", "noun", "מאבק קשה", "It was a long struggle.", "מאבק"]],
      [["What did the doctor advise?", "מה הרופא יעץ?", ["Short walks on flat paths", "Rest in bed", "Run daily", "Climb mountains"], ["הליכות קצרות בשבילים שטוחים", "מנוחה במיטה", "לרוץ מדי יום", "לטפס על הרים"], "כתוב 'short walks on flat paths'."], ["What did he climb after six months?", "על מה הוא טיפס אחרי חצי שנה?", ["A small hill", "A mountain", "A tree", "Stairs"], ["גבעה קטנה", "הר", "עץ", "מדרגות"], "כתוב 'climbed a small hill'."]],
    ),
    R(
      "Fast Food Friday (יום שישי של אוכל מהיר)",
      "We have a family rule: fast food only on Fridays. During the week, we eat at home. This way the children do not think of burgers as a forbidden treat, but as something that has its place. Funnily enough, they sometimes ask for soup on Fridays. They know that on this day, they can choose, and choosing makes them think.",
      "יש לנו כלל משפחתי: אוכל מהיר רק בימי שישי. במהלך השבוע אנחנו אוכלים בבית. כך הילדים לא חושבים על המבורגר כפינוק אסור, אלא כעל משהו שיש לו מקום. באופן מצחיק, לפעמים הם מבקשים מרק בימי שישי. הם יודעים שביום הזה הם יכולים לבחור, והבחירה גורמת להם לחשוב.",
      [["forbidden", "adjective", "אסור", "Smoking is forbidden here.", "אסור"], ["treat", "noun", "משהו מיוחד ונעים", "Ice cream is a treat.", "פינוק"]],
      [["What is the family rule?", "מהו הכלל המשפחתי?", ["Fast food only on Fridays", "No candy", "Eat out daily", "No meat"], ["אוכל מהיר רק בימי שישי", "בלי מתוקים", "לאכול בחוץ כל יום", "בלי בשר"], "כתוב 'fast food only on Fridays'."], ["What do the children sometimes ask for?", "מה הילדים מבקשים לפעמים?", ["Soup", "Cake", "Pizza", "Nothing"], ["מרק", "עוגה", "פיצה", "כלום"], "כתוב 'they sometimes ask for soup'."]],
    ),
    R(
      "Learning First Aid (לומדים עזרה ראשונה)",
      "Last month I took a first aid course, and I was surprised how much I did not know. We learned how to stop bleeding, how to help someone who is choking and what to do when a person faints. I hope I never need these skills, but I now feel calmer when I am with children or older people.",
      "בחודש שעבר עברתי קורס עזרה ראשונה, והופתעתי כמה לא ידעתי. למדנו איך לעצור דימום, איך לעזור למי שנחנק ומה לעשות כשאדם מתעלף. אני מקווה שלעולם לא אצטרך את המיומנויות האלה, אבל עכשיו אני רגוע יותר כשאני עם ילדים או אנשים מבוגרים.",
      [["choke", "verb", "לא יכול לנשום בגלל משהו בגרון", "He choked on a bone.", "להיחנק"], ["faint", "verb", "להפסיק להיות בהכרה", "She fainted in the heat.", "להתעלף"]],
      [["What did they learn in the course?", "מה הם למדו בקורס?", ["How to stop bleeding", "How to cook", "How to drive", "How to swim"], ["איך לעצור דימום", "איך לבשל", "איך לנהוג", "איך לשחות"], "כתוב 'how to stop bleeding'."], ["How does he feel now?", "איך הוא מרגיש עכשיו?", ["Calmer with children and older people", "More afraid", "Bored", "Angry"], ["רגוע יותר עם ילדים ומבוגרים", "פוחד יותר", "משועמם", "כועס"], "כתוב 'calmer when I am with children or older people'."]],
    ),
    R(
      "My Father's Heart (הלב של אבא)",
      "When my father had a heart problem, the whole family was frightened. He stopped eating salty food, started to walk every evening and took his pills on time. We joined him for the walks, because it did not seem fair to let him walk alone. Two years later, we are all healthier, and our evening walks have turned into a family tradition.",
      "כשלאבא שלי הייתה בעיה בלב, כל המשפחה נבהלה. הוא הפסיק לאכול אוכל מלוח, התחיל ללכת כל ערב ולקח את הכדורים בזמן. הצטרפנו אליו להליכות, כי לא נראה הוגן לתת לו ללכת לבד. שנתיים אחר כך כולנו בריאים יותר, וההליכות הערביות שלנו הפכו למסורת משפחתית.",
      [["frightened", "adjective", "מפחד", "The child was frightened.", "מבוהל"], ["tradition", "noun", "דבר שעושים שנים", "It is a family tradition.", "מסורת"]],
      [["What did the father stop eating?", "מה האבא הפסיק לאכול?", ["Salty food", "Meat", "Bread", "Fruit"], ["אוכל מלוח", "בשר", "לחם", "פירות"], "כתוב 'stopped eating salty food'."], ["What became a family tradition?", "מה הפך למסורת משפחתית?", ["The evening walks", "A big dinner", "A trip", "A game"], ["ההליכות הערביות", "ארוחה גדולה", "טיול", "משחק"], "כתוב 'evening walks have turned into a family tradition'."]],
    ),
    R(
      "The Gym Membership (מנוי לחדר כושר)",
      "In January I bought a gym membership, and I went four times. Then my enthusiasm disappeared, and the money kept leaving my account every month. After a year I canceled and joined a local soccer club that plays outside on Saturdays. I now exercise more than ever, because it is a game, and I do not want to disappoint the team.",
      "בינואר קניתי מנוי לחדר כושר, והלכתי ארבע פעמים. אחר כך ההתלהבות נעלמה, והכסף המשיך לצאת מהחשבון כל חודש. אחרי שנה ביטלתי והצטרפתי למועדון כדורגל מקומי שמשחק בחוץ בשבתות. עכשיו אני מתאמן יותר מאי פעם, כי זה משחק ואני לא רוצה לאכזב את הקבוצה.",
      [["enthusiasm", "noun", "התלהבות חזקה", "She works with enthusiasm.", "התלהבות"], ["disappoint", "verb", "לאכזב", "Do not disappoint me.", "לאכזב"]],
      [["How many times did he go to the gym?", "כמה פעמים הוא הלך לחדר הכושר?", ["Four", "Forty", "Once", "Every day"], ["ארבע", "ארבעים", "פעם אחת", "כל יום"], "כתוב 'I went four times'."], ["Why does he exercise more now?", "למה הוא מתאמן יותר עכשיו?", ["He does not want to disappoint the team", "It is cheaper", "It is closer", "He has more time"], ["הוא לא רוצה לאכזב את הקבוצה", "זה זול יותר", "זה קרוב יותר", "יש לו יותר זמן"], "כתוב 'I do not want to disappoint the team'."]],
    ),
    R(
      "Learning to Sleep Without a Phone (לישון בלי טלפון)",
      "My phone used to sleep next to my pillow. I checked it at night and again before I got out of bed. Last month I bought a cheap alarm clock and left the phone in the kitchen. The first night I felt strangely alone. By the fifth night I realized that no message had been important enough to wake up for.",
      "הטלפון שלי נהג לישון ליד הכרית. בדקתי אותו בלילה ושוב לפני שקמתי מהמיטה. בחודש שעבר קניתי שעון מעורר זול והשארתי את הטלפון במטבח. בלילה הראשון הרגשתי לבד באופן מוזר. בלילה החמישי כבר הבנתי שאף הודעה לא הייתה חשובה מספיק כדי להתעורר בגללה.",
      [["pillow", "noun", "כרית לראש", "Put the pillow on the bed.", "כרית"], ["alarm clock", "noun", "שעון שמעיר אותך", "I set the alarm clock.", "שעון מעורר"]],
      [["Where did he leave the phone?", "איפה הוא השאיר את הטלפון?", ["In the kitchen", "Under the pillow", "In the car", "At work"], ["במטבח", "מתחת לכרית", "במכונית", "בעבודה"], "כתוב 'left the phone in the kitchen'."], ["What did he realize?", "מה הוא הבין?", ["No message was important enough", "He needed a new phone", "He slept too much", "He was lazy"], ["אף הודעה לא הייתה חשובה מספיק", "הוא צריך טלפון חדש", "הוא ישן יותר מדי", "הוא עצלן"], "כתוב 'no message had been important enough'."]],
    ),
    R(
      "The Marathon Dream (חלום המרתון)",
      "For years I dreamed of running a marathon, and each year I said, next year. At fifty, I finally signed up. Training took eight months and cost me many Sundays. The race itself was hard, and in the last five kilometers, I walked more than I ran. But when I crossed the line, I understood that I had been afraid of the wrong thing. I had feared the pain, not the regret.",
      "במשך שנים חלמתי לרוץ מרתון, ובכל שנה אמרתי, בשנה הבאה. בגיל חמישים סוף סוף נרשמתי. האימונים לקחו שמונה חודשים ועלו לי בהרבה ימי ראשון. המרוץ עצמו היה קשה, ובחמשת הקילומטרים האחרונים הלכתי יותר ממה שרצתי. אבל כשחציתי את הקו, הבנתי שפחדתי מהדבר הלא נכון. חששתי מהכאב, לא מהחרטה.",
      [["regret", "noun", "צער על משהו שלא עשית", "I have no regrets.", "חרטה"], ["training", "noun", "תרגול לקראת תחרות", "Training is hard.", "אימון"]],
      [["How long was the training?", "כמה זמן נמשכו האימונים?", ["Eight months", "Eight days", "Two years", "One month"], ["שמונה חודשים", "שמונה ימים", "שנתיים", "חודש"], "כתוב 'Training took eight months'."], ["What had the writer been afraid of?", "ממה הכותב פחד?", ["The pain, not the regret", "The crowd", "The cost", "The weather"], ["הכאב, לא החרטה", "ההמון", "העלות", "מזג האוויר"], "כתוב 'feared the pain, not the regret'."]],
    ),
    R(
      "A Doctor in the Family (רופאה במשפחה)",
      "When my sister became a doctor, we thought that our problems were over. Soon we learned that everyone in the family now asks her about every cough and every pain. At dinners she looks at us tiredly and says, \u201cI am off duty.\u201d But she never refuses to listen, and we know she is the first person we will call if something is really wrong.",
      "כשאחותי הפכה לרופאה, חשבנו שהבעיות שלנו נגמרו. עד מהרה למדנו שעכשיו כל המשפחה שואלת אותה על כל שיעול וכל כאב. בארוחות היא מסתכלת עלינו בעייפות ואומרת, \u201cאני לא בתפקיד.\u201d אבל היא אף פעם לא מסרבת להקשיב, ואנחנו יודעים שהיא האדם הראשון שנתקשר אליו אם משהו באמת לא בסדר.",
      [["cough", "noun", "קול שיוצא מהגרון כשחולים", "I have a bad cough.", "שיעול"], ["duty", "noun", "זמן עבודה", "She is on duty tonight.", "תפקיד"]],
      [["What does the family ask the sister?", "מה המשפחה שואלת את האחות?", ["About every cough and pain", "For money", "About the weather", "To cook"], ["על כל שיעול וכאב", "כסף", "על מזג האוויר", "לבשל"], "כתוב 'about every cough and every pain'."], ["What does she say at dinner?", "מה היא אומרת בארוחה?", ["I am off duty", "I am hungry", "I am sleepy", "I am late"], ["אני לא בתפקיד", "אני רעבה", "אני ישנונית", "אני מאחרת"], "כתוב 'I am off duty'."]],
    ),
    R(
      "Water Is Enough (מים מספיקים)",
      "I used to buy juice and soft drinks every week, until I counted how much money I was spending. I switched to water with lemon, and at first it felt boring. After a month, I did not even want sweet drinks. My teeth are cleaner, my wallet is fuller and I feel lighter. It is a quiet change, but I notice it every day.",
      "נהגתי לקנות מיצים ומשקאות קלים כל שבוע, עד שספרתי כמה כסף אני מוציא. עברתי למים עם לימון, ובהתחלה זה הרגיש משעמם. אחרי חודש אפילו לא רציתי משקאות מתוקים. השיניים שלי נקיות יותר, הארנק מלא יותר ואני מרגיש קל יותר. זה שינוי שקט, אבל אני מרגיש אותו כל יום.",
      [["lemon", "noun", "פרי חמוץ צהוב", "Add lemon to the water.", "לימון"], ["wallet", "noun", "תיק קטן לכסף ולכרטיסים", "My wallet is full.", "ארנק"]],
      [["What made him change his drinks?", "מה גרם לו לשנות את המשקאות?", ["He counted how much he spent", "A doctor said so", "His wife asked", "He moved"], ["הוא ספר כמה הוא מוציא", "רופא אמר", "אשתו ביקשה", "הוא עבר דירה"], "כתוב 'until I counted how much money I was spending'."], ["What does he drink now?", "מה הוא שותה עכשיו?", ["Water with lemon", "Juice", "Tea", "Milk"], ["מים עם לימון", "מיץ", "תה", "חלב"], "כתוב 'water with lemon'."]],
    ),
    R(
      "The Soccer Fan (אוהד הכדורגל)",
      "My uncle goes to every home game of his local team, even when they lose. He sits in the same seat, wears the same scarf and sings the same songs. He once told me that he does not go for the soccer but for the people around him. After thirty years, they are like a second family, and they bring soup when he is sick.",
      "הדוד שלי הולך לכל משחק בית של הקבוצה המקומית שלו, גם כשהיא מפסידה. הוא יושב באותו מושב, לובש אותו צעיף ושר אותם שירים. פעם הוא אמר לי שהוא לא הולך בשביל הכדורגל אלא בשביל האנשים שסביבו. אחרי שלושים שנה הם כמו משפחה שנייה, והם מביאים מרק כשהוא חולה.",
      [["scarf", "noun", "בד ארוך סביב הצוואר", "She wears a warm scarf.", "צעיף"], ["seat", "noun", "מקום לשבת בו", "Please take a seat.", "מושב"]],
      [["Why does the uncle go to the games?", "למה הדוד הולך למשחקים?", ["For the people around him", "For the soccer only", "For the food", "For the prize"], ["בשביל האנשים סביבו", "רק בשביל הכדורגל", "בשביל האוכל", "בשביל הפרס"], "כתוב 'for the people around him'."], ["What do the fans bring when he is sick?", "מה האוהדים מביאים כשהוא חולה?", ["Soup", "Flowers", "A scarf", "A ticket"], ["מרק", "פרחים", "צעיף", "כרטיס"], "כתוב 'they bring soup when he is sick'."]],
    ),
    R(
      "Counting Steps (סופרים צעדים)",
      "My watch told me that I walk only two thousand steps a day, far less than I thought. So I made small changes: I parked farther from the office, took the stairs and walked around while talking on the phone. After a month, I reached eight thousand steps without any special exercise. Health, it seems, is made of small, boring things.",
      "השעון שלי אמר לי שאני הולך רק אלפיים צעדים ביום, הרבה פחות ממה שחשבתי. אז עשיתי שינויים קטנים: חניתי רחוק יותר מהמשרד, עליתי במדרגות והלכתי הלוך ושוב בזמן שיחות טלפון. אחרי חודש הגעתי לשמונת אלפים צעדים בלי שום אימון מיוחד. נראה שבריאות עשויה מדברים קטנים ומשעממים.",
      [["step", "noun", "תנועה אחת של הרגל", "I took ten steps.", "צעד"], ["park", "verb", "להשאיר מכונית", "Park the car here.", "לחנות"]],
      [["How many steps did he walk at first?", "כמה צעדים הוא הלך בהתחלה?", ["Two thousand", "Eight thousand", "Ten", "Twenty thousand"], ["אלפיים", "שמונת אלפים", "עשרה", "עשרים אלף"], "כתוב 'only two thousand steps a day'."], ["What was one small change?", "מהו אחד השינויים הקטנים?", ["Taking the stairs", "Buying shoes", "Running daily", "Changing jobs"], ["לעלות במדרגות", "לקנות נעליים", "לרוץ מדי יום", "להחליף עבודה"], "כתוב 'took the stairs'."]],
    ),
    R(
      "Cooking Together (מבשלים ביחד)",
      "On Wednesday evenings, my husband and I cook one new dish together. We choose a recipe from a different country, shop for the ingredients and try not to burn anything. Some dishes were delicious, others were a disaster. But in the kitchen, we talk more than anywhere else. The food is just an excuse to be together.",
      "בערבי רביעי בעלי ואני מבשלים ביחד מנה חדשה אחת. אנחנו בוחרים מתכון ממדינה אחרת, קונים את המרכיבים ומנסים לא לשרוף שום דבר. כמה מנות היו טעימות, אחרות היו אסון. אבל במטבח אנחנו מדברים יותר מאשר בכל מקום אחר. האוכל הוא רק תירוץ להיות ביחד.",
      [["ingredient", "noun", "חלק מהמתכון", "Flour is an ingredient.", "מרכיב"], ["excuse", "noun", "סיבה שנותנים כדי להסביר", "That is a poor excuse.", "תירוץ"]],
      [["When do they cook together?", "מתי הם מבשלים ביחד?", ["On Wednesday evenings", "Every morning", "On Sundays", "Once a month"], ["בערבי רביעי", "כל בוקר", "בימי ראשון", "פעם בחודש"], "כתוב 'On Wednesday evenings'."], ["What is the food an excuse for?", "למה האוכל הוא תירוץ?", ["To be together", "To eat more", "To buy things", "To invite friends"], ["להיות ביחד", "לאכול יותר", "לקנות דברים", "להזמין חברים"], "כתוב 'an excuse to be together'."]],
    ),
    R(
      "A Good Laugh (צחוק טוב)",
      "Yesterday my friend told me a story that made me laugh until my stomach hurt. It was nothing special, only a small accident with a cake and a cat. But I realized that I had not laughed like that for months. Laughter is a kind of medicine, and it is free. I decided to spend more time with people who make me laugh.",
      "אתמול חברה סיפרה לי סיפור שגרם לי לצחוק עד שהבטן כאבה. זה לא היה משהו מיוחד, רק תאונה קטנה עם עוגה וחתול. אבל הבנתי שלא צחקתי ככה חודשים. צחוק הוא סוג של תרופה, והוא בחינם. החלטתי לבלות יותר זמן עם אנשים שמצחיקים אותי.",
      [["laughter", "noun", "הקול שעושים כשמצחיק", "Laughter filled the room.", "צחוק"], ["accident", "noun", "דבר רע שקרה בטעות", "It was a small accident.", "תאונה"]],
      [["What was the story about?", "על מה היה הסיפור?", ["An accident with a cake and a cat", "A trip", "A job", "A school"], ["תאונה עם עוגה וחתול", "טיול", "עבודה", "בית ספר"], "כתוב 'a small accident with a cake and a cat'."], ["What did the writer decide?", "מה הכותב החליט?", ["To spend more time with funny people", "To tell more stories", "To buy a cat", "To bake a cake"], ["לבלות יותר זמן עם אנשים מצחיקים", "לספר עוד סיפורים", "לקנות חתול", "לאפות עוגה"], "כתוב 'spend more time with people who make me laugh'."]],
    ),
  ],
};

export const MORE_LISTENINGS19 = {
  B1: [
    L(
      "I have been feeling dizzy for two days, especially when I stand up quickly. The doctor asked me if I drink enough water and if I eat regularly. She took my blood pressure and said that it was a little low. She told me to rest and to come back if it continues.",
      "אני מרגיש סחרחורת כבר יומיים, במיוחד כשאני קם מהר. הרופאה שאלה אם אני שותה מספיק מים ואם אני אוכל בקביעות. היא מדדה לי לחץ דם ואמרה שהוא קצת נמוך. היא אמרה לי לנוח ולחזור אם זה ממשיך.",
      [["What is the problem?", "מהי הבעיה?", ["He feels dizzy", "He has a cough", "He broke his leg", "He cannot sleep"], ["הוא מרגיש סחרחורת", "יש לו שיעול", "הוא שבר רגל", "הוא לא יכול לישון"], "נאמר 'I have been feeling dizzy'."], ["What did the doctor say about his blood pressure?", "מה הרופאה אמרה על לחץ הדם שלו?", ["It was a little low", "It was very high", "It was normal", "She did not check it"], ["הוא קצת נמוך", "הוא גבוה מאוד", "הוא תקין", "היא לא בדקה"], "נאמר 'it was a little low'."]],
    ),
    L(
      "Our team plays on Saturday mornings at the park near the river. Practice is on Wednesday evenings, and everybody is welcome, even beginners. You only need comfortable shoes and a bottle of water. We usually go out for pizza after the game.",
      "הקבוצה שלנו משחקת בשבת בבוקר בפארק ליד הנהר. האימון בערבי רביעי, וכולם מוזמנים, אפילו מתחילים. אתם צריכים רק נעליים נוחות ובקבוק מים. בדרך כלל אנחנו הולכים לפיצה אחרי המשחק.",
      [["When is practice?", "מתי האימון?", ["On Wednesday evenings", "On Saturday mornings", "On Sundays", "Every day"], ["בערבי רביעי", "בשבת בבוקר", "בימי ראשון", "כל יום"], "נאמר 'Practice is on Wednesday evenings'."], ["What do you need?", "מה צריך?", ["Comfortable shoes and water", "A uniform", "A ball only", "Money"], ["נעליים נוחות ומים", "מדים", "רק כדור", "כסף"], "נאמר 'comfortable shoes and a bottle of water'."]],
    ),
    L(
      "To make this salad, you need two tomatoes, one cucumber, some olive oil and a little lemon. Cut everything into small pieces and mix it in a bowl. Add salt only at the end, because salt makes the vegetables release water. Serve it immediately.",
      "כדי להכין את הסלט הזה אתם צריכים שתי עגבניות, מלפפון אחד, קצת שמן זית וקצת לימון. חתכו הכול לחתיכות קטנות וערבבו בקערה. הוסיפו מלח רק בסוף, כי מלח גורם לירקות לשחרר מים. הגישו מיד.",
      [["When should you add salt?", "מתי מוסיפים מלח?", ["At the end", "At the start", "Never", "Before cutting"], ["בסוף", "בהתחלה", "אף פעם", "לפני החיתוך"], "נאמר 'Add salt only at the end'."], ["Why?", "למה?", ["Salt makes vegetables release water", "Salt is expensive", "It looks bad", "It burns"], ["מלח גורם לירקות לשחרר מים", "מלח יקר", "זה נראה רע", "זה שורף"], "נאמר 'salt makes the vegetables release water'."]],
    ),
    L(
      "I used to think that only young people could learn to swim, but last year my seventy-year-old neighbor started lessons. She was afraid of the deep water, so she practiced in the shallow end for months. Last week she swam across the pool, and everyone clapped.",
      "פעם חשבתי שרק צעירים יכולים ללמוד לשחות, אבל בשנה שעברה השכנה בת השבעים שלי התחילה שיעורים. היא פחדה ממים עמוקים, אז התאמנה בחלק הרדוד חודשים. בשבוע שעבר היא שחתה לרוחב הבריכה, וכולם מחאו כפיים.",
      [["How old is the neighbor?", "בת כמה השכנה?", ["Seventy", "Seven", "Seventeen", "Fifty"], ["שבעים", "שבע", "שבע עשרה", "חמישים"], "נאמר 'seventy-year-old neighbor'."], ["What happened last week?", "מה קרה בשבוע שעבר?", ["She swam across the pool", "She stopped lessons", "She got hurt", "She won a prize"], ["היא שחתה לרוחב הבריכה", "היא הפסיקה שיעורים", "היא נפצעה", "היא זכתה בפרס"], "נאמר 'she swam across the pool'."]],
    ),
    L(
      "Remember to take this medicine twice a day, once in the morning and once at night, after eating. Do not take it on an empty stomach. If you feel sick or get a rash, stop and call me immediately. Finish the whole box, even if you feel better.",
      "זכרו לקחת את התרופה הזאת פעמיים ביום, פעם בבוקר ופעם בלילה, אחרי האוכל. אל תיקחו אותה על בטן ריקה. אם אתם מרגישים לא טוב או מקבלים פריחה, הפסיקו והתקשרו אליי מיד. סיימו את כל הקופסה, גם אם אתם מרגישים טוב יותר.",
      [["How often should you take the medicine?", "באיזו תדירות לוקחים את התרופה?", ["Twice a day", "Once a week", "Every hour", "Once a month"], ["פעמיים ביום", "פעם בשבוע", "כל שעה", "פעם בחודש"], "נאמר 'twice a day'."], ["What should you do if you get a rash?", "מה צריך לעשות אם מקבלים פריחה?", ["Stop and call the doctor", "Take more", "Wait a week", "Ignore it"], ["להפסיק ולהתקשר לרופא", "לקחת יותר", "לחכות שבוע", "להתעלם"], "נאמר 'stop and call me immediately'."]],
    ),
    L(
      "Last Sunday my wife and I tried rock climbing for the first time. The instructor attached a rope to my belt and told me not to look down. For the first few meters I was shaking, but then I started to enjoy it. At the top, the view was worth every minute of fear.",
      "ביום ראשון האחרון אשתי ואני ניסינו טיפוס סלעים לראשונה. המדריך חיבר חבל לחגורה שלי ואמר לי לא להסתכל למטה. במטרים הראשונים רעדתי, אבל אז התחלתי ליהנות. בפסגה הנוף היה שווה כל דקה של פחד.",
      [["What did the instructor say?", "מה המדריך אמר?", ["Do not look down", "Run fast", "Close your eyes", "Be quiet"], ["לא להסתכל למטה", "לרוץ מהר", "לעצום עיניים", "לשתוק"], "נאמר 'not to look down'."], ["How did the view seem?", "איך הנוף נראה?", ["Worth the fear", "Boring", "Dark", "Small"], ["שווה את הפחד", "משעמם", "חשוך", "קטן"], "נאמר 'worth every minute of fear'."]],
    ),
    L(
      "This week we have a special on fruit. Apples and pears are half price, and bananas are two dollars a kilo. Everything is fresh from local farms. Come before Thursday, because the offer ends on Thursday evening.",
      "השבוע יש לנו מבצע על פירות. תפוחים ואגסים במחצית המחיר, ובננות בשני דולרים לקילו. הכול טרי מחוות מקומיות. בואו לפני יום חמישי, כי המבצע נגמר ביום חמישי בערב.",
      [["How much are bananas?", "כמה עולות בננות?", ["Two dollars a kilo", "Half price", "Free", "Ten dollars"], ["שני דולרים לקילו", "חצי מחיר", "חינם", "עשרה דולר"], "נאמר 'bananas are two dollars a kilo'."], ["When does the offer end?", "מתי המבצע נגמר?", ["Thursday evening", "Monday", "Friday morning", "Sunday"], ["יום חמישי בערב", "יום שני", "יום שישי בבוקר", "יום ראשון"], "נאמר 'ends on Thursday evening'."]],
    ),
    L(
      "My mother always says that a walk after dinner is better than any pill. When I was a teenager, I thought it was boring. Now that I am older, I understand her. We walk and talk, and the day seems to settle down inside me. I walk every evening, even when I am alone.",
      "אמא שלי תמיד אומרת שהליכה אחרי ארוחת הערב טובה מכל כדור. כשהייתי מתבגר חשבתי שזה משעמם. עכשיו כשאני מבוגר יותר, אני מבין אותה. אנחנו הולכים ומדברים, והיום כאילו נרגע בתוכי. אני הולך כל ערב, גם כשאני לבד.",
      [["What does his mother say?", "מה אמא שלו אומרת?", ["A walk after dinner is better than a pill", "Sleep is important", "Eat less", "Work harder"], ["הליכה אחרי ארוחת ערב טובה מכדור", "שינה חשובה", "לאכול פחות", "לעבוד קשה יותר"], "נאמר 'a walk after dinner is better than any pill'."], ["When does he walk now?", "מתי הוא הולך עכשיו?", ["Every evening", "Every morning", "Once a week", "Never"], ["כל ערב", "כל בוקר", "פעם בשבוע", "אף פעם"], "נאמר 'I walk every evening'."]],
    ),
    L(
      "Hello, I am calling to cancel my appointment with the dentist tomorrow. I have a bad cold, and I do not want to infect anyone. Can I come next week instead, maybe on Tuesday afternoon? Thank you for understanding.",
      "שלום, אני מתקשר לבטל את התור שלי לרופא השיניים מחר. אני מצונן קשה ולא רוצה להדביק אף אחד. אפשר לבוא בשבוע הבא במקום, אולי ביום שלישי אחר הצהריים? תודה על ההבנה.",
      [["Why does he cancel?", "למה הוא מבטל?", ["He has a bad cold", "He is traveling", "He forgot", "He has no money"], ["הוא מצונן קשה", "הוא נוסע", "הוא שכח", "אין לו כסף"], "נאמר 'I have a bad cold'."], ["When does he want to come?", "מתי הוא רוצה לבוא?", ["Next Tuesday afternoon", "Tomorrow", "Next month", "Today"], ["ביום שלישי הבא אחר הצהריים", "מחר", "בחודש הבא", "היום"], "נאמר 'maybe on Tuesday afternoon'."]],
    ),
    L(
      "I tried to run ten kilometers last Sunday, but after six, my legs said no. I walked home slowly and laughed at myself. My friend told me that progress is not a straight line. Some days you run well, and some days you simply show up. Both days count.",
      "ניסיתי לרוץ עשרה קילומטרים ביום ראשון האחרון, אבל אחרי שישה הרגליים אמרו לא. הלכתי הביתה לאט וצחקתי על עצמי. החבר שלי אמר שהתקדמות אינה קו ישר. יש ימים שרצים טוב, ויש ימים שפשוט מגיעים. שני הימים נחשבים.",
      [["How far did he run?", "כמה רחוק הוא רץ?", ["Six kilometers", "Ten kilometers", "One kilometer", "Twenty kilometers"], ["שישה קילומטרים", "עשרה קילומטרים", "קילומטר", "עשרים קילומטרים"], "נאמר 'after six, my legs said no'."], ["What did his friend say about progress?", "מה החבר אמר על התקדמות?", ["It is not a straight line", "It is fast", "It is easy", "It is useless"], ["היא לא קו ישר", "היא מהירה", "היא קלה", "היא חסרת תועלת"], "נאמר 'progress is not a straight line'."]],
    ),
    L(
      "At the restaurant I asked for a dish without nuts because I am allergic. The waiter checked with the kitchen and came back to say that the sauce had nuts in it. He suggested a different dish, and the chef prepared it separately. I felt safe and well taken care of.",
      "במסעדה ביקשתי מנה בלי אגוזים כי אני אלרגי. המלצר בדק עם המטבח וחזר להגיד שברוטב יש אגוזים. הוא הציע מנה אחרת, והטבח הכין אותה בנפרד. הרגשתי בטוח והרגשתי שדואגים לי.",
      [["Why did he ask for no nuts?", "למה הוא ביקש בלי אגוזים?", ["He is allergic", "He dislikes them", "They are expensive", "He is on a diet"], ["הוא אלרגי", "הוא לא אוהב אותם", "הם יקרים", "הוא בדיאטה"], "נאמר 'I am allergic'."], ["What was in the sauce?", "מה היה ברוטב?", ["Nuts", "Milk", "Eggs", "Fish"], ["אגוזים", "חלב", "ביצים", "דג"], "נאמר 'the sauce had nuts in it'."]],
    ),
    L(
      "Children need at least nine hours of sleep every night, but many of them get much less. The main reason is the screen. Experts say that screens should be turned off an hour before bed, and the phone should stay outside the bedroom.",
      "ילדים צריכים לפחות תשע שעות שינה בכל לילה, אבל הרבה מהם ישנים הרבה פחות. הסיבה העיקרית היא המסך. מומחים אומרים שצריך לכבות מסכים שעה לפני השינה, והטלפון צריך להישאר מחוץ לחדר השינה.",
      [["How much sleep do children need?", "כמה שינה ילדים צריכים?", ["At least nine hours", "Three hours", "Five hours", "Twelve hours"], ["לפחות תשע שעות", "שלוש שעות", "חמש שעות", "שתים עשרה שעות"], "נאמר 'at least nine hours'."], ["What is the main reason for less sleep?", "מהי הסיבה העיקרית לפחות שינה?", ["The screen", "Homework", "Noise", "Food"], ["המסך", "שיעורי הבית", "רעש", "אוכל"], "נאמר 'The main reason is the screen'."]],
    ),
    L(
      "The old bakery on our street makes the best bread in town. They bake at night and sell at six in the morning, and by eight, nothing is left. If you want the dark bread with seeds, you must come before seven. Otherwise, you will have to wait until tomorrow.",
      "המאפייה הישנה ברחוב שלנו מכינה את הלחם הכי טוב בעיר. הם אופים בלילה ומוכרים בשש בבוקר, ועד שמונה לא נשאר כלום. אם אתם רוצים את הלחם הכהה עם הגרעינים, אתם חייבים לבוא לפני שבע. אחרת תצטרכו לחכות עד מחר.",
      [["When do they sell the bread?", "מתי הם מוכרים את הלחם?", ["At six in the morning", "At noon", "In the evening", "At midnight"], ["בשש בבוקר", "בצהריים", "בערב", "בחצות"], "נאמר 'sell at six in the morning'."], ["When should you come for the dark bread?", "מתי לבוא ללחם הכהה?", ["Before seven", "After eight", "At noon", "At night"], ["לפני שבע", "אחרי שמונה", "בצהריים", "בלילה"], "נאמר 'before seven'."]],
    ),
    L(
      "When my daughter was small, she hated vegetables. We tried everything: hiding them in soup, making faces on the plate and even offering prizes. In the end, we let her choose one vegetable each week at the market. She picked purple cabbage, and, to our surprise, she ate it.",
      "כשהבת שלי הייתה קטנה, היא שנאה ירקות. ניסינו הכול: להסתיר אותם במרק, לעשות פרצופים על הצלחת ואפילו להציע פרסים. בסוף נתנו לה לבחור ירק אחד כל שבוע בשוק. היא בחרה כרוב סגול, ולהפתעתנו אכלה אותו.",
      [["What finally worked?", "מה בסוף עבד?", ["Letting her choose a vegetable", "Prizes", "Hiding vegetables", "Funny faces"], ["לתת לה לבחור ירק", "פרסים", "להסתיר ירקות", "פרצופים מצחיקים"], "נאמר 'let her choose one vegetable each week'."], ["What did she choose?", "מה היא בחרה?", ["Purple cabbage", "Carrots", "Tomatoes", "Beans"], ["כרוב סגול", "גזר", "עגבניות", "שעועית"], "נאמר 'purple cabbage'."]],
    ),
    L(
      "I have a rule about exercise: I never plan more than twenty minutes. When I plan an hour, I find excuses. When I plan twenty minutes, I usually continue for longer, because starting is the hardest part. On the days I do only twenty, I still feel proud.",
      "יש לי כלל בנוגע לפעילות גופנית: אני אף פעם לא מתכנן יותר מעשרים דקות. כשאני מתכנן שעה, אני מוצא תירוצים. כשאני מתכנן עשרים דקות, אני בדרך כלל ממשיך יותר זמן, כי להתחיל זה החלק הקשה ביותר. בימים שאני עושה רק עשרים, אני עדיין גאה.",
      [["How long does he plan to exercise?", "כמה זמן הוא מתכנן להתאמן?", ["Twenty minutes", "One hour", "Two hours", "Five minutes"], ["עשרים דקות", "שעה", "שעתיים", "חמש דקות"], "נאמר 'never plan more than twenty minutes'."], ["What is the hardest part?", "מהו החלק הקשה ביותר?", ["Starting", "Finishing", "Stopping", "Resting"], ["להתחיל", "לסיים", "להפסיק", "לנוח"], "נאמר 'starting is the hardest part'."]],
    ),
    L(
      "This morning I made pancakes for the whole family, and I used too much flour. They came out as thick as books. The children laughed, but they ate them with a lot of honey. We decided to call them book pancakes, and they asked me to make them again.",
      "הבוקר הכנתי פנקייקים לכל המשפחה, ושמתי יותר מדי קמח. הם יצאו עבים כמו ספרים. הילדים צחקו, אבל אכלו אותם עם הרבה דבש. החלטנו לקרוא להם פנקייקים של ספרים, והם ביקשו שאכין אותם שוב.",
      [["What went wrong?", "מה השתבש?", ["He used too much flour", "He burned them", "He forgot the eggs", "He used no sugar"], ["הוא שם יותר מדי קמח", "הוא שרף אותם", "הוא שכח ביצים", "הוא לא שם סוכר"], "נאמר 'I used too much flour'."], ["What did the children eat them with?", "עם מה הילדים אכלו אותם?", ["Honey", "Butter", "Jam", "Cheese"], ["דבש", "חמאה", "ריבה", "גבינה"], "נאמר 'with a lot of honey'."]],
    ),
    L(
      "My grandfather has had the same breakfast for fifty years: two eggs, a slice of bread and a cup of tea. He says that a man who changes his breakfast also changes his mind too often. He is ninety, and he still walks to the market alone.",
      "לסבא שלי יש אותה ארוחת בוקר כבר חמישים שנה: שתי ביצים, פרוסת לחם וכוס תה. הוא אומר שמי שמשנה את ארוחת הבוקר שלו משנה גם את דעתו לעיתים קרובות מדי. הוא בן תשעים, ועדיין הולך לשוק לבד.",
      [["What does the grandfather eat for breakfast?", "מה סבא אוכל בארוחת בוקר?", ["Two eggs, bread and tea", "Cereal", "Fruit", "Cake"], ["שתי ביצים, לחם ותה", "דגנים", "פירות", "עוגה"], "נאמר 'two eggs, a slice of bread and a cup of tea'."], ["How old is he?", "בן כמה הוא?", ["Ninety", "Fifty", "Seventy", "Eighty"], ["תשעים", "חמישים", "שבעים", "שמונים"], "נאמר 'He is ninety'."]],
    ),
    L(
      "When I broke my glasses, I could not read the menu, my phone or even the clock. I walked into a wall once. The optician worked fast and made me new ones in an hour. I walked out and looked at the trees. Every leaf was clear. I had forgotten how much I was missing.",
      "כששברתי את המשקפיים, לא יכולתי לקרוא תפריט, טלפון או אפילו שעון. פעם אחת נתקעתי בקיר. האופטיקאי עבד מהר והכין לי חדשים בשעה. יצאתי והסתכלתי על העצים. כל עלה היה ברור. שכחתי כמה אני מחמיץ.",
      [["How fast did the optician work?", "כמה מהר האופטיקאי עבד?", ["In an hour", "In a week", "In a day", "In a minute"], ["בשעה", "בשבוע", "ביום", "בדקה"], "נאמר 'made me new ones in an hour'."], ["What did he see after getting new glasses?", "מה הוא ראה אחרי שקיבל משקפיים חדשים?", ["Every leaf was clear", "Nothing", "Colors", "People"], ["כל עלה היה ברור", "כלום", "צבעים", "אנשים"], "נאמר 'Every leaf was clear'."]],
    ),
    L(
      "In our family, we have a tradition for the first day of summer: we eat watermelon in the garden with our hands and spit out the seeds. Nobody cares about the mess. The children laugh, and my father tells the same old story about a watermelon he once dropped.",
      "במשפחה שלנו יש מסורת ליום הראשון של הקיץ: אנחנו אוכלים אבטיח בגינה ביד ויורקים את הגרעינים. אף אחד לא מתייחס לבלגן. הילדים צוחקים, ואבא שלי מספר את אותו סיפור ישן על אבטיח שפעם הפיל.",
      [["What do they eat on the first day of summer?", "מה הם אוכלים ביום הראשון של הקיץ?", ["Watermelon", "Ice cream", "Pizza", "Fish"], ["אבטיח", "גלידה", "פיצה", "דג"], "נאמר 'we eat watermelon in the garden'."], ["What does the father do?", "מה האבא עושה?", ["Tells the same old story", "Cooks", "Sleeps", "Sings"], ["מספר את אותו סיפור ישן", "מבשל", "ישן", "שר"], "נאמר 'tells the same old story'."]],
    ),
    L(
      "I was nervous before my first big speech at work. My hands were wet, and my voice was shaking. So I took three deep breaths and looked at one friendly face in the audience. After a minute, I forgot that anyone else was there. My speech lasted ten minutes, and it went well.",
      "הייתי לחוץ לפני הנאום הגדול הראשון שלי בעבודה. הידיים שלי היו רטובות והקול רעד. אז נשמתי שלוש נשימות עמוקות והסתכלתי על פרצוף ידידותי אחד בקהל. אחרי דקה שכחתי שיש עוד מישהו. הנאום נמשך עשר דקות, והוא עבר טוב.",
      [["What did he do to calm down?", "מה הוא עשה כדי להירגע?", ["Took deep breaths", "Drank coffee", "Walked away", "Called a friend"], ["נשם עמוק", "שתה קפה", "הלך משם", "התקשר לחבר"], "נאמר 'took three deep breaths'."], ["How long was the speech?", "כמה זמן נמשך הנאום?", ["Ten minutes", "One minute", "One hour", "Thirty minutes"], ["עשר דקות", "דקה", "שעה", "שלושים דקות"], "נאמר 'ten minutes'."]],
    ),
    L(
      "There is a small park near my office with a few old trees. At lunch I take my sandwich there and sit under one of them for twenty minutes without my phone. It is not a long break, but it helps me think. When I return to my desk, my problems look smaller.",
      "יש פארק קטן ליד המשרד שלי עם כמה עצים עתיקים. בצהריים אני לוקח את הכריך שלי לשם ויושב מתחת לאחד מהם עשרים דקות בלי הטלפון. זו לא הפסקה ארוכה, אבל היא עוזרת לי לחשוב. כשאני חוזר לשולחן, הבעיות שלי נראות קטנות יותר.",
      [["How long does he sit under the tree?", "כמה זמן הוא יושב מתחת לעץ?", ["Twenty minutes", "Two hours", "Five minutes", "All afternoon"], ["עשרים דקות", "שעתיים", "חמש דקות", "כל אחר הצהריים"], "נאמר 'for twenty minutes'."], ["What happens when he returns to his desk?", "מה קורה כשהוא חוזר לשולחן?", ["His problems look smaller", "He feels tired", "He sleeps", "He is angry"], ["הבעיות נראות קטנות יותר", "הוא מרגיש עייף", "הוא ישן", "הוא כועס"], "נאמר 'my problems look smaller'."]],
    ),
    L(
      "I always thought that I hated running, but then I realized that I hated running fast. When I slowed down and began to talk to myself, or listen to music, it became enjoyable. Now I run slowly for an hour, and I come back feeling happy. Speed was never the point.",
      "תמיד חשבתי שאני שונא לרוץ, אבל אז הבנתי שאני שונא לרוץ מהר. כשהאטתי והתחלתי לדבר לעצמי או להקשיב למוזיקה, זה הפך למהנה. עכשיו אני רץ לאט שעה, וחוזר שמח. המהירות מעולם לא הייתה העניין.",
      [["What did he really hate?", "מה הוא באמת שנא?", ["Running fast", "Running at all", "Music", "Walking"], ["לרוץ מהר", "לרוץ בכלל", "מוזיקה", "ללכת"], "נאמר 'I hated running fast'."], ["How long does he run now?", "כמה זמן הוא רץ עכשיו?", ["An hour", "Five minutes", "Ten hours", "Two minutes"], ["שעה", "חמש דקות", "עשר שעות", "שתי דקות"], "נאמר 'run slowly for an hour'."]],
    ),
    L(
      "Our doctor tells us to eat a rainbow: red tomatoes, orange carrots, yellow peppers, green beans and purple cabbage. The more colors on your plate, the more vitamins you get. The children like this idea, and they compete to build the most colorful plate.",
      "הרופא שלנו אומר לנו לאכול קשת: עגבניות אדומות, גזר כתום, פלפל צהוב, שעועית ירוקה וכרוב סגול. ככל שיש יותר צבעים בצלחת, כך מקבלים יותר ויטמינים. הילדים אוהבים את הרעיון, והם מתחרים מי יבנה את הצלחת הצבעונית ביותר.",
      [["What does the doctor tell them to eat?", "מה הרופא אומר להם לאכול?", ["A rainbow of colors", "Only fruit", "Only meat", "Less food"], ["קשת של צבעים", "רק פירות", "רק בשר", "פחות אוכל"], "נאמר 'eat a rainbow'."], ["What do the children do?", "מה הילדים עושים?", ["Compete to build a colorful plate", "Refuse", "Cook", "Draw"], ["מתחרים מי יבנה צלחת צבעונית", "מסרבים", "מבשלים", "מציירים"], "נאמר 'compete to build the most colorful plate'."]],
    ),
    L(
      "I had a terrible stomach ache last night after I ate too fast. I promised myself to chew slowly and enjoy my food. Today at lunch I counted twenty chews for every bite. It was boring, but I finished the meal feeling light, and I realized how seldom I taste my food.",
      "היה לי כאב בטן נורא אתמול בלילה אחרי שאכלתי מהר מדי. הבטחתי לעצמי ללעוס לאט וליהנות מהאוכל. היום בצהריים ספרתי עשרים לעיסות לכל ביס. זה היה משעמם, אבל סיימתי את הארוחה בתחושת קלות, והבנתי כמה לעיתים רחוקות אני טועם את האוכל שלי.",
      [["What caused the stomach ache?", "מה גרם לכאב הבטן?", ["Eating too fast", "Eating too little", "A cold drink", "A bad cake"], ["לאכול מהר מדי", "לאכול מעט מדי", "משקה קר", "עוגה רעה"], "נאמר 'after I ate too fast'."], ["How many chews did he count?", "כמה לעיסות הוא ספר?", ["Twenty for each bite", "Two", "Fifty", "One"], ["עשרים לכל ביס", "שתיים", "חמישים", "אחת"], "נאמר 'twenty chews for every bite'."]],
    ),
    L(
      "My wife and I joined a dance class for beginners. We both have two left feet, and the teacher says that we are the funniest couple she has ever taught. We step on each other's toes, and we laugh all the time. It is the best hour of our week.",
      "אשתי ואני הצטרפנו לשיעור ריקוד למתחילים. לשנינו יש שתי רגליים שמאליות, והמורה אומרת שאנחנו הזוג הכי מצחיק שהיא אי פעם לימדה. אנחנו דורכים אחד לשני על האצבעות וצוחקים כל הזמן. זו השעה הכי טובה בשבוע שלנו.",
      [["What class did they join?", "לאיזה שיעור הם הצטרפו?", ["Dance for beginners", "Cooking", "Painting", "Swimming"], ["ריקוד למתחילים", "בישול", "ציור", "שחייה"], "נאמר 'a dance class for beginners'."], ["What does the teacher say?", "מה המורה אומרת?", ["They are the funniest couple", "They are the best", "They are late", "They are too slow"], ["הם הזוג הכי מצחיק", "הם הטובים ביותר", "הם מאחרים", "הם איטיים מדי"], "נאמר 'the funniest couple she has ever taught'."]],
    ),
    L(
      "During the flu season, wash your hands often, sleep enough and avoid touching your face. If you feel sick, stay at home so that you do not infect your colleagues. A day of rest now can save you a week of illness later.",
      "בעונת השפעת, שטפו ידיים לעיתים קרובות, ישנו מספיק והימנעו מנגיעה בפנים. אם אתם מרגישים לא טוב, הישארו בבית כדי לא להדביק את העמיתים. יום מנוחה עכשיו יכול לחסוך לכם שבוע של מחלה אחר כך.",
      [["What should you do if you feel sick?", "מה צריך לעשות אם מרגישים לא טוב?", ["Stay at home", "Go to work", "Run", "Travel"], ["להישאר בבית", "ללכת לעבודה", "לרוץ", "לנסוע"], "נאמר 'stay at home'."], ["What can a day of rest do?", "מה יום מנוחה יכול לעשות?", ["Save a week of illness", "Cost money", "Cause problems", "Nothing"], ["לחסוך שבוע של מחלה", "לעלות כסף", "לגרום לבעיות", "כלום"], "נאמר 'save you a week of illness'."]],
    ),
    L(
      "I tried a new sport on my vacation: surfing. I fell about fifty times. Salt water filled my nose, and my arms felt like jelly. But on the last day, I stood on the board for five seconds, and it was the best five seconds of the trip.",
      "ניסיתי ספורט חדש בחופשה: גלישה. נפלתי בערך חמישים פעמים. מים מלוחים מילאו לי את האף, והידיים הרגישו כמו ג׳לי. אבל ביום האחרון עמדתי על הלוח חמש שניות, ואלה היו חמש השניות הכי טובות בטיול.",
      [["Which sport did he try?", "איזה ספורט הוא ניסה?", ["Surfing", "Skiing", "Golf", "Tennis"], ["גלישה", "סקי", "גולף", "טניס"], "נאמר 'surfing'."], ["How long did he stand on the board?", "כמה זמן הוא עמד על הלוח?", ["Five seconds", "Five minutes", "An hour", "One second"], ["חמש שניות", "חמש דקות", "שעה", "שנייה"], "נאמר 'stood on the board for five seconds'."]],
    ),
    L(
      "Our school started a program in which the students grow their own vegetables and cook lunch once a week. At first the cooks complained about the noise, but now they help the children. Everyone eats their own cabbage with pride, and nobody throws away their food.",
      "בית הספר שלנו התחיל תוכנית שבה התלמידים מגדלים ירקות משלהם ומבשלים ארוחת צהריים פעם בשבוע. בהתחלה הטבחים התלוננו על הרעש, אבל עכשיו הם עוזרים לילדים. כולם אוכלים את הכרוב שלהם בגאווה, ואף אחד לא זורק אוכל.",
      [["What do the students do in the program?", "מה התלמידים עושים בתוכנית?", ["Grow vegetables and cook lunch", "Play sports", "Paint", "Read"], ["מגדלים ירקות ומבשלים צהריים", "עושים ספורט", "מציירים", "קוראים"], "נאמר 'grow their own vegetables and cook lunch'."], ["What does nobody do?", "מה אף אחד לא עושה?", ["Throw away food", "Talk", "Cook", "Eat"], ["לזרוק אוכל", "לדבר", "לבשל", "לאכול"], "נאמר 'nobody throws away their food'."]],
    ),
    L(
      "My neighbor is a nurse who works nights. When I return from work, she is just leaving for the hospital, and when she comes home, I am already on my way to work. We leave notes on the door, and sometimes a cake. It is a strange friendship, but a very warm one.",
      "השכנה שלי היא אחות שעובדת בלילות. כשאני חוזר מהעבודה, היא בדיוק יוצאת לבית החולים, וכשהיא חוזרת הביתה, אני כבר בדרך לעבודה. אנחנו משאירים פתקים על הדלת, ולפעמים עוגה. זו ידידות מוזרה, אבל חמה מאוד.",
      [["What does the neighbor do?", "מה השכנה עושה?", ["She is a night nurse", "She is a cook", "She is a teacher", "She is a driver"], ["אחות לילה", "טבחית", "מורה", "נהגת"], "נאמר 'a nurse who works nights'."], ["How do they communicate?", "איך הם מתקשרים?", ["With notes on the door", "By phone", "By email", "They do not"], ["בפתקים על הדלת", "בטלפון", "במייל", "הם לא מתקשרים"], "נאמר 'leave notes on the door'."]],
    ),
  ],
};
