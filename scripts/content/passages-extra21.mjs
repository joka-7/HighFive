// Round 21 of additional Reading and Listening content — B1, batch 5 (30 + 32).
//
// Same shape as rounds 17–20. Themes: nature, animals, weather, science and history.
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

export const MORE_READINGS21 = {
  B1: [
    R(
      "The Storm (הסערה)",
      "The storm began in the afternoon with a strong wind, and by evening the rain was falling so hard that we could not hear each other. The lights went out, and we lit candles. My little brother was afraid, so my father told him that the sky was only moving its furniture. We laughed, and soon the fear was gone.",
      "הסערה התחילה אחר הצהריים עם רוח חזקה, ובערב הגשם כבר ירד כל כך חזק שלא יכולנו לשמוע זה את זה. האורות כבו והדלקנו נרות. אחי הקטן פחד, אז אבא שלי אמר לו שהשמיים רק מזיזים את הרהיטים שלהם. צחקנו, ועד מהרה הפחד נעלם.",
      [["candle", "noun", "חפץ שמדליקים לאור", "Light a candle.", "נר"], ["wind", "noun", "אוויר שזז בחוזק", "The wind is strong.", "רוח"]],
      [["What happened to the lights?", "מה קרה לאורות?", ["They went out", "They got brighter", "They broke", "They changed color"], ["הם כבו", "הם התחזקו", "הם נשברו", "הם שינו צבע"], "כתוב 'The lights went out'."], ["What did the father say to his son?", "מה האבא אמר לבנו?", ["The sky was moving its furniture", "The storm will stop", "Go to sleep", "It is a game"], ["השמיים מזיזים רהיטים", "הסערה תיפסק", "לך לישון", "זה משחק"], "כתוב 'the sky was only moving its furniture'."]],
    ),
    R(
      "Feeding the Birds (מאכילים ציפורים)",
      "Every winter, my mother puts seeds on the windowsill and watches the birds. She knows each of them by its color and gives them names. A small gray one comes first, and the large brown ones come later, after the small one has left. She says that birds teach you patience. I think she has learned more from them than they from her.",
      "בכל חורף אמא שלי שמה גרעינים על אדן החלון וצופה בציפורים. היא מכירה כל אחת לפי הצבע ונותנת להן שמות. אחת קטנה ואפורה באה ראשונה, והחומות הגדולות באות אחר כך, אחרי שהקטנה עזבה. היא אומרת שציפורים מלמדות סבלנות. אני חושב שהיא למדה מהן יותר משהן ממנה.",
      [["seed", "noun", "החלק של הצמח שממנו גדל צמח חדש", "Birds eat seeds.", "גרעין"], ["teach", "verb", "לעזור למישהו לדעת משהו חדש", "She teaches me patience.", "ללמד"]],
      [["What does the mother put on the windowsill?", "מה אמא שמה על אדן החלון?", ["Seeds", "Bread", "Water", "Flowers"], ["גרעינים", "לחם", "מים", "פרחים"], "כתוב 'puts seeds on the windowsill'."], ["Which bird comes first?", "איזו ציפור באה ראשונה?", ["A small gray one", "A large brown one", "A white one", "A red one"], ["אחת קטנה ואפורה", "חומה גדולה", "לבנה", "אדומה"], "כתוב 'A small gray one comes first'."]],
    ),
    R(
      "Why the Sea Is Salty (למה הים מלוח)",
      "Rivers carry small amounts of salt from the rocks to the sea. When the sun heats the water, the water rises into the air as vapor, but the salt remains behind. This has been happening for millions of years. That is why the sea is salty, and why the rivers that feed it are not. A little at a time can add up to an ocean.",
      "נהרות נושאים כמויות קטנות של מלח מהסלעים אל הים. כשהשמש מחממת את המים, המים עולים לאוויר כאדים, אבל המלח נשאר מאחור. זה קורה מיליוני שנים. לכן הים מלוח, והנהרות שמזינים אותו אינם. מעט בכל פעם יכול להצטבר לאוקיינוס.",
      [["vapor", "noun", "מים בצורת גז", "Vapor rose from the pot.", "אדים"], ["remain", "verb", "להישאר", "The salt remains in the sea.", "להישאר"]],
      [["What carries salt to the sea?", "מה נושא מלח אל הים?", ["Rivers", "Rain", "Wind", "Fish"], ["נהרות", "גשם", "רוח", "דגים"], "כתוב 'Rivers carry small amounts of salt'."], ["What happens to salt when water rises as vapor?", "מה קורה למלח כשמים עולים כאדים?", ["It remains behind", "It rises too", "It disappears", "It turns sweet"], ["הוא נשאר מאחור", "גם הוא עולה", "הוא נעלם", "הוא הופך מתוק"], "כתוב 'the salt remains behind'."]],
    ),
    R(
      "The Old Oak Tree (עץ האלון הישן)",
      "In the middle of our village stands an oak tree that is more than four hundred years old. Children climb it, couples meet under it, and old men sit in its shade to talk about the past. When the council wanted to cut it down for a road, the whole village stood around it. The road was built a little further away.",
      "באמצע הכפר שלנו עומד עץ אלון בן יותר מארבע מאות שנה. ילדים מטפסים עליו, זוגות נפגשים מתחתיו, וזקנים יושבים בצלו ומדברים על העבר. כשהמועצה רצתה לכרות אותו בשביל כביש, כל הכפר עמד סביבו. הכביש נבנה קצת רחוק יותר.",
      [["shade", "noun", "אזור בלי שמש", "Sit in the shade.", "צל"], ["council", "noun", "קבוצה שמנהלת עיר", "The council made a decision.", "מועצה"]],
      [["How old is the tree?", "בן כמה העץ?", ["More than four hundred years", "Ten years", "Fifty years", "One year"], ["יותר מארבע מאות שנה", "עשר שנים", "חמישים שנה", "שנה"], "כתוב 'more than four hundred years old'."], ["What happened to the road?", "מה קרה לכביש?", ["It was built further away", "It was never built", "It went through the tree", "It was closed"], ["הוא נבנה רחוק יותר", "הוא מעולם לא נבנה", "הוא עבר דרך העץ", "הוא נסגר"], "כתוב 'built a little further away'."]],
    ),
    R(
      "The Lighthouse Keeper (שומר המגדלור)",
      "For forty years, an old man kept a lighthouse on a small island. Every evening, he climbed two hundred steps to light the lamp, and every morning he put it out. He told me that in all that time, he saw only a few ships in danger, but each one made the whole job worth it. Today the lamp is automatic, and he misses the climb.",
      "במשך ארבעים שנה זקן שמר על מגדלור באי קטן. בכל ערב הוא טיפס מאתיים מדרגות כדי להדליק את הנורה, ובכל בוקר כיבה אותה. הוא אמר לי שבכל הזמן הזה ראה רק כמה ספינות בסכנה, אבל כל אחת מהן הצדיקה את כל העבודה. היום הנורה אוטומטית, והוא מתגעגע לטיפוס.",
      [["lighthouse", "noun", "מגדל עם אור לספינות", "The lighthouse shines at night.", "מגדלור"], ["automatic", "adjective", "עובד בלי אדם", "The door is automatic.", "אוטומטי"]],
      [["How many steps did he climb?", "כמה מדרגות הוא טיפס?", ["Two hundred", "Twenty", "Two thousand", "Five"], ["מאתיים", "עשרים", "אלפיים", "חמש"], "כתוב 'two hundred steps'."], ["What does he miss today?", "למה הוא מתגעגע היום?", ["The climb", "The ships", "The sea", "The wind"], ["לטיפוס", "לספינות", "לים", "לרוח"], "כתוב 'he misses the climb'."]],
    ),
    R(
      "A Walk After the Rain (הליכה אחרי הגשם)",
      "I love to walk right after the rain. The air smells clean, the leaves are bright, and the streets are quiet. Small rivers run along the road, and children jump into every puddle. I walk slowly and look up at the sky, where the clouds are slowly moving away. Everything seems washed and new, including my thoughts.",
      "אני אוהב ללכת מיד אחרי הגשם. האוויר מריח נקי, העלים בהירים והרחובות שקטים. נהרות קטנים זורמים לאורך הכביש, וילדים קופצים לכל שלולית. אני הולך לאט ומסתכל למעלה אל השמיים, שבהם העננים מתרחקים לאט. הכול נראה שטוף וחדש, כולל המחשבות שלי.",
      [["puddle", "noun", "מעט מים שנאספו על הדרך", "He jumped into a puddle.", "שלולית"], ["thoughts", "noun", "מה שחושבים", "I was lost in thoughts.", "מחשבות"]],
      [["What do the children do?", "מה הילדים עושים?", ["Jump into puddles", "Stay home", "Ride bikes", "Sing"], ["קופצים לשלוליות", "נשארים בבית", "רוכבים על אופניים", "שרים"], "כתוב 'jump into every puddle'."], ["How does the air smell?", "איך האוויר מריח?", ["Clean", "Hot", "Sweet", "Old"], ["נקי", "חם", "מתוק", "ישן"], "כתוב 'The air smells clean'."]],
    ),
    R(
      "The Honey Bees (דבורי הדבש)",
      "My uncle keeps bees in the garden. He says that a single bee makes less than a teaspoon of honey in its whole life. When I learned that, I could not eat honey in the same way again. Now I put it on my bread slowly and think of thousands of tiny workers who flew a long way for one sweet taste.",
      "הדוד שלי מגדל דבורים בגינה. הוא אומר שדבורה אחת מייצרת פחות מכפית דבש בכל חייה. כשלמדתי את זה, לא יכולתי לאכול דבש באותה דרך שוב. עכשיו אני שם אותו על הלחם לאט וחושב על אלפי עובדות זעירות שעפו דרך ארוכה בשביל טעם מתוק אחד.",
      [["bee", "noun", "חרק שמייצר דבש", "A bee flew by.", "דבורה"], ["teaspoon", "noun", "כף קטנה לסוכר או לתה", "Add a teaspoon of sugar.", "כפית"]],
      [["How much honey does one bee make?", "כמה דבש דבורה אחת מייצרת?", ["Less than a teaspoon", "A jar", "A kilo", "A cup"], ["פחות מכפית", "צנצנת", "קילו", "כוס"], "כתוב 'less than a teaspoon of honey in its whole life'."], ["How does the writer eat honey now?", "איך הכותב אוכל דבש עכשיו?", ["Slowly, thinking of the bees", "Quickly", "Rarely", "With tea only"], ["לאט, חושב על הדבורים", "מהר", "לעיתים רחוקות", "רק עם תה"], "כתוב 'I put it on my bread slowly'."]],
    ),
    R(
      "Wild Garlic (שום בר)",
      "In early spring, the forest near our town fills with wild garlic. The smell is so strong that you can find it with your eyes closed. My neighbor picks the leaves and makes a green soup that tastes like nothing else. She gives me a bowl every year, and it is the first sign that winter is finally over.",
      "בתחילת האביב היער ליד העיר שלנו מתמלא בשום בר. הריח כל כך חזק שאפשר למצוא אותו בעיניים עצומות. השכנה שלי קוטפת את העלים ומכינה מרק ירוק שטעמו כמו שום דבר אחר. היא נותנת לי קערה כל שנה, וזה הסימן הראשון שהחורף נגמר סוף סוף.",
      [["wild", "adjective", "גדל בטבע", "Wild flowers grow here.", "בר"], ["sign", "noun", "משהו שמראה שמשהו קורה", "It is a sign of spring.", "סימן"]],
      [["When does wild garlic grow?", "מתי שום בר גדל?", ["In early spring", "In summer", "In winter", "In autumn"], ["בתחילת האביב", "בקיץ", "בחורף", "בסתיו"], "כתוב 'In early spring'."], ["What is the soup the first sign of?", "של מה המרק הוא הסימן הראשון?", ["The end of winter", "Summer", "A holiday", "Rain"], ["סוף החורף", "הקיץ", "חג", "גשם"], "כתוב 'the first sign that winter is finally over'."]],
    ),
    R(
      "A Visit to the Zoo (ביקור בגן החיות)",
      "At the zoo last Sunday, my son did not want to see the lions or the elephants. He stood for twenty minutes in front of a small turtle that did not move. When I asked him why, he said that he was waiting to see what the turtle would do. In the end, it took one slow step, and he cheered as if it had won a race.",
      "בגן החיות ביום ראשון שעבר, הבן שלי לא רצה לראות את האריות או את הפילים. הוא עמד עשרים דקות מול צב קטן שלא זז. כששאלתי אותו למה, הוא אמר שהוא מחכה לראות מה הצב יעשה. בסוף הצב עשה צעד איטי אחד, והבן שלי הריע כאילו הצב ניצח במרוץ.",
      [["turtle", "noun", "חיה עם שריון שהולכת לאט", "A turtle walked slowly.", "צב"], ["cheer", "verb", "לצעוק משמחה", "The crowd cheered.", "לצהול"]],
      [["What did the boy watch?", "במה הילד צפה?", ["A turtle", "A lion", "An elephant", "A monkey"], ["צב", "אריה", "פיל", "קוף"], "כתוב 'in front of a small turtle'."], ["How long did he wait?", "כמה זמן הוא חיכה?", ["Twenty minutes", "Two minutes", "An hour", "A day"], ["עשרים דקות", "שתי דקות", "שעה", "יום"], "כתוב 'for twenty minutes'."]],
    ),
    R(
      "The Desert at Night (המדבר בלילה)",
      "During the day, the desert is a hot and empty place, but at night, it comes alive. The temperature falls, and small animals come out of their holes. We lay on our backs and watched a sky so full of stars that it hurt to look. Nobody said a word. I understood why people who live in the desert never want to leave.",
      "במהלך היום המדבר הוא מקום חם וריק, אבל בלילה הוא מתעורר לחיים. הטמפרטורה יורדת, וחיות קטנות יוצאות מהחורים שלהן. שכבנו על הגב וצפינו בשמיים כל כך מלאי כוכבים שהיה כואב להסתכל. אף אחד לא אמר מילה. הבנתי למה אנשים שחיים במדבר אף פעם לא רוצים לעזוב.",
      [["temperature", "noun", "כמה חם או קר", "The temperature is low.", "טמפרטורה"], ["hole", "noun", "מקום פתוח באדמה", "A mouse lives in a hole.", "חור"]],
      [["What happens to the temperature at night?", "מה קורה לטמפרטורה בלילה?", ["It falls", "It rises", "It stays the same", "It doubles"], ["היא יורדת", "היא עולה", "היא נשארת אותו דבר", "היא מוכפלת"], "כתוב 'The temperature falls'."], ["What did the people do?", "מה האנשים עשו?", ["Watched the stars in silence", "Slept", "Sang", "Walked"], ["צפו בכוכבים בשתיקה", "ישנו", "שרו", "הלכו"], "כתוב 'Nobody said a word'."]],
    ),
    R(
      "The River Cleanup (ניקוי הנהר)",
      "Last spring our town organized a cleanup of the river. Two hundred volunteers came, with gloves and big bags. We found bottles, shoes, a bicycle and even a refrigerator. By noon the river looked like a different place. A week later, a family of ducks came back to the same spot. It was worth every dirty hand.",
      "באביב שעבר העיר שלנו ארגנה ניקוי של הנהר. מאתיים מתנדבים באו עם כפפות ושקיות גדולות. מצאנו בקבוקים, נעליים, אופניים ואפילו מקרר. עד הצהריים הנהר נראה כמו מקום אחר. שבוע אחר כך משפחה של ברווזים חזרה לאותו מקום. זה היה שווה כל יד מלוכלכת.",
      [["volunteer", "noun", "אדם שעוזר בלי תשלום", "Volunteers cleaned the river.", "מתנדב"], ["glove", "noun", "בד שמכסה את היד", "Wear gloves.", "כפפה"]],
      [["How many volunteers came?", "כמה מתנדבים באו?", ["Two hundred", "Twenty", "Two", "Two thousand"], ["מאתיים", "עשרים", "שניים", "אלפיים"], "כתוב 'Two hundred volunteers'."], ["What came back a week later?", "מה חזר שבוע אחר כך?", ["A family of ducks", "The fish", "The rain", "The boats"], ["משפחה של ברווזים", "הדגים", "הגשם", "הסירות"], "כתוב 'A family of ducks came back'."]],
    ),
    R(
      "Early Humans (בני אדם קדמונים)",
      "Scientists found a cave where people lived forty thousand years ago. On the walls, there are paintings of animals: horses, bulls and deer. The colors are still bright. It is amazing to think that someone stood here with a small light and tried to show the beauty of what he saw. People have always wanted to tell stories.",
      "מדענים מצאו מערה שבה אנשים חיו לפני ארבעים אלף שנה. על הקירות יש ציורים של חיות: סוסים, שוורים ואיילים. הצבעים עדיין עזים. מדהים לחשוב שמישהו עמד כאן עם אור קטן וניסה להראות את היופי של מה שראה. אנשים תמיד רצו לספר סיפורים.",
      [["cave", "noun", "חור גדול בהר", "They lived in a cave.", "מערה"], ["scientist", "noun", "אדם שחוקר את העולם", "The scientist found a bone.", "מדען"]],
      [["How old are the paintings?", "בנות כמה הציורים?", ["Forty thousand years", "Forty years", "Four hundred years", "Four years"], ["ארבעים אלף שנה", "ארבעים שנה", "ארבע מאות שנה", "ארבע שנים"], "כתוב 'forty thousand years ago'."], ["What do the paintings show?", "מה הציורים מראים?", ["Animals", "People", "Houses", "Boats"], ["חיות", "אנשים", "בתים", "סירות"], "כתוב 'paintings of animals'."]],
    ),
    R(
      "A Cat's Decision (ההחלטה של החתול)",
      "Nobody invited the cat into our house. One rainy night, it walked through the open door, sat on the best chair and fell asleep. We tried to find its owner, but nobody came. After a month we gave up, and it became ours. Now it decides when we eat, when we sleep and which chair is mine.",
      "אף אחד לא הזמין את החתול לבית שלנו. בלילה גשום אחד הוא נכנס דרך הדלת הפתוחה, התיישב על הכיסא הכי טוב ונרדם. ניסינו למצוא את הבעלים שלו, אבל אף אחד לא בא. אחרי חודש ויתרנו, והוא הפך להיות שלנו. עכשיו הוא מחליט מתי אוכלים, מתי ישנים ואיזה כיסא הוא שלי.",
      [["owner", "noun", "מי שהחיה שלו", "Where is the owner?", "בעלים"], ["decide", "verb", "לבחור", "She decided to stay.", "להחליט"]],
      [["How did the cat come in?", "איך החתול נכנס?", ["Through the open door", "Through the window", "Through the roof", "Through the garden"], ["דרך הדלת הפתוחה", "דרך החלון", "דרך הגג", "דרך הגינה"], "כתוב 'walked through the open door'."], ["What happened after a month?", "מה קרה אחרי חודש?", ["They kept the cat", "The owner came", "The cat left", "They gave it away"], ["הם השאירו את החתול אצלם", "הבעלים בא", "החתול עזב", "הם נתנו אותו"], "כתוב 'it became ours'."]],
    ),
    R(
      "The Great Fire (השריפה הגדולה)",
      "In 1666, a small fire began in a bakery in London, and within four days, it destroyed most of the old city. Houses were made of wood, and the streets were narrow, so the fire moved quickly. Surprisingly, very few people died. The city was rebuilt with brick and stone, wider streets and new rules, so that it would never burn like that again.",
      "בשנת 1666 פרצה שריפה קטנה במאפייה בלונדון, ותוך ארבעה ימים היא הרסה את רוב העיר העתיקה. הבתים נבנו מעץ והרחובות היו צרים, ולכן האש התפשטה מהר. באופן מפתיע מעט מאוד אנשים מתו. העיר נבנתה מחדש מלבנים ומאבן, עם רחובות רחבים יותר וכללים חדשים, כדי שלעולם לא תישרף שוב כך.",
      [["destroy", "verb", "להרוס לגמרי", "The fire destroyed the house.", "להרוס"], ["rebuild", "verb", "לבנות שוב", "They rebuilt the bridge.", "לבנות מחדש"]],
      [["Where did the fire start?", "איפה השריפה התחילה?", ["In a bakery", "In a school", "In a church", "In a market"], ["במאפייה", "בבית ספר", "בכנסייה", "בשוק"], "כתוב 'a small fire began in a bakery'."], ["What was the city rebuilt with?", "ממה העיר נבנתה מחדש?", ["Brick and stone", "Wood", "Iron", "Glass"], ["לבנים ואבן", "עץ", "ברזל", "זכוכית"], "כתוב 'rebuilt with brick and stone'."]],
    ),
    R(
      "The Compass (המצפן)",
      "Long ago, sailors had no maps of the open sea. They used the stars and, later, a small instrument called a compass. A needle always pointed north, no matter how the ship turned. With it, sailors dared to leave the coast and cross the ocean. A tiny piece of metal changed the way humans saw the world.",
      "לפני זמן רב לימאים לא היו מפות של הים הפתוח. הם השתמשו בכוכבים ואחר כך במכשיר קטן שנקרא מצפן. מחט הצביעה תמיד צפונה, לא משנה איך הספינה פנתה. בעזרתו המלחים העזו לעזוב את החוף ולחצות את האוקיינוס. פיסת מתכת זעירה שינתה את הדרך שבה בני אדם ראו את העולם.",
      [["compass", "noun", "מכשיר שמראה כיוון", "The compass points north.", "מצפן"], ["needle", "noun", "חוט מתכת דק", "The needle moved.", "מחט"]],
      [["What does the needle always point to?", "לאן המחט תמיד מצביעה?", ["North", "South", "The sun", "The land"], ["צפון", "דרום", "השמש", "היבשה"], "כתוב 'pointed north'."], ["What did the compass allow sailors to do?", "מה המצפן איפשר לימאים?", ["Cross the ocean", "Catch fish", "Build ships", "Sleep"], ["לחצות את האוקיינוס", "לדוג דגים", "לבנות ספינות", "לישון"], "כתוב 'cross the ocean'."]],
    ),
    R(
      "Rain in the City (גשם בעיר)",
      "When it rains in the city, everything changes. People walk faster, umbrellas open like flowers, and buses become crowded. In a cafe, I watched the street through the window and saw a man who stopped, closed his umbrella and let the rain fall on his face. He smiled for a moment, then opened it again and walked on.",
      "כשיורד גשם בעיר, הכול משתנה. אנשים הולכים מהר יותר, מטריות נפתחות כמו פרחים והאוטובוסים הופכים צפופים. בבית קפה צפיתי ברחוב דרך החלון וראיתי אדם שעצר, סגר את המטרייה והניח לגשם ליפול על פניו. הוא חייך לרגע, ואז פתח אותה שוב והמשיך ללכת.",
      [["crowded", "adjective", "מלא באנשים", "The bus is crowded.", "צפוף"], ["umbrella", "noun", "מגן מפני גשם", "Take an umbrella.", "מטרייה"]],
      [["What did the man do?", "מה האיש עשה?", ["Closed his umbrella and let the rain fall", "Ran", "Bought a coat", "Went into a shop"], ["סגר את המטרייה והניח לגשם ליפול", "רץ", "קנה מעיל", "נכנס לחנות"], "כתוב 'closed his umbrella and let the rain fall'."], ["Where was the writer?", "איפה הכותב היה?", ["In a cafe", "On a bus", "At home", "At work"], ["בבית קפה", "באוטובוס", "בבית", "בעבודה"], "כתוב 'In a cafe, I watched the street'."]],
    ),
    R(
      "Helping a Hedgehog (עוזרים לקיפוד)",
      "One cold morning I found a small hedgehog in the garden, moving slowly and looking weak. I read that hedgehogs should be asleep in winter, so I made a warm box with leaves and put it in a quiet corner. A week later, the little animal woke up, ate some food and walked away into the bushes without saying thank you.",
      "בבוקר קר אחד מצאתי קיפוד קטן בגינה, שזז לאט ונראה חלש. קראתי שקיפודים אמורים לישון בחורף, אז הכנתי קופסה חמה עם עלים והנחתי אותה בפינה שקטה. שבוע אחר כך החיה הקטנה התעוררה, אכלה קצת אוכל והלכה אל השיחים בלי להגיד תודה.",
      [["hedgehog", "noun", "חיה קטנה עם קוצים", "A hedgehog walked by.", "קיפוד"], ["bush", "noun", "צמח נמוך עם הרבה עלים", "It hid in the bush.", "שיח"]],
      [["How did the writer help the hedgehog?", "איך הכותב עזר לקיפוד?", ["Made a warm box", "Gave it milk", "Called a doctor", "Took it inside the house"], ["הכין קופסה חמה", "נתן לו חלב", "התקשר לרופא", "לקח אותו לבית"], "כתוב 'made a warm box with leaves'."], ["What did the hedgehog do after a week?", "מה הקיפוד עשה אחרי שבוע?", ["Walked away into the bushes", "Stayed", "Died", "Slept more"], ["הלך אל השיחים", "נשאר", "מת", "ישן יותר"], "כתוב 'walked away into the bushes'."]],
    ),
    R(
      "A Mountain Village (כפר בהר)",
      "High in the mountains, there is a village with only forty houses. In winter, the snow covers the road, and the villagers are alone for months. They store food in the autumn, tell stories by the fire and make music in the evenings. When the road finally opens, they are almost sad. Solitude has taught them to depend on each other.",
      "גבוה בהרים יש כפר עם ארבעים בתים בלבד. בחורף השלג מכסה את הכביש, ותושבי הכפר לבד חודשים. הם אוגרים אוכל בסתיו, מספרים סיפורים ליד האש ומנגנים בערבים. כשהכביש סוף סוף נפתח, הם כמעט עצובים. הבדידות לימדה אותם להישען זה על זה.",
      [["store", "verb", "לשמור לאחר כך", "We store food for winter.", "לאגור"], ["depend", "verb", "להישען על מישהו", "We depend on each other.", "להיות תלוי"]],
      [["What happens to the road in winter?", "מה קורה לכביש בחורף?", ["Snow covers it", "It is repaired", "It is wider", "It is empty"], ["שלג מכסה אותו", "הוא מתוקן", "הוא רחב יותר", "הוא ריק"], "כתוב 'the snow covers the road'."], ["What did solitude teach them?", "מה הבדידות לימדה אותם?", ["To depend on each other", "To leave", "To travel", "To work alone"], ["להישען זה על זה", "לעזוב", "לנסוע", "לעבוד לבד"], "כתוב 'to depend on each other'."]],
    ),
    R(
      "The Flood (השיטפון)",
      "After three days of heavy rain, the river rose and entered the streets of our town. We carried furniture upstairs and watched the brown water move slowly past our door. Neighbors came in small boats to bring food to older people. When the water finally went down, there was mud everywhere, but also something warm: we all knew each other's names.",
      "אחרי שלושה ימים של גשם כבד הנהר עלה ונכנס לרחובות העיר שלנו. נשאנו רהיטים למעלה וצפינו במים החומים נעים לאט ליד הדלת. שכנים באו בסירות קטנות להביא אוכל לאנשים מבוגרים. כשהמים סוף סוף ירדו, היה בוץ בכל מקום, אבל גם משהו חם: כולנו הכרנו זה את שמו של זה.",
      [["mud", "noun", "אדמה רטובה", "The shoes were full of mud.", "בוץ"], ["upstairs", "adverb", "לקומה למעלה", "Go upstairs.", "למעלה"]],
      [["How long did the rain last before the flood?", "כמה זמן נמשך הגשם לפני השיטפון?", ["Three days", "One hour", "A week", "One day"], ["שלושה ימים", "שעה", "שבוע", "יום"], "כתוב 'After three days of heavy rain'."], ["How did neighbors help?", "איך השכנים עזרו?", ["They brought food in small boats", "They left", "They built a wall", "They sold things"], ["הם הביאו אוכל בסירות קטנות", "הם עזבו", "הם בנו חומה", "הם מכרו דברים"], "כתוב 'came in small boats to bring food'."]],
    ),
    R(
      "Why Cats Purr (למה חתולים מגרגרים)",
      "Scientists are still not sure why cats purr. We know that cats purr when they are happy, but also when they are afraid or hurt. Some researchers think that the vibration helps them heal. Others believe that it is a way to ask for food. Whatever the reason, it is one of the most calming sounds in the world.",
      "מדענים עדיין לא בטוחים למה חתולים מגרגרים. אנחנו יודעים שחתולים מגרגרים כשהם שמחים, אבל גם כשהם מפחדים או פצועים. כמה חוקרים חושבים שהרטט עוזר להם להחלים. אחרים מאמינים שזו דרך לבקש אוכל. תהיה הסיבה אשר תהיה, זה אחד הקולות המרגיעים ביותר בעולם.",
      [["purr", "verb", "להשמיע קול רך כמו חתול", "The cat purrs.", "לגרגר"], ["heal", "verb", "להחלים", "The wound will heal.", "להחלים"]],
      [["When do cats purr?", "מתי חתולים מגרגרים?", ["When happy, afraid or hurt", "Only when hungry", "Only at night", "Only when sleeping"], ["כששמחים, מפחדים או פצועים", "רק כשרעבים", "רק בלילה", "רק כשישנים"], "כתוב 'when they are happy, but also when they are afraid or hurt'."], ["What do some researchers think?", "מה כמה חוקרים חושבים?", ["Vibration helps them heal", "It is a game", "It is a warning", "It is for sleeping"], ["הרטט עוזר להם להחלים", "זה משחק", "זו אזהרה", "זה לשינה"], "כתוב 'the vibration helps them heal'."]],
    ),
    R(
      "The Seeds I Planted (הזרעים שזרעתי)",
      "In the spring I planted some seeds in a pot on the balcony and forgot about them. A month later, a small green leaf appeared. Soon there were three, then ten. Each morning I checked them before I drank my coffee. Something so small and quiet gave my day a purpose, and I was surprised how much it mattered to me.",
      "באביב זרעתי כמה זרעים בעציץ במרפסת ושכחתי מהם. חודש אחר כך הופיע עלה ירוק קטן. עד מהרה היו שלושה, אחר כך עשרה. בכל בוקר בדקתי אותם לפני ששתיתי את הקפה שלי. משהו כל כך קטן ושקט נתן ליום שלי מטרה, והופתעתי כמה זה חשוב לי.",
      [["plant", "verb", "להכניס צמח או זרע לאדמה", "I planted a tree.", "לשתול, לזרוע"], ["purpose", "noun", "הסיבה שבגללה עושים משהו", "My day has a purpose.", "מטרה"]],
      [["Where did he plant the seeds?", "איפה הוא זרע את הזרעים?", ["In a pot on the balcony", "In the garden", "In a field", "At school"], ["בעציץ במרפסת", "בגינה", "בשדה", "בבית הספר"], "כתוב 'in a pot on the balcony'."], ["What did the plants give his day?", "מה הצמחים נתנו ליום שלו?", ["A purpose", "Food", "Money", "Noise"], ["מטרה", "אוכל", "כסף", "רעש"], "כתוב 'gave my day a purpose'."]],
    ),
    R(
      "The Ice Cream Seller (מוכר הגלידה)",
      "Every summer, an old man sells ice cream from a small cart on the beach. He knows all the children by name and always gives them a little extra. When I asked him why, he said that he was once a child who could not afford ice cream, and he promised himself that if he ever sold it, no child would go away disappointed.",
      "בכל קיץ זקן מוכר גלידה מעגלה קטנה בחוף. הוא מכיר את כל הילדים בשמם ותמיד נותן להם קצת יותר. כששאלתי אותו למה, הוא אמר שפעם היה ילד שלא יכול היה להרשות לעצמו גלידה, והבטיח לעצמו שאם ימכור אי פעם, אף ילד לא ילך מאוכזב.",
      [["cart", "noun", "כלי עם גלגלים", "The man pushed the cart.", "עגלה"], ["disappointed", "adjective", "עצוב כי משהו לא קרה", "She was disappointed.", "מאוכזב"]],
      [["Where does the man sell ice cream?", "איפה האיש מוכר גלידה?", ["On the beach", "In a shop", "At school", "At the market"], ["בחוף", "בחנות", "בבית ספר", "בשוק"], "כתוב 'from a small cart on the beach'."], ["Why does he give extra?", "למה הוא נותן יותר?", ["He once could not afford ice cream", "He is rich", "He is bored", "It is a rule"], ["פעם לא יכול היה להרשות לעצמו גלידה", "הוא עשיר", "הוא משועמם", "זה כלל"], "כתוב 'could not afford ice cream'."]],
    ),
    R(
      "Fireflies (גחליליות)",
      "On warm summer nights, the field behind our house fills with fireflies. They rise slowly from the grass, and the whole field looks like a sky turned upside down. As a child, I tried to catch them in a jar, but my grandfather said that light should be allowed to stay free. I let them go, and I have never regretted it.",
      "בלילות קיץ חמים, השדה שמאחורי הבית שלנו מתמלא בגחליליות. הן עולות לאט מהדשא, וכל השדה נראה כמו שמיים הפוכים. כילד ניסיתי לתפוס אותן בצנצנת, אבל סבא שלי אמר שצריך לתת לאור להישאר חופשי. שחררתי אותן ומעולם לא התחרטתי.",
      [["firefly", "noun", "חרק שמאיר בלילה", "A firefly flashed in the dark.", "גחלילית"], ["upside down", "adverb", "הפוך", "The picture is upside down.", "הפוך"]],
      [["What fills the field in summer?", "מה ממלא את השדה בקיץ?", ["Fireflies", "Birds", "Flowers", "Cows"], ["גחליליות", "ציפורים", "פרחים", "פרות"], "כתוב 'fills with fireflies'."], ["What did the grandfather say?", "מה סבא אמר?", ["Light should stay free", "Catch them all", "Go to sleep", "Be quiet"], ["צריך לתת לאור להישאר חופשי", "תתפוס את כולן", "לך לישון", "תשתוק"], "כתוב 'light should be allowed to stay free'."]],
    ),
    R(
      "Counting the Stars (סופרים כוכבים)",
      "When I was a boy, my father tried to teach me how to count the stars. He said that nobody has ever finished, but that is not the point. We lay on the roof in summer, and he pointed to different groups and told me their stories. I never learned to count them. I learned that a person can feel both small and happy at the same time.",
      "כשהייתי ילד אבא שלי ניסה ללמד אותי לספור כוכבים. הוא אמר שאף אחד מעולם לא סיים, אבל זו לא הנקודה. שכבנו על הגג בקיץ, והוא הצביע על קבוצות שונות וסיפר לי את הסיפורים שלהן. מעולם לא למדתי לספור אותם. למדתי שאדם יכול להרגיש קטן ושמח באותו זמן.",
      [["roof", "noun", "החלק העליון של הבית", "We sat on the roof.", "גג"], ["count", "verb", "להגיד מספרים", "Count to ten.", "לספור"]],
      [["Where did they lie?", "איפה הם שכבו?", ["On the roof", "In the garden", "On the beach", "In a field"], ["על הגג", "בגינה", "בחוף", "בשדה"], "כתוב 'lay on the roof in summer'."], ["What did the writer learn?", "מה הכותב למד?", ["To feel small and happy together", "To count to a million", "To fly", "To draw"], ["להרגיש קטן ושמח ביחד", "לספור עד מיליון", "לעוף", "לצייר"], "כתוב 'both small and happy at the same time'."]],
    ),
    R(
      "A Tree for Each Child (עץ לכל ילד)",
      "In our village, when a child is born, the family plants a tree. The child grows, and the tree grows next to them. On birthdays, people measure the child and the tree together, and there is always a big laugh about who has grown more. My tree is a pear, and it is taller than I am. I feel a quiet pride when it gives fruit.",
      "בכפר שלנו, כשנולד ילד, המשפחה נוטעת עץ. הילד גדל והעץ גדל לידו. ביום הולדת מודדים את הילד ואת העץ ביחד, ותמיד יש צחוק גדול על השאלה מי גדל יותר. העץ שלי הוא אגס, והוא גבוה ממני. אני מרגיש גאווה שקטה כשהוא נותן פרי.",
      [["measure", "verb", "לבדוק את הגודל", "Measure the table.", "למדוד"], ["pear", "noun", "פרי ירוק מתוק", "I ate a pear.", "אגס"]],
      [["What do families do when a child is born?", "מה המשפחות עושות כשנולד ילד?", ["Plant a tree", "Build a house", "Hold a race", "Buy a gift"], ["נוטעות עץ", "בונות בית", "עורכות מרוץ", "קונות מתנה"], "כתוב 'the family plants a tree'."], ["What kind of tree does the writer have?", "איזה עץ יש לכותב?", ["A pear tree", "An apple tree", "An olive tree", "A lemon tree"], ["עץ אגס", "עץ תפוח", "עץ זית", "עץ לימון"], "כתוב 'My tree is a pear'."]],
    ),
    R(
      "The First Snow (השלג הראשון)",
      "The first snow of the year fell on a Sunday morning, quietly, like a secret. By noon the park was white, and the children were already pulling their sleds up the hill. I stood at the window with a cup of tea, and for a moment, I wished I were ten years old again. Then I put on my coat and went out to join them.",
      "השלג הראשון של השנה ירד בבוקר יום ראשון, בשקט, כמו סוד. בצהריים הפארק כבר היה לבן, והילדים כבר משכו את המזחלות במעלה הגבעה. עמדתי ליד החלון עם כוס תה, ולרגע רציתי להיות שוב בן עשר. אז לבשתי מעיל ויצאתי להצטרף אליהם.",
      [["sled", "noun", "כלי להחלקה בשלג", "The child rode a sled.", "מזחלת"], ["secret", "noun", "דבר שלא מספרים", "It is a secret.", "סוד"]],
      [["When did the first snow fall?", "מתי השלג הראשון ירד?", ["On a Sunday morning", "At night", "On Monday", "In the evening"], ["בבוקר יום ראשון", "בלילה", "ביום שני", "בערב"], "כתוב 'on a Sunday morning'."], ["What did the writer do at the end?", "מה הכותב עשה בסוף?", ["Went out to join the children", "Stayed home", "Slept", "Called a friend"], ["יצא להצטרף לילדים", "נשאר בבית", "ישן", "התקשר לחבר"], "כתוב 'went out to join them'."]],
    ),
    R(
      "Plastic in the Sea (פלסטיק בים)",
      "Every year, millions of tons of plastic end up in the sea. Birds and fish eat small pieces by mistake and become sick. Scientists say that if we do not change our habits, there will be more plastic than fish in the sea. But change can begin at home: a cloth bag, a bottle that we fill again, and a little more care.",
      "בכל שנה מיליוני טונות של פלסטיק מגיעים לים. ציפורים ודגים אוכלים חתיכות קטנות בטעות ונעשים חולים. מדענים אומרים שאם לא נשנה את ההרגלים שלנו, יהיה יותר פלסטיק מדגים בים. אבל שינוי יכול להתחיל בבית: שקית מבד, בקבוק שממלאים שוב וקצת יותר זהירות.",
      [["plastic", "noun", "חומר שעושים ממנו בקבוקים", "A plastic bag.", "פלסטיק"], ["habit", "noun", "משהו שעושים תמיד", "Reading is a good habit.", "הרגל"]],
      [["What do birds and fish do by mistake?", "מה ציפורים ודגים עושים בטעות?", ["Eat small pieces of plastic", "Drink salt water", "Fly too high", "Swim too deep"], ["אוכלים חתיכות פלסטיק קטנות", "שותים מים מלוחים", "עפים גבוה מדי", "שוחים עמוק מדי"], "כתוב 'eat small pieces by mistake'."], ["Where can change begin?", "איפה שינוי יכול להתחיל?", ["At home", "At school", "At sea", "At the shop"], ["בבית", "בבית ספר", "בים", "בחנות"], "כתוב 'change can begin at home'."]],
    ),
    R(
      "The Dream of Flying (החלום לעוף)",
      "Humans have dreamed of flying for thousands of years. The first successful flight, more than a hundred years ago, lasted only twelve seconds, and it covered a distance shorter than the wingspan of a large modern plane. But those twelve seconds changed history. Today, millions of people fly every day, and almost nobody looks out of the window anymore.",
      "בני אדם חלמו לעוף אלפי שנים. הטיסה המוצלחת הראשונה, לפני יותר ממאה שנה, נמשכה רק שתים עשרה שניות, וכיסתה מרחק קצר ממוטת הכנפיים של מטוס מודרני גדול. אבל שתים עשרה השניות האלה שינו את ההיסטוריה. היום מיליוני אנשים טסים כל יום, וכמעט אף אחד כבר לא מסתכל מהחלון.",
      [["distance", "noun", "המרחק בין שני מקומות", "The distance is short.", "מרחק"], ["wing", "noun", "החלק של מטוס שנושא אותו", "The bird's wing is long.", "כנף"]],
      [["How long was the first flight?", "כמה זמן נמשכה הטיסה הראשונה?", ["Twelve seconds", "Twelve minutes", "Twelve hours", "Twelve days"], ["שתים עשרה שניות", "שתים עשרה דקות", "שתים עשרה שעות", "שנים עשר יום"], "כתוב 'lasted only twelve seconds'."], ["What does almost nobody do today?", "מה כמעט אף אחד לא עושה היום?", ["Looks out of the window", "Flies", "Reads", "Sleeps"], ["מסתכל מהחלון", "טס", "קורא", "ישן"], "כתוב 'almost nobody looks out of the window'."]],
    ),
    R(
      "The Garden at Night (הגינה בלילה)",
      "I went out to the garden at midnight to close the gate, and I stayed for an hour. The air was cool, and the plants smelled stronger than during the day. A hedgehog crossed the path, and an owl called from the tree. I realized that the garden has a second life that I never see, because I am always asleep.",
      "יצאתי לגינה בחצות לסגור את השער, ונשארתי שעה. האוויר היה קריר והצמחים הריחו חזק יותר מאשר ביום. קיפוד חצה את השביל וינשוף קרא מהעץ. הבנתי שלגינה יש חיים נוספים שאני אף פעם לא רואה, כי אני תמיד ישן.",
      [["owl", "noun", "ציפור שיוצאת בלילה", "An owl hooted.", "ינשוף"], ["path", "noun", "דרך קטנה", "Follow the path.", "שביל"]],
      [["Why did he go to the garden?", "למה הוא יצא לגינה?", ["To close the gate", "To water", "To plant", "To walk the dog"], ["לסגור את השער", "להשקות", "לטעת", "לטייל עם הכלב"], "כתוב 'to close the gate'."], ["What did he realize?", "מה הוא הבין?", ["The garden has a second life at night", "He needs a new gate", "He should sleep more", "It is dangerous"], ["לגינה יש חיים נוספים בלילה", "הוא צריך שער חדש", "הוא צריך לישון יותר", "זה מסוכן"], "כתוב 'the garden has a second life'."]],
    ),
  ],
};

