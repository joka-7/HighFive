// Round 31 of additional Reading and Listening content — C1, batch 2 (21 + 21).
//
// Themes: society, money and the economy. Same shape as the earlier rounds.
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

export const MORE_READINGS31 = {
  C1: [
    R(
      "The Rise of the Gig Economy (עליית כלכלת החלטורות)",
      "More and more people earn their living through short contracts rather than permanent jobs. Delivery riders, drivers and freelance designers choose their own hours, which many value. Yet they often lack sick pay, pensions and job security. Governments are now debating whether such workers deserve the same protection as employees.",
      "יותר ויותר אנשים מתפרנסים מחוזים קצרים ולא ממשרות קבועות. שליחים, נהגים ומעצבים עצמאיים בוחרים את שעותיהם, ורבים מעריכים זאת. אך לעיתים קרובות אין להם דמי מחלה, פנסיה וביטחון תעסוקתי. ממשלות מתווכחות כעת אם עובדים כאלה ראויים לאותה הגנה כמו שכירים.",
      [["freelance", "adjective", "עובד עצמאי", "She is a freelance writer.", "עצמאי"], ["pensions", "noun", "כסף שמקבלים אחרי פרישה", "He lives on his pension.", "פנסיות"]],
      [["What do gig workers value?", "מה עובדי גיג מעריכים?", ["Choosing their hours", "Pensions", "Sick pay", "Long contracts"], ["לבחור את השעות", "פנסיה", "דמי מחלה", "חוזים ארוכים"], "כתוב 'choose their own hours'."], ["What do they often lack?", "מה חסר להם לעיתים קרובות?", ["Job security", "Freedom", "Customers", "Phones"], ["ביטחון תעסוקתי", "חופש", "לקוחות", "טלפונים"], "כתוב 'lack... job security'."]],
    ),
    R(
      "Inflation Explained (אינפלציה מוסברת)",
      "Inflation means that prices rise over time, so each unit of money buys less. Mild inflation is normal and even healthy for a growing economy. Trouble begins when prices rise faster than wages, because families can no longer afford what they used to buy. Central banks respond by raising interest rates to slow spending.",
      "אינפלציה פירושה שהמחירים עולים עם הזמן, כך שכל יחידת כסף קונה פחות. אינפלציה מתונה היא נורמלית ואפילו בריאה לכלכלה צומחת. הצרות מתחילות כשמחירים עולים מהר יותר ממשכורות, כי משפחות כבר לא יכולות להרשות לעצמן את מה שקנו קודם. בנקים מרכזיים מגיבים בהעלאת הריבית כדי להאט הוצאות.",
      [["mild", "adjective", "לא חזק", "A mild winter.", "מתון"], ["wages", "noun", "כסף שמקבלים על עבודה", "Wages are low here.", "שכר"]],
      [["What does inflation mean?", "מהי אינפלציה?", ["Prices rise over time", "Prices fall", "Wages fall", "Banks close"], ["מחירים עולים עם הזמן", "מחירים יורדים", "שכר יורד", "בנקים נסגרים"], "כתוב 'prices rise over time'."], ["How do central banks respond?", "איך בנקים מרכזיים מגיבים?", ["They raise interest rates", "They print money", "They close shops", "They cut wages"], ["מעלים את הריבית", "מדפיסים כסף", "סוגרים חנויות", "מקצצים שכר"], "כתוב 'raising interest rates'."]],
    ),
    R(
      "The Value of Volunteering (ערך ההתנדבות)",
      "Volunteers give their time without payment, yet they often receive more than they give. Studies show that people who volunteer regularly report greater satisfaction and a stronger sense of purpose. Communities benefit too, because volunteers fill gaps that neither governments nor businesses can easily cover, from running food banks to coaching young teams.",
      "מתנדבים נותנים את זמנם בלי תשלום, ובכל זאת הם מקבלים לעיתים קרובות יותר ממה שהם נותנים. מחקרים מראים שאנשים שמתנדבים באופן קבוע מדווחים על שביעות רצון גדולה יותר ותחושת ייעוד חזקה יותר. גם קהילות נהנות, כי מתנדבים ממלאים פערים שממשלות ועסקים לא יכולים לכסות בקלות, מניהול בנקי מזון ועד אימון קבוצות צעירות.",
      [["satisfaction", "noun", "תחושה טובה כשמקבלים מה שרוצים", "She felt satisfaction.", "שביעות רצון"], ["purpose", "noun", "הסיבה שבגללה עושים משהו", "He lost his purpose.", "ייעוד"]],
      [["What do volunteers report?", "על מה מתנדבים מדווחים?", ["Greater satisfaction", "Less time", "More money", "More stress"], ["שביעות רצון גדולה יותר", "פחות זמן", "יותר כסף", "יותר לחץ"], "כתוב 'greater satisfaction'."], ["What do volunteers fill?", "מה מתנדבים ממלאים?", ["Gaps neither governments nor businesses cover", "Shops", "Banks", "Buses"], ["פערים שממשלות ועסקים לא מכסים", "חנויות", "בנקים", "אוטובוסים"], "כתוב 'fill gaps'."]],
    ),
    R(
      "Cities and Loneliness (ערים ובדידות)",
      "Cities are crowded, yet many residents feel isolated. People live close together but rarely speak to their neighbors. Urban planners now try to design spaces that encourage chance meetings: wide sidewalks, public gardens and local markets. Small changes, such as a bench on a quiet street, can make a surprising difference.",
      "ערים צפופות, ובכל זאת תושבים רבים מרגישים מבודדים. אנשים גרים קרוב זה לזה אבל לעיתים נדירות מדברים עם שכניהם. מתכנני ערים מנסים כעת לתכנן מרחבים שמעודדים פגישות מקריות: מדרכות רחבות, גנים ציבוריים ושווקים מקומיים. שינויים קטנים, כמו ספסל ברחוב שקט, יכולים לעשות הבדל מפתיע.",
      [["isolated", "adjective", "לבד, בלי קשר לאחרים", "He felt isolated.", "מבודד"], ["residents", "noun", "אנשים שגרים במקום", "The residents complained.", "תושבים"]],
      [["How do many city residents feel?", "איך תושבים רבים מרגישים?", ["Isolated", "Rich", "Free", "Proud"], ["מבודדים", "עשירים", "חופשיים", "גאים"], "כתוב 'feel isolated'."], ["What do planners design?", "מה מתכנני הערים מתכננים?", ["Spaces that encourage chance meetings", "Taller buildings", "Faster roads", "Bigger shops"], ["מרחבים שמעודדים פגישות מקריות", "בניינים גבוהים יותר", "כבישים מהירים יותר", "חנויות גדולות יותר"], "כתוב 'encourage chance meetings'."]],
    ),
    R(
      "The Hidden Cost of Cheap Clothes (המחיר הנסתר של בגדים זולים)",
      "Fashion has become so cheap that many people wear a garment only a few times before throwing it away. The true cost is hidden: factories use enormous amounts of water, and workers in some countries earn very little. Campaigners urge shoppers to buy fewer items of better quality and to repair what they already own.",
      "אופנה נעשתה כל כך זולה שאנשים רבים לובשים פריט רק כמה פעמים לפני שהם זורקים אותו. העלות האמיתית נסתרת: מפעלים משתמשים בכמויות עצומות של מים, ועובדים במדינות מסוימות מרוויחים מעט מאוד. פעילים קוראים לקונים לקנות פחות פריטים באיכות טובה יותר ולתקן את מה שכבר יש להם.",
      [["garment", "noun", "פריט לבוש", "She washed the garment.", "פריט לבוש"], ["campaigners", "noun", "אנשים שפועלים לשינוי", "Campaigners marched.", "פעילים"]],
      [["What is hidden?", "מה נסתר?", ["The true cost", "The shops", "The color", "The size"], ["העלות האמיתית", "החנויות", "הצבע", "המידה"], "כתוב 'the true cost is hidden'."], ["What do campaigners urge?", "על מה פעילים קוראים?", ["Buy fewer, better items", "Buy more", "Throw away", "Stop working"], ["לקנות פחות פריטים טובים יותר", "לקנות יותר", "לזרוק", "להפסיק לעבוד"], "כתוב 'fewer items of better quality'."]],
    ),
    R(
      "A Fair Tax (מס הוגן)",
      "Few subjects divide opinion as sharply as taxation. Some argue that those who earn more should pay a larger share, because they benefit most from public services. Others say that high rates discourage effort and investment. Most economists agree on one point: a good system must be simple enough for citizens to understand.",
      "מעט נושאים מחלקים דעות בחדות כמו מיסוי. יש הטוענים שמי שמרוויח יותר צריך לשלם חלק גדול יותר, כי הוא נהנה ביותר משירותים ציבוריים. אחרים אומרים ששיעורי מס גבוהים מרתיעים אנשים ממאמץ ומהשקעה. רוב הכלכלנים מסכימים על נקודה אחת: מערכת טובה חייבת להיות פשוטה מספיק כדי שאזרחים יבינו אותה.",
      [["taxation", "noun", "מערכת התשלום למדינה", "Taxation affects everyone.", "מיסוי"], ["investment", "noun", "כסף שמשקיעים כדי להרוויח", "Investment grew.", "השקעה"]],
      [["What do some argue?", "מה טוענים אחדים?", ["Higher earners should pay more", "Everyone pays equally", "Nobody should pay", "Only firms pay"], ["מי שמרוויח יותר ישלם יותר", "כולם משלמים שווה", "אף אחד לא ישלם", "רק חברות משלמות"], "כתוב 'earn more should pay a larger share'."], ["What must a good system be?", "מה מערכת טובה חייבת להיות?", ["Simple enough to understand", "Very complex", "Secret", "Short"], ["פשוטה מספיק כדי להבין", "מורכבת מאוד", "סודית", "קצרה"], "כתוב 'simple enough'."]],
    ),
    R(
      "The Power of Advertising (כוחה של הפרסומת)",
      "Advertisers do more than describe products: they sell a feeling. A car advertisement rarely mentions engines; it shows freedom and success. Because we rarely notice how strongly such images affect us, critics argue that advertising shapes our desires without our consent. Defenders reply that consumers are intelligent and can ignore what they dislike.",
      "מפרסמים עושים יותר מלתאר מוצרים: הם מוכרים תחושה. פרסומת למכונית כמעט לא מזכירה מנועים; היא מראה חופש והצלחה. מכיוון שאנחנו כמעט לא שמים לב עד כמה דימויים כאלה משפיעים עלינו, מבקרים טוענים שפרסום מעצב את הרצונות שלנו בלי הסכמתנו. מגינים עונים שצרכנים חכמים ויכולים להתעלם ממה שהם לא אוהבים.",
      [["consent", "noun", "הסכמה", "He gave his consent.", "הסכמה"], ["consumers", "noun", "אנשים שקונים", "Consumers want low prices.", "צרכנים"]],
      [["What do advertisers sell?", "מה מפרסמים מוכרים?", ["A feeling", "Only engines", "Only food", "Land"], ["תחושה", "רק מנועים", "רק אוכל", "אדמה"], "כתוב 'they sell a feeling'."], ["What do defenders say?", "מה מגינים אומרים?", ["Consumers can ignore ads", "Ads are lies", "Ads are cheap", "Ads are new"], ["צרכנים יכולים להתעלם", "פרסומות הן שקרים", "פרסומות זולות", "פרסומות חדשות"], "כתוב 'can ignore what they dislike'."]],
    ),
    R(
      "The Aging Population (האוכלוסייה המזדקנת)",
      "In many countries, people are living longer and having fewer children. As a result, the proportion of older citizens is rising, and fewer workers support each retired person. Governments face hard choices: raise the retirement age, increase taxes or welcome more immigrants. None of these options is popular, but doing nothing is likely to be worse.",
      "במדינות רבות אנשים חיים יותר ומביאים פחות ילדים. כתוצאה מכך שיעור האזרחים המבוגרים עולה, ופחות עובדים תומכים בכל פנסיונר. ממשלות ניצבות בפני בחירות קשות: להעלות את גיל הפרישה, להגדיל מסים או לקבל יותר מהגרים. אף אחת מהאפשרויות אינה פופולרית, אבל לא לעשות דבר כנראה גרוע יותר.",
      [["retired", "adjective", "מי שהפסיק לעבוד בגיל מבוגר", "My father is retired.", "בפנסיה"], ["immigrants", "noun", "אנשים שעוברים למדינה אחרת", "Immigrants built the city.", "מהגרים"]],
      [["Why is the proportion of older citizens rising?", "למה שיעור המבוגרים עולה?", ["People live longer and have fewer children", "People move", "Wars", "Laws"], ["אנשים חיים יותר ומביאים פחות ילדים", "אנשים עוברים", "מלחמות", "חוקים"], "כתוב 'living longer and having fewer children'."], ["Which is NOT mentioned as an option?", "מה לא מוזכר כאפשרות?", ["Closing schools", "Raising retirement age", "Increasing taxes", "Welcoming immigrants"], ["לסגור בתי ספר", "להעלות גיל פרישה", "להגדיל מסים", "לקבל מהגרים"], "לא מוזכר 'closing schools'."]],
    ),
    R(
      "Why Public Libraries Matter (למה ספריות ציבוריות חשובות)",
      "Public libraries offer far more than books. They provide free internet access, quiet places to study and classes for people learning a new skill. For those who cannot afford a computer or a private tutor, a library may be the only doorway to opportunity. When city councils cut library budgets, the people hurt most are often those who most need help.",
      "ספריות ציבוריות מציעות הרבה יותר מספרים. הן מספקות גישה לאינטרנט בחינם, מקומות שקטים ללימוד וקורסים לאנשים שלומדים מיומנות חדשה. למי שלא יכול להרשות לעצמו מחשב או מורה פרטי, ספרייה עשויה להיות הפתח היחיד להזדמנות. כשמועצות מקצצות בתקציבי ספריות, מי שנפגע יותר מכול הם לעיתים קרובות אלה שזקוקים לעזרה יותר מכול.",
      [["opportunity", "noun", "סיכוי לעשות משהו טוב", "It was a great opportunity.", "הזדמנות"], ["tutor", "noun", "מורה פרטי", "She has a math tutor.", "מורה פרטי"]],
      [["What do libraries provide besides books?", "מה ספריות מספקות מלבד ספרים?", ["Free internet and classes", "Food", "Cars", "Jobs"], ["אינטרנט בחינם וקורסים", "אוכל", "מכוניות", "עבודות"], "כתוב 'free internet access... classes'."], ["Who is hurt most by cuts?", "מי נפגע הכי הרבה מקיצוצים?", ["Those who most need help", "Rich people", "Teachers", "Councils"], ["מי שזקוק יותר לעזרה", "עשירים", "מורים", "מועצות"], "כתוב 'most need help'."]],
    ),
    R(
      "The Happiness Paradox (פרדוקס האושר)",
      "Surveys reveal a puzzle: in wealthy countries, people are not much happier than they were fifty years ago, despite far greater income. Researchers suggest that we quickly get used to what we have and compare ourselves with those around us. Lasting satisfaction seems to come less from earning more than from relationships and a sense of control over our lives.",
      "סקרים חושפים חידה: במדינות עשירות אנשים אינם מאושרים בהרבה מלפני חמישים שנה, למרות הכנסה גבוהה בהרבה. חוקרים משערים שאנחנו מתרגלים מהר למה שיש לנו ומשווים את עצמנו לסובבים אותנו. נראה ששביעות רצון מתמשכת באה פחות מהגדלת ההכנסה ויותר מקשרים ומתחושת שליטה בחיינו.",
      [["puzzle", "noun", "דבר שקשה להבין", "It is a puzzle.", "חידה"], ["lasting", "adjective", "נמשך זמן רב", "A lasting peace.", "מתמשך"]],
      [["What do surveys reveal?", "מה סקרים חושפים?", ["People are not much happier than before", "People are poorer", "People are angrier", "People are older"], ["אנשים לא מאושרים בהרבה מבעבר", "אנשים עניים יותר", "אנשים כועסים יותר", "אנשים מבוגרים יותר"], "כתוב 'not much happier'."], ["What gives lasting satisfaction?", "מה נותן שביעות רצון מתמשכת?", ["Relationships and control", "Money", "Fame", "Size"], ["קשרים ושליטה", "כסף", "תהילה", "גודל"], "כתוב 'relationships and a sense of control'."]],
    ),
    R(
      "Fast Food and Slow Food (אוכל מהיר ואוכל איטי)",
      "The slow food movement began as a protest against the spread of fast food. Its supporters value local ingredients, traditional recipes and meals shared at a table. They argue that food is not merely fuel but a part of culture. Critics reply that slow food can be expensive and out of reach for busy families.",
      "תנועת האוכל האיטי החלה כמחאה נגד התפשטות האוכל המהיר. תומכיה מעריכים מרכיבים מקומיים, מתכונים מסורתיים וארוחות משותפות ליד שולחן. הם טוענים שאוכל אינו רק דלק אלא חלק מהתרבות. מבקרים עונים שאוכל איטי יכול להיות יקר ולא בהישג יד למשפחות עסוקות.",
      [["protest", "noun", "ביטוי של התנגדות", "They organized a protest.", "מחאה"], ["recipes", "noun", "הוראות להכנת אוכל", "I love her recipes.", "מתכונים"]],
      [["What began as a protest?", "מה התחיל כמחאה?", ["The slow food movement", "A strike", "A war", "A fast race"], ["תנועת האוכל האיטי", "שביתה", "מלחמה", "מירוץ מהיר"], "כתוב 'began as a protest'."], ["What is the criticism?", "מה הביקורת?", ["It can be expensive", "It is unhealthy", "It is too fast", "It is boring"], ["זה יכול להיות יקר", "זה לא בריא", "זה מהיר מדי", "זה משעמם"], "כתוב 'can be expensive'."]],
    ),
    R(
      "The Rise of Remote Work (עליית העבודה מרחוק)",
      "Once a rare privilege, working from home has become common. Employees save the time and cost of commuting, and many report better balance between work and family. Yet managers worry about teamwork, and some workers feel cut off from colleagues. Many companies now settle for a hybrid model, with a few days in the office each week.",
      "פעם זכות נדירה, עבודה מהבית נעשתה נפוצה. עובדים חוסכים את הזמן והעלות של הנסיעה, ורבים מדווחים על איזון טוב יותר בין עבודה ומשפחה. עם זאת, מנהלים חוששים לעבודת צוות, וחלק מהעובדים מרגישים מנותקים מעמיתים. חברות רבות מסתפקות כעת במודל היברידי, עם כמה ימים במשרד בכל שבוע.",
      [["commuting", "noun", "נסיעה קבועה לעבודה", "Commuting takes an hour.", "נסיעה לעבודה"], ["hybrid", "adjective", "משלב שני דברים", "A hybrid model.", "היברידי"]],
      [["What do employees save?", "מה עובדים חוסכים?", ["Time and cost of commuting", "Food", "Phones", "Shoes"], ["זמן ועלות נסיעה", "אוכל", "טלפונים", "נעליים"], "כתוב 'time and cost of commuting'."], ["What is a hybrid model?", "מהו מודל היברידי?", ["A few days in the office", "Always at home", "Always in the office", "No work"], ["כמה ימים במשרד", "תמיד בבית", "תמיד במשרד", "בלי עבודה"], "כתוב 'a few days in the office'."]],
    ),
    R(
      "Social Media and Opinion (רשתות חברתיות ודעה)",
      "Social media platforms show users the content they are most likely to enjoy. The result is that people increasingly meet only opinions that agree with their own, a phenomenon sometimes called an echo chamber. Researchers warn that this can deepen division, because we lose the habit of listening to those who think differently.",
      "פלטפורמות של רשתות חברתיות מראות למשתמשים את התוכן שהם צפויים ליהנות ממנו ביותר. התוצאה היא שאנשים פוגשים יותר ויותר רק דעות שתואמות את דעותיהם, תופעה שנקראת לפעמים תא הד. חוקרים מזהירים שזה יכול להעמיק פילוג, כי אנחנו מאבדים את ההרגל להקשיב למי שחושב אחרת.",
      [["platforms", "noun", "אתרים ושירותים ברשת", "Many platforms exist.", "פלטפורמות"], ["division", "noun", "פער או פילוג", "There is division in the group.", "פילוג"]],
      [["What do platforms show?", "מה הפלטפורמות מראות?", ["Content users will enjoy", "Only news", "Only ads", "Only old posts"], ["תוכן שהמשתמשים ייהנו ממנו", "רק חדשות", "רק פרסומות", "רק פוסטים ישנים"], "כתוב 'most likely to enjoy'."], ["What can this deepen?", "מה זה יכול להעמיק?", ["Division", "Friendship", "Learning", "Trade"], ["פילוג", "חברות", "למידה", "מסחר"], "כתוב 'deepen division'."]],
    ),
    R(
      "The Story of Money (סיפורו של הכסף)",
      "Before money, people exchanged goods directly, a system that required each side to want exactly what the other had. Coins solved this problem by providing a common measure of value. Later, paper notes and, more recently, digital payments made trade even easier. Yet the basic idea remains the same: money works because people trust it.",
      "לפני הכסף אנשים החליפו סחורות ישירות, שיטה שדרשה שכל צד ירצה בדיוק את מה שיש לצד האחר. מטבעות פתרו את הבעיה בכך שסיפקו מדד משותף לערך. מאוחר יותר שטרות נייר ולאחרונה תשלומים דיגיטליים הקלו על המסחר עוד יותר. ובכל זאת הרעיון הבסיסי נשאר זהה: כסף עובד כי אנשים סומכים עליו.",
      [["exchanged", "verb", "נתן דבר תמורת דבר", "They exchanged gifts.", "החליפו"], ["trust", "verb", "להאמין שמישהו אמין", "I trust him.", "לסמוך"]],
      [["What did coins provide?", "מה מטבעות סיפקו?", ["A common measure of value", "Food", "Land", "Jobs"], ["מדד משותף לערך", "אוכל", "אדמה", "עבודות"], "כתוב 'common measure of value'."], ["Why does money work?", "למה כסף עובד?", ["People trust it", "It is gold", "It is old", "It is heavy"], ["אנשים סומכים עליו", "הוא זהב", "הוא ישן", "הוא כבד"], "כתוב 'people trust it'."]],
    ),
    R(
      "A Good Neighbor (שכן טוב)",
      "Researchers who study communities find that crime falls and health improves in neighborhoods where residents know one another. Simple habits, such as greeting people in the street or lending a tool, build trust over time. When trouble arrives, such as a storm or a power outage, these small connections turn into practical help.",
      "חוקרים שחוקרים קהילות מוצאים שפשיעה יורדת ובריאות משתפרת בשכונות שבהן התושבים מכירים זה את זה. הרגלים פשוטים, כמו לומר שלום לאנשים ברחוב או להשאיל כלי, בונים אמון עם הזמן. כשמגיעה צרה, כמו סערה או הפסקת חשמל, הקשרים הקטנים האלה הופכים לעזרה מעשית.",
      [["crime", "noun", "מעשה אסור על פי החוק", "Crime is falling.", "פשיעה"], ["lending", "verb", "לתת לשימוש זמני", "He is lending me a book.", "משאיל"]],
      [["What falls where residents know each other?", "מה יורד כשתושבים מכירים זה את זה?", ["Crime", "Rain", "Prices", "Noise"], ["פשיעה", "גשם", "מחירים", "רעש"], "כתוב 'crime falls'."], ["What do small connections become?", "למה הופכים הקשרים הקטנים?", ["Practical help", "Money", "Rules", "Jokes"], ["לעזרה מעשית", "לכסף", "לחוקים", "לבדיחות"], "כתוב 'practical help'."]],
    ),
    R(
      "The Debate over School Uniforms (הוויכוח על מדי בית ספר)",
      "Supporters of school uniforms say they reduce pressure to wear expensive brands and create a sense of belonging. Opponents argue that uniforms limit self-expression and that the evidence of better behavior is weak. In practice, schools that adopt uniforms often do so for simple reasons: they save time in the morning and prevent daily arguments at home.",
      "תומכים במדי בית ספר אומרים שהם מפחיתים לחץ ללבוש מותגים יקרים ויוצרים תחושת שייכות. מתנגדים טוענים שמדים מגבילים ביטוי עצמי ושהראיות להתנהגות טובה יותר חלשות. בפועל בתי ספר שמאמצים מדים עושים זאת לעיתים קרובות מסיבות פשוטות: הם חוסכים זמן בבוקר ומונעים ויכוחים יומיומיים בבית.",
      [["belonging", "noun", "תחושה שאתה חלק מקבוצה", "A sense of belonging.", "שייכות"], ["adopt", "verb", "לקבל ולהשתמש", "They adopt a new rule.", "לאמץ"]],
      [["What do supporters say?", "מה תומכים אומרים?", ["Uniforms reduce pressure about brands", "Uniforms are cheap", "Uniforms are old", "Uniforms are warm"], ["מדים מפחיתים לחץ סביב מותגים", "מדים זולים", "מדים ישנים", "מדים חמים"], "כתוב 'reduce pressure'."], ["Why do schools adopt them?", "למה בתי ספר מאמצים מדים?", ["They save time in the morning", "They are required", "They look old", "Teachers like them"], ["הם חוסכים זמן בבוקר", "זה חובה", "הם נראים ישנים", "מורים אוהבים אותם"], "כתוב 'save time in the morning'."]],
    ),
    R(
      "Fair Trade (סחר הוגן)",
      "Fair trade aims to ensure that farmers in poorer countries receive a stable price for their products. Buyers pay a little more, and the extra money often goes to schools and clean water in the farming community. Skeptics note that not every farmer can join the program, but supporters see it as a practical step toward fairness.",
      "סחר הוגן שואף להבטיח שחקלאים במדינות עניות יותר יקבלו מחיר יציב עבור מוצריהם. קונים משלמים מעט יותר, והכסף הנוסף הולך לעיתים קרובות לבתי ספר ולמים נקיים בקהילה החקלאית. ספקנים מציינים שלא כל חקלאי יכול להצטרף לתוכנית, אבל תומכים רואים בכך צעד מעשי לעבר הגינות.",
      [["stable", "adjective", "לא משתנה", "A stable job.", "יציב"], ["skeptics", "noun", "אנשים שמטילים ספק", "Skeptics doubted it.", "ספקנים"]],
      [["What does fair trade aim for?", "למה סחר הוגן שואף?", ["A stable price for farmers", "Cheap food", "Big farms", "More cars"], ["מחיר יציב לחקלאים", "אוכל זול", "חוות גדולות", "יותר מכוניות"], "כתוב 'a stable price'."], ["What do skeptics note?", "מה ספקנים מציינים?", ["Not every farmer can join", "Prices are too low", "Schools close", "Water is dirty"], ["לא כל חקלאי יכול להצטרף", "מחירים נמוכים מדי", "בתי ספר נסגרים", "מים מלוכלכים"], "כתוב 'not every farmer can join'."]],
    ),
    R(
      "Minimalism (מינימליזם)",
      "A growing number of people are choosing to own fewer things. They argue that possessions demand time, space and money, and that clearing a home also clears the mind. Critics point out that minimalism can become another kind of fashion, with its own expensive products. The idea, however, is not to own nothing but to keep what truly matters.",
      "מספר גדל של אנשים בוחרים להחזיק פחות דברים. הם טוענים שרכוש דורש זמן, מקום וכסף, ושפינוי בית מפנה גם את הראש. מבקרים מציינים שמינימליזם יכול להפוך לעוד סוג של אופנה, עם מוצרים יקרים משלו. הרעיון, עם זאת, אינו לא להחזיק כלום אלא לשמור את מה שבאמת חשוב.",
      [["possessions", "noun", "דברים שבבעלותך", "He sold his possessions.", "רכוש"], ["clearing", "verb", "מפנה", "She is clearing the table.", "מפנה"]],
      [["What do minimalists argue?", "מה מינימליסטים טוענים?", ["Possessions demand time and money", "Possessions are free", "Homes should be big", "Fashion is good"], ["רכוש דורש זמן וכסף", "רכוש חינם", "בתים צריכים להיות גדולים", "אופנה טובה"], "כתוב 'demand time, space and money'."], ["What is the idea?", "מה הרעיון?", ["Keep what truly matters", "Own nothing", "Buy more", "Sell the house"], ["לשמור את מה שבאמת חשוב", "לא להחזיק כלום", "לקנות יותר", "למכור את הבית"], "כתוב 'keep what truly matters'."]],
    ),
    R(
      "The Value of a Handshake (ערכה של לחיצת יד)",
      "In many cultures, a firm handshake is a sign of trust and respect. Before written contracts became common, a handshake sealed an agreement, and breaking it could ruin a reputation. Today the gesture continues in business meetings, though customs differ: in some places people bow, and in others they prefer a gentle touch of the hand.",
      "בתרבויות רבות לחיצת יד איתנה היא סימן לאמון ולכבוד. לפני שחוזים כתובים נעשו נפוצים, לחיצת יד חתמה הסכם, והפרתו יכלה להרוס מוניטין. כיום המחווה נמשכת בפגישות עסקים, אף שמנהגים שונים: במקומות מסוימים קדים קידה, ובאחרים מעדיפים מגע עדין של היד.",
      [["sealed", "verb", "סגר סופית", "They sealed the deal.", "חתם"], ["reputation", "noun", "מה שאחרים חושבים עליך", "She has a good reputation.", "מוניטין"]],
      [["What did a handshake do before contracts?", "מה עשתה לחיצת יד לפני חוזים?", ["Sealed an agreement", "Started a fight", "Showed anger", "Made a gift"], ["חתמה הסכם", "התחילה מריבה", "הראתה כעס", "עשתה מתנה"], "כתוב 'sealed an agreement'."], ["What is true of these customs today?", "מה נכון לגבי המנהגים האלה היום?", ["They differ", "They are the same", "They disappeared", "They are secret"], ["שונים", "זהים", "נעלמו", "סודיים"], "כתוב 'customs differ'."]],
    ),
  ],
};

