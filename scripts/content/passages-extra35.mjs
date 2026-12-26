// Round 35 of additional Reading and Listening content — C1, batch 6 (20 + 20).
//
// Themes: work, careers, travel and cultures. Same shape as the earlier rounds.
// `node scripts/check-curated.mjs C1` verifies the app's gate lets each item through.

const Q = ([question, questionHe, options, optionsHe, explanation]) => ({ question, questionHe, options, optionsHe, correctIndex: 0, explanation });
const R = (title, text, textHe, glossary, questions) => ({
  title,
  text,
  textHe,
  glossary: glossary.map(([word, partOfSpeech, definition, example, translation]) => ({ word, partOfSpeech, definition, example, translation })),
  questions: questions.map(Q),
});
const L = (transcript, transcriptHe, questions) => ({ transcript, transcriptHe, questions: questions.map(Q) });

export const MORE_READINGS35 = {
  C1: [
    R(
      "The Art of the Interview (אמנות הראיון)",
      "A job interview is a conversation in which both sides are making judgments. Employers look for evidence of skill and character, while candidates assess whether the workplace suits them. Those who prepare examples of past achievements usually perform better, because concrete stories are far more convincing than general claims.",
      "ראיון עבודה הוא שיחה שבה שני הצדדים שופטים זה את זה. מעסיקים מחפשים ראיות למיומנות ולאופי, ומועמדים בוחנים אם מקום העבודה מתאים להם. מי שמכין דוגמאות להישגים בעבר מצליח בדרך כלל טוב יותר, כי סיפורים מוחשיים משכנעים הרבה יותר מטענות כלליות.",
      [["candidates", "noun", "אנשים שמתמודדים על משרה", "Ten candidates applied.", "מועמדים"], ["convincing", "adjective", "משכנע", "A convincing argument.", "משכנע"]],
      [["What do employers look for?", "מה מעסיקים מחפשים?", ["Evidence of skill and character", "Only age", "Only looks", "Only price"], ["ראיות למיומנות ואופי", "רק גיל", "רק מראה", "רק מחיר"], "כתוב 'skill and character'."], ["What is more convincing?", "מה משכנע יותר?", ["Concrete stories", "General claims", "Long speeches", "Silence"], ["סיפורים מוחשיים", "טענות כלליות", "נאומים ארוכים", "שתיקה"], "כתוב 'concrete stories'."]],
    ),
    R(
      "Why Meetings Fail (למה פגישות נכשלות)",
      "Most people have sat through a meeting that could have been an email. Common problems include a vague purpose, too many participants and no clear decision at the end. Experts suggest sending an agenda in advance, limiting the time and finishing with a written list of who will do what by when.",
      "לרוב האנשים יצא לשבת בפגישה שיכלה להיות מייל. בעיות נפוצות כוללות מטרה מעורפלת, יותר מדי משתתפים והיעדר החלטה ברורה בסוף. מומחים מציעים לשלוח סדר יום מראש, להגביל את הזמן ולסיים ברשימה כתובה של מי יעשה מה עד מתי.",
      [["vague", "adjective", "לא ברור", "A vague answer.", "מעורפל"], ["agenda", "noun", "רשימת נושאים לפגישה", "Check the agenda.", "סדר יום"]],
      [["What is a common problem?", "מהי בעיה נפוצה?", ["A vague purpose", "Too much food", "Bad chairs", "Loud music"], ["מטרה מעורפלת", "יותר מדי אוכל", "כיסאות רעים", "מוזיקה חזקה"], "כתוב 'a vague purpose'."], ["How should a meeting finish?", "איך פגישה צריכה להסתיים?", ["With a list of who does what", "With a party", "With a vote", "With silence"], ["ברשימה של מי עושה מה", "במסיבה", "בהצבעה", "בשקט"], "כתוב 'who will do what by when'."]],
    ),
    R(
      "A Career Change at Fifty (שינוי קריירה בגיל חמישים)",
      "At fifty, a banker decided to become a teacher. Friends warned him that he would earn less and start again at the bottom. Yet he felt that his old life had little meaning for him. After two difficult years, he says that he has never been more satisfied, and that the peace he gained was worth the money he lost.",
      "בגיל חמישים בנקאי החליט להיות מורה. חברים הזהירו אותו שהוא ירוויח פחות ויתחיל מחדש מלמטה. ובכל זאת הוא הרגיש שלחייו הישנים הייתה מעט משמעות עבורו. אחרי שנתיים קשות הוא אומר שמעולם לא היה מרוצה יותר, ושהשלווה שהרוויח הייתה שווה את הכסף שאיבד.",
      [["warned", "verb", "הזהיר", "She warned us.", "הזהירו"], ["satisfied", "adjective", "מרוצה", "He is satisfied.", "מרוצה"]],
      [["What did the banker decide?", "מה הבנקאי החליט?", ["To become a teacher", "To retire", "To travel", "To buy a shop"], ["להיות מורה", "לפרוש", "לנסוע", "לקנות חנות"], "כתוב 'become a teacher'."], ["How does he feel now?", "איך הוא מרגיש עכשיו?", ["More satisfied than ever", "Sorry", "Tired", "Poor"], ["מרוצה מתמיד", "מצטער", "עייף", "עני"], "כתוב 'never been more satisfied'."]],
    ),
    R(
      "Travel and the Traveler (נסיעות והנוסע)",
      "There is a difference between a tourist and a traveler. A tourist visits famous places and takes photographs, while a traveler tries to understand how local people live. The second approach is slower and sometimes uncomfortable, but it often leaves deeper memories and a greater respect for other ways of life.",
      "יש הבדל בין תייר לנוסע. תייר מבקר במקומות מפורסמים ומצלם, ואילו נוסע מנסה להבין איך אנשים מקומיים חיים. הגישה השנייה איטית יותר ולעיתים לא נוחה, אבל היא משאירה לעיתים קרובות זיכרונות עמוקים יותר וכבוד גדול יותר לדרכי חיים אחרות.",
      [["approach", "noun", "דרך לעשות דבר", "A new approach.", "גישה"], ["respect", "noun", "הערכה", "He has respect for them.", "כבוד"]],
      [["What does a traveler try to do?", "מה נוסע מנסה לעשות?", ["Understand how locals live", "Take photographs", "Buy gifts", "Find hotels"], ["להבין איך מקומיים חיים", "לצלם", "לקנות מתנות", "למצוא מלונות"], "כתוב 'understand how local people live'."], ["What does this approach leave?", "מה גישה זו משאירה?", ["Deeper memories", "Less time", "More money", "Fewer friends"], ["זיכרונות עמוקים יותר", "פחות זמן", "יותר כסף", "פחות חברים"], "כתוב 'deeper memories'."]],
    ),
    R(
      "The Language of Business (שפת העסקים)",
      "English has become the main language of international business, which gives native speakers an advantage. Yet, many successful negotiations involve two people who are both using a second language. Experts find that clarity matters more than perfect grammar: short sentences, simple words and a willingness to check understanding.",
      "אנגלית נעשתה השפה העיקרית של עסקים בינלאומיים, מה שנותן לדוברי שפת אם יתרון. ובכל זאת, במקרים רבים של משא ומתן מוצלח משתתפים שני אנשים ששניהם משתמשים בשפה שנייה. מומחים מוצאים שבהירות חשובה יותר מדקדוק מושלם: משפטים קצרים, מילים פשוטות ונכונות לבדוק הבנה.",
      [["negotiations", "noun", "שיחות להגעה להסכם", "The negotiations ended.", "משא ומתן"], ["clarity", "noun", "בהירות", "Speak with clarity.", "בהירות"]],
      [["What gives native speakers an advantage?", "מה נותן יתרון לדוברי שפת אם?", ["English is the main business language", "They are rich", "They travel more", "They are older"], ["אנגלית היא שפת העסקים העיקרית", "הם עשירים", "הם מטיילים יותר", "הם מבוגרים"], "כתוב 'main language of international business'."], ["What matters more than perfect grammar?", "מה חשוב יותר מדקדוק מושלם?", ["Clarity", "Speed", "Accent", "Volume"], ["בהירות", "מהירות", "מבטא", "עוצמה"], "כתוב 'clarity matters more'."]],
    ),
    R(
      "Hospitality around the World (הכנסת אורחים בעולם)",
      "In many countries, welcoming a guest is considered a sacred duty. Hosts offer the best food they have, even when it means going without themselves. A visitor who refuses may cause offense, so travelers are often advised to accept at least a small portion and to thank the family warmly.",
      "במדינות רבות קבלת אורח נחשבת לחובה קדושה. מארחים מציעים את המיטב שיש להם, גם כשזה אומר שהם עצמם יישארו בלי. מבקר שמסרב עלול לפגוע, ולכן נוסעים מקבלים לעיתים קרובות עצה לקבל לפחות מנה קטנה ולהודות למשפחה בחום.",
      [["sacred", "adjective", "קדוש", "A sacred place.", "קדוש"], ["offense", "noun", "פגיעה ברגשות", "He took offense.", "פגיעה"]],
      [["What is welcoming a guest?", "מהי קבלת אורח?", ["A sacred duty", "A job", "A game", "A tax"], ["חובה קדושה", "עבודה", "משחק", "מס"], "כתוב 'a sacred duty'."], ["What should travelers do?", "מה נוסעים צריכים לעשות?", ["Accept a small portion", "Refuse", "Leave early", "Pay"], ["לקבל מנה קטנה", "לסרב", "לעזוב מוקדם", "לשלם"], "כתוב 'accept at least a small portion'."]],
    ),
    R(
      "Working Alone (עבודה לבד)",
      "Freelancers enjoy independence but face a particular challenge: motivation. With no manager and no office, days can lose their shape. Successful freelancers often create their own routines, setting regular hours, a separate workspace and weekly goals. Many also join shared offices, simply to feel the company of others.",
      "עצמאים נהנים מעצמאות אבל מתמודדים עם אתגר מסוים: מוטיבציה. בלי מנהל ובלי משרד, ימים יכולים לאבד את צורתם. עצמאים מצליחים יוצרים לעיתים קרובות שגרות משלהם, קובעים שעות קבועות, מקום עבודה נפרד ומטרות שבועיות. רבים גם מצטרפים למשרדים משותפים, פשוט כדי להרגיש את חברתם של אחרים.",
      [["independence", "noun", "חופש לפעול לבד", "She values independence.", "עצמאות"], ["routines", "noun", "הרגלים קבועים", "Daily routines.", "שגרות"]],
      [["What challenge do freelancers face?", "עם איזה אתגר מתמודדים עצמאים?", ["Motivation", "Money", "Noise", "Cold"], ["מוטיבציה", "כסף", "רעש", "קור"], "כתוב 'motivation'."], ["Why join shared offices?", "למה להצטרף למשרדים משותפים?", ["To feel the company of others", "To save money", "To sleep", "To cook"], ["להרגיש את חברתם של אחרים", "לחסוך", "לישון", "לבשל"], "כתוב 'company of others'."]],
    ),
    R(
      "The Value of Mentors (ערכם של מנטורים)",
      "Many people can name a person who guided them early in their career. A good mentor does not simply give answers; rather, they ask questions that help the younger person think. Studies show that those who have mentors tend to advance faster and feel more confident, and that mentors themselves often gain fresh perspectives.",
      "אנשים רבים יכולים לנקוב בשמו של אדם שהדריך אותם בתחילת הקריירה. מנטור טוב לא רק נותן תשובות; במקום זאת הוא שואל שאלות שעוזרות לצעיר לחשוב. מחקרים מראים שמי שיש להם מנטורים נוטים להתקדם מהר יותר ולהרגיש בטוחים יותר בעצמם, ושמנטורים עצמם מרוויחים לעיתים קרובות נקודות מבט חדשות.",
      [["mentor", "noun", "מדריך מנוסה", "My mentor helped me.", "מנטור"], ["perspectives", "noun", "נקודות מבט", "Different perspectives.", "נקודות מבט"]],
      [["What does a good mentor do?", "מה מנטור טוב עושה?", ["Asks helpful questions", "Gives all answers", "Does the work", "Stays silent"], ["שואל שאלות מועילות", "נותן את כל התשובות", "עושה את העבודה", "שותק"], "כתוב 'ask questions that help'."], ["What do mentors gain?", "מה מנטורים מרוויחים?", ["Fresh perspectives", "Money", "Time", "Fame"], ["נקודות מבט חדשות", "כסף", "זמן", "תהילה"], "כתוב 'fresh perspectives'."]],
    ),
    R(
      "The Story of the Suitcase (סיפור המזוודה)",
      "For centuries, travelers carried their belongings in heavy trunks. The invention of wheels on suitcases came surprisingly late, only in the twentieth century, although wheels had existed for thousands of years. Historians suggest that people did not think of the idea because they assumed that porters would carry the bags.",
      "במשך מאות שנים נוסעים נשאו את חפציהם בארגזים כבדים. המצאת הגלגלים על מזוודות הגיעה באיחור מפתיע, רק במאה העשרים, אף שגלגלים היו קיימים כבר אלפי שנים. היסטוריונים משערים שאנשים לא חשבו על הרעיון כי הניחו שסבלים ישאו את התיקים.",
      [["belongings", "noun", "הדברים שלך", "Pack your belongings.", "חפצים"], ["porters", "noun", "אנשים שנושאים מזוודות", "The porters carried bags.", "סבלים"]],
      [["When did wheeled suitcases arrive?", "מתי הגיעו מזוודות עם גלגלים?", ["In the twentieth century", "In ancient times", "Last year", "Never"], ["במאה העשרים", "בימי קדם", "בשנה שעברה", "אף פעם"], "כתוב 'twentieth century'."], ["Why did nobody think of it?", "למה אף אחד לא חשב על זה?", ["They assumed porters would carry bags", "Wheels were new", "Roads were bad", "Bags were light"], ["הניחו שסבלים ישאו את התיקים", "הגלגלים היו חדשים", "הדרכים היו גרועות", "התיקים היו קלים"], "כתוב 'porters would carry'."]],
    ),
    R(
      "Customer Service (שירות לקוחות)",
      "A company's reputation is often built in the smallest moments: a quick reply to a complaint, a friendly voice on the phone, a mistake admitted honestly. Research suggests that customers whose problems are solved well become more loyal than those who never had a problem at all. Good service, in other words, can turn a failure into an advantage.",
      "מוניטין של חברה נבנה לעיתים קרובות ברגעים הקטנים ביותר: תשובה מהירה לתלונה, קול ידידותי בטלפון, טעות שהודו בה בכנות. מחקרים מרמזים שלקוחות שבעיותיהם נפתרו היטב נעשים נאמנים יותר מאלה שלא הייתה להם בעיה בכלל. שירות טוב, במילים אחרות, יכול להפוך כישלון ליתרון.",
      [["complaint", "noun", "ביטוי של אי שביעות רצון", "She made a complaint.", "תלונה"], ["loyal", "adjective", "נאמן", "A loyal friend.", "נאמן"]],
      [["How is a reputation often built?", "איך מוניטין נבנה?", ["In the smallest moments", "In big ads", "By luck", "By price"], ["ברגעים הקטנים ביותר", "בפרסומות גדולות", "במזל", "במחיר"], "כתוב 'smallest moments'."], ["Who becomes more loyal?", "מי נעשה נאמן יותר?", ["Customers whose problems were solved well", "Those with no contact", "New customers", "Angry customers"], ["לקוחות שבעיותיהם נפתרו היטב", "מי שלא פנה", "לקוחות חדשים", "לקוחות כועסים"], "כתוב 'solved well become more loyal'."]],
    ),
    R(
      "A Night on the Train (לילה ברכבת)",
      "Overnight trains are making a return in Europe, as travelers look for alternatives to flying. Passengers can board in the evening, sleep in a small cabin and wake up in a different capital. The journey is slower than a flight, but supporters say it replaces stress and waiting rooms with a quiet sense of adventure.",
      "רכבות לילה חוזרות באירופה, כשנוסעים מחפשים חלופות לטיסה. נוסעים יכולים לעלות בערב, לישון בתא קטן ולהתעורר בבירה אחרת. המסע איטי יותר מטיסה, אבל תומכים אומרים שהוא מחליף לחץ וחדרי המתנה בתחושה שקטה של הרפתקה.",
      [["alternatives", "noun", "אפשרויות אחרות", "There are alternatives.", "חלופות"], ["cabin", "noun", "חדר קטן ברכבת או בספינה", "A small cabin.", "תא"]],
      [["What are travelers looking for?", "מה נוסעים מחפשים?", ["Alternatives to flying", "Cheaper food", "Faster cars", "Bigger hotels"], ["חלופות לטיסה", "אוכל זול", "מכוניות מהירות", "מלונות גדולים"], "כתוב 'alternatives to flying'."], ["What does the train replace?", "מה הרכבת מחליפה?", ["Stress and waiting rooms", "Sleep", "Food", "Time"], ["לחץ וחדרי המתנה", "שינה", "אוכל", "זמן"], "כתוב 'stress and waiting rooms'."]],
    ),
    R(
      "Taking Responsibility (לקחת אחריות)",
      "When something goes wrong at work, the instinct is often to find someone to blame. Yet teams that openly discuss mistakes tend to improve faster. They treat errors as information about the system rather than evidence of weakness. A manager who says, \"I made this mistake,\" often encourages everyone else to be honest as well.",
      "כשמשהו משתבש בעבודה, האינסטינקט הוא לעיתים קרובות למצוא את מי להאשים. ובכל זאת צוותים שדנים בגלוי בטעויות נוטים להשתפר מהר יותר. הם רואים בטעויות מידע על המערכת ולא ראיה לחולשה. מנהל שאומר \"עשיתי את הטעות הזאת\" מעודד לעיתים קרובות את כולם להיות כנים גם הם.",
      [["blame", "verb", "להאשים", "Do not blame me.", "להאשים"], ["weakness", "noun", "חוסר כוח", "A sign of weakness.", "חולשה"]],
      [["What is the common instinct?", "מהו האינסטינקט הנפוץ?", ["To find someone to blame", "To laugh", "To sleep", "To run"], ["למצוא את מי להאשים", "לצחוק", "לישון", "לרוץ"], "כתוב 'someone to blame'."], ["What does a manager's honesty encourage?", "מה מעודדת הכנות של מנהל?", ["Honesty in everyone", "Silence", "Fear", "Anger"], ["כנות אצל כולם", "שתיקה", "פחד", "כעס"], "כתוב 'be honest as well'."]],
    ),
    R(
      "The Joy of Learning on the Job (שמחת הלמידה בעבודה)",
      "Few workers stay in the same role for forty years anymore. Employers increasingly value people who keep learning, who ask questions and who adapt to change. Many companies now offer training, but individuals can also take the initiative, by reading, attending talks or simply asking colleagues how they do their work.",
      "רק מעט עובדים עדיין נשארים באותו תפקיד ארבעים שנה. מעסיקים מעריכים יותר ויותר אנשים שממשיכים ללמוד, שואלים שאלות ומסתגלים לשינוי. חברות רבות מציעות כעת הכשרה, אבל גם יחידים יכולים ליזום, בקריאה, בהשתתפות בהרצאות או פשוט בשאלת עמיתים איך הם עושים את עבודתם.",
      [["adapt", "verb", "להסתגל", "We adapt to change.", "להסתגל"], ["initiative", "noun", "פעולה ביוזמה עצמית", "She took the initiative.", "יוזמה"]],
      [["Who do employers value?", "את מי מעסיקים מעריכים?", ["People who keep learning", "Old workers", "Silent workers", "Fast workers"], ["אנשים שממשיכים ללמוד", "עובדים ותיקים", "עובדים שותקים", "עובדים מהירים"], "כתוב 'keep learning'."], ["How can individuals take initiative?", "איך יחידים יכולים ליזום?", ["Reading and asking colleagues", "Waiting", "Changing jobs only", "Complaining"], ["קריאה ושאלת עמיתים", "לחכות", "רק להחליף עבודה", "להתלונן"], "כתוב 'reading... asking colleagues'."]],
    ),
    R(
      "Markets of the World (שווקים בעולם)",
      "Whether in a small village or a great city, the market remains a place where economy and culture meet. Traders call out their prices, customers bargain and news travels from stall to stall. Even in an age of online shopping, many people prefer markets because they offer something a screen cannot: the noise, the smell and the human exchange.",
      "בין אם בכפר קטן ובין אם בעיר גדולה, השוק נשאר מקום שבו כלכלה ותרבות נפגשות. סוחרים מכריזים על מחיריהם, לקוחות מתמקחים וחדשות עוברות מדוכן לדוכן. גם בעידן הקניות המקוונות, אנשים רבים מעדיפים שווקים כי הם מציעים משהו שמסך לא יכול להציע: הרעש, הריח והמגע האנושי.",
      [["bargain", "verb", "להתמקח", "They bargain over the price.", "להתמקח"], ["stall", "noun", "דוכן בשוק", "A fruit stall.", "דוכן"]],
      [["What meets in a market?", "מה נפגש בשוק?", ["Economy and culture", "War and peace", "Rain and sun", "Day and night"], ["כלכלה ותרבות", "מלחמה ושלום", "גשם ושמש", "יום ולילה"], "כתוב 'economy and culture meet'."], ["Why do people prefer markets?", "למה מעדיפים שווקים?", ["The noise, smell and human exchange", "Lower prices", "Shorter lines", "New goods"], ["הרעש, הריח והמגע האנושי", "מחירים נמוכים", "תורים קצרים", "סחורות חדשות"], "כתוב 'the noise, the smell and the human exchange'."]],
    ),
    R(
      "Burnout (שחיקה)",
      "Burnout is more than ordinary tiredness. People who experience it feel empty, lose interest in work they once enjoyed and begin to doubt their ability. It often develops slowly, in environments where demands are constant and recovery is rare. Experts say that early signs should not be ignored: rest, honest conversation and sometimes a change of duties can all help.",
      "שחיקה היא יותר מעייפות רגילה. אנשים שחווים אותה מרגישים ריקים, מאבדים עניין בעבודה שנהנו ממנה פעם ומתחילים לפקפק ביכולתם. היא מתפתחת לעיתים קרובות לאט, בסביבות שבהן דרישות מתמידות והתאוששות נדירה. מומחים אומרים שאין להתעלם מסימנים מוקדמים: מנוחה, שיחה כנה ולפעמים שינוי תפקידים יכולים לעזור.",
      [["burnout", "noun", "מצב של תשישות מוחלטת", "He suffered burnout.", "שחיקה"], ["demands", "noun", "דברים שדורשים ממך", "High demands.", "דרישות"]],
      [["How do people with burnout feel?", "איך אנשים עם שחיקה מרגישים?", ["Empty", "Excited", "Rich", "Strong"], ["ריקים", "נרגשים", "עשירים", "חזקים"], "כתוב 'feel empty'."], ["What can help?", "מה יכול לעזור?", ["Rest and honest conversation", "More work", "Silence", "Coffee"], ["מנוחה ושיחה כנה", "יותר עבודה", "שתיקה", "קפה"], "כתוב 'rest, honest conversation'."]],
    ),
    R(
      "The Postcard (הגלויה)",
      "In an age of instant messages, sending a postcard has become a small act of kindness. It takes time to choose, write and mail, and it arrives days later, carrying a handwritten sign that someone was thinking of you. Many recipients keep their postcards for years, long after most digital messages have been deleted.",
      "בעידן של הודעות מיידיות, שליחת גלויה נעשתה מעשה חסד קטן. לוקח זמן לבחור, לכתוב ולשלוח, והיא מגיעה ימים אחר כך, נושאת סימן בכתב יד שמישהו חשב עליך. נמענים רבים שומרים את הגלויות שנים, הרבה אחרי שרוב ההודעות הדיגיטליות נמחקו.",
      [["recipients", "noun", "אנשים שמקבלים", "The recipients smiled.", "נמענים"], ["handwritten", "adjective", "כתוב ביד", "A handwritten note.", "בכתב יד"]],
      [["What has a postcard become?", "למה הפכה גלויה?", ["A small act of kindness", "A bill", "A rule", "A gift of money"], ["מעשה חסד קטן", "חשבון", "חוק", "מתנת כסף"], "כתוב 'a small act of kindness'."], ["How long do recipients keep them?", "כמה זמן נמענים שומרים אותן?", ["For years", "A day", "An hour", "A week"], ["שנים", "יום", "שעה", "שבוע"], "כתוב 'for years'."]],
    ),
    R(
      "Cultural Misunderstandings (אי הבנות תרבותיות)",
      "A gesture that is polite in one country may be rude in another. A nod can mean agreement in one culture and mere politeness in another, and silence may signal thought or disapproval. Travelers who learn the basics of local customs avoid many embarrassing moments, and those who show humility are usually forgiven the rest.",
      "מחווה שמנומסת במדינה אחת עלולה להיות גסה באחרת. הנהון יכול להביע הסכמה בתרבות אחת ורק נימוס באחרת, ושתיקה יכולה לסמן מחשבה או אי הסכמה. נוסעים שלומדים את יסודות המנהגים המקומיים נמנעים מרגעים מביכים רבים, ולמי שמראה ענווה בדרך כלל סולחים על השאר.",
      [["nod", "noun", "תנועת ראש", "She gave a nod.", "הנהון"], ["humility", "noun", "צניעות", "He showed humility.", "ענווה"]],
      [["What may a gesture be?", "מה מחווה יכולה להיות?", ["Polite in one country, rude in another", "Always polite", "Always rude", "Meaningless"], ["מנומסת במקום אחד, גסה באחר", "תמיד מנומסת", "תמיד גסה", "חסרת משמעות"], "כתוב 'polite in one country... rude in another'."], ["What is usually forgiven?", "על מה סולחים בדרך כלל?", ["Mistakes made with humility", "Anger", "Noise", "Lies"], ["טעויות שנעשו מתוך ענווה", "כעס", "רעש", "שקרים"], "כתוב 'show humility are usually forgiven'."]],
    ),
    R(
      "Lighthouses (מגדלורים)",
      "For centuries, lighthouses guided ships safely past rocks and storms. Their keepers lived in isolation, climbing hundreds of steps each night to tend the lamp. Today, satellites and electronic maps have replaced most of that work, but many old towers remain as monuments to a profession that saved countless lives.",
      "במשך מאות שנים מגדלורים הנחו ספינות בבטחה מעבר לסלעים וסערות. שומריהם חיו בבידוד, וטיפסו מאות מדרגות כל לילה כדי לטפל במנורה. כיום לוויינים ומפות אלקטרוניות החליפו את רוב העבודה הזאת, אבל מגדלים ישנים רבים נשארים כאנדרטאות למקצוע שהציל אינספור חיים.",
      [["isolation", "noun", "מצב של להיות לבד", "He lived in isolation.", "בידוד"], ["monuments", "noun", "מבנים לזכר", "Old monuments.", "אנדרטאות"]],
      [["What did lighthouses do?", "מה מגדלורים עשו?", ["Guided ships past rocks", "Sold fish", "Made storms", "Cooled water"], ["הנחו ספינות מעבר לסלעים", "מכרו דגים", "יצרו סערות", "קירררו מים"], "כתוב 'guided ships safely'."], ["What replaced their work?", "מה החליף את עבודתם?", ["Satellites and electronic maps", "Birds", "Boats", "Radios only"], ["לוויינים ומפות אלקטרוניות", "ציפורים", "סירות", "רק רדיו"], "כתוב 'satellites and electronic maps'."]],
    ),
    R(
      "The Gift of Time (מתנת הזמן)",
      "When asked what they would like for their birthday, many elderly people say that they want company rather than objects. Visits, shared meals and conversation mean far more to them than a gift in a box. For younger relatives, the lesson is simple: the most valuable present may be an afternoon of undivided attention.",
      "כשנשאלים מה היו רוצים ליום ההולדת, אנשים קשישים רבים אומרים שהם רוצים חברה ולא חפצים. ביקורים, ארוחות משותפות ושיחה משמעותיים להם הרבה יותר ממתנה בקופסה. לקרובים צעירים הלקח פשוט: המתנה היקרה ביותר עשויה להיות אחר צהריים של קשב מלא.",
      [["elderly", "adjective", "מבוגר מאוד", "An elderly couple.", "קשיש"], ["undivided", "adjective", "מלא", "Give undivided attention.", "מלא"]],
      [["What do elderly people want?", "מה קשישים רוצים?", ["Company rather than objects", "Money", "Cars", "Clothes"], ["חברה ולא חפצים", "כסף", "מכוניות", "בגדים"], "כתוב 'company rather than objects'."], ["What is the most valuable present?", "מהי המתנה היקרה ביותר?", ["Undivided attention", "A big box", "A trip", "A phone"], ["קשב מלא", "קופסה גדולה", "טיול", "טלפון"], "כתוב 'undivided attention'."]],
    ),
  ],
};

