// Round 26 of additional Reading and Listening content — B2, batch 4 (26 + 26).
//
// Continues the B2 pools. Same shape as
// the B1 rounds. Themes: science, history and the arts. `node scripts/check-curated.mjs B2`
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

export const MORE_READINGS26 = {
  B2: [
    R(
      "How Vaccines Work (איך חיסונים עובדים)",
      "A vaccine teaches the body to recognize a dangerous germ without causing the disease. It contains a weak or harmless piece of the germ, and the immune system learns to fight it. If the real germ arrives later, the body already knows what to do. This simple idea has saved millions of lives and almost removed several illnesses from the world.",
      "חיסון מלמד את הגוף לזהות חיידק מסוכן בלי לגרום למחלה. הוא מכיל חלק חלש או לא מזיק מהחיידק, ומערכת החיסון לומדת להילחם בו. אם החיידק האמיתי מגיע אחר כך, הגוף כבר יודע מה לעשות. הרעיון הפשוט הזה הציל מיליוני חיים וכמעט סילק כמה מחלות מהעולם.",
      [["germ", "noun", "יצור קטן שגורם למחלה", "Wash your hands to remove germs.", "חיידק"], ["immune", "adjective", "מוגן מפני מחלה", "She is immune to the flu.", "חסין"]],
      [["What does a vaccine teach the body?", "מה חיסון מלמד את הגוף?", ["To recognize a germ", "To sleep", "To eat", "To grow"], ["לזהות חיידק", "לישון", "לאכול", "לגדול"], "כתוב 'recognize a dangerous germ'."], ["What has this idea done?", "מה הרעיון עשה?", ["Saved millions of lives", "Made food", "Built roads", "Stopped rain"], ["הציל מיליוני חיים", "ייצר אוכל", "בנה כבישים", "עצר גשם"], "כתוב 'saved millions of lives'."]],
    ),
    R(
      "The Moon and the Tides (הירח והגאות)",
      "Twice a day, the sea rises and falls along the coast. This movement, called the tide, is caused mainly by the pull of the moon on the water. When the moon is full or new, the sun and moon pull together, and the tides are especially high. Sailors and fishermen have used this knowledge for thousands of years.",
      "פעמיים ביום הים עולה ויורד לאורך החוף. התנועה הזאת, שנקראת גאות ושפל, נגרמת בעיקר מהמשיכה של הירח על המים. כשהירח מלא או חדש, השמש והירח מושכים יחד, והגאות גבוהה במיוחד. מלחים ודייגים משתמשים בידע הזה אלפי שנים.",
      [["tide", "noun", "עלייה וירידה של מי הים", "The tide is high.", "גאות ושפל"], ["pull", "noun", "כוח שמושך", "The pull of the moon is strong.", "משיכה"]],
      [["What causes the tide?", "מה גורם לגאות?", ["The pull of the moon", "The wind", "Fish", "Rain"], ["המשיכה של הירח", "הרוח", "דגים", "גשם"], "כתוב 'the pull of the moon'."], ["Who uses this knowledge?", "מי משתמש בידע הזה?", ["Sailors and fishermen", "Teachers", "Doctors", "Farmers only"], ["מלחים ודייגים", "מורים", "רופאים", "חקלאים בלבד"], "כתוב 'sailors and fishermen'."]],
    ),
    R(
      "The Printing Press (הדפוס)",
      "Before the printing press, every book was copied by hand, and only the rich could afford one. When the new machine appeared, books became cheaper and spread across the continent. Ideas traveled faster than ever, and more people learned to read. Historians often say that no other invention changed the world as deeply as this one.",
      "לפני הדפוס כל ספר הועתק ביד, ורק העשירים יכלו להרשות לעצמם אחד. כשהמכונה החדשה הופיעה, ספרים הוזלו והתפשטו ברחבי היבשת. רעיונות נעו מהר מתמיד, ויותר אנשים למדו לקרוא. היסטוריונים אומרים לעיתים קרובות שאף המצאה אחרת לא שינתה את העולם כל כך עמוקות.",
      [["afford", "verb", "להיות לו מספיק כסף", "I cannot afford a new car.", "להרשות לעצמו"], ["historian", "noun", "מי שחוקר את העבר", "The historian wrote a book.", "היסטוריון"]],
      [["How were books made before?", "איך ספרים נעשו קודם?", ["Copied by hand", "By machine", "By computer", "By children"], ["הועתקו ביד", "במכונה", "במחשב", "על ידי ילדים"], "כתוב 'copied by hand'."], ["What happened after the press?", "מה קרה אחרי הדפוס?", ["Books became cheaper", "Books disappeared", "Paper ended", "Reading stopped"], ["ספרים הוזלו", "ספרים נעלמו", "הנייר נגמר", "הקריאה הפסיקה"], "כתוב 'books became cheaper'."]],
    ),
    R(
      "A Painter Who Sold Almost Nothing (צייר שלא מכר כמעט דבר)",
      "During his lifetime, the painter sold only a handful of pictures, and he was often poor and lonely. After his death, his work became famous around the world, and today a single canvas can cost millions. His story is often told as a warning: the world does not always recognize talent at the right time.",
      "במהלך חייו הצייר מכר רק קומץ תמונות, והוא היה לעיתים קרובות עני ובודד. אחרי מותו עבודתו התפרסמה ברחבי העולם, והיום ציור אחד יכול לעלות מיליונים. הסיפור שלו מסופר לעיתים קרובות כאזהרה: העולם לא תמיד מזהה כישרון בזמן הנכון.",
      [["handful", "noun", "מספר קטן", "A handful of people came.", "קומץ"], ["canvas", "noun", "בד שעליו מציירים", "The canvas was large.", "בד ציור"]],
      [["How many pictures did he sell?", "כמה תמונות הוא מכר?", ["Only a few", "Hundreds", "Thousands", "None"], ["רק מעטות", "מאות", "אלפים", "אף אחת"], "כתוב 'a handful'."], ["When did he become famous?", "מתי הוא התפרסם?", ["After his death", "As a child", "At twenty", "During his life"], ["אחרי מותו", "כילד", "בגיל עשרים", "בחייו"], "כתוב 'after his death'."]],
    ),
    R(
      "The Mystery of the Pyramids (תעלומת הפירמידות)",
      "For centuries, people wondered how workers built enormous pyramids without modern machines. Recent discoveries suggest that they were not slaves, but paid workers who lived in nearby towns and received food and medical care. They moved heavy stones by sliding them on wet sand, which makes the task far easier than it seems.",
      "במשך מאות שנים אנשים תהו איך עובדים בנו פירמידות עצומות בלי מכונות מודרניות. תגליות אחרונות מעידות שהם לא היו עבדים אלא עובדים בשכר שחיו בעיירות סמוכות וקיבלו אוכל וטיפול רפואי. הם הזיזו אבנים כבדות בכך שהחליקו אותן על חול רטוב, מה שהופך את המשימה לקלה בהרבה ממה שנראה.",
      [["enormous", "adjective", "גדול מאוד", "They built an enormous house.", "עצום"], ["slave", "noun", "אדם שנאלץ לעבוד בלי שכר", "Slaves had no freedom.", "עבד"]],
      [["Who built the pyramids?", "מי בנה את הפירמידות?", ["Paid workers", "Slaves", "Soldiers", "Children"], ["עובדים בשכר", "עבדים", "חיילים", "ילדים"], "כתוב 'paid workers'."], ["How did they move stones?", "איך הם הזיזו אבנים?", ["Sliding them on wet sand", "By trains", "By boat only", "By animals only"], ["החלקתן על חול רטוב", "ברכבות", "בסירה בלבד", "בבעלי חיים בלבד"], "כתוב 'sliding them on wet sand'."]],
    ),
    R(
      "Why the Sky Is Blue (למה השמיים כחולים)",
      "Sunlight looks white, but it is made of many colors. When light enters the air, it hits tiny particles and spreads in all directions. Blue light is scattered much more than red, so when we look up, we see blue from every direction. At sunset, the light travels through more air, and the blue disappears, leaving red and orange.",
      "אור השמש נראה לבן, אבל הוא מורכב מצבעים רבים. כשהאור נכנס לאוויר הוא פוגע בחלקיקים זעירים ומתפזר לכל הכיוונים. אור כחול מתפזר הרבה יותר מאדום, ולכן כשאנחנו מסתכלים למעלה אנחנו רואים כחול מכל כיוון. בשקיעה האור עובר דרך יותר אוויר, והכחול נעלם ומשאיר אדום וכתום.",
      [["particle", "noun", "חלק קטן מאוד", "A grain of dust is a tiny particle.", "חלקיק"], ["scatter", "verb", "להתפזר לכל הכיוונים", "The birds scattered.", "להתפזר"]],
      [["What color is scattered most?", "איזה צבע מתפזר הכי הרבה?", ["Blue", "Red", "Green", "Yellow"], ["כחול", "אדום", "ירוק", "צהוב"], "כתוב 'blue light is scattered much more'."], ["What do we see at sunset?", "מה רואים בשקיעה?", ["Red and orange", "Only blue", "Only white", "Black"], ["אדום וכתום", "רק כחול", "רק לבן", "שחור"], "כתוב 'leaving red and orange'."]],
    ),
    R(
      "The Story of Chocolate (סיפורו של השוקולד)",
      "Chocolate was first used thousands of years ago as a bitter drink in ancient America. It was so valuable that people used its beans as money. Only after it reached Europe, and sugar was added, did it become sweet. Today, in some countries, the average person eats several kilograms of chocolate every year.",
      "שוקולד שימש לראשונה לפני אלפי שנים כמשקה מר באמריקה העתיקה. הוא היה כל כך יקר ערך שאנשים השתמשו בפולים שלו ככסף. רק אחרי שהגיע לאירופה ונוסף סוכר הוא הפך למתוק. כיום, בכמה מדינות, האדם הממוצע אוכל כמה קילוגרמים של שוקולד כל שנה.",
      [["bitter", "adjective", "טעם חזק ולא מתוק", "The coffee was bitter.", "מר"], ["bean", "noun", "גרגר שגדל בתרמיל", "I ate a bean.", "פול"]],
      [["How was chocolate used first?", "איך שוקולד שימש לראשונה?", ["As a bitter drink", "As a cake", "As soup", "As medicine"], ["כמשקה מר", "כעוגה", "כמרק", "כתרופה"], "כתוב 'a bitter drink'."], ["What made it sweet?", "מה הפך אותו למתוק?", ["Sugar", "Water", "Milk", "Salt"], ["סוכר", "מים", "חלב", "מלח"], "כתוב 'sugar was added'."]],
    ),
    R(
      "The Inventor in the Garage (ממציא במוסך)",
      "Many famous companies began in small garages. The founders had little money, but they had curiosity and long evenings. They tried, failed and tried again, until one idea worked. These stories encourage young people, but they also contain a lesson: success is rarely sudden, and it usually follows years of quiet work.",
      "חברות מפורסמות רבות התחילו במוסכים קטנים. למייסדים היה מעט כסף, אבל הייתה להם סקרנות וערבים ארוכים. הם ניסו, נכשלו וניסו שוב, עד שרעיון אחד עבד. הסיפורים האלה מעודדים צעירים, אבל הם גם מכילים לקח: הצלחה היא לעיתים רחוקות פתאומית, והיא בדרך כלל באה אחרי שנים של עבודה שקטה.",
      [["curiosity", "noun", "רצון לדעת", "Curiosity made him ask questions.", "סקרנות"], ["encourage", "verb", "לתת אומץ", "Teachers encourage students.", "לעודד"]],
      [["Where did many companies begin?", "איפה חברות רבות התחילו?", ["In small garages", "In banks", "In schools", "In offices"], ["במוסכים קטנים", "בבנקים", "בבתי ספר", "במשרדים"], "כתוב 'small garages'."], ["What is the lesson?", "מהו הלקח?", ["Success needs years of quiet work", "Money is everything", "Never try", "Work alone"], ["הצלחה דורשת שנים של עבודה שקטה", "כסף הוא הכול", "אל תנסו", "עבדו לבד"], "כתוב 'years of quiet work'."]],
    ),
    R(
      "Music and the Brain (מוזיקה והמוח)",
      "When we listen to music, many parts of the brain work together at the same time. Children who learn an instrument often do better in reading and mathematics. For older people, familiar songs can bring back memories that seemed lost. This is why music is now used in hospitals to help patients with memory problems.",
      "כשאנחנו מקשיבים למוזיקה חלקים רבים במוח עובדים יחד באותו זמן. ילדים שלומדים כלי נגינה לעיתים קרובות מצליחים יותר בקריאה ובחשבון. אצל אנשים מבוגרים שירים מוכרים יכולים להחזיר זיכרונות שנראו אבודים. לכן משתמשים עכשיו במוזיקה בבתי חולים כדי לעזור למטופלים עם בעיות זיכרון.",
      [["instrument", "noun", "כלי שמנגנים בו", "She plays an instrument.", "כלי נגינה"], ["memory", "noun", "היכולת לזכור", "He has a good memory.", "זיכרון"]],
      [["What can old songs do?", "מה שירים ישנים יכולים לעשות?", ["Bring back memories", "Make us tired", "Cause pain", "Teach math"], ["להחזיר זיכרונות", "לעייף", "לגרום לכאב", "ללמד חשבון"], "כתוב 'bring back memories'."], ["Where is music now used?", "איפה משתמשים במוזיקה עכשיו?", ["In hospitals", "On roads", "In banks", "On trains"], ["בבתי חולים", "בכבישים", "בבנקים", "ברכבות"], "כתוב 'in hospitals'."]],
    ),
    R(
      "The First Photograph (התצלום הראשון)",
      "The first photograph needed eight hours of light to appear on a metal plate. It showed only a rooftop and a few buildings, but it amazed the people who saw it. Over the next century, the process became faster and cheaper, until anyone could capture a moment in a fraction of a second.",
      "התצלום הראשון דרש שמונה שעות אור כדי להופיע על לוח מתכת. הוא הראה רק גג וכמה בניינים, אבל הוא הדהים את מי שראו אותו. במאה השנים הבאות התהליך נעשה מהיר וזול יותר, עד שכל אחד יכול היה לתפוס רגע בשבריר שנייה.",
      [["capture", "verb", "לתפוס ולשמור", "She captured the moment.", "לתפוס"], ["fraction", "noun", "חלק קטן מאוד", "In a fraction of a second.", "שבריר"]],
      [["How long did the first photograph need?", "כמה זמן התצלום הראשון דרש?", ["Eight hours", "One second", "Two days", "Ten minutes"], ["שמונה שעות", "שנייה", "יומיים", "עשר דקות"], "כתוב 'eight hours'."], ["What did it show?", "מה הוא הראה?", ["A rooftop and buildings", "A face", "A sea", "A forest"], ["גג ובניינים", "פנים", "ים", "יער"], "כתוב 'a rooftop and a few buildings'."]],
    ),
    R(
      "A Day in Ancient Rome (יום ברומא העתיקה)",
      "A Roman citizen woke at dawn and started the day with a simple breakfast. Work began early and ended around noon, leaving the afternoon for the baths, where people met, talked and relaxed. In the evening, the family shared a long dinner. Public entertainment, such as theater and races, was often free.",
      "אזרח רומי התעורר עם עלות השחר והתחיל את היום בארוחת בוקר פשוטה. העבודה התחילה מוקדם והסתיימה בסביבות הצהריים, ואחר הצהריים נשארו למרחצאות, שבהם אנשים נפגשו, דיברו והתרגעו. בערב המשפחה חלקה ארוחה ארוכה. בידור ציבורי, כמו תיאטרון ומרוצים, היה לעיתים קרובות חינם.",
      [["citizen", "noun", "תושב מלא של מדינה", "He is a citizen of this country.", "אזרח"], ["entertainment", "noun", "דברים שעושים להנאה", "The film is good entertainment.", "בידור"]],
      [["When did work end?", "מתי העבודה הסתיימה?", ["Around noon", "At night", "At dawn", "At midnight"], ["בסביבות הצהריים", "בלילה", "בעלות השחר", "בחצות"], "כתוב 'ended around noon'."], ["What was often free?", "מה היה לעיתים קרובות חינם?", ["Public entertainment", "Dinner", "Homes", "Clothes"], ["בידור ציבורי", "ארוחת ערב", "בתים", "בגדים"], "כתוב 'often free'."]],
    ),
    R(
      "Dolphins and Language (דולפינים ושפה)",
      "Dolphins communicate with whistles and clicks, and each dolphin seems to have its own whistle, like a name. Scientists have observed that mothers call their young by this sound. Some researchers believe that dolphins may understand simple groups of sounds in a certain order, but whether they have a true language is still a question.",
      "דולפינים מתקשרים בשריקות ובנקישות, ונראה שלכל דולפין יש שריקה משלו, כמו שם. מדענים הבחינו שאמהות קוראות לצאצאיהן בקול הזה. חלק מהחוקרים מאמינים שדולפינים עשויים להבין קבוצות פשוטות של צלילים בסדר מסוים, אבל השאלה אם יש להם שפה אמיתית עדיין פתוחה.",
      [["whistle", "noun", "צליל גבוה וקצר", "He heard a whistle.", "שריקה"], ["observe", "verb", "להסתכל בקפידה ולשים לב", "Scientists observe animals.", "לצפות, להבחין"]],
      [["What does each dolphin have?", "מה יש לכל דולפין?", ["Its own whistle", "A name tag", "A voice box", "A song"], ["שריקה משלו", "תג שם", "תיבת קול", "שיר"], "כתוב 'its own whistle'."], ["What is still a question?", "מה עדיין שאלה?", ["Whether they have a true language", "Whether they swim", "Whether they eat", "Whether they sleep"], ["אם יש להם שפה אמיתית", "אם הם שוחים", "אם הם אוכלים", "אם הם ישנים"], "כתוב 'a true language is still a question'."]],
    ),
    R(
      "The Race to Save Old Films (המרוץ להצלת סרטים ישנים)",
      "Many early films are disappearing because the material they were printed on becomes dust over time. Archivists race to copy them to new formats before it is too late. Each rescued film is a window into the past: it shows how people dressed, walked and laughed a hundred years ago.",
      "סרטים רבים מהימים הראשונים נעלמים כי החומר שעליו הודפסו הופך לאבק עם הזמן. ארכיונאים ממהרים להעתיק אותם לפורמטים חדשים לפני שיהיה מאוחר מדי. כל סרט שניצל הוא חלון אל העבר: הוא מראה איך אנשים התלבשו, הלכו וצחקו לפני מאה שנה.",
      [["archivist", "noun", "מי ששומר מסמכים וחומרים ישנים", "The archivist found an old letter.", "ארכיונאי"], ["format", "noun", "צורה שבה שומרים מידע", "Save it in a new format.", "פורמט"]],
      [["Why are old films disappearing?", "למה סרטים ישנים נעלמים?", ["The material becomes dust", "People throw them away", "Fire", "Water"], ["החומר הופך לאבק", "אנשים זורקים אותם", "אש", "מים"], "כתוב 'becomes dust over time'."], ["What do rescued films show?", "מה סרטים שניצלו מראים?", ["How people lived long ago", "New cars", "Maps", "Flowers"], ["איך אנשים חיו מזמן", "מכוניות חדשות", "מפות", "פרחים"], "כתוב 'a window into the past'."]],
    ),
    R(
      "The Telescope That Changed Everything (הטלסקופ ששינה הכול)",
      "When a scientist first pointed a telescope at the sky, he saw mountains on the moon and tiny lights around a distant planet. These discoveries proved that the heavens were not perfect and unchanging, as people had believed. Powerful people were unhappy, but the evidence was impossible to ignore.",
      "כשמדען כיוון לראשונה טלסקופ לשמיים הוא ראה הרים על הירח ואורות זעירים סביב כוכב לכת רחוק. הגילויים האלה הוכיחו שהשמיים לא היו מושלמים ובלתי משתנים, כפי שאנשים האמינו. אנשים חזקים לא היו מרוצים, אבל אי אפשר היה להתעלם מהראיות.",
      [["evidence", "noun", "דבר שמראה שמשהו נכון", "There is no evidence.", "ראיה"], ["planet", "noun", "גוף גדול שמקיף שמש", "Earth is a planet.", "כוכב לכת"]],
      [["What did he see on the moon?", "מה הוא ראה על הירח?", ["Mountains", "Cities", "Lakes", "Trees"], ["הרים", "ערים", "אגמים", "עצים"], "כתוב 'mountains on the moon'."], ["What did the discoveries prove?", "מה הגילויים הוכיחו?", ["The heavens were not perfect", "The moon was flat", "The sun was cold", "Stars were small"], ["השמיים לא היו מושלמים", "הירח שטוח", "השמש קרה", "כוכבים קטנים"], "כתוב 'not perfect and unchanging'."]],
    ),
    R(
      "The Woman Who Counted Birds (האישה שספרה ציפורים)",
      "Every winter, Hana spends a weekend counting birds in her local park and sending the numbers to scientists. She is one of thousands of volunteers whose notes help researchers to track which species are growing and which are disappearing. Without such citizen scientists, the data would be too large and expensive to collect.",
      "בכל חורף חנה מבלה סוף שבוע בספירת ציפורים בפארק המקומי ושולחת את המספרים למדענים. היא אחת מאלפי מתנדבים שהרשימות שלהם עוזרות לחוקרים לעקוב ולדעת אילו מינים גדלים ואילו נעלמים. בלי מדענים אזרחיים כאלה הנתונים היו גדולים ויקרים מדי לאיסוף.",
      [["species", "noun", "סוג של בעל חיים או צמח", "Many species live in the sea.", "מין"], ["data", "noun", "מידע ומספרים", "The data shows a change.", "נתונים"]],
      [["What does Hana count?", "מה חנה סופרת?", ["Birds", "Cars", "Trees", "People"], ["ציפורים", "מכוניות", "עצים", "אנשים"], "כתוב 'counting birds'."], ["Why is volunteer data important?", "למה נתוני מתנדבים חשובים?", ["It would be too expensive otherwise", "It is easy", "It is secret", "It is funny"], ["אחרת זה יקר מדי", "זה קל", "זה סוד", "זה מצחיק"], "כתוב 'too large and expensive to collect'."]],
    ),
    R(
      "The Secret of Old Violins (הסוד של כינורות ישנים)",
      "Violins made three hundred years ago are still considered the best in the world, and a few can cost more than a house. Scientists have tried for decades to explain their beautiful sound. Some think that the secret is the special wood, others the varnish. Musicians simply say that these instruments sing.",
      "כינורות שנעשו לפני שלוש מאות שנה עדיין נחשבים לטובים בעולם, וכמה מהם יכולים לעלות יותר מבית. מדענים מנסים עשרות שנים להסביר את הצליל היפה שלהם. יש הסבורים שהסוד הוא העץ המיוחד, ואחרים סבורים שהסוד הוא שכבת הלכה. נגנים פשוט אומרים שהכלים האלה שרים.",
      [["varnish", "noun", "שכבה שקופה על עץ", "The table has a shiny varnish.", "לכה"], ["consider", "verb", "לחשוב שמישהו או משהו הוא כזה", "We consider it a good plan.", "להחשיב"]],
      [["How old are the best violins?", "בני כמה הכינורות הטובים ביותר?", ["About three hundred years", "Ten years", "Fifty years", "One year"], ["כשלוש מאות שנים", "עשר שנים", "חמישים שנה", "שנה"], "כתוב 'three hundred years ago'."], ["What do musicians say?", "מה נגנים אומרים?", ["These instruments sing", "They are loud", "They are heavy", "They are cheap"], ["הכלים האלה שרים", "הם רועשים", "הם כבדים", "הם זולים"], "כתוב 'these instruments sing'."]],
    ),
    R(
      "How Cheese Is Made (איך מכינים גבינה)",
      "Cheese begins with milk, which is warmed and mixed with special bacteria. The milk slowly separates into solid pieces and liquid. The solid part is pressed, salted and left to age for weeks or even years. During this time, the flavor changes, so that a young cheese tastes mild and an old one tastes sharp.",
      "גבינה מתחילה בחלב, שמחממים ומערבבים עם חיידקים מיוחדים. החלב מתפרק לאט לחלקים מוצקים ונוזל. החלק המוצק נלחץ, מומלח ונשאר להתיישן שבועות או אפילו שנים. בזמן הזה הטעם משתנה, כך שגבינה צעירה טעמה עדין וישנה טעמה חד.",
      [["bacteria", "noun", "יצורים זעירים", "Some bacteria are useful.", "חיידקים"], ["mild", "adjective", "לא חזק", "It has a mild flavor.", "עדין"]],
      [["What does cheese begin with?", "במה גבינה מתחילה?", ["Milk", "Eggs", "Flour", "Rice"], ["חלב", "ביצים", "קמח", "אורז"], "כתוב 'begins with milk'."], ["How does old cheese taste?", "איזה טעם יש לגבינה ישנה?", ["Sharp", "Mild", "Sweet", "Cold"], ["חד", "עדין", "מתוק", "קר"], "כתוב 'an old one tastes sharp'."]],
    ),
    R(
      "The Girl and the Fossil (הילדה והמאובן)",
      "At the age of twelve, a girl found a strange stone on a beach. It turned out to be the fossil of a creature that lived two hundred million years ago. Her discovery brought scientists from many countries, and she later became one of the most famous fossil hunters in history, despite never attending a university.",
      "בגיל שתים עשרה ילדה מצאה אבן מוזרה על חוף. התברר שזה מאובן של יצור שחי לפני מאתיים מיליון שנה. התגלית שלה הביאה מדענים ממדינות רבות, והיא הפכה אחר כך לאחת מציידי המאובנים המפורסמים בהיסטוריה, למרות שמעולם לא למדה באוניברסיטה.",
      [["fossil", "noun", "שריד עתיק בתוך אבן", "He found a fossil of a fish.", "מאובן"], ["creature", "noun", "בעל חיים", "A strange creature lived here.", "יצור"]],
      [["How old was the girl?", "בת כמה הייתה הילדה?", ["Twelve", "Two", "Twenty", "Forty"], ["שתים עשרה", "שתיים", "עשרים", "ארבעים"], "כתוב 'age of twelve'."], ["What did she find?", "מה היא מצאה?", ["A fossil", "A coin", "A ring", "A map"], ["מאובן", "מטבע", "טבעת", "מפה"], "כתוב 'fossil of a creature'."]],
    ),
    R(
      "A Machine That Writes Music (מכונה שכותבת מוזיקה)",
      "Computers can now write music that sounds like it was composed by a person. They study thousands of songs and learn which notes usually follow each other. Some musicians use these programs for inspiration, while others fear that machines will replace composers. For the moment, the best results come when humans and machines work together.",
      "מחשבים יכולים כעת לכתוב מוזיקה שנשמעת כאילו הולחנה על ידי אדם. הם לומדים אלפי שירים ולומדים אילו תווים בדרך כלל באים אחד אחרי השני. חלק מהנגנים משתמשים בתוכניות האלה להשראה, בעוד אחרים חוששים שמכונות יחליפו מלחינים. לעת עתה התוצאות הטובות ביותר מגיעות כשבני אדם ומכונות עובדים יחד.",
      [["compose", "verb", "לכתוב מוזיקה", "He composed a song.", "להלחין"], ["inspiration", "noun", "רעיון שמעורר יצירה", "The garden was her inspiration.", "השראה"]],
      [["How do computers learn?", "איך מחשבים לומדים?", ["By studying thousands of songs", "By listening to birds", "By reading books", "By traveling"], ["בלימוד אלפי שירים", "בהקשבה לציפורים", "בקריאת ספרים", "בנסיעות"], "כתוב 'study thousands of songs'."], ["When are results best?", "מתי התוצאות הטובות ביותר?", ["When humans and machines work together", "When machines work alone", "When humans work alone", "Never"], ["כשבני אדם ומכונות עובדים יחד", "כשמכונות עובדות לבד", "כשבני אדם עובדים לבד", "אף פעם"], "כתוב 'work together'."]],
    ),
    R(
      "The Great Fire (השריפה הגדולה)",
      "In one old city, a fire that began in a small bakery spread quickly because the houses were made of wood and stood close together. In four days, it destroyed most of the city. The disaster led to new rules: after it, buildings had to be made of stone, and streets were made wider to stop flames from jumping.",
      "בעיר עתיקה אחת שריפה שהתחילה במאפייה קטנה התפשטה במהירות כי הבתים נבנו מעץ ועמדו קרוב זה לזה. בארבעה ימים היא הרסה את רוב העיר. האסון הוביל לכללים חדשים: אחריו חובה היה לבנות מבנים מאבן, והרחובות הורחבו כדי למנוע מלהבות לקפוץ.",
      [["destroy", "verb", "להרוס לחלוטין", "The storm destroyed the roof.", "להרוס"], ["disaster", "noun", "אירוע נורא", "The flood was a disaster.", "אסון"]],
      [["Where did the fire begin?", "איפה השריפה התחילה?", ["In a small bakery", "In a school", "In a church", "In a barn"], ["במאפייה קטנה", "בבית ספר", "בכנסייה", "באסם"], "כתוב 'small bakery'."], ["What new rule was made?", "איזה כלל חדש נקבע?", ["Buildings had to be of stone", "No bakeries", "No wood at all", "No streets"], ["מבנים חייבים להיות מאבן", "אין מאפיות", "אין עץ בכלל", "אין רחובות"], "כתוב 'made of stone'."]],
    ),
    R(
      "The Quiet Hero of Science (הגיבור השקט של המדע)",
      "She spent thirty years measuring tiny changes in the temperature of the sea. Few people noticed her work at the time, and she rarely gave interviews. Yet her careful numbers became the foundation for understanding how the climate is changing. She often said that science is built from thousands of small, patient steps.",
      "היא בילתה שלושים שנה במדידת שינויים זעירים בטמפרטורת הים. מעטים שמו לב לעבודתה באותה תקופה, והיא נתנה ראיונות לעיתים רחוקות. ובכל זאת המספרים המדויקים שלה הפכו ליסוד להבנת האופן שבו האקלים משתנה. היא אמרה לעיתים קרובות שמדע בנוי מאלפי צעדים קטנים וסבלניים.",
      [["measure", "verb", "לבדוק גודל או כמות", "Measure the table.", "למדוד"], ["foundation", "noun", "הבסיס שעליו בונים", "Honesty is the foundation of trust.", "יסוד"]],
      [["How long did she measure the sea?", "כמה זמן היא מדדה את הים?", ["Thirty years", "Three days", "One year", "Ten minutes"], ["שלושים שנה", "שלושה ימים", "שנה", "עשר דקות"], "כתוב 'thirty years'."], ["What is science built from?", "ממה מדע בנוי?", ["Small, patient steps", "Luck", "Money", "Speed"], ["צעדים קטנים וסבלניים", "מזל", "כסף", "מהירות"], "כתוב 'small, patient steps'."]],
    ),
    R(
      "Learning from Ants (לומדים מנמלים)",
      "An ant is tiny, but a colony of ants can build bridges, farm fungus and defend itself against much larger enemies. No single ant gives orders. Instead, each follows simple rules and responds to the signals of its neighbors. Engineers study this behavior to design robots that can work together without a leader.",
      "נמלה היא זעירה, אבל מושבת נמלים יכולה לבנות גשרים, לגדל פטריות ולהגן על עצמה מפני אויבים גדולים בהרבה. אף נמלה לא נותנת פקודות. במקום זה כל אחת פועלת לפי כללים פשוטים ומגיבה לאותות השכנות שלה. מהנדסים חוקרים את ההתנהגות הזאת כדי לתכנן רובוטים שיכולים לעבוד יחד בלי מנהיג.",
      [["colony", "noun", "קבוצה גדולה של חרקים", "A colony of ants lives here.", "מושבה"], ["respond", "verb", "לענות או להגיב", "He responded to the call.", "להגיב"]],
      [["Who gives orders in a colony?", "מי נותן פקודות במושבה?", ["No single ant", "The biggest ant", "The oldest ant", "The queen only"], ["אף נמלה", "הגדולה ביותר", "הזקנה ביותר", "המלכה בלבד"], "כתוב 'no single ant gives orders'."], ["What do engineers study?", "מה מהנדסים חוקרים?", ["The behavior to design robots", "How ants eat", "How ants sleep", "Ant size"], ["את ההתנהגות כדי לתכנן רובוטים", "איך נמלים אוכלות", "איך נמלים ישנות", "גודל נמלים"], "כתוב 'to design robots'."]],
    ),
    R(
      "A Book That Changed a Country (ספר ששינה מדינה)",
      "When the novel was published, it described the life of poor workers so honestly that readers could not look away. Newspapers discussed it for months, and politicians were forced to answer difficult questions. Within a few years, new laws improved working conditions. It is a reminder that stories can move people more than statistics.",
      "כשהרומן פורסם הוא תיאר את חייהם של פועלים עניים בכנות כזאת שהקוראים לא יכלו להסיט מבט. עיתונים דנו בו חודשים, ופוליטיקאים נאלצו לענות על שאלות קשות. תוך כמה שנים חוקים חדשים שיפרו את תנאי העבודה. זו תזכורת לכך שסיפורים יכולים להניע אנשים יותר מסטטיסטיקות.",
      [["novel", "noun", "ספר ארוך שמספר סיפור", "She is reading a novel.", "רומן"], ["statistics", "noun", "מספרים שמתארים עובדות", "The statistics show a change.", "סטטיסטיקה"]],
      [["What did the novel describe?", "מה הרומן תיאר?", ["The life of poor workers", "A king", "A war", "A journey"], ["את חיי הפועלים העניים", "מלך", "מלחמה", "מסע"], "כתוב 'life of poor workers'."], ["What did it lead to?", "למה זה הוביל?", ["New laws", "A war", "A film", "A festival"], ["חוקים חדשים", "מלחמה", "סרט", "פסטיבל"], "כתוב 'new laws'."]],
    ),
    R(
      "Why Do We Dream? (למה אנחנו חולמים?)",
      "Scientists still do not fully understand why we dream. Some think that dreams help the brain to sort the memories of the day. Others believe that they are a safe place to practice facing fears. Whatever the reason, dreams are often vivid and strange, and most of them are forgotten within minutes of waking up.",
      "מדענים עדיין לא מבינים במלואו למה אנחנו חולמים. חלקם חושבים שחלומות עוזרים למוח למיין את זכרונות היום. אחרים מאמינים שהם מקום בטוח להתאמן במפגש עם פחדים. מכל סיבה שתהיה, חלומות הם לעיתים קרובות חיים ומוזרים, ורובם נשכחים תוך דקות מהתעוררות.",
      [["vivid", "adjective", "ברור וחי מאוד", "She had a vivid dream.", "חי"], ["sort", "verb", "לסדר לפי סוגים", "Sort the papers.", "למיין"]],
      [["What do some think dreams do?", "מה חלומות עושים, לדעת חלק מהמדענים?", ["Help sort memories", "Make us tired", "Cause illness", "Wake us"], ["עוזרים למיין זיכרונות", "מעייפים", "גורמים למחלה", "מעירים אותנו"], "כתוב 'sort the memories of the day'."], ["When are most dreams forgotten?", "מתי רוב החלומות נשכחים?", ["Within minutes of waking", "After a year", "Never", "In the evening"], ["תוך דקות מהתעוררות", "אחרי שנה", "אף פעם", "בערב"], "כתוב 'within minutes of waking up'."]],
    ),
    R(
      "The Last Letter (המכתב האחרון)",
      "While cleaning an old desk, Ben found a letter that his grandfather had written to his grandmother seventy years earlier. It was full of simple words: the weather, the garden and how much he missed her. Ben read it twice and called his grandmother. She was silent for a moment, then said that she had been waiting for this call for years.",
      "בזמן שניקה שולחן ישן, בן מצא מכתב שסבו כתב לסבתו לפני שבעים שנה. הוא היה מלא במילים פשוטות: מזג האוויר, הגינה וכמה הוא מתגעגע אליה. בן קרא אותו פעמיים והתקשר לסבתו. היא שתקה לרגע, ואז אמרה שהיא מחכה לשיחה הזאת שנים.",
      [["desk", "noun", "שולחן לעבודה או כתיבה", "The papers are on the desk.", "שולחן כתיבה"], ["silent", "adjective", "לא מדבר", "The room was silent.", "שותק"]],
      [["What did Ben find?", "מה בן מצא?", ["An old letter", "A key", "A photo", "A map"], ["מכתב ישן", "מפתח", "תמונה", "מפה"], "כתוב 'found a letter'."], ["How did his grandmother react?", "איך סבתו הגיבה?", ["She had waited years for the call", "She was angry", "She hung up", "She laughed"], ["היא חיכתה שנים לשיחה", "היא כעסה", "היא סגרה", "היא צחקה"], "כתוב 'waiting for this call for years'."]],
    ),
  ],
};

