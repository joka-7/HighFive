// Round 32 of additional Reading and Listening content — C1, batch 3 (20 + 20).
//
// Themes: culture, art, music and history. Same shape as the earlier rounds.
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

export const MORE_READINGS32 = {
  C1: [
    R(
      "Why Museums Still Matter (למה מוזיאונים עדיין חשובים)",
      "In an age when almost any image can be viewed on a screen, museums might seem unnecessary. Yet standing in front of an original object produces a different feeling: we sense its size, its age and the hands that made it. Museums also preserve objects that would otherwise be lost, giving future generations a direct link with the past.",
      "בעידן שבו כמעט כל תמונה אפשר לראות על מסך, מוזיאונים עשויים להיראות מיותרים. ובכל זאת, לעמוד מול אובייקט מקורי יוצר תחושה אחרת: אנחנו חשים את גודלו, את גילו ואת הידיים שיצרו אותו. מוזיאונים גם שומרים חפצים שאחרת היו אובדים, ונותנים לדורות הבאים קשר ישיר עם העבר.",
      [["unnecessary", "adjective", "לא צריך", "It was unnecessary to shout.", "מיותר"], ["preserve", "verb", "לשמור שלא ייהרס", "We must preserve old buildings.", "לשמר"]],
      [["What do we sense in front of an original?", "מה חשים מול מקור?", ["Its size and age", "Nothing", "Its price", "Its color only"], ["את גודלו וגילו", "כלום", "את מחירו", "רק את צבעו"], "כתוב 'size, its age'."], ["What do museums preserve?", "מה מוזיאונים שומרים?", ["Objects that would be lost", "Money", "Food", "Cars"], ["חפצים שהיו אובדים", "כסף", "אוכל", "מכוניות"], "כתוב 'would otherwise be lost'."]],
    ),
    R(
      "The Power of Music (כוחה של מוזיקה)",
      "Music is found in every known human culture, and it seems to affect us at a very deep level. A slow melody can calm the heart, while a fast rhythm raises energy. Doctors use music to help patients with memory loss, because familiar songs often awaken memories that other methods fail to reach.",
      "מוזיקה קיימת בכל תרבות אנושית ידועה, ונראה שהיא משפיעה עלינו ברמה עמוקה מאוד. מנגינה איטית יכולה להרגיע את הלב, ואילו קצב מהיר מעלה אנרגיה. רופאים משתמשים במוזיקה כדי לעזור לחולים עם אובדן זיכרון, כי שירים מוכרים מעוררים לעיתים קרובות זיכרונות ששיטות אחרות לא מצליחות להגיע אליהם.",
      [["melody", "noun", "סדרת צלילים שיוצרת שיר", "I love this melody.", "מנגינה"], ["awaken", "verb", "להעיר", "The noise awakened him.", "לעורר"]],
      [["Where is music found?", "איפה מוזיקה נמצאת?", ["In every known culture", "Only in cities", "Only in Europe", "In few places"], ["בכל תרבות ידועה", "רק בערים", "רק באירופה", "במעט מקומות"], "כתוב 'every known human culture'."], ["Why do doctors use music?", "למה רופאים משתמשים במוזיקה?", ["To awaken memories", "To make noise", "To put people to sleep", "To earn money"], ["כדי לעורר זיכרונות", "כדי לעשות רעש", "כדי להרדים", "כדי להרוויח"], "כתוב 'awaken memories'."]],
    ),
    R(
      "Reading Aloud (קריאה בקול)",
      "Reading aloud to children has benefits that last far beyond childhood. Listening to stories builds vocabulary and teaches the rhythm of language. Perhaps more important, it creates a shared moment between adult and child. Teachers report that students who were read to regularly at home often become confident readers themselves.",
      "לקריאה בקול לילדים יש יתרונות שנמשכים הרבה מעבר לילדות. האזנה לסיפורים בונה אוצר מילים ומלמדת את קצב השפה. אולי חשוב יותר, היא יוצרת רגע משותף בין מבוגר לילד. מורים מדווחים שתלמידים שקראו להם באופן קבוע בבית נעשים לעיתים קרובות קוראים בטוחים בעצמם.",
      [["vocabulary", "noun", "המילים שאדם יודע", "She has a large vocabulary.", "אוצר מילים"], ["confident", "adjective", "בטוח בעצמו", "He is a confident speaker.", "בטוח"]],
      [["What does listening to stories build?", "מה האזנה לסיפורים בונה?", ["Vocabulary", "Muscles", "Money", "Houses"], ["אוצר מילים", "שרירים", "כסף", "בתים"], "כתוב 'builds vocabulary'."], ["What do these students often become?", "מה התלמידים האלה נעשים לעיתים קרובות?", ["Confident readers", "Tired", "Bored", "Angry"], ["קוראים בטוחים", "עייפים", "משועממים", "כועסים"], "כתוב 'confident readers'."]],
    ),
    R(
      "The Printing of Maps (הדפסת מפות)",
      "Early maps were works of art as well as tools, drawn by hand and decorated with ships and sea monsters. As explorers returned with accurate measurements, mapmakers corrected their errors. Yet every map, even a modern one, reflects a point of view: what to include, what to leave out and where to place the center.",
      "מפות מוקדמות היו יצירות אמנות וגם כלים, צוירו ביד וקושטו בספינות ובמפלצות ים. כשחוקרים חזרו עם מדידות מדויקות, יוצרי מפות תיקנו את טעויותיהם. ובכל זאת, כל מפה, גם מודרנית, משקפת נקודת מבט: מה לכלול, מה להשמיט ואיפה למקם את המרכז.",
      [["accurate", "adjective", "מדויק", "An accurate report.", "מדויק"], ["decorated", "verb", "קישט", "She decorated the room.", "קישט"]],
      [["How were early maps made?", "איך נעשו מפות מוקדמות?", ["Drawn by hand", "Printed by machine", "Photographed", "Carved in stone"], ["צוירו ביד", "הודפסו במכונה", "צולמו", "נחצבו באבן"], "כתוב 'drawn by hand'."], ["What does every map reflect?", "מה כל מפה משקפת?", ["A point of view", "A mistake", "A color", "A sound"], ["נקודת מבט", "טעות", "צבע", "צליל"], "כתוב 'a point of view'."]],
    ),
    R(
      "The Silent Film (הסרט האילם)",
      "Before sound arrived in cinema, films told stories through images, gestures and short written captions. Actors had to express emotion with their faces and bodies alone, and the best of them became famous around the world. Today, many viewers are surprised by how much a silent film can communicate without a single spoken word.",
      "לפני שהצליל הגיע לקולנוע, סרטים סיפרו סיפורים באמצעות תמונות, מחוות וכתוביות קצרות. שחקנים נאלצו לבטא רגש רק בפניהם ובגופם, והטובים שבהם נעשו מפורסמים בכל העולם. כיום צופים רבים מופתעים מכמה סרט אילם יכול להעביר בלי מילה מדוברת אחת.",
      [["captions", "noun", "טקסט קצר שמופיע ליד תמונה", "The captions explain the scene.", "כתוביות"], ["gestures", "noun", "תנועות ידיים וגוף", "He used gestures.", "מחוות"]],
      [["How did silent films tell stories?", "איך סרטים אילמים סיפרו סיפורים?", ["With images, gestures and captions", "With songs", "With books", "With radio"], ["בתמונות, מחוות וכתוביות", "בשירים", "בספרים", "ברדיו"], "כתוב 'images, gestures and short written captions'."], ["What surprises viewers today?", "מה מפתיע צופים היום?", ["How much can be communicated", "How long they are", "How cheap they are", "How loud they are"], ["כמה אפשר להעביר", "כמה הם ארוכים", "כמה הם זולים", "כמה הם רועשים"], "כתוב 'how much a silent film can communicate'."]],
    ),
    R(
      "Ancient Roads (דרכים עתיקות)",
      "The Romans built roads so well that some of them are still in use two thousand years later. They dug deep foundations, laid stones in careful layers and shaped the surface so that rain could run off. The network allowed armies, traders and messengers to travel quickly, and it helped to hold a vast empire together.",
      "הרומאים בנו דרכים כל כך טוב שחלקן עדיין בשימוש אחרי אלפיים שנה. הם חפרו יסודות עמוקים, הניחו אבנים בשכבות מוקפדות ועיצבו את פני השטח כך שהגשם יוכל לזרום. הרשת אפשרה לצבאות, לסוחרים ולשליחים לנסוע מהר, ועזרה להחזיק יחד אימפריה עצומה.",
      [["foundations", "noun", "החלק התחתון של מבנה", "The foundations are strong.", "יסודות"], ["empire", "noun", "מדינה גדולה ששולטת באחרות", "The Roman Empire.", "אימפריה"]],
      [["How long have some roads lasted?", "כמה זמן החזיקו מעמד חלק מהדרכים?", ["Two thousand years", "Ten years", "One century", "Fifty years"], ["אלפיים שנה", "עשר שנים", "מאה שנה", "חמישים שנה"], "כתוב 'two thousand years'."], ["What did the roads help to do?", "במה הדרכים עזרו?", ["Hold the empire together", "Sell food", "Build ships", "Grow crops"], ["להחזיק את האימפריה יחד", "למכור אוכל", "לבנות ספינות", "לגדל יבולים"], "כתוב 'hold a vast empire together'."]],
    ),
    R(
      "The Poet and the City (המשורר והעיר)",
      "Many poets have written about the city as a place of both beauty and loneliness. In their verses, crowded streets, bright windows and passing strangers become symbols of modern life. Reading such poems can make an ordinary journey to work feel different, as if the familiar street suddenly held a hidden story.",
      "משוררים רבים כתבו על העיר כעל מקום של יופי ובדידות גם יחד. בשיריהם, רחובות צפופים, חלונות מוארים וזרים חולפים נעשים סמלים של החיים המודרניים. קריאת שירים כאלה יכולה לגרום לנסיעה רגילה לעבודה להרגיש אחרת, כאילו הרחוב המוכר החזיק פתאום סיפור נסתר.",
      [["verses", "noun", "שורות של שיר", "She wrote beautiful verses.", "בתים"], ["symbols", "noun", "דברים שמייצגים רעיון", "A dove is a symbol of peace.", "סמלים"]],
      [["How do poets see the city?", "איך משוררים רואים את העיר?", ["Beauty and loneliness", "Only danger", "Only money", "Only noise"], ["יופי ובדידות", "רק סכנה", "רק כסף", "רק רעש"], "כתוב 'beauty and loneliness'."], ["What can poems change?", "מה שירים יכולים לשנות?", ["How a journey feels", "The weather", "The prices", "The rules"], ["איך נסיעה מרגישה", "מזג האוויר", "המחירים", "החוקים"], "כתוב 'feel different'."]],
    ),
    R(
      "A Lost Language (שפה שאבדה)",
      "By one widely quoted estimate, every two weeks, somewhere in the world, a language dies when its last speaker passes away. With it disappear stories, songs and a unique way of describing the world. Linguists work with elderly speakers to record words and grammar, while communities try to teach the language to the young before it is too late.",
      "לפי הערכה מוכרת, כל שבועיים, איפשהו בעולם, שפה מתה כשהדובר האחרון שלה נפטר. איתה נעלמים סיפורים, שירים ודרך ייחודית לתאר את העולם. בלשנים עובדים עם דוברים קשישים כדי לתעד מילים ודקדוק, ואילו קהילות מנסות ללמד את השפה לצעירים לפני שיהיה מאוחר מדי.",
      [["linguists", "noun", "אנשים שחוקרים שפה", "Linguists study languages.", "בלשנים"], ["unique", "adjective", "יחיד במינו", "A unique idea.", "ייחודי"]],
      [["How often does a language die?", "באיזו תדירות שפה מתה?", ["Every two weeks", "Every year", "Every day", "Every century"], ["כל שבועיים", "כל שנה", "כל יום", "כל מאה"], "כתוב 'every two weeks'."], ["What do linguists do?", "מה בלשנים עושים?", ["Record words and grammar", "Sell books", "Build schools", "Write news"], ["מתעדים מילים ודקדוק", "מוכרים ספרים", "בונים בתי ספר", "כותבים חדשות"], "כתוב 'record words and grammar'."]],
    ),
    R(
      "The Theater of Ancient Greece (התיאטרון ביוון העתיקה)",
      "Greek theaters were built into hillsides so that thousands of spectators could see and hear the actors. The plays explored questions that still concern us: justice, power and the limits of human control. Performers wore masks, which made their expressions visible from a distance and allowed one actor to play several roles.",
      "תיאטראות יווניים נבנו בצלעות גבעות כדי שאלפי צופים יוכלו לראות ולשמוע את השחקנים. ההצגות בחנו שאלות שעדיין מעסיקות אותנו: צדק, כוח וגבולות השליטה האנושית. המבצעים חבשו מסכות, שהפכו את הבעותיהם לנראות מרחוק ואפשרו לשחקן אחד לשחק כמה תפקידים.",
      [["spectators", "noun", "אנשים שצופים", "The spectators cheered.", "צופים"], ["justice", "noun", "הגינות לפי החוק", "They want justice.", "צדק"]],
      [["Where were Greek theaters built?", "איפה נבנו תיאטראות יווניים?", ["Into hillsides", "Under the sea", "In the desert", "In forests"], ["בצלעות גבעות", "מתחת לים", "במדבר", "ביערות"], "כתוב 'built into hillsides'."], ["Why did actors wear masks?", "למה שחקנים חבשו מסכות?", ["To show expressions from afar", "To hide", "To be warm", "To be funny"], ["להראות הבעות מרחוק", "להסתתר", "להתחמם", "להצחיק"], "כתוב 'visible from a distance'."]],
    ),
    R(
      "The Photograph That Changed Opinion (התצלום ששינה דעות)",
      "Occasionally, a single photograph can change how a nation thinks. An image of a child in a war zone, for example, may reach people who have ignored hundreds of written reports. The power of such pictures raises difficult questions about the photographer's responsibility, and about whether the people shown have given their permission.",
      "לעיתים תצלום אחד יכול לשנות איך אומה חושבת. תמונה של ילד באזור מלחמה, למשל, עשויה להגיע לאנשים שהתעלמו ממאות דוחות כתובים. כוחן של תמונות כאלה מעלה שאלות קשות על אחריות הצלם, ועל השאלה אם האנשים המצולמים נתנו את הסכמתם.",
      [["nation", "noun", "מדינה ועם", "The nation voted.", "אומה"], ["responsibility", "noun", "חובה לטפל במשהו", "It is your responsibility.", "אחריות"]],
      [["What can one photograph do?", "מה תצלום אחד יכול לעשות?", ["Change how a nation thinks", "Stop a war", "Make a law", "Build a house"], ["לשנות איך אומה חושבת", "לעצור מלחמה", "ליצור חוק", "לבנות בית"], "כתוב 'change how a nation thinks'."], ["What questions arise?", "אילו שאלות עולות?", ["About the photographer's responsibility", "About the camera's price", "About light", "About paper"], ["על אחריות הצלם", "על מחיר המצלמה", "על אור", "על נייר"], "כתוב 'photographer's responsibility'."]],
    ),
    R(
      "Craftsmanship (אומנות)",
      "In a world of mass production, handmade objects have acquired a new value. A craftsman may spend days shaping a single chair, adjusting each curve until it feels right. Buyers pay more for such work not only for its quality but for the sense that a person's skill and patience are held in the object.",
      "בעולם של ייצור המוני, חפצים בעבודת יד רכשו ערך חדש. בעל מלאכה עשוי להקדיש ימים לעיצוב כיסא אחד, ולהתאים כל עיקול עד שהוא מרגיש נכון. קונים משלמים יותר על עבודה כזאת לא רק בגלל איכותה אלא בגלל התחושה שמיומנותו וסבלנותו של אדם טמונות בחפץ.",
      [["craftsman", "noun", "אדם שמכין דברים ביד במיומנות", "The craftsman made a table.", "בעל מלאכה"], ["acquired", "verb", "קיבל", "She acquired new skills.", "רכש"]],
      [["What have handmade objects acquired?", "מה חפצים בעבודת יד רכשו?", ["A new value", "A low price", "A bad name", "A big size"], ["ערך חדש", "מחיר נמוך", "שם רע", "גודל גדול"], "כתוב 'a new value'."], ["Why do buyers pay more?", "למה קונים משלמים יותר?", ["Skill and patience are held in it", "It is large", "It is shiny", "It is cheap"], ["מיומנות וסבלנות טמונות בו", "הוא גדול", "הוא נוצץ", "הוא זול"], "כתוב 'skill and patience'."]],
    ),
    R(
      "The Invention of the Novel (המצאת הרומן)",
      "The novel, as we know it, developed in Europe a few centuries ago, when growing numbers of people could read and afford books. Unlike older tales of heroes and kings, the novel looked at the inner lives of ordinary people. By following a character's thoughts over hundreds of pages, readers learned to imagine other minds.",
      "הרומן כפי שאנחנו מכירים אותו התפתח באירופה לפני כמה מאות שנים, כשמספר גדל של אנשים יכלו לקרוא ולהרשות לעצמם ספרים. בניגוד לסיפורים ישנים על גיבורים ומלכים, הרומן בחן את חייהם הפנימיים של אנשים רגילים. במעקב אחר מחשבותיה של דמות לאורך מאות עמודים, קוראים למדו לדמיין נפשות אחרות.",
      [["tales", "noun", "סיפורים", "Old tales of kings.", "סיפורים"], ["inner", "adjective", "פנימי", "Inner peace.", "פנימי"]],
      [["When did the novel develop?", "מתי הרומן התפתח?", ["When more people could read", "In ancient times", "Last year", "During a war"], ["כשיותר אנשים יכלו לקרוא", "בימי קדם", "בשנה שעברה", "במלחמה"], "כתוב 'could read and afford books'."], ["What did readers learn?", "מה קוראים למדו?", ["To imagine other minds", "To count", "To draw", "To sing"], ["לדמיין נפשות אחרות", "לספור", "לצייר", "לשיר"], "כתוב 'imagine other minds'."]],
    ),
    R(
      "Festivals around the World (פסטיבלים ברחבי העולם)",
      "Almost every society holds festivals, from harvest celebrations to religious holidays. They bring people together, mark the passing of the year and pass traditions to younger generations. Anthropologists note that, though the details differ, festivals often share common features: special food, music and a temporary break from daily routine.",
      "כמעט כל חברה מקיימת פסטיבלים, מחגיגות קציר ועד חגים דתיים. הם מקרבים אנשים, מציינים את חלוף השנה ומעבירים מסורות לדורות צעירים. אנתרופולוגים מציינים שאף שהפרטים שונים, לפסטיבלים יש לעיתים קרובות מאפיינים משותפים: אוכל מיוחד, מוזיקה והפסקה זמנית מהשגרה היומית.",
      [["harvest", "noun", "אסיף של יבולים", "The harvest was good.", "קציר"], ["routine", "noun", "הדברים שעושים כל יום", "My daily routine.", "שגרה"]],
      [["What do festivals do?", "מה פסטיבלים עושים?", ["Bring people together", "Divide people", "Close shops", "Stop work forever"], ["מקרבים אנשים", "מפלגים אנשים", "סוגרים חנויות", "עוצרים עבודה לתמיד"], "כתוב 'bring people together'."], ["What features are common?", "אילו מאפיינים משותפים?", ["Special food and music", "Rain", "Fear", "Silence"], ["אוכל מיוחד ומוזיקה", "גשם", "פחד", "שקט"], "כתוב 'special food, music'."]],
    ),
    R(
      "Learning an Instrument as an Adult (ללמוד כלי נגינה כמבוגר)",
      "Many adults believe it is too late to learn an instrument, but teachers disagree. Adults may progress more slowly in finger speed, yet they bring discipline and a clear sense of what they want to play. Even twenty minutes of daily practice can lead to real improvement within months, and the pleasure of making music is available at any age.",
      "מבוגרים רבים מאמינים שמאוחר מדי ללמוד כלי נגינה, אבל מורים חולקים על כך. מבוגרים אולי מתקדמים לאט יותר במהירות האצבעות, אבל הם מביאים משמעת ותחושה ברורה של מה הם רוצים לנגן. אפילו עשרים דקות של תרגול יומי יכולות להוביל לשיפור אמיתי תוך חודשים, והתענוג שביצירת מוזיקה זמין בכל גיל.",
      [["progress", "verb", "להתקדם", "She progressed quickly.", "להתקדם"], ["discipline", "noun", "שליטה עצמית", "He has discipline.", "משמעת"]],
      [["What do adults bring?", "מה מבוגרים מביאים?", ["Discipline", "Speed", "Free time", "Money"], ["משמעת", "מהירות", "זמן פנוי", "כסף"], "כתוב 'bring discipline'."], ["How much practice can lead to improvement?", "כמה תרגול יכול להוביל לשיפור?", ["Twenty minutes daily", "Ten hours a day", "One hour a month", "Never enough"], ["עשרים דקות ביום", "עשר שעות ביום", "שעה בחודש", "אף פעם לא מספיק"], "כתוב 'twenty minutes of daily practice'."]],
    ),
    R(
      "The Legend of the Library of Alexandria (אגדת ספריית אלכסנדריה)",
      "In the ancient city of Alexandria, rulers gathered hundreds of thousands of scrolls from across the known world. Scholars came to study mathematics, medicine and astronomy. The library's destruction became a symbol of lost knowledge, although historians now believe it declined slowly over many years rather than burning in a single night.",
      "בעיר העתיקה אלכסנדריה שליטים אספו מאות אלפי מגילות מכל העולם הידוע. חוקרים באו ללמוד מתמטיקה, רפואה ואסטרונומיה. חורבן הספרייה נעשה סמל לידע אבוד, אף שהיסטוריונים מאמינים כעת שהיא דעכה לאט לאורך שנים רבות ולא נשרפה בלילה אחד.",
      [["scrolls", "noun", "גלילי נייר עתיקים", "The scrolls were old.", "מגילות"], ["astronomy", "noun", "חקר הכוכבים", "She studies astronomy.", "אסטרונומיה"]],
      [["What did rulers gather?", "מה שליטים אספו?", ["Scrolls", "Swords", "Ships", "Coins"], ["מגילות", "חרבות", "ספינות", "מטבעות"], "כתוב 'scrolls'."], ["What do historians now believe?", "מה היסטוריונים מאמינים?", ["It declined slowly", "It burned in a night", "It still exists", "It was never built"], ["היא דעכה לאט", "היא נשרפה בלילה", "היא עדיין קיימת", "היא לא נבנתה"], "כתוב 'declined slowly'."]],
    ),
    R(
      "A Walk through Time (טיול בזמן)",
      "In old European towns, walking through narrow streets can feel like traveling through time. Each building records a different century: a stone arch from the Middle Ages, a painted front from the eighteenth century, a modern window set into an ancient wall. Residents and visitors alike share the sense of living inside a story that is still being written.",
      "בערים אירופיות ישנות, ללכת ברחובות צרים יכול להרגיש כמו מסע בזמן. כל בניין מתעד מאה אחרת: קשת אבן מימי הביניים, חזית צבועה מהמאה השמונה עשרה, חלון מודרני בתוך קיר עתיק. תושבים ומבקרים כאחד חולקים את התחושה שהם חיים בתוך סיפור שעדיין נכתב.",
      [["narrow", "adjective", "לא רחב", "A narrow street.", "צר"], ["records", "verb", "שומר תיעוד", "The wall records history.", "מתעד"]],
      [["How can walking feel?", "איך הליכה יכולה להרגיש?", ["Like traveling through time", "Like swimming", "Like flying", "Like sleeping"], ["כמו מסע בזמן", "כמו שחייה", "כמו טיסה", "כמו שינה"], "כתוב 'traveling through time'."], ["What does each building record?", "מה כל בניין מתעד?", ["A different century", "A song", "A meal", "A game"], ["מאה אחרת", "שיר", "ארוחה", "משחק"], "כתוב 'a different century'."]],
    ),
    R(
      "The Comedy of Everyday Life (הקומדיה של היומיום)",
      "Why do we laugh? One theory says that laughter comes from surprise: we expect one thing, and something different happens. Another suggests it is a social signal that shows we are safe. Whatever the cause, shared laughter builds closeness, which may explain why couples and friends often remember best the moments when they laughed together.",
      "למה אנחנו צוחקים? תיאוריה אחת אומרת שצחוק בא מהפתעה: אנחנו מצפים לדבר אחד, ומשהו אחר קורה. אחרת מציעה שזה אות חברתי שמראה שאנחנו בטוחים. תהא הסיבה אשר תהא, צחוק משותף בונה קרבה, מה שאולי מסביר למה זוגות וחברים זוכרים לעיתים קרובות הכי טוב את הרגעים שבהם צחקו יחד.",
      [["theory", "noun", "הסבר לא מוכח", "A new theory.", "תיאוריה"], ["closeness", "noun", "היות קרוב", "They feel closeness.", "קרבה"]],
      [["What does one theory say about laughter?", "מה תיאוריה אחת אומרת על צחוק?", ["It comes from surprise", "It comes from fear", "It comes from pain", "It comes from sleep"], ["בא מהפתעה", "בא מפחד", "בא מכאב", "בא משינה"], "כתוב 'comes from surprise'."], ["What does shared laughter build?", "מה צחוק משותף בונה?", ["Closeness", "Noise", "Rules", "Debt"], ["קרבה", "רעש", "חוקים", "חוב"], "כתוב 'builds closeness'."]],
    ),
    R(
      "The Dictionary Makers (יוצרי המילונים)",
      "Dictionary makers do not decide what words should mean; they observe how people actually use them. Teams of editors read newspapers, books and online texts, looking for new words and changes of meaning. When a word appears often enough and in enough places, it earns an entry, which is why dictionaries must be updated again and again.",
      "יוצרי מילונים אינם מחליטים מה צריכה להיות משמעותן של מילים; הם בוחנים איך אנשים באמת משתמשים בהן. צוותים של עורכים קוראים עיתונים, ספרים וטקסטים ברשת, ומחפשים מילים חדשות ושינויי משמעות. כשמילה מופיעה מספיק פעמים ובמספיק מקומות, היא זוכה לערך, ולכן יש לעדכן מילונים שוב ושוב.",
      [["editors", "noun", "אנשים שמכינים טקסט לפרסום", "The editors checked the text.", "עורכים"], ["entry", "noun", "מילה אחת במילון", "Look up the entry.", "ערך"]],
      [["What do dictionary makers observe?", "מה יוצרי מילונים בוחנים?", ["How people use words", "How people walk", "How people vote", "How people dress"], ["איך אנשים משתמשים במילים", "איך אנשים הולכים", "איך אנשים מצביעים", "איך אנשים מתלבשים"], "כתוב 'how people actually use them'."], ["When does a word earn an entry?", "מתי מילה זוכה לערך?", ["When it appears often enough", "When it is old", "When it is long", "When it is rare"], ["כשהיא מופיעה מספיק", "כשהיא ישנה", "כשהיא ארוכה", "כשהיא נדירה"], "כתוב 'often enough'."]],
    ),
  ],
};

