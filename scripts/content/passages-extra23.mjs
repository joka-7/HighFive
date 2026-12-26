// Round 23 of additional Reading and Listening content — B2, batch 1 (25 + 25).
//
// Starts the B2 pools that give every B2 course day its own passage. Same shape as
// the B1 rounds. Themes: technology, work and money. `node scripts/check-curated.mjs B2`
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

export const MORE_READINGS23 = {
  B2: [
    R(
      "The Phone-Free Dinner (ארוחת ערב בלי טלפונים)",
      "Last month, our family made a new rule: no phones at the dinner table. At first, everyone complained, and my brother kept checking his pocket out of habit. After a week, however, the conversations grew longer and funnier. We learned things about each other that no message could have told us. Now the rule feels less like a punishment and more like a gift.",
      "בחודש שעבר המשפחה שלנו קבעה כלל חדש: בלי טלפונים ליד שולחן הארוחה. בהתחלה כולם התלוננו, ואחי המשיך לבדוק את הכיס מתוך הרגל. אחרי שבוע, עם זאת, השיחות נעשו ארוכות ומצחיקות יותר. למדנו דברים אחד על השני שאף הודעה לא הייתה יכולה לספר לנו. עכשיו הכלל מרגיש פחות כמו עונש ויותר כמו מתנה.",
      [["habit", "noun", "משהו שעושים שוב ושוב בלי לחשוב", "Biting nails is a bad habit.", "הרגל"], ["punishment", "noun", "מה שנותנים למי שעשה משהו רע", "Extra homework felt like a punishment.", "עונש"]],
      [["What was the new family rule?", "מהו הכלל החדש של המשפחה?", ["No phones at dinner", "No dinner at home", "No talking", "No television"], ["בלי טלפונים בארוחה", "בלי ארוחה בבית", "בלי לדבר", "בלי טלוויזיה"], "כתוב 'no phones at the dinner table'."], ["What changed after a week?", "מה השתנה אחרי שבוע?", ["The conversations grew longer", "Everyone left early", "The food was better", "Nobody came"], ["השיחות נעשו ארוכות יותר", "כולם עזבו מוקדם", "האוכל היה טוב יותר", "אף אחד לא בא"], "כתוב 'the conversations grew longer and funnier'."]],
    ),
    R(
      "A Robot in the Hospital (רובוט בבית החולים)",
      "A small hospital has started using a robot to carry medicine and food between floors. Nurses say it saves them hours every week, so they can spend more time with patients. Some patients find the robot strange at first, but many smile when it says good morning. The manager insists that the robot will never replace people; it will only take over the boring tasks.",
      "בית חולים קטן התחיל להשתמש ברובוט שנושא תרופות ואוכל בין הקומות. האחיות אומרות שזה חוסך להן שעות בכל שבוע, כך שהן יכולות להקדיש יותר זמן למטופלים. לחלק מהמטופלים הרובוט נראה מוזר בהתחלה, אבל רבים מחייכים כשהוא אומר בוקר טוב. המנהל מתעקש שהרובוט לעולם לא יחליף אנשים; הוא רק ייקח על עצמו את המשימות המשעממות.",
      [["replace", "verb", "לבוא במקום מישהו או משהו", "A new bus replaced the old one.", "להחליף"], ["task", "noun", "עבודה קטנה שצריך לעשות", "Washing dishes is my daily task.", "משימה"]],
      [["What does the robot carry?", "מה הרובוט נושא?", ["Medicine and food", "Patients", "Books", "Doctors"], ["תרופות ואוכל", "מטופלים", "ספרים", "רופאים"], "כתוב 'carry medicine and food'."], ["What does the manager say about the robot?", "מה המנהל אומר על הרובוט?", ["It will not replace people", "It will replace the nurses", "It is too slow", "It is too expensive"], ["הוא לא יחליף אנשים", "הוא יחליף את האחיות", "הוא איטי מדי", "הוא יקר מדי"], "כתוב 'will never replace people'."]],
    ),
    R(
      "Working from the Kitchen Table (עובדים משולחן המטבח)",
      "When her office closed for the winter, Dana began working from her kitchen table. She quickly discovered that freedom has a price. There was no clear end to the day, and the refrigerator was always too close. After a month, she bought a small desk, set fixed hours and put a plant next to her computer. Her work improved, and so did her mood.",
      "כשהמשרד שלה נסגר לחורף, דנה התחילה לעבוד משולחן המטבח. היא גילתה מהר שלחופש יש מחיר. לא היה סוף ברור ליום, והמקרר תמיד היה קרוב מדי. אחרי חודש היא קנתה שולחן כתיבה קטן, קבעה שעות קבועות והניחה עציץ ליד המחשב. העבודה שלה השתפרה, וגם מצב הרוח.",
      [["fixed", "adjective", "לא משתנה", "We have fixed hours at school.", "קבוע"], ["mood", "noun", "איך מרגישים עכשיו", "She was in a good mood.", "מצב רוח"]],
      [["What problem did she find?", "איזו בעיה היא מצאה?", ["The day had no clear end", "The kitchen was cold", "The job was too hard", "She had no computer"], ["ליום לא היה סוף ברור", "המטבח היה קר", "העבודה הייתה קשה מדי", "לא היה לה מחשב"], "כתוב 'no clear end to the day'."], ["What did she buy?", "מה היא קנתה?", ["A small desk", "A new refrigerator", "A television", "A bed"], ["שולחן כתיבה קטן", "מקרר חדש", "טלוויזיה", "מיטה"], "כתוב 'bought a small desk'."]],
    ),
    R(
      "The Cost of Free Apps (המחיר של אפליקציות חינמיות)",
      "Many apps are free, but they are not really free. In exchange for the service, companies collect information about what you read, buy and like. This information is then used to show you advertisements that fit your interests. Experts advise people to read the settings carefully and to turn off anything they do not need. It takes five minutes, and it protects your privacy.",
      "אפליקציות רבות חינמיות, אבל הן לא באמת חינמיות. בתמורה לשירות החברות אוספות מידע על מה שאתם קוראים, קונים ואוהבים. המידע משמש אחר כך כדי להראות לכם פרסומות שמתאימות לתחומי העניין שלכם. מומחים ממליצים לקרוא את ההגדרות בקפידה ולכבות כל מה שלא צריך. זה לוקח חמש דקות, וזה מגן על הפרטיות שלכם.",
      [["advertisement", "noun", "מודעה שמנסה למכור משהו", "I saw an advertisement for shoes.", "פרסומת"], ["privacy", "noun", "זכות לשמור דברים בסוד", "Everyone needs some privacy.", "פרטיות"]],
      [["What do companies collect?", "מה החברות אוספות?", ["Information about users", "Money", "Phones", "Games"], ["מידע על המשתמשים", "כסף", "טלפונים", "משחקים"], "כתוב 'collect information about what you read'."], ["What do experts advise?", "מה המומחים ממליצים?", ["Read the settings carefully", "Delete all apps", "Buy a new phone", "Stop reading"], ["לקרוא את ההגדרות בקפידה", "למחוק את כל האפליקציות", "לקנות טלפון חדש", "להפסיק לקרוא"], "כתוב 'read the settings carefully'."]],
    ),
    R(
      "My First Real Job (העבודה האמיתית הראשונה שלי)",
      "At sixteen, I got a job at a bakery. I woke up at four every morning, and my hands smelled of bread all day. At first, I dropped trays and made many mistakes, but the owner was patient. She told me that everyone is slow before they are fast. Years later, I still remember her words whenever I start something new.",
      "בגיל שש עשרה קיבלתי עבודה במאפייה. התעוררתי בארבע בכל בוקר, והידיים שלי הריחו מלחם כל היום. בהתחלה הפלתי מגשים ועשיתי טעויות רבות, אבל הבעלים הייתה סבלנית. היא אמרה לי שכולם איטיים לפני שהם מהירים. שנים אחר כך אני עדיין זוכר את דבריה בכל פעם שאני מתחיל משהו חדש.",
      [["patient", "adjective", "מי שיכול לחכות בלי לכעוס", "The teacher was patient with us.", "סבלני"], ["owner", "noun", "מי שהעסק שלו", "The owner of the shop is kind.", "בעלים"]],
      [["How old was the writer?", "בן כמה היה הכותב?", ["Sixteen", "Six", "Sixty", "Twenty-six"], ["שש עשרה", "שש", "שישים", "עשרים ושש"], "כתוב 'At sixteen'."], ["What did the owner say?", "מה הבעלים אמרה?", ["Everyone is slow before they are fast", "Work faster", "Go home", "Bread is hard"], ["כולם איטיים לפני שהם מהירים", "עבוד מהר יותר", "לך הביתה", "לחם זה קשה"], "כתוב 'everyone is slow before they are fast'."]],
    ),
    R(
      "Saving for Something Big (חוסכים למשהו גדול)",
      "Noam wanted to buy a bicycle that cost more than he earned in two months. Instead of borrowing money, he decided to save a little each week. He stopped buying snacks and sold some old toys. It took him almost a year, but when he finally rode away on the new bicycle, he felt proud. Waiting had made it more valuable to him.",
      "נעם רצה לקנות אופניים שעלו יותר ממה שהרוויח בחודשיים. במקום ללוות כסף הוא החליט לחסוך קצת בכל שבוע. הוא הפסיק לקנות חטיפים ומכר כמה צעצועים ישנים. זה לקח לו כמעט שנה, אבל כשסוף סוף רכב על האופניים החדשים, הוא הרגיש גאה. ההמתנה הפכה אותם לבעלי ערך רב יותר בעיניו.",
      [["borrow", "verb", "לקחת כסף שצריך להחזיר", "He borrowed money from the bank.", "ללוות"], ["valuable", "adjective", "שווה הרבה", "This ring is very valuable.", "בעל ערך"]],
      [["How did Noam get the money?", "איך נעם השיג את הכסף?", ["He saved a little each week", "He borrowed it", "He found it", "He won it"], ["הוא חסך קצת בכל שבוע", "הוא לווה אותו", "הוא מצא אותו", "הוא זכה בו"], "כתוב 'save a little each week'."], ["How long did it take?", "כמה זמן זה לקח?", ["Almost a year", "A day", "Two weeks", "Ten years"], ["כמעט שנה", "יום", "שבועיים", "עשר שנים"], "כתוב 'almost a year'."]],
    ),
    R(
      "The Interview (ראיון העבודה)",
      "I arrived at the interview ten minutes early, but my hands were shaking. The manager asked me why I wanted the job, and for a moment my mind went blank. Then I remembered to breathe and told the truth: I liked the company and wanted to learn. She smiled, and the rest of the meeting felt like an ordinary conversation. Two days later, they called to offer me the job.",
      "הגעתי לראיון עשר דקות מוקדם, אבל הידיים שלי רעדו. המנהלת שאלה למה אני רוצה את העבודה, ולרגע הראש שלי היה ריק. אז נזכרתי לנשום ואמרתי את האמת: אהבתי את החברה ורציתי ללמוד. היא חייכה, ושאר הפגישה הרגישה כמו שיחה רגילה. יומיים אחר כך התקשרו להציע לי את העבודה.",
      [["shake", "verb", "לזוז מהר בגלל פחד או קור", "His hands shook with cold.", "לרעוד"], ["offer", "verb", "להציע משהו", "They offered me a job.", "להציע"]],
      [["How did the writer feel at first?", "איך הכותב הרגיש בהתחלה?", ["Nervous", "Bored", "Angry", "Sleepy"], ["לחוץ", "משועמם", "כועס", "ישנוני"], "כתוב 'my hands were shaking'."], ["What happened two days later?", "מה קרה יומיים אחר כך?", ["They offered the job", "They said no", "He quit", "He moved"], ["הציעו לו את העבודה", "הם אמרו לא", "הוא התפטר", "הוא עבר דירה"], "כתוב 'called to offer me the job'."]],
    ),
    R(
      "A Smarter Way to Shop (דרך חכמה יותר לקנות)",
      "Before buying anything expensive, Lea waits for a week. If she still wants it after seven days, she compares prices in at least three shops. This habit has saved her a lot of money, because many things she wanted on Monday did not matter by Sunday. She says the secret is simple: do not let excitement make the decision for you.",
      "לפני שהיא קונה משהו יקר, לאה מחכה שבוע. אם היא עדיין רוצה אותו אחרי שבעה ימים, היא משווה מחירים בלפחות שלוש חנויות. ההרגל הזה חסך לה הרבה כסף, כי דברים רבים שרצתה ביום שני כבר לא היו חשובים עד יום ראשון. היא אומרת שהסוד פשוט: אל תתנו להתרגשות לקבל את ההחלטה בשבילכם.",
      [["compare", "verb", "לבדוק במה דברים שונים", "Compare the two prices.", "להשוות"], ["excitement", "noun", "הרגשה חזקה של שמחה", "The children jumped with excitement.", "התרגשות"]],
      [["How long does Lea wait?", "כמה זמן לאה מחכה?", ["A week", "A day", "A year", "An hour"], ["שבוע", "יום", "שנה", "שעה"], "כתוב 'waits for a week'."], ["What is her secret?", "מהו הסוד שלה?", ["Do not let excitement decide", "Buy it quickly", "Never shop", "Always borrow"], ["לא לתת להתרגשות להחליט", "לקנות מהר", "לעולם לא לקנות", "תמיד ללוות"], "כתוב 'do not let excitement make the decision'."]],
    ),
    R(
      "Learning to Code at Fifty (לומדים לתכנת בגיל חמישים)",
      "When Ron turned fifty, he decided to learn to write computer programs. His children laughed at first, but he practiced every evening for an hour. It was frustrating at the beginning, because the computer did exactly what he said, not what he meant. After six months, he built a small program that helps his neighbors share tools. He says it is never too late to be a beginner.",
      "כשמלאו לרון חמישים, הוא החליט ללמוד לכתוב תוכנות מחשב. ילדיו צחקו בהתחלה, אבל הוא התאמן כל ערב שעה. זה היה מתסכל בהתחלה, כי המחשב עשה בדיוק מה שאמר ולא מה שהתכוון. אחרי חצי שנה הוא בנה תוכנה קטנה שעוזרת לשכנים שלו לחלוק כלים. הוא אומר שלעולם לא מאוחר להיות מתחיל.",
      [["frustrating", "adjective", "גורם לכעס כי לא מצליחים", "The game was frustrating.", "מתסכל"], ["beginner", "noun", "מי שרק התחיל ללמוד", "I am a beginner at chess.", "מתחיל"]],
      [["How often did Ron practice?", "באיזו תדירות רון התאמן?", ["Every evening", "Once a year", "Only on Sunday", "Never"], ["כל ערב", "פעם בשנה", "רק ביום ראשון", "אף פעם"], "כתוב 'every evening for an hour'."], ["What did his program do?", "מה התוכנה שלו עושה?", ["Helps neighbors share tools", "Plays music", "Sells food", "Draws pictures"], ["עוזרת לשכנים לחלוק כלים", "מנגנת מוזיקה", "מוכרת אוכל", "מציירת תמונות"], "כתוב 'helps his neighbors share tools'."]],
    ),
    R(
      "The Broken Printer (המדפסת השבורה)",
      "The office printer stopped working on the busiest day of the month. Everyone tried to fix it, and nobody succeeded. Finally, the youngest employee read the instructions, which nobody had done before, and found a small piece of paper stuck inside. The problem took ninety seconds to solve. Since then, the manager has put the instructions on the wall, just in case.",
      "המדפסת במשרד הפסיקה לעבוד ביום העמוס ביותר בחודש. כולם ניסו לתקן אותה, ואף אחד לא הצליח. לבסוף העובד הצעיר ביותר קרא את ההוראות, מה שאף אחד לא עשה קודם, ומצא נייר קטן תקוע בפנים. הבעיה נפתרה בתשעים שניות. מאז המנהל תלה את ההוראות על הקיר, ליתר ביטחון.",
      [["succeed", "verb", "לעשות מה שרצינו", "She worked hard and succeeded.", "להצליח"], ["stuck", "adjective", "לא יכול לזוז", "The door is stuck.", "תקוע"]],
      [["Who fixed the printer?", "מי תיקן את המדפסת?", ["The youngest employee", "The manager", "A visitor", "A robot"], ["העובד הצעיר ביותר", "המנהל", "אורח", "רובוט"], "כתוב 'the youngest employee read the instructions'."], ["What was inside the printer?", "מה היה בתוך המדפסת?", ["A small piece of paper", "A key", "A coin", "A cat"], ["נייר קטן", "מפתח", "מטבע", "חתול"], "כתוב 'a small piece of paper stuck inside'."]],
    ),
    R(
      "A New Kind of Library (סוג חדש של ספרייה)",
      "In our town, the library now lends more than books. You can borrow a ladder, a sewing machine or even a telescope. The idea is that most people use these things only a few times a year, so it makes no sense for everyone to buy their own. The service is popular, and the librarian says it has brought many new faces through the door.",
      "בעיר שלנו הספרייה משאילה היום יותר מספרים. אפשר לשאול סולם, מכונת תפירה ואפילו טלסקופ. הרעיון הוא שרוב האנשים משתמשים בדברים האלה רק כמה פעמים בשנה, ולכן אין היגיון שכל אחד יקנה אחד משלו. השירות פופולרי, והספרנית אומרת שהוא הביא לספרייה הרבה פנים חדשות.",
      [["lend", "verb", "לתת למישהו להשתמש לזמן קצר", "I can lend you my bike.", "להשאיל"], ["ladder", "noun", "כלי לטיפוס אל מקום גבוה", "He climbed the ladder.", "סולם"]],
      [["What can people borrow?", "מה אפשר לשאול מהספרייה?", ["Tools and a telescope", "Only books", "Cars", "Houses"], ["כלים וטלסקופ", "רק ספרים", "מכוניות", "בתים"], "כתוב 'a ladder, a sewing machine or even a telescope'."], ["Why is the idea good?", "למה הרעיון טוב?", ["People use these things rarely", "They are free to buy", "They are old", "They are small"], ["אנשים משתמשים בהם לעיתים רחוקות", "הם חינם לקנייה", "הם ישנים", "הם קטנים"], "כתוב 'only a few times a year'."]],
    ),
    R(
      "Why We Need Breaks (למה צריך הפסקות)",
      "Researchers studied a group of office workers for a year. Those who took a short walk every two hours made fewer mistakes and felt less tired in the evening. The scientists suggest that the brain cannot focus for a long time without rest. Even a five-minute break can help, as long as you stand up and move away from the screen.",
      "חוקרים עקבו אחרי קבוצת עובדי משרד במשך שנה. מי שיצא להליכה קצרה כל שעתיים עשה פחות טעויות והרגיש פחות עייף בערב. המדענים סבורים שהמוח לא יכול להתרכז זמן רב בלי מנוחה. אפילו הפסקה של חמש דקות יכולה לעזור, כל עוד קמים ומתרחקים מהמסך.",
      [["researcher", "noun", "מי שחוקר נושא", "The researcher studied birds.", "חוקר"], ["focus", "verb", "לחשוב רק על דבר אחד", "I cannot focus when it is noisy.", "להתרכז"]],
      [["What did the walkers do better?", "במה ההולכים הצליחו יותר?", ["They made fewer mistakes", "They worked longer", "They slept less", "They talked more"], ["הם עשו פחות טעויות", "הם עבדו יותר", "הם ישנו פחות", "הם דיברו יותר"], "כתוב 'made fewer mistakes'."], ["What should you do in a break?", "מה כדאי לעשות בהפסקה?", ["Stand up and move away from the screen", "Watch a movie", "Eat a lot", "Sleep"], ["לקום ולהתרחק מהמסך", "לראות סרט", "לאכול הרבה", "לישון"], "כתוב 'stand up and move away from the screen'."]],
    ),
    R(
      "The Night Shift (משמרת הלילה)",
      "Tom works at a bakery while the rest of the city sleeps. He likes the quiet and the smell of fresh bread, but he misses the sun. His friends are busy during the day, so he sees them only on weekends. Still, he says the job gave him something rare: the chance to watch the city wake up every morning.",
      "תום עובד במאפייה בזמן שכל שאר העיר ישנה. הוא אוהב את השקט ואת הריח של לחם טרי, אבל הוא מתגעגע לשמש. החברים שלו עסוקים במהלך היום, ולכן הוא פוגש אותם רק בסופי שבוע. ובכל זאת, הוא אומר שהעבודה נתנה לו משהו נדיר: ההזדמנות לראות את העיר מתעוררת בכל בוקר.",
      [["rare", "adjective", "לא קורה הרבה", "Rain in summer is rare.", "נדיר"], ["miss", "verb", "להרגיש שמישהו או משהו חסר", "I miss my old school.", "להתגעגע"]],
      [["What does Tom like about his job?", "מה תום אוהב בעבודה?", ["The quiet", "The money", "The boss", "The long hours"], ["השקט", "הכסף", "הבוס", "השעות הארוכות"], "כתוב 'He likes the quiet'."], ["When does Tom see his friends?", "מתי תום פוגש את החברים?", ["On weekends", "Every night", "Never", "At work"], ["בסופי שבוע", "כל לילה", "אף פעם", "בעבודה"], "כתוב 'only on weekends'."]],
    ),
    R(
      "Electric Cars on the Road (מכוניות חשמליות בכביש)",
      "More people are buying electric cars each year. They are quiet, cheap to run and better for the air in cities. But there are also problems. The batteries are expensive, and in some areas there are not enough places to charge them. Experts believe that these problems will soon disappear, as the technology improves and more charging stations are built.",
      "יותר ויותר אנשים קונים מכוניות חשמליות בכל שנה. הן שקטות, זולות בתפעול וטובות יותר לאוויר בערים. אבל יש גם בעיות. הסוללות יקרות, ובאזורים מסוימים אין מספיק מקומות לטעון אותן. מומחים מאמינים שהבעיות האלה ייעלמו בקרוב, ככל שהטכנולוגיה תשתפר ויוקמו עוד תחנות טעינה.",
      [["battery", "noun", "מה שנותן חשמל לדברים ניידים", "The phone needs a new battery.", "סוללה"], ["improve", "verb", "להיות טוב יותר", "Her English is improving.", "להשתפר"]],
      [["What is good about electric cars?", "מה טוב במכוניות חשמליות?", ["They are quiet and cheap to run", "They are fast", "They are cheap to buy", "They are big"], ["הן שקטות וזולות בתפעול", "הן מהירות", "הן זולות לקנייה", "הן גדולות"], "כתוב 'quiet, cheap to run'."], ["What is one problem?", "מהי בעיה אחת?", ["Not enough places to charge", "They are too loud", "They have no wheels", "They are too old"], ["אין מספיק מקומות לטעינה", "הן רועשות מדי", "אין להן גלגלים", "הן ישנות מדי"], "כתוב 'not enough places to charge them'."]],
    ),
    R(
      "A Message Without a Reply (הודעה בלי תשובה)",
      "Hila sent a long message to her friend and waited. An hour passed, then a day. She began to imagine that her friend was angry. By the third day, she was so worried that she called. The friend answered happily; her phone had broken and she had not seen the message at all. They laughed, and Hila promised herself to ask before she worried.",
      "הילה שלחה הודעה ארוכה לחברה שלה וחיכתה. עברה שעה, ואחר כך יום. היא התחילה לדמיין שהחברה כועסת. ביום השלישי היא הייתה כל כך מודאגת שהתקשרה. החברה ענתה בשמחה; הטלפון שלה התקלקל והיא בכלל לא ראתה את ההודעה. הן צחקו, והילה הבטיחה לעצמה לשאול לפני שהיא דואגת.",
      [["imagine", "verb", "לראות משהו בראש", "Imagine a big red balloon.", "לדמיין"], ["worried", "adjective", "מרגיש שמשהו רע יקרה", "I am worried about the test.", "מודאג"]],
      [["Why did the friend not answer?", "למה החברה לא ענתה?", ["Her phone had broken", "She was angry", "She was away", "She forgot"], ["הטלפון שלה התקלקל", "היא כעסה", "היא הייתה רחוקה", "היא שכחה"], "כתוב 'her phone had broken'."], ["What did Hila promise herself?", "מה הילה הבטיחה לעצמה?", ["To ask before she worried", "To never write", "To buy a phone", "To call every day"], ["לשאול לפני שהיא דואגת", "לעולם לא לכתוב", "לקנות טלפון", "להתקשר כל יום"], "כתוב 'ask before she worried'."]],
    ),
    R(
      "The Value of a Good Boss (הערך של מנהל טוב)",
      "A recent survey asked thousands of workers why they leave their jobs. The most common answer was not low pay but a bad relationship with the boss. People want to feel that their work is noticed and that someone listens to their ideas. Companies that understand this often keep their workers for many years, while others lose them every season.",
      "סקר שנערך לאחרונה שאל אלפי עובדים למה הם עוזבים את העבודה. התשובה הנפוצה ביותר לא הייתה שכר נמוך אלא יחסים גרועים עם המנהל. אנשים רוצים להרגיש ששמים לב לעבודה שלהם ושמישהו מקשיב לרעיונות שלהם. חברות שמבינות זאת שומרות לעיתים קרובות על העובדים שנים רבות, ואילו אחרות מאבדות אותם בכל עונה.",
      [["survey", "noun", "שאלות לאנשים רבים", "The survey asked about food.", "סקר"], ["relationship", "noun", "הקשר בין אנשים", "They have a good relationship.", "יחסים"]],
      [["Why do workers leave most often?", "למה עובדים עוזבים לרוב?", ["A bad relationship with the boss", "Low pay", "Long vacations", "Hard work"], ["יחסים גרועים עם המנהל", "שכר נמוך", "חופשות ארוכות", "עבודה קשה"], "כתוב 'a bad relationship with the boss'."], ["What do people want?", "מה אנשים רוצים?", ["To feel their work is noticed", "To work less", "To be alone", "To change jobs"], ["להרגיש ששמים לב לעבודה שלהם", "לעבוד פחות", "להיות לבד", "להחליף עבודה"], "כתוב 'their work is noticed'."]],
    ),
    R(
      "Learning from Failure (לומדים מכישלון)",
      "Her first shop closed after only eight months. She was sad and embarrassed, but she did not give up. She wrote down everything that had gone wrong: the wrong location, too many products and not enough customers. A year later, she opened a smaller shop in a better place, and this time it succeeded. She says the failure was the most useful lesson of her life.",
      "החנות הראשונה שלה נסגרה אחרי שמונה חודשים בלבד. היא הייתה עצובה ונבוכה, אבל לא ויתרה. היא רשמה כל מה שהשתבש: המיקום הלא נכון, יותר מדי מוצרים ולא מספיק לקוחות. שנה אחר כך פתחה חנות קטנה יותר במקום טוב יותר, והפעם היא הצליחה. היא אומרת שהכישלון היה השיעור המועיל ביותר בחייה.",
      [["embarrassed", "adjective", "מרגיש לא בנוח מול אחרים", "He was embarrassed by his mistake.", "נבוך"], ["customer", "noun", "מי שקונה בחנות", "The customer paid for the milk.", "לקוח"]],
      [["How long did the first shop last?", "כמה זמן החנות הראשונה החזיקה מעמד?", ["Eight months", "Eight years", "A week", "Two days"], ["שמונה חודשים", "שמונה שנים", "שבוע", "יומיים"], "כתוב 'only eight months'."], ["What did she do after the failure?", "מה היא עשתה אחרי הכישלון?", ["Wrote down what went wrong", "Moved abroad", "Stopped working", "Sold everything"], ["רשמה מה השתבש", "עברה לחו״ל", "הפסיקה לעבוד", "מכרה הכול"], "כתוב 'wrote down everything that had gone wrong'."]],
    ),
    R(
      "Smart Homes (בתים חכמים)",
      "In a smart home, the lights turn on when you enter, and the heating adjusts to the weather. You can even ask the refrigerator what is missing. Many people enjoy the comfort, but some worry about the amount of information these devices collect. Before buying, it is wise to ask who can see this information and how it is protected.",
      "בבית חכם האורות נדלקים כשנכנסים, והחימום מתאים את עצמו למזג האוויר. אפשר אפילו לשאול את המקרר מה חסר. אנשים רבים נהנים מהנוחות, אבל חלקם מודאגים מכמות המידע שהמכשירים האלה אוספים. לפני הקנייה כדאי לשאול מי יכול לראות את המידע הזה וכיצד הוא מוגן.",
      [["adjust", "verb", "לשנות מעט כדי שיתאים", "Adjust the chair to your size.", "להתאים"], ["device", "noun", "מכשיר קטן", "The phone is a useful device.", "מכשיר"]],
      [["What do the lights do?", "מה האורות עושים?", ["Turn on when you enter", "Never turn on", "Change color", "Play music"], ["נדלקים כשנכנסים", "אף פעם לא נדלקים", "משנים צבע", "מנגנים מוזיקה"], "כתוב 'lights turn on when you enter'."], ["What worries some people?", "מה מדאיג חלק מהאנשים?", ["The amount of information collected", "The price of lights", "The size of the house", "The color of devices"], ["כמות המידע שנאסף", "מחיר האורות", "גודל הבית", "צבע המכשירים"], "כתוב 'the amount of information'."]],
    ),
    R(
      "Two Jobs, One Dream (שתי עבודות, חלום אחד)",
      "Maya works as a waitress in the morning and as a cleaner in the evening. She does not complain, because every coin goes into a special account. Her dream is to open a small bookstore. Her friends tell her to rest, but she says that tired legs are a small price to pay. In two more years, she hopes to sign the contract for her shop.",
      "מאיה עובדת כמלצרית בבוקר וכמנקה בערב. היא לא מתלוננת, כי כל מטבע נכנס לחשבון מיוחד. החלום שלה הוא לפתוח חנות ספרים קטנה. החברים שלה אומרים לה לנוח, אבל היא אומרת שרגליים עייפות הן מחיר קטן לשלם. בעוד שנתיים היא מקווה לחתום על החוזה של החנות שלה.",
      [["complain", "verb", "להגיד שמשהו לא טוב", "He complained about the noise.", "להתלונן"], ["contract", "noun", "הסכם כתוב", "They signed a contract.", "חוזה"]],
      [["What is Maya's dream?", "מהו החלום של מאיה?", ["To open a bookstore", "To travel", "To be a doctor", "To buy a car"], ["לפתוח חנות ספרים", "לטייל", "להיות רופאה", "לקנות מכונית"], "כתוב 'open a small bookstore'."], ["Where does her money go?", "לאן הכסף שלה הולך?", ["Into a special account", "To her friends", "To a shop", "To her house"], ["לחשבון מיוחד", "לחברים שלה", "לחנות", "לבית שלה"], "כתוב 'a special account'."]],
    ),
    R(
      "The Open Office (המשרד הפתוח)",
      "When the company removed the walls between desks, the managers expected more teamwork. Instead, the workers wore headphones and spoke less. The noise made it hard to concentrate, and many people felt watched all day. After a year, the company built a few quiet rooms, and the mood improved. The lesson was clear: people need both company and silence.",
      "כשהחברה הסירה את הקירות בין השולחנות, המנהלים ציפו ליותר עבודת צוות. במקום זה העובדים חבשו אוזניות ודיברו פחות. הרעש הקשה על ריכוז, ורבים הרגישו שמסתכלים עליהם כל היום. אחרי שנה החברה בנתה כמה חדרים שקטים, ומצב הרוח השתפר. הלקח היה ברור: אנשים צריכים גם חברה וגם שקט.",
      [["concentrate", "verb", "להתמקד במשהו אחד", "I cannot concentrate in the noise.", "להתרכז"], ["silence", "noun", "מצב שבו אין קול", "There was silence in the room.", "שקט"]],
      [["What did the workers do after the walls came down?", "מה העובדים עשו אחרי שהקירות הוסרו?", ["Wore headphones", "Worked together more", "Left the company", "Danced"], ["חבשו אוזניות", "עבדו יותר יחד", "עזבו את החברה", "רקדו"], "כתוב 'wore headphones and spoke less'."], ["What did the company build?", "מה החברה בנתה?", ["Quiet rooms", "A kitchen", "A garden", "A new office"], ["חדרים שקטים", "מטבח", "גינה", "משרד חדש"], "כתוב 'a few quiet rooms'."]],
    ),
    R(
      "A Tip for Tomorrow (עצה למחר)",
      "Every evening, Yoav writes the three most important tasks for the next day. In the morning, he does the hardest one first, before the messages and phone calls start to arrive. He says this simple habit changed his life. He no longer ends the day feeling that he was busy but achieved nothing. Now he knows exactly what he has done.",
      "כל ערב יואב רושם את שלוש המשימות החשובות ביותר למחר. בבוקר הוא עושה קודם את הקשה ביותר, לפני שההודעות והשיחות מתחילות להגיע. הוא אומר שההרגל הפשוט הזה שינה את חייו. הוא כבר לא מסיים את היום בתחושה שהיה עסוק אבל לא השיג דבר. עכשיו הוא יודע בדיוק מה עשה.",
      [["achieve", "verb", "להשיג מטרה", "She achieved her goal.", "להשיג"], ["task", "noun", "עבודה שצריך לעשות", "My task is to clean the room.", "משימה"]],
      [["How many tasks does Yoav write?", "כמה משימות יואב רושם?", ["Three", "One", "Ten", "Twenty"], ["שלוש", "אחת", "עשר", "עשרים"], "כתוב 'three most important tasks'."], ["What does he do first?", "מה הוא עושה קודם?", ["The hardest task", "The easiest task", "His messages", "Nothing"], ["את המשימה הקשה ביותר", "את הקלה ביותר", "את ההודעות שלו", "כלום"], "כתוב 'the hardest one first'."]],
    ),
    R(
      "Fake News Online (חדשות כוזבות ברשת)",
      "A false story can travel around the world in hours, while the correction often reaches only a few people. This is why experts ask us to be careful before we share anything. Check who wrote the article, look for the same news on other sites and notice whether the headline tries to make you angry. A minute of doubt can stop a lie from spreading.",
      "סיפור כוזב יכול לעבור את העולם בתוך שעות, ואילו התיקון מגיע לעיתים קרובות רק לכמה אנשים. לכן מומחים מבקשים מאיתנו להיזהר לפני ששולחים משהו הלאה. בדקו מי כתב את הכתבה, חפשו את אותה ידיעה באתרים אחרים ושימו לב אם הכותרת מנסה להכעיס אתכם. דקה אחת של ספק יכולה למנוע משקר להתפשט.",
      [["correction", "noun", "תיקון של טעות", "The newspaper printed a correction.", "תיקון"], ["spread", "verb", "להגיע ליותר ויותר מקומות", "The fire spread quickly.", "להתפשט"]],
      [["How fast can a false story travel?", "באיזו מהירות סיפור כוזב יכול להתפשט?", ["Around the world in hours", "Only in town", "In a year", "Never"], ["בכל העולם בתוך שעות", "רק בעיר", "בשנה", "אף פעם"], "כתוב 'around the world in hours'."], ["What should we check?", "מה כדאי לבדוק?", ["Who wrote the article", "The color of the page", "The day of the week", "The price"], ["מי כתב את הכתבה", "צבע הדף", "היום בשבוע", "המחיר"], "כתוב 'who wrote the article'."]],
    ),
    R(
      "Selling Old Things Online (מוכרים דברים ישנים ברשת)",
      "Ella cleaned her closet and found clothes she had not worn in years. Instead of throwing them away, she photographed each item and put it on a website. Within two weeks, she had sold almost everything and earned enough money to buy a new coat. She also felt good knowing that someone else would enjoy what she no longer needed.",
      "אלה ניקתה את הארון ומצאה בגדים שלא לבשה שנים. במקום לזרוק אותם היא צילמה כל פריט והעלתה אותו לאתר. תוך שבועיים היא מכרה כמעט הכול והרוויחה מספיק כסף לקנות מעיל חדש. היא גם הרגישה טוב כשידעה שמישהו אחר ייהנה ממה שהיא כבר לא צריכה.",
      [["photograph", "verb", "לצלם תמונה", "He photographed the mountain.", "לצלם"], ["earn", "verb", "לקבל כסף על עבודה", "She earns a good salary.", "להרוויח"]],
      [["What did Ella do with the old clothes?", "מה אלה עשתה עם הבגדים הישנים?", ["Sold them online", "Threw them away", "Gave them to a friend", "Kept them"], ["מכרה אותם ברשת", "זרקה אותם", "נתנה אותם לחברה", "שמרה אותם"], "כתוב 'put it on a website'."], ["What did she buy?", "מה היא קנתה?", ["A new coat", "A phone", "A bicycle", "A bag"], ["מעיל חדש", "טלפון", "אופניים", "תיק"], "כתוב 'buy a new coat'."]],
    ),
    R(
      "The Last Day at Work (היום האחרון בעבודה)",
      "After thirty years in the same company, Mr. Levi cleaned out his desk for the last time. His colleagues had prepared a small party with cake and speeches. He tried to make a joke but could not finish it, because his voice shook. On his way out, he turned to look at the office once more. He had come as a young man and was leaving as a grandfather.",
      "אחרי שלושים שנה באותה חברה, מר לוי פינה את שולחנו בפעם האחרונה. עמיתיו הכינו מסיבה קטנה עם עוגה ונאומים. הוא ניסה לספר בדיחה אבל לא הצליח לסיים אותה כי קולו רעד. בדרך החוצה הוא הסתובב להסתכל על המשרד עוד פעם. הוא הגיע כצעיר ועזב כסבא.",
      [["colleague", "noun", "מי שעובד איתך", "My colleague helped me.", "עמית"], ["speech", "noun", "דברים שאומרים לקהל", "He gave a short speech.", "נאום"]],
      [["How long did he work there?", "כמה זמן הוא עבד שם?", ["Thirty years", "Three years", "Thirteen years", "Three months"], ["שלושים שנה", "שלוש שנים", "שלוש עשרה שנים", "שלושה חודשים"], "כתוב 'thirty years'."], ["Why did he not finish his joke?", "למה הוא לא סיים את הבדיחה?", ["His voice shook", "He forgot it", "Nobody listened", "He was late"], ["הקול שלו רעד", "הוא שכח אותה", "אף אחד לא הקשיב", "הוא איחר"], "כתוב 'his voice shook'."]],
    ),
    R(
      "Why I Stopped Checking the News (למה הפסקתי לבדוק חדשות)",
      "I used to read the news every hour, and it made me anxious. Then I decided to check it only once in the evening. At first, I was afraid that I would miss something important. Instead, I discovered that almost nothing changed in a few hours, and I slept better. Important news always finds a way to reach you.",
      "פעם קראתי חדשות כל שעה, וזה גרם לי לחרדה. אז החלטתי לבדוק אותן רק פעם אחת בערב. בהתחלה פחדתי שאפספס משהו חשוב. במקום זה גיליתי שכמעט שום דבר לא משתנה בכמה שעות, וישנתי טוב יותר. חדשות חשובות תמיד מוצאות דרך להגיע אליכם.",
      [["anxious", "adjective", "דואג מאוד", "She felt anxious before the exam.", "חרד"], ["discover", "verb", "למצוא משהו חדש", "He discovered a new road.", "לגלות"]],
      [["How often does the writer check the news now?", "באיזו תדירות הכותב בודק חדשות עכשיו?", ["Once in the evening", "Every hour", "Never", "Every minute"], ["פעם אחת בערב", "כל שעה", "אף פעם", "כל דקה"], "כתוב 'only once in the evening'."], ["What improved?", "מה השתפר?", ["His sleep", "His job", "His phone", "His house"], ["השינה שלו", "העבודה שלו", "הטלפון שלו", "הבית שלו"], "כתוב 'I slept better'."]],
    ),
    R(
      "A Fair Price (מחיר הוגן)",
      "A farmer in our village decided to sell his vegetables directly to the customers instead of through a big company. Prices at his stall are lower than in the supermarket, and he earns more than before. Buyers also enjoy talking to the person who grew their food. He says that the old system had too many people in the middle.",
      "חקלאי בכפר שלנו החליט למכור את הירקות שלו ישירות ללקוחות במקום דרך חברה גדולה. המחירים בדוכן שלו נמוכים יותר מאלה שבסופרמרקט, והוא מרוויח יותר מבעבר. הקונים גם נהנים לדבר עם מי שגידל את האוכל שלהם. הוא אומר שבשיטה הישנה היו יותר מדי אנשים באמצע.",
      [["directly", "adverb", "בלי מישהו באמצע", "He called me directly.", "ישירות"], ["stall", "noun", "דוכן קטן בשוק", "She sells fruit at a stall.", "דוכן"]],
      [["How does the farmer sell?", "איך החקלאי מוכר?", ["Directly to customers", "Through a company", "Only online", "Only abroad"], ["ישירות ללקוחות", "דרך חברה", "רק ברשת", "רק לחו״ל"], "כתוב 'directly to the customers'."], ["What is true about prices?", "מה נכון לגבי המחירים?", ["They are lower than in the supermarket", "They are higher", "They are the same", "They change daily"], ["הם נמוכים יותר מבסופרמרקט", "הם גבוהים יותר", "הם זהים", "הם משתנים כל יום"], "כתוב 'lower than in the supermarket'."]],
    ),
  ],
};

