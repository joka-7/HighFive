// Round 30 of additional Reading and Listening content — C1, batch 1 (22 + 22).
//
// Themes: science, memory and the mind. Same shape as the B2 rounds.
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

export const MORE_READINGS30 = {
  C1: [
    R(
      "The Forgetting Curve (עקומת השכחה)",
      "Psychologists have long known that people forget most of what they learn within a few days unless they review it. The decline is steepest in the first hours. However, each review makes the memory last longer, which is why spreading practice over weeks works far better than studying everything in one night.",
      "פסיכולוגים יודעים מזה זמן רב שאנשים שוכחים את רוב מה שלמדו תוך כמה ימים אלא אם כן חזרו על כך. הירידה חדה ביותר בשעות הראשונות. עם זאת, כל חזרה גורמת לזיכרון להימשך זמן רב יותר, ולכן פריסת התרגול על פני שבועות עובדת טוב הרבה יותר מלימוד של הכול בלילה אחד.",
      [["decline", "noun", "ירידה הדרגתית", "There was a decline in sales.", "ירידה"], ["steepest", "adjective", "החד ביותר", "This is the steepest hill.", "החד ביותר"]],
      [["When is the decline steepest?", "מתי הירידה חדה ביותר?", ["In the first hours", "After a month", "After a year", "At night only"], ["בשעות הראשונות", "אחרי חודש", "אחרי שנה", "רק בלילה"], "כתוב 'steepest in the first hours'."], ["What works better?", "מה עובד טוב יותר?", ["Spreading practice over weeks", "Studying in one night", "Never reviewing", "Reading once"], ["פריסת התרגול על פני שבועות", "לימוד בלילה אחד", "לא לחזור לעולם", "לקרוא פעם אחת"], "כתוב 'spreading practice over weeks'."]],
    ),
    R(
      "Why We Dream (למה אנחנו חולמים)",
      "Scientists still debate the purpose of dreams. Some argue that dreaming helps the brain sort the events of the day and store important memories. Others believe it is simply a by-product of brain activity during sleep. What is certain is that people who are woken repeatedly during dreaming sleep become irritable and find it hard to concentrate.",
      "מדענים עדיין מתווכחים על מטרת החלומות. יש הטוענים שחלימה עוזרת למוח למיין את אירועי היום ולאחסן זיכרונות חשובים. אחרים מאמינים שזה פשוט תוצר לוואי של פעילות המוח בשינה. מה שבטוח הוא שאנשים שמעירים אותם שוב ושוב בזמן שנת חלום נעשים עצבניים ומתקשים להתרכז.",
      [["debate", "verb", "להתווכח על נושא", "They debate the issue.", "להתווכח"], ["irritable", "adjective", "מתעצבן בקלות", "He is irritable in the morning.", "עצבני"]],
      [["What do some scientists say dreaming does?", "מה חלק מהמדענים אומרים שחלימה עושה?", ["Helps sort memories", "Makes us tired", "Wakes us up", "Changes the weather"], ["עוזרת למיין זיכרונות", "מעייפת אותנו", "מעירה אותנו", "משנה את מזג האוויר"], "כתוב 'sort the events of the day'."], ["What happens to people woken during dreams?", "מה קורה לאנשים שמעירים אותם בזמן חלום?", ["They become irritable", "They feel calm", "They sleep better", "They remember more"], ["הם נעשים עצבניים", "הם רגועים", "הם ישנים טוב יותר", "הם זוכרים יותר"], "כתוב 'become irritable'."]],
    ),
    R(
      "The Placebo Effect (אפקט הפלסבו)",
      "A placebo is a pill with no active ingredient, yet many patients who take one report real improvement. The effect seems to depend on expectation: when people believe a treatment will work, their brains release chemicals that reduce pain. Doctors therefore compare new medicines against placebos to measure their true value.",
      "פלסבו הוא כדור בלי חומר פעיל, ובכל זאת מטופלים רבים שנוטלים אותו מדווחים על שיפור אמיתי. נראה שההשפעה תלויה בציפייה: כשאנשים מאמינים שטיפול יעבוד, המוח שלהם משחרר חומרים שמפחיתים כאב. לכן רופאים משווים תרופות חדשות לפלסבו כדי למדוד את ערכן האמיתי.",
      [["ingredient", "noun", "חלק מתערובת", "Flour is an ingredient of bread.", "מרכיב"], ["expectation", "noun", "אמונה שמשהו יקרה", "He had high expectations.", "ציפייה"]],
      [["What is a placebo?", "מהו פלסבו?", ["A pill with no active ingredient", "A strong medicine", "A hospital", "A test"], ["כדור בלי חומר פעיל", "תרופה חזקה", "בית חולים", "מבחן"], "כתוב 'no active ingredient'."], ["Why do doctors compare medicines with placebos?", "למה רופאים משווים תרופות לפלסבו?", ["To measure true value", "To save money", "To confuse patients", "To make them sleep"], ["כדי למדוד ערך אמיתי", "כדי לחסוך כסף", "כדי לבלבל מטופלים", "כדי שיישנו"], "כתוב 'measure their true value'."]],
    ),
    R(
      "The Limits of Attention (גבולות הקשב)",
      "People often believe they can do two things at once, but research suggests that the brain actually switches rapidly between tasks. Each switch costs time and increases mistakes. A driver who talks on the phone, for example, may fail to notice a person crossing the road, even when looking straight at them.",
      "אנשים מאמינים לעיתים קרובות שהם יכולים לעשות שני דברים בו זמנית, אבל מחקרים מעידים שהמוח בעצם עובר במהירות בין משימות. כל מעבר עולה בזמן ומגדיל את מספר הטעויות. נהג שמדבר בטלפון, למשל, עלול לא להבחין באדם שחוצה את הכביש, גם כשהוא מסתכל עליו ישירות.",
      [["switches", "verb", "עובר מדבר לדבר", "He switches between jobs.", "עובר"], ["rapidly", "adverb", "מהר מאוד", "The city grew rapidly.", "במהירות"]],
      [["What does the brain really do?", "מה המוח באמת עושה?", ["Switches between tasks", "Does two tasks at once", "Rests", "Stops working"], ["עובר בין משימות", "עושה שתי משימות בבת אחת", "נח", "מפסיק לעבוד"], "כתוב 'switches rapidly between tasks'."], ["What may a driver on the phone miss?", "מה נהג בטלפון עלול לפספס?", ["A person crossing the road", "A sign", "The radio", "The weather"], ["אדם שחוצה את הכביש", "שלט", "הרדיו", "מזג האוויר"], "כתוב 'a person crossing the road'."]],
    ),
    R(
      "A Brain That Changes (מוח שמשתנה)",
      "For many years, scientists thought the adult brain was fixed. We now know that it can form new connections throughout life, a quality called plasticity. People who learn a language or a musical instrument in later life show measurable changes in the parts of the brain involved, which gives hope to patients recovering from injury.",
      "במשך שנים רבות מדענים חשבו שהמוח הבוגר קבוע. עכשיו אנחנו יודעים שהוא יכול ליצור קשרים חדשים לאורך החיים, תכונה שנקראת פלסטיות. אנשים שלומדים שפה או כלי נגינה בגיל מאוחר מראים שינויים מדידים באזורי המוח הרלוונטיים, מה שנותן תקווה לחולים שמתאוששים מפציעה.",
      [["fixed", "adjective", "לא משתנה", "The price is fixed.", "קבוע"], ["measurable", "adjective", "אפשר למדוד", "There is a measurable difference.", "מדיד"]],
      [["What did scientists once think?", "מה מדענים חשבו פעם?", ["The adult brain was fixed", "The brain grows forever", "The brain is small", "The brain sleeps"], ["שהמוח הבוגר קבוע", "שהמוח גדל תמיד", "שהמוח קטן", "שהמוח ישן"], "כתוב 'the adult brain was fixed'."], ["Who does this give hope to?", "למי זה נותן תקווה?", ["Patients recovering from injury", "Young children", "Teachers", "Doctors"], ["חולים שמתאוששים מפציעה", "ילדים קטנים", "מורים", "רופאים"], "כתוב 'recovering from injury'."]],
    ),
    R(
      "The Birth of the Telescope (לידת הטלסקופ)",
      "When the telescope appeared in the early seventeenth century, it changed how people saw the universe. Observers discovered mountains on the moon and small bodies moving around a distant planet. These findings challenged the old belief that everything in the sky circled the Earth, and many authorities resisted the new evidence for years.",
      "כשהטלסקופ הופיע בתחילת המאה השבע עשרה, הוא שינה את האופן שבו אנשים ראו את היקום. צופים גילו הרים על הירח וגופים קטנים שנעים סביב כוכב לכת רחוק. ממצאים אלה אתגרו את האמונה הישנה שהכול בשמיים מקיף את כדור הארץ, ורשויות רבות התנגדו לראיות החדשות שנים.",
      [["observers", "noun", "אנשים שמסתכלים", "The observers watched the sky.", "צופים"], ["resisted", "verb", "התנגד", "They resisted the change.", "התנגדו"]],
      [["What did observers find on the moon?", "מה הצופים מצאו על הירח?", ["Mountains", "Water", "Cities", "Lights"], ["הרים", "מים", "ערים", "אורות"], "כתוב 'mountains on the moon'."], ["Who resisted the new evidence?", "מי התנגד לראיות החדשות?", ["Many authorities", "Children", "Farmers", "Sailors"], ["רשויות רבות", "ילדים", "חקלאים", "מלחים"], "כתוב 'many authorities resisted'."]],
    ),
    R(
      "Antibiotics and Resistance (אנטיביוטיקה ועמידות)",
      "Antibiotics have saved millions of lives, but their overuse has created a serious problem. When bacteria are exposed to a drug again and again, the strongest survive and multiply. Over time, the drug stops working. Doctors now urge patients to take antibiotics only when truly necessary and to finish the full course.",
      "אנטיביוטיקה הצילה מיליוני חיים, אבל שימוש היתר בה יצר בעיה חמורה. כשחיידקים נחשפים לתרופה שוב ושוב, החזקים שורדים ומתרבים. עם הזמן התרופה מפסיקה לעבוד. רופאים קוראים כעת למטופלים ליטול אנטיביוטיקה רק כשבאמת צריך ולהשלים את הטיפול עד סופו.",
      [["bacteria", "noun", "יצורים זעירים שיכולים לגרום מחלה", "Bacteria live in the soil.", "חיידקים"], ["multiply", "verb", "להתרבות", "Rabbits multiply quickly.", "להתרבות"]],
      [["What happens to bacteria exposed again and again?", "מה קורה לחיידקים שנחשפים שוב ושוב?", ["The strongest survive", "All die", "They sleep", "They shrink"], ["החזקים שורדים", "כולם מתים", "הם ישנים", "הם מתכווצים"], "כתוב 'the strongest survive'."], ["What do doctors urge?", "על מה רופאים קוראים?", ["Take antibiotics only when necessary", "Take more drugs", "Never take drugs", "Stop eating"], ["ליטול אנטיביוטיקה רק כשצריך", "ליטול יותר תרופות", "לא ליטול תרופות", "להפסיק לאכול"], "כתוב 'only when truly necessary'."]],
    ),
    R(
      "Sleep and Learning (שינה ולמידה)",
      "Students who stay awake all night before an exam often perform worse than those who sleep. During sleep, the brain strengthens new information and links it to what is already known. Without enough rest, this process is interrupted, and facts that seemed clear the evening before become strangely difficult to recall.",
      "סטודנטים שנשארים ערים כל הלילה לפני מבחן מציגים לעיתים קרובות ביצועים גרועים יותר מאלה שישנים. בשינה המוח מחזק מידע חדש ומקשר אותו למה שכבר ידוע. בלי מנוחה מספקת התהליך הזה מופרע, וקשה באופן מוזר להיזכר בעובדות שנראו ברורות בערב הקודם.",
      [["perform", "verb", "להציג תוצאות", "She performs well under pressure.", "להציג ביצועים"], ["recall", "verb", "להיזכר", "I cannot recall his name.", "להיזכר"]],
      [["What does the brain do during sleep?", "מה המוח עושה בשינה?", ["Strengthens new information", "Stops", "Forgets all", "Hears music"], ["מחזק מידע חדש", "נעצר", "שוכח הכול", "שומע מוזיקה"], "כתוב 'strengthens new information'."], ["Who often performs worse?", "מי מציג ביצועים גרועים יותר?", ["Those who stay awake all night", "Those who sleep", "Teachers", "Children"], ["מי שנשאר ער כל הלילה", "מי שישן", "מורים", "ילדים"], "כתוב 'stay awake all night... worse'."]],
    ),
    R(
      "The Mystery of Left-Handedness (תעלומת השמאליות)",
      "About one person in ten is left-handed, a proportion that has stayed remarkably stable across history. Scientists have found no single cause. Genes appear to play a part, but identical twins sometimes differ in handedness. The puzzle suggests that many small influences, before and after birth, work together.",
      "בערך אחד מכל עשרה אנשים הוא שמאלי, יחס שנשאר יציב להפליא לאורך ההיסטוריה. מדענים לא מצאו סיבה אחת. נראה שלגנים יש חלק, אבל תאומים זהים נבדלים לפעמים ביד הדומיננטית שלהם. התעלומה מרמזת שהשפעות קטנות רבות, לפני הלידה ואחריה, פועלות יחד.",
      [["proportion", "noun", "החלק מתוך השלם", "A large proportion agreed.", "יחס"], ["remarkably", "adverb", "באופן יוצא דופן", "She was remarkably calm.", "להפליא"]],
      [["How common is left-handedness?", "כמה נפוצה שמאליות?", ["About one in ten", "Half", "Almost none", "Nine in ten"], ["בערך אחד מעשרה", "חצי", "כמעט אין", "תשעה מעשרה"], "כתוב 'one person in ten'."], ["What do scientists suggest?", "מה מדענים משערים?", ["Many small influences work together", "One gene decides", "It is a choice", "It is a disease"], ["השפעות קטנות רבות פועלות יחד", "גן אחד מחליט", "זו בחירה", "זו מחלה"], "כתוב 'many small influences'."]],
    ),
    R(
      "Learning from Failure (ללמוד מכישלון)",
      "Many successful inventors describe their path as a long series of failures. Rather than seeing a failed experiment as a defeat, they treat it as information: it shows what does not work, and so narrows the search. Researchers who study creativity say that tolerance for failure is one of the most reliable signs of future success.",
      "ממציאים מצליחים רבים מתארים את דרכם כסדרה ארוכה של כישלונות. במקום לראות ניסוי שנכשל כתבוסה, הם רואים בו מידע: הוא מראה מה לא עובד, וכך מצמצם את החיפוש. חוקרים שחוקרים יצירתיות אומרים שסובלנות לכישלון היא אחד הסימנים האמינים ביותר להצלחה עתידית.",
      [["defeat", "noun", "הפסד", "It was a heavy defeat.", "תבוסה"], ["tolerance", "noun", "היכולת לקבל דברים קשים", "He has tolerance for noise.", "סובלנות"]],
      [["How do inventors treat a failed experiment?", "איך ממציאים רואים ניסוי שנכשל?", ["As information", "As a defeat", "As a joke", "As a gift"], ["כמידע", "כתבוסה", "כבדיחה", "כמתנה"], "כתוב 'treat it as information'."], ["What is a sign of future success?", "מהו סימן להצלחה עתידית?", ["Tolerance for failure", "Luck", "Money", "Age"], ["סובלנות לכישלון", "מזל", "כסף", "גיל"], "כתוב 'tolerance for failure'."]],
    ),
    R(
      "The Science of First Impressions (מדע הרושם הראשוני)",
      "Studies show that people form a first impression of a stranger in a fraction of a second. These quick judgments, based on face and posture, are often inaccurate, yet they strongly influence later behavior. People tend to look for evidence that confirms their first view and to ignore anything that contradicts it.",
      "מחקרים מראים שאנשים מגבשים רושם ראשוני על זר בשבריר שנייה. שיפוטים מהירים אלה, המבוססים על פנים ויציבה, אינם מדויקים לעיתים קרובות, ובכל זאת הם משפיעים חזק על התנהגות מאוחרת. אנשים נוטים לחפש ראיות שמאשרות את דעתם הראשונה ולהתעלם מכל מה שסותר אותה.",
      [["posture", "noun", "האופן שבו אדם עומד או יושב", "Good posture helps your back.", "יציבה"], ["contradicts", "verb", "אומר ההפך מ", "His story contradicts hers.", "סותר"]],
      [["How fast do people form first impressions?", "באיזו מהירות אנשים מגבשים רושם?", ["In a fraction of a second", "In a week", "In a year", "In an hour"], ["בשבריר שנייה", "בשבוע", "בשנה", "בשעה"], "כתוב 'a fraction of a second'."], ["What do people tend to ignore?", "למה אנשים נוטים להתעלם?", ["Evidence that contradicts their view", "Faces", "Clothes", "Voices"], ["ראיות שסותרות את דעתם", "פנים", "בגדים", "קולות"], "כתוב 'ignore anything that contradicts'."]],
    ),
    R(
      "Colors and Mood (צבעים ומצב רוח)",
      "Designers often claim that colors affect how we feel: blue is calming, red is exciting, yellow is cheerful. The evidence is mixed. Laboratory tests show small effects, but they vary between cultures and depend heavily on context. A red dress means something different at a wedding than at a funeral.",
      "מעצבים טוענים לעיתים קרובות שצבעים משפיעים על איך שאנחנו מרגישים: כחול מרגיע, אדום מלהיב, צהוב עליז. הראיות אינן חד-משמעיות. בדיקות מעבדה מראות השפעות קטנות, אבל הן משתנות בין תרבויות ותלויות מאוד בהקשר. שמלה אדומה משמעותה שונה בחתונה מאשר בהלוויה.",
      [["calming", "adjective", "גורם להרגיש רגוע", "The music is calming.", "מרגיע"], ["context", "noun", "הנסיבות סביב דבר", "Look at the context.", "הקשר"]],
      [["What do designers claim?", "מה מעצבים טוענים?", ["Colors affect feelings", "Colors have no effect", "Only red matters", "Colors are old"], ["צבעים משפיעים על רגשות", "אין לצבעים השפעה", "רק אדום חשוב", "צבעים ישנים"], "כתוב 'colors affect how we feel'."], ["Why is the evidence mixed?", "למה הראיות אינן חד-משמעיות?", ["Effects vary between cultures", "No tests exist", "Colors change", "People are tired"], ["ההשפעות משתנות בין תרבויות", "אין בדיקות", "צבעים משתנים", "אנשים עייפים"], "כתוב 'vary between cultures'."]],
    ),
    R(
      "The Ice Cores (ליבות הקרח)",
      "Deep in the ice of the polar regions, scientists drill long cylinders called cores. Each layer of ice contains tiny bubbles of ancient air, which show what the atmosphere was like thousands of years ago. By comparing these samples with modern readings, researchers can track how temperature and gases have changed over time.",
      "עמוק בקרח של אזורי הקטבים מדענים קודחים גלילים ארוכים הנקראים ליבות. כל שכבת קרח מכילה בועות זעירות של אוויר עתיק, שמראות איך נראתה האטמוספרה לפני אלפי שנים. בהשוואת הדגימות האלה למדידות מודרניות חוקרים יכולים לעקוב אחרי שינויי הטמפרטורה והגזים לאורך זמן.",
      [["layer", "noun", "שכבה אחת מעל אחרת", "There is a layer of dust.", "שכבה"], ["atmosphere", "noun", "האוויר סביב כדור הארץ", "The atmosphere protects us.", "אטמוספרה"]],
      [["What do the bubbles contain?", "מה יש בבועות?", ["Ancient air", "Water", "Gold", "Salt"], ["אוויר עתיק", "מים", "זהב", "מלח"], "כתוב 'bubbles of ancient air'."], ["What can researchers track?", "אחרי מה חוקרים יכולים לעקוב?", ["Changes in temperature and gases", "Animals", "Ships", "Stars"], ["שינויי טמפרטורה וגזים", "בעלי חיים", "ספינות", "כוכבים"], "כתוב 'temperature and gases'."]],
    ),
    R(
      "Why Bees Matter (למה דבורים חשובות)",
      "Bees do far more than make honey. As they move from flower to flower, they carry pollen, allowing plants to produce fruit and seeds. A large share of the crops that feed humanity depends on this service. When bee populations fall, farmers face lower harvests and higher costs, which is why scientists watch the decline with concern.",
      "דבורים עושות הרבה יותר מלייצר דבש. כשהן עוברות מפרח לפרח הן נושאות אבקה, וכך צמחים מצליחים להניב פירות וזרעים. חלק גדול מהגידולים שמזינים את האנושות תלוי בשירות הזה. כשאוכלוסיות הדבורים יורדות, חקלאים מתמודדים עם יבולים נמוכים יותר ועלויות גבוהות יותר, ולכן מדענים עוקבים אחרי הירידה בדאגה.",
      [["pollen", "noun", "אבקה של פרחים", "Bees collect pollen.", "אבקה"], ["harvests", "noun", "כמויות היבול שנאספות", "The harvests were large.", "יבולים"]],
      [["What do bees carry?", "מה דבורים נושאות?", ["Pollen", "Honey only", "Water", "Seeds only"], ["אבקה", "רק דבש", "מים", "רק זרעים"], "כתוב 'carry pollen'."], ["What happens when bees decline?", "מה קורה כשמספר הדבורים יורד?", ["Harvests fall", "Prices fall", "More fruit", "Less rain"], ["היבולים יורדים", "המחירים יורדים", "יותר פירות", "פחות גשם"], "כתוב 'lower harvests'."]],
    ),
    R(
      "The Speed of Light (מהירות האור)",
      "Light travels so fast that it can circle the Earth several times in a single second, yet the universe is so large that light from distant stars takes thousands of years to reach us. When we look at the night sky, we are therefore seeing the past: some of those stars may no longer exist.",
      "האור נע כל כך מהר שהוא יכול להקיף את כדור הארץ כמה פעמים בשנייה אחת, ובכל זאת היקום כל כך גדול שלאור מכוכבים רחוקים לוקח אלפי שנים להגיע אלינו. כשאנחנו מסתכלים בשמי הלילה אנחנו רואים אפוא את העבר: חלק מהכוכבים האלה אולי כבר לא קיימים.",
      [["circle", "verb", "ללכת סביב", "Birds circle the tower.", "להקיף"], ["distant", "adjective", "רחוק מאוד", "A distant country.", "רחוק"]],
      [["How fast is light?", "מה מהירות האור?", ["It circles the Earth several times a second", "It is slow", "It stops", "It is as fast as sound"], ["מקיף את כדור הארץ כמה פעמים בשנייה", "איטי", "נעצר", "מהיר כמו קול"], "כתוב 'circle the Earth several times'."], ["What are we seeing in the night sky?", "מה אנחנו רואים בשמי הלילה?", ["The past", "The future", "Nothing", "Only the moon"], ["את העבר", "את העתיד", "כלום", "רק את הירח"], "כתוב 'we are therefore seeing the past'."]],
    ),
    R(
      "The Gut and the Mind (המעי והנפש)",
      "The digestive system contains millions of nerve cells and trillions of bacteria. Recent research suggests that this community may influence mood and even decision making. Although the findings are still preliminary, many scientists now regard the gut as a kind of second brain, and diet as a possible tool for mental health.",
      "מערכת העיכול מכילה מיליוני תאי עצב וטריליוני חיידקים. מחקרים עדכניים מרמזים שהקהילה הזאת עשויה להשפיע על מצב הרוח ואפילו על קבלת החלטות. אף שהממצאים עדיין ראשוניים, מדענים רבים רואים כעת במעי מעין מוח שני, ובתזונה כלי אפשרי לבריאות הנפש.",
      [["digestive", "adjective", "קשור לעיכול", "The digestive system.", "עיכול"], ["preliminary", "adjective", "ראשוני", "These are preliminary results.", "ראשוני"]],
      [["What does the digestive system contain?", "מה מכילה מערכת העיכול?", ["Nerve cells and bacteria", "Only food", "Only water", "Bones"], ["תאי עצב וחיידקים", "רק אוכל", "רק מים", "עצמות"], "כתוב 'nerve cells and trillions of bacteria'."], ["How are the findings described?", "איך הממצאים מתוארים?", ["Preliminary", "Final", "Wrong", "Old"], ["ראשוניים", "סופיים", "שגויים", "ישנים"], "כתוב 'still preliminary'."]],
    ),
    R(
      "A Century of Vaccines (מאה שנות חיסונים)",
      "Before vaccines, diseases such as smallpox killed or disabled millions of people each year. A vaccine trains the body to recognize a germ without suffering the illness itself. Thanks to widespread vaccination, smallpox has been eliminated, and other diseases have become rare in countries where most people are protected.",
      "לפני החיסונים מחלות כמו אבעבועות שחורות הרגו מיליוני אנשים או גרמו להם נכות בכל שנה. חיסון מאמן את הגוף לזהות מחולל מחלה בלי לסבול מהמחלה עצמה. בזכות חיסון נרחב, האבעבועות השחורות הוכחדו, ומחלות אחרות נעשו נדירות במדינות שבהן רוב האנשים מוגנים.",
      [["eliminated", "verb", "הוסר לחלוטין", "The disease was eliminated.", "חוסל"], ["widespread", "adjective", "נפוץ בהרבה מקומות", "There is widespread support.", "נרחב"]],
      [["What does a vaccine do?", "מה חיסון עושה?", ["Trains the body to recognize a germ", "Cures all", "Stops pain", "Causes sleep"], ["מאמן את הגוף לזהות מחולל מחלה", "מרפא הכול", "עוצר כאב", "גורם לשינה"], "כתוב 'trains the body to recognize'."], ["What happened to smallpox?", "מה קרה לאבעבועות השחורות?", ["It was eliminated", "It grew", "It changed", "It stayed"], ["הוכחדו", "גדלו", "השתנו", "נשארו"], "כתוב 'has been eliminated'."]],
    ),
    R(
      "The Problem with Multitasking Students (בעיית הסטודנטים הרב משימתיים)",
      "Many students study with their phones beside them, checking messages every few minutes. Experiments show that even the presence of a phone on the desk reduces concentration, because part of the mind stays alert to a possible interruption. Students who put their phones in another room consistently score higher on tests of memory and reasoning.",
      "סטודנטים רבים לומדים כשהטלפון לידם ובודקים הודעות כל כמה דקות. ניסויים מראים שאפילו עצם נוכחות טלפון על השולחן מפחיתה ריכוז, כי חלק מהמוח נשאר עירני להפרעה אפשרית. סטודנטים שמניחים את הטלפון בחדר אחר משיגים באופן עקבי ציונים גבוהים יותר במבחני זיכרון וחשיבה.",
      [["concentration", "noun", "היכולת להתמקד", "I need concentration.", "ריכוז"], ["interruption", "noun", "דבר שמפריע", "I hate interruptions.", "הפרעה"]],
      [["What reduces concentration?", "מה מפחית ריכוז?", ["A phone on the desk", "Music", "A window", "A chair"], ["טלפון על השולחן", "מוזיקה", "חלון", "כיסא"], "כתוב 'presence of a phone'."], ["What helps students score higher?", "מה עוזר לסטודנטים להשיג ציונים גבוהים יותר?", ["Putting the phone in another room", "Studying later", "Eating more", "Working alone"], ["להניח את הטלפון בחדר אחר", "ללמוד מאוחר", "לאכול יותר", "לעבוד לבד"], "כתוב 'in another room'."]],
    ),
    R(
      "Memory Palaces (ארמונות זיכרון)",
      "Ancient Greek orators developed a method for remembering long speeches: they imagined walking through a familiar building and placing each idea in a particular room. To recall the speech, they simply walked through the building again. Modern memory champions still use this technique, which turns abstract material into vivid images.",
      "נואמים ביוון העתיקה פיתחו שיטה לזכור נאומים ארוכים: הם דמיינו שהם הולכים בבניין מוכר ומניחים כל רעיון בחדר מסוים. כדי להיזכר בנאום הם פשוט עברו שוב בבניין. אלופי זיכרון מודרניים עדיין משתמשים בטכניקה הזאת, שהופכת חומר מופשט לתמונות חיות.",
      [["abstract", "adjective", "קשור לרעיונות ולא לדברים ממשיים", "Love is an abstract idea.", "מופשט"], ["vivid", "adjective", "ברור ומלא חיים", "She has a vivid memory.", "חי"]],
      [["How did the Greeks remember speeches?", "איך היוונים זכרו נאומים?", ["By placing ideas in imagined rooms", "By writing", "By singing", "By drawing"], ["בהנחת רעיונות בחדרים מדומיינים", "בכתיבה", "בשירה", "בציור"], "כתוב 'placing each idea in a particular room'."], ["What does the technique turn abstract material into?", "למה הטכניקה הופכת חומר מופשט?", ["Vivid images", "Sounds", "Numbers", "Smells"], ["לתמונות חיות", "לצלילים", "למספרים", "לריחות"], "כתוב 'vivid images'."]],
    ),
    R(
      "The Ocean Floor (קרקעית האוקיינוס)",
      "More is known about the surface of the moon than about the bottom of the ocean. The deepest regions are dark, extremely cold and under enormous pressure, yet they are home to strange creatures that produce their own light. Each expedition discovers species that were previously unknown, reminding us how much of our own planet remains unexplored.",
      "יודעים יותר על פני הירח מאשר על קרקעית האוקיינוס. האזורים העמוקים ביותר חשוכים, קרים מאוד ונמצאים תחת לחץ עצום, ובכל זאת הם בית ליצורים מוזרים שמפיקים אור משלהם. כל משלחת מגלה מינים שלא היו ידועים קודם, ומזכירה לנו כמה מכדור הארץ שלנו נשאר בלתי מוכר.",
      [["pressure", "noun", "כוח שלוחץ על משהו", "Divers feel pressure.", "לחץ"], ["unexplored", "adjective", "שעוד לא חקרו", "An unexplored region.", "בלתי נחקר"]],
      [["What is known better than the ocean floor?", "מה ידוע יותר מקרקעית האוקיינוס?", ["The surface of the moon", "The desert", "The sky", "The jungle"], ["פני הירח", "המדבר", "השמיים", "הג'ונגל"], "כתוב 'surface of the moon'."], ["What do some creatures produce?", "מה יצורים מסוימים מפיקים?", ["Their own light", "Heat", "Music", "Gold"], ["אור משלהם", "חום", "מוזיקה", "זהב"], "כתוב 'their own light'."]],
    ),
    R(
      "Language and Thought (שפה וחשיבה)",
      "Does the language we speak shape the way we think? Some experiments suggest it does: speakers of a language with many words for blue, for instance, can tell shades apart more quickly. However, most researchers believe the influence is modest. Thought appears to come first, and language mainly provides convenient labels for ideas we already have.",
      "האם השפה שאנחנו מדברים מעצבת את אופן החשיבה שלנו? ניסויים מסוימים מרמזים שכן: דוברי שפה עם הרבה מילים לכחול, למשל, יכולים להבחין בין גוונים מהר יותר. עם זאת, רוב החוקרים מאמינים שההשפעה צנועה. נראה שהחשיבה באה קודם, והשפה בעיקר מספקת תוויות נוחות לרעיונות שכבר יש לנו.",
      [["shades", "noun", "וריאציות של צבע", "Many shades of green.", "גוונים"], ["modest", "adjective", "קטן או מתון", "A modest increase.", "צנוע"]],
      [["What do some experiments suggest?", "מה ניסויים מסוימים מרמזים?", ["Language shapes thought", "Language is useless", "Thought is fixed", "Blue is rare"], ["שפה מעצבת חשיבה", "שפה חסרת תועלת", "חשיבה קבועה", "כחול נדיר"], "כתוב 'it does'."], ["What do most researchers believe?", "מה רוב החוקרים מאמינים?", ["The influence is modest", "The influence is huge", "There is none", "It is dangerous"], ["ההשפעה צנועה", "ההשפעה עצומה", "אין השפעה", "זה מסוכן"], "כתוב 'the influence is modest'."]],
    ),
  ],
};