export const MORE_LISTENINGS31 = {
  C1: [
    L(
      "Good afternoon, and welcome to our short course on personal finance. Today we focus on one simple rule: spend less than you earn. It sounds obvious, but many people never write down their expenses. If you track every payment for a single month, you will almost certainly find small costs that add up to a surprising total.",
      "אחר צהריים טובים, וברוכים הבאים לקורס הקצר שלנו על כספים אישיים. היום אנחנו מתמקדים בכלל פשוט אחד: להוציא פחות ממה שמרוויחים. זה נשמע מובן מאליו, אבל אנשים רבים אף פעם לא רושמים את ההוצאות שלהם. אם תעקבו אחרי כל תשלום במשך חודש אחד, כמעט בוודאי תמצאו עלויות קטנות שמצטברות לסכום מפתיע.",
      [["What is the simple rule?", "מהו הכלל הפשוט?", ["Spend less than you earn", "Earn more", "Borrow money", "Save nothing"], ["להוציא פחות ממה שמרוויחים", "להרוויח יותר", "ללוות כסף", "לא לחסוך"], "נאמר 'spend less than you earn'."], ["What should you track?", "אחרי מה כדאי לעקוב?", ["Every payment for a month", "The weather", "Your sleep", "Your friends"], ["כל תשלום במשך חודש", "מזג האוויר", "השינה", "החברים"], "נאמר 'track every payment'."]],
    ),
    L(
      "This week, the government announced a plan to raise the minimum wage by five percent. Supporters say it will help low paid workers keep up with rising prices. Business owners warn that small firms may have to cut hours or hire fewer people. The plan will be debated in parliament next month.",
      "השבוע הממשלה הודיעה על תוכנית להעלות את שכר המינימום בחמישה אחוזים. תומכים אומרים שזה יעזור לעובדים בשכר נמוך לעמוד בקצב העלייה במחירים. בעלי עסקים מזהירים שעסקים קטנים עלולים להיאלץ לקצץ שעות או להעסיק פחות אנשים. התוכנית תידון בפרלמנט בחודש הבא.",
      [["What did the government announce?", "על מה הממשלה הודיעה?", ["A rise in the minimum wage", "A new tax", "A holiday", "A new law on cars"], ["העלאת שכר המינימום", "מס חדש", "חג", "חוק חדש לרכבים"], "נאמר 'raise the minimum wage'."], ["What do business owners warn?", "ממה בעלי עסקים מזהירים?", ["Small firms may cut hours", "Prices will fall", "Workers will leave", "Banks will close"], ["עסקים קטנים עלולים לקצץ שעות", "מחירים יפלו", "עובדים יעזבו", "בנקים ייסגרו"], "נאמר 'cut hours or hire fewer'."]],
    ),
    L(
      "I started my own bakery five years ago with a small loan and a great deal of fear. The first year was difficult: I worked fourteen hours a day and earned almost nothing. But slowly, customers began to return, and some even brought their friends. What I learned is that a business grows on trust, one loaf at a time.",
      "פתחתי מאפייה משלי לפני חמש שנים עם הלוואה קטנה והרבה פחד. השנה הראשונה הייתה קשה: עבדתי ארבע עשרה שעות ביום והרווחתי כמעט כלום. אבל לאט לאט לקוחות התחילו לחזור, וחלקם אפילו הביאו חברים. מה שלמדתי הוא שעסק גדל על אמון, כיכר אחר כיכר.",
      [["What did she start?", "מה היא פתחה?", ["A bakery", "A school", "A shop for shoes", "A farm"], ["מאפייה", "בית ספר", "חנות נעליים", "חווה"], "נאמר 'my own bakery'."], ["What does a business grow on?", "על מה עסק גדל?", ["Trust", "Luck", "Loans", "Fear"], ["אמון", "מזל", "הלוואות", "פחד"], "נאמר 'grows on trust'."]],
    ),
    L(
      "Our guest today is an economist who studies how cities change. She explains that when a new train line opens, nearby property prices usually rise within months. Shops and cafes follow, attracting even more residents. But there is a hidden cost: long-time inhabitants may no longer be able to afford to live in the neighborhood they helped to build.",
      "האורחת שלנו היום היא כלכלנית שחוקרת איך ערים משתנות. היא מסבירה שכשקו רכבת חדש נפתח, מחירי הנדל\"ן בסביבה עולים בדרך כלל תוך חודשים. חנויות ובתי קפה מגיעים אחריו, ומושכים עוד יותר תושבים. אבל יש עלות נסתרת: ייתכן שתושבים ותיקים כבר לא יוכלו להרשות לעצמם לגור בשכונה שעזרו לבנות.",
      [["What happens when a train line opens?", "מה קורה כשקו רכבת נפתח?", ["Property prices rise", "Prices fall", "Shops close", "Streets empty"], ["מחירי נדל\"ן עולים", "מחירים יורדים", "חנויות נסגרות", "רחובות מתרוקנים"], "נאמר 'property prices usually rise'."], ["What is the hidden cost?", "מהי העלות הנסתרת?", ["Long-time residents may leave", "Trains are late", "Noise", "Pollution"], ["תושבים ותיקים עלולים לעזוב", "רכבות מאחרות", "רעש", "זיהום"], "נאמר 'no longer be able to afford to live'."]],
    ),
    L(
      "Attention, shoppers. Our spring sale begins tomorrow at nine o'clock. Everything in the store will be reduced by at least twenty percent, and selected items by half. Customers who sign up for our card today will receive an extra discount on their first purchase. The store will open one hour early for card holders.",
      "לתשומת לב הקונים. מבצע האביב שלנו מתחיל מחר בתשע. כל המוצרים בחנות יוזלו בעשרים אחוז לפחות, ופריטים נבחרים בחצי. לקוחות שיירשמו לכרטיס שלנו היום יקבלו הנחה נוספת על הקנייה הראשונה. החנות תיפתח שעה מוקדם יותר לבעלי כרטיס.",
      [["When does the sale begin?", "מתי המבצע מתחיל?", ["Tomorrow at nine", "Tonight", "Next week", "At noon"], ["מחר בתשע", "הלילה", "בשבוע הבא", "בצהריים"], "נאמר 'tomorrow at nine'."], ["What do card holders get?", "מה בעלי כרטיס מקבלים?", ["Early opening", "Free food", "A gift", "A car"], ["פתיחה מוקדמת", "אוכל חינם", "מתנה", "מכונית"], "נאמר 'open one hour early'."]],
    ),
    L(
      "When I was young, I believed that success meant a large salary. Then I spent a year volunteering abroad, living in a village with almost no money. People there shared everything and laughed more than anyone I knew at home. I returned changed. I still work hard, but I no longer measure my life by what I earn.",
      "כשהייתי צעיר האמנתי שהצלחה פירושה משכורת גדולה. אז בילתי שנה בהתנדבות בחו\"ל, בכפר כמעט בלי כסף. אנשים שם חלקו הכול וצחקו יותר מכל מי שהכרתי בבית. חזרתי שונה. אני עדיין עובד קשה, אבל אני כבר לא מודד את חיי לפי מה שאני מרוויח.",
      [["What did he believe when young?", "במה האמין כשהיה צעיר?", ["Success meant a large salary", "Money is bad", "Villages are rich", "Work is easy"], ["הצלחה פירושה משכורת גדולה", "הכסף הוא דבר רע", "הכפרים עשירים", "העבודה קלה"], "נאמר 'success meant a large salary'."], ["What changed?", "מה השתנה?", ["He stopped measuring life by earnings", "He stopped working", "He moved", "He got rich"], ["הוא הפסיק למדוד את חייו לפי הכנסה", "הוא הפסיק לעבוד", "הוא עבר", "הוא התעשר"], "נאמר 'no longer measure my life'."]],
    ),
    L(
      "Today's lecture is about the history of the weekend. In the nineteenth century, most factory workers had only one day of rest a week. After years of campaigns by unions, many workplaces agreed to give two days. Employers discovered something unexpected: rested employees were more productive, so the change improved business as well as lives.",
      "ההרצאה היום עוסקת בהיסטוריה של סוף השבוע. במאה התשע עשרה לרוב עובדי המפעלים היה רק יום מנוחה אחד בשבוע. אחרי שנים של קמפיינים של איגודים, מקומות עבודה רבים הסכימו לתת יומיים. מעסיקים גילו משהו בלתי צפוי: עובדים שנחו היו יעילים יותר, ולכן השינוי שיפר עסקים וגם חיים.",
      [["How many rest days did most factory workers have at first?", "כמה ימי מנוחה היו לרוב עובדי המפעלים בהתחלה?", ["One", "Two", "Three", "None"], ["אחד", "שניים", "שלושה", "אף אחד"], "נאמר 'only one day of rest'."], ["What did employers discover?", "מה מעסיקים גילו?", ["Rested workers are more productive", "Workers are lazy", "Unions are weak", "Factories are slow"], ["עובדים שנחו יעילים יותר", "העובדים עצלנים", "האיגודים חלשים", "המפעלים איטיים"], "נאמר 'more productive'."]],
    ),
    L(
      "Thank you for joining our online meeting. As you know, sales fell by ten percent last quarter. The main reason was a delay in delivering our new product. To recover, we propose three steps: improve communication with suppliers, invest in a larger warehouse and offer a discount to loyal customers. Let us now discuss each of these ideas.",
      "תודה שהצטרפתם לפגישה המקוונת שלנו. כפי שאתם יודעים, המכירות ירדו בעשרה אחוזים ברבעון האחרון. הסיבה העיקרית הייתה עיכוב באספקת המוצר החדש שלנו. כדי להתאושש אנחנו מציעים שלושה צעדים: לשפר את התקשורת עם ספקים, להשקיע במחסן גדול יותר ולהציע הנחה ללקוחות נאמנים. בואו נדון עכשיו בכל אחד מהרעיונות.",
      [["What caused the fall in sales?", "מה גרם לירידה במכירות?", ["A delay in delivering a product", "A strike", "Bad weather", "A new rival"], ["עיכוב באספקת מוצר", "שביתה", "מזג אוויר רע", "מתחרה חדש"], "נאמר 'a delay in delivering'."], ["How many steps are proposed?", "כמה צעדים מוצעים?", ["Three", "Two", "Five", "One"], ["שלושה", "שניים", "חמישה", "אחד"], "נאמר 'three steps'."]],
    ),
    L(
      "Many people think that charity means giving large sums of money, but small, regular gifts can matter just as much. A charity that receives a steady stream of small donations can plan its work for the long term. A single large gift, by contrast, may disappear after one project. So, even a little each month makes a real difference.",
      "אנשים רבים חושבים שצדקה פירושה מתן סכומים גדולים, אבל תרומות קטנות וקבועות יכולות להיות חשובות באותה מידה. ארגון צדקה שמקבל זרם יציב של תרומות קטנות יכול לתכנן את עבודתו לטווח ארוך. תרומה גדולה אחת, לעומת זאת, עלולה להיעלם אחרי פרויקט אחד. אז גם מעט כל חודש עושה הבדל אמיתי.",
      [["What can matter as much as large sums?", "מה יכול להיות חשוב כמו סכומים גדולים?", ["Small regular gifts", "Gold", "Time", "Letters"], ["תרומות קטנות וקבועות", "זהב", "זמן", "מכתבים"], "נאמר 'small, regular gifts'."], ["What can a charity do with steady donations?", "מה ארגון יכול לעשות עם תרומות יציבות?", ["Plan for the long term", "Close", "Buy cars", "Hire guards"], ["לתכנן לטווח ארוך", "להיסגר", "לקנות מכוניות", "להעסיק שומרים"], "נאמר 'plan its work for the long term'."]],
    ),
    L(
      "I work in a call center, and the hardest part is not the long hours but the anger of some customers. Most people are polite, but a few shout before I have said a word. I have learned to lower my voice, speak slowly and let them finish. Surprisingly, this calm usually brings the conversation down to a reasonable level.",
      "אני עובד במוקד טלפוני, והחלק הקשה ביותר אינו השעות הארוכות אלא הכעס של חלק מהלקוחות. רוב האנשים מנומסים, אבל מעטים צועקים לפני שאמרתי מילה. למדתי להנמיך את הקול, לדבר לאט ולתת להם לסיים. למרבה ההפתעה, השקט הזה מוריד בדרך כלל את השיחה לרמה סבירה.",
      [["What is the hardest part?", "מה החלק הקשה ביותר?", ["The anger of some customers", "The long hours", "The pay", "The noise"], ["הכעס של חלק מהלקוחות", "השעות הארוכות", "השכר", "הרעש"], "נאמר 'the anger of some customers'."], ["What has he learned?", "מה הוא למד?", ["To lower his voice and speak slowly", "To shout back", "To hang up", "To work faster"], ["להנמיך את הקול ולדבר לאט", "לצעוק בחזרה", "לנתק", "לעבוד מהר יותר"], "נאמר 'lower my voice'."]],
    ),
    L(
      "Good evening. Tonight's report concerns housing. Rents in the city have risen by almost twenty percent in two years, and young people increasingly share apartments well into their thirties. The mayor has promised to build ten thousand new homes, but critics note that similar promises were made before and that construction takes years.",
      "ערב טוב. הדיווח הערב עוסק בדיור. שכר הדירה בעיר עלה בכמעט עשרים אחוז בשנתיים, ויותר ויותר צעירים גרים עם שותפים גם הרבה אחרי גיל שלושים. ראש העיר הבטיח לבנות עשרת אלפים בתים חדשים, אבל מבקרים מציינים שהבטחות דומות ניתנו בעבר ושבנייה לוקחת שנים.",
      [["How much did rents rise?", "בכמה שכר הדירה עלה?", ["Almost twenty percent", "Five percent", "Half", "Not at all"], ["כמעט עשרים אחוז", "חמישה אחוזים", "חצי", "בכלל לא"], "נאמר 'almost twenty percent'."], ["What did the mayor promise?", "מה ראש העיר הבטיח?", ["Ten thousand new homes", "Lower taxes", "More buses", "New schools"], ["עשרת אלפים בתים חדשים", "מסים נמוכים יותר", "יותר אוטובוסים", "בתי ספר חדשים"], "נאמר 'ten thousand new homes'."]],
    ),
    L(
      "I volunteer at a food bank every Saturday morning. We sort donated food, pack boxes and deliver them to families who cannot afford enough. What moves me is that many of the people we help once donated themselves. They tell me that one day they hope to give again, and I believe them.",
      "אני מתנדב בבנק מזון בכל שבת בבוקר. אנחנו ממיינים אוכל שנתרם, אורזים ארגזים ומעבירים אותם למשפחות שלא יכולות להרשות לעצמן מספיק. מה שמרגש אותי הוא שרבים מהאנשים שאנחנו עוזרים להם תרמו בעצמם פעם. הם אומרים לי שיום אחד הם מקווים לתת שוב, ואני מאמין להם.",
      [["When does he volunteer?", "מתי הוא מתנדב?", ["Saturday morning", "Friday night", "Monday", "Sunday evening"], ["שבת בבוקר", "יום שישי בערב", "יום שני", "יום ראשון בערב"], "נאמר 'every Saturday morning'."], ["What moves him?", "מה מרגש אותו?", ["Some recipients once donated", "The weather", "The pay", "The boxes"], ["חלק מהמקבלים תרמו פעם", "מזג האוויר", "השכר", "הארגזים"], "נאמר 'once donated themselves'."]],
    ),
    L(
      "Today I want to explain the idea of supply and demand. When many people want something that is scarce, its price goes up. When there is plenty of it and few buyers, the price falls. This simple principle explains why umbrellas cost more in the rain, and why concert tickets can suddenly become so expensive.",
      "היום אני רוצה להסביר את רעיון ההיצע והביקוש. כשאנשים רבים רוצים משהו שנמצא במחסור, המחיר שלו עולה. כשיש ממנו הרבה ומעט קונים, המחיר יורד. העיקרון הפשוט הזה מסביר למה מטריות עולות יותר בגשם, ולמה כרטיסים לקונצרט יכולים פתאום להיות יקרים כל כך.",
      [["What happens when many want something scarce?", "מה קורה כשרבים רוצים משהו שנמצא במחסור?", ["The price goes up", "The price falls", "It disappears", "It is free"], ["המחיר עולה", "המחיר יורד", "זה נעלם", "זה חינם"], "נאמר 'its price goes up'."], ["What example is given?", "איזו דוגמה ניתנה?", ["Umbrellas in the rain", "Bread", "Cars", "Houses"], ["מטריות בגשם", "לחם", "מכוניות", "בתים"], "נאמר 'umbrellas cost more in the rain'."]],
    ),
    L(
      "Dear listeners, a short message from your local library. Starting next month, we will open on Sundays, and we are launching a free class for adults who wish to improve their computer skills. Places are limited, so please register at the desk or by phone. We look forward to seeing you among the books.",
      "מאזינים יקרים, הודעה קצרה מהספרייה המקומית שלכם. החל מהחודש הבא נפתח בימי ראשון, ואנחנו משיקים קורס חינם למבוגרים שרוצים לשפר את כישורי המחשב שלהם. המקומות מוגבלים, אז אנא הירשמו בדלפק או בטלפון. נשמח לראות אתכם בין הספרים.",
      [["What changes next month?", "מה משתנה בחודש הבא?", ["The library opens on Sundays", "It closes", "It moves", "It sells books"], ["הספרייה נפתחת בימי ראשון", "היא נסגרת", "היא עוברת", "היא מוכרת ספרים"], "נאמר 'open on Sundays'."], ["What is the class for?", "למה מיועד הקורס?", ["Computer skills", "Cooking", "Painting", "Music"], ["כישורי מחשב", "בישול", "ציור", "מוזיקה"], "נאמר 'computer skills'."]],
    ),
    L(
      "In my opinion, the best advice about money came from my grandmother. She used to say that a purchase should pass three tests: do I need it, can I afford it and will I still want it next month? Most of the things I nearly bought failed the third test, and my bank account is healthier because of it.",
      "לדעתי, העצה הטובה ביותר על כסף באה מסבתי. היא נהגה לומר שרכישה צריכה לעבור שלושה מבחנים: האם אני צריך את זה, האם אני יכול להרשות לעצמי והאם אני עדיין ארצה את זה בעוד חודש. רוב הדברים שכמעט קניתי נכשלו במבחן השלישי, וחשבון הבנק שלי בריא יותר בגללו.",
      [["Who gave the advice?", "מי נתן את העצה?", ["His grandmother", "A teacher", "A banker", "A friend"], ["סבתו", "מורה", "בנקאי", "חבר"], "נאמר 'my grandmother'."], ["Which test did most things fail?", "באיזה מבחן רוב הדברים נכשלו?", ["Will I still want it next month", "Do I need it", "Can I afford it", "Is it new"], ["האם עדיין ארצה את זה בעוד חודש", "האם אני צריך", "האם אני יכול להרשות לעצמי", "האם זה חדש"], "נאמר 'the third test'."]],
    ),
    L(
      "This is a reminder that tax returns must be submitted by the end of the month. Late forms will be charged a fine, which increases each week. Those who have lost their documents may apply online for copies. Anyone who needs help filling out the forms can book a free appointment at their local tax office.",
      "זו תזכורת שדוחות מס חייבים להיות מוגשים עד סוף החודש. על טפסים שיוגשו באיחור יוטל קנס שגדל מדי שבוע. מי שאיבד את המסמכים שלו יכול לבקש עותקים באינטרנט. כל מי שזקוק לעזרה במילוי הטפסים יכול לקבוע פגישה חינם במשרד המס המקומי.",
      [["When must returns be submitted?", "מתי להגיש דוחות?", ["By the end of the month", "Next year", "Tomorrow", "In spring"], ["עד סוף החודש", "בשנה הבאה", "מחר", "באביב"], "נאמר 'by the end of the month'."], ["What happens if a form is late?", "מה קורה אם מאחרים בהגשה?", ["A fine that increases each week", "Nothing", "A gift", "A call"], ["קנס שגדל מדי שבוע", "כלום", "מתנה", "שיחה"], "נאמר 'a fine'."]],
    ),
    L(
      "Our next speaker grew up in a tiny town where everyone knew everyone. She says it taught her an important lesson about reputation: a single careless act could be remembered for years. Now, in a big city, she tries to behave as if the whole world were watching, and she believes this habit has brought her many friends.",
      "הדוברת הבאה שלנו גדלה בעיירה זעירה שבה כולם הכירו את כולם. היא אומרת שזה לימד אותה לקח חשוב על מוניטין: מעשה רשלני אחד יכול להיזכר שנים. עכשיו, בעיר גדולה, היא מנסה להתנהג כאילו כל העולם צופה, והיא מאמינה שהרגל זה הביא לה חברים רבים.",
      [["Where did the speaker grow up?", "איפה הדוברת גדלה?", ["A tiny town", "A big city", "A farm", "An island"], ["עיירה זעירה", "עיר גדולה", "חווה", "אי"], "נאמר 'a tiny town'."], ["What lesson did she learn?", "איזה לקח היא למדה?", ["About reputation", "About money", "About food", "About travel"], ["על מוניטין", "על כסף", "על אוכל", "על נסיעות"], "נאמר 'lesson about reputation'."]],
    ),
    L(
      "Good morning. I would like to remind everyone that the company picnic will be held next Friday, weather permitting. Please inform us about any food allergies by Wednesday so that the caterers can prepare suitable dishes. Families are welcome, and there will be games for children as well as a short talk by our director.",
      "בוקר טוב. אני רוצה להזכיר לכולם שפיקניק החברה ייערך ביום שישי הבא, אם מזג האוויר יאפשר. אנא עדכנו אותנו על אלרגיות למזון עד יום רביעי כדי שהקייטרינג יוכל להכין מנות מתאימות. משפחות מוזמנות, ויהיו משחקים לילדים וגם דברים קצרים מפי המנהל שלנו.",
      [["When is the picnic?", "מתי הפיקניק?", ["Next Friday", "Tomorrow", "Next month", "Wednesday"], ["ביום שישי הבא", "מחר", "בחודש הבא", "ביום רביעי"], "נאמר 'next Friday'."], ["What should people report by Wednesday?", "מה לדווח עד רביעי?", ["Food allergies", "Names of guests", "Cars", "Money"], ["אלרגיות למזון", "שמות אורחים", "מכוניות", "כסף"], "נאמר 'food allergies by Wednesday'."]],
    ),
    L(
      "Most of us have been influenced by a teacher at some point. Mine was a woman who never raised her voice. She would simply wait, and the room would become quiet. From her I learned that authority does not come from volume but from calm confidence, and I try to remember it whenever I lead a team.",
      "רובנו הושפענו ממורה בשלב כלשהו. שלי הייתה אישה שמעולם לא הרימה את קולה. היא פשוט הייתה מחכה, והחדר היה נהיה שקט. ממנה למדתי שסמכות אינה באה מעוצמת קול אלא מביטחון רגוע, ואני מנסה לזכור זאת בכל פעם שאני מוביל צוות.",
      [["How did the teacher get the class to be quiet?", "איך המורה השיגה שקט?", ["She waited", "She shouted", "She left", "She sang"], ["חיכתה", "צעקה", "עזבה", "שרה"], "נאמר 'she would simply wait'."], ["Where does authority come from?", "מאין סמכות באה?", ["Calm confidence", "Volume", "Age", "Money"], ["ביטחון רגוע", "עוצמת קול", "גיל", "כסף"], "נאמר 'calm confidence'."]],
    ),
    L(
      "To conclude this talk, let me summarize our main points. First, economies grow when people trust each other enough to trade. Second, governments play a role by providing stable rules. Third, individuals matter: every purchase and every act of kindness shapes the world we live in. Thank you for listening, and I welcome your questions.",
      "לסיום ההרצאה, תנו לי לסכם את הנקודות העיקריות. ראשית, כלכלות גדלות כשאנשים סומכים זה על זה מספיק כדי לסחור. שנית, לממשלות יש תפקיד בכך שהן מספקות כללים יציבים. שלישית, יחידים חשובים: כל קנייה וכל מעשה חסד מעצבים את העולם שאנחנו חיים בו. תודה על ההקשבה, ואני מקבל בברכה את שאלותיכם.",
      [["When do economies grow?", "מתי כלכלות גדלות?", ["When people trust each other", "When prices fall", "When wars end", "When taxes rise"], ["כשאנשים סומכים זה על זה", "כשמחירים יורדים", "כשמלחמות נגמרות", "כשמסים עולים"], "נאמר 'trust each other enough to trade'."], ["What do governments provide?", "מה ממשלות מספקות?", ["Stable rules", "Food", "Jobs", "Cars"], ["כללים יציבים", "אוכל", "עבודות", "מכוניות"], "נאמר 'stable rules'."]],
    ),
  ],
};