export const MORE_LISTENINGS32 = {
  C1: [
    L(
      "Welcome to the national gallery. Our guide today will take you through the nineteenth century rooms, where you will see landscapes, portraits and some of the earliest experiments with photography. Please do not touch the paintings, and remember that flash photography is not allowed. The tour lasts about forty five minutes.",
      "ברוכים הבאים לגלריה הלאומית. המדריך שלנו היום ייקח אתכם בין חדרי המאה התשע עשרה, שבהם תראו נופים, דיוקנאות וכמה מהניסויים המוקדמים ביותר בצילום. אנא אל תיגעו בציורים, וזכרו שאסור לצלם עם פלאש. הסיור נמשך כארבעים וחמש דקות.",
      [["What will visitors see?", "מה המבקרים יראו?", ["Landscapes and portraits", "Machines", "Animals", "Cars"], ["נופים ודיוקנאות", "מכונות", "בעלי חיים", "מכוניות"], "נאמר 'landscapes, portraits'."], ["What is not allowed?", "מה אסור?", ["Flash photography", "Walking", "Talking", "Sitting"], ["צילום עם פלאש", "הליכה", "דיבור", "ישיבה"], "נאמר 'flash photography is not allowed'."]],
    ),
    L(
      "I grew up in a house full of music. My mother played the piano every evening, and my father sang while he cooked. Although I never became a musician, those sounds taught me that music is not a performance but a way of living together. Even now, a few notes of her favorite piece can bring me back to that kitchen.",
      "גדלתי בבית מלא מוזיקה. אמי ניגנה בפסנתר כל ערב, ואבי שר בזמן שבישל. אף שמעולם לא נעשיתי מוזיקאית, הצלילים האלה לימדו אותי שמוזיקה אינה הופעה אלא דרך לחיות יחד. גם עכשיו, כמה תווים מהיצירה האהובה עליה יכולים להחזיר אותי לאותו מטבח.",
      [["What did her mother play?", "מה אמה ניגנה?", ["The piano", "The guitar", "The drum", "The violin"], ["פסנתר", "גיטרה", "תוף", "כינור"], "נאמר 'the piano'."], ["What did music teach her?", "מה המוזיקה לימדה אותה?", ["A way of living together", "A job", "A language", "A sport"], ["דרך לחיות יחד", "מקצוע", "שפה", "ספורט"], "נאמר 'a way of living together'."]],
    ),
    L(
      "In today's lesson, we explore the history of writing. The earliest known writing used pictures pressed into clay. Over centuries, the pictures became simpler and began to stand for sounds instead of objects. This shift made writing far easier to learn, and it opened the door for ordinary people, not only priests and rulers, to read and record.",
      "בשיעור היום אנחנו חוקרים את ההיסטוריה של הכתיבה. הכתיבה הידועה הקדומה ביותר השתמשה בתמונות שהוטבעו בחימר. במשך מאות שנים התמונות נעשו פשוטות יותר והחלו לייצג צלילים במקום חפצים. המעבר הזה הקל מאוד על למידת הכתיבה, ופתח את הדלת בפני אנשים רגילים, לא רק כהנים ושליטים, לקרוא ולתעד.",
      [["What did early writing use?", "במה כתיבה קדומה השתמשה?", ["Pictures pressed into clay", "Ink on paper", "Wood", "Metal"], ["תמונות שהוטבעו בחימר", "דיו על נייר", "עץ", "מתכת"], "נאמר 'pictures pressed into clay'."], ["What did the shift allow?", "מה המעבר אפשר?", ["Ordinary people to read", "Priests to rule", "Kings to travel", "Clay to dry"], ["לאנשים רגילים לקרוא", "לכהנים לשלוט", "למלכים לנסוע", "לחימר להתייבש"], "נאמר 'ordinary people'."]],
    ),
    L(
      "Good evening, and welcome to our weekly book review. Tonight we discuss a novel set in a small fishing village. The author describes the sea so vividly that you can almost smell the salt. However, I found the second half slow, and the ending felt rushed. Still, I recommend it to anyone who enjoys quiet, thoughtful stories.",
      "ערב טוב, וברוכים הבאים לסקירת הספרים השבועית שלנו. הערב אנחנו דנים ברומן המתרחש בכפר דייגים קטן. הסופר מתאר את הים בצורה כל כך חיה שכמעט אפשר להריח את המלח. עם זאת, מצאתי את המחצית השנייה איטית, והסוף הרגיש נחפז. ובכל זאת, אני ממליץ עליו לכל מי שנהנה מסיפורים שקטים ומהורהרים.",
      [["Where is the novel set?", "איפה הרומן מתרחש?", ["A fishing village", "A big city", "A farm", "A desert"], ["כפר דייגים", "עיר גדולה", "חווה", "מדבר"], "נאמר 'small fishing village'."], ["What did the reviewer dislike?", "מה המבקר לא אהב?", ["The slow second half", "The beginning", "The title", "The cover"], ["המחצית השנייה האיטית", "ההתחלה", "הכותרת", "הכריכה"], "נאמר 'second half slow'."]],
    ),
    L(
      "My grandmother told stories that were never written down. She remembered them from her own grandmother, and each time she told one, it changed a little. When she died, I realized that these stories lived only in her voice. I now record the family stories on my phone, so that my children can hear them one day.",
      "סבתי סיפרה סיפורים שמעולם לא נכתבו. היא זכרה אותם מסבתה שלה, ובכל פעם שסיפרה אחד, הוא השתנה מעט. כשהיא מתה הבנתי שהסיפורים האלה חיו רק בקולה. עכשיו אני מקליט את סיפורי המשפחה בטלפון, כדי שילדיי ישמעו אותם יום אחד.",
      [["How were the stories kept?", "איך הסיפורים נשמרו?", ["In her memory and voice", "In books", "On film", "In letters"], ["בזיכרון ובקול שלה", "בספרים", "בסרט", "במכתבים"], "נאמר 'lived only in her voice'."], ["What does the speaker do now?", "מה הדובר עושה עכשיו?", ["Records family stories", "Writes novels", "Sells stories", "Forgets"], ["מקליט סיפורי משפחה", "כותב רומנים", "מוכר סיפורים", "שוכח"], "נאמר 'record the family stories'."]],
    ),
    L(
      "This summer, the city theater will present an outdoor production of a classic comedy. Performances begin at eight in the evening, and the audience is invited to bring blankets and picnic baskets. In case of rain, the show will move indoors. Tickets are inexpensive, and children under twelve may attend free of charge.",
      "בקיץ הזה תיאטרון העיר יציג הפקה בחוץ של קומדיה קלאסית. ההצגות מתחילות בשמונה בערב, והקהל מוזמן להביא שמיכות וסלי פיקניק. אם ירד גשם, ההצגה תעבור לאולם סגור. הכרטיסים זולים, וילדים מתחת לגיל שתים עשרה יכולים להיכנס בחינם.",
      [["What will the theater present?", "מה התיאטרון יציג?", ["An outdoor comedy", "A film", "A concert", "A lecture"], ["קומדיה בחוץ", "סרט", "קונצרט", "הרצאה"], "נאמר 'outdoor production of a classic comedy'."], ["Who enters free?", "מי נכנס בחינם?", ["Children under twelve", "Everyone", "Teachers", "Parents"], ["ילדים מתחת לגיל שתים עשרה", "כולם", "מורים", "הורים"], "נאמר 'under twelve... free'."]],
    ),
    L(
      "Archaeologists working near the old harbor have uncovered a collection of coins and pottery that is nearly two thousand years old. The find suggests that the harbor was a busy trading center much earlier than anyone had thought. The objects will be cleaned and studied, and some will be displayed in the city museum next spring.",
      "ארכאולוגים שעובדים ליד הנמל הישן גילו אוסף מטבעות וכלי חרס בני כמעט אלפיים שנה. הממצא מרמז שהנמל היה מרכז מסחר פעיל בתקופה מוקדמת הרבה יותר ממה שחשבו. החפצים ינוקו ויילמדו, וחלקם יוצגו במוזיאון העיר באביב הבא.",
      [["What did archaeologists find?", "מה ארכאולוגים מצאו?", ["Coins and pottery", "A ship", "A tower", "A book"], ["מטבעות וכלי חרס", "ספינה", "מגדל", "ספר"], "נאמר 'coins and pottery'."], ["Where will some of the objects be displayed?", "איפה יוצגו חלק מהחפצים?", ["In the city museum", "In a school", "In a park", "At home"], ["במוזיאון העיר", "בבית ספר", "בפארק", "בבית"], "נאמר 'city museum'."]],
    ),
    L(
      "People sometimes ask me why I keep a diary. The answer is that writing slows my thoughts down. When I put a worry on paper, it often looks smaller. And years later, I can read about who I was and how much I have changed. A diary is a kind of conversation between the person I am now and the person I used to be.",
      "אנשים שואלים אותי לפעמים למה אני כותב יומן. התשובה היא שכתיבה מאטה את המחשבות שלי. כשאני מעלה דאגה על הנייר, היא נראית לעיתים קרובות קטנה יותר. ושנים אחר כך אני יכול לקרוא מי הייתי וכמה השתניתי. יומן הוא סוג של שיחה בין האדם שאני עכשיו לאדם שהייתי.",
      [["Why does he keep a diary?", "למה הוא כותב יומן?", ["Writing slows his thoughts", "He is paid", "He is bored", "It is a rule"], ["כתיבה מאטה את מחשבותיו", "משלמים לו", "משעמם לו", "זה חוק"], "נאמר 'writing slows my thoughts down'."], ["What is a diary like?", "למה יומן דומה?", ["A conversation with your past self", "A map", "A game", "A bill"], ["שיחה עם העצמי של העבר", "מפה", "משחק", "חשבון"], "נאמר 'a kind of conversation'."]],
    ),
    L(
      "I was never interested in history until a teacher asked us to interview our oldest relative. My great uncle described a city I did not recognize: no cars, no electricity in some streets and a market where people argued over the price of a single egg. Suddenly the dates in my textbook turned into people, and I wanted to know more.",
      "מעולם לא התעניינתי בהיסטוריה עד שמורה ביקשה מאיתנו לראיין את הקרוב הכי מבוגר. אח של סבי תיאר עיר שלא זיהיתי: בלי מכוניות, בלי חשמל בחלק מהרחובות ושוק שבו אנשים התווכחו על מחיר ביצה אחת. פתאום התאריכים בספר הלימוד הפכו לאנשים, ורציתי לדעת עוד.",
      [["Who did she interview?", "את מי היא ראיינה?", ["Her great uncle", "A teacher", "A neighbor", "A friend"], ["את אח של סבה", "מורה", "שכן", "חבר"], "נאמר 'my great uncle'."], ["What changed for her?", "מה השתנה אצלה?", ["Dates turned into people", "She moved", "She stopped reading", "She became rich"], ["התאריכים הפכו לאנשים", "היא עברה", "היא הפסיקה לקרוא", "היא התעשרה"], "נאמר 'dates... turned into people'."]],
    ),
    L(
      "Our festival begins on Friday with a parade through the old town. Musicians, dancers and artists will fill the streets from noon until midnight. There will be food from over thirty countries, and a stage in the main square will host concerts every night. Some roads will be closed to traffic, so please use public transportation.",
      "הפסטיבל שלנו מתחיל ביום שישי במצעד בעיר העתיקה. מוזיקאים, רקדנים ואמנים ימלאו את הרחובות מהצהריים עד חצות. יהיה אוכל מיותר משלושים מדינות, ובימה בכיכר המרכזית תארח קונצרטים בכל לילה. כמה כבישים ייסגרו לתנועה, אז אנא השתמשו בתחבורה ציבורית.",
      [["How does the festival begin?", "איך הפסטיבל מתחיל?", ["With a parade", "With a speech", "With a race", "With a film"], ["במצעד", "בנאום", "במירוץ", "בסרט"], "נאמר 'a parade'."], ["What should people use?", "במה לנסוע?", ["Public transportation", "Cars", "Bikes only", "Boats"], ["תחבורה ציבורית", "מכוניות", "רק אופניים", "סירות"], "נאמר 'public transportation'."]],
    ),
    L(
      "In this lecture, I want to argue that translation is an art, not a mechanical task. A good translator must understand not only the words but the humor, rhythm and cultural references behind them. Sometimes, a perfect translation means changing the words completely, so that the reader in a new language feels what the first reader felt.",
      "בהרצאה הזאת אני רוצה לטעון שתרגום הוא אמנות ולא משימה מכנית. מתרגם טוב חייב להבין לא רק את המילים אלא את ההומור, הקצב וההפניות התרבותיות שמאחוריהן. לפעמים תרגום מושלם פירושו שינוי המילים לגמרי, כך שהקורא בשפה חדשה ירגיש מה שהקורא הראשון הרגיש.",
      [["What does the speaker argue?", "מה הדובר טוען?", ["Translation is an art", "Translation is easy", "Translation is wrong", "Translation is cheap"], ["תרגום הוא אמנות", "לתרגם זה קל", "התרגום שגוי", "לתרגם זה זול"], "נאמר 'an art, not a mechanical task'."], ["What may a perfect translation do?", "מה תרגום מושלם עשוי לעשות?", ["Change the words completely", "Keep each word", "Be short", "Avoid humor"], ["לשנות את המילים לגמרי", "לשמור כל מילה", "להיות קצר", "להימנע מהומור"], "נאמר 'changing the words completely'."]],
    ),
    L(
      "As a child, I was terrified of painting because my teacher said I had no talent. Years later, a friend dragged me to a weekend class, and I discovered that I enjoyed it. My pictures are not beautiful, but they make me feel calm. I now believe that talent matters far less than the willingness to begin.",
      "כילד פחדתי מאוד מציור כי המורה שלי אמרה שאין לי כישרון. שנים אחר כך חבר גרר אותי לשיעור סוף שבוע, וגיליתי שאני נהנה. התמונות שלי אינן יפות, אבל הן גורמות לי להרגיש רגוע. עכשיו אני מאמין שכישרון חשוב הרבה פחות מהנכונות להתחיל.",
      [["Why was he afraid of painting?", "למה פחד מציור?", ["His teacher said he had no talent", "He was ill", "It was expensive", "He had no time"], ["המורה אמרה שאין לו כישרון", "הוא היה חולה", "זה היה יקר", "לא היה לו זמן"], "נאמר 'no talent'."], ["What matters more than talent?", "מה חשוב יותר מכישרון?", ["The willingness to begin", "Money", "Age", "Luck"], ["הנכונות להתחיל", "כסף", "גיל", "מזל"], "נאמר 'willingness to begin'."]],
    ),
    L(
      "Dear passengers, we are now approaching the old town station. This stop is the best one for visiting the castle, the cathedral and the central market. The castle opens at ten, and guided tours are available in four languages. Please take all your belongings with you, and watch the gap when leaving the train.",
      "נוסעים יקרים, אנחנו מתקרבים לתחנת העיר העתיקה. התחנה הזאת הכי טובה לביקור בטירה, בקתדרלה ובשוק המרכזי. הטירה נפתחת בעשר, וסיורים מודרכים זמינים בארבע שפות. אנא קחו איתכם את כל חפצכם, והיזהרו מהמרווח שבין הרכבת לרציף כשאתם יוצאים מהרכבת.",
      [["Which places are near the stop?", "אילו מקומות ליד התחנה?", ["Castle, cathedral and market", "Airport", "Harbor", "School"], ["טירה, קתדרלה ושוק", "נמל תעופה", "נמל", "בית ספר"], "נאמר 'the castle, the cathedral and the central market'."], ["When does the castle open?", "מתי הטירה נפתחת?", ["At ten", "At noon", "At six", "At midnight"], ["בעשר", "בצהריים", "בשש", "בחצות"], "נאמר 'opens at ten'."]],
    ),
    L(
      "There is a saying that a house without books is like a room without windows. I think that is true. When I was young, my parents could not afford many books, so I borrowed them from the library and read in secret under the blanket. That habit shaped my whole life, and today I work as a writer.",
      "יש אמרה שבית בלי ספרים הוא כמו חדר בלי חלונות. אני חושב שזה נכון. כשהייתי צעיר, ההורים שלי לא יכלו להרשות לעצמם הרבה ספרים, אז שאלתי אותם מהספרייה וקראתי בסתר מתחת לשמיכה. ההרגל הזה עיצב את כל חיי, והיום אני עובד כסופר.",
      [["Where did he get books?", "מאין הוא השיג ספרים?", ["The library", "A shop", "A friend", "A market"], ["הספרייה", "חנות", "חבר", "שוק"], "נאמר 'borrowed them from the library'."], ["What is his job today?", "מה עבודתו היום?", ["Writer", "Teacher", "Doctor", "Driver"], ["סופר", "מורה", "רופא", "נהג"], "נאמר 'work as a writer'."]],
    ),
    L(
      "This evening's concert features an orchestra of young musicians from across the region. The program begins with a short piece by a living composer, followed by a famous symphony. There will be an intermission of twenty minutes, during which refreshments will be served in the hall. Please turn off your cell phones before the music begins.",
      "הקונצרט הערב כולל תזמורת של מוזיקאים צעירים מכל האזור. התוכנית מתחילה ביצירה קצרה של מלחין חי, ואחריה סימפוניה מפורסמת. תהיה הפסקה של עשרים דקות, שבמהלכה יוגשו כיבודים באולם. אנא כבו את הטלפונים הניידים לפני תחילת המוזיקה.",
      [["Who plays tonight?", "מי מנגן הערב?", ["Young musicians", "Old teachers", "A single singer", "Children only"], ["מוזיקאים צעירים", "מורים מבוגרים", "זמר יחיד", "ילדים בלבד"], "נאמר 'young musicians'."], ["How long is the intermission?", "כמה זמן ההפסקה?", ["Twenty minutes", "Five minutes", "One hour", "Ten minutes"], ["עשרים דקות", "חמש דקות", "שעה", "עשר דקות"], "נאמר 'twenty minutes'."]],
    ),
    L(
      "People often claim that the golden age of movies is over. I disagree. Every decade has produced remarkable films, and today's directors have tools that earlier artists could only dream of. What has changed is not the quality but the way we watch: instead of gathering in a dark room, we often watch alone on a small screen.",
      "אנשים טוענים לעיתים קרובות שהתור הזהב של הקולנוע תם. אני לא מסכים. כל עשור הניב סרטים יוצאי דופן, ולבמאים של היום יש כלים שאמנים קודמים יכלו רק לחלום עליהם. מה שהשתנה אינו האיכות אלא האופן שבו אנחנו צופים: במקום להתכנס בחדר חשוך, אנחנו צופים לעיתים קרובות לבד על מסך קטן.",
      [["What do some people claim?", "מה אנשים טוענים?", ["The golden age is over", "Films are free", "Movie theaters are new", "Directors are young"], ["התור הזהב תם", "הסרטים הם בחינם", "בתי הקולנוע חדשים", "הבמאים צעירים"], "נאמר 'golden age... is over'."], ["What has changed?", "מה השתנה?", ["The way we watch", "The quality", "The actors", "The stories"], ["האופן שבו צופים", "האיכות", "השחקנים", "הסיפורים"], "נאמר 'the way we watch'."]],
    ),
    L(
      "Welcome back to the program. Our guest today restores old paintings. She explains that the work requires enormous patience: removing a thin layer of dirt can take weeks, and one careless movement could damage the surface forever. Yet she says there is nothing more rewarding than seeing the original colors appear after centuries.",
      "ברוכים השבים לתוכנית. האורחת שלנו היום משחזרת ציורים ישנים. היא מסבירה שהעבודה דורשת סבלנות עצומה: הסרת שכבה דקה של לכלוך יכולה לקחת שבועות, ותנועה רשלנית אחת עלולה לפגוע במשטח לתמיד. ובכל זאת היא אומרת שאין דבר מתגמל יותר מלראות את הצבעים המקוריים מופיעים אחרי מאות שנים.",
      [["What does she restore?", "מה היא משחזרת?", ["Old paintings", "Old houses", "Old cars", "Old books"], ["ציורים ישנים", "בתים ישנים", "מכוניות ישנות", "ספרים ישנים"], "נאמר 'restores old paintings'."], ["What does the work require?", "מה העבודה דורשת?", ["Enormous patience", "Great speed", "Loud music", "Many tools"], ["סבלנות עצומה", "מהירות רבה", "מוזיקה חזקה", "כלים רבים"], "נאמר 'enormous patience'."]],
    ),
    L(
      "Today, I would like to talk about a town in the mountains where, every winter, the residents hold a festival of light. They place thousands of candles on windowsills and bridges, and for one night the town glows. Visitors say that the experience is both peaceful and moving, and that it reminds them how much beauty can come from something simple.",
      "היום אני רוצה לדבר על עיירה בהרים שבה, בכל חורף, התושבים עורכים פסטיבל אורות. הם מניחים אלפי נרות על אדני חלונות ועל גשרים, ולילה אחד העיירה זוהרת. מבקרים אומרים שהחוויה שלווה ומרגשת גם יחד, ושהיא מזכירה להם כמה יופי יכול לבוא מדבר פשוט.",
      [["What do residents place on windowsills?", "מה תושבים מניחים על אדני חלונות?", ["Candles", "Flowers", "Books", "Lamps"], ["נרות", "פרחים", "ספרים", "מנורות"], "נאמר 'thousands of candles'."], ["How do visitors describe it?", "איך מבקרים מתארים את החוויה?", ["Peaceful and moving", "Loud and fast", "Cold and dull", "Dangerous"], ["שלווה ומרגשת", "רועשת ומהירה", "קרה ומשעממת", "מסוכנת"], "נאמר 'peaceful and moving'."]],
    ),
    L(
      "To finish this session, let me share a thought about reading. A book is a rare kind of gift: it asks nothing of you, it waits patiently, and it can change your life in a single paragraph. If you read only one thing this month, choose something that makes you uncomfortable. That is often where the learning begins.",
      "לסיום המפגש הזה, תנו לי לחלוק מחשבה על קריאה. ספר הוא סוג נדיר של מתנה: הוא לא דורש מכם דבר, הוא מחכה בסבלנות, והוא יכול לשנות את חייכם בפסקה אחת. אם תקראו רק דבר אחד החודש, בחרו משהו שגורם לכם אי נוחות. שם לעיתים קרובות הלמידה מתחילה.",
      [["What kind of gift is a book?", "איזה סוג של מתנה הוא ספר?", ["A rare gift that asks nothing", "An expensive gift", "A small gift", "A useless gift"], ["מתנה נדירה שלא דורשת דבר", "מתנה יקרה", "מתנה קטנה", "מתנה חסרת תועלת"], "נאמר 'asks nothing of you'."], ["What should you choose to read?", "מה לבחור לקרוא?", ["Something uncomfortable", "Something easy", "Something short", "Something old"], ["משהו שגורם אי נוחות", "משהו קל", "משהו קצר", "משהו ישן"], "נאמר 'makes you uncomfortable'."]],
    ),
  ],
};
