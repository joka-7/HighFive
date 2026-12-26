// Round 25 of additional Reading and Listening content — B2, batch 3 (25 + 25).
//
// Continues the B2 pools. Same shape as
// the B1 rounds. Themes: society, school and travel. `node scripts/check-curated.mjs B2`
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

export const MORE_READINGS25 = {
  B2: [
    R(
      "The Exchange Student (תלמיד חילופים)",
      "When Lior arrived in a small northern town for a year of study, everything seemed strange: the food, the early dark and even the way people said hello. His host family was patient and invited him to every event. By spring, he realized that he was dreaming in the new language. Leaving was harder than arriving, and he promised to return.",
      "כשליאור הגיע לעיירה צפונית קטנה לשנת לימודים, הכול נראה מוזר: האוכל, החושך המוקדם ואפילו הדרך שבה אנשים אמרו שלום. המשפחה המארחת שלו הייתה סבלנית והזמינה אותו לכל אירוע. עד האביב הוא הבין שהוא חולם בשפה החדשה. לעזוב היה קשה יותר מלהגיע, והוא הבטיח לחזור.",
      [["realize", "verb", "להבין פתאום", "I realized I was late.", "להבין"], ["host", "noun", "מי שמארח אורח", "The host gave us tea.", "מארח"]],
      [["How did Lior feel at first?", "איך ליאור הרגיש בהתחלה?", ["Everything seemed strange", "At home", "Bored", "Angry"], ["הכול נראה מוזר", "בבית", "משועמם", "כועס"], "כתוב 'everything seemed strange'."], ["What happened by spring?", "מה קרה עד האביב?", ["He dreamed in the new language", "He left", "He got sick", "He lost his bag"], ["הוא חלם בשפה החדשה", "הוא עזב", "הוא חלה", "הוא איבד את התיק"], "כתוב 'dreaming in the new language'."]],
    ),
    R(
      "A Train Journey Across the Country (נסיעה ברכבת לרוחב הארץ)",
      "The train leaves at dawn and takes eleven hours to cross the country. Passengers sit by large windows and watch fields, mountains and tiny stations pass by. There is no hurry, no traffic and no need to concentrate on the road. Many travelers say that this slow journey is their favorite part of the trip, not just a way to arrive.",
      "הרכבת יוצאת עם עלות השחר וחוצה את הארץ באחת עשרה שעות. נוסעים יושבים ליד חלונות גדולים וצופים בשדות, הרים ותחנות זעירות חולפים. אין לחץ למהר, אין פקקים ואין צורך להתרכז בכביש. מטיילים רבים אומרים שהנסיעה האיטית הזאת היא החלק האהוב עליהם בטיול, לא רק דרך להגיע.",
      [["dawn", "noun", "תחילת היום כשהשמש עולה", "We left at dawn.", "עלות השחר"], ["passenger", "noun", "מי שנוסע ברכב", "The passengers waited at the station.", "נוסע"]],
      [["How long is the journey?", "כמה זמן נמשכת הנסיעה?", ["Eleven hours", "One hour", "One week", "Two days"], ["אחת עשרה שעות", "שעה", "שבוע", "יומיים"], "כתוב 'eleven hours'."], ["What do travelers like?", "מה מטיילים אוהבים?", ["The slow journey itself", "The speed", "The food", "The tickets"], ["הנסיעה האיטית עצמה", "המהירות", "האוכל", "הכרטיסים"], "כתוב 'favorite part of the trip'."]],
    ),
    R(
      "Speaking Two Languages (מדברים שתי שפות)",
      "Children who grow up with two languages often mix them in one sentence, and parents worry. Experts, however, say that this is normal and even a sign of intelligence. Bilingual children learn to switch quickly between ideas, and later in life they often find it easier to learn a third language. The only requirement is that both languages are used regularly.",
      "ילדים שגדלים עם שתי שפות מערבבים אותן לעיתים קרובות במשפט אחד, וההורים דואגים. אולם מומחים אומרים שזה נורמלי ואפילו סימן לאינטליגנציה. ילדים דוברי שתי שפות לומדים לעבור מהר בין רעיונות, ובהמשך החיים הם מוצאים לעיתים קרובות שקל להם יותר ללמוד שפה שלישית. הדרישה היחידה היא שמשתמשים בשתי השפות באופן קבוע.",
      [["intelligence", "noun", "היכולת להבין ולחשוב", "He showed great intelligence.", "אינטליגנציה"], ["regularly", "adverb", "שוב ושוב בזמנים קבועים", "She exercises regularly.", "באופן קבוע"]],
      [["What do bilingual children do?", "מה ילדים דוברי שתי שפות עושים?", ["Mix languages in a sentence", "Speak only one", "Stay silent", "Forget words"], ["מערבבים שפות במשפט", "מדברים רק אחת", "שותקים", "שוכחים מילים"], "כתוב 'mix them in one sentence'."], ["What is the requirement?", "מהי הדרישה?", ["Use both languages regularly", "Move abroad", "Study alone", "Read all day"], ["להשתמש בשתי השפות באופן קבוע", "לעבור לחו״ל", "ללמוד לבד", "לקרוא כל היום"], "כתוב 'used regularly'."]],
    ),
    R(
      "The Old Market (השוק הישן)",
      "Every Friday, the old market fills with colors and smells. Farmers bring warm bread, olives and fruit, and customers argue cheerfully about prices. The oldest seller, a man of eighty, has been selling spices at the same corner for sixty years. When asked about the secret of his success, he says that he always lets people taste before they buy.",
      "בכל יום שישי השוק הישן מתמלא בצבעים וריחות. חקלאים מביאים לחם חם, זיתים ופירות, והלקוחות מתווכחים בעליזות על מחירים. המוכר הוותיק ביותר, איש בן שמונים, מוכר תבלינים באותה פינה כבר שישים שנה. כששואלים אותו על סוד ההצלחה שלו, הוא אומר שהוא תמיד נותן לאנשים לטעום לפני שהם קונים.",
      [["spice", "noun", "תוספת לאוכל שנותנת טעם חזק", "Pepper is a common spice.", "תבלין"], ["cheerfully", "adverb", "בשמחה", "She greeted us cheerfully.", "בעליזות"]],
      [["How long has the old seller worked there?", "כמה זמן המוכר הוותיק עובד שם?", ["Sixty years", "Six years", "A day", "Two years"], ["שישים שנה", "שש שנים", "יום", "שנתיים"], "כתוב 'sixty years'."], ["What is his secret?", "מהו הסוד שלו?", ["He lets people taste", "He sells cheaply", "He shouts", "He works at night"], ["הוא נותן לאנשים לטעום", "הוא מוכר בזול", "הוא צועק", "הוא עובד בלילה"], "כתוב 'lets people taste'."]],
    ),
    R(
      "Lost in Translation (אבוד בתרגום)",
      "Our guide told us that the sign on the door meant open, but when we entered, the shop was empty and the lights were off. Later, we learned that the word could also mean free time. Translation is full of such traps. A single word may have five meanings, and only the situation tells you which one is right.",
      "המדריך שלנו אמר שהשלט על הדלת פירושו פתוח, אבל כשנכנסנו החנות הייתה ריקה והאורות כבויים. אחר כך למדנו שהמילה יכולה לציין גם זמן פנוי. בתרגום יש הרבה מלכודות כאלה. למילה אחת יכולות להיות חמש משמעויות, ורק המצב אומר איזו נכונה.",
      [["trap", "noun", "דבר שגורם לטעות", "The question was a trap.", "מלכודת"], ["situation", "noun", "מה שקורה עכשיו", "The situation is difficult.", "מצב"]],
      [["What did the sign mean?", "מה השלט אמר?", ["Open, but also free time", "Closed", "Danger", "Welcome"], ["פתוח, אבל גם זמן פנוי", "סגור", "סכנה", "ברוכים הבאים"], "כתוב 'open... free time'."], ["What tells you the right meaning?", "מה מגלה לך מהי המשמעות הנכונה?", ["The situation", "The dictionary", "The color", "The guide"], ["המצב", "המילון", "הצבע", "המדריך"], "כתוב 'only the situation'."]],
    ),
    R(
      "The Student Who Never Gave Up (התלמיד שלא ויתר)",
      "Omri failed his driving test three times. Each time, his friends told him to stop, but he kept practicing on empty roads on Sunday mornings. On the fourth attempt, he stayed calm and passed. Later he said that the test was not about cars; it was about learning to control his fear.",
      "עומרי נכשל במבחן הנהיגה שלוש פעמים. בכל פעם החברים אמרו לו להפסיק, אבל הוא המשיך להתאמן בכבישים ריקים בימי ראשון בבוקר. בניסיון הרביעי הוא נשאר רגוע ועבר. אחר כך אמר שהמבחן לא עסק במכוניות; הוא עסק בלמידה איך לשלוט בפחד שלו.",
      [["attempt", "noun", "ניסיון לעשות משהו", "It was his first attempt.", "ניסיון"], ["calm", "adjective", "שקט ולא לחוץ", "Stay calm.", "רגוע"]],
      [["How many times did he fail?", "כמה פעמים הוא נכשל?", ["Three", "One", "Ten", "Never"], ["שלוש", "אחת", "עשר", "אף פעם"], "כתוב 'three times'."], ["What was the test really about?", "על מה המבחן באמת היה?", ["Controlling fear", "Cars", "Roads", "Rules"], ["שליטה בפחד", "מכוניות", "כבישים", "חוקים"], "כתוב 'control his fear'."]],
    ),
    R(
      "A Home Far from Home (בית רחוק מהבית)",
      "Many people who move abroad say that the hardest part is not the language but the small things: a favorite food that cannot be found, a joke that nobody understands. To cope, some start small groups where newcomers meet once a week to cook, talk and laugh. These gatherings create a new family, even in a foreign city.",
      "אנשים רבים שעוברים לחו״ל אומרים שהחלק הקשה ביותר אינו השפה אלא הדברים הקטנים: אוכל אהוב שאי אפשר למצוא, בדיחה שאף אחד לא מבין. כדי להתמודד, חלקם מקימים קבוצות קטנות שבהן חדשים נפגשים פעם בשבוע כדי לבשל, לדבר ולצחוק. המפגשים האלה יוצרים משפחה חדשה, אפילו בעיר זרה.",
      [["cope", "verb", "להצליח לחיות עם קושי", "She copes well with stress.", "להתמודד"], ["gathering", "noun", "פגישה של אנשים", "There was a family gathering.", "מפגש"]],
      [["What is the hardest part of moving?", "מהו החלק הקשה ביותר במעבר?", ["Small things you miss", "The language", "The weather", "The money"], ["הדברים הקטנים שמתגעגעים אליהם", "השפה", "מזג האוויר", "הכסף"], "כתוב 'the small things'."], ["What do the groups do?", "מה הקבוצות עושות?", ["Cook, talk and laugh", "Study", "Travel", "Sell things"], ["מבשלות, מדברות וצוחקות", "לומדות", "מטיילות", "מוכרות"], "כתוב 'cook, talk and laugh'."]],
    ),
    R(
      "The Power of a Library Card (כוחו של כרטיס ספרייה)",
      "For a few dollars, a library card gives you access to thousands of books, films and even courses. Libraries in many cities also offer free classes in languages, computers and cooking. For people who cannot afford these things, they are a doorway to opportunity. No wonder that the people who use them most often say they changed their lives.",
      "תמורת כמה דולרים כרטיס ספרייה נותן לכם גישה לאלפי ספרים, סרטים ואפילו קורסים. ספריות בערים רבות מציעות גם שיעורים חינם בשפות, במחשבים ובבישול. לאנשים שאין להם כסף לדברים האלה הן פתח להזדמנויות. אין פלא שמי שמשתמשים בהן הכי הרבה אומרים שהן שינו להם את החיים.",
      [["access", "noun", "הזכות להשתמש במשהו", "Students have access to the library.", "גישה"], ["opportunity", "noun", "סיכוי טוב לעשות משהו", "It was a great opportunity.", "הזדמנות"]],
      [["What does a library card give?", "מה כרטיס ספרייה נותן?", ["Access to books, films and courses", "Free food", "A job", "A car"], ["גישה לספרים, סרטים וקורסים", "אוכל חינם", "עבודה", "מכונית"], "כתוב 'access to thousands of books'."], ["What do libraries offer in many cities?", "מה ספריות מציעות בערים רבות?", ["Free classes", "Free houses", "Free money", "Free trips"], ["שיעורים חינם", "בתים חינם", "כסף חינם", "טיולים חינם"], "כתוב 'free classes'."]],
    ),
    R(
      "A Strange Law (חוק מוזר)",
      "In one small town, there is an old law that forbids singing in the street after ten o'clock at night. Nobody remembers why it was written, and the police have never punished anyone for it. Every year, the mayor proposes to remove it, and every year, the citizens vote to keep it. They say that it makes the town special.",
      "בעיר קטנה אחת יש חוק ישן שאוסר לשיר ברחוב אחרי עשר בלילה. אף אחד לא זוכר למה הוא נכתב, והמשטרה מעולם לא הענישה אף אחד בגללו. בכל שנה ראש העיר מציע לבטל אותו, ובכל שנה התושבים מצביעים לשמור עליו. הם אומרים שהוא הופך את העיר למיוחדת.",
      [["forbid", "verb", "לא לתת לעשות", "The law forbids parking here.", "לאסור"], ["vote", "verb", "לבחור בהצבעה", "We voted for the plan.", "להצביע"]],
      [["What does the law forbid?", "מה החוק אוסר?", ["Singing in the street after ten", "Walking", "Driving", "Reading"], ["לשיר ברחוב אחרי עשר", "ללכת", "לנהוג", "לקרוא"], "כתוב 'forbids singing in the street'."], ["What do the citizens do each year?", "מה התושבים עושים בכל שנה?", ["Vote to keep the law", "Remove the law", "Sing", "Leave town"], ["מצביעים לשמור על החוק", "מבטלים את החוק", "שרים", "עוזבים את העיר"], "כתוב 'vote to keep it'."]],
    ),
    R(
      "Studying Abroad (לומדים בחו״ל)",
      "Studying abroad can be exciting and lonely at the same time. Students must handle a new language, new rules and a very different climate. Universities now organize meetings for newcomers, with local students who act as guides. Many foreign students say that these friendships were the most valuable thing they took home.",
      "ללמוד בחו״ל יכול להיות מרגש ובודד בו בזמן. סטודנטים צריכים להתמודד עם שפה חדשה, חוקים חדשים ואקלים שונה מאוד. אוניברסיטאות מארגנות עכשיו מפגשים לחדשים, עם סטודנטים מקומיים שמשמשים מדריכים. סטודנטים זרים רבים אומרים שהחברויות האלה היו הדבר היקר ביותר שלקחו הביתה.",
      [["climate", "noun", "מזג האוויר הרגיל באזור", "The climate here is warm.", "אקלים"], ["handle", "verb", "להתמודד עם משהו", "She can handle difficult tasks.", "להתמודד"]],
      [["How can studying abroad feel?", "איזו הרגשה יכולים לעורר לימודים בחו״ל?", ["Exciting and lonely", "Boring", "Easy", "Cheap"], ["מרגש ובודד", "משעמם", "קל", "זול"], "כתוב 'exciting and lonely'."], ["What do local students do?", "מה סטודנטים מקומיים עושים?", ["Act as guides", "Teach", "Sell books", "Cook"], ["משמשים מדריכים", "מלמדים", "מוכרים ספרים", "מבשלים"], "כתוב 'act as guides'."]],
    ),
    R(
      "The Art of Giving Directions (האמנות של מתן הוראות הגעה)",
      "Some people can explain the way to a place so clearly that you arrive without a map. They mention landmarks, such as a red building or a large tree, instead of using only distances. Experts say that this works better because human memory is visual. Next time you give directions, try to describe what the traveler will see.",
      "יש אנשים שיכולים להסביר את הדרך למקום כל כך ברור שמגיעים בלי מפה. הם מזכירים ציוני דרך, כמו בניין אדום או עץ גדול, במקום להשתמש רק במרחקים. מומחים אומרים שזה עובד טוב יותר כי הזיכרון האנושי חזותי. בפעם הבאה שאתם נותנים הוראות הגעה, נסו לתאר מה הנוסע יראה.",
      [["landmark", "noun", "דבר גדול שאפשר לזהות", "The tower is a famous landmark.", "ציון דרך"], ["visual", "adjective", "קשור לראייה", "The film has beautiful visual effects.", "חזותי"]],
      [["What do good guides mention?", "מה מדריכים טובים מזכירים?", ["Landmarks", "Prices", "Names", "Colors only"], ["ציוני דרך", "מחירים", "שמות", "צבעים בלבד"], "כתוב 'mention landmarks'."], ["Why does this work better?", "למה זה עובד טוב יותר?", ["Memory is visual", "People are lazy", "Maps are bad", "Roads change"], ["הזיכרון חזותי", "אנשים עצלנים", "מפות גרועות", "כבישים משתנים"], "כתוב 'human memory is visual'."]],
    ),
    R(
      "A Teacher's Surprise (הפתעה של מורה)",
      "On the last day of the year, the teacher asked each student to write something kind about a classmate. She collected the papers, and over the summer, she mailed each child a letter with the words of the others. Years later, one former student told her that he still kept the letter in his wallet.",
      "ביום האחרון של השנה המורה ביקשה מכל תלמיד לכתוב משהו טוב על חבר לכיתה. היא אספה את הדפים, ובמהלך הקיץ שלחה לכל ילד מכתב עם דברי האחרים. שנים אחר כך תלמיד לשעבר סיפר לה שהוא עדיין שומר את המכתב בארנק.",
      [["classmate", "noun", "ילד בכיתה שלך", "My classmate lent me a pen.", "חבר לכיתה"], ["wallet", "noun", "ארנק קטן לכסף", "He took money from his wallet.", "ארנק"]],
      [["What did the teacher ask the students to do?", "מה המורה ביקשה מהתלמידים?", ["Write something kind", "Draw", "Sing", "Run"], ["לכתוב משהו טוב", "לצייר", "לשיר", "לרוץ"], "כתוב 'write something kind'."], ["Where did one student keep the letter?", "איפה תלמיד אחד שמר את המכתב?", ["In his wallet", "In a box", "At home", "In school"], ["בארנק", "בקופסה", "בבית", "בבית הספר"], "כתוב 'in his wallet'."]],
    ),
    R(
      "Why Cities Are Growing (למה ערים גדלות)",
      "Every year, millions of people leave villages and move to cities, hoping for better jobs and schools. Cities offer opportunities, but they also create problems: expensive housing, heavy traffic and pollution. Planners now try to build neighborhoods where people can live, work and shop within walking distance of each other.",
      "בכל שנה מיליוני אנשים עוזבים כפרים ועוברים לערים, בתקווה למשרות טובות יותר ולבתי ספר טובים יותר. ערים מציעות הזדמנויות, אבל הן גם יוצרות בעיות: דיור יקר, תנועה כבדה וזיהום. מתכננים מנסים עכשיו לבנות שכונות שבהן אפשר לגור, לעבוד ולקנות במרחק הליכה אחד מהשני.",
      [["housing", "noun", "בתים ודירות לגור בהם", "Housing is expensive here.", "דיור"], ["pollution", "noun", "לכלוך באוויר או במים", "Pollution harms fish.", "זיהום"]],
      [["Why do people move to cities?", "למה אנשים עוברים לערים?", ["For better jobs and schools", "For the weather", "For quiet", "For the sea"], ["למשרות ובתי ספר טובים יותר", "בגלל מזג האוויר", "בשביל שקט", "בגלל הים"], "כתוב 'better jobs and schools'."], ["What do planners want to build?", "מה מתכננים רוצים לבנות?", ["Walkable neighborhoods", "Higher towers", "Wider roads", "More airports"], ["שכונות שנוח ללכת בהן ברגל", "מגדלים גבוהים יותר", "כבישים רחבים יותר", "עוד שדות תעופה"], "כתוב 'within walking distance'."]],
    ),
    R(
      "A Lesson from the Mountains (שיעור מההרים)",
      "Guides who lead groups in the mountains often say the same thing: the summit is optional, but the return is mandatory. They teach hikers to turn back when the weather changes, even if the top is only an hour away. A hundred climbers can reach the summit, but only the wise ones come home safely every time.",
      "מדריכים שמובילים קבוצות בהרים אומרים לעיתים קרובות אותו דבר: הפסגה היא רשות, אבל החזרה היא חובה. הם מלמדים מטיילים לחזור כשמזג האוויר משתנה, גם אם הפסגה במרחק שעה בלבד. מאה מטפסים יכולים להגיע לפסגה, אבל רק החכמים חוזרים הביתה בשלום בכל פעם.",
      [["summit", "noun", "הנקודה הגבוהה ביותר של הר", "They reached the summit.", "פסגה"], ["mandatory", "adjective", "חובה", "School is mandatory.", "חובה"]],
      [["What is optional, say guides?", "מה הוא רשות לדברי המדריכים?", ["The summit", "The return", "The food", "The map"], ["הפסגה", "החזרה", "האוכל", "המפה"], "כתוב 'the summit is optional'."], ["When should hikers turn back?", "מתי מטיילים צריכים לחזור?", ["When the weather changes", "At noon", "When tired", "Never"], ["כשמזג האוויר משתנה", "בצהריים", "כשעייפים", "אף פעם"], "כתוב 'turn back when the weather changes'."]],
    ),
    R(
      "Making Friends as an Adult (מוצאים חברים כמבוגרים)",
      "Making friends is easy at school, where you see the same people every day. As adults, we need to create the chance deliberately. Joining a class, a team or a volunteer group gives you regular meetings with others who share your interests. It may take months, but a friendship usually grows from repeated, small contacts.",
      "ליצור חברים קל בבית הספר, שבו רואים את אותם אנשים כל יום. כמבוגרים אנחנו צריכים ליצור את ההזדמנות בכוונה. הצטרפות לחוג, לקבוצה או לקבוצת מתנדבים נותנת מפגשים קבועים עם אחרים שחולקים את תחומי העניין שלכם. זה עשוי לקחת חודשים, אבל חברות בדרך כלל גדלה ממגעים קטנים וחוזרים.",
      [["deliberately", "adverb", "בכוונה", "He broke it deliberately.", "בכוונה"], ["interest", "noun", "דבר שאוהבים לעשות", "Music is my main interest.", "תחום עניין"]],
      [["Why is it easy at school?", "למה זה קל בבית ספר?", ["You see the same people daily", "Teachers help", "Classes are short", "It is free"], ["רואים את אותם אנשים כל יום", "מורים עוזרים", "השיעורים קצרים", "זה חינם"], "כתוב 'see the same people every day'."], ["How does friendship grow?", "איך חברות גדלה?", ["From small, repeated contacts", "From money", "From gifts", "From luck only"], ["ממגעים קטנים וחוזרים", "מכסף", "ממתנות", "ממזל בלבד"], "כתוב 'repeated, small contacts'."]],
    ),
    R(
      "The Invention of the Bicycle (המצאת האופניים)",
      "The first bicycle had no pedals. Riders pushed the ground with their feet, like children on a scooter. Pedals were added decades later, and then came the chain, which made bicycles fast and safe. Today, there are more than a billion bicycles in the world, and the basic design has hardly changed in a hundred years.",
      "לאופניים הראשונים לא היו דוושות. הרוכבים דחפו את הקרקע ברגליים, כמו ילדים על קורקינט. דוושות נוספו עשרות שנים אחר כך, ואז באה השרשרת, שהפכה את האופניים למהירים ובטוחים. כיום יש יותר ממיליארד אופניים בעולם, והעיצוב הבסיסי כמעט לא השתנה במאה שנה.",
      [["pedal", "noun", "חלק שדוחפים ברגל", "He pushed the pedal.", "דוושה"], ["design", "noun", "הצורה של דבר", "I like the design of this chair.", "עיצוב"]],
      [["What did the first bicycle not have?", "מה לא היה לאופניים הראשונים?", ["Pedals", "Wheels", "A seat", "A frame"], ["דוושות", "גלגלים", "מושב", "שלד"], "כתוב 'no pedals'."], ["What made bicycles fast and safe?", "מה הפך את האופניים למהירים ובטוחים?", ["The chain", "The bell", "The color", "The basket"], ["השרשרת", "הפעמון", "הצבע", "הסל"], "כתוב 'the chain'."]],
    ),
    R(
      "A Volunteer's Diary (יומנו של מתנדב)",
      "On my first day at the shelter, I was nervous and did not know where to stand. A woman handed me a broom and said that every big change starts with sweeping a floor. By the end of the week, I knew the names of all the dogs. I came to give my time, but I received much more than I gave.",
      "ביום הראשון שלי במקלט הייתי לחוץ ולא ידעתי איפה לעמוד. אישה הושיטה לי מטאטא ואמרה שכל שינוי גדול מתחיל בטאטוא רצפה. עד סוף השבוע ידעתי את השמות של כל הכלבים. באתי לתת מזמני, אבל קיבלתי הרבה יותר ממה שנתתי.",
      [["nervous", "adjective", "קצת מפחד לפני משהו", "I felt nervous before the exam.", "לחוץ"], ["broom", "noun", "מטאטא ארוך לניקוי", "She cleaned the floor with a broom.", "מטאטא"]],
      [["What did the woman give him?", "מה האישה נתנה לו?", ["A broom", "A dog", "A book", "A cake"], ["מטאטא", "כלב", "ספר", "עוגה"], "כתוב 'handed me a broom'."], ["What did he receive?", "מה הוא קיבל?", ["More than he gave", "Money", "A job", "A gift"], ["יותר ממה שנתן", "כסף", "עבודה", "מתנה"], "כתוב 'much more than I gave'."]],
    ),
    R(
      "The Teacher Who Became a Farmer (המורה שהפכה לחקלאית)",
      "After twenty years in a classroom, Nira decided that she wanted to grow food. She bought a small piece of land and learned from books, neighbors and many mistakes. The first harvest was tiny, but the carrots tasted wonderful. She says she misses her students, but that every season teaches her patience, which was also the hardest thing she taught.",
      "אחרי עשרים שנה בכיתה נירה החליטה שהיא רוצה לגדל אוכל. היא קנתה חלקת אדמה קטנה ולמדה מספרים, משכנים ומהרבה טעויות. היבול הראשון היה זעיר, אבל הגזרים היו טעימים להפליא. היא אומרת שהיא מתגעגעת לתלמידים שלה, אבל שכל עונה מלמדת אותה סבלנות, שגם הייתה הדבר הקשה ביותר שלימדה.",
      [["harvest", "noun", "מה שאוספים מהשדה", "The harvest was good this year.", "יבול"], ["patience", "noun", "היכולת לחכות בשקט", "Teaching needs patience.", "סבלנות"]],
      [["How long was she a teacher?", "כמה זמן היא הייתה מורה?", ["Twenty years", "Two years", "Five years", "A month"], ["עשרים שנה", "שנתיים", "חמש שנים", "חודש"], "כתוב 'twenty years'."], ["What does each season teach her?", "מה כל עונה מלמדת אותה?", ["Patience", "Math", "Cooking", "Singing"], ["סבלנות", "חשבון", "בישול", "שירה"], "כתוב 'patience'."]],
    ),
    R(
      "A Quiet Hotel by the Sea (מלון שקט ליד הים)",
      "The hotel has no television and no swimming pool. Guests receive a key, a map of the coast and a simple breakfast. Despite this, it is fully booked months in advance. The owner explains that many travelers are tired of noise and only want a clean room, a good bed and the sound of waves outside the window.",
      "במלון אין טלוויזיה ואין בריכה. האורחים מקבלים מפתח, מפה של החוף וארוחת בוקר פשוטה. למרות זאת, הוא תפוס לגמרי חודשים מראש. הבעלים מסביר שמטיילים רבים עייפים מרעש ורוצים רק חדר נקי, מיטה טובה וקול גלים מחוץ לחלון.",
      [["booked", "adjective", "שמור מראש", "The hotel is fully booked.", "תפוס"], ["coast", "noun", "אזור שליד הים", "We drove along the coast.", "חוף"]],
      [["What does the hotel not have?", "מה אין במלון?", ["A television", "A bed", "A key", "A breakfast"], ["טלוויזיה", "מיטה", "מפתח", "ארוחת בוקר"], "כתוב 'no television'."], ["Why do travelers like it?", "למה מטיילים אוהבים אותו?", ["It is quiet", "It is cheap", "It is big", "It is old"], ["הוא שקט", "הוא זול", "הוא גדול", "הוא ישן"], "כתוב 'tired of noise'."]],
    ),
    R(
      "Customs Around the World (מנהגים ברחבי העולם)",
      "In some countries, it is polite to take off your shoes before entering a home. In others, it is rude to finish all the food on your plate. A traveler who learns a few local customs before the trip will usually be welcomed more warmly. Respecting small rules shows respect for the people who live there.",
      "במדינות מסוימות מנומס להוריד נעליים לפני כניסה לבית. באחרות גס לסיים את כל האוכל שבצלחת. מטייל שלומד כמה מנהגים מקומיים לפני הנסיעה יתקבל בדרך כלל בחום רב יותר. כיבוד כללים קטנים מראה כבוד לאנשים שגרים שם.",
      [["custom", "noun", "הרגל של קבוצת אנשים", "It is a local custom.", "מנהג"], ["rude", "adjective", "לא מנומס", "It is rude to shout.", "גס"]],
      [["What is polite in some countries?", "מה מנומס במדינות מסוימות?", ["Taking off your shoes", "Wearing hats", "Shouting", "Being late"], ["להוריד נעליים", "לחבוש כובעים", "לצעוק", "לאחר"], "כתוב 'take off your shoes'."], ["What does respecting rules show?", "מה כיבוד כללים מראה?", ["Respect for the people", "Fear", "Money", "Age"], ["כבוד לאנשים", "פחד", "כסף", "גיל"], "כתוב 'respect for the people'."]],
    ),
    R(
      "The Boy Who Collected Words (הילד שאסף מילים)",
      "As a child, Eli wrote every new word he heard in a small notebook. He loved the sound of long words and the way a single word could change a sentence. Years later, he became a translator, and the old notebook still sits on his desk. He says that a good vocabulary is not a list but a collection of stories.",
      "כילד אלי רשם כל מילה חדשה ששמע במחברת קטנה. הוא אהב את הצליל של מילים ארוכות ואת הדרך שבה מילה אחת יכולה לשנות משפט. שנים אחר כך הוא הפך למתרגם, והמחברת הישנה עדיין יושבת על שולחנו. הוא אומר שאוצר מילים טוב הוא לא רשימה אלא אוסף של סיפורים.",
      [["translator", "noun", "מי שמתרגם משפה לשפה", "The translator worked for hours.", "מתרגם"], ["vocabulary", "noun", "כל המילים שאדם יודע", "She has a rich vocabulary.", "אוצר מילים"]],
      [["What did Eli write as a child?", "מה אלי כתב כילד?", ["New words", "Letters", "Songs", "Poems"], ["מילים חדשות", "מכתבים", "שירים", "שירה"], "כתוב 'every new word he heard'."], ["What is a good vocabulary?", "מהו אוצר מילים טוב?", ["A collection of stories", "A list", "A book", "A game"], ["אוסף של סיפורים", "רשימה", "ספר", "משחק"], "כתוב 'a collection of stories'."]],
    ),
    R(
      "What Makes a Good City? (מה הופך עיר לטובה?)",
      "Ask ten people what makes a city good, and you will receive ten answers. Some mention safety, others cheap transportation or green spaces. But experts say that the most successful cities share one quality: they make it easy for ordinary people to meet one another, in parks, markets and squares, without spending money.",
      "שאלו עשרה אנשים מה הופך עיר לטובה ותקבלו עשר תשובות. חלקם יזכירו ביטחון, אחרים תחבורה זולה או מרחבים ירוקים. אבל מומחים אומרים שהערים המצליחות ביותר חולקות תכונה אחת: הן מקלות על אנשים רגילים להיפגש, בפארקים, בשווקים ובכיכרות, בלי להוציא כסף.",
      [["quality", "noun", "תכונה של דבר", "Honesty is a good quality.", "תכונה"], ["transportation", "noun", "דרך לנסוע", "Public transportation is cheap here.", "תחבורה"]],
      [["What do successful cities share?", "מה ערים מצליחות חולקות?", ["It is easy for people to meet", "Tall buildings", "Low taxes", "Big roads"], ["קל לאנשים להיפגש", "בניינים גבוהים", "מסים נמוכים", "כבישים גדולים"], "כתוב 'easy for ordinary people to meet'."], ["Where do people meet?", "איפה אנשים נפגשים?", ["In parks, markets and squares", "In banks", "In cars", "In offices"], ["בפארקים, בשווקים ובכיכרות", "בבנקים", "במכוניות", "במשרדים"], "כתוב 'parks, markets and squares'."]],
    ),
    R(
      "The Postman's Last Round (הסיבוב האחרון של הדוור)",
      "After forty years, the postman of the village delivered his final letter. People came out of their houses to shake his hand, and children gave him drawings. He knew every dog by name and every family by their handwriting. When asked what he would do now, he smiled and said that he would finally read all the letters he had carried.",
      "אחרי ארבעים שנה דוור הכפר מסר את המכתב האחרון שלו. אנשים יצאו מהבתים כדי ללחוץ את ידו, וילדים נתנו לו ציורים. הוא הכיר כל כלב בשמו וכל משפחה לפי כתב היד שלה. כששאלו אותו מה יעשה עכשיו, הוא חייך ואמר שסוף סוף יקרא את כל המכתבים שנשא.",
      [["deliver", "verb", "להביא משהו לאדם", "He delivered the package.", "למסור"], ["handwriting", "noun", "הדרך שבה אדם כותב ביד", "Her handwriting is neat.", "כתב יד"]],
      [["How long was he a postman?", "כמה זמן הוא היה דוור?", ["Forty years", "Four years", "Fourteen years", "A month"], ["ארבעים שנה", "ארבע שנים", "ארבע עשרה שנה", "חודש"], "כתוב 'forty years'."], ["What did he know?", "מה הוא הכיר?", ["Every dog by name", "Every road", "Every tree", "Every book"], ["כל כלב בשמו", "כל כביש", "כל עץ", "כל ספר"], "כתוב 'every dog by name'."]],
    ),
    R(
      "Safe Travel Tips (עצות לנסיעה בטוחה)",
      "Before you travel, make copies of your passport and keep them separate from the original. Tell a friend where you will be, and check if you need any vaccinations. Carry only a small amount of cash, and use a bag that closes tightly. These simple steps take little time, yet they prevent most common problems.",
      "לפני שנוסעים, עשו עותקים של הדרכון ושמרו אותם בנפרד מהמקור. ספרו לחבר איפה תהיו, ובדקו אם אתם צריכים חיסונים. שאו רק סכום קטן במזומן והשתמשו בתיק שנסגר היטב. הצעדים הפשוטים האלה לוקחים מעט זמן, ובכל זאת מונעים את רוב הבעיות הנפוצות.",
      [["vaccination", "noun", "זריקה שמגנה ממחלה", "He had a vaccination.", "חיסון"], ["prevent", "verb", "למנוע שמשהו יקרה", "Seat belts prevent injuries.", "למנוע"]],
      [["What should you copy?", "מה כדאי להעתיק?", ["Your passport", "Your map", "Your ticket only", "Your phone"], ["את הדרכון", "את המפה", "את הכרטיס בלבד", "את הטלפון"], "כתוב 'copies of your passport'."], ["How much cash should you carry?", "כמה מזומן כדאי לשאת?", ["A small amount", "A lot", "None", "All you have"], ["סכום קטן", "הרבה", "כלום", "כל מה שיש"], "כתוב 'a small amount of cash'."]],
    ),
  ],
};