export const MORE_LISTENINGS30 = {
  C1: [
    L(
      "Good morning, everyone. Today I want to talk about why we forget names. The reason is not a poor memory but a lack of attention: when we meet someone, we are usually thinking about what to say next. If you repeat the name aloud and use it twice in the first minute, you will be far more likely to remember it.",
      "בוקר טוב לכולם. היום אני רוצה לדבר על למה אנחנו שוכחים שמות. הסיבה אינה זיכרון חלש אלא חוסר קשב: כשאנחנו פוגשים מישהו, אנחנו בדרך כלל חושבים מה לומר אחר כך. אם תחזרו על השם בקול ותשתמשו בו פעמיים בדקה הראשונה, תזכרו אותו בסבירות גבוהה בהרבה.",
      [["Why do we forget names?", "למה שוכחים שמות?", ["We lack attention", "We are old", "Names are long", "We are tired"], ["חסר לנו קשב", "אנחנו מבוגרים", "השמות ארוכים", "אנחנו עייפים"], "נאמר 'a lack of attention'."], ["What helps us remember?", "מה עוזר לזכור?", ["Repeating the name aloud", "Writing it down", "Looking away", "Waiting"], ["לחזור על השם בקול", "לרשום אותו", "להסתכל הצידה", "לחכות"], "נאמר 'repeat the name aloud'."]],
    ),
    L(
      "This is the evening forecast. A cold front is moving in from the north and will bring heavy rain to the coast by midnight. Inland, temperatures will fall sharply, and travelers should expect strong winds on mountain roads. By tomorrow afternoon, the weather should clear, with sunshine returning across most of the region.",
      "זו תחזית הערב. חזית קרה נעה מהצפון ותביא גשם כבד לחוף עד חצות. בפנים הארץ הטמפרטורות ירדו בחדות, ונוסעים צריכים לצפות לרוחות חזקות בכבישי ההרים. עד מחר אחר הצהריים מזג האוויר אמור להתבהר, והשמש תשוב לזרוח ברוב האזור.",
      [["What will arrive by midnight?", "מה יגיע עד חצות?", ["Heavy rain on the coast", "Snow", "Sunshine", "Fog"], ["גשם כבד בחוף", "שלג", "שמש", "ערפל"], "נאמר 'heavy rain to the coast'."], ["When will the weather clear?", "מתי מזג האוויר יתבהר?", ["Tomorrow afternoon", "Tonight", "Next week", "Never"], ["מחר אחר הצהריים", "הלילה", "בשבוע הבא", "אף פעם"], "נאמר 'tomorrow afternoon'."]],
    ),
    L(
      "I used to think that being busy meant being important. I answered messages at dinner and worked late every night. Then, a doctor told me that my body was exhausted. I now keep one evening a week completely free, and strangely, I get more done in the other six days than I did before.",
      "פעם חשבתי שלהיות עסוק פירושו להיות חשוב. עניתי להודעות בארוחת ערב ועבדתי עד מאוחר כל לילה. אז רופא אמר לי שהגוף שלי מותש. עכשיו אני משאיר ערב אחד בשבוע פנוי לגמרי, ובאופן מוזר אני מספיק יותר בששת הימים האחרים מאשר קודם.",
      [["What did he use to believe?", "במה הוא האמין פעם?", ["Busy means important", "Rest is bad", "Doctors are wrong", "Work is easy"], ["עסוק פירושו חשוב", "לנוח זה רע", "רופאים טועים", "העבודה קלה"], "נאמר 'being busy meant being important'."], ["What does he do now?", "מה הוא עושה עכשיו?", ["Keeps one evening free", "Works more", "Travels", "Sleeps all day"], ["משאיר ערב אחד פנוי", "עובד יותר", "מטייל", "ישן כל היום"], "נאמר 'one evening a week completely free'."]],
    ),
    L(
      "Welcome to the science museum. Our new exhibition explores how the human eye works. You will see a model of the retina, try a series of optical illusions, and learn why two people can look at the same image and see different things. The exhibition is open daily, and guided tours begin every hour.",
      "ברוכים הבאים למוזיאון המדע. התערוכה החדשה שלנו בוחנת איך העין האנושית עובדת. תראו דגם של הרשתית, תנסו סדרת אשליות אופטיות, ותלמדו למה שני אנשים יכולים להסתכל באותה תמונה ולראות דברים שונים. התערוכה פתוחה מדי יום, וסיורים מודרכים מתחילים כל שעה.",
      [["What does the exhibition explore?", "מה התערוכה בוחנת?", ["How the eye works", "How the ear works", "Space", "Animals"], ["איך העין עובדת", "איך האוזן עובדת", "חלל", "בעלי חיים"], "נאמר 'how the human eye works'."], ["How often do tours begin?", "באיזו תדירות מתחילים סיורים?", ["Every hour", "Every day", "Every week", "Once"], ["כל שעה", "כל יום", "כל שבוע", "פעם אחת"], "נאמר 'every hour'."]],
    ),
    L(
      "Our guest today studied twins who were raised in different families. Remarkably, the twins often shared the same habits, tastes and even fears. However, she warns against simple conclusions: similar environments can also explain much of the pattern. Her main message is that nature and nurture are woven together, and that we cannot easily separate them.",
      "האורחת שלנו היום חקרה תאומים שגדלו במשפחות שונות. למרבה ההפתעה, התאומים חלקו לעיתים קרובות את אותם הרגלים, טעמים ואפילו פחדים. עם זאת, היא מזהירה מפני מסקנות פשוטות: סביבות דומות יכולות גם הן להסביר חלק גדול מהדפוס. המסר העיקרי שלה הוא שתורשה וסביבה שזורות זו בזו, ואי אפשר להפריד ביניהם בקלות.",
      [["Who did she study?", "את מי היא חקרה?", ["Twins raised apart", "Teachers", "Children", "Doctors"], ["תאומים שגדלו בנפרד", "מורים", "ילדים", "רופאים"], "נאמר 'twins who were raised in different families'."], ["What is her main message?", "מה המסר העיקרי שלה?", ["Nature and nurture are woven together", "Genes decide all", "Families do not matter", "Fears are rare"], ["תורשה וסביבה שזורות זו בזו", "גנים מחליטים הכול", "משפחות לא חשובות", "פחדים נדירים"], "נאמר 'woven together'."]],
    ),
    L(
      "Attention, passengers. Due to a signal failure, all trains to the airport are delayed by approximately forty minutes. We apologize for the inconvenience. Passengers with an urgent connection may use the replacement bus service outside the main entrance. Updates will be announced as soon as the problem is solved.",
      "לתשומת לב הנוסעים. עקב תקלת איתות, כל הרכבות לנמל התעופה מתעכבות בכארבעים דקות. אנו מתנצלים על אי הנוחות. נוסעים שממהרים לנסיעת המשך יכולים להשתמש בשירות האוטובוסים החלופי מחוץ לכניסה הראשית. עדכונים יימסרו ברגע שהבעיה תיפתר.",
      [["What caused the delay?", "מה גרם לעיכוב?", ["A signal failure", "A storm", "A strike", "An accident"], ["תקלת איתות", "סערה", "שביתה", "תאונה"], "נאמר 'a signal failure'."], ["Where is the replacement bus?", "איפה האוטובוס החלופי?", ["Outside the main entrance", "At the airport", "On the train", "At home"], ["מחוץ לכניסה הראשית", "בנמל התעופה", "ברכבת", "בבית"], "נאמר 'outside the main entrance'."]],
    ),
    L(
      "When I was a child, my grandfather kept a small garden behind his house. He never read a book about plants, yet everything he touched seemed to grow. Years later, I asked him his secret. He smiled and said that the secret was patience: you cannot hurry a seed, you can only give it water and wait.",
      "כשהייתי ילד, לסבא שלי הייתה גינה קטנה מאחורי הבית. הוא מעולם לא קרא ספר על צמחים, ובכל זאת כל מה שנגע בו נראה כאילו צמח. שנים אחר כך שאלתי אותו מה הסוד. הוא חייך ואמר שהסוד הוא סבלנות: אי אפשר לזרז זרע, אפשר רק לתת לו מים ולחכות.",
      [["What did the grandfather keep?", "מה סבא טיפח?", ["A small garden", "A shop", "A boat", "A farm"], ["גינה קטנה", "חנות", "סירה", "חווה"], "נאמר 'a small garden'."], ["What was his secret?", "מה הסוד שלו?", ["Patience", "Money", "Books", "Luck"], ["סבלנות", "כסף", "ספרים", "מזל"], "נאמר 'the secret was patience'."]],
    ),
    L(
      "In today's lesson, we look at the difference between weather and climate. Weather describes conditions on a particular day: rain this morning, sunshine this afternoon. Climate, on the other hand, is the pattern of weather over many years. A single cold winter does not disprove global warming, just as one hot day does not prove it.",
      "בשיעור היום נבחן את ההבדל בין מזג אוויר לאקלים. מזג אוויר מתאר תנאים ביום מסוים: גשם הבוקר, שמש אחר הצהריים. אקלים, לעומת זאת, הוא דפוס מזג האוויר לאורך שנים רבות. חורף קר אחד אינו מפריך התחממות עולמית, כשם שיום חם אחד אינו מוכיח אותה.",
      [["What does weather describe?", "מה מתאר מזג אוויר?", ["Conditions on a particular day", "A pattern over years", "The seasons", "The ocean"], ["תנאים ביום מסוים", "דפוס לאורך שנים", "העונות", "האוקיינוס"], "נאמר 'conditions on a particular day'."], ["What is climate?", "מהו אקלים?", ["The pattern over many years", "Today's rain", "A season", "The wind"], ["הדפוס לאורך שנים רבות", "הגשם של היום", "עונה", "הרוח"], "נאמר 'pattern of weather over many years'."]],
    ),
    L(
      "Thank you for calling the clinic. Our office is closed until Monday morning. If this is a medical emergency, please hang up and call the emergency number. For prescription refills, press one. To change an appointment, press two. Otherwise, please leave your name and number, and we will return your call on the next business day.",
      "תודה שהתקשרתם למרפאה. המשרד סגור עד יום שני בבוקר. אם זה מקרה חירום רפואי, אנא נתקו והתקשרו למספר החירום. לחידוש מרשם הקישו אחת. לשינוי תור הקישו שתיים. אחרת, השאירו שם ומספר, ונחזור אליכם ביום העבודה הבא.",
      [["When does the office open?", "מתי המשרד נפתח?", ["Monday morning", "Tonight", "Sunday", "Friday"], ["יום שני בבוקר", "הלילה", "ראשון", "שישי"], "נאמר 'closed until Monday morning'."], ["What should you press to change an appointment?", "מה להקיש לשינוי תור?", ["Two", "One", "Three", "Zero"], ["שתיים", "אחת", "שלוש", "אפס"], "נאמר 'press two'."]],
    ),
    L(
      "Many people believe that we use only ten percent of our brains. This is a myth. Brain scans show activity in nearly every region, even during sleep. Different tasks use different areas, but over the course of a day, almost the whole brain is involved. The myth survives because it is simple and flattering, not because it is true.",
      "אנשים רבים מאמינים שאנחנו משתמשים רק בעשרה אחוזים מהמוח. זה מיתוס. סריקות מוח מראות פעילות כמעט בכל אזור, גם בשינה. משימות שונות משתמשות באזורים שונים, אבל במהלך יום כמעט כל המוח מעורב. המיתוס שורד כי הוא פשוט ומחמיא, לא כי הוא נכון.",
      [["What is the myth?", "מהו המיתוס?", ["We use ten percent of the brain", "The brain is heavy", "We never sleep", "The brain is small"], ["משתמשים בעשרה אחוזים מהמוח", "המוח כבד", "לא ישנים אף פעם", "המוח קטן"], "נאמר 'only ten percent'."], ["Why does the myth survive?", "למה המיתוס שורד?", ["It is simple and flattering", "It is true", "Scientists say so", "It is new"], ["הוא פשוט ומחמיא", "הוא נכון", "מדענים אומרים", "הוא חדש"], "נאמר 'simple and flattering'."]],
    ),
    L(
      "I moved to this city five years ago, knowing nobody. For the first few months I felt invisible. Then, I joined a small running club, and within weeks the faces on the street started to look familiar. What surprised me most was that friendship did not require grand gestures, only the habit of turning up.",
      "עברתי לעיר הזאת לפני חמש שנים בלי להכיר אף אחד. בחודשים הראשונים הרגשתי בלתי נראה. אז הצטרפתי למועדון ריצה קטן, ותוך שבועות הפנים ברחוב התחילו להיראות מוכרות. מה שהפתיע אותי ביותר היה שחברות לא דרשה מחוות גדולות, רק את ההרגל להופיע.",
      [["How did he feel at first?", "איך הוא הרגיש בהתחלה?", ["Invisible", "Happy", "Angry", "Rich"], ["בלתי נראה", "שמח", "כועס", "עשיר"], "נאמר 'felt invisible'."], ["What does friendship require?", "מה חברות דורשת?", ["The habit of turning up", "Grand gestures", "Money", "Talent"], ["את ההרגל להופיע", "מחוות גדולות", "כסף", "כישרון"], "נאמר 'the habit of turning up'."]],
    ),
    L(
      "Today's lecture concerns the printing press. Before it was invented, books were copied by hand, and a single volume could take months to produce. Once printing spread, ideas traveled faster than ever before. Within a few decades, literacy rose, scientific knowledge was shared more widely, and old authorities found it harder to control what people read.",
      "ההרצאה היום עוסקת בדפוס. לפני שהומצא, ספרים הועתקו ביד, והפקת כרך אחד יכלה להימשך חודשים. ברגע שהדפוס התפשט, רעיונות נעו מהר מתמיד. תוך כמה עשורים האוריינות עלתה, ידע מדעי הופץ באופן נרחב יותר, ורשויות ישנות התקשו יותר לשלוט במה שאנשים קוראים.",
      [["How were books copied before printing?", "איך ספרים הועתקו לפני הדפוס?", ["By hand", "By machine", "By voice", "By light"], ["ביד", "במכונה", "בקול", "באור"], "נאמר 'copied by hand'."], ["What rose after printing spread?", "מה עלה אחרי שהדפוס התפשט?", ["Literacy", "Prices", "Wars", "Taxes"], ["האוריינות", "המחירים", "המלחמות", "המסים"], "נאמר 'literacy rose'."]],
    ),
    L(
      "Before you start the experiment, please put on your gloves and protective glasses. Measure exactly fifty milliliters of the liquid and pour it slowly into the glass container. Do not heat it above sixty degrees. If you notice any strange smell or smoke, stop immediately and tell your teacher.",
      "לפני שמתחילים את הניסוי, אנא עטו כפפות והרכיבו משקפי מגן. מדדו בדיוק חמישים מיליליטר של הנוזל ושפכו אותו לאט לכלי הזכוכית. אל תחממו אותו מעל שישים מעלות. אם אתם שמים לב לריח מוזר או לעשן, עצרו מיד והודיעו למורה.",
      [["What should students wear?", "מה התלמידים צריכים ללבוש?", ["Gloves and protective glasses", "Hats", "Coats", "Shoes"], ["כפפות ומשקפי מגן", "כובעים", "מעילים", "נעליים"], "נאמר 'gloves and protective glasses'."], ["What should they do if they smell smoke?", "מה לעשות אם יש ריח עשן?", ["Stop and tell the teacher", "Continue", "Open the window", "Leave the room"], ["לעצור ולהגיד למורה", "להמשיך", "לפתוח חלון", "לעזוב את החדר"], "נאמר 'stop immediately and tell your teacher'."]],
    ),
    L(
      "People often ask me whether it is too late to learn a language as an adult. The honest answer is that children have some advantages in pronunciation, but adults learn faster in other ways: they understand grammar, they can plan, and they know why they are studying. Motivation, more than age, decides who succeeds.",
      "אנשים שואלים אותי לעיתים קרובות אם מאוחר מדי ללמוד שפה כמבוגר. התשובה הכנה היא שלילדים יש יתרונות מסוימים בהגייה, אבל מבוגרים לומדים מהר יותר בדרכים אחרות: הם מבינים דקדוק, יכולים לתכנן, ויודעים למה הם לומדים. מוטיבציה, יותר מגיל, מחליטה מי מצליח.",
      [["What advantage do children have?", "איזה יתרון יש לילדים?", ["Pronunciation", "Grammar", "Planning", "Money"], ["הגייה", "דקדוק", "תכנון", "כסף"], "נאמר 'advantages in pronunciation'."], ["What decides who succeeds?", "מה מחליט מי מצליח?", ["Motivation", "Age", "Luck", "Wealth"], ["מוטיבציה", "גיל", "מזל", "עושר"], "נאמר 'motivation, more than age'."]],
    ),
    L(
      "Last night, the city council voted to close the old bridge to cars. Supporters say the structure is unsafe and that traffic should use the new tunnel. Opponents argue that shops nearby will lose customers. The council promised to repair the bridge for walkers and cyclists, and to review the decision after one year.",
      "אמש מועצת העיר הצביעה לסגור את הגשר הישן לכלי רכב. תומכים אומרים שהמבנה לא בטוח ושהתנועה צריכה להשתמש במנהרה החדשה. מתנגדים טוענים שחנויות בסביבה יאבדו לקוחות. המועצה הבטיחה לתקן את הגשר להולכי רגל ולרוכבי אופניים, ולבחון מחדש את ההחלטה אחרי שנה.",
      [["What did the council vote to do?", "על מה המועצה הצביעה?", ["Close the old bridge to cars", "Build a bridge", "Open a shop", "Close the tunnel"], ["לסגור את הגשר הישן לרכבים", "לבנות גשר", "לפתוח חנות", "לסגור את המנהרה"], "נאמר 'close the old bridge to cars'."], ["Who will still use the bridge?", "מי עדיין ישתמש בגשר?", ["Walkers and cyclists", "Trucks", "Buses", "Nobody"], ["הולכי רגל ורוכבי אופניים", "משאיות", "אוטובוסים", "אף אחד"], "נאמר 'walkers and cyclists'."]],
    ),
    L(
      "Honey never spoils. Archaeologists have found jars of honey in ancient tombs that were still safe to eat after thousands of years. The reason is chemical: honey contains very little water, and it is acidic, which prevents bacteria from growing. Sealed in a clean jar, it can in theory last forever.",
      "דבש לא מתקלקל. ארכאולוגים מצאו צנצנות דבש בקברים עתיקים שעדיין היו בטוחות לאכילה אחרי אלפי שנים. הסיבה כימית: בדבש יש מעט מאוד מים, והוא חומצי, מה שמונע מחיידקים לגדול. סגור בצנצנת נקייה, הוא יכול בתיאוריה להישמר לנצח.",
      [["Where was ancient honey found?", "איפה נמצא דבש עתיק?", ["In tombs", "In shops", "In rivers", "In caves of ice"], ["בקברים", "בחנויות", "בנהרות", "במערות קרח"], "נאמר 'in ancient tombs'."], ["Why does honey not spoil?", "למה דבש לא מתקלקל?", ["It has little water and is acidic", "It is sweet", "It is cold", "It is dark"], ["יש בו מעט מים והוא חומצי", "הוא מתוק", "הוא קר", "הוא כהה"], "נאמר 'very little water... acidic'."]],
    ),
    L(
      "Good evening. In tonight's program, we speak with a teacher who has spent thirty years in the same school. She says the biggest change is not technology but attention: students find it harder to sit quietly with a difficult text. Her solution is simple: she asks them to read for ten minutes every day, without any screen.",
      "ערב טוב. בתוכנית הערב אנחנו משוחחים עם מורה שבילתה שלושים שנה באותו בית ספר. היא אומרת שהשינוי הגדול ביותר אינו הטכנולוגיה אלא הקשב: תלמידים מתקשים יותר לשבת בשקט עם טקסט קשה. הפתרון שלה פשוט: היא מבקשת מהם לקרוא עשר דקות בכל יום, בלי שום מסך.",
      [["How long has she taught at the school?", "כמה זמן היא מלמדת בבית הספר?", ["Thirty years", "Ten years", "Five years", "One year"], ["שלושים שנה", "עשר שנים", "חמש שנים", "שנה"], "נאמר 'thirty years'."], ["What is her solution?", "מה הפתרון שלה?", ["Ten minutes of reading without a screen", "More homework", "Longer lessons", "New computers"], ["עשר דקות קריאה בלי מסך", "יותר שיעורי בית", "שיעורים ארוכים יותר", "מחשבים חדשים"], "נאמר 'read for ten minutes... without any screen'."]],
    ),
    L(
      "I would like to say a few words about my colleague, who is retiring today. For twenty years, she has been the first to arrive and the last to leave. She trained dozens of young engineers, and many of them now lead their own teams. We will miss her humor, her patience and her habit of asking the question nobody else dared to ask.",
      "אני רוצה לומר כמה מילים על עמיתתי, שפורשת היום. במשך עשרים שנה היא הייתה הראשונה להגיע והאחרונה לעזוב. היא הכשירה עשרות מהנדסים צעירים, ורבים מהם מובילים כעת צוותים משלהם. נתגעגע להומור שלה, לסבלנות שלה ולהרגל שלה לשאול את השאלה שאף אחד אחר לא העז לשאול.",
      [["What is happening today?", "מה קורה היום?", ["A colleague is retiring", "A new job starts", "A meeting ends", "A test begins"], ["עמיתה פורשת", "עבודה חדשה מתחילה", "פגישה מסתיימת", "מבחן מתחיל"], "נאמר 'who is retiring today'."], ["What will they miss?", "למה הם יתגעגעו?", ["Her humor and patience", "Her car", "Her office", "Her salary"], ["להומור ולסבלנות שלה", "למכונית שלה", "למשרד שלה", "למשכורת שלה"], "נאמר 'her humor, her patience'."]],
    ),
    L(
      "Scientists have announced a surprising result. In a long experiment, volunteers who walked for thirty minutes in a park scored higher on a memory test than those who walked the same distance on a busy street. The researchers think that natural settings allow the mind to rest, so that attention recovers more quickly.",
      "מדענים הודיעו על תוצאה מפתיעה. בניסוי ארוך, מתנדבים שהלכו שלושים דקות בפארק השיגו ציון גבוה יותר במבחן זיכרון מאלה שהלכו אותו מרחק ברחוב סואן. החוקרים סבורים שסביבות טבעיות מאפשרות למוח לנוח, כך שהקשב מתאושש מהר יותר.",
      [["Who scored higher?", "מי השיג ציון גבוה יותר?", ["Those who walked in a park", "Those on a street", "Those who sat", "Those who ran"], ["אלה שהלכו בפארק", "אלה ברחוב", "אלה שישבו", "אלה שרצו"], "נאמר 'walked for thirty minutes in a park'."], ["Why, according to researchers?", "למה, לפי החוקרים?", ["Nature lets the mind rest", "Parks are quiet", "Walking is slow", "Streets are long"], ["הטבע מאפשר למוח לנוח", "הפארקים שקטים", "ההליכה איטית", "הרחובות ארוכים"], "נאמר 'allow the mind to rest'."]],
    ),
    L(
      "Welcome back to the show. Our next caller has a question about saving money. She earns a modest salary and wonders whether it is better to pay off her debt first or to start saving. The general advice is to clear high interest debt quickly, because it grows faster than most savings, but to keep a small emergency fund in case of surprises.",
      "ברוכים השבים לתוכנית. המתקשרת הבאה שלנו שואלת על חיסכון בכסף. היא מרוויחה משכורת צנועה ומתלבטת אם עדיף לפרוע את החוב קודם או להתחיל לחסוך. העצה הכללית היא לפרוע מהר חוב בריבית גבוהה, כי הוא גדל מהר יותר מרוב החסכונות, אבל לשמור קרן חירום קטנה למקרה של הפתעות.",
      [["What is her question?", "מה השאלה שלה?", ["Pay debt or save first", "Buy a car", "Change jobs", "Move to a new home"], ["לפרוע חוב או לחסוך קודם", "לקנות מכונית", "להחליף עבודה", "לעבור דירה"], "נאמר 'pay off her debt first or to start saving'."], ["What should she keep?", "מה כדאי שתשמור?", ["A small emergency fund", "Nothing", "A big loan", "Cash only"], ["קרן חירום קטנה", "כלום", "הלוואה גדולה", "רק מזומן"], "נאמר 'a small emergency fund'."]],
    ),
    L(
      "The story begins on a quiet island, where a lighthouse keeper discovers a message in a bottle. The writer is a young girl who lived there a century earlier. As he reads her words, he realizes that her fears about the sea are very similar to his own. The novel is, above all, about how strangers across time can understand each other.",
      "הסיפור מתחיל באי שקט, שבו שומר מגדלור מגלה הודעה בבקבוק. הכותבת היא ילדה צעירה שחיה שם מאה שנה קודם. כשהוא קורא את דבריה הוא מבין שהפחדים שלה מהים דומים מאוד לשלו. הרומן עוסק, מעל הכול, באופן שבו זרים מתקופות שונות יכולים להבין זה את זה.",
      [["What does the keeper find?", "מה השומר מוצא?", ["A message in a bottle", "A map", "A ship", "A key"], ["הודעה בבקבוק", "מפה", "ספינה", "מפתח"], "נאמר 'a message in a bottle'."], ["What is the novel about?", "על מה הרומן?", ["Strangers understanding each other across time", "A war", "A trip", "A family fight"], ["זרים מתקופות שונות שמבינים זה את זה", "מלחמה", "טיול", "ריב משפחתי"], "נאמר 'strangers across time'."]],
    ),
  ],
};
