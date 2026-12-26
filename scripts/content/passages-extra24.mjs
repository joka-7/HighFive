// Round 24 of additional Reading and Listening content — B2, batch 2 (25 + 25).
//
// Continues the B2 pools. Same shape as
// the B1 rounds. Themes: health and the environment. `node scripts/check-curated.mjs B2`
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

export const MORE_READINGS24 = {
  B2: [
    R(
      "The Seven-Hour Rule (כלל שבע השעות)",
      "Doctors often say that adults need seven to nine hours of sleep. Yet many people sleep much less and believe they are fine. Studies show that after a week of short nights, the brain works as slowly as if it were drunk, but the person does not notice. The best way to sleep better is boring but effective: go to bed at the same time every night.",
      "רופאים אומרים לעיתים קרובות שמבוגרים צריכים שבע עד תשע שעות שינה. ועדיין אנשים רבים ישנים הרבה פחות ומאמינים שהם בסדר. מחקרים מראים שאחרי שבוע של לילות קצרים המוח עובד לאט כמו אחרי שתייה, אבל האדם לא שם לב. הדרך הטובה ביותר לישון טוב יותר משעממת אבל יעילה: ללכת לישון באותה שעה כל לילה.",
      [["effective", "adjective", "עובד היטב", "It is an effective medicine.", "יעיל"], ["notice", "verb", "לראות או להרגיש משהו", "I did not notice the mistake.", "לשים לב"]],
      [["How much sleep do adults need?", "כמה שינה מבוגרים צריכים?", ["Seven to nine hours", "Two hours", "Twelve hours", "Four hours"], ["שבע עד תשע שעות", "שעתיים", "שתים עשרה שעות", "ארבע שעות"], "כתוב 'seven to nine hours'."], ["What is the best advice?", "מהי העצה הטובה ביותר?", ["Sleep at the same time every night", "Sleep in the afternoon", "Drink coffee", "Sleep less"], ["לישון באותה שעה כל לילה", "לישון אחר הצהריים", "לשתות קפה", "לישון פחות"], "כתוב 'the same time every night'."]],
    ),
    R(
      "The Plastic Problem (בעיית הפלסטיק)",
      "Every minute, the world throws away a huge amount of plastic. Much of it ends up in the sea, where fish and birds mistake it for food. Scientists have even found tiny pieces of plastic in drinking water. Governments are starting to ban plastic bags, but experts say that the real change must come from the habits of ordinary people.",
      "בכל דקה העולם זורק כמות עצומה של פלסטיק. חלקו הגדול מגיע לים, שם דגים וציפורים טועים ומחשיבים אותו לאוכל. מדענים מצאו אפילו חתיכות פלסטיק זעירות במי שתייה. ממשלות מתחילות לאסור שקיות פלסטיק, אבל מומחים אומרים שהשינוי האמיתי חייב לבוא מהרגליהם של אנשים רגילים.",
      [["ban", "verb", "להגיד שאסור", "They banned smoking here.", "לאסור"], ["tiny", "adjective", "קטן מאוד", "A tiny insect sat on my hand.", "זעיר"]],
      [["Where does much plastic end up?", "לאן מגיע חלק גדול מהפלסטיק?", ["In the sea", "In the sky", "In mountains", "In shops"], ["בים", "בשמיים", "בהרים", "בחנויות"], "כתוב 'ends up in the sea'."], ["What must change, according to experts?", "מה חייב להשתנות לפי מומחים?", ["The habits of ordinary people", "The weather", "The price of fish", "The sea"], ["ההרגלים של אנשים רגילים", "מזג האוויר", "מחיר הדגים", "הים"], "כתוב 'habits of ordinary people'."]],
    ),
    R(
      "The Healing Garden (גן הריפוי)",
      "Behind the old hospital, volunteers have built a small garden for patients. There are benches under the trees, and a path wide enough for wheelchairs. Doctors say that patients who spend time in the garden need less medicine for pain. Even looking at green plants through a window seems to help the body recover faster.",
      "מאחורי בית החולים הישן מתנדבים בנו גן קטן למטופלים. יש ספסלים מתחת לעצים ושביל רחב מספיק לכיסאות גלגלים. רופאים אומרים שמטופלים שמבלים זמן בגן צריכים פחות תרופות נגד כאב. אפילו מבט על צמחים ירוקים דרך חלון נראה כמסייע לגוף להחלים מהר יותר.",
      [["recover", "verb", "להרגיש טוב שוב אחרי מחלה", "He recovered from the flu.", "להחלים"], ["wheelchair", "noun", "כיסא עם גלגלים לאדם שלא הולך", "She moves in a wheelchair.", "כיסא גלגלים"]],
      [["Who built the garden?", "מי בנה את הגן?", ["Volunteers", "Doctors", "Children", "The police"], ["מתנדבים", "רופאים", "ילדים", "המשטרה"], "כתוב 'volunteers have built'."], ["What helps patients recover?", "מה עוזר למטופלים להחלים?", ["Green plants", "Loud music", "Cold weather", "Long walks"], ["צמחים ירוקים", "מוזיקה חזקה", "מזג אוויר קר", "הליכות ארוכות"], "כתוב 'green plants... recover faster'."]],
    ),
    R(
      "A Day Without Cars (יום בלי מכוניות)",
      "Once a year, the center of the city closes to cars for a whole day. People walk, ride bicycles and sit in the middle of streets that are usually full of noise. Many visitors say they had never heard the birds there before. The city council is now thinking of repeating the event every month, if shop owners agree.",
      "פעם בשנה מרכז העיר נסגר למכוניות ליום שלם. אנשים הולכים, רוכבים על אופניים ויושבים באמצע רחובות שבדרך כלל מלאים ברעש. מבקרים רבים אומרים שמעולם לא שמעו שם ציפורים לפני כן. מועצת העיר שוקלת עכשיו לחזור על האירוע בכל חודש, אם בעלי החנויות יסכימו.",
      [["council", "noun", "קבוצה שמנהלת עיר", "The council built a park.", "מועצה"], ["repeat", "verb", "לעשות שוב", "Please repeat the question.", "לחזור על"]],
      [["What happens once a year?", "מה קורה פעם בשנה?", ["The center closes to cars", "A race", "A market", "A concert"], ["המרכז נסגר למכוניות", "מרוץ", "שוק", "קונצרט"], "כתוב 'closes to cars for a whole day'."], ["What may the council do?", "מה המועצה עשויה לעשות?", ["Repeat it every month", "Cancel it", "Build a road", "Close the shops"], ["לחזור על זה בכל חודש", "לבטל", "לבנות כביש", "לסגור את החנויות"], "כתוב 'repeating the event every month'."]],
    ),
    R(
      "Eating Less Meat (אוכלים פחות בשר)",
      "More families are trying to eat meat only a few times a week. Some do it for health, others for the environment, because producing meat uses a great deal of water and land. They discover that vegetarian meals can be cheap and delicious. One mother says her children now ask for lentil soup, something she never expected.",
      "יותר ויותר משפחות מנסות לאכול בשר רק כמה פעמים בשבוע. חלקן עושות זאת בגלל הבריאות, אחרות בגלל הסביבה, כי ייצור בשר דורש הרבה מים ואדמה. הן מגלות שארוחות צמחוניות יכולות להיות זולות וטעימות. אמא אחת אומרת שהילדים שלה מבקשים עכשיו מרק עדשים, משהו שמעולם לא ציפתה לו.",
      [["environment", "noun", "הטבע סביבנו", "We must protect the environment.", "סביבה"], ["lentil", "noun", "גרגר קטן שאוכלים בבישול", "Lentil soup is warm.", "עדשה"]],
      [["Why do some families eat less meat?", "למה חלק מהמשפחות אוכלות פחות בשר?", ["Health and the environment", "It is too expensive", "They dislike it", "They have no shops"], ["בריאות וסביבה", "זה יקר מדי", "הם לא אוהבים", "אין חנויות"], "כתוב 'for health, others for the environment'."], ["What do the children ask for?", "מה הילדים מבקשים?", ["Lentil soup", "Cake", "Steak", "Fish"], ["מרק עדשים", "עוגה", "סטייק", "דגים"], "כתוב 'lentil soup'."]],
    ),
    R(
      "The Quiet Revolution of Walking (המהפכה השקטה של ההליכה)",
      "Walking thirty minutes a day does not require special equipment or a gym membership. Yet research shows that it lowers the risk of heart disease, improves mood and helps people sleep. Many doctors now prescribe walking before medicine for mild problems. The only cost is time, and most people find it easier to give than they expected.",
      "הליכה של שלושים דקות ביום לא דורשת ציוד מיוחד או מנוי לחדר כושר. ועדיין מחקרים מראים שהיא מורידה את הסיכון למחלות לב, משפרת את מצב הרוח ועוזרת לאנשים לישון. רופאים רבים ממליצים היום על הליכה לפני תרופות לבעיות קלות. העלות היחידה היא זמן, ורוב האנשים מוצאים שקל יותר לתת אותו משציפו.",
      [["equipment", "noun", "כלים שצריך לפעילות", "The sports equipment is in the box.", "ציוד"], ["risk", "noun", "סיכוי שיקרה משהו רע", "Smoking raises the risk of illness.", "סיכון"]],
      [["How long should one walk?", "כמה זמן כדאי ללכת?", ["Thirty minutes a day", "Five hours", "Once a month", "Two minutes"], ["שלושים דקות ביום", "חמש שעות", "פעם בחודש", "שתי דקות"], "כתוב 'thirty minutes a day'."], ["What is the only cost?", "מהי העלות היחידה?", ["Time", "Money", "Shoes", "Medicine"], ["זמן", "כסף", "נעליים", "תרופות"], "כתוב 'The only cost is time'."]],
    ),
    R(
      "Saving the Bees (להציל את הדבורים)",
      "Bees are disappearing in many countries, and scientists are worried. These small insects help to grow about a third of the food we eat. Farmers who use fewer chemicals have found that more bees return to their fields. Even people in cities can help, by planting flowers on balconies and leaving a small dish of water outside.",
      "דבורים נעלמות במדינות רבות, ומדענים מודאגים. החרקים הקטנים האלה עוזרים לגדל כשליש מהאוכל שאנחנו אוכלים. חקלאים שמשתמשים בפחות כימיקלים גילו שיותר דבורים חוזרות לשדות שלהם. גם אנשים בערים יכולים לעזור, בכך שישתלו פרחים במרפסות וישאירו בחוץ צלוחית קטנה עם מים.",
      [["insect", "noun", "בעל חיים קטן עם שש רגליים", "A bee is an insect.", "חרק"], ["chemical", "noun", "חומר שנוצר במפעל", "Do not use strong chemicals.", "כימיקל"]],
      [["How much food do bees help grow?", "כמה מהאוכל הדבורים עוזרות לגדל?", ["About a third", "Almost none", "All of it", "A tenth"], ["כשליש", "כמעט כלום", "הכול", "עשירית"], "כתוב 'about a third'."], ["How can city people help?", "איך אנשי העיר יכולים לעזור?", ["Plant flowers on balconies", "Buy honey", "Leave the city", "Cut trees"], ["לשתול פרחים במרפסות", "לקנות דבש", "לעזוב את העיר", "לכרות עצים"], "כתוב 'planting flowers on balconies'."]],
    ),
    R(
      "The Hidden Cost of Fast Fashion (המחיר הנסתר של אופנה מהירה)",
      "A cheap shirt may cost only a few dollars, but someone always pays the real price. Factories use huge amounts of water, and workers often receive low salaries. Many clothes are worn only a few times before being thrown away. Experts suggest buying fewer items of better quality and repairing what we already own.",
      "חולצה זולה עשויה לעלות רק כמה דולרים, אבל מישהו תמיד משלם את המחיר האמיתי. מפעלים משתמשים בכמויות עצומות של מים, ופועלים מקבלים לעיתים קרובות משכורות נמוכות. בגדים רבים נלבשים רק כמה פעמים לפני שנזרקים. מומחים ממליצים לקנות פחות פריטים באיכות טובה יותר ולתקן את מה שכבר יש לנו.",
      [["quality", "noun", "כמה משהו טוב", "This bag is of high quality.", "איכות"], ["repair", "verb", "לתקן משהו שבור", "He repaired my watch.", "לתקן"]],
      [["What do factories use a lot of?", "במה מפעלים משתמשים בכמויות גדולות?", ["Water", "Gold", "Sand", "Wood"], ["מים", "זהב", "חול", "עץ"], "כתוב 'huge amounts of water'."], ["What do experts suggest?", "מה מומחים ממליצים?", ["Buy fewer, better items", "Buy more cheap items", "Never wear shirts", "Throw away old clothes"], ["לקנות פחות פריטים טובים יותר", "לקנות יותר פריטים זולים", "לא ללבוש חולצות", "לזרוק בגדים ישנים"], "כתוב 'fewer items of better quality'."]],
    ),
    R(
      "Learning to Say No (לומדים להגיד לא)",
      "Rina used to agree to every request, from helping neighbors to joining three committees. She was always tired and slightly angry. A friend told her that saying yes to everything means saying no to yourself. Slowly, she began to refuse politely, and to her surprise, people respected her more, not less.",
      "רינה נהגה להסכים לכל בקשה, מעזרה לשכנים ועד הצטרפות לשלוש ועדות. היא תמיד הייתה עייפה וקצת כועסת. חברה אמרה לה שלהגיד כן לכל דבר פירושו להגיד לא לעצמך. לאט לאט היא התחילה לסרב בנימוס, ולהפתעתה אנשים כיבדו אותה יותר, לא פחות.",
      [["refuse", "verb", "להגיד לא", "She refused the offer.", "לסרב"], ["committee", "noun", "קבוצה שמקבלת החלטות", "He joined the school committee.", "ועדה"]],
      [["How did Rina feel before?", "איך רינה הרגישה קודם?", ["Tired and slightly angry", "Happy", "Bored", "Afraid"], ["עייפה וקצת כועסת", "שמחה", "משועממת", "מפוחדת"], "כתוב 'always tired and slightly angry'."], ["What happened when she refused?", "מה קרה כשסירבה?", ["People respected her more", "People stopped talking to her", "She lost her job", "She moved away"], ["אנשים כיבדו אותה יותר", "אנשים הפסיקו לדבר איתה", "היא איבדה עבודה", "היא עברה דירה"], "כתוב 'respected her more'."]],
    ),
    R(
      "The Mystery of Yawning (תעלומת הפיהוק)",
      "Why do we yawn when we see someone else yawn? Scientists are not sure, but they know that the habit is strongest among close friends and family. Some believe that it is a sign of sympathy. Others think that yawning cools the brain. Whatever the truth, it is hard to read this paragraph without yawning at least once.",
      "למה אנחנו מפהקים כשאנחנו רואים מישהו אחר מפהק? מדענים לא בטוחים, אבל הם יודעים שההרגל חזק ביותר בין חברים קרובים ומשפחה. יש מאמינים שזה סימן של הזדהות. אחרים חושבים שפיהוק מקרר את המוח. תהיה האמת אשר תהיה, קשה לקרוא את הפסקה הזאת בלי לפהק לפחות פעם אחת.",
      [["sympathy", "noun", "הבנה לרגשות של אחרים", "She felt sympathy for him.", "הזדהות"], ["sign", "noun", "משהו שמראה שמשהו קורה", "Smoke is a sign of fire.", "סימן"]],
      [["Who yawns most together?", "מי מפהק יחד הכי הרבה?", ["Close friends and family", "Strangers", "Teachers", "Animals"], ["חברים קרובים ומשפחה", "זרים", "מורים", "בעלי חיים"], "כתוב 'close friends and family'."], ["What do some think yawning does?", "מה חלק חושבים שפיהוק עושה?", ["Cools the brain", "Warms the body", "Wakes the heart", "Stops pain"], ["מקרר את המוח", "מחמם את הגוף", "מעיר את הלב", "עוצר כאב"], "כתוב 'cools the brain'."]],
    ),
    R(
      "A School Without Homework (בית ספר בלי שיעורי בית)",
      "One elementary school decided to remove homework completely. The principal explained that children work hard all day and need time to play, read and rest. After a year, test results were almost the same, but the students were happier and slept more. Some parents were worried at first, but most now support the change.",
      "בית ספר יסודי אחד החליט לבטל לגמרי את שיעורי הבית. המנהלת הסבירה שילדים עובדים קשה כל היום וצריכים זמן לשחק, לקרוא ולנוח. אחרי שנה תוצאות המבחנים היו כמעט זהות, אבל התלמידים היו מאושרים יותר וישנו יותר. חלק מההורים היו מודאגים בהתחלה, אבל רובם תומכים כעת בשינוי.",
      [["principal", "noun", "מי שמנהל בית ספר", "The principal spoke to us.", "מנהל בית ספר"], ["support", "verb", "להסכים ולעזור", "I support your idea.", "לתמוך"]],
      [["What did the school remove?", "מה בית הספר ביטל?", ["Homework", "Lunch", "Tests", "Teachers"], ["שיעורי בית", "ארוחת צהריים", "מבחנים", "מורים"], "כתוב 'remove homework'."], ["What happened to test results?", "מה קרה לתוצאות המבחנים?", ["They stayed almost the same", "They fell a lot", "They rose a lot", "They disappeared"], ["הן נשארו כמעט זהות", "הן ירדו הרבה", "הן עלו הרבה", "הן נעלמו"], "כתוב 'almost the same'."]],
    ),
    R(
      "Water Is Not Endless (המים אינם אינסופיים)",
      "In many parts of the world, rivers are drying up while cities continue to grow. Farmers need water for crops, factories need it for production and families need it for drinking. Experts say that wasting even a small amount adds up. Fixing a leaking faucet, for example, can save thousands of liters a year.",
      "בחלקים רבים של העולם נהרות מתייבשים בזמן שערים ממשיכות לגדול. חקלאים צריכים מים ליבולים, מפעלים צריכים אותם לייצור ומשפחות צריכות אותם לשתייה. מומחים אומרים שבזבוז אפילו של כמות קטנה מצטבר. תיקון ברז מטפטף, למשל, יכול לחסוך אלפי ליטרים בשנה.",
      [["crop", "noun", "צמחים שמגדלים בשדה", "The farmer sold his crops.", "יבול"], ["leak", "verb", "לאבד נוזל דרך חור", "The roof leaks when it rains.", "לדלוף"]],
      [["What is happening to rivers?", "מה קורה לנהרות?", ["They are drying up", "They are growing", "They are freezing", "They are moving"], ["הם מתייבשים", "הם גדלים", "הם קופאים", "הם זזים"], "כתוב 'rivers are drying up'."], ["What can fixing a faucet do?", "מה תיקון ברז יכול לעשות?", ["Save thousands of liters", "Make water hot", "Stop rain", "Clean the river"], ["לחסוך אלפי ליטרים", "לחמם מים", "לעצור גשם", "לנקות את הנהר"], "כתוב 'save thousands of liters'."]],
    ),
    R(
      "The Doctor Who Listened (הרופא שהקשיב)",
      "Dr. Amir was famous for spending more time with patients than any other doctor in the clinic. His colleagues thought it was a waste, but his patients got better faster. He explained that people often reveal the real problem only after ten minutes of talking. A blood test cannot show everything that a good question can.",
      "ד״ר אמיר היה מפורסם בכך שהקדיש למטופלים יותר זמן מכל רופא אחר במרפאה. עמיתיו חשבו שזה בזבוז, אבל המטופלים שלו החלימו מהר יותר. הוא הסביר שאנשים חושפים לעיתים קרובות את הבעיה האמיתית רק אחרי עשר דקות של שיחה. בדיקת דם לא יכולה להראות כל מה ששאלה טובה יכולה.",
      [["reveal", "verb", "להראות משהו שהיה סוד", "He revealed his plan.", "לחשוף"], ["waste", "noun", "שימוש לא טוב בזמן או כסף", "It is a waste of money.", "בזבוז"]],
      [["Why was Dr. Amir famous?", "למה ד״ר אמיר היה מפורסם?", ["He spent more time with patients", "He was very rich", "He was the youngest", "He worked at night"], ["הוא הקדיש יותר זמן למטופלים", "הוא היה עשיר מאוד", "הוא היה הצעיר ביותר", "הוא עבד בלילה"], "כתוב 'more time with patients'."], ["What did patients reveal after talking?", "מה המטופלים חשפו אחרי שיחה?", ["The real problem", "Their age", "Their address", "Their job"], ["את הבעיה האמיתית", "את גילם", "את כתובתם", "את עבודתם"], "כתוב 'the real problem'."]],
    ),
    R(
      "Rooftop Gardens (גנים על הגגות)",
      "In crowded cities, there is often no space for parks, so people look up. Rooftop gardens cool buildings in summer, clean the air and provide fresh vegetables. One restaurant grows all its herbs above the kitchen. Building owners also benefit, because a green roof lasts longer than a normal one.",
      "בערים צפופות לעיתים קרובות אין מקום לפארקים, ולכן אנשים מסתכלים למעלה. גנים על גגות מקררים בניינים בקיץ, מנקים את האוויר ומספקים ירקות טריים. מסעדה אחת מגדלת את כל עשבי התיבול שלה מעל המטבח. גם בעלי בניינים נהנים, כי גג ירוק מחזיק מעמד זמן רב יותר מגג רגיל.",
      [["crowded", "adjective", "מלא באנשים", "The bus was crowded.", "צפוף"], ["herb", "noun", "עלה שמוסיפים לאוכל", "Add some herbs to the soup.", "עשב תיבול"]],
      [["What do rooftop gardens do?", "מה גנים על גגות עושים?", ["Cool buildings and clean the air", "Make noise", "Cost nothing", "Block the sun"], ["מקררים בניינים ומנקים אוויר", "עושים רעש", "לא עולים כלום", "חוסמים את השמש"], "כתוב 'cool buildings in summer, clean the air'."], ["What does the restaurant grow?", "מה המסעדה מגדלת?", ["Herbs", "Fruit trees", "Rice", "Flowers"], ["עשבי תיבול", "עצי פרי", "אורז", "פרחים"], "כתוב 'grows all its herbs'."]],
    ),
    R(
      "When the Power Went Out (כשהחשמל נפל)",
      "Last winter, our neighborhood lost power for two days. At first, we were annoyed, but by the evening, neighbors were sitting outside with candles, sharing soup and stories. Children played games that did not need a screen. When the power came back, nobody turned the lights on immediately. We enjoyed another quiet hour together.",
      "בחורף האחרון השכונה שלנו נשארה בלי חשמל יומיים. בהתחלה היינו מעוצבנים, אבל כשהגיע הערב השכנים כבר ישבו בחוץ עם נרות, חלקו מרק וסיפורים. ילדים שיחקו משחקים שלא דרשו מסך. כשהחשמל חזר, אף אחד לא הדליק את האורות מיד. נהנינו משעה שקטה נוספת יחד.",
      [["neighborhood", "noun", "האזור שבו גרים", "Our neighborhood is quiet.", "שכונה"], ["annoyed", "adjective", "קצת כועס", "He was annoyed by the noise.", "מעוצבן"]],
      [["How long was there no power?", "כמה זמן לא היה חשמל?", ["Two days", "Two hours", "A week", "Ten minutes"], ["יומיים", "שעתיים", "שבוע", "עשר דקות"], "כתוב 'for two days'."], ["What did neighbors do in the evening?", "מה השכנים עשו בערב?", ["Sat outside and shared soup", "Went to bed", "Watched television", "Complained"], ["ישבו בחוץ וחלקו מרק", "הלכו לישון", "צפו בטלוויזיה", "התלוננו"], "כתוב 'sharing soup and stories'."]],
    ),
    R(
      "Why We Laugh (למה אנחנו צוחקים)",
      "Laughing is not only a reaction to jokes. Scientists have discovered that people laugh far more often in conversations than when they are alone, and usually at ordinary sentences. Laughter seems to be a way of showing friendliness and building connection. This is why a good laugh with a friend can reduce stress better than a joke book.",
      "צחוק הוא לא רק תגובה לבדיחות. מדענים גילו שאנשים צוחקים הרבה יותר בשיחות מאשר כשהם לבד, ובדרך כלל על משפטים רגילים. נראה שצחוק הוא דרך להראות ידידותיות וליצור קשר. לכן צחוק טוב עם חבר יכול להפחית לחץ טוב יותר מספר בדיחות.",
      [["reaction", "noun", "מה שעושים אחרי משהו", "His reaction was surprise.", "תגובה"], ["connection", "noun", "קשר בין אנשים", "We have a strong connection.", "קשר"]],
      [["When do people laugh more?", "מתי אנשים צוחקים יותר?", ["In conversations", "Alone", "At night", "In class"], ["בשיחות", "לבד", "בלילה", "בכיתה"], "כתוב 'in conversations than when they are alone'."], ["What does laughter show?", "מה צחוק מראה?", ["Friendliness", "Fear", "Anger", "Hunger"], ["ידידותיות", "פחד", "כעס", "רעב"], "כתוב 'showing friendliness'."]],
    ),
    R(
      "The Last Tree on the Street (העץ האחרון ברחוב)",
      "When the builders arrived, only one old tree remained on the street. The neighbors wrote letters, collected signatures and finally persuaded the city to change the plan. The building was moved ten meters to the left. Today, the tree gives shade to a small cafe, and everyone agrees it was worth the effort.",
      "כשהבנאים הגיעו נשאר רק עץ זקן אחד ברחוב. השכנים כתבו מכתבים, אספו חתימות ולבסוף שכנעו את העירייה לשנות את התוכנית. הבניין הוזז עשרה מטרים שמאלה. היום העץ נותן צל לבית קפה קטן, והכול מסכימים שהמאמץ היה שווה.",
      [["persuade", "verb", "לגרום למישהו להסכים", "I persuaded him to come.", "לשכנע"], ["shade", "noun", "מקום מוגן מהשמש", "We sat in the shade.", "צל"]],
      [["How did neighbors act?", "איך השכנים פעלו?", ["They wrote letters and collected signatures", "They cut the tree", "They left", "They built a wall"], ["כתבו מכתבים ואספו חתימות", "כרתו את העץ", "עזבו", "בנו קיר"], "כתוב 'wrote letters, collected signatures'."], ["Where was the building moved?", "לאן הבניין הוזז?", ["Ten meters to the left", "To another city", "To the right", "Nowhere"], ["עשרה מטרים שמאלה", "לעיר אחרת", "ימינה", "לשום מקום"], "כתוב 'ten meters to the left'."]],
    ),
    R(
      "A Different Kind of Exercise (סוג אחר של התעמלות)",
      "Not everyone enjoys running or lifting weights. A growing number of people choose dancing, climbing or even gardening instead. Specialists say that the best exercise is the one you will actually do. A simple activity that makes you smile every week is better than an expensive plan you abandon after a month.",
      "לא כולם נהנים מריצה או הרמת משקולות. מספר גדל והולך של אנשים בוחרים ברקוד, בטיפוס או אפילו בגינון במקום זאת. מומחים אומרים שההתעמלות הטובה ביותר היא זו שבאמת תעשו. פעילות פשוטה שגורמת לכם לחייך כל שבוע טובה יותר מתוכנית יקרה שנוטשים אחרי חודש.",
      [["abandon", "verb", "להפסיק ולעזוב", "He abandoned his plan.", "לנטוש"], ["specialist", "noun", "מומחה בתחום אחד", "A heart specialist helped him.", "מומחה"]],
      [["What is the best exercise?", "מהי ההתעמלות הטובה ביותר?", ["The one you will actually do", "The most expensive", "The hardest", "The longest"], ["זו שבאמת תעשו", "היקרה ביותר", "הקשה ביותר", "הארוכה ביותר"], "כתוב 'the one you will actually do'."], ["What do some choose instead of running?", "מה חלק בוחרים במקום ריצה?", ["Dancing or gardening", "Sleeping", "Reading", "Cooking"], ["ריקוד או גינון", "שינה", "קריאה", "בישול"], "כתוב 'dancing, climbing or even gardening'."]],
    ),
    R(
      "The Noise Around Us (הרעש סביבנו)",
      "City dwellers hear traffic, construction and sirens all day. Studies show that constant noise raises stress and can even harm the heart. Some cities have started to plant trees along main roads, because leaves absorb sound. Others have introduced quiet zones near hospitals and schools. A little silence, it seems, is a basic need.",
      "תושבי ערים שומעים תנועה, בנייה וסירנות כל היום. מחקרים מראים שרעש מתמיד מעלה לחץ ויכול אפילו לפגוע בלב. כמה ערים התחילו לטעת עצים לאורך כבישים ראשיים, כי עלים סופגים קול. אחרות הקימו אזורי שקט ליד בתי חולים ובתי ספר. מעט שקט, כך נראה, הוא צורך בסיסי.",
      [["absorb", "verb", "לקלוט פנימה", "A sponge absorbs water.", "לספוג"], ["constant", "adjective", "שלא מפסיק", "The constant noise was tiring.", "מתמיד"]],
      [["What can constant noise do?", "מה רעש מתמיד יכול לעשות?", ["Raise stress and harm the heart", "Help sleep", "Make people taller", "Improve hearing"], ["להעלות לחץ ולפגוע בלב", "לעזור לשינה", "להגביה אנשים", "לשפר שמיעה"], "כתוב 'raises stress and can even harm the heart'."], ["Why plant trees by roads?", "למה לטעת עצים ליד כבישים?", ["Leaves absorb sound", "They are cheap", "They make shade", "They stop cars"], ["עלים סופגים קול", "הם זולים", "הם נותנים צל", "הם עוצרים מכוניות"], "כתוב 'leaves absorb sound'."]],
    ),
    R(
      "Giving Blood (תורמים דם)",
      "It takes less than an hour, and one donation can help save up to three lives. Yet only a small percentage of people give blood regularly. The most common reason is fear of needles, but nurses say that the pain is brief and the feeling afterwards is rewarding. Many regular donors bring a friend each time.",
      "זה לוקח פחות משעה, ותרומה אחת יכולה לעזור להציל עד שלושה חיים. ועדיין רק אחוז קטן מהאנשים תורם דם באופן קבוע. הסיבה הנפוצה ביותר היא פחד ממחטים, אבל אחיות אומרות שהכאב קצר והתחושה אחר כך מספקת. תורמים קבועים רבים מביאים חבר בכל פעם.",
      [["donation", "noun", "מתנה לעזור לאחרים", "She made a donation.", "תרומה"], ["needle", "noun", "דבר חד וקטן לתפירה או זריקה", "The nurse used a needle.", "מחט"]],
      [["How many lives can one donation help save?", "כמה חיים תרומה אחת יכולה להציל?", ["Up to three", "One hundred", "None", "Ten"], ["עד שלושה", "מאה", "אף אחד", "עשרה"], "כתוב 'up to three lives'."], ["Why do many people not give blood?", "למה אנשים רבים לא תורמים דם?", ["Fear of needles", "No time", "No hospitals", "No money"], ["פחד ממחטים", "אין זמן", "אין בתי חולים", "אין כסף"], "כתוב 'fear of needles'."]],
    ),
    R(
      "Why Boredom Helps (למה שעמום עוזר)",
      "Parents often rush to fill every free moment of their children with activities. But psychologists argue that boredom is useful. When children have nothing to do, they begin to invent games, build things and imagine stories. Many creative adults remember long, empty afternoons as the place where their best ideas were born.",
      "הורים ממהרים לעיתים קרובות למלא כל רגע פנוי של ילדיהם בפעילויות. אבל פסיכולוגים טוענים ששעמום מועיל. כשלילדים אין מה לעשות הם מתחילים להמציא משחקים, לבנות דברים ולדמיין סיפורים. מבוגרים יצירתיים רבים נזכרים בשעות אחר צהריים ארוכות וריקות כמקום שבו נולדו הרעיונות הטובים ביותר שלהם.",
      [["invent", "verb", "ליצור משהו שלא היה", "He invented a new game.", "להמציא"], ["creative", "adjective", "מי שיש לו רעיונות חדשים", "She is a creative artist.", "יצירתי"]],
      [["What do psychologists say about boredom?", "מה פסיכולוגים אומרים על שעמום?", ["It is useful", "It is dangerous", "It is rare", "It is expensive"], ["הוא מועיל", "הוא מסוכן", "הוא נדיר", "הוא יקר"], "כתוב 'boredom is useful'."], ["What do bored children do?", "מה ילדים משועממים עושים?", ["Invent games", "Sleep", "Cry", "Study"], ["ממציאים משחקים", "ישנים", "בוכים", "לומדים"], "כתוב 'invent games'."]],
    ),
    R(
      "A Village Goes Solar (כפר עובר לאנרגיית שמש)",
      "A small mountain village used to depend on an old generator that was loud, dirty and often broken. Five years ago, the villagers installed solar panels on their roofs. Now they have clean electricity during the day and enough stored power for the evening. The mayor says the system paid for itself in only four years.",
      "כפר הררי קטן נהג להסתמך על גנרטור ישן שהיה רועש, מלוכלך ולעיתים קרובות מקולקל. לפני חמש שנים תושבי הכפר התקינו פאנלים סולאריים על הגגות. עכשיו יש להם חשמל נקי במהלך היום ומספיק אנרגיה אגורה לערב. ראש הכפר אומר שהמערכת החזירה את עצמה תוך ארבע שנים בלבד.",
      [["generator", "noun", "מכונה שמייצרת חשמל", "The generator started to work.", "גנרטור"], ["install", "verb", "להרכיב ולחבר", "They installed a new heater.", "להתקין"]],
      [["What did the village use before?", "במה הכפר השתמש קודם?", ["An old generator", "Candles", "Batteries", "Gas lamps"], ["גנרטור ישן", "נרות", "סוללות", "מנורות גז"], "כתוב 'an old generator'."], ["How fast did the system pay for itself?", "תוך כמה זמן המערכת החזירה את עצמה?", ["Four years", "One month", "Forty years", "Never"], ["ארבע שנים", "חודש", "ארבעים שנה", "אף פעם"], "כתוב 'only four years'."]],
    ),
    R(
      "Recovering from a Broken Leg (מתאוששים מרגל שבורה)",
      "When Dan broke his leg playing soccer, he was told to rest for eight weeks. At first, he felt trapped at home. Then he learned to draw, something he had always wanted to try. By the time the cast came off, he had filled three notebooks. He says he is still waiting to thank the player who tackled him.",
      "כשדן שבר את הרגל במשחק כדורגל אמרו לו לנוח שמונה שבועות. בהתחלה הוא הרגיש כלוא בבית. אז למד לצייר, משהו שתמיד רצה לנסות. עד שהגבס ירד הוא מילא שלוש מחברות. הוא אומר שהוא עדיין מחכה להודות לשחקן שתיקל אותו.",
      [["trapped", "adjective", "לא יכול לצאת", "He felt trapped in the elevator.", "כלוא"], ["cast", "noun", "מעטה קשה סביב עצם שבורה", "He wore a cast on his arm.", "גבס"]],
      [["How long did Dan have to rest?", "כמה זמן דן היה צריך לנוח?", ["Eight weeks", "One day", "Two years", "One week"], ["שמונה שבועות", "יום", "שנתיים", "שבוע"], "כתוב 'eight weeks'."], ["What did he learn?", "מה הוא למד?", ["To draw", "To sing", "To swim", "To cook"], ["לצייר", "לשיר", "לשחות", "לבשל"], "כתוב 'learned to draw'."]],
    ),
    R(
      "Zero Waste Kitchen (מטבח בלי פסולת)",
      "Maya keeps a box in her freezer for vegetable ends and bones. When it is full, she turns them into soup. Stale bread becomes breakfast, and orange peel is used to clean the sink. She says that her family now throws away less than one bag of trash a week, and her grocery bills have dropped.",
      "מאיה שומרת קופסה במקפיא לקצוות ירקות ועצמות. כשהיא מלאה היא הופכת אותם למרק. לחם ישן הופך לארוחת בוקר, וקליפת תפוז משמשת לניקוי הכיור. היא אומרת שהמשפחה שלה זורקת עכשיו פחות משקית זבל אחת בשבוע, וחשבונות המכולת שלה ירדו.",
      [["stale", "adjective", "לא טרי", "The bread was stale.", "ישן (לחם)"], ["peel", "noun", "הקליפה החיצונית של פרי", "She threw away the banana peel.", "קליפה"]],
      [["What does Maya keep in the freezer?", "מה מאיה שומרת במקפיא?", ["Vegetable ends and bones", "Ice cream", "Bread", "Fish"], ["קצוות ירקות ועצמות", "גלידה", "לחם", "דגים"], "כתוב 'vegetable ends and bones'."], ["What happened to her bills?", "מה קרה לחשבונות שלה?", ["They dropped", "They rose", "They stayed", "They disappeared"], ["הם ירדו", "הם עלו", "הם נשארו", "הם נעלמו"], "כתוב 'grocery bills have dropped'."]],
    ),
    R(
      "The Importance of Breakfast (חשיבותה של ארוחת הבוקר)",
      "Many people skip breakfast because they are in a hurry or do not feel hungry. However, studies show that students who eat a proper breakfast concentrate better in the morning. It does not have to be big. A piece of fruit, some bread and a glass of milk provide enough energy to start the day.",
      "אנשים רבים מדלגים על ארוחת בוקר כי הם ממהרים או לא מרגישים רעבים. עם זאת, מחקרים מראים שתלמידים שאוכלים ארוחת בוקר נכונה מתרכזים טוב יותר בבוקר. היא לא חייבת להיות גדולה. פרי, קצת לחם וכוס חלב מספקים מספיק אנרגיה להתחלת היום.",
      [["skip", "verb", "לא לעשות משהו שרגיל", "Do not skip breakfast.", "לדלג"], ["proper", "adjective", "מתאים וטוב", "He needs a proper meal.", "נאות"]],
      [["Why do some skip breakfast?", "למה חלק מדלגים על ארוחת בוקר?", ["They are in a hurry", "It is expensive", "It is cold", "They like fasting"], ["הם ממהרים", "זה יקר", "קר", "הם אוהבים לצום"], "כתוב 'in a hurry'."], ["What helps students?", "מה עוזר לתלמידים?", ["A proper breakfast", "More sleep", "More homework", "Less water"], ["ארוחת בוקר נכונה", "יותר שינה", "יותר שיעורי בית", "פחות מים"], "כתוב 'a proper breakfast concentrate better'."]],
    ),
    R(
      "Learning to Swim as an Adult (לומדים לשחות כמבוגרים)",
      "At forty-five, Ruth decided to face her lifelong fear of water. The first lessons were embarrassing, because she shared a pool with seven-year-old children. But the teacher was kind, and in three months she swam her first full length. She says that the best part was not the swimming but the feeling of proving to herself that fear can be beaten.",
      "בגיל ארבעים וחמש רות החליטה להתמודד עם הפחד שלה מהמים שליווה אותה כל חייה. השיעורים הראשונים היו מביכים, כי היא חלקה בריכה עם ילדים בני שבע. אבל המורה הייתה אדיבה, ובתוך שלושה חודשים היא שחתה לראשונה בריכה שלמה. היא אומרת שהחלק הטוב ביותר לא היה השחייה אלא ההרגשה שהיא מוכיחה לעצמה שאפשר לנצח פחד.",
      [["prove", "verb", "להראות שמשהו נכון", "He proved he was right.", "להוכיח"], ["beat", "verb", "להתגבר על משהו או על מישהו", "She beat her fear.", "לנצח"]],
      [["How old was Ruth?", "בת כמה הייתה רות?", ["Forty-five", "Seven", "Sixty", "Twenty"], ["ארבעים וחמש", "שבע", "שישים", "עשרים"], "כתוב 'At forty-five'."], ["What was the best part?", "מהו החלק הטוב ביותר?", ["Proving fear can be beaten", "The water", "The teacher", "The pool"], ["להוכיח שאפשר לנצח פחד", "המים", "המורה", "הבריכה"], "כתוב 'fear can be beaten'."]],
    ),
  ],
};