export const MORE_LISTENINGS23 = {
  B2: [
    L(
      "Good morning, everyone. Before we begin, I would like to remind you that the quarterly report is due on Friday. If anyone needs more time, please speak to me today, not on Thursday night. Also, the new coffee machine has arrived, so there will be no more complaints about the old one.",
      "בוקר טוב לכולם. לפני שנתחיל, אני רוצה להזכיר לכם שהדוח הרבעוני אמור להיות מוכן ביום שישי. מי שצריך עוד זמן, בבקשה שידבר איתי היום ולא בליל חמישי. כמו כן, מכונת הקפה החדשה הגיעה, כך שלא יהיו יותר תלונות על הישנה.",
      [["When is the report due?", "מתי הדוח אמור להיות מוכן?", ["On Friday", "On Monday", "On Thursday night", "Next month"], ["ביום שישי", "ביום שני", "בליל חמישי", "בחודש הבא"], "נאמר 'due on Friday'."], ["What has arrived?", "מה הגיע?", ["A new coffee machine", "A new manager", "A new desk", "A new printer"], ["מכונת קפה חדשה", "מנהל חדש", "שולחן חדש", "מדפסת חדשה"], "נאמר 'new coffee machine has arrived'."]],
    ),
    L(
      "Thank you for calling the customer service line. Your call is important to us. If you are calling about a delivery, please press one. If you wish to return an item, press two. For all other questions, please stay on the line, and the next available agent will speak to you in about four minutes.",
      "תודה שהתקשרתם לשירות הלקוחות. השיחה שלכם חשובה לנו. אם אתם מתקשרים בנוגע למשלוח, לחצו אחת. אם ברצונכם להחזיר מוצר, לחצו שתיים. לכל שאלה אחרת, אנא הישארו על הקו, והנציג הפנוי הבא ידבר איתכם בעוד כארבע דקות.",
      [["What should you press to return an item?", "מה צריך ללחוץ כדי להחזיר מוצר?", ["Two", "One", "Three", "Zero"], ["שתיים", "אחת", "שלוש", "אפס"], "נאמר 'return an item, press two'."], ["How long is the wait?", "כמה זמן ההמתנה?", ["About four minutes", "One hour", "Ten seconds", "A day"], ["כארבע דקות", "שעה", "עשר שניות", "יום"], "נאמר 'about four minutes'."]],
    ),
    L(
      "I have been running my own small business for five years now, and I can tell you that nobody warns you about the paperwork. The idea is the easy part. The difficult part is remembering taxes, bills and insurance. My advice to anyone starting out: find a good accountant before you find a good office.",
      "אני מנהל עסק קטן משלי כבר חמש שנים, ואני יכול להגיד לכם שאף אחד לא מזהיר אתכם מהניירת. הרעיון הוא החלק הקל. החלק הקשה הוא לזכור מסים, חשבונות וביטוח. העצה שלי לכל מי שמתחיל: מצאו רואה חשבון טוב לפני שאתם מוצאים משרד טוב.",
      [["How long has he had his business?", "כמה זמן יש לו עסק?", ["Five years", "Five months", "Fifteen years", "One year"], ["חמש שנים", "חמישה חודשים", "חמש עשרה שנה", "שנה"], "נאמר 'five years now'."], ["What is his advice?", "מהי העצה שלו?", ["Find a good accountant first", "Rent a big office", "Avoid taxes", "Work alone"], ["למצוא קודם רואה חשבון טוב", "לשכור משרד גדול", "להימנע ממסים", "לעבוד לבד"], "נאמר 'find a good accountant before'."]],
    ),
    L(
      "Attention, passengers. The train to the city center has been delayed by twenty minutes because of a signal problem. We apologize for the inconvenience. Passengers who need to change trains at the next station should check the screens for new times. Thank you for your patience.",
      "נוסעים יקרים, שימו לב. הרכבת למרכז העיר מתעכבת בעשרים דקות בגלל תקלה באיתות. אנו מתנצלים על אי הנוחות. נוסעים שצריכים להחליף רכבת בתחנה הבאה מתבקשים לבדוק במסכים את הזמנים החדשים. תודה על הסבלנות.",
      [["Why is the train late?", "למה הרכבת מאחרת?", ["A signal problem", "Bad weather", "A strike", "An accident"], ["תקלה באיתות", "מזג אוויר גרוע", "שביתה", "תאונה"], "נאמר 'because of a signal problem'."], ["How late is it?", "בכמה זמן היא מאחרת?", ["Twenty minutes", "Two hours", "Five minutes", "One day"], ["עשרים דקות", "שעתיים", "חמש דקות", "יום"], "נאמר 'delayed by twenty minutes'."]],
    ),
    L(
      "Welcome to our workshop on healthy habits at work. Today, we will talk about three things: how to sit correctly, how to drink enough water and why you should never skip lunch. At the end, there will be a short exercise that you can repeat at your desk every afternoon.",
      "ברוכים הבאים לסדנה שלנו על הרגלים בריאים בעבודה. היום נדבר על שלושה דברים: איך לשבת נכון, איך לשתות מספיק מים ולמה אסור לדלג על ארוחת צהריים. בסוף יהיה תרגיל קצר שאפשר לחזור עליו ליד השולחן בכל אחר צהריים.",
      [["How many topics will they discuss?", "כמה נושאים ידונו?", ["Three", "Two", "Five", "Ten"], ["שלושה", "שניים", "חמישה", "עשרה"], "נאמר 'three things'."], ["What will happen at the end?", "מה יקרה בסוף?", ["A short exercise", "A test", "A lunch", "A film"], ["תרגיל קצר", "מבחן", "ארוחת צהריים", "סרט"], "נאמר 'a short exercise'."]],
    ),
    L(
      "I almost did not take this job. The salary was lower than my old one, and the office was far from my home. But on my first day, my new manager asked what I wanted to learn, not just what I could do. Six months later, I have learned more than in the previous five years.",
      "כמעט לא לקחתי את העבודה הזאת. המשכורת הייתה נמוכה מזו הקודמת, והמשרד היה רחוק מהבית. אבל ביום הראשון המנהל החדש שלי שאל מה אני רוצה ללמוד, ולא רק מה אני יודע לעשות. שישה חודשים אחר כך למדתי יותר מאשר בחמש השנים הקודמות.",
      [["What was wrong with the job?", "מה היה לא טוב בעבודה?", ["Low salary and a far office", "Bad weather", "Too many people", "Long meetings"], ["משכורת נמוכה ומשרד רחוק", "מזג אוויר גרוע", "יותר מדי אנשים", "ישיבות ארוכות"], "נאמר 'salary was lower... far from my home'."], ["What did the manager ask?", "מה המנהל שאל?", ["What he wanted to learn", "Why he was late", "How much he wanted", "Where he lived"], ["מה הוא רוצה ללמוד", "למה הוא איחר", "כמה הוא רוצה", "איפה הוא גר"], "נאמר 'what I wanted to learn'."]],
    ),
    L(
      "This is a reminder from the bank. Your card will expire at the end of next month, and a new one is already on its way. Please do not throw away the old card until the new one works. If you have not received your new card by the first of next month, call us at the number on the back of your card.",
      "זו תזכורת מהבנק. הכרטיס שלכם יפוג בסוף החודש הבא, וכרטיס חדש כבר בדרך. בבקשה אל תזרקו את הכרטיס הישן עד שהחדש יעבוד. אם לא קיבלתם את הכרטיס החדש עד הראשון בחודש הבא, התקשרו אלינו למספר שעל גב הכרטיס.",
      [["When will the card expire?", "מתי הכרטיס יפוג?", ["At the end of next month", "Tomorrow", "Next year", "Today"], ["בסוף החודש הבא", "מחר", "בשנה הבאה", "היום"], "נאמר 'expire at the end of next month'."], ["What should you keep?", "מה כדאי לשמור?", ["The old card", "The envelope", "The phone", "The receipt"], ["את הכרטיס הישן", "את המעטפה", "את הטלפון", "את הקבלה"], "נאמר 'do not throw away the old card'."]],
    ),
    L(
      "People often ask me how I became a pilot. The truth is that I was afraid of flying as a child. I started with small trips in a tiny plane, just ten minutes at a time. Little by little, the fear became excitement. Today, I tell young people that courage is not the absence of fear; it is walking forward with it.",
      "אנשים שואלים אותי הרבה איך הפכתי לטייס. האמת היא שפחדתי מטיסה כילד. התחלתי בטיסות קצרות במטוס זעיר, רק עשר דקות בכל פעם. לאט לאט הפחד הפך להתרגשות. היום אני אומר לצעירים שאומץ הוא לא היעדר פחד; הוא ללכת קדימה יחד איתו.",
      [["How did he feel about flying as a child?", "איך הוא הרגיש לגבי טיסה כילד?", ["Afraid", "Excited", "Bored", "Proud"], ["מפוחד", "מתרגש", "משועמם", "גאה"], "נאמר 'I was afraid of flying'."], ["How long were the first trips?", "כמה זמן נמשכו הטיסות הראשונות?", ["Ten minutes", "Ten hours", "A day", "A week"], ["עשר דקות", "עשר שעות", "יום", "שבוע"], "נאמר 'just ten minutes at a time'."]],
    ),
    L(
      "Our supermarket is proud to announce a new service. From next week, you can order your groceries by phone and collect them at the entrance without leaving your car. The bags will be ready in thirty minutes, and the service costs nothing for orders over fifty dollars.",
      "הסופרמרקט שלנו גאה להודיע על שירות חדש. מהשבוע הבא אפשר להזמין מצרכים בטלפון ולאסוף אותם בכניסה בלי לצאת מהמכונית. השקיות יהיו מוכנות בתוך שלושים דקות, והשירות חינם להזמנות מעל חמישים דולר.",
      [["How can you collect your groceries?", "איך אפשר לאסוף את המצרכים?", ["Without leaving the car", "By delivery", "At home", "At the bank"], ["בלי לצאת מהמכונית", "במשלוח", "בבית", "בבנק"], "נאמר 'without leaving your car'."], ["When is the service free?", "מתי השירות חינם?", ["For orders over fifty dollars", "Always", "On Sundays", "For children"], ["להזמנות מעל חמישים דולר", "תמיד", "בימי ראשון", "לילדים"], "נאמר 'over fifty dollars'."]],
    ),
    L(
      "Researchers have found that people who write down their goals are much more likely to reach them. It does not matter whether you use a notebook or a phone. What matters is that the goal is specific. Instead of saying I want to be healthier, say I will walk for twenty minutes every day.",
      "חוקרים מצאו שאנשים שרושמים את המטרות שלהם בעלי סיכוי גבוה בהרבה להשיג אותן. לא משנה אם משתמשים במחברת או בטלפון. מה שחשוב הוא שהמטרה תהיה מדויקת. במקום לומר אני רוצה להיות בריא יותר, אמרו אני אלך עשרים דקות כל יום.",
      [["What helps people reach their goals?", "מה עוזר לאנשים להשיג מטרות?", ["Writing them down", "Telling friends", "Waiting", "Buying a phone"], ["לרשום אותן", "לספר לחברים", "לחכות", "לקנות טלפון"], "נאמר 'write down their goals'."], ["What should a goal be?", "איזו צריכה להיות מטרה?", ["Specific", "Big", "Secret", "Easy"], ["מדויקת", "גדולה", "סודית", "קלה"], "נאמר 'the goal is specific'."]],
    ),
    L(
      "My grandfather repaired watches for fifty years. He used to say that every watch has a personality; some are shy, and some are loud. When he retired, he gave me his tools. I cannot fix a watch yet, but when I hold his small screwdriver, I feel that he is still sitting next to me.",
      "סבא שלי תיקן שעונים חמישים שנה. הוא נהג לומר שלכל שעון יש אופי; חלקם ביישנים וחלקם רועשים. כשיצא לפנסיה הוא נתן לי את הכלים שלו. אני עדיין לא יודע לתקן שעון, אבל כשאני מחזיק את המברג הקטן שלו, אני מרגיש שהוא עדיין יושב לידי.",
      [["How long did he repair watches?", "כמה זמן הוא תיקן שעונים?", ["Fifty years", "Five years", "Fifteen years", "One year"], ["חמישים שנה", "חמש שנים", "חמש עשרה שנה", "שנה"], "נאמר 'for fifty years'."], ["What did he give his grandchild?", "מה הוא נתן לנכד?", ["His tools", "His watch", "His house", "His money"], ["את הכלים שלו", "את השעון שלו", "את הבית שלו", "את הכסף שלו"], "נאמר 'he gave me his tools'."]],
    ),
    L(
      "Good evening, and welcome to the weather report. Tomorrow will begin with heavy fog in the valleys, which should clear by ten o'clock. In the afternoon, expect sunshine and a light wind from the west. Temperatures will reach twenty degrees, but the night will be cold, so take a jacket if you are going out.",
      "ערב טוב, ברוכים הבאים לתחזית מזג האוויר. מחר יתחיל בערפל כבד בעמקים, שאמור להתפזר עד עשר. אחר הצהריים צפויים שמש ורוח קלה ממערב. הטמפרטורות יגיעו לעשרים מעלות, אבל הלילה יהיה קר, אז קחו מעיל אם אתם יוצאים.",
      [["What will the morning be like?", "איך יהיה הבוקר?", ["Foggy", "Rainy", "Hot", "Snowy"], ["מעורפל", "גשום", "חם", "מושלג"], "נאמר 'heavy fog in the valleys'."], ["What should you take at night?", "מה כדאי לקחת בלילה?", ["A jacket", "An umbrella", "Sunglasses", "A hat"], ["מעיל", "מטרייה", "משקפי שמש", "כובע"], "נאמר 'take a jacket'."]],
    ),
    L(
      "When I joined the team, everyone seemed to know everything, and I was too shy to ask questions. One day, a colleague admitted that she had been confused for months. After that, it became easier. Now I always say the same thing to new employees: the only silly question is the one you do not ask.",
      "כשהצטרפתי לצוות, כולם נראו כאילו הם יודעים הכול, והייתי ביישן מכדי לשאול שאלות. יום אחד עמיתה הודתה שהיא הייתה מבולבלת חודשים. אחרי זה נעשה קל יותר. היום אני תמיד אומר את אותו הדבר לעובדים חדשים: השאלה המטופשת היחידה היא זו שלא שואלים.",
      [["Why did the speaker not ask questions?", "למה הדובר לא שאל שאלות?", ["He was too shy", "He knew everything", "He was too busy", "He was angry"], ["הוא היה ביישן מדי", "הוא ידע הכול", "הוא היה עסוק מדי", "הוא כעס"], "נאמר 'too shy to ask'."], ["What does he tell new employees?", "מה הוא אומר לעובדים חדשים?", ["Ask your questions", "Work faster", "Be quiet", "Go home early"], ["לשאול שאלות", "לעבוד מהר יותר", "לשתוק", "ללכת מוקדם הביתה"], "נאמר 'the only silly question is the one you do not ask'."]],
    ),
    L(
      "Our town is looking for volunteers to help clean the river this Saturday. We will meet at nine o'clock by the old bridge. Gloves and bags will be provided, but please bring water and wear shoes that can get wet. After the work, the town will give everyone a free lunch.",
      "העיר שלנו מחפשת מתנדבים שיעזרו לנקות את הנהר בשבת הקרובה. ניפגש בתשע ליד הגשר הישן. כפפות ושקיות יסופקו, אבל בבקשה הביאו מים ונעלו נעליים שיכולות להירטב. אחרי העבודה העיר תיתן לכולם ארוחת צהריים חינם.",
      [["Where will they meet?", "איפה ייפגשו?", ["By the old bridge", "At school", "In the park", "At the bank"], ["ליד הגשר הישן", "בבית הספר", "בפארק", "בבנק"], "נאמר 'by the old bridge'."], ["What will everyone get after the work?", "מה כולם יקבלו אחרי העבודה?", ["A free lunch", "Money", "A prize", "A coat"], ["ארוחת צהריים חינם", "כסף", "פרס", "מעיל"], "נאמר 'a free lunch'."]],
    ),
    L(
      "I know the instructions look complicated, but the process is simple. First, plug in the device and wait for the green light. Second, download the application from the store. Third, follow the steps on the screen. If the light turns red at any time, unplug the device and start again.",
      "אני יודע שההוראות נראות מסובכות, אבל התהליך פשוט. קודם חברו את המכשיר לחשמל וחכו לאור הירוק. שנית, הורידו את האפליקציה מהחנות. שלישית, עקבו אחרי השלבים במסך. אם האור הופך לאדום בשלב כלשהו, נתקו את המכשיר והתחילו מחדש.",
      [["What should you wait for first?", "למה צריך לחכות קודם?", ["A green light", "A phone call", "A message", "A sound"], ["אור ירוק", "שיחת טלפון", "הודעה", "צליל"], "נאמר 'wait for the green light'."], ["What if the light turns red?", "מה אם האור הופך לאדום?", ["Unplug and start again", "Call a friend", "Wait an hour", "Buy a new one"], ["לנתק ולהתחיל מחדש", "להתקשר לחבר", "לחכות שעה", "לקנות חדש"], "נאמר 'unplug the device and start again'."]],
    ),
    L(
      "People say that money cannot buy happiness, and in my experience, that is only partly true. When I had no money, I was always worried. When I earned enough to live comfortably, the worry disappeared. But earning twice as much did not make me twice as happy. After a certain point, other things matter more.",
      "אומרים שכסף לא קונה אושר, ולפי הניסיון שלי זה נכון רק חלקית. כשלא היה לי כסף, תמיד דאגתי. כשהרווחתי מספיק לחיות בנוחות, הדאגה נעלמה. אבל כשהרווחתי כפול, לא נעשיתי מאושר פי שניים. אחרי נקודה מסוימת דברים אחרים חשובים יותר.",
      [["What happened when he had no money?", "מה קרה כשלא היה לו כסף?", ["He was always worried", "He was happy", "He traveled", "He worked less"], ["הוא תמיד דאג", "הוא היה שמח", "הוא טייל", "הוא עבד פחות"], "נאמר 'always worried'."], ["Did double the money double his happiness?", "האם הכפלת הכסף הכפילה את האושר?", ["No", "Yes", "Sometimes", "Always"], ["לא", "כן", "לפעמים", "תמיד"], "נאמר 'did not make me twice as happy'."]],
    ),
    L(
      "Hello, this is a message for Mrs. Cohen. Your glasses are ready for pickup at our shop. We are open from nine to six on weekdays and until two on Saturdays. If you cannot come in person, a friend can pick them up for you, but please ask them to bring this message.",
      "שלום, זו הודעה לגברת כהן. המשקפיים שלך מוכנים לאיסוף בחנות שלנו. אנחנו פתוחים מתשע עד שש בימי חול ועד שתיים בשבתות. אם אינך יכולה להגיע בעצמך, חברה יכולה לאסוף אותם עבורך, אבל בבקשה בקשי ממנה להביא את ההודעה הזאת.",
      [["What is ready?", "מה מוכן?", ["Her glasses", "Her coat", "Her keys", "Her phone"], ["המשקפיים שלה", "המעיל שלה", "המפתחות שלה", "הטלפון שלה"], "נאמר 'Your glasses are ready'."], ["Until when is the shop open on Saturday?", "עד מתי החנות פתוחה בשבת?", ["Until two", "Until six", "Until nine", "It is closed"], ["עד שתיים", "עד שש", "עד תשע", "היא סגורה"], "נאמר 'until two on Saturdays'."]],
    ),
    L(
      "My first day as a teacher was a disaster. I forgot the names of half the students, the projector did not work and I dropped my coffee on the desk. At the end of the lesson, a small girl came to me and said that it was the best class she had ever had. I still do not know why, but I stayed.",
      "היום הראשון שלי כמורה היה אסון. שכחתי את השמות של חצי מהתלמידים, המקרן לא עבד והפלתי קפה על השולחן. בסוף השיעור ילדה קטנה ניגשה אליי ואמרה שזה היה השיעור הכי טוב שהיה לה. אני עדיין לא יודע למה, אבל נשארתי.",
      [["What went wrong?", "מה השתבש?", ["He forgot names and spilled coffee", "He was late", "He lost his job", "He got lost"], ["הוא שכח שמות והפיל קפה", "הוא איחר", "הוא איבד את העבודה", "הוא הלך לאיבוד"], "נאמר 'forgot the names... dropped my coffee'."], ["What did the girl say?", "מה הילדה אמרה?", ["It was her best class", "It was boring", "It was too long", "It was too hard"], ["זה היה השיעור הכי טוב שלה", "זה היה משעמם", "זה היה ארוך מדי", "זה היה קשה מדי"], "נאמר 'the best class she had ever had'."]],
    ),
    L(
      "Before you invest any money, you should ask yourself three questions. Do I understand what I am buying? Can I afford to lose this money? And can I wait a long time for the result? If the answer to any of these is no, then it is probably better to wait.",
      "לפני שאתם משקיעים כסף, כדאי לשאול את עצמכם שלוש שאלות. האם אני מבין מה אני קונה? האם אני יכול להרשות לעצמי להפסיד את הכסף הזה? והאם אני יכול לחכות זמן רב לתוצאה? אם התשובה לאחת מהן היא לא, כנראה עדיף לחכות.",
      [["How many questions should you ask?", "כמה שאלות כדאי לשאול?", ["Three", "Two", "Four", "One"], ["שלוש", "שתיים", "ארבע", "אחת"], "נאמר 'three questions'."], ["What if an answer is no?", "מה אם אחת התשובות היא לא?", ["It is better to wait", "Invest more", "Ask a friend", "Sell everything"], ["עדיף לחכות", "להשקיע יותר", "לשאול חבר", "למכור הכול"], "נאמר 'better to wait'."]],
    ),
    L(
      "Today I want to talk about a very simple idea: listening. Most people listen to answer, not to understand. When you really listen, you stop planning your reply, and you notice small details, like how the other person feels. It is a skill that costs nothing, but it can improve every relationship you have.",
      "היום אני רוצה לדבר על רעיון פשוט מאוד: להקשיב. רוב האנשים מקשיבים כדי לענות, לא כדי להבין. כשמקשיבים באמת, מפסיקים לתכנן את התשובה ושמים לב לפרטים קטנים, כמו מה האדם השני מרגיש. זו מיומנות שלא עולה כלום, אבל היא יכולה לשפר כל קשר שיש לכם.",
      [["Why do most people listen?", "למה רוב האנשים מקשיבים?", ["To answer", "To understand", "To sleep", "To learn"], ["כדי לענות", "כדי להבין", "כדי לישון", "כדי ללמוד"], "נאמר 'listen to answer'."], ["What does listening cost?", "כמה עולה להקשיב?", ["Nothing", "A lot of money", "An hour", "A book"], ["כלום", "הרבה כסף", "שעה", "ספר"], "נאמר 'costs nothing'."]],
    ),
    L(
      "The museum will close for repairs next month, and it will reopen in the spring. During this time, some of the most famous paintings will travel to another city. If you want to see them here, this is your last chance. Tickets are half price this week, and children enter free.",
      "המוזיאון ייסגר לשיפוצים בחודש הבא וייפתח מחדש באביב. בזמן הזה כמה מהציורים המפורסמים ביותר ייסעו לעיר אחרת. אם אתם רוצים לראות אותם כאן, זו ההזדמנות האחרונה. הכרטיסים בחצי מחיר השבוע, וילדים נכנסים בחינם.",
      [["When will the museum reopen?", "מתי המוזיאון ייפתח מחדש?", ["In the spring", "Next week", "In winter", "Tomorrow"], ["באביב", "בשבוע הבא", "בחורף", "מחר"], "נאמר 'reopen in the spring'."], ["Who enters free?", "מי נכנס בחינם?", ["Children", "Teachers", "Everyone", "Old people"], ["ילדים", "מורים", "כולם", "זקנים"], "נאמר 'children enter free'."]],
    ),
    L(
      "I started my day at five o'clock this morning, and I am already tired. The truck was late, the new worker was sick and the customers were all in a hurry. But I love this job. When someone eats at my restaurant and smiles, I forget about the long hours. It is the best payment I can get.",
      "התחלתי את היום בחמש הבוקר ואני כבר עייף. המשאית איחרה, העובד החדש היה חולה וכל הלקוחות מיהרו. אבל אני אוהב את העבודה הזאת. כשמישהו אוכל במסעדה שלי ומחייך, אני שוכח את השעות הארוכות. זה התשלום הטוב ביותר שאני יכול לקבל.",
      [["When did his day start?", "מתי היום שלו התחיל?", ["At five", "At nine", "At noon", "At midnight"], ["בחמש", "בתשע", "בצהריים", "בחצות"], "נאמר 'at five o'clock'."], ["What is the best payment?", "מהו התשלום הטוב ביותר?", ["A customer's smile", "Money", "Rest", "A holiday"], ["חיוך של לקוח", "כסף", "מנוחה", "חופשה"], "נאמר 'smiles... the best payment'."]],
    ),
    L(
      "To save energy at home, you do not need to change your whole life. Start with small things: turn off lights in empty rooms, close the door when the heating is on and wash your clothes in cold water. These steps alone can reduce your bill by ten percent every month.",
      "כדי לחסוך באנרגיה בבית לא צריך לשנות את כל החיים. אפשר להתחיל בדברים קטנים: לכבות אורות בחדרים ריקים, לסגור את הדלת כשהחימום פועל ולכבס במים קרים. הצעדים האלה לבדם יכולים להפחית את החשבון שלכם בעשרה אחוזים בכל חודש.",
      [["What should you do with lights?", "מה כדאי לעשות עם האורות?", ["Turn them off in empty rooms", "Leave them on", "Buy more", "Paint them"], ["לכבות בחדרים ריקים", "להשאיר דולקים", "לקנות עוד", "לצבוע אותם"], "נאמר 'turn off lights in empty rooms'."], ["How much can the bill fall?", "כמה החשבון יכול לרדת?", ["Ten percent", "Half", "Nothing", "Ninety percent"], ["עשרה אחוזים", "חצי", "כלום", "תשעים אחוז"], "נאמר 'ten percent every month'."]],
    ),
    L(
      "Students, please note that the exam will take place in the main hall, not in your usual classroom. Bring a pen and your student ID, but leave your phones in your bags. You will have two hours to finish. If you finish early, you may leave quietly, but please do not talk in the corridor.",
      "תלמידים, שימו לב שהמבחן יתקיים באולם המרכזי ולא בכיתה הרגילה שלכם. הביאו עט וכרטיס תלמיד, אבל השאירו את הטלפונים בתיקים. יהיו לכם שעתיים לסיים. אם סיימתם מוקדם, אפשר לצאת בשקט, אבל בבקשה אל תדברו במסדרון.",
      [["Where will the exam be?", "איפה יתקיים המבחן?", ["In the main hall", "In the classroom", "In the library", "Outside"], ["באולם המרכזי", "בכיתה", "בספרייה", "בחוץ"], "נאמר 'in the main hall'."], ["What must students leave in their bags?", "מה על התלמידים להשאיר בתיקים?", ["Phones", "Pens", "Cards", "Books"], ["טלפונים", "עטים", "כרטיסים", "ספרים"], "נאמר 'leave your phones in your bags'."]],
    ),
    L(
      "For years, I thought that being busy meant being important. I answered messages at midnight and ate lunch at my desk. Then I became ill and had to stay home for a month. During that time, I discovered that the company continued without me. It was a painful lesson, but it taught me to rest.",
      "שנים חשבתי שלהיות עסוק פירושו להיות חשוב. עניתי להודעות בחצות ואכלתי ארוחת צהריים ליד השולחן. ואז חליתי והייתי חייב להישאר בבית חודש. בזמן הזה גיליתי שהחברה המשיכה בלעדיי. זה היה שיעור כואב, אבל הוא לימד אותי לנוח.",
      [["What did the speaker believe?", "במה הדובר האמין?", ["Busy means important", "Rest is bad", "Money is everything", "Work is boring"], ["עסוק פירושו חשוב", "מנוחה זה רע", "כסף הוא הכול", "עבודה משעממת"], "נאמר 'being busy meant being important'."], ["What did he learn?", "מה הוא למד?", ["To rest", "To work more", "To change jobs", "To buy a house"], ["לנוח", "לעבוד יותר", "להחליף עבודה", "לקנות בית"], "נאמר 'taught me to rest'."]],
    ),
  ],
};