export const MORE_LISTENINGS26 = {
  B2: [
    L(
      "Good evening, and welcome to tonight's lecture on volcanoes. Many people believe that a volcano is always a mountain with a fiery top, but some are hidden beneath the sea. Scientists study them carefully, because eruptions can affect weather around the entire planet. Tonight, I will show you how they warn us before they explode.",
      "ערב טוב, וברוכים הבאים להרצאה של הערב על הרי געש. אנשים רבים מאמינים שהר געש הוא תמיד הר עם ראש לוהט, אבל חלקם מוסתרים מתחת לים. מדענים חוקרים אותם בקפידה, כי התפרצויות יכולות להשפיע על מזג האוויר בכל כדור הארץ. הערב אראה לכם איך הרי הגעש מזהירים אותנו לפני שהם מתפוצצים.",
      [["Where are some volcanoes hidden?", "איפה חלק מהרי הגעש מוסתרים?", ["Under the sea", "In the desert", "In cities", "In the sky"], ["מתחת לים", "במדבר", "בערים", "בשמיים"], "נאמר 'hidden beneath the sea'."], ["What can eruptions affect?", "על מה התפרצויות יכולות להשפיע?", ["Weather around the planet", "Only one village", "Music", "Food prices only"], ["מזג האוויר בכל כדור הארץ", "כפר אחד בלבד", "מוזיקה", "מחירי אוכל בלבד"], "נאמר 'weather around the entire planet'."]],
    ),
    L(
      "I became a scientist because of a broken radio. When I was ten, my father gave me a radio that did not work and told me to find out why. It took me a month, but when I finally heard music from it, I felt a joy that I have been chasing ever since.",
      "הפכתי למדען בגלל רדיו שבור. כשהייתי בן עשר אבא נתן לי רדיו שלא עבד ואמר לי לגלות למה. זה לקח לי חודש, אבל כשסוף סוף שמעתי ממנו מוזיקה הרגשתי שמחה שאני רודף אחריה מאז.",
      [["Why did he become a scientist?", "למה הוא הפך למדען?", ["Because of a broken radio", "Because of a book", "Because of a teacher", "Because of money"], ["בגלל רדיו שבור", "בגלל ספר", "בגלל מורה", "בגלל כסף"], "נאמר 'because of a broken radio'."], ["How long did it take to fix?", "כמה זמן לקח לתקן?", ["A month", "An hour", "A year", "A day"], ["חודש", "שעה", "שנה", "יום"], "נאמר 'It took me a month'."]],
    ),
    L(
      "The exhibition on ancient writing opens on Saturday. You will see clay tablets, papers made from plants and the first alphabets. One section lets you write your name using ancient symbols. The exhibition continues until the end of August, and entrance is free for students.",
      "התערוכה על כתיבה עתיקה נפתחת ביום שבת. תראו לוחות חרס, ניירות מצמחים ואת האלפביתים הראשונים. בחלק אחד אפשר לכתוב את השם שלכם בסמלים עתיקים. התערוכה נמשכת עד סוף אוגוסט, והכניסה חינם לסטודנטים.",
      [["When does the exhibition open?", "מתי התערוכה נפתחת?", ["On Saturday", "On Monday", "In August", "Tomorrow"], ["בשבת", "ביום שני", "באוגוסט", "מחר"], "נאמר 'opens on Saturday'."], ["Who enters free?", "מי נכנס בחינם?", ["Students", "Teachers", "Children only", "Everyone"], ["סטודנטים", "מורים", "ילדים בלבד", "כולם"], "נאמר 'free for students'."]],
    ),
    L(
      "When I first saw the ocean, I was nine years old. I had grown up far from the coast, and I could not believe that something could be so large. My mother laughed at my face. Today, I am a marine biologist, and every time I see the sea, I feel nine again.",
      "כשראיתי את האוקיינוס בפעם הראשונה הייתי בת תשע. גדלתי רחוק מהחוף ולא האמנתי שמשהו יכול להיות כל כך גדול. אמא שלי צחקה למראה הבעת הפנים שלי. היום אני ביולוגית ימית, ובכל פעם שאני רואה את הים אני מרגישה בת תשע שוב.",
      [["How old was she?", "בת כמה הייתה?", ["Nine", "Ninety", "Nineteen", "Six"], ["תשע", "תשעים", "תשע עשרה", "שש"], "נאמר 'nine years old'."], ["What is her job?", "מהי העבודה שלה?", ["Marine biologist", "Teacher", "Pilot", "Doctor"], ["ביולוגית ימית", "מורה", "טייסת", "רופאה"], "נאמר 'marine biologist'."]],
    ),
    L(
      "Researchers have discovered that plants can react to sounds. When the sound of a buzzing bee is played near a flower, the flower produces sweeter liquid within minutes. Scientists believe that this helps plants to attract the insects they need. It is a reminder that nature is much more active than we realize.",
      "חוקרים גילו שצמחים יכולים להגיב לצלילים. כשמשמיעים ליד פרח את קול זמזום הדבורה, הפרח מייצר נוזל מתוק יותר תוך דקות. מדענים מאמינים שזה עוזר לצמחים למשוך את החרקים שהם צריכים. זו תזכורת שהטבע הרבה יותר פעיל ממה שאנחנו מבינים.",
      [["What sound was played?", "איזה צליל הושמע?", ["A buzzing bee", "Music", "Rain", "Wind"], ["זמזום דבורה", "מוזיקה", "גשם", "רוח"], "נאמר 'buzzing bee'."], ["What did the flower produce?", "מה הפרח ייצר?", ["Sweeter liquid", "More leaves", "A smell of fish", "Seeds"], ["נוזל מתוק יותר", "עוד עלים", "ריח דגים", "זרעים"], "נאמר 'sweeter liquid'."]],
    ),
    L(
      "Thank you all for coming to the opening of my first exhibition. I started painting at forty, after a long career in banking. Friends said it was too late, but I answered that I would be forty-one next year, whether I painted or not. I hope that these pictures will bring you a little joy.",
      "תודה לכולכם שבאתם לפתיחת התערוכה הראשונה שלי. התחלתי לצייר בגיל ארבעים, אחרי קריירה ארוכה בבנקאות. חברים אמרו שמאוחר מדי, אבל עניתי שאהיה בן ארבעים ואחד בשנה הבאה, בין אם אצייר ובין אם לא. אני מקווה שהתמונות האלה יביאו לכם קצת שמחה.",
      [["When did he start painting?", "מתי הוא התחיל לצייר?", ["At forty", "At ten", "At sixty", "At twenty"], ["בארבעים", "בעשר", "בשישים", "בעשרים"], "נאמר 'started painting at forty'."], ["What was his old job?", "מה הייתה העבודה הקודמת שלו?", ["Banking", "Teaching", "Farming", "Acting"], ["בנקאות", "הוראה", "חקלאות", "משחק"], "נאמר 'career in banking'."]],
    ),
    L(
      "The first telephone call lasted only a few seconds, and the message was simple: come here, I want to see you. Nobody imagined that this strange device would one day fit in a pocket. Today, there are more phones than people in the world, and many of us feel lost without ours.",
      "שיחת הטלפון הראשונה נמשכה רק כמה שניות, וההודעה הייתה פשוטה: בוא לכאן, אני רוצה לראות אותך. אף אחד לא דמיין שהמכשיר המוזר הזה ייכנס יום אחד לכיס. היום יש יותר טלפונים מאנשים בעולם, ורבים מאיתנו מרגישים אבודים בלי הטלפון שלנו.",
      [["How long was the first call?", "כמה זמן נמשכה השיחה הראשונה?", ["A few seconds", "An hour", "A day", "A week"], ["כמה שניות", "שעה", "יום", "שבוע"], "נאמר 'only a few seconds'."], ["What are there more of today?", "ממה יש יותר היום?", ["Phones than people", "Cars than phones", "Books than phones", "Roads than people"], ["טלפונים מאנשים", "מכוניות מטלפונים", "ספרים מטלפונים", "כבישים מאנשים"], "נאמר 'more phones than people'."]],
    ),
    L(
      "Please note that the science fair will take place next Thursday in the main hall. Each team has five minutes to present its project, followed by questions from the judges. Remember to bring all your materials in the morning, and to label them with your names. The winners will receive a trip to the national fair.",
      "שימו לב שיריד המדע יתקיים ביום חמישי הבא באולם הראשי. לכל צוות יש חמש דקות להציג את הפרויקט שלו, ואחר כך שאלות מהשופטים. זכרו להביא את כל החומרים בבוקר ולסמן אותם בשמותיכם. הזוכים יקבלו נסיעה ליריד הארצי.",
      [["How long does each team have?", "כמה זמן יש לכל צוות?", ["Five minutes", "One hour", "Ten seconds", "A day"], ["חמש דקות", "שעה", "עשר שניות", "יום"], "נאמר 'five minutes'."], ["What will winners receive?", "מה הזוכים יקבלו?", ["A trip to the national fair", "Money", "A book", "A medal"], ["נסיעה ליריד הארצי", "כסף", "ספר", "מדליה"], "נאמר 'a trip to the national fair'."]],
    ),
    L(
      "Many people are afraid of spiders, but most of them are harmless and even helpful. They eat flies, mosquitoes and other insects that carry disease. In fact, without spiders, our homes and gardens would be filled with pests. The next time you see one, try to be kind and let it live.",
      "אנשים רבים מפחדים מעכבישים, אבל רובם לא מזיקים ואפילו מועילים. הם אוכלים זבובים, יתושים וחרקים אחרים שנושאים מחלות. למעשה, בלי עכבישים הבתים והגינות שלנו היו מלאים מזיקים. בפעם הבאה שתראו אחד, נסו להיות אדיבים ולתת לו לחיות.",
      [["What do spiders eat?", "מה עכבישים אוכלים?", ["Flies and mosquitoes", "Plants", "Fish", "Bread"], ["זבובים ויתושים", "צמחים", "דגים", "לחם"], "נאמר 'flies, mosquitoes'."], ["What is the advice?", "מהי העצה?", ["Let the spider live", "Kill it", "Run away", "Call the police"], ["לתת לעכביש לחיות", "להרוג אותו", "לברוח", "להתקשר למשטרה"], "נאמר 'let it live'."]],
    ),
    L(
      "In the nineteenth century, some people believed that traveling faster than thirty kilometers an hour would make passengers ill. Trains proved them wrong. It is amusing to remember that fears of new technology are nothing new. Each generation worries about the machines that the next generation will take for granted.",
      "במאה התשע עשרה היו אנשים שהאמינו שנסיעה מהירה משלושים קילומטר לשעה תחליא נוסעים. רכבות הוכיחו שהם טועים. מצחיק לזכור שפחדים מטכנולוגיה חדשה אינם חדשים. כל דור דואג מהמכונות שהדור הבא יקבל כמובן מאליו.",
      [["What did people fear?", "ממה אנשים פחדו?", ["Traveling too fast", "Trains being slow", "Walking", "Boats"], ["נסיעה מהירה מדי", "רכבות איטיות", "הליכה", "סירות"], "נאמר 'traveling faster than thirty kilometers an hour'."], ["What does each generation do?", "מה כל דור עושה?", ["Worries about new machines", "Builds trains", "Ignores history", "Sleeps"], ["דואג ממכונות חדשות", "בונה רכבות", "מתעלם מהיסטוריה", "ישן"], "נאמר 'worries about the machines'."]],
    ),
    L(
      "Today, we will look at how early people made fire. First, they rubbed two pieces of wood together until heat appeared. Later, they learned to strike one stone against another and catch the sparks on dry grass. Fire changed everything: it gave warmth, protection and the possibility of cooking.",
      "היום נבחן איך אנשים קדמונים הציתו אש. קודם הם שפשפו שתי חתיכות עץ זו בזו עד שהופיע חום. מאוחר יותר למדו להכות אבן באבן ולתפוס את הניצוצות על עשב יבש. האש שינתה הכול: היא נתנה חום, הגנה ואפשרות לבשל.",
      [["How did early people make fire first?", "איך אנשים קדמונים הציתו אש בהתחלה?", ["By rubbing wood", "With matches", "With a lighter", "With gas"], ["בשפשוף עץ", "בגפרורים", "במצית", "בגז"], "נאמר 'rubbed two pieces of wood'."], ["What did fire allow?", "מה האש אפשרה?", ["Cooking", "Flying", "Swimming", "Writing"], ["לבשל", "לעוף", "לשחות", "לכתוב"], "נאמר 'the possibility of cooking'."]],
    ),
    L(
      "I interviewed a woman who has lived to the age of one hundred and three. When I asked for her secret, she said that she never ate anything from a box and never stopped walking. She added, with a smile, that she also never worried about the things she could not change.",
      "ראיינתי אישה שהגיעה לגיל מאה ושלוש. כששאלתי על הסוד שלה, היא אמרה שמעולם לא אכלה כלום מקופסה ומעולם לא הפסיקה ללכת. היא הוסיפה בחיוך שגם מעולם לא דאגה מדברים שלא יכלה לשנות.",
      [["How old is the woman?", "בת כמה האישה?", ["One hundred and three", "Thirty", "Sixty", "Ninety"], ["מאה ושלוש", "שלושים", "שישים", "תשעים"], "נאמר 'one hundred and three'."], ["What did she never stop doing?", "מה היא מעולם לא הפסיקה לעשות?", ["Walking", "Reading", "Cooking", "Singing"], ["ללכת", "לקרוא", "לבשל", "לשיר"], "נאמר 'never stopped walking'."]],
    ),
    L(
      "In the past, people believed that the earth was the center of the universe. The idea seemed natural, because the sun, the moon and the stars appeared to move around us. It took centuries of careful observation to show that the earth travels around the sun. The lesson is simple: what seems obvious may not be true.",
      "בעבר אנשים האמינו שכדור הארץ הוא מרכז היקום. הרעיון נראה טבעי, כי נדמה היה שהשמש, הירח והכוכבים נעים סביבנו. לקח מאות שנים של התבוננות קפדנית להראות שכדור הארץ נע סביב השמש. הלקח פשוט: מה שנראה ברור אולי לא נכון.",
      [["What did people once believe?", "במה אנשים האמינו פעם?", ["The earth was the center", "The sun was cold", "The moon was flat", "Stars were close"], ["כדור הארץ הוא המרכז", "השמש קרה", "הירח שטוח", "הכוכבים קרובים"], "נאמר 'earth was the center of the universe'."], ["What took centuries?", "מה לקח מאות שנים?", ["Careful observation", "Building ships", "Writing books", "Finding gold"], ["התבוננות קפדנית", "בניית ספינות", "כתיבת ספרים", "מציאת זהב"], "נאמר 'centuries of careful observation'."]],
    ),
    L(
      "Our next film is a documentary about a man who spent a year alone on an island. At first, he feels free and happy, but soon he begins to talk to the birds. The film asks an important question: how much of who we are depends on the people around us?",
      "הסרט הבא שלנו הוא סרט תיעודי על אדם שבילה שנה לבד על אי. בהתחלה הוא מרגיש חופשי ושמח, אבל עד מהרה הוא מתחיל לדבר עם הציפורים. הסרט שואל שאלה חשובה: כמה ממי שאנחנו תלוי באנשים שסביבנו?",
      [["How long was he on the island?", "כמה זמן הוא היה באי?", ["A year", "A day", "A week", "Ten years"], ["שנה", "יום", "שבוע", "עשר שנים"], "נאמר 'a year alone'."], ["Who does he talk to?", "עם מי הוא מדבר?", ["The birds", "A dog", "A friend", "A radio"], ["הציפורים", "כלב", "חבר", "רדיו"], "נאמר 'talk to the birds'."]],
    ),
    L(
      "People often think that great ideas appear suddenly, like lightning. In fact, most discoveries come after years of preparation. The scientist reads, tests, fails and thinks, and then, one morning, the answer appears. It looks like luck, but it is really the reward for patience.",
      "אנשים חושבים לעיתים קרובות שרעיונות גדולים מופיעים פתאום, כמו ברק. למעשה, רוב הגילויים באים אחרי שנים של הכנה. המדען קורא, בודק, נכשל וחושב, ואז בוקר אחד התשובה מופיעה. זה נראה כמו מזל, אבל זה באמת פרס על סבלנות.",
      [["How do most discoveries come?", "איך רוב הגילויים באים?", ["After years of preparation", "Suddenly", "By accident", "By luck"], ["אחרי שנים של הכנה", "פתאום", "במקרה", "במזל"], "נאמר 'after years of preparation'."], ["What is the reward for?", "על מה הפרס?", ["Patience", "Money", "Speed", "Luck"], ["סבלנות", "כסף", "מהירות", "מזל"], "נאמר 'reward for patience'."]],
    ),
    L(
      "The old library in our town has been turned into a concert hall. The tall shelves are gone, but the beautiful windows and the wooden floor remain. On opening night, an orchestra played in the room where I once did my homework. Strangely, the silence of the books and the sound of the music felt alike.",
      "הספרייה הישנה בעיר שלנו הפכה לאולם קונצרטים. המדפים הגבוהים נעלמו, אבל החלונות היפים ורצפת העץ נשארו. בערב הפתיחה תזמורת ניגנה בחדר שבו פעם הכנתי שיעורי בית. באופן מוזר השקט של הספרים והצליל של המוזיקה הרגישו דומים.",
      [["What has the library become?", "מה הספרייה הפכה להיות?", ["A concert hall", "A school", "A shop", "A bank"], ["אולם קונצרטים", "בית ספר", "חנות", "בנק"], "נאמר 'turned into a concert hall'."], ["What remains?", "מה נשאר?", ["The windows and floor", "The shelves", "The books", "The desks"], ["החלונות והרצפה", "המדפים", "הספרים", "השולחנות"], "נאמר 'windows and the wooden floor remain'."]],
    ),
    L(
      "The last wolf in the region was seen a hundred years ago. Recently, however, a few wolves have returned, and scientists are watching them closely. With the wolves back, deer move more, and trees along the river are growing again. It shows how one animal can change an entire landscape.",
      "הזאב האחרון באזור נראה לפני מאה שנה. לאחרונה, עם זאת, כמה זאבים חזרו, ומדענים עוקבים אחריהם מקרוב. עם חזרת הזאבים האיילים זזים יותר, והעצים לאורך הנהר גדלים שוב. זה מראה איך חיה אחת יכולה לשנות נוף שלם.",
      [["When was the last wolf seen?", "מתי הזאב האחרון נראה?", ["A hundred years ago", "Last week", "Yesterday", "Never"], ["לפני מאה שנה", "בשבוע שעבר", "אתמול", "אף פעם"], "נאמר 'a hundred years ago'."], ["What is growing again?", "מה גדל שוב?", ["Trees along the river", "Crops", "Flowers", "Mountains"], ["עצים לאורך הנהר", "יבולים", "פרחים", "הרים"], "נאמר 'trees along the river'."]],
    ),
    L(
      "To grow tomatoes at home, choose a sunny place and a large pot. Water them regularly, but do not let the soil become too wet. When the first flowers appear, gently shake the plant to help the pollen move. In about two months, you will enjoy tomatoes that taste better than any in the store.",
      "כדי לגדל עגבניות בבית, בחרו מקום שמשי ועציץ גדול. השקו אותן באופן קבוע, אבל אל תתנו לאדמה להיות רטובה מדי. כשהפרחים הראשונים מופיעים, נערו בעדינות את הצמח כדי לעזור לאבקה לנוע. בעוד כחודשיים תיהנו מעגבניות שטעמן טוב מכל אלה שבחנות.",
      [["Where should you grow them?", "איפה לגדל אותן?", ["A sunny place", "A dark room", "A cellar", "A shop"], ["מקום שמשי", "חדר חשוך", "מרתף", "חנות"], "נאמר 'a sunny place'."], ["When will you enjoy them?", "מתי תיהנו מהן?", ["In about two months", "In a day", "In a year", "In a week"], ["בעוד כחודשיים", "בעוד יום", "בעוד שנה", "בעוד שבוע"], "נאמר 'about two months'."]],
    ),
    L(
      "A new study has found that people who read fiction are better at understanding the feelings of others. Reading about imaginary characters seems to train the mind to see the world through different eyes. So the next time someone says that stories are a waste of time, you will know what to answer.",
      "מחקר חדש מצא שאנשים שקוראים סיפורת טובים יותר בהבנת רגשות של אחרים. קריאה על דמויות דמיוניות נראית כמאמנת את המוח לראות את העולם דרך עיניים שונות. אז בפעם הבאה שמישהו יגיד שסיפורים הם בזבוז זמן, תדעו מה לענות.",
      [["What are fiction readers better at?", "במה קוראי סיפורת טובים יותר?", ["Understanding feelings", "Math", "Running", "Cooking"], ["הבנת רגשות", "חשבון", "ריצה", "בישול"], "נאמר 'understanding the feelings of others'."], ["What does reading train?", "מה קריאה מאמנת?", ["The mind to see through different eyes", "The legs", "The voice", "The hands"], ["את המוח לראות דרך עיניים שונות", "את הרגליים", "את הקול", "את הידיים"], "נאמר 'through different eyes'."]],
    ),
    L(
      "In my grandfather's village, the only clock was on the church tower. Everyone arranged their day by its sound. When the clock broke, people did not know what to do. For a week, they met when they felt like it, and many said that it was the most relaxed week they could remember.",
      "בכפר של סבא שלי השעון היחיד היה על מגדל הכנסייה. כולם ארגנו את היום לפי הצליל שלו. כשהשעון התקלקל אנשים לא ידעו מה לעשות. במשך שבוע נפגשו כשהתחשק להם, ורבים אמרו שזה היה השבוע הרגוע ביותר שהם זוכרים.",
      [["Where was the only clock?", "איפה היה השעון היחיד?", ["On the church tower", "In a house", "In a school", "In a shop"], ["על מגדל הכנסייה", "בבית", "בבית ספר", "בחנות"], "נאמר 'on the church tower'."], ["How did people feel when it broke?", "איך אנשים הרגישו כשהוא התקלקל?", ["Relaxed", "Angry", "Afraid", "Sad"], ["רגועים", "כועסים", "מפוחדים", "עצובים"], "נאמר 'most relaxed week'."]],
    ),
    L(
      "The next program is about the oldest living things on earth. Some trees are more than four thousand years old and still produce new leaves every spring. They survived fires, storms and droughts. Scientists are studying them to find out how they stay healthy for such a long time.",
      "התוכנית הבאה עוסקת ביצורים החיים העתיקים ביותר על פני האדמה. כמה עצים בני יותר מארבעת אלפים שנה ועדיין מצמיחים עלים חדשים בכל אביב. הם שרדו שריפות, סערות ובצורות. מדענים חוקרים אותם כדי לגלות איך הם נשארים בריאים זמן כה רב.",
      [["How old are some trees?", "בני כמה חלק מהעצים?", ["More than four thousand years", "Ten years", "Forty years", "One century"], ["יותר מארבעת אלפים שנה", "עשר שנים", "ארבעים שנה", "מאה שנה"], "נאמר 'more than four thousand years old'."], ["What do scientists want to learn?", "מה מדענים רוצים ללמוד?", ["How trees stay healthy so long", "How to cut them", "How to sell them", "How to paint them"], ["איך עצים נשארים בריאים זמן רב", "איך לכרות אותם", "איך למכור אותם", "איך לצבוע אותם"], "נאמר 'stay healthy for such a long time'."]],
    ),
    L(
      "My friend gave me a small plant as a present and said that it was impossible to kill. I almost proved her wrong within a month. Since then, I have learned to water it only when the soil is dry, and it is happily growing on my windowsill. It taught me that care is not the same as attention.",
      "חברה שלי נתנה לי עציץ קטן במתנה ואמרה שאי אפשר להרוג אותו. כמעט הוכחתי שהיא טועה תוך חודש. מאז למדתי להשקות אותו רק כשהאדמה יבשה, והוא גדל בשמחה על אדן החלון. הוא לימד אותי שטיפול הוא לא אותו דבר כמו תשומת לב.",
      [["What did the friend say?", "מה החברה אמרה?", ["It was impossible to kill", "It was expensive", "It was rare", "It was old"], ["אי אפשר להרוג אותו", "הוא יקר", "הוא נדיר", "הוא ישן"], "נאמר 'impossible to kill'."], ["When should he water it?", "מתי הוא צריך להשקות?", ["When the soil is dry", "Every hour", "Never", "At night"], ["כשהאדמה יבשה", "כל שעה", "אף פעם", "בלילה"], "נאמר 'when the soil is dry'."]],
    ),
    L(
      "For the final lesson, we will visit the observatory on the hill. The telescope there is one of the largest in the country. Please wear warm clothes, because the dome is not heated. If the sky is clear, we will see the rings of Saturn and thousands of stars.",
      "לשיעור האחרון נבקר במצפה הכוכבים על הגבעה. הטלסקופ שם הוא אחד הגדולים בארץ. אנא לבשו בגדים חמים, כי הכיפה לא מחוממת. אם השמיים בהירים נראה את הטבעות של שבתאי ואלפי כוכבים.",
      [["Where will they go?", "לאן הם ילכו?", ["The observatory", "A museum", "A farm", "A beach"], ["מצפה הכוכבים", "מוזיאון", "חווה", "חוף"], "נאמר 'the observatory'."], ["Why wear warm clothes?", "למה ללבוש בגדים חמים?", ["The dome is not heated", "It is snowing", "It is windy", "It is late at night"], ["הכיפה לא מחוממת", "יורד שלג", "יש רוח", "זה בשעת לילה מאוחרת"], "נאמר 'the dome is not heated'."]],
    ),
  ],
};