export const MORE_LISTENINGS35 = {
  C1: [
    L(
      "Good afternoon, and thank you for coming to today's career workshop. We will begin with a short exercise: write down three things you are good at, and three things you enjoy. Where these two lists meet, you will often find the work that suits you best. Then, we will practice answering common interview questions in pairs.",
      "אחר צהריים טובים, ותודה שבאתם לסדנת הקריירה היום. נתחיל בתרגיל קצר: כתבו שלושה דברים שאתם טובים בהם ושלושה דברים שאתם נהנים מהם. במקום שבו שתי הרשימות נפגשות תמצאו לעיתים קרובות את העבודה שמתאימה לכם ביותר. אחר כך נתרגל מענה על שאלות ראיון נפוצות בזוגות.",
      [["What will participants write?", "מה המשתתפים יכתבו?", ["Things they are good at and enjoy", "Their address", "Their salary", "A story"], ["דברים שהם טובים בהם ונהנים מהם", "כתובת", "משכורת", "סיפור"], "נאמר 'good at... enjoy'."], ["What will they practice?", "מה יתרגלו?", ["Interview questions", "Dancing", "Cooking", "Driving"], ["שאלות ראיון", "ריקוד", "בישול", "נהיגה"], "נאמר 'interview questions'."]],
    ),
    L(
      "I once worked for a manager who never raised her voice, yet everyone listened. She asked questions instead of giving orders, and she thanked people publicly when they did well. When I became a manager myself, I realized how difficult this is. Respect cannot be demanded; it has to be earned, day after day.",
      "פעם עבדתי אצל מנהלת שמעולם לא הרימה את קולה, ובכל זאת כולם הקשיבו. היא שאלה שאלות במקום לתת הוראות, והודתה לאנשים בפומבי כשהצליחו. כשנעשיתי מנהל בעצמי, הבנתי כמה זה קשה. אי אפשר לדרוש כבוד; צריך להרוויח אותו, יום אחר יום.",
      [["What did the manager do?", "מה המנהלת עשתה?", ["Asked questions and thanked people", "Shouted", "Ignored people", "Gave orders"], ["שאלה שאלות והודתה", "צעקה", "התעלמה", "נתנה הוראות"], "נאמר 'asked questions... thanked'."], ["How is respect gained?", "איך מרוויחים כבוד?", ["It has to be earned", "It can be demanded", "It is free", "It is bought"], ["צריך להרוויח אותו", "אפשר לדרוש", "הוא חינם", "קונים אותו"], "נאמר 'has to be earned'."]],
    ),
    L(
      "Attention, passengers on flight two oh four to Rome. Boarding will begin in ten minutes at gate twelve. Please have your passport and boarding pass ready. Passengers traveling with small children, and those who need extra time, are invited to board first. Thank you for flying with us.",
      "לתשומת לב נוסעי טיסה מאתיים וארבע לרומא. העלייה למטוס תתחיל בעוד עשר דקות בשער שתים עשרה. אנא הכינו דרכון וכרטיס עלייה. נוסעים עם ילדים קטנים, ואלה שזקוקים לזמן נוסף, מוזמנים לעלות ראשונים. תודה שטסתם איתנו.",
      [["Where will boarding take place?", "איפה העלייה?", ["Gate twelve", "Gate two", "Gate ten", "Gate four"], ["שער שתים עשרה", "שער שניים", "שער עשרה", "שער ארבע"], "נאמר 'gate twelve'."], ["Who boards first?", "מי עולה ראשון?", ["Passengers with small children", "Everyone", "Pilots", "Men"], ["נוסעים עם ילדים קטנים", "כולם", "טייסים", "גברים"], "נאמר 'small children'."]],
    ),
    L(
      "When I first moved abroad, I was shocked by how direct people were. In my own culture, we say no gently, with many words. Here, a single word was enough. At first, I took it as rudeness. Over time, I understood that for them, directness was a form of respect: it saved time and left no room for confusion.",
      "כשעברתי לראשונה לחו\"ל, נדהמתי עד כמה אנשים היו ישירים. בתרבות שלי אנחנו אומרים לא בעדינות, בהרבה מילים. כאן מילה אחת הספיקה. בהתחלה ראיתי בזה גסות. עם הזמן הבנתי שבעיניהם ישירות הייתה סוג של כבוד: היא חסכה זמן ולא השאירה מקום לבלבול.",
      [["What shocked him?", "מה הדהים אותו?", ["How direct people were", "The food", "The weather", "The prices"], ["כמה ישירים אנשים היו", "האוכל", "מזג האוויר", "המחירים"], "נאמר 'how direct people were'."], ["What did he understand later?", "מה הבין אחר כך?", ["Directness was respect", "People were rude", "People were angry", "People were poor"], ["ישירות היא כבוד", "האנשים היו גסים", "האנשים היו כועסים", "האנשים היו עניים"], "נאמר 'directness was a form of respect'."]],
    ),
    L(
      "This is a reminder that the office will be closed on Monday for the national holiday. Normal business hours resume on Tuesday at eight. Employees are asked to complete their timesheets by Friday afternoon. For urgent matters over the weekend, please contact the manager on duty at the number displayed on the bulletin board.",
      "זו תזכורת שהמשרד יהיה סגור ביום שני בגלל החג הלאומי. שעות הפתיחה הרגילות חוזרות ביום שלישי בשמונה. עובדים מתבקשים להשלים את דפי הנוכחות עד יום שישי אחר הצהריים. לעניינים דחופים בסוף השבוע, אנא פנו למנהל התורן במספר המוצג על לוח המודעות.",
      [["When is the office closed?", "מתי המשרד סגור?", ["On Monday", "On Tuesday", "On Friday", "On Sunday"], ["ביום שני", "ביום שלישי", "ביום שישי", "ביום ראשון"], "נאמר 'closed on Monday'."], ["What must staff complete?", "מה העובדים צריכים להשלים?", ["Timesheets", "Reports", "Tests", "Courses"], ["דפי נוכחות", "דוחות", "מבחנים", "קורסים"], "נאמר 'timesheets'."]],
    ),
    L(
      "In my twenties, I thought that success meant a famous company and a large office. After several years, I realized that I was most proud of something smaller: the day I taught a colleague a difficult skill and watched her use it with confidence. That moment, rather than any title, defined my career for me.",
      "בשנות העשרים שלי חשבתי שהצלחה פירושה חברה מפורסמת ומשרד גדול. אחרי כמה שנים הבנתי שאני הכי גאה במשהו קטן יותר: היום שבו לימדתי עמיתה מיומנות קשה וצפיתי בה משתמשת בה בביטחון. הרגע הזה, ולא שום תפקיד, הגדיר את הקריירה שלי בשבילי.",
      [["What did he think success meant?", "מה חשב שהצלחה פירושה?", ["A famous company and big office", "A family", "A vacation", "A prize"], ["חברה מפורסמת ומשרד גדול", "משפחה", "חופשה", "פרס"], "נאמר 'famous company... large office'."], ["What is he proud of?", "במה גאה?", ["Teaching a colleague a skill", "A title", "Money", "A trip"], ["ללמד עמיתה מיומנות", "תפקיד", "כסף", "טיול"], "נאמר 'taught a colleague'."]],
    ),
    L(
      "Good morning. Today's tour of the old city will last about three hours. We will begin at the main gate, walk through the market and finish at the viewpoint on the hill. Please wear comfortable shoes, because the streets are steep and uneven. There will be a short break for coffee halfway through.",
      "בוקר טוב. הסיור היום בעיר העתיקה ייארך כשלוש שעות. נתחיל בשער הראשי, נלך דרך השוק ונסיים בנקודת התצפית על הגבעה. אנא נעלו נעליים נוחות, כי הרחובות תלולים ומשובשים. תהיה הפסקה קצרה לקפה באמצע.",
      [["How long is the tour?", "כמה זמן הסיור?", ["About three hours", "One hour", "All day", "Ten minutes"], ["כשלוש שעות", "שעה", "כל היום", "עשר דקות"], "נאמר 'about three hours'."], ["What should visitors wear?", "מה ללבוש?", ["Comfortable shoes", "Warm hats", "Formal clothes", "Swimwear"], ["נעליים נוחות", "כובעים חמים", "בגדים רשמיים", "בגדי ים"], "נאמר 'comfortable shoes'."]],
    ),
    L(
      "I want to talk about the first day in a new job. Everyone feels nervous, and that is normal. My advice is to listen more than you speak, to write down names, and to ask for help early, rather than late. People usually enjoy explaining things, and asking questions shows interest, not weakness.",
      "אני רוצה לדבר על היום הראשון בעבודה חדשה. כולם מרגישים לחוצים, וזה נורמלי. העצה שלי היא להקשיב יותר מאשר לדבר, לרשום שמות ולבקש עזרה מוקדם ולא מאוחר. אנשים בדרך כלל נהנים להסביר דברים, ושאילת שאלות מראה עניין, לא חולשה.",
      [["What is the first piece of advice?", "מהי העצה הראשונה?", ["Listen more than you speak", "Speak loudly", "Arrive late", "Stay silent"], ["להקשיב יותר מלדבר", "לדבר חזק", "להגיע מאוחר", "לשתוק"], "נאמר 'listen more than you speak'."], ["What do questions show?", "מה שאלות מראות?", ["Interest", "Weakness", "Anger", "Fear"], ["עניין", "חולשה", "כעס", "פחד"], "נאמר 'shows interest'."]],
    ),
    L(
      "Travel agents say that the most popular destinations this year are not famous cities but small villages. Visitors want quiet, local food and a chance to walk in the countryside. Some villages are struggling with the new attention, and they ask visitors to respect the residents' privacy and to avoid leaving trash behind.",
      "סוכני נסיעות אומרים שהיעדים הפופולריים ביותר השנה אינם ערים מפורסמות אלא כפרים קטנים. מבקרים רוצים שקט, אוכל מקומי והזדמנות לטייל באזור הכפרי. כפרים מסוימים מתקשים עם תשומת הלב החדשה, ומבקשים ממבקרים לכבד את פרטיות התושבים ולא להשאיר אשפה מאחור.",
      [["What are popular this year?", "מה פופולרי?", ["Small villages", "Big cities", "Islands", "Deserts"], ["כפרים קטנים", "ערים גדולות", "איים", "מדבריות"], "נאמר 'small villages'."], ["What do villages ask?", "מה כפרים מבקשים?", ["Respect privacy and avoid trash", "Bring money", "Stay longer", "Take photos"], ["לכבד פרטיות ולא להשאיר אשפה", "להביא כסף", "להישאר יותר", "לצלם"], "נאמר 'respect... avoid leaving trash'."]],
    ),
    L(
      "When my company asked me to lead a team in another country, I was both excited and afraid. I did not know the language, and I worried that I would make mistakes. My colleagues were patient, and every evening someone invited me to dinner. Within months, I felt at home, and I learned that kindness needs no translation.",
      "כשהחברה שלי ביקשה ממני להוביל צוות במדינה אחרת, הייתי גם נרגש וגם מפוחד. לא ידעתי את השפה, ודאגתי שאעשה טעויות. העמיתים שלי היו סבלניים, ובכל ערב מישהו הזמין אותי לארוחת ערב. תוך חודשים הרגשתי בבית, ולמדתי שחסד לא צריך תרגום.",
      [["How did he feel at first?", "איך הרגיש בהתחלה?", ["Excited and afraid", "Bored", "Angry", "Sleepy"], ["נרגש ומפוחד", "משועמם", "כועס", "מנומנם"], "נאמר 'excited and afraid'."], ["What did he learn?", "מה למד?", ["Kindness needs no translation", "Language is easy", "Work is hard", "Dinner is late"], ["חסד לא צריך תרגום", "שפה קלה", "עבודה קשה", "ארוחה מאוחרת"], "נאמר 'kindness needs no translation'."]],
    ),
    L(
      "Our guest today is a baker who gets up at three o'clock every morning. She says the hardest part is not the early hour but the silence of the city at that time. Over the years, she has come to love it, because it gives her the feeling that she is preparing a gift for people who are still asleep.",
      "האורחת שלנו היום היא אופה שקמה בשלוש בכל בוקר. היא אומרת שהחלק הקשה ביותר אינו השעה המוקדמת אלא השקט של העיר בשעה ההיא. במשך השנים היא למדה לאהוב אותו, כי הוא נותן לה תחושה שהיא מכינה מתנה לאנשים שעדיין ישנים.",
      [["When does she get up?", "מתי היא קמה?", ["At three o'clock", "At noon", "At nine", "At six"], ["בשלוש", "בצהריים", "בתשע", "בשש"], "נאמר 'three o'clock'."], ["How does she feel about the silence?", "מה היא חושבת על השקט?", ["She loves it", "She hates it", "She is afraid", "She ignores it"], ["היא אוהבת אותו", "שונאת", "מפחדת", "מתעלמת"], "נאמר 'come to love it'."]],
    ),
    L(
      "This week's business news: a large supermarket chain has announced that it will stop selling plastic bags by the end of the year. Customers will be offered paper bags and reusable ones. The company says the change will remove millions of bags from the environment each year, and it hopes other stores will follow.",
      "חדשות עסקים השבוע: רשת סופרמרקטים גדולה הודיעה שתפסיק למכור שקיות פלסטיק עד סוף השנה. ללקוחות יוצעו שקיות נייר ושקיות לשימוש חוזר. החברה אומרת שהשינוי יסיר מיליוני שקיות מהסביבה בכל שנה, והיא מקווה שחנויות אחרות יעשו כמוה.",
      [["What will the chain stop selling?", "מה הרשת תפסיק למכור?", ["Plastic bags", "Paper", "Food", "Water"], ["שקיות פלסטיק", "נייר", "אוכל", "מים"], "נאמר 'plastic bags'."], ["What does the company hope?", "מה החברה מקווה?", ["Other stores will follow", "Prices will rise", "Customers will leave", "Bags will return"], ["חנויות אחרות יעשו כמוה", "מחירים יעלו", "לקוחות יעזבו", "שקיות יחזרו"], "נאמר 'other stores will follow'."]],
    ),
    L(
      "The best advice I ever received about working with others was very simple: assume good intentions. When a colleague makes a mistake or sends a short email, it is easy to imagine the worst. But most of the time, people are busy, not unkind. Choosing to assume the best has saved me from many unnecessary quarrels.",
      "העצה הטובה ביותר שקיבלתי על עבודה עם אחרים הייתה פשוטה מאוד: להניח כוונות טובות. כשעמית עושה טעות או שולח מייל קצר, קל לדמיין את הגרוע ביותר. אבל רוב הזמן אנשים עסוקים, לא חסרי אדיבות. הבחירה להניח את הטוב ביותר חסכה ממני ריבים מיותרים רבים.",
      [["What is the advice?", "מהי העצה?", ["Assume good intentions", "Argue early", "Work alone", "Answer fast"], ["להניח כוונות טובות", "להתווכח מוקדם", "לעבוד לבד", "להשיב מהר"], "נאמר 'assume good intentions'."], ["What did it save him from?", "ממה זה חסך?", ["Unnecessary quarrels", "Work", "Cost", "Sleep"], ["ריבים מיותרים", "עבודה", "עלות", "שינה"], "נאמר 'unnecessary quarrels'."]],
    ),
    L(
      "Visitors to the museum are reminded that the exhibition on ancient trade routes closes at the end of this month. Entrance is free on the first Sunday of each month, and special evening tours are offered on Thursdays. Audio guides are available in six languages at the information desk near the main door.",
      "מבקרים במוזיאון מתבקשים לזכור שהתערוכה על נתיבי מסחר עתיקים נסגרת בסוף החודש. הכניסה חינם ביום ראשון הראשון בכל חודש, וסיורי ערב מיוחדים מוצעים בימי חמישי. מדריכים קוליים זמינים בשש שפות בדלפק המידע ליד הדלת הראשית.",
      [["When does the exhibition close?", "מתי התערוכה נסגרת?", ["At the end of the month", "Tomorrow", "Next year", "In an hour"], ["בסוף החודש", "מחר", "בשנה הבאה", "בעוד שעה"], "נאמר 'end of this month'."], ["When is entrance free?", "מתי חינם?", ["First Sunday of each month", "Every day", "Never", "Thursdays"], ["יום ראשון הראשון בחודש", "כל יום", "אף פעם", "ימי חמישי"], "נאמר 'first Sunday'."]],
    ),
    L(
      "I teach adults who have come to this country as refugees. Many were doctors, engineers and teachers in their homelands, yet they must start again at the beginning. What moves me is their determination. They arrive early, study late and thank me for every lesson, reminding me of how much I take for granted.",
      "אני מלמד מבוגרים שהגיעו למדינה הזאת כפליטים. רבים מהם היו רופאים, מהנדסים ומורים במולדתם, ובכל זאת הם צריכים להתחיל מחדש מההתחלה. מה שמרגש אותי הוא נחישותם. הם מגיעים מוקדם, לומדים עד מאוחר ומודים לי על כל שיעור, ומזכירים לי כמה אני לוקח כמובן מאליו.",
      [["Who does he teach?", "את מי הוא מלמד?", ["Adult refugees", "Children", "Tourists", "Doctors"], ["פליטים מבוגרים", "ילדים", "תיירים", "רופאים"], "נאמר 'refugees'."], ["What moves him?", "מה מרגש אותו?", ["Their determination", "Their money", "Their age", "Their clothes"], ["נחישותם", "כספם", "גילם", "בגדיהם"], "נאמר 'their determination'."]],
    ),
    L(
      "A short word about the company's plans for next year. We intend to open two new offices, hire around fifty people and introduce a flexible working schedule for everyone. We will continue to invest in training, because we believe that our greatest strength is not our products but the people who create them.",
      "מילה קצרה על תוכניות החברה לשנה הבאה. אנו מתכוונים לפתוח שני משרדים חדשים, לגייס כחמישים איש ולהנהיג לוח זמנים גמיש לכולם. נמשיך להשקיע בהכשרה, כי אנו מאמינים שהכוח הגדול ביותר שלנו אינו המוצרים אלא האנשים שיוצרים אותם.",
      [["How many offices will open?", "כמה משרדים?", ["Two", "Five", "One", "Ten"], ["שניים", "חמישה", "אחד", "עשרה"], "נאמר 'two new offices'."], ["What is the greatest strength?", "מהו הכוח הגדול ביותר?", ["The people", "The products", "The money", "The buildings"], ["האנשים", "המוצרים", "הכסף", "הבניינים"], "נאמר 'the people who create them'."]],
    ),
    L(
      "People ask me why I keep traveling to the same small town every summer. The answer is that, over the years, it has become a second home. The baker knows my name, the old fisherman nods at me, and the children I once saw playing now bring their own children to the beach. Some places, it seems, grow with us.",
      "אנשים שואלים אותי למה אני ממשיך לנסוע לאותה עיירה קטנה בכל קיץ. התשובה היא שבמשך השנים היא נעשתה בית שני. האופה מכיר את שמי, הדייג הזקן מהנהן אליי, והילדים שפעם ראיתי משחקים מביאים כעת את ילדיהם לחוף. מקומות מסוימים, נראה, גדלים איתנו.",
      [["Why does he return?", "למה הוא חוזר?", ["It has become a second home", "It is cheap", "It is big", "It is new"], ["זה נעשה בית שני", "זול", "גדול", "חדש"], "נאמר 'a second home'."], ["Who nods at him?", "מי מהנהן?", ["The old fisherman", "The baker", "The mayor", "The child"], ["הדייג הזקן", "האופה", "ראש העיר", "הילד"], "נאמר 'the old fisherman nods'."]],
    ),
    L(
      "In this talk, I want to challenge the idea that work and happiness are opposites. Studies show that people who feel their work has meaning are healthier and more creative. The meaning need not be grand: a cleaner who takes pride in a spotless hospital can feel as fulfilled as a doctor. What matters is seeing the point of what we do.",
      "בהרצאה הזאת אני רוצה לאתגר את הרעיון שעבודה ואושר הם הפכים. מחקרים מראים שאנשים שמרגישים שלעבודתם יש משמעות בריאים ויצירתיים יותר. המשמעות לא צריכה להיות גדולה: מנקה שגאה בבית חולים נקי לגמרי יכול להרגיש מסופק כמו רופא. מה שחשוב הוא לראות את הטעם במה שאנחנו עושים.",
      [["What do studies show?", "מה מחקרים מראים?", ["Meaningful work helps health and creativity", "Work is bad", "Money buys joy", "Doctors are happy"], ["עבודה משמעותית עוזרת לבריאות ויצירתיות", "עבודה רעה", "כסף קונה שמחה", "רופאים מאושרים"], "נאמר 'healthier and more creative'."], ["What matters?", "מה חשוב?", ["Seeing the point of our work", "The salary", "The title", "The office"], ["לראות את הטעם בעבודה", "המשכורת", "התואר", "המשרד"], "נאמר 'seeing the point'."]],
    ),
    L(
      "As we approach the end of our journey, the train will arrive at the central station in twelve minutes. Please check that you have all your belongings. Passengers continuing to the coast should change trains at platform six. We hope that you enjoyed the trip, and we look forward to welcoming you on board again.",
      "כשאנחנו מתקרבים לסוף המסע, הרכבת תגיע לתחנה המרכזית בעוד שתים עשרה דקות. אנא בדקו שיש לכם את כל חפציכם. נוסעים שממשיכים לחוף צריכים להחליף רכבת ברציף שש. אנו מקווים שנהניתם מהנסיעה, ומצפים לארח אתכם שוב ברכבת.",
      [["When does the train arrive?", "מתי הרכבת מגיעה?", ["In twelve minutes", "In an hour", "Tomorrow", "In two minutes"], ["בעוד שתים עשרה דקות", "בעוד שעה", "מחר", "בעוד שתי דקות"], "נאמר 'twelve minutes'."], ["Where do coast passengers change?", "איפה מחליפים?", ["Platform six", "Platform two", "The exit", "The bus"], ["רציף שש", "רציף שניים", "היציאה", "האוטובוס"], "נאמר 'platform six'."]],
    ),
    L(
      "To close this workshop, I would like to offer a thought about careers. We often imagine them as ladders, with one clear direction upward. But many people find that their path looks more like a winding road, with turns, pauses and surprises. The turns are not failures; they are often where the most interesting learning happens.",
      "לסיום הסדנה הזאת, אני רוצה להציע מחשבה על קריירות. אנחנו מדמיינים אותן לעיתים קרובות כסולמות, עם כיוון ברור אחד כלפי מעלה. אבל אנשים רבים מגלים שהדרך שלהם נראית יותר כמו כביש מתפתל, עם פניות, הפסקות והפתעות. הפניות אינן כישלונות; הן לעיתים קרובות המקום שבו הלמידה המעניינת ביותר קורה.",
      [["How do we often imagine careers?", "איך מדמיינים קריירות?", ["As ladders", "As circles", "As bridges", "As lines"], ["כסולמות", "כמעגלים", "כגשרים", "כקווים"], "נאמר 'as ladders'."], ["What are the turns?", "מהן הפניות?", ["Often where learning happens", "Failures", "Mistakes", "Delays"], ["לעיתים קרובות המקום שבו הלמידה קורה", "כישלונות", "טעויות", "עיכובים"], "נאמר 'where the most interesting learning happens'."]],
    ),
  ],
};