export const MORE_LISTENINGS24 = {
  B2: [
    L(
      "Your attention, please. The clinic will move to the second floor from Monday because of repairs downstairs. The elevator is working, and a nurse will be at the entrance to help anyone who needs directions. Appointments will not change, but we ask patients to arrive ten minutes earlier.",
      "תשומת לבכם, בבקשה. המרפאה תעבור לקומה השנייה מיום שני בגלל תיקונים בקומה התחתונה. המעלית פועלת, ואחות תהיה בכניסה כדי לעזור למי שצריך הכוונה. התורים לא ישתנו, אבל אנחנו מבקשים מהמטופלים להגיע עשר דקות מוקדם יותר.",
      [["Where will the clinic move?", "לאן המרפאה תעבור?", ["To the second floor", "To another town", "To the basement", "Outside"], ["לקומה השנייה", "לעיר אחרת", "למרתף", "החוצה"], "נאמר 'to the second floor'."], ["What should patients do?", "מה על המטופלים לעשות?", ["Arrive ten minutes earlier", "Call first", "Come tomorrow", "Bring food"], ["להגיע עשר דקות מוקדם יותר", "להתקשר קודם", "לבוא מחר", "להביא אוכל"], "נאמר 'ten minutes earlier'."]],
    ),
    L(
      "I used to think recycling was a waste of time. Then I watched a short film about what happens to the things we throw away. Now I have three bins in my kitchen, and my children check that I use them correctly. It is amazing how much one small film can change a habit.",
      "פעם חשבתי שמחזור הוא בזבוז זמן. ואז ראיתי סרט קצר על מה שקורה לדברים שאנחנו זורקים. עכשיו יש לי שלושה פחים במטבח, והילדים שלי בודקים שאני משתמש בהם נכון. מדהים כמה סרט קטן אחד יכול לשנות הרגל.",
      [["What changed his mind?", "מה שינה את דעתו?", ["A short film", "A book", "A friend", "A newspaper"], ["סרט קצר", "ספר", "חבר", "עיתון"], "נאמר 'a short film'."], ["How many bins does he have?", "כמה פחים יש לו?", ["Three", "One", "Five", "None"], ["שלושה", "אחד", "חמישה", "אפס"], "נאמר 'three bins'."]],
    ),
    L(
      "Today's lesson is about posture. Many of us sit for eight hours a day, usually with our shoulders forward and our heads down. Over time, this can cause pain in the back and neck. Try this: sit up straight, relax your shoulders and look at a point on the wall for a few seconds.",
      "השיעור של היום עוסק ביציבה. רבים מאיתנו יושבים שמונה שעות ביום, בדרך כלל עם הכתפיים קדימה והראש למטה. עם הזמן זה יכול לגרום לכאבים בגב ובצוואר. נסו את זה: שבו זקוף, הרפו את הכתפיים והסתכלו על נקודה בקיר למשך כמה שניות.",
      [["How long do many people sit?", "כמה זמן אנשים רבים יושבים?", ["Eight hours a day", "One hour", "All night", "Ten minutes"], ["שמונה שעות ביום", "שעה", "כל הלילה", "עשר דקות"], "נאמר 'eight hours a day'."], ["What problem can it cause?", "איזו בעיה זה יכול לגרום?", ["Pain in the back and neck", "Hunger", "Cold", "Headaches only"], ["כאב בגב ובצוואר", "רעב", "קור", "כאבי ראש בלבד"], "נאמר 'pain in the back and neck'."]],
    ),
    L(
      "This week our town celebrates Environment Week. On Monday, children will plant trees in the main square. On Wednesday, there will be a free bicycle repair stand near the library. On Friday, the mayor will announce a new plan to reduce traffic in the center. Everyone is welcome.",
      "השבוע העיר שלנו חוגגת את שבוע הסביבה. ביום שני ילדים ייטעו עצים בכיכר המרכזית. ביום רביעי יהיה דוכן חינם לתיקון אופניים ליד הספרייה. ביום שישי ראש העיר יכריז על תוכנית חדשה להפחתת התנועה במרכז. כולם מוזמנים.",
      [["What will happen on Wednesday?", "מה יקרה ביום רביעי?", ["A free bicycle repair stand", "A concert", "A race", "A market"], ["דוכן חינם לתיקון אופניים", "קונצרט", "מרוץ", "שוק"], "נאמר 'free bicycle repair stand'."], ["Who will announce a plan on Friday?", "מי יכריז על תוכנית ביום שישי?", ["The mayor", "A child", "A teacher", "A doctor"], ["ראש העיר", "ילד", "מורה", "רופא"], "נאמר 'the mayor will announce'."]],
    ),
    L(
      "When I had a fever last week, my grandmother made me a drink with honey, lemon and ginger. I did not believe it would help, but I felt better the next morning. The doctor told me later that rest and water were probably the real medicine. Still, I will always remember the drink.",
      "כשהיה לי חום בשבוע שעבר, סבתא שלי הכינה לי משקה עם דבש, לימון וג׳ינג׳ר. לא האמנתי שזה יעזור, אבל הרגשתי טוב יותר למחרת בבוקר. הרופא אמר לי אחר כך שמנוחה ומים היו כנראה התרופה האמיתית. ובכל זאת, אזכור את המשקה תמיד.",
      [["What did the grandmother make?", "מה סבתא הכינה?", ["A drink with honey and lemon", "A soup", "A cake", "A salad"], ["משקה עם דבש ולימון", "מרק", "עוגה", "סלט"], "נאמר 'honey, lemon and ginger'."], ["What was the real medicine, probably?", "מה הייתה התרופה האמיתית, כנראה?", ["Rest and water", "The honey", "A pill", "Cold air"], ["מנוחה ומים", "הדבש", "גלולה", "אוויר קר"], "נאמר 'rest and water'."]],
    ),
    L(
      "Welcome to the botanical garden. Please stay on the paths and do not pick the flowers. The greenhouse on your left contains plants from the rain forest, so it is warm and wet inside. The cafe near the exit serves hot drinks, and the shop sells seeds that you can plant at home.",
      "ברוכים הבאים לגן הבוטני. אנא הישארו על השבילים ואל תקטפו פרחים. החממה משמאלכם מכילה צמחים מיער הגשם, ולכן חם ולח בפנים. בית הקפה ליד היציאה מגיש משקאות חמים, והחנות מוכרת זרעים שאפשר לזרוע בבית.",
      [["Why is the greenhouse warm?", "למה החממה חמה?", ["It has rain forest plants", "It is summer", "It has a heater", "It is small"], ["יש בה צמחי יער גשם", "עכשיו קיץ", "יש בה תנור", "היא קטנה"], "נאמר 'plants from the rain forest'."], ["What does the shop sell?", "מה החנות מוכרת?", ["Seeds", "Food", "Shoes", "Books"], ["זרעים", "אוכל", "נעליים", "ספרים"], "נאמר 'sells seeds'."]],
    ),
    L(
      "Experts warn that this summer will be hotter than usual. They advise people to drink water regularly, even when they do not feel thirsty, and to avoid being outside between noon and four. Elderly people and young children are especially at risk, so please check on your neighbors.",
      "מומחים מזהירים שהקיץ הזה יהיה חם מהרגיל. הם ממליצים לאנשים לשתות מים באופן קבוע, גם כשלא מרגישים צמאים, ולהימנע מלהיות בחוץ בין צהריים לארבע. קשישים וילדים קטנים נמצאים בסיכון מיוחד, אז בבקשה בדקו מה שלום השכנים שלכם.",
      [["What do experts say about summer?", "מה המומחים אומרים על הקיץ?", ["It will be hotter than usual", "It will be colder", "It will be rainy", "It will be short"], ["הוא יהיה חם מהרגיל", "הוא יהיה קר יותר", "הוא יהיה גשום", "הוא יהיה קצר"], "נאמר 'hotter than usual'."], ["When should people avoid being outside?", "מתי כדאי להימנע מלהיות בחוץ?", ["Between noon and four", "At night", "In the morning", "At six"], ["בין צהריים לארבע", "בלילה", "בבוקר", "בשש"], "נאמר 'between noon and four'."]],
    ),
    L(
      "I never liked vegetables as a child, and I used to hide them under my plate. Then my father started to let me choose a new vegetable every Saturday. I was in charge of cooking it. Strangely, when I made it myself, it always tasted better. Today, I eat a salad every day.",
      "לא אהבתי ירקות כילד, והסתרתי אותם מתחת לצלחת. ואז אבא שלי התחיל לתת לי לבחור ירק חדש בכל שבת. אני הייתי אחראי לבשל אותו. באופן מוזר, כשהכנתי אותו בעצמי הוא תמיד היה טעים יותר. היום אני אוכל סלט כל יום.",
      [["Where did he hide the vegetables?", "איפה הוא החביא את הירקות?", ["Under his plate", "In his pocket", "In the garden", "In a bag"], ["מתחת לצלחת", "בכיס", "בגינה", "בתיק"], "נאמר 'under my plate'."], ["Who cooked the new vegetable?", "מי בישל את הירק החדש?", ["The boy himself", "His mother", "His father", "A cook"], ["הילד בעצמו", "אמא שלו", "אבא שלו", "טבח"], "נאמר 'I was in charge of cooking it'."]],
    ),
    L(
      "If you find an injured bird, do not give it food or water. Place it gently in a box with air holes, and keep it in a quiet, dark room. Then call the nearest animal rescue center as soon as possible. Remember that touching wild animals can be dangerous, so always wear gloves.",
      "אם מצאתם ציפור פצועה, אל תתנו לה אוכל או מים. הניחו אותה בעדינות בקופסה עם חורי אוויר, ושמרו אותה בחדר שקט וחשוך. אחר כך התקשרו למרכז ההצלה לבעלי חיים הקרוב בהקדם האפשרי. זכרו שנגיעה בחיות בר יכולה להיות מסוכנת, ולכן תמיד לבשו כפפות.",
      [["What should you not give the bird?", "מה אסור לתת לציפור?", ["Food or water", "A box", "A cloth", "A blanket"], ["אוכל או מים", "קופסה", "בד", "שמיכה"], "נאמר 'do not give it food or water'."], ["What should you wear?", "מה צריך ללבוש?", ["Gloves", "A hat", "A coat", "Boots"], ["כפפות", "כובע", "מעיל", "מגפיים"], "נאמר 'always wear gloves'."]],
    ),
    L(
      "Thank you for joining this online class on stress. Many people think that stress is always bad, but a small amount can help us to perform better. The problem begins when it never stops. Today, I will teach you a simple breathing exercise that you can do anywhere, even on a crowded bus.",
      "תודה שהצטרפתם לשיעור המקוון הזה על לחץ. אנשים רבים חושבים שלחץ הוא תמיד רע, אבל כמות קטנה יכולה לעזור לנו להצליח יותר. הבעיה מתחילה כשהוא אף פעם לא מפסיק. היום אלמד אתכם תרגיל נשימה פשוט שאפשר לעשות בכל מקום, אפילו באוטובוס צפוף.",
      [["When does stress become a problem?", "מתי לחץ הופך לבעיה?", ["When it never stops", "When it is small", "When you sleep", "When you eat"], ["כשהוא אף פעם לא מפסיק", "כשהוא קטן", "כשישנים", "כשאוכלים"], "נאמר 'when it never stops'."], ["What will the speaker teach?", "מה הדובר ילמד?", ["A breathing exercise", "A song", "A dance", "A recipe"], ["תרגיל נשימה", "שיר", "ריקוד", "מתכון"], "נאמר 'breathing exercise'."]],
    ),
    L(
      "For my birthday, I did not want presents. Instead, I asked my friends to donate to a local animal shelter. Some of them brought blankets, others brought food. In the end, the shelter received so much that it could not carry everything in one trip. It was my best birthday ever.",
      "ליום ההולדת שלי לא רציתי מתנות. במקום זה ביקשתי מהחברים לתרום למקלט מקומי לבעלי חיים. חלקם הביאו שמיכות, אחרים הביאו אוכל. בסוף המקלט קיבל כל כך הרבה שלא הצליח לשאת הכול בנסיעה אחת. זה היה יום ההולדת הטוב ביותר שלי.",
      [["What did she ask for?", "מה היא ביקשה?", ["Donations to an animal shelter", "Presents", "Money", "A party"], ["תרומות למקלט בעלי חיים", "מתנות", "כסף", "מסיבה"], "נאמר 'donate to a local animal shelter'."], ["What did friends bring?", "מה החברים הביאו?", ["Blankets and food", "Toys", "Books", "Flowers"], ["שמיכות ואוכל", "צעצועים", "ספרים", "פרחים"], "נאמר 'blankets... food'."]],
    ),
    L(
      "We have just received news that the main road to the north is closed because of heavy snow. Drivers are asked to avoid the area and to use the coastal road instead. Buses will run as usual, but they will be slower. We will update this report every thirty minutes.",
      "קיבלנו זה עתה חדשות שהכביש הראשי לצפון סגור בגלל שלג כבד. נהגים מתבקשים להימנע מהאזור ולהשתמש בכביש החוף במקומו. האוטובוסים יפעלו כרגיל, אבל יהיו איטיים יותר. נעדכן את הדיווח הזה כל שלושים דקות.",
      [["Why is the road closed?", "למה הכביש סגור?", ["Heavy snow", "An accident", "Repairs", "A race"], ["שלג כבד", "תאונה", "תיקונים", "מרוץ"], "נאמר 'heavy snow'."], ["How often will the report update?", "באיזו תדירות הדיווח יתעדכן?", ["Every thirty minutes", "Every day", "Never", "Every week"], ["כל שלושים דקות", "כל יום", "אף פעם", "כל שבוע"], "נאמר 'every thirty minutes'."]],
    ),
    L(
      "I live in a small apartment, so I have no garden. But last spring, I started to grow herbs on my windowsill. I use basil in my pasta, and mint in my tea. It gives me a strange sense of pride to eat something that grew only a meter from my kitchen table.",
      "אני גר בדירה קטנה, אז אין לי גינה. אבל באביב האחרון התחלתי לגדל עשבי תיבול על אדן החלון. אני משתמש בבזיליקום בפסטה ובנענע בתה. זה נותן לי תחושת גאווה מוזרה לאכול משהו שגדל במרחק מטר משולחן המטבח שלי.",
      [["Where does he grow herbs?", "איפה הוא מגדל עשבי תיבול?", ["On his windowsill", "In a garden", "On the roof", "In a shop"], ["על אדן החלון", "בגינה", "על הגג", "בחנות"], "נאמר 'on my windowsill'."], ["What does he use mint for?", "למה הוא משתמש בנענע?", ["Tea", "Pasta", "Soup", "Bread"], ["תה", "פסטה", "מרק", "לחם"], "נאמר 'mint in my tea'."]],
    ),
    L(
      "People often think that vitamins can replace healthy food, but doctors disagree. A balanced diet gives the body fiber and many other substances that a pill cannot provide. In some cases, vitamins are useful, for example during pregnancy, but they should be taken only after speaking to a doctor.",
      "אנשים חושבים לעיתים קרובות שוויטמינים יכולים להחליף אוכל בריא, אבל רופאים חולקים על כך. תזונה מאוזנת נותנת לגוף סיבים ועוד חומרים רבים שגלולה לא יכולה לספק. במקרים מסוימים ויטמינים מועילים, למשל בהריון, אבל צריך ליטול אותם רק אחרי שיחה עם רופא.",
      [["What do doctors say about vitamins?", "מה רופאים אומרים על ויטמינים?", ["They cannot replace healthy food", "They are always needed", "They are dangerous", "They are free"], ["הם לא יכולים להחליף אוכל בריא", "הם תמיד נחוצים", "הם מסוכנים", "הם חינם"], "נאמר 'doctors disagree... a pill cannot provide'."], ["When should you take them?", "מתי כדאי ליטול אותם?", ["After speaking to a doctor", "Every hour", "Before sleep", "Never"], ["אחרי שיחה עם רופא", "כל שעה", "לפני שינה", "אף פעם"], "נאמר 'after speaking to a doctor'."]],
    ),
    L(
      "My neighbor has a strange hobby: he collects old photographs from markets. He does not know the people in them, but he writes a short story for each picture. Last week, he showed me a photo of a woman laughing in a garden. Her imaginary life was so detailed that I almost believed it.",
      "לשכן שלי יש תחביב מוזר: הוא אוסף תמונות ישנות משווקים. הוא לא מכיר את האנשים בהן, אבל הוא כותב סיפור קצר לכל תמונה. בשבוע שעבר הוא הראה לי תצלום של אישה צוחקת בגינה. החיים הדמיוניים שלה היו כל כך מפורטים שכמעט האמנתי להם.",
      [["What does the neighbor collect?", "מה השכן אוסף?", ["Old photographs", "Coins", "Stamps", "Books"], ["תצלומים ישנים", "מטבעות", "בולים", "ספרים"], "נאמר 'old photographs'."], ["What does he write?", "מה הוא כותב?", ["A story for each picture", "Names", "Dates", "Letters"], ["סיפור לכל תמונה", "שמות", "תאריכים", "מכתבים"], "נאמר 'a short story for each picture'."]],
    ),
    L(
      "The new hospital will open its doors on the first of May. It has two hundred beds, a children's wing and a modern emergency room. The city has waited for it for ten years. The director says that the most important thing is not the building but the people who will work in it.",
      "בית החולים החדש יפתח את שעריו בראשון במאי. יש בו מאתיים מיטות, אגף ילדים וחדר מיון מודרני. העיר חיכתה לו עשר שנים. המנהל אומר שהדבר החשוב ביותר הוא לא הבניין אלא האנשים שיעבדו בו.",
      [["When will the hospital open?", "מתי בית החולים ייפתח?", ["On the first of May", "In winter", "Next year", "Tomorrow"], ["בראשון במאי", "בחורף", "בשנה הבאה", "מחר"], "נאמר 'first of May'."], ["How long did the city wait?", "כמה זמן העיר חיכתה?", ["Ten years", "One year", "Fifty years", "Ten days"], ["עשר שנים", "שנה", "חמישים שנה", "עשרה ימים"], "נאמר 'waited for it for ten years'."]],
    ),
    L(
      "Last night, I could not sleep, so I decided to walk around the city. It was strangely beautiful: empty streets, a few lights and the sound of my own steps. I met a baker who was starting his day, and he gave me a warm roll. I will remember that quiet moment for a long time.",
      "אמש לא הצלחתי לישון, אז החלטתי לטייל בעיר. היא הייתה יפה בצורה מוזרה: רחובות ריקים, כמה אורות והקול של הצעדים שלי. פגשתי אופה שהתחיל את יומו, והוא נתן לי לחמניה חמה. אזכור את הרגע השקט הזה זמן רב.",
      [["Why did he walk around the city?", "למה הוא טייל בעיר?", ["He could not sleep", "He was lost", "He was late", "He was working"], ["הוא לא הצליח לישון", "הוא הלך לאיבוד", "הוא איחר", "הוא עבד"], "נאמר 'could not sleep'."], ["What did the baker give him?", "מה האופה נתן לו?", ["A warm roll", "A cake", "Coffee", "Money"], ["לחמניה חמה", "עוגה", "קפה", "כסף"], "נאמר 'a warm roll'."]],
    ),
    L(
      "To reduce waste, many schools now ask children to bring lunch in reusable boxes instead of plastic bags. At first, the parents complained about the extra washing. But after a few weeks, they noticed that their children were eating more of their food, because the boxes kept it fresh.",
      "כדי להפחית פסולת, בתי ספר רבים מבקשים עכשיו מילדים להביא ארוחת צהריים בקופסאות רב פעמיות במקום שקיות פלסטיק. בהתחלה הורים התלוננו על השטיפה הנוספת. אבל אחרי כמה שבועות הם שמו לב שילדיהם אוכלים חלק גדול יותר מהאוכל שלהם, כי הקופסאות שמרו אותו טרי.",
      [["What do schools ask children to bring?", "מה בתי הספר מבקשים מהילדים להביא?", ["Reusable lunch boxes", "More money", "Plastic bags", "Hot meals"], ["קופסאות ארוחה רב פעמיות", "יותר כסף", "שקיות פלסטיק", "ארוחות חמות"], "נאמר 'reusable boxes'."], ["What did parents notice later?", "למה שמו ההורים לב אחר כך?", ["Children ate more food", "Children ate less", "The boxes broke", "The lunches cost more"], ["הילדים אכלו יותר", "הילדים אכלו פחות", "הקופסאות נשברו", "הארוחות עלו יותר"], "נאמר 'eating more of their food'."]],
    ),
    L(
      "In the old days, farmers could predict the weather by looking at the sky and listening to animals. Today, we have satellites and computers, but the forecasts are not always better. I remember my uncle saying that a red evening sky means good weather tomorrow, and strangely, he was right most of the time.",
      "בימים עברו חקלאים יכלו לחזות את מזג האוויר על ידי התבוננות בשמיים והקשבה לבעלי חיים. היום יש לנו לוויינים ומחשבים, אבל התחזיות לא תמיד טובות יותר. אני זוכר את הדוד שלי אומר ששמיים אדומים בערב פירושם מזג אוויר טוב מחר, ובאופן מוזר הוא צדק רוב הזמן.",
      [["How did farmers predict weather?", "איך חקלאים חזו מזג אוויר?", ["By looking at the sky", "By computers", "By newspapers", "By radio"], ["על ידי התבוננות בשמיים", "בעזרת מחשבים", "בעזרת עיתונים", "בעזרת רדיו"], "נאמר 'looking at the sky'."], ["What does a red evening sky mean?", "מה פירוש שמיים אדומים בערב?", ["Good weather tomorrow", "Rain", "Snow", "Storm"], ["מזג אוויר טוב מחר", "גשם", "שלג", "סערה"], "נאמר 'good weather tomorrow'."]],
    ),
    L(
      "Doctors recommend that adults have a checkup once a year, even if they feel completely fine. Many serious problems have no symptoms at the beginning, and finding them early makes treatment much easier. The checkup takes about an hour, and in most cases, it costs nothing.",
      "רופאים ממליצים שמבוגרים יעברו בדיקה רפואית פעם בשנה, גם אם הם מרגישים טוב לגמרי. לבעיות רציניות רבות אין תסמינים בהתחלה, וגילוי מוקדם שלהן מקל מאוד על הטיפול. הבדיקה לוקחת כשעה, ובמרבית המקרים היא לא עולה כלום.",
      [["How often should adults have a checkup?", "באיזו תדירות מבוגרים צריכים בדיקה?", ["Once a year", "Every day", "Every ten years", "Never"], ["פעם בשנה", "כל יום", "כל עשר שנים", "אף פעם"], "נאמר 'once a year'."], ["Why is it good to find problems early?", "למה גילוי מוקדם טוב?", ["Treatment is easier", "It is cheaper to travel", "It is faster", "It is free"], ["הטיפול קל יותר", "זול יותר לנסוע", "מהיר יותר", "חינם"], "נאמר 'makes treatment much easier'."]],
    ),
    L(
      "I do not own a car, and I do not miss it. I walk to work, take the train for longer trips and rent a car for vacations. My monthly costs are much lower, and I have lost five kilos without trying. My only complaint is that I cannot carry a large sofa home.",
      "אין לי מכונית ואני לא מתגעגע אליה. אני הולך לעבודה, לוקח רכבת לנסיעות ארוכות ושוכר מכונית לחופשות. העלויות החודשיות שלי נמוכות הרבה יותר, וירדתי חמישה קילו בלי להתאמץ. התלונה היחידה שלי היא שאני לא יכול לשאת ספה גדולה הביתה.",
      [["How does he get to work?", "איך הוא מגיע לעבודה?", ["He walks", "He drives", "He takes a taxi", "He rides"], ["הוא הולך", "הוא נוהג", "הוא לוקח מונית", "הוא רוכב"], "נאמר 'I walk to work'."], ["What is his only complaint?", "מהי התלונה היחידה שלו?", ["He cannot carry a large sofa", "He is tired", "He is poor", "He is late"], ["הוא לא יכול לשאת ספה גדולה", "הוא עייף", "הוא עני", "הוא מאחר"], "נאמר 'cannot carry a large sofa home'."]],
    ),
    L(
      "When the earthquake struck, our house shook for about thirty seconds. Nobody was hurt, but the neighbor's wall fell and the street was covered with dust. In the evening, people brought tea and blankets to those who could not return to their homes. It was frightening, but also moving.",
      "כשרעידת האדמה פגעה, הבית שלנו רעד כשלושים שניות. אף אחד לא נפגע, אבל הקיר של השכן נפל והרחוב כוסה באבק. בערב אנשים הביאו תה ושמיכות למי שלא יכלו לחזור לביתם. זה היה מפחיד, אבל גם מרגש.",
      [["How long did the house shake?", "כמה זמן הבית רעד?", ["About thirty seconds", "One hour", "Five seconds", "One day"], ["כשלושים שניות", "שעה", "חמש שניות", "יום"], "נאמר 'thirty seconds'."], ["What did people bring in the evening?", "מה אנשים הביאו בערב?", ["Tea and blankets", "Furniture", "Cars", "Radios"], ["תה ושמיכות", "רהיטים", "מכוניות", "רדיו"], "נאמר 'tea and blankets'."]],
    ),
    L(
      "Good news for people who love fresh bread: a new bakery opens tomorrow on the corner of Green Street. It bakes everything by hand, without machines, and the owner promises that no loaf will be older than six hours. To celebrate the opening, the first fifty customers will get a free roll.",
      "חדשות טובות לאוהבי לחם טרי: מאפייה חדשה נפתחת מחר בפינת רחוב הירוק. היא אופה הכול ביד, בלי מכונות, והבעלים מבטיח שאף כיכר לא תהיה בת יותר משש שעות. לכבוד הפתיחה חמישים הלקוחות הראשונים יקבלו לחמניה בחינם.",
      [["When does the bakery open?", "מתי המאפייה נפתחת?", ["Tomorrow", "Next week", "Today", "In a year"], ["מחר", "בשבוע הבא", "היום", "בעוד שנה"], "נאמר 'opens tomorrow'."], ["Who gets a free roll?", "מי מקבל לחמניה בחינם?", ["The first fifty customers", "Everyone", "Children only", "The owner"], ["חמישים הלקוחות הראשונים", "כולם", "ילדים בלבד", "הבעלים"], "נאמר 'first fifty customers'."]],
    ),
  ],
};