export const MORE_LISTENINGS25 = {
  B2: [
    L(
      "Welcome aboard flight two-one-four to the capital. Our flying time today is about three hours, and we expect a smooth flight. Please keep your seat belts fastened while the sign is on. A meal will be served shortly after takeoff, and if you have any special needs, please tell a member of the crew.",
      "ברוכים הבאים על סיפון טיסה שתיים-אחת-ארבע לבירה. זמן הטיסה שלנו היום הוא כשלוש שעות, ואנו מצפים לטיסה חלקה. אנא השאירו את חגורות הבטיחות קשורות כל עוד השלט דולק. ארוחה תוגש זמן קצר אחרי ההמראה, ואם יש לכם צרכים מיוחדים, אנא פנו לאחד מאנשי הצוות.",
      [["How long is the flight?", "כמה זמן הטיסה?", ["About three hours", "One hour", "Ten hours", "Thirty minutes"], ["כשלוש שעות", "שעה", "עשר שעות", "שלושים דקות"], "נאמר 'about three hours'."], ["When will the meal be served?", "מתי תוגש הארוחה?", ["Shortly after takeoff", "Before boarding", "At landing", "Never"], ["זמן קצר אחרי ההמראה", "לפני העלייה", "בנחיתה", "אף פעם"], "נאמר 'shortly after takeoff'."]],
    ),
    L(
      "I moved to this country five years ago, and I still remember my first week. I could not read the signs, so I bought the wrong train ticket twice. A kind old man noticed my confusion and drew me a small map on a napkin. I kept it, and I still look at it whenever I feel lost.",
      "עברתי למדינה הזאת לפני חמש שנים, ואני עדיין זוכר את השבוע הראשון שלי. לא הצלחתי לקרוא את השלטים, אז קניתי כרטיס רכבת לא נכון פעמיים. איש זקן אדיב שם לב לבלבול שלי וצייר לי מפה קטנה על מפית. שמרתי אותה, ואני עדיין מסתכל עליה בכל פעם שאני מרגיש אבוד.",
      [["How long ago did he move?", "לפני כמה זמן הוא עבר?", ["Five years", "Five days", "One year", "Ten years"], ["חמש שנים", "חמישה ימים", "שנה", "עשר שנים"], "נאמר 'five years ago'."], ["What did the old man draw?", "מה הזקן צייר?", ["A small map", "A picture", "A ticket", "A sign"], ["מפה קטנה", "תמונה", "כרטיס", "שלט"], "נאמר 'a small map on a napkin'."]],
    ),
    L(
      "The museum offers a special tour for families this Sunday. Children will learn about ancient tools by making their own, and parents can watch a short film in the next room. The tour lasts ninety minutes and costs ten dollars per family. Places are limited, so please reserve your spot online.",
      "המוזיאון מציע סיור מיוחד למשפחות ביום ראשון הקרוב. ילדים ילמדו על כלים עתיקים על ידי הכנת כלים משלהם, והורים יכולים לצפות בסרט קצר בחדר הסמוך. הסיור נמשך תשעים דקות ועולה עשרה דולר למשפחה. המקומות מוגבלים, ולכן אנא שריינו מקום באינטרנט.",
      [["How long is the tour?", "כמה זמן נמשך הסיור?", ["Ninety minutes", "Nine hours", "One day", "Ten minutes"], ["תשעים דקות", "תשע שעות", "יום", "עשר דקות"], "נאמר 'ninety minutes'."], ["How should you reserve?", "איך לשריין מקום?", ["Online", "By mail", "In person", "By phone only"], ["באינטרנט", "בדואר", "באופן אישי", "בטלפון בלבד"], "נאמר 'reserve your spot online'."]],
    ),
    L(
      "If you want to learn a language quickly, speak it from the first day, even if you make many mistakes. Do not wait until you feel ready, because that day never comes. Find someone to practice with, listen to songs and try to think in the new language while you walk to work.",
      "אם אתם רוצים ללמוד שפה מהר, דברו בה מהיום הראשון, גם אם אתם עושים הרבה טעויות. אל תחכו עד שתרגישו מוכנים, כי היום הזה לא מגיע. מצאו מישהו להתאמן איתו, האזינו לשירים ונסו לחשוב בשפה החדשה בזמן שאתם הולכים לעבודה.",
      [["When should you start speaking?", "מתי כדאי להתחיל לדבר?", ["From the first day", "After a year", "When ready", "Never"], ["מהיום הראשון", "אחרי שנה", "כשמוכנים", "אף פעם"], "נאמר 'from the first day'."], ["What can you do while walking?", "מה אפשר לעשות בזמן הליכה?", ["Think in the new language", "Sleep", "Write", "Read"], ["לחשוב בשפה החדשה", "לישון", "לכתוב", "לקרוא"], "נאמר 'think in the new language'."]],
    ),
    L(
      "My teacher once told me a story about a student who walked ten kilometers to school every day. When asked why he did not complain, the boy said that he used the time to think. Years later, that boy became a scientist. I often remember this when I complain about a short bus ride.",
      "המורה שלי סיפרה לי פעם סיפור על תלמיד שהלך עשרה קילומטרים לבית הספר כל יום. כששאלו אותו למה הוא לא מתלונן, הילד אמר שהוא משתמש בזמן כדי לחשוב. שנים אחר כך הילד הפך למדען. אני נזכר בזה לעיתים קרובות כשאני מתלונן על נסיעת אוטובוס קצרה.",
      [["How far did the boy walk?", "איזה מרחק הלך הילד?", ["Ten kilometers", "One kilometer", "A hundred meters", "Fifty kilometers"], ["עשרה קילומטרים", "קילומטר", "מאה מטרים", "חמישים קילומטר"], "נאמר 'ten kilometers'."], ["What did he become?", "מה הוא הפך להיות?", ["A scientist", "A teacher", "A driver", "A doctor"], ["מדען", "מורה", "נהג", "רופא"], "נאמר 'a scientist'."]],
    ),
    L(
      "Passengers for the night bus to the coast should go to platform six. The bus will leave at eleven-thirty, not at eleven as printed on the ticket. We are sorry for the confusion. Please keep your tickets ready, and remember that large bags must be placed in the luggage compartment.",
      "נוסעים לאוטובוס הלילה לחוף מתבקשים ללכת לרציף שש. האוטובוס יצא באחת עשרה וחצי ולא באחת עשרה כפי שמודפס על הכרטיס. אנו מצטערים על הבלבול. אנא החזיקו את הכרטיסים מוכנים, וזכרו שתיקים גדולים חייבים להיות בתא המטען.",
      [["Where should passengers go?", "לאן הנוסעים צריכים ללכת?", ["Platform six", "Platform one", "The exit", "The shop"], ["רציף שש", "רציף אחד", "היציאה", "החנות"], "נאמר 'platform six'."], ["Where do large bags go?", "איפה שמים תיקים גדולים?", ["The luggage compartment", "The seat", "The platform", "Home"], ["תא המטען", "המושב", "הרציף", "הביתה"], "נאמר 'luggage compartment'."]],
    ),
    L(
      "In my country, it is normal to arrive late to a party. If the invitation says eight o'clock, guests may come at nine. When I went abroad, I arrived an hour late for a dinner, and the host was already worried. Since then, I always ask what the local custom is before I accept an invitation.",
      "במדינה שלי נורמלי להגיע באיחור למסיבה. אם בהזמנה כתוב שמונה, אורחים עשויים להגיע בתשע. כשנסעתי לחו״ל הגעתי שעה באיחור לארוחת ערב, והמארח כבר דאג. מאז אני תמיד שואל מהו המנהג המקומי לפני שאני מקבל הזמנה.",
      [["What is normal in his country?", "מה נורמלי במדינה שלו?", ["Arriving late to a party", "Arriving early", "Not going", "Bringing food"], ["להגיע באיחור למסיבה", "להגיע מוקדם", "לא ללכת", "להביא אוכל"], "נאמר 'arrive late to a party'."], ["What does he do now?", "מה הוא עושה עכשיו?", ["Asks about the local custom", "Stays home", "Comes early", "Calls the host"], ["שואל על המנהג המקומי", "נשאר בבית", "בא מוקדם", "מתקשר למארח"], "נאמר 'ask what the local custom is'."]],
    ),
    L(
      "Good afternoon, students. This week, the library will be open until midnight to help you prepare for exams. Coffee will be available on the first floor, and a quiet room is reserved for group study on the second. Please remember to clean your table before leaving, and do not forget to turn off your phones.",
      "צהריים טובים, תלמידים. השבוע הספרייה תהיה פתוחה עד חצות כדי לעזור לכם להתכונן למבחנים. קפה יהיה זמין בקומה הראשונה, וחדר שקט שמור ללימוד קבוצתי בקומה השנייה. אנא זכרו לנקות את השולחן לפני שאתם עוזבים, ואל תשכחו לכבות את הטלפונים.",
      [["Until when is the library open?", "עד מתי הספרייה פתוחה?", ["Midnight", "Noon", "Nine", "Three"], ["חצות", "צהריים", "תשע", "שלוש"], "נאמר 'until midnight'."], ["Where is coffee available?", "איפה קפה זמין?", ["On the first floor", "Upstairs", "Outside", "In the hall"], ["בקומה הראשונה", "למעלה", "בחוץ", "באולם"], "נאמר 'first floor'."]],
    ),
    L(
      "When I started my first job in a foreign country, my boss invited me to lunch. I thought it was just a polite gesture, but she wanted to hear about my culture. We talked for two hours, and I realized how much I could share. That lunch turned a stranger into a friend and a place into a home.",
      "כשהתחלתי את העבודה הראשונה שלי במדינה זרה, הבוסית שלי הזמינה אותי לארוחת צהריים. חשבתי שזו רק מחווה מנומסת, אבל היא רצתה לשמוע על התרבות שלי. דיברנו שעתיים, והבנתי כמה אני יכול לשתף. הארוחה הזאת הפכה זרה לחברה ומקום לבית.",
      [["Who invited him to lunch?", "מי הזמין אותו לארוחת צהריים?", ["His boss", "A friend", "His mother", "A teacher"], ["הבוסית שלו", "חבר", "אמא שלו", "מורה"], "נאמר 'my boss invited me'."], ["How long did they talk?", "כמה זמן הם דיברו?", ["Two hours", "Ten minutes", "A day", "A minute"], ["שעתיים", "עשר דקות", "יום", "דקה"], "נאמר 'two hours'."]],
    ),
    L(
      "Our city has decided to build a new bridge across the river. Construction will begin in March and last two years. During that time, the old bridge will stay open, but only for pedestrians and bicycles. Buses will take a longer route, so please plan your trip carefully.",
      "העיר שלנו החליטה לבנות גשר חדש מעל הנהר. הבנייה תתחיל במרץ ותימשך שנתיים. בזמן הזה הגשר הישן יישאר פתוח, אבל רק להולכי רגל ולאופניים. אוטובוסים ייסעו בדרך ארוכה יותר, ולכן אנא תכננו את הנסיעה בקפידה.",
      [["How long will the construction last?", "כמה זמן הבנייה תימשך?", ["Two years", "Two weeks", "Ten years", "A month"], ["שנתיים", "שבועיים", "עשר שנים", "חודש"], "נאמר 'last two years'."], ["Who can use the old bridge?", "מי יכול להשתמש בגשר הישן?", ["Pedestrians and bicycles", "Cars", "Buses", "Trains"], ["הולכי רגל ואופניים", "מכוניות", "אוטובוסים", "רכבות"], "נאמר 'only for pedestrians and bicycles'."]],
    ),
    L(
      "I grew up in a house where we spoke three languages: my mother used one, my father another, and we children mixed them. At school, I learned a fourth. For years, I thought it was normal. Only when I met friends who spoke only one language did I realize how lucky I was.",
      "גדלתי בבית שבו דיברו שלוש שפות: אמא שלי השתמשה באחת, אבא באחרת, ואנחנו הילדים ערבבנו אותן. בבית הספר למדתי רביעית. שנים חשבתי שזה נורמלי. רק כשפגשתי חברים שדיברו רק שפה אחת הבנתי כמה מזל היה לי.",
      [["How many languages were spoken at home?", "כמה שפות דיברו בבית?", ["Three", "One", "Five", "Two"], ["שלוש", "אחת", "חמש", "שתיים"], "נאמר 'three languages'."], ["When did he realize he was lucky?", "מתי הוא הבין שהיה לו מזל?", ["When he met monolingual friends", "At school", "At work", "As a child"], ["כשפגש חברים דוברי שפה אחת", "בבית הספר", "בעבודה", "כילד"], "נאמר 'spoke only one language'."]],
    ),
    L(
      "Today, I want to introduce you to the idea of slow travel. Instead of visiting ten cities in ten days, you stay in one place for a week and live like a local. You shop in the market, talk to neighbors and walk without a plan. You see less, but you understand much more.",
      "היום אני רוצה להציג לכם את הרעיון של טיול איטי. במקום לבקר בעשר ערים בעשרה ימים, נשארים במקום אחד שבוע וחיים כמו מקומיים. קונים בשוק, מדברים עם שכנים והולכים בלי תוכנית. רואים פחות, אבל מבינים הרבה יותר.",
      [["What is slow travel?", "מהו טיול איטי?", ["Staying in one place for a week", "Visiting ten cities", "Traveling by boat", "Traveling at night"], ["להישאר במקום אחד שבוע", "לבקר בעשר ערים", "לנסוע בסירה", "לנסוע בלילה"], "נאמר 'stay in one place for a week'."], ["What do you gain?", "מה מרוויחים?", ["Understanding", "Money", "Speed", "Photographs"], ["הבנה", "כסף", "מהירות", "תצלומים"], "נאמר 'understand much more'."]],
    ),
    L(
      "The festival begins on Friday evening with a parade through the old town. There will be music on three stages, food from many countries and a market of handmade gifts. Entrance is free, but donations are welcome. The festival ends on Sunday night with fireworks over the harbor.",
      "הפסטיבל מתחיל בערב שישי במצעד דרך העיר העתיקה. תהיה מוזיקה בשלוש במות, אוכל ממדינות רבות ושוק של מתנות עבודת יד. הכניסה חינם, אך תרומות יתקבלו בברכה. הפסטיבל מסתיים ביום ראשון בלילה בזיקוקים מעל הנמל.",
      [["How does the festival begin?", "איך הפסטיבל מתחיל?", ["With a parade", "With a concert", "With a race", "With a speech"], ["במצעד", "בקונצרט", "במרוץ", "בנאום"], "נאמר 'begins... with a parade'."], ["How does it end?", "איך הוא מסתיים?", ["With fireworks", "With a film", "With a dinner", "With a game"], ["בזיקוקים", "בסרט", "בארוחה", "במשחק"], "נאמר 'ends... with fireworks'."]],
    ),
    L(
      "My grandmother used to say that you do not know a person until you travel with them. I did not understand her until last summer, when I went on a long trip with my brother. After a week, I knew his habits, his fears and the songs he sings when he thinks nobody is listening.",
      "סבתא שלי נהגה לומר שלא מכירים אדם עד שנוסעים איתו. לא הבנתי אותה עד הקיץ האחרון, כשיצאתי לטיול ארוך עם אחי. אחרי שבוע הכרתי את ההרגלים שלו, את הפחדים שלו ואת השירים ששר כשהוא חושב שאף אחד לא מקשיב.",
      [["What did the grandmother say?", "מה סבתא אמרה?", ["You do not know a person until you travel with them", "Never travel", "Stay home", "Travel alone"], ["לא מכירים אדם עד שנוסעים איתו", "לעולם אל תיסעו", "הישארו בבית", "נסעו לבד"], "נאמר 'until you travel with them'."], ["Who did he travel with?", "עם מי הוא נסע?", ["His brother", "His friend", "His father", "His teacher"], ["אחיו", "חבר", "אביו", "מורה"], "נאמר 'with my brother'."]],
    ),
    L(
      "To get the most from a visit to a museum, choose three exhibits and spend time on each one instead of rushing through every room. Read the information, look at the details and ask yourself what the object tells you about the people who made it. You will remember far more.",
      "כדי להפיק את המרב מביקור במוזיאון, בחרו שלושה מוצגים ובלו זמן בכל אחד במקום לעבור במהירות בכל החדרים. קראו את המידע, התבוננו בפרטים ושאלו את עצמכם מה הפריט מספר על האנשים שיצרו אותו. תזכרו הרבה יותר.",
      [["How many exhibits should you choose?", "כמה מוצגים כדאי לבחור?", ["Three", "Ten", "One", "All"], ["שלושה", "עשרה", "אחד", "כולם"], "נאמר 'three exhibits'."], ["What should you ask yourself?", "מה כדאי לשאול את עצמכם?", ["What it tells about its makers", "How much it costs", "Where to eat", "How old you are"], ["מה זה מספר על יוצריו", "כמה זה עולה", "איפה לאכול", "בן כמה אתה"], "נאמר 'what the object tells you'."]],
    ),
    L(
      "Last year, our school started a pen pal project with a school in another country. At first, the letters were short and formal, but soon the children began to write about their families, favorite foods and secret fears. This month, they will meet for the first time through a video call.",
      "בשנה שעברה בית הספר שלנו התחיל פרויקט חברים בכתב עם בית ספר במדינה אחרת. בהתחלה המכתבים היו קצרים ורשמיים, אבל עד מהרה הילדים התחילו לכתוב על משפחותיהם, מאכלים אהובים ופחדים סודיים. החודש הם ייפגשו בפעם הראשונה בשיחת וידאו.",
      [["What project did the school start?", "איזה פרויקט בית הספר התחיל?", ["A pen pal project", "A field day", "A garden", "A play"], ["פרויקט חברים בכתב", "יום ספורט", "גינה", "הצגה"], "נאמר 'pen pal project'."], ["What will happen this month?", "מה יקרה החודש?", ["A video call", "A trip", "A test", "A party"], ["שיחת וידאו", "טיול", "מבחן", "מסיבה"], "נאמר 'a video call'."]],
    ),
    L(
      "I once spent a night in an airport because my flight was canceled. At first, I felt angry, but then I started talking to the person next to me. We shared snacks, played cards and talked until morning. I do not remember the destination of that trip, but I remember that night clearly.",
      "פעם ביליתי לילה בשדה תעופה כי הטיסה שלי בוטלה. בהתחלה כעסתי, אבל אז התחלתי לדבר עם האדם שלידי. חלקנו חטיפים, שיחקנו קלפים ודיברנו עד הבוקר. אני לא זוכר את היעד של הנסיעה הזאת, אבל אני זוכר את הלילה ההוא בבירור.",
      [["Why was he at the airport?", "למה הוא היה בשדה התעופה?", ["His flight was canceled", "He was working", "He was lost", "He was early"], ["הטיסה שלו בוטלה", "הוא עבד", "הוא הלך לאיבוד", "הוא הקדים"], "נאמר 'flight was canceled'."], ["What did they do?", "מה הם עשו?", ["Played cards and talked", "Slept", "Watched television", "Read"], ["שיחקו קלפים ודיברו", "ישנו", "צפו בטלוויזיה", "קראו"], "נאמר 'played cards'."]],
    ),
    L(
      "Remember that hotel prices change during the year. In summer and holidays, they can be twice as high as in spring. If you can choose when to travel, go outside the busy season. You will pay less, find fewer crowds and see the place as the locals really live in it.",
      "זכרו שמחירי המלונות משתנים במהלך השנה. בקיץ ובחגים הם יכולים להיות כפולים מאשר באביב. אם אפשר לבחור מתי לנסוע, סעו מחוץ לעונה העמוסה. תשלמו פחות, תמצאו פחות המונים ותראו את המקום כפי שהמקומיים באמת חיים בו.",
      [["When are hotel prices highest?", "מתי מחירי המלונות הגבוהים ביותר?", ["Summer and holidays", "Spring", "Winter nights", "Mondays"], ["קיץ וחגים", "אביב", "לילות חורף", "ימי שני"], "נאמר 'summer and holidays'."], ["What is the advice?", "מהי העצה?", ["Travel outside the busy season", "Stay home", "Book late", "Pay more"], ["לנסוע מחוץ לעונה העמוסה", "להישאר בבית", "להזמין מאוחר", "לשלם יותר"], "נאמר 'outside the busy season'."]],
    ),
    L(
      "In many families, grandparents are the keepers of stories. Every evening, my grandfather would sit on the porch and tell us about his village, his first job and the day he met my grandmother. I never wrote any of it down, and now I wish that I had.",
      "במשפחות רבות סבים וסבתות הם שומרי הסיפורים. בכל ערב סבא שלי היה יושב במרפסת ומספר לנו על הכפר שלו, על העבודה הראשונה שלו ועל היום שפגש את סבתא. אף פעם לא רשמתי כלום מזה, ועכשיו הלוואי שרשמתי.",
      [["What did the grandfather do every evening?", "מה סבא עשה כל ערב?", ["Told stories on the porch", "Worked", "Cooked", "Slept"], ["סיפר סיפורים במרפסת", "עבד", "בישל", "ישן"], "נאמר 'sit on the porch and tell us'."], ["What does the speaker regret?", "על מה הדובר מצטער?", ["Not writing the stories down", "Moving away", "Not listening", "Being late"], ["שלא רשם את הסיפורים", "שעבר דירה", "שלא הקשיב", "שאיחר"], "נאמר 'I wish that I had'."]],
    ),
    L(
      "Our guest speaker today has been a street musician for twenty years. He says that the best audience is not the biggest one but the one that stops for a moment. He remembers a woman who listened to a whole song, put a coin in his hat and said nothing. Those moments, he says, pay more than money.",
      "הדובר האורח שלנו היום הוא נגן רחוב כבר עשרים שנה. הוא אומר שהקהל הטוב ביותר אינו הגדול ביותר אלא זה שעוצר לרגע. הוא זוכר אישה שהקשיבה לשיר שלם, הניחה מטבע בכובעו ולא אמרה דבר. הרגעים האלה, הוא אומר, משלמים יותר מכסף.",
      [["How long has he been a street musician?", "כמה זמן הוא נגן רחוב?", ["Twenty years", "Two years", "A month", "Fifty years"], ["עשרים שנה", "שנתיים", "חודש", "חמישים שנה"], "נאמר 'twenty years'."], ["What is the best audience?", "מהו הקהל הטוב ביותר?", ["The one that stops", "The biggest", "The richest", "The youngest"], ["זה שעוצר", "הגדול ביותר", "העשיר ביותר", "הצעיר ביותר"], "נאמר 'the one that stops for a moment'."]],
    ),
    L(
      "When you meet someone from another culture, try not to judge their behavior by your own rules. A short silence may mean respect, not rudeness. A direct question may be a sign of interest, not an attack. Ask politely if you are unsure, and most people will gladly explain.",
      "כשאתם פוגשים מישהו מתרבות אחרת, נסו לא לשפוט את התנהגותו לפי הכללים שלכם. שתיקה קצרה עשויה להביע כבוד ולא גסות. שאלה ישירה עשויה להיות סימן עניין ולא התקפה. שאלו בנימוס אם אתם לא בטוחים, ורוב האנשים ישמחו להסביר.",
      [["What may a short silence mean?", "מה שתיקה קצרה עשויה להביע?", ["Respect", "Anger", "Hunger", "Fear"], ["כבוד", "כעס", "רעב", "פחד"], "נאמר 'may mean respect'."], ["What should you do if unsure?", "מה לעשות אם לא בטוחים?", ["Ask politely", "Leave", "Stay silent", "Guess"], ["לשאול בנימוס", "לעזוב", "לשתוק", "לנחש"], "נאמר 'ask politely'."]],
    ),
    L(
      "This is the last call for the ferry to the island. The ferry leaves in five minutes, and it is the last one today. If you have a car, please drive to the lower deck now. Passengers on foot may board from the main gate. We wish you a pleasant crossing.",
      "זו הקריאה האחרונה למעבורת לאי. המעבורת יוצאת בעוד חמש דקות, והיא האחרונה היום. אם יש לכם מכונית, אנא סעו עכשיו לסיפון התחתון. נוסעים ללא רכב יכולים לעלות מהשער הראשי. אנו מאחלים לכם הפלגה נעימה.",
      [["When does the ferry leave?", "מתי המעבורת יוצאת?", ["In five minutes", "Tomorrow", "In an hour", "At noon"], ["בעוד חמש דקות", "מחר", "בעוד שעה", "בצהריים"], "נאמר 'in five minutes'."], ["Where should cars go?", "לאן מכוניות צריכות לנסוע?", ["The lower deck", "The main gate", "The roof", "Home"], ["הסיפון התחתון", "השער הראשי", "הגג", "הביתה"], "נאמר 'lower deck'."]],
    ),
  ],
};