export const MORE_LISTENINGS21 = {
  B1: [
    L(
      "Tomorrow morning, there will be fog in the valley and light rain in the hills. By noon, the sun will break through, and the temperature will rise to twenty degrees. The evening will be clear and cool. If you are planning a hike, start early and bring a jacket.",
      "מחר בבוקר יהיה ערפל בעמק וגשם קל בגבעות. עד הצהריים השמש תציץ מבין העננים והטמפרטורה תעלה לעשרים מעלות. הערב יהיה בהיר וקריר. אם אתם מתכננים טיול, התחילו מוקדם והביאו ז׳קט.",
      [["What will the weather be at noon?", "איך יהיה מזג האוויר בצהריים?", ["The sun will break through", "It will snow", "There will be a storm", "It will be foggy"], ["השמש תציץ מבין העננים", "ירד שלג", "תהיה סערה", "יהיה ערפל"], "נאמר 'By noon, the sun will break through'."], ["What should hikers bring?", "מה מטיילים צריכים להביא?", ["A jacket", "An umbrella", "Sunscreen", "Boots"], ["ז׳קט", "מטרייה", "קרם הגנה", "מגפיים"], "נאמר 'bring a jacket'."]],
    ),
    L(
      "Elephants are the largest animals on land. They live in groups led by an old female, who remembers where the water is, even in a dry season. Young elephants stay with their mothers for many years. Some people say that elephants cry when they lose one of their family.",
      "פילים הם החיות הגדולות ביותר ביבשה. הם חיים בקבוצות בהנהגת נקבה זקנה, שזוכרת איפה המים, אפילו בעונה יבשה. פילים צעירים נשארים עם אמהותיהם שנים רבות. יש אנשים שאומרים שפילים בוכים כשהם מאבדים מישהו מהמשפחה.",
      [["Who leads the group?", "מי מנהיג את הקבוצה?", ["An old female", "A young male", "The strongest", "A baby"], ["נקבה זקנה", "זכר צעיר", "החזק ביותר", "תינוק"], "נאמר 'led by an old female'."], ["What do elephants do when they lose family?", "מה פילים עושים כשהם מאבדים משפחה?", ["They cry", "They run", "They sleep", "They leave"], ["הם בוכים", "הם רצים", "הם ישנים", "הם עוזבים"], "נאמר 'elephants cry'."]],
    ),
    L(
      "Last year we decided to grow our own tomatoes on the balcony. The first tomatoes were small and sour, but we were proud. This year we bought better soil and gave them more sun. The result was so good that my neighbors asked for some. I now plan to grow cucumbers too.",
      "בשנה שעברה החלטנו לגדל עגבניות משלנו במרפסת. העגבניות הראשונות היו קטנות וחמוצות, אבל היינו גאים. השנה קנינו אדמה טובה יותר ונתנו להן יותר שמש. התוצאה הייתה כל כך טובה שהשכנים ביקשו קצת. אני מתכנן עכשיו לגדל גם מלפפונים.",
      [["What were the first tomatoes like?", "איך היו העגבניות הראשונות?", ["Small and sour", "Big and sweet", "Red and big", "Rotten"], ["קטנות וחמוצות", "גדולות ומתוקות", "אדומות וגדולות", "רקובות"], "נאמר 'small and sour'."], ["What does he plan to grow next?", "מה הוא מתכנן לגדל הלאה?", ["Cucumbers", "Beans", "Potatoes", "Flowers"], ["מלפפונים", "שעועית", "תפוחי אדמה", "פרחים"], "נאמר 'cucumbers too'."]],
    ),
    L(
      "The winter has been very cold this year, and the lake near our town is frozen. People walk on the ice, and children play hockey. But the city council has asked everyone to be careful, because the ice is not thick enough in the middle. A sign says that it is safe only near the shore.",
      "החורף היה קר מאוד השנה, והאגם ליד העיר שלנו קפוא. אנשים הולכים על הקרח, וילדים משחקים הוקי. אבל מועצת העיר ביקשה מכולם להיזהר, כי הקרח לא עבה מספיק באמצע. שלט אומר שזה בטוח רק ליד החוף.",
      [["Where is the ice safe?", "איפה הקרח בטוח?", ["Near the shore", "In the middle", "Everywhere", "Nowhere"], ["ליד החוף", "באמצע", "בכל מקום", "בשום מקום"], "נאמר 'safe only near the shore'."], ["What do the children play?", "מה הילדים משחקים?", ["Hockey", "Soccer", "Tennis", "Cards"], ["הוקי", "כדורגל", "טניס", "קלפים"], "נאמר 'children play hockey'."]],
    ),
    L(
      "When I was ten, I found a bird with a broken wing on the road. I took it home in a shoebox and fed it every day with a small spoon. After a month, it could fly again. I opened the window, and it did not leave at once. It sat on the sill for a minute, and then it was gone.",
      "כשהייתי בן עשר מצאתי ציפור עם כנף שבורה בכביש. לקחתי אותה הביתה בקופסת נעליים והאכלתי אותה כל יום בכפית קטנה. אחרי חודש היא יכלה לעוף שוב. פתחתי את החלון, והיא לא עזבה מיד. היא ישבה על אדן החלון דקה, ואז נעלמה.",
      [["How did he carry the bird?", "איך הוא נשא את הציפור?", ["In a shoebox", "In his hands", "In a bag", "In a cage"], ["בקופסת נעליים", "בידיים", "בתיק", "בכלוב"], "נאמר 'in a shoebox'."], ["What did the bird do after the window opened?", "מה הציפור עשתה אחרי שהחלון נפתח?", ["Sat for a minute, then left", "Left at once", "Stayed", "Fell asleep"], ["ישבה דקה ואז עזבה", "עזבה מיד", "נשארה", "נרדמה"], "נאמר 'sat on the sill for a minute'."]],
    ),
    L(
      "Today in history class we learned about the first people who traveled across the ocean. They used small boats and had no maps, only the stars to guide them. Many of them never came back. The teacher asked us what we would take with us if we left everything behind. I said that I would bring a book.",
      "היום בשיעור היסטוריה למדנו על האנשים הראשונים שחצו את האוקיינוס. הם השתמשו בסירות קטנות ולא היו להם מפות, רק הכוכבים שינחו אותם. הרבה מהם לא חזרו. המורה שאל אותנו מה היינו לוקחים איתנו אם היינו עוזבים הכול מאחור. אמרתי שהייתי מביא ספר.",
      [["What did the early travelers use to guide them?", "במה הנוסעים הראשונים השתמשו כדי להנחות אותם?", ["The stars", "Maps", "Compasses", "Radios"], ["הכוכבים", "מפות", "מצפנים", "רדיו"], "נאמר 'only the stars to guide them'."], ["What would the speaker bring?", "מה הדובר היה מביא?", ["A book", "Food", "A map", "A friend"], ["ספר", "אוכל", "מפה", "חבר"], "נאמר 'I would bring a book'."]],
    ),
    L(
      "In the forest near my house, there is a small stream. In summer, children play in the water, and in autumn, it fills with red leaves. I walk there every Sunday, and I always bring a bag to collect garbage that other people left behind. It takes only ten minutes, and the stream looks happier.",
      "ביער ליד הבית שלי יש נחל קטן. בקיץ ילדים משחקים במים, ובסתיו הוא מתמלא בעלים אדומים. אני הולך לשם כל יום ראשון ותמיד מביא שקית לאסוף אשפה שאחרים השאירו. זה לוקח רק עשר דקות, והנחל נראה שמח יותר.",
      [["When does he walk to the stream?", "מתי הוא הולך לנחל?", ["Every Sunday", "Every day", "In summer only", "Once a year"], ["כל יום ראשון", "כל יום", "רק בקיץ", "פעם בשנה"], "נאמר 'every Sunday'."], ["What does he collect?", "מה הוא אוסף?", ["Garbage", "Leaves", "Stones", "Fish"], ["אשפה", "עלים", "אבנים", "דגים"], "נאמר 'collect garbage'."]],
    ),
    L(
      "My grandfather was a fisherman. He woke up at three in the morning, sailed out alone and came back with fish for the whole village. He never learned to read, but he could read the sky better than anyone. He used to say that a red sky in the morning means a storm before night.",
      "סבא שלי היה דייג. הוא התעורר בשלוש בלילה, הפליג לבד וחזר עם דגים לכל הכפר. הוא מעולם לא למד לקרוא, אבל יכול היה לקרוא את השמיים טוב מכל אחד. הוא נהג להגיד ששמיים אדומים בבוקר פירושם סערה לפני הלילה.",
      [["What was the grandfather's job?", "מה הייתה העבודה של סבא?", ["Fisherman", "Farmer", "Teacher", "Driver"], ["דייג", "חקלאי", "מורה", "נהג"], "נאמר 'was a fisherman'."], ["What does a red morning sky mean?", "מה שמיים אדומים בבוקר אומרים?", ["A storm before night", "A sunny day", "Cold weather", "Good fishing"], ["סערה לפני הלילה", "יום שמשי", "מזג אוויר קר", "דיג טוב"], "נאמר 'a storm before night'."]],
    ),
    L(
      "This week, the museum has a special show about dinosaurs. There is a model of a skeleton that is twenty meters long, and children can touch a real tooth that is seventy million years old. The show is open every day, and the last admission is at four.",
      "השבוע במוזיאון יש תערוכה מיוחדת על דינוזאורים. יש דגם של שלד באורך עשרים מטר, וילדים יכולים לגעת בשן אמיתית בת שבעים מיליון שנה. התערוכה פתוחה כל יום, והכניסה האחרונה בארבע.",
      [["How long is the skeleton model?", "מה אורך דגם השלד?", ["Twenty meters", "Two meters", "Two hundred meters", "Ten meters"], ["עשרים מטר", "שני מטרים", "מאתיים מטר", "עשרה מטרים"], "נאמר 'twenty meters long'."], ["What can children touch?", "במה ילדים יכולים לגעת?", ["A real tooth", "A bone", "A model egg", "A picture"], ["שן אמיתית", "עצם", "דגם של ביצה", "תמונה"], "נאמר 'a real tooth'."]],
    ),
    L(
      "I did not believe in luck until last summer. I was walking by the river when I saw something shining in the mud. It was a gold ring. I took it to the police, and a week later, an old woman came to thank me. She said that her husband had given her the ring fifty years ago.",
      "לא האמנתי במזל עד הקיץ שעבר. הלכתי ליד הנהר כשראיתי משהו מבריק בבוץ. זו הייתה טבעת זהב. לקחתי אותה למשטרה, ושבוע אחר כך אישה זקנה באה להודות לי. היא אמרה שבעלה נתן לה את הטבעת לפני חמישים שנה.",
      [["What did he find?", "מה הוא מצא?", ["A gold ring", "A coin", "A watch", "A key"], ["טבעת זהב", "מטבע", "שעון", "מפתח"], "נאמר 'a gold ring'."], ["Who came to thank him?", "מי באה להודות לו?", ["An old woman", "A policeman", "A child", "A young man"], ["אישה זקנה", "שוטר", "ילד", "בחור צעיר"], "נאמר 'an old woman came to thank me'."]],
    ),
    L(
      "Honeybees can do something amazing: they tell each other where the flowers are by dancing. The direction of the dance shows where to fly, and the speed shows how far. Scientists studied this for decades before they understood it, and now they use it to learn how other animals communicate.",
      "דבורי דבש יכולות לעשות משהו מדהים: הן מספרות זו לזו בעזרת ריקוד איפה הפרחים. כיוון הריקוד מראה לאן לעוף, והמהירות מראה כמה רחוק. מדענים חקרו את זה עשרות שנים לפני שהבינו, ועכשיו הם משתמשים בזה כדי ללמוד איך חיות אחרות מתקשרות.",
      [["How do bees tell where flowers are?", "איך דבורים מספרות איפה הפרחים?", ["By dancing", "By singing", "By flying away", "By touching"], ["בריקוד", "בשירה", "בכך שהן עפות משם", "בנגיעה"], "נאמר 'by dancing'."], ["What does the speed show?", "מה המהירות מראה?", ["How far the flowers are", "How many flowers", "What color", "What time"], ["כמה רחוקים הפרחים", "כמה פרחים", "איזה צבע", "מה השעה"], "נאמר 'the speed shows how far'."]],
    ),
    L(
      "We went to a farm last weekend where children could milk a cow. My daughter was nervous at first, but the farmer showed her how, and she laughed when the milk came out. Then she drank a glass of it, still warm. She said that she would never again complain about milk.",
      "בסוף השבוע האחרון הלכנו לחווה שבה ילדים יכלו לחלוב פרה. הבת שלי הייתה לחוצה בהתחלה, אבל החקלאי הראה לה איך, והיא צחקה כשהחלב יצא. אחר כך היא שתתה כוס ממנו, עדיין חם. היא אמרה שלעולם לא תתלונן שוב על חלב.",
      [["What could the children do on the farm?", "מה הילדים יכלו לעשות בחווה?", ["Milk a cow", "Ride a horse", "Pick apples", "Feed chickens"], ["לחלוב פרה", "לרכב על סוס", "לקטוף תפוחים", "להאכיל תרנגולות"], "נאמר 'milk a cow'."], ["How was the milk?", "איך היה החלב?", ["Still warm", "Cold", "Sweet", "Sour"], ["עדיין חם", "קר", "מתוק", "חמוץ"], "נאמר 'still warm'."]],
    ),
    L(
      "I once spent a night on a boat in the middle of a lake. There was no wind, and the water was so still that the stars looked like they were above and below me at the same time. I did not take a single photo, because I knew that no picture could keep it.",
      "פעם ביליתי לילה על סירה באמצע אגם. לא הייתה רוח, והמים היו כל כך דוממים שהכוכבים נראו כאילו הם מעליי ומתחתיי באותו זמן. לא צילמתי אף תמונה, כי ידעתי שאף תמונה לא יכולה לשמור על זה.",
      [["Where did he spend the night?", "איפה הוא בילה את הלילה?", ["On a boat on a lake", "In a tent", "In a hotel", "At home"], ["על סירה באגם", "באוהל", "במלון", "בבית"], "נאמר 'on a boat in the middle of a lake'."], ["Why did he take no photo?", "למה הוא לא צילם?", ["No picture could keep it", "His phone broke", "It was dark", "He forgot"], ["אף תמונה לא יכולה לשמור על זה", "הטלפון נשבר", "היה חשוך", "הוא שכח"], "נאמר 'no picture could keep it'."]],
    ),
    L(
      "In some parts of the world, the weather is changing, and summers are getting hotter every year. Farmers plant their crops earlier, and cities plant more trees for shade. Experts say that small steps, like using less water, can help. Nobody can do everything, but everyone can do something.",
      "בחלקים מסוימים של העולם מזג האוויר משתנה, והקיצים חמים יותר מדי שנה. חקלאים שותלים את היבולים מוקדם יותר, וערים שותלות יותר עצים לצל. מומחים אומרים שצעדים קטנים, כמו שימוש בפחות מים, יכולים לעזור. אף אחד לא יכול לעשות הכול, אבל כל אחד יכול לעשות משהו.",
      [["What are summers like?", "איך הקיצים?", ["Hotter every year", "Colder", "Shorter", "Rainier"], ["חמים יותר בכל שנה", "קרים יותר", "קצרים יותר", "גשומים יותר"], "נאמר 'hotter every year'."], ["What do cities plant?", "מה ערים שותלות?", ["More trees", "More grass", "More flowers", "More crops"], ["יותר עצים", "יותר דשא", "יותר פרחים", "יותר יבולים"], "נאמר 'plant more trees for shade'."]],
    ),
    L(
      "My neighbor has a parrot that can say about fifty words. The strangest thing is that it imitates the sound of the phone, so that every time it rings, I run to answer it, and nobody is there. My neighbor laughs and says that the parrot is the funniest member of the family.",
      "לשכן שלי יש תוכי שיכול להגיד בערך חמישים מילים. הדבר המוזר ביותר הוא שהוא מחקה את צליל הטלפון, כך שבכל פעם שהוא מצלצל אני רץ לענות ואין שם אף אחד. השכן שלי צוחק ואומר שהתוכי הוא החבר המצחיק ביותר במשפחה.",
      [["How many words can the parrot say?", "כמה מילים התוכי יכול להגיד?", ["About fifty", "About five", "About five hundred", "One"], ["בערך חמישים", "בערך חמש", "בערך חמש מאות", "אחת"], "נאמר 'about fifty words'."], ["What sound does it imitate?", "איזה צליל הוא מחקה?", ["The phone", "A door", "A dog", "A car"], ["הטלפון", "דלת", "כלב", "מכונית"], "נאמר 'imitates the sound of the phone'."]],
    ),
    L(
      "The Great Wall of China is more than two thousand years old. It was built to protect the country from enemies, and huge numbers of workers spent centuries building it. Today, millions of tourists walk on it, and from a plane, you can see how it follows the hills like a long, quiet snake.",
      "החומה הגדולה של סין בת יותר מאלפיים שנה. היא נבנתה כדי להגן על המדינה מאויבים, והמוני פועלים עבדו על בנייתה במשך מאות שנים. היום מיליוני תיירים הולכים עליה, ומהמטוס אפשר לראות איך היא מתפתלת לאורך הגבעות כמו נחש ארוך ושקט.",
      [["Why was the wall built?", "למה החומה נבנתה?", ["To protect from enemies", "For tourists", "For trade", "For water"], ["כדי להגן מפני אויבים", "לתיירים", "למסחר", "למים"], "נאמר 'to protect the country from enemies'."], ["What does the wall look like from a plane?", "איך החומה נראית מהמטוס?", ["Like a long snake", "Like a river", "Like a road", "Like a line"], ["כמו נחש ארוך", "כמו נהר", "כמו כביש", "כמו קו"], "נאמר 'like a long, quiet snake'."]],
    ),
    L(
      "When we moved to the countryside, I could not sleep because it was too quiet. In the city, I was used to cars and voices. After a week, I started to hear things I had never heard: crickets, wind in the trees and a distant dog. Now I cannot sleep when I visit the city.",
      "כשעברנו לכפר לא יכולתי לישון כי היה שקט מדי. בעיר הייתי רגיל למכוניות ולקולות. אחרי שבוע התחלתי לשמוע דברים שמעולם לא שמעתי: צרצרים, רוח בעצים וכלב רחוק. עכשיו אני לא יכול לישון כשאני מבקר בעיר.",
      [["Why could he not sleep in the countryside?", "למה הוא לא יכול היה לישון בכפר?", ["It was too quiet", "It was too loud", "It was cold", "It was dark"], ["היה שקט מדי", "היה רועש מדי", "היה קר", "היה חשוך"], "נאמר 'it was too quiet'."], ["What can he not do now in the city?", "מה הוא לא יכול לעשות עכשיו בעיר?", ["Sleep", "Walk", "Talk", "Eat"], ["לישון", "ללכת", "לדבר", "לאכול"], "נאמר 'I cannot sleep when I visit the city'."]],
    ),
    L(
      "I remember a day when it rained so hard that the school sent us home early. My brother and I ran through the streets, laughing, and jumped into every puddle. My mother was angry when we arrived, but then she saw our faces and started to laugh, too. She made us hot chocolate.",
      "אני זוכר יום שבו ירד גשם כל כך חזק שבית הספר שלח אותנו הביתה מוקדם. אחי ואני רצנו ברחובות, צחקנו וקפצנו לכל שלולית. אמא שלי כעסה כשהגענו, אבל אז ראתה את הפנים שלנו והתחילה לצחוק גם. היא הכינה לנו שוקו חם.",
      [["Why did the school send them home?", "למה בית הספר שלח אותם הביתה?", ["It rained very hard", "It was a holiday", "A teacher was sick", "There was a fire"], ["ירד גשם חזק מאוד", "זה היה חג", "מורה הייתה חולה", "הייתה שריפה"], "נאמר 'rained so hard'."], ["What did the mother make?", "מה אמא הכינה?", ["Hot chocolate", "Soup", "Tea", "Cake"], ["שוקו חם", "מרק", "תה", "עוגה"], "נאמר 'hot chocolate'."]],
    ),
    L(
      "The old windmill on the hill used to grind wheat for the whole village. Today it does not work, but the villagers keep it in good condition. On the first Sunday of every month, they open it to visitors, and an old miller tells stories about the days when bread was made from local wheat.",
      "טחנת הרוח הישנה על הגבעה נהגה לטחון חיטה לכל הכפר. היום היא לא עובדת, אבל תושבי הכפר שומרים אותה במצב טוב. ביום ראשון הראשון של כל חודש הם פותחים אותה למבקרים, וטוחן זקן מספר סיפורים על הימים שבהם הלחם נעשה מחיטה מקומית.",
      [["What did the windmill grind?", "מה טחנת הרוח טחנה?", ["Wheat", "Rice", "Coffee", "Corn"], ["חיטה", "אורז", "קפה", "תירס"], "נאמר 'grind wheat'."], ["When do they open it?", "מתי הם פותחים אותה?", ["First Sunday of every month", "Every day", "Only in summer", "Never"], ["יום ראשון הראשון בכל חודש", "כל יום", "רק בקיץ", "אף פעם"], "נאמר 'first Sunday of every month'."]],
    ),
    L(
      "I discovered that I love to watch the clouds. On a lazy afternoon, I lie on the grass and look for shapes. Sometimes I see a dragon, sometimes a ship and sometimes a face that looks like my uncle. It costs nothing, takes no effort and makes the afternoon feel like a gift.",
      "גיליתי שאני אוהב לצפות בעננים. באחר צהריים עצלן אני שוכב על הדשא ומחפש צורות. לפעמים אני רואה דרקון, לפעמים ספינה ולפעמים פנים שנראות כמו הדוד שלי. זה לא עולה כלום, לא דורש מאמץ והופך את אחר הצהריים למתנה.",
      [["What does he do on lazy afternoons?", "מה הוא עושה באחר צהריים עצלן?", ["Watches clouds", "Reads", "Sleeps", "Cooks"], ["צופה בעננים", "קורא", "ישן", "מבשל"], "נאמר 'look for shapes'."], ["What face does he sometimes see?", "אילו פנים הוא רואה לפעמים?", ["His uncle's", "His mother's", "A friend's", "A king's"], ["של הדוד שלו", "של אמו", "של חבר", "של מלך"], "נאמר 'like my uncle'."]],
    ),
    L(
      "My father taught me to recognize the trees in the forest by their leaves. The oak has wide leaves with round edges, the birch has small, thin ones and the pine has needles. On every walk, he asked me to name five trees. Now I do the same with my own daughter.",
      "אבא שלי לימד אותי לזהות עצים ביער לפי העלים שלהם. לאלון יש עלים רחבים עם קצוות עגולים, לליבנה יש קטנים ודקים ולאורן יש מחטים. בכל הליכה הוא ביקש שאגיד שמות של חמישה עצים. עכשיו אני עושה אותו דבר עם הבת שלי.",
      [["How did his father teach him?", "איך אביו לימד אותו?", ["By the leaves", "By the bark", "By the fruit", "By books"], ["לפי העלים", "לפי הקליפה", "לפי הפרי", "מספרים"], "נאמר 'by their leaves'."], ["What does he do now?", "מה הוא עושה עכשיו?", ["Teaches his daughter", "Cuts trees", "Plants trees", "Forgets"], ["מלמד את בתו", "כורת עצים", "נוטע עצים", "שוכח"], "נאמר 'the same with my own daughter'."]],
    ),
    L(
      "Scientists have discovered that plants can communicate with each other. When insects attack one plant, it sends a chemical signal through the air, and the plants around it begin to prepare their defense. Nobody talks, but the forest seems to be having a quiet conversation.",
      "מדענים גילו שצמחים יכולים לתקשר זה עם זה. כשחרקים תוקפים צמח אחד, הוא שולח אות כימי באוויר, והצמחים סביבו מתחילים להתכונן להגנה. אף אחד לא מדבר, אבל נראה שהיער מנהל שיחה שקטה.",
      [["How do plants communicate?", "איך צמחים מתקשרים?", ["With a chemical signal in the air", "With sounds", "With light", "With roots only"], ["באות כימי באוויר", "בקולות", "באור", "רק בשורשים"], "נאמר 'a chemical signal through the air'."], ["What do the other plants do?", "מה הצמחים האחרים עושים?", ["Prepare their defense", "Die", "Grow faster", "Ignore it"], ["מתכוננים להגנה", "מתים", "גדלים מהר יותר", "מתעלמים"], "נאמר 'prepare their defense'."]],
    ),
    L(
      "When we arrived at the lake, the water was too cold to swim. My friends stayed on the beach, but I decided to try. I jumped in, screamed, and came out in ten seconds. Everyone laughed, and I realized that the memory of those ten seconds would stay with me longer than a whole day of sunbathing.",
      "כשהגענו לאגם, המים היו קרים מדי לשחייה. החברים שלי נשארו בחוף, אבל אני החלטתי לנסות. קפצתי פנימה, צרחתי ויצאתי תוך עשר שניות. כולם צחקו, והבנתי שהזיכרון של עשר השניות האלה יישאר איתי יותר מיום שלם של התחממות בשמש.",
      [["How long was he in the water?", "כמה זמן הוא היה במים?", ["Ten seconds", "Ten minutes", "An hour", "One second"], ["עשר שניות", "עשר דקות", "שעה", "שנייה"], "נאמר 'came out in ten seconds'."], ["What did his friends do?", "מה החברים שלו עשו?", ["Stayed on the beach", "Swam", "Left", "Took photos"], ["נשארו בחוף", "שחו", "עזבו", "צילמו"], "נאמר 'stayed on the beach'."]],
    ),
    L(
      "Long ago, many people believed that the Earth was flat. Then thinkers in ancient Greece found signs that it is round. Many years later, a few brave explorers proved it by sailing all the way around it. It is a good reminder that old ideas are sometimes wrong.",
      "לפני שנים רבות אנשים רבים האמינו שכדור הארץ שטוח. אחר כך הוגים ביוון העתיקה מצאו סימנים לכך שהוא עגול. שנים רבות לאחר מכן כמה חוקרים אמיצים הוכיחו זאת בכך שהפליגו מסביב לו. זו תזכורת טובה שרעיונות ישנים לפעמים שגויים.",
      [["What did many people believe long ago, before the Greek thinkers?", "במה האמינו אנשים רבים לפני שנים רבות, לפני ההוגים היוונים?", ["That the Earth was flat", "That the Earth was round", "That the sun was cold", "That the sea was small"], ["שכדור הארץ שטוח", "שכדור הארץ עגול", "שהשמש קרה", "שהים קטן"], "נאמר 'the Earth was flat'."], ["How did explorers prove it was round?", "איך חוקרים הוכיחו שהוא עגול?", ["By sailing around it", "By flying", "By drawing", "By talking"], ["בהפלגה סביבו", "בטיסה", "בציור", "בדיבור"], "נאמר 'by sailing all the way around it'."]],
    ),
    L(
      "A new park opened in our city, and it has a garden only for butterflies. The plants were chosen to attract them, and a small sign gives the name of each kind. On a sunny afternoon, hundreds of colorful butterflies fill the air. Children walk quietly, because they do not want to scare them.",
      "פארק חדש נפתח בעיר שלנו, ויש בו גינה רק לפרפרים. הצמחים נבחרו כדי למשוך אותם, ושלט קטן מציין את השם של כל סוג. באחר צהריים שמשי מאות פרפרים צבעוניים ממלאים את האוויר. ילדים הולכים בשקט, כי הם לא רוצים להפחיד אותם.",
      [["What is special about the garden?", "מה מיוחד בגינה?", ["It is only for butterflies", "It is very big", "It is free", "It has a lake"], ["היא רק לפרפרים", "היא גדולה מאוד", "היא בחינם", "יש בה אגם"], "נאמר 'a garden only for butterflies'."], ["How do the children walk?", "איך הילדים הולכים?", ["Quietly", "Fast", "Noisily", "In groups"], ["בשקט", "מהר", "ברעש", "בקבוצות"], "נאמר 'Children walk quietly'."]],
    ),
    L(
      "My uncle, a farmer, always says that you can tell the weather by looking at the animals. When the cows lie down, rain is coming. When the swallows fly low, a storm is near. I laughed at him for years, but I have to admit that he is right more often than the forecast.",
      "הדוד שלי, חקלאי, תמיד אומר שאפשר לדעת את מזג האוויר על ידי התבוננות בחיות. כשהפרות שוכבות, גשם בדרך. כשהסנוניות עפות נמוך, סערה קרובה. צחקתי עליו שנים, אבל אני חייב להודות שהוא צודק לעיתים קרובות יותר מהתחזית.",
      [["What does it mean when cows lie down?", "מה זה אומר כשפרות שוכבות?", ["Rain is coming", "A storm is near", "It is hot", "It is night"], ["גשם בדרך", "סערה קרובה", "חם", "לילה"], "נאמר 'When the cows lie down, rain is coming'."], ["How does the writer feel about his uncle now?", "איך הכותב מרגיש לגבי דודו עכשיו?", ["He admits he is often right", "He still laughs", "He is angry", "He ignores him"], ["הוא מודה שהוא צודק לעיתים קרובות", "הוא עדיין צוחק", "הוא כועס", "הוא מתעלם"], "נאמר 'he is right more often than the forecast'."]],
    ),
    L(
      "The northern lights are a natural show of green and purple light that appears in the sky in cold countries. They happen when particles from the sun meet the air high above the Earth. People travel thousands of kilometers to see them, and many of them say that it is the most beautiful thing they have ever seen.",
      "הזוהר הצפוני הוא מופע טבעי של אור ירוק וסגול שמופיע בשמיים במדינות קרות. הוא קורה כשחלקיקים מהשמש פוגשים את האוויר גבוה מעל כדור הארץ. אנשים נוסעים אלפי קילומטרים כדי לראות אותו, ורבים מהם אומרים שזה הדבר היפה ביותר שראו.",
      [["What colors are the northern lights?", "מה צבעי הזוהר הצפוני?", ["Green and purple", "Red and blue", "White", "Yellow"], ["ירוק וסגול", "אדום וכחול", "לבן", "צהוב"], "נאמר 'green and purple light'."], ["How far do people travel to see them?", "כמה רחוק אנשים נוסעים כדי לראות אותו?", ["Thousands of kilometers", "Only a few meters", "Not at all", "Just across the street"], ["אלפי קילומטרים", "רק כמה מטרים", "בכלל לא", "רק מעבר לרחוב"], "נאמר 'travel thousands of kilometers to see them'."]],
    ),
    L(
      "As a child, I was afraid of the dark. My grandmother gave me a small flashlight and told me that every dark place is only a room without light. I started to explore my room at night. By the end of the week, I was not afraid anymore. I still keep that flashlight in my drawer.",
      "כילד פחדתי מהחושך. סבתא שלי נתנה לי פנס קטן ואמרה לי שכל מקום חשוך הוא רק חדר בלי אור. התחלתי לחקור את החדר שלי בלילה. עד סוף השבוע כבר לא פחדתי. אני עדיין שומר את הפנס הזה במגירה.",
      [["What was he afraid of?", "ממה הוא פחד?", ["The dark", "Dogs", "Water", "Heights"], ["החושך", "כלבים", "מים", "גבהים"], "נאמר 'afraid of the dark'."], ["What did the grandmother give him?", "מה סבתא נתנה לו?", ["A flashlight", "A lamp", "A candle", "A book"], ["פנס", "מנורה", "נר", "ספר"], "נאמר 'a small flashlight'."]],
    ),
    L(
      "On the island where I grew up, there are no cars. People walk, ride bicycles or use small carts pulled by horses. Everything is slower, and everybody knows everybody. When I moved to the city, I missed the sound of horses' feet on the stones more than I missed my family.",
      "באי שבו גדלתי אין מכוניות. אנשים הולכים, רוכבים על אופניים או משתמשים בעגלות קטנות שסוסים מושכים. הכול איטי יותר וכולם מכירים את כולם. כשעברתי לעיר, התגעגעתי לקול רגלי הסוסים על האבנים יותר משהתגעגעתי למשפחה שלי.",
      [["What is missing on the island?", "מה חסר באי?", ["Cars", "Horses", "People", "Bikes"], ["מכוניות", "סוסים", "אנשים", "אופניים"], "נאמר 'there are no cars'."], ["What did he miss in the city?", "למה הוא התגעגע בעיר?", ["The sound of horses' feet", "His friends", "The sea", "The food"], ["לקול רגלי הסוסים", "לחברים", "לים", "לאוכל"], "נאמר 'the sound of horses' feet on the stones'."]],
    ),
  ],
};
