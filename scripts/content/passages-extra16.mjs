// Round 16 of additional Reading and Listening content — A2, batch 2.
//
// Fills the A2 course: with round 15 and the earlier rounds there are now 215
// hand-written readings and 215 listenings, one per learning day of the 215-day
// course, so an A2 learner no longer falls back to the generated word-of-the-day
// text. Same shape as round 15: fully bilingual (`textHe` / `transcriptHe`,
// `questionHe` + `optionsHe`), two questions per item with the right answer first
// (the generator shuffles the options), every explanation quoting the text.
// Themes alternate day by day: school, home and family, town and services, travel,
// health and sport, nature and hobbies. Written mostly from the A1 and A2 word
// cards so the app's vocabulary gate lets each item through;
// `node scripts/check-curated.mjs A2` verifies that. Topics are tracked in
// docs/CONTENT-TOPICS.md.

const R = (title, text, textHe, glossary, questions) => ({ title, text, textHe, glossary, questions });
const g = (word, partOfSpeech, definition, example, translation) => ({ word, partOfSpeech, definition, example, translation });
const q = (question, questionHe, options, optionsHe, correctIndex, explanation) => ({ question, questionHe, options, optionsHe, correctIndex, explanation });
const L = (transcript, transcriptHe, questions) => ({ transcript, transcriptHe, questions });

// --- READING ---------------------------------------------------------------
export const MORE_READINGS16 = {
  A2: [
    R(
      "The Forgotten Homework (שיעורי הבית שנשכחו)",
      "Yesterday I did all my math homework, but this morning I left it on the kitchen table. In class the teacher asked for our notebooks, and my face went red. I told her the truth. She was kind and said I could bring it tomorrow. Now I always put my notebook in my bag in the evening, not in the morning.",
      "אתמול עשיתי את כל שיעורי הבית בחשבון, אבל הבוקר השארתי אותם על שולחן המטבח. בשיעור המורה ביקשה את המחברות שלנו, והפנים שלי האדימו. אמרתי לה את האמת. היא הייתה נחמדה ואמרה שאני יכול להביא אותם מחר. עכשיו אני תמיד שם את המחברת בתיק בערב, לא בבוקר.",
      [
        g("truth", "noun", "מה שקרה באמת", "I told her the truth.", "אמת"),
        g("notebook", "noun", "ספר עם דפים ריקים לכתיבה", "I put my notebook in my bag.", "מחברת"),
        g("kind", "adjective", "נחמד וטוב לב", "The teacher was kind.", "נחמד"),
      ],
      [
        q("Where did the writer leave the homework?", "איפה הכותב השאיר את שיעורי הבית?", ["On the kitchen table","In the classroom","On the bus","At a friend's house"], ["על שולחן המטבח","בכיתה","באוטובוס","בבית של חבר"], 0, "כתוב 'I left it on the kitchen table'."),
        q("What does the writer do now?", "מה הכותב עושה עכשיו?", ["He puts the notebook in his bag in the evening","He does his homework in the morning","He leaves the notebook at school","He asks the teacher for more time"], ["שם את המחברת בתיק בערב","עושה את שיעורי הבית בבוקר","משאיר את המחברת בבית הספר","מבקש מהמורה עוד זמן"], 0, "כתוב 'Now I always put my notebook in my bag in the evening'."),
      ],
    ),
    R(
      "Our New Dog (הכלב החדש שלנו)",
      "Last week we finally got a dog. We found him at a home for animals near our town. He is small and brown, and he loves to play with socks. My parents agreed to the dog, but they made some rules. I walk him every morning before school, and my sister feeds him in the evening. On Friday we all wash him together in the garden.",
      "בשבוע שעבר סוף סוף קיבלנו כלב. מצאנו אותו במקלט לבעלי חיים ליד העיר שלנו. הוא קטן וחום, והוא אוהב לשחק עם גרביים. ההורים שלי הסכימו לכלב, אבל הם קבעו כמה כללים. אני מוציא אותו לטיול כל בוקר לפני בית הספר, ואחותי מאכילה אותו בערב. ביום שישי כולנו רוחצים אותו יחד בגינה.",
      [
        g("finally", "adverb", "אחרי זמן ארוך", "We finally got a dog.", "סוף סוף"),
        g("agree", "verb", "להגיד כן לרעיון", "My parents agreed to the dog.", "להסכים"),
        g("rule", "noun", "מה שמותר ומה שאסור", "They made some rules.", "כלל"),
      ],
      [
        q("Who feeds the dog in the evening?", "מי מאכיל את הכלב בערב?", ["The writer's sister","The writer's mother","The writer","Nobody"], ["האחות של הכותב","האמא של הכותב","הכותב","אף אחד"], 0, "כתוב 'my sister feeds him in the evening'."),
        q("What does the dog love to play with?", "עם מה הכלב אוהב לשחק?", ["Socks","Balls","Cats","Shoes"], ["גרביים","כדורים","חתולים","נעליים"], 0, "כתוב 'he loves to play with socks'."),
      ],
    ),
    R(
      "A Package for Grandma (חבילה לסבתא)",
      "Yesterday I went to the post office with a package for my grandmother in London. I took a number and waited for twenty minutes. The woman at the window put the box on a scale and told me the price. It was more money than I thought, but that was OK. Grandma will get her birthday present next week.",
      "אתמול הלכתי לסניף הדואר עם חבילה לסבתא שלי בלונדון. לקחתי מספר וחיכיתי עשרים דקות. האישה בחלון שמה את הקופסה על משקל ואמרה לי את המחיר. זה היה יותר כסף ממה שחשבתי, אבל זה היה בסדר. סבתא תקבל את מתנת יום ההולדת שלה בשבוע הבא.",
      [
        g("package", "noun", "קופסה ששולחים בדואר", "I sent a package to my grandmother.", "חבילה"),
        g("scale", "noun", "מכשיר לשקול דברים", "She put the box on the scale.", "משקל"),
      ],
      [
        q("How long did the writer wait?", "כמה זמן הכותב חיכה?", ["Twenty minutes","Two hours","Five minutes","One hour"], ["עשרים דקות","שעתיים","חמש דקות","שעה"], 0, "כתוב 'waited for twenty minutes'."),
        q("What is in the package?", "מה יש בחבילה?", ["A birthday present","Some books for school","Old clothes","Letters from friends"], ["מתנת יום הולדת","ספרים לבית הספר","בגדים ישנים","מכתבים מחברים"], 0, "כתוב 'her birthday present'."),
      ],
    ),
    R(
      "My First Flight (הטיסה הראשונה שלי)",
      "Last month I flew for the first time. I was a bit afraid when the airplane went up, but then I looked out of the window. The houses and cars were very small, and the sea was bright blue. The flight to Greece took two hours. They gave us a sandwich and a juice. Now I want to fly again.",
      "בחודש שעבר טסתי בפעם הראשונה. קצת פחדתי כשהמטוס עלה למעלה, אבל אז הסתכלתי מהחלון. הבתים והמכוניות היו קטנים מאוד, והים היה כחול עז. הטיסה ליוון נמשכה שעתיים. נתנו לנו כריך ומיץ. עכשיו אני רוצה לטוס שוב.",
      [
        g("flight", "noun", "נסיעה במטוס", "The flight took two hours.", "טיסה"),
        g("afraid", "adjective", "מרגיש פחד", "I was afraid at first.", "מפחד"),
      ],
      [
        q("How long was the flight?", "כמה זמן נמשכה הטיסה?", ["Two hours","One hour","Five hours","Ten minutes"], ["שעתיים","שעה אחת","חמש שעות","עשר דקות"], 0, "כתוב 'The flight to Greece took two hours'."),
        q("How does the writer feel about flying now?", "מה הכותב מרגיש עכשיו לגבי טיסות?", ["He wants to fly again","He never wants to fly again","He is still very afraid","He prefers the train"], ["הוא רוצה לטוס שוב","הוא לא רוצה לטוס אף פעם","הוא עדיין מפחד מאוד","הוא מעדיף את הרכבת"], 0, "כתוב 'Now I want to fly again'."),
      ],
    ),
    R(
      "A Broken Arm (יד שבורה)",
      "Last Tuesday I played soccer with my friends after school. I ran fast to get the ball, but I fell and hurt my arm. It was very painful. My dad took me to the hospital, and the doctor said my arm was broken. Now I have to wear a cast for six weeks. I can't play soccer, but my friends write funny notes on my cast.",
      "ביום שלישי שעבר שיחקתי כדורגל עם החברים שלי אחרי בית הספר. רצתי מהר כדי להגיע לכדור, אבל נפלתי ונפגעתי ביד. זה כאב מאוד. אבא שלי לקח אותי לבית החולים, והרופא אמר שהיד שלי שבורה. עכשיו אני צריך להיות עם גבס שישה שבועות. אני לא יכול לשחק כדורגל, אבל החברים שלי כותבים דברים מצחיקים על הגבס שלי.",
      [
        g("cast", "noun", "כיסוי קשה שמחזיק יד או רגל שבורה", "I have to wear a cast for six weeks.", "גבס"),
        g("painful", "adjective", "שגורם לכאב", "My arm was very painful.", "כואב"),
        g("fall", "verb", "לרדת פתאום לרצפה", "I fell and hurt my arm.", "ליפול"),
      ],
      [
        q("How did the writer hurt his arm?", "איך הכותב נפגע ביד?", ["He fell during a soccer game","He fell off his bike","A dog hurt him","He fell at home"], ["הוא נפל בזמן משחק כדורגל","הוא נפל מהאופניים","כלב פגע בו","הוא נפל בבית"], 0, "כתוב 'I played soccer' וגם 'I fell and hurt my arm'."),
        q("How long does he have to wear the cast?", "כמה זמן הוא צריך להיות עם הגבס?", ["Six weeks","Six days","Two weeks","One year"], ["שישה שבועות","שישה ימים","שבועיים","שנה"], 0, "כתוב 'wear a cast for six weeks'."),
      ],
    ),
    R(
      "The First Rain (הגשם הראשון)",
      "Last night the first rain of the year came. I woke up at two o'clock because of the noise on the window. In the morning the whole street smelled fresh and clean, and the dust was gone from the cars. My little brother ran outside in his boots and jumped in every puddle. Autumn is finally here!",
      "אתמול בלילה הגיע הגשם הראשון של השנה. התעוררתי בשתיים בגלל הרעש על החלון. בבוקר כל הרחוב הריח רענן ונקי, והאבק נעלם מהמכוניות. אחי הקטן רץ החוצה במגפיים וקפץ בכל שלולית. הסתיו סוף סוף כאן!",
      [
        g("puddle", "noun", "מים שנשארים על הקרקע אחרי גשם", "He jumped in every puddle.", "שלולית"),
        g("dust", "noun", "לכלוך יבש וקל", "The dust was gone from the cars.", "אבק"),
        g("autumn", "noun", "העונה שאחרי הקיץ", "Autumn is finally here.", "סתיו"),
      ],
      [
        q("Why did the writer wake up at night?", "למה הכותב התעורר בלילה?", ["Because of the noise of the rain","Because of a bad dream","Because the phone rang","Because his brother cried"], ["בגלל הרעש של הגשם","בגלל חלום רע","כי הטלפון צלצל","כי אחיו בכה"], 0, "כתוב 'I woke up at two o'clock because of the noise on the window'."),
        q("What did the little brother do?", "מה האח הקטן עשה?", ["He jumped in the puddles","He stayed in bed","He washed the car","He cleaned his boots"], ["קפץ בשלוליות","נשאר במיטה","שטף את המכונית","ניקה את המגפיים"], 0, "כתוב 'jumped in every puddle'."),
      ],
    ),
    R(
      "The Chess Club (חוג השחמט)",
      "After school on Mondays I go to the chess club. When I started in September, I lost every game. Our teacher showed us how to think carefully before each move. Last week I played against an older boy, and I won for the first time! Now I want to play in the city competition in the spring.",
      "אחרי בית הספר בימי שני אני הולך לחוג השחמט. כשהתחלתי בספטמבר, הפסדתי בכל משחק. המורה שלנו הראה לנו איך לחשוב היטב לפני כל צעד. בשבוע שעבר שיחקתי נגד ילד גדול ממני, וניצחתי בפעם הראשונה! עכשיו אני רוצה לשחק בתחרות העירונית באביב.",
      [
        g("move", "noun", "צעד אחד במשחק", "Think before each move.", "צעד, מהלך"),
        g("competition", "noun", "אירוע שבו מנסים לנצח", "I want to play in the competition.", "תחרות"),
      ],
      [
        q("When does the writer go to the chess club?", "מתי הכותב הולך לחוג השחמט?", ["On Mondays after school","On Tuesday mornings","On Saturdays","Every evening"], ["בימי שני אחרי בית הספר","בימי שלישי בבוקר","בשבתות","בכל ערב"], 0, "כתוב 'After school on Mondays'."),
        q("What happened last week?", "מה קרה בשבוע שעבר?", ["The writer won a game for the first time","The writer lost every game","The writer stopped going to the club","The teacher was ill"], ["הכותב ניצח במשחק בפעם הראשונה","הכותב הפסיד בכל המשחקים","הכותב הפסיק ללכת לחוג","המורה היה חולה"], 0, "כתוב 'I won for the first time'."),
      ],
    ),
    R(
      "The Chore Chart (לוח המטלות)",
      "Our house was always messy, so my mom made a chart and put it on the fridge. Every child has two jobs each week. This week I have to take out the garbage and clean the bathroom sink. My brother has to wash the dishes and water the plants. If we do all our jobs, we can choose the movie on Saturday night.",
      "הבית שלנו תמיד היה מבולגן, אז אמא שלי הכינה טבלה ושמה אותה על המקרר. לכל ילד יש שתי מטלות בכל שבוע. השבוע אני צריך להוציא את הזבל ולנקות את הכיור באמבטיה. אחי צריך לשטוף את הכלים ולהשקות את הצמחים. אם נעשה את כל המטלות, נוכל לבחור את הסרט במוצאי שבת.",
      [
        g("messy", "adjective", "לא מסודר", "My room is messy.", "מבולגן"),
        g("chart", "noun", "דף עם שורות וטורים", "Mom put a chart on the fridge.", "טבלה"),
        g("sink", "noun", "המקום שבו שוטפים ידיים או כלים", "I clean the bathroom sink.", "כיור"),
      ],
      [
        q("Where did Mom put the chart?", "איפה אמא שמה את הטבלה?", ["On the fridge","On the front door","In the bathroom","On the TV"], ["על המקרר","על הדלת הראשית","באמבטיה","על הטלוויזיה"], 0, "כתוב 'put it on the fridge'."),
        q("What happens if the children do all their jobs?", "מה קורה אם הילדים עושים את כל המטלות?", ["They can choose the movie on Saturday","They get a new phone","They can sleep late every day","They get a lot of money"], ["הם יכולים לבחור את הסרט בשבת","הם מקבלים טלפון חדש","הם יכולים לישון עד מאוחר כל יום","הם מקבלים הרבה כסף"], 0, "כתוב 'we can choose the movie on Saturday night'."),
      ],
    ),
    R(
      "Story Time at the Library (שעת סיפור בספרייה)",
      "Notice: Story time for children is back! Every Tuesday at four o'clock, one of our librarians reads a book to children aged three to seven. After the story, the children can draw a picture about it. Parents must stay in the library during story time. It is free, and you do not need to reserve a spot.",
      "הודעה: שעת הסיפור לילדים חוזרת! בכל יום שלישי בארבע, אחת הספרניות שלנו קוראת ספר לילדים בגילאי שלוש עד שבע. אחרי הסיפור הילדים יכולים לצייר ציור עליו. ההורים חייבים להישאר בספרייה בזמן שעת הסיפור. זה בחינם, ולא צריך להזמין מקום.",
      [
        g("notice", "noun", "הודעה כתובה לכולם", "I read the notice on the door.", "הודעה"),
        g("librarian", "noun", "מי שעובד בספרייה", "The librarian reads a book to the children.", "ספרן"),
      ],
      [
        q("When is story time?", "מתי שעת הסיפור?", ["Every Tuesday at four","Every Friday morning","Every day at noon","Every Sunday at six"], ["בכל יום שלישי בארבע","בכל יום שישי בבוקר","כל יום בצהריים","בכל יום ראשון בשש"], 0, "כתוב 'Every Tuesday at four o'clock'."),
        q("What must parents do?", "מה ההורים חייבים לעשות?", ["Stay in the library","Pay at the door","Bring a book","Read a story"], ["להישאר בספרייה","לשלם בכניסה","להביא ספר","לקרוא סיפור"], 0, "כתוב 'Parents must stay in the library'."),
      ],
    ),
    R(
      "Stars over the Desert (כוכבים מעל המדבר)",
      "On Thursday night my class slept in tents in the desert. In the evening we cooked dinner on a fire and sang songs. It was very cold, so I wore two sweaters and a hat. Before we went to sleep, our guide turned off all the lights. We sat on the sand and looked at the sky. I have never seen so many stars.",
      "ביום חמישי בלילה הכיתה שלי ישנה באוהלים במדבר. בערב בישלנו ארוחת ערב על מדורה ושרנו שירים. היה קר מאוד, אז לבשתי שני סוודרים וכובע. לפני שהלכנו לישון, המדריך שלנו כיבה את כל האורות. ישבנו על החול והסתכלנו בשמיים. אף פעם לא ראיתי כל כך הרבה כוכבים.",
      [
        g("tent", "noun", "בית קטן מבד לטיולים", "We slept in a tent.", "אוהל"),
        g("desert", "noun", "מקום חם ויבש עם הרבה חול", "The desert is very dry.", "מדבר"),
        g("guide", "noun", "מי שמוביל קבוצה בטיול", "Our guide knows the way.", "מדריך"),
      ],
      [
        q("Why did the writer wear two sweaters?", "למה הכותב לבש שני סוודרים?", ["It was very cold","It was raining","He had no jacket","The guide asked him to"], ["היה קר מאוד","ירד גשם","לא היה לו מעיל","המדריך ביקש ממנו"], 0, "כתוב 'It was very cold, so I wore two sweaters'."),
        q("What did the class do after the guide turned off the lights?", "מה עשתה הכיתה אחרי שהמדריך כיבה את האורות?", ["They looked at the stars","They cooked dinner","They went home","They played soccer"], ["הם הסתכלו בכוכבים","הם בישלו ארוחת ערב","הם הלכו הביתה","הם שיחקו כדורגל"], 0, "כתוב 'We sat on the sand and looked at the sky'."),
      ],
    ),
    R(
      "Breakfast Every Day (ארוחת בוקר כל יום)",
      "For a long time I never ate breakfast. I was always in a hurry, and I only drank a cup of coffee. At ten o'clock I felt hungry and tired, so I ate cookies. Now I get up fifteen minutes earlier. I eat yogurt with fruit or an egg with bread. I have more energy, and I don't need the cookies anymore.",
      "במשך זמן רב אף פעם לא אכלתי ארוחת בוקר. תמיד מיהרתי, ורק שתיתי כוס קפה. בעשר הרגשתי רעב ועייף, אז אכלתי עוגיות. עכשיו אני קם רבע שעה מוקדם יותר. אני אוכל יוגורט עם פרי או ביצה עם לחם. יש לי יותר אנרגיה, ואני כבר לא צריך את העוגיות.",
      [
        g("hurry", "noun", "מצב שבו ממהרים", "I was always in a hurry.", "חיפזון"),
        g("energy", "noun", "כוח לעשות דברים", "I have more energy now.", "אנרגיה"),
        g("yogurt", "noun", "מאכל לבן וחמוץ מחלב", "I eat yogurt with fruit.", "יוגורט"),
      ],
      [
        q("What did the writer eat at ten o'clock before?", "מה הכותב אכל בעשר בעבר?", ["Cookies","Yogurt","An egg","A salad"], ["עוגיות","יוגורט","ביצה","סלט"], 0, "כתוב 'At ten o'clock I felt hungry and tired, so I ate cookies'."),
        q("What does the writer do now?", "מה הכותב עושה עכשיו?", ["Gets up fifteen minutes earlier","Drinks more coffee","Eats lunch at ten","Sleeps until ten"], ["קם רבע שעה מוקדם יותר","שותה יותר קפה","אוכל ארוחת צהריים בעשר","ישן עד עשר"], 0, "כתוב 'Now I get up fifteen minutes earlier'."),
      ],
    ),
    R(
      "A Very Hot Week (שבוע חם מאוד)",
      "It is the middle of August, and this week is extremely hot. The radio said the temperature will reach forty degrees on Tuesday. My mom told us to drink water every hour and to wear a hat outside. At home we close the curtains in the morning to keep the rooms cool. In the evening, when the sun goes down, we finally go to the park.",
      "אמצע אוגוסט, והשבוע חם מאוד. ברדיו אמרו שהטמפרטורה תגיע לארבעים מעלות ביום שלישי. אמא שלי אמרה לנו לשתות מים כל שעה ולחבוש כובע בחוץ. בבית אנחנו סוגרים את הווילונות בבוקר כדי שהחדרים יישארו קרירים. בערב, כשהשמש שוקעת, אנחנו סוף סוף הולכים לפארק.",
      [
        g("temperature", "noun", "כמה חם או קר", "The temperature will reach forty degrees.", "טמפרטורה"),
        g("degree", "noun", "יחידה למדידת חום", "It is forty degrees today.", "מעלה"),
        g("curtain", "noun", "בד שתולים מול חלון", "We close the curtains in the morning.", "וילון"),
      ],
      [
        q("How hot will it be on Tuesday?", "כמה חם יהיה ביום שלישי?", ["Forty degrees","Thirty degrees","Twenty degrees","Fifty degrees"], ["ארבעים מעלות","שלושים מעלות","עשרים מעלות","חמישים מעלות"], 0, "כתוב 'forty degrees on Tuesday'."),
        q("Why do they close the curtains?", "למה הם סוגרים את הווילונות?", ["To keep the rooms cool","To sleep in the day","Because of the noise","To hide from the neighbors"], ["כדי שהחדרים יישארו קרירים","כדי לישון ביום","בגלל הרעש","כדי להסתתר מהשכנים"], 0, "כתוב 'to keep the rooms cool'."),
      ],
    ),
    R(
      "My First Guitar (הגיטרה הראשונה שלי)",
      "For my birthday my grandfather gave me his old guitar. At first my fingers hurt, and the music sounded terrible. Then I found free lessons on the internet. I practice for twenty minutes every day after my homework. Now I can play three songs, and my little sister sings with me. Next month I am going to play at a family party.",
      "ליום ההולדת סבא שלי נתן לי את הגיטרה הישנה שלו. בהתחלה האצבעות שלי כאבו, והמוזיקה נשמעה נורא. אחר כך מצאתי שיעורים בחינם באינטרנט. אני מתאמנת עשרים דקות בכל יום אחרי שיעורי הבית. עכשיו אני יודעת לנגן שלושה שירים, ואחותי הקטנה שרה איתי. בחודש הבא אני אנגן במסיבה משפחתית.",
      [
        g("practice", "verb", "לעשות משהו שוב ושוב כדי להשתפר", "I practice every day.", "להתאמן"),
        g("terrible", "adjective", "רע מאוד", "The music sounded terrible.", "נורא"),
      ],
      [
        q("Who gave the writer the guitar?", "מי נתן לכותבת את הגיטרה?", ["Her grandfather","Her father","Her teacher","Her sister"], ["סבא שלה","אבא שלה","המורה שלה","אחותה"], 0, "כתוב 'my grandfather gave me his old guitar'."),
        q("How long does she practice every day?", "כמה זמן היא מתאמנת בכל יום?", ["Twenty minutes","Two hours","Five minutes","One hour"], ["עשרים דקות","שעתיים","חמש דקות","שעה"], 0, "כתוב 'I practice for twenty minutes every day'."),
      ],
    ),
    R(
      "Grandpa's New Phone (הטלפון החדש של סבא)",
      "My grandpa got a new phone for his birthday, but he did not know how to use it. On Sunday I went to his apartment and showed him how to send messages and take photos. He wrote everything in a small notebook. Yesterday he video called me for the first time. He was so proud, and he laughed a lot.",
      "סבא שלי קיבל טלפון חדש ליום ההולדת שלו, אבל הוא לא ידע איך להשתמש בו. ביום ראשון הלכתי לדירה שלו והראיתי לו איך לשלוח הודעות ולצלם תמונות. הוא כתב הכול במחברת קטנה. אתמול הוא התקשר אליי בווידאו בפעם הראשונה. הוא היה כל כך גאה, והוא צחק הרבה.",
      [
        g("proud", "adjective", "שמח בגלל משהו טוב שעשית", "He was so proud.", "גאה"),
        g("notebook", "noun", "ספר קטן עם דפים ריקים לכתיבה", "He wrote everything in a notebook.", "מחברת"),
      ],
      [
        q("Where did Grandpa write everything?", "איפה סבא כתב הכול?", ["In a small notebook","On the phone","On the wall","On his hand"], ["במחברת קטנה","בטלפון","על הקיר","על היד שלו"], 0, "כתוב 'He wrote everything in a small notebook'."),
        q("What happened yesterday?", "מה קרה אתמול?", ["Grandpa made a video call for the first time","Grandpa lost his phone","Grandpa bought another phone","Grandpa came to school"], ["סבא התקשר בווידאו בפעם הראשונה","סבא איבד את הטלפון","סבא קנה עוד טלפון","סבא בא לבית הספר"], 0, "כתוב 'Yesterday he video called me for the first time'."),
      ],
    ),
    R(
      "Ask the Pharmacist (שואלים את הרוקחת)",
      "Last night I had a bad cough and I could not sleep. This morning I went to the pharmacy near my house. The pharmacist asked me some questions and gave me a small bottle of medicine. She told me to take one small spoon three times a day and to drink hot tea with honey. Now I feel a little better.",
      "אתמול בלילה היה לי שיעול חזק ולא יכולתי לישון. הבוקר הלכתי לבית המרקחת ליד הבית שלי. הרוקחת שאלה אותי כמה שאלות ונתנה לי בקבוק קטן של תרופה. היא אמרה לי לקחת כפית אחת שלוש פעמים ביום ולשתות תה חם עם דבש. עכשיו אני מרגיש קצת יותר טוב.",
      [
        g("cough", "noun", "כשהאוויר יוצא מהגרון ברעש", "I had a bad cough.", "שיעול"),
        g("pharmacist", "noun", "מי שנותן תרופות בבית מרקחת", "The pharmacist gave me medicine.", "רוקח"),
      ],
      [
        q("Why could the writer not sleep?", "למה הכותב לא יכול היה לישון?", ["He had a bad cough","The street was noisy","He was hungry","He drank coffee"], ["היה לו שיעול חזק","הרחוב היה רועש","הוא היה רעב","הוא שתה קפה"], 0, "כתוב 'I had a bad cough and I could not sleep'."),
        q("How often must he take the medicine?", "כמה פעמים הוא צריך לקחת את התרופה?", ["Three times a day","Once a week","Every hour","Only at night"], ["שלוש פעמים ביום","פעם בשבוע","כל שעה","רק בלילה"], 0, "כתוב 'three times a day'."),
      ],
    ),
    R(
      "By Bike to School (באופניים לבית הספר)",
      "Since September I have gone to school by bike. It takes me fifteen minutes, and the bus takes twenty-five because it stops so many times. I always wear a helmet, and I lock my bike near the school gate. On rainy days my dad drives me. I feel healthy, and I save money on bus tickets.",
      "מאז ספטמבר אני נוסע לבית הספר באופניים. זה לוקח לי חמש עשרה דקות, והאוטובוס לוקח עשרים וחמש כי הוא עוצר כל כך הרבה פעמים. אני תמיד חובש קסדה, ואני נועל את האופניים ליד שער בית הספר. בימים גשומים אבא שלי מסיע אותי. אני מרגיש בריא, ואני חוסך כסף על כרטיסי אוטובוס.",
      [
        g("helmet", "noun", "כובע קשה ששומר על הראש", "Wear a helmet on your bike.", "קסדה"),
        g("lock", "verb", "לסגור עם מפתח או מנעול", "I lock my bike at school.", "לנעול"),
      ],
      [
        q("Why is the bus slower than the bike?", "למה האוטובוס איטי יותר מהאופניים?", ["It stops many times","It is very old","The driver is slow","It goes a long way"], ["הוא עוצר הרבה פעמים","הוא ישן מאוד","הנהג איטי","הוא נוסע בדרך ארוכה"], 0, "כתוב 'because it stops so many times'."),
        q("How does the writer get to school on rainy days?", "איך הכותב מגיע לבית הספר בימים גשומים?", ["His dad drives him","He walks","He takes a taxi","He rides his bike"], ["אבא שלו מסיע אותו","הוא הולך ברגל","הוא לוקח מונית","הוא רוכב על האופניים"], 0, "כתוב 'On rainy days my dad drives me'."),
      ],
    ),
    R(
      "Our Favorite Café (בית הקפה האהוב עלינו)",
      "There is a small café at the end of our street. Every Friday morning my mom and I go there for breakfast. The waiter knows us, and he always gives us a table near the window. I order a hot chocolate and a cheese sandwich, and my mom has coffee and a salad. It is not cheap, but it is our special time together.",
      "יש בית קפה קטן בסוף הרחוב שלנו. בכל יום שישי בבוקר אמא שלי ואני הולכות לשם לארוחת בוקר. המלצר מכיר אותנו, והוא תמיד נותן לנו שולחן ליד החלון. אני מזמינה שוקו חם וכריך גבינה, ואמא שלי לוקחת קפה וסלט. זה לא זול, אבל זה הזמן המיוחד שלנו ביחד.",
      [
        g("waiter", "noun", "מי שמביא אוכל במסעדה או בבית קפה", "The waiter knows us.", "מלצר"),
        g("order", "verb", "לבקש אוכל או שתייה", "I order a hot chocolate.", "להזמין"),
        g("special", "adjective", "לא רגיל, חשוב", "It is our special time.", "מיוחד"),
      ],
      [
        q("When do they go to the café?", "מתי הן הולכות לבית הקפה?", ["Every Friday morning","Every Sunday evening","Every day after school","Once a month"], ["בכל יום שישי בבוקר","בכל יום ראשון בערב","כל יום אחרי בית הספר","פעם בחודש"], 0, "כתוב 'Every Friday morning'."),
        q("What does the writer order?", "מה הכותבת מזמינה?", ["A hot chocolate and a cheese sandwich","Coffee and a salad","Pizza and juice","Ice cream"], ["שוקו חם וכריך גבינה","קפה וסלט","פיצה ומיץ","גלידה"], 0, "כתוב 'I order a hot chocolate and a cheese sandwich'."),
      ],
    ),
    R(
      "Our New Puppy (הגורה החדשה שלנו)",
      "On Friday we brought home a puppy from the animal shelter. She is brown and white, and she has very big ears. We called her Honey because of her color. She is only three months old, so she sleeps a lot and bites everything, even my shoes. Every morning before school I take her for a short walk around the building.",
      "ביום שישי הבאנו הביתה גורה ממקלט לבעלי חיים. היא חומה ולבנה, ויש לה אוזניים גדולות מאוד. קראנו לה האני (דבש) בגלל הצבע שלה. היא רק בת שלושה חודשים, אז היא ישנה הרבה ונושכת הכול, אפילו את הנעליים שלי. כל בוקר לפני בית הספר אני לוקח אותה לטיול קצר מסביב לבניין.",
      [
        g("puppy", "noun", "כלב צעיר מאוד", "Our puppy sleeps a lot.", "גור כלבים"),
        g("shelter", "noun", "מקום ששומר על בעלי חיים בלי בית", "We got a puppy from the animal shelter.", "מקלט"),
        g("bite", "verb", "לתפוס עם השיניים", "She bites my shoes.", "לנשוך"),
      ],
      [
        q("Why did they call the puppy Honey?", "למה הם קראו לגורה האני?", ["Because of her color","Because she likes honey","Because a friend chose it","Because of her ears"], ["בגלל הצבע שלה","כי היא אוהבת דבש","כי חבר בחר את השם","בגלל האוזניים שלה"], 0, "כתוב 'We called her Honey because of her color'."),
        q("When does the writer walk the puppy?", "מתי הכותב מוציא את הגורה לטיול?", ["Every morning before school","Every evening","Only on Friday","After dinner"], ["כל בוקר לפני בית הספר","כל ערב","רק ביום שישי","אחרי ארוחת הערב"], 0, "כתוב 'Every morning before school I take her for a short walk'."),
      ],
    ),
    R(
      "A Note from the Teacher (פתק מהמורה)",
      "Dear parents, next Tuesday our class is going on a trip to the zoo. The bus will leave the school at eight o'clock and come back at two. Children need a hat, a bottle of water and lunch. Please sign the permission form and send it back with your child by Sunday. Thank you, the class teacher.",
      "הורים יקרים, ביום שלישי הבא הכיתה שלנו יוצאת לטיול לגן החיות. האוטובוס ייצא מבית הספר בשמונה ויחזור בשתיים. הילדים צריכים כובע, בקבוק מים וארוחת צהריים. בבקשה חתמו על טופס האישור ושלחו אותו בחזרה עם הילד עד יום ראשון. תודה, המחנכת.",
      [
        g("sign", "verb", "לכתוב את השם שלך על דף", "Please sign the form.", "לחתום"),
        g("permission", "noun", "כשמישהו אומר שמותר", "We need your permission.", "אישור, רשות"),
      ],
      [
        q("Where is the class going?", "לאן הכיתה נוסעת?", ["To the zoo","To the beach","To a museum","To a farm"], ["לגן החיות","לים","למוזיאון","לחווה"], 0, "כתוב 'a trip to the zoo'."),
        q("What must the parents do by Sunday?", "מה ההורים צריכים לעשות עד יום ראשון?", ["Sign the form and send it back","Pay for the bus","Call the teacher","Buy a new hat"], ["לחתום על הטופס ולשלוח אותו בחזרה","לשלם על האוטובוס","להתקשר למורה","לקנות כובע חדש"], 0, "כתוב 'Please sign the permission form and send it back with your child by Sunday'."),
      ],
    ),
    R(
      "My Brother Turns Six (אחי בן שש)",
      "Yesterday my little brother turned six, and we had a party in our living room. Ten children from his class came. My dad played the guitar, and we all sang songs. Then we played games, and the winner of each game got a small prize. At the end my mom brought a chocolate cake in the shape of a car. My brother blew out all the candles at once.",
      "אתמול אחי הקטן נהיה בן שש, ועשינו מסיבה בסלון שלנו. עשרה ילדים מהכיתה שלו באו. אבא שלי ניגן בגיטרה, וכולנו שרנו שירים. אחר כך שיחקנו משחקים, והמנצח בכל משחק קיבל פרס קטן. בסוף אמא שלי הביאה עוגת שוקולד בצורה של מכונית. אחי כיבה את כל הנרות בבת אחת.",
      [
        g("shape", "noun", "איך משהו נראה מבחוץ", "The cake was in the shape of a car.", "צורה"),
        g("prize", "noun", "מה שמקבלים כשמנצחים", "The winner got a small prize.", "פרס"),
      ],
      [
        q("How many children came to the party?", "כמה ילדים באו למסיבה?", ["Ten","Six","Twenty","Two"], ["עשרה","שישה","עשרים","שניים"], 0, "כתוב 'Ten children from his class came'."),
        q("What did the cake look like?", "איך העוגה נראתה?", ["A car","A ball","A dog","A house"], ["מכונית","כדור","כלב","בית"], 0, "כתוב 'in the shape of a car'."),
      ],
    ),
    R(
      "Found: A Small Black Dog (נמצא: כלב שחור קטן)",
      "Found on Herzl Street on Monday evening: a small black dog with a red collar. He is friendly and very hungry. He does not have a name on his collar. Now he is staying with us at number fourteen. If he is your dog, please call us or come to our door. We are sure somebody misses him.",
      "נמצא ברחוב הרצל ביום שני בערב: כלב שחור קטן עם קולר אדום. הוא ידידותי ורעב מאוד. אין שם על הקולר שלו. עכשיו הוא נמצא אצלנו במספר ארבע עשרה. אם הוא הכלב שלכם, בבקשה התקשרו אלינו או בואו לדלת שלנו. אנחנו בטוחים שמישהו מתגעגע אליו.",
      [
        g("collar", "noun", "רצועה סביב הצוואר של כלב", "The dog has a red collar.", "קולר"),
        g("miss", "verb", "להרגיש עצוב כשמישהו לא נמצא", "Somebody misses him.", "להתגעגע"),
      ],
      [
        q("What color is the dog's collar?", "באיזה צבע הקולר של הכלב?", ["Red","Black","Blue","White"], ["אדום","שחור","כחול","לבן"], 0, "כתוב 'a red collar'."),
        q("Where is the dog now?", "איפה הכלב עכשיו?", ["At the writers' home, number fourteen","At the police station","In the park","At the animal doctor"], ["בבית של הכותבים, מספר ארבע עשרה","בתחנת המשטרה","בפארק","אצל הווטרינר"], 0, "כתוב 'he is staying with us at number fourteen'."),
      ],
    ),
    R(
      "An Honest Taxi Driver (נהג מונית ישר)",
      "Yesterday I took a taxi home from the station. I was tired, and I left my phone on the back seat. An hour later my mom's phone rang. It was the taxi driver! He found my phone and called the last number on it. He came back to our street and gave it to me. He did not want any money. I will never forget him.",
      "אתמול לקחתי מונית הביתה מהתחנה. הייתי עייף, ושכחתי את הטלפון שלי על המושב האחורי. שעה אחר כך הטלפון של אמא שלי צלצל. זה היה נהג המונית! הוא מצא את הטלפון שלי והתקשר למספר האחרון שבו. הוא חזר לרחוב שלנו ונתן לי אותו. הוא לא רצה כסף. לעולם לא אשכח אותו.",
      [
        g("honest", "adjective", "אומר את האמת ולא לוקח מה שלא שלו", "He is an honest man.", "ישר"),
        g("seat", "noun", "מקום לשבת", "My phone was on the back seat.", "מושב"),
      ],
      [
        q("Where did the writer leave the phone?", "איפה הכותב שכח את הטלפון?", ["On the back seat of the taxi","At the station","On the bus","At home"], ["על המושב האחורי של המונית","בתחנה","באוטובוס","בבית"], 0, "כתוב 'I left my phone on the back seat'."),
        q("How did the driver find the owner?", "איך הנהג מצא את בעל הטלפון?", ["He called the last number on the phone","He went to the police","He asked at the station","He read a name on the phone"], ["הוא התקשר למספר האחרון בטלפון","הוא הלך למשטרה","הוא שאל בתחנה","הוא קרא שם על הטלפון"], 0, "כתוב 'called the last number on it'."),
      ],
    ),
    R(
      "Too Much Sugar (יותר מדי סוכר)",
      "Last month our class learned about sugar. Our teacher showed us how much sugar there is in one bottle of cola: about eight spoons! I was shocked, because I drank two bottles every day. Now I drink water with lemon, and sometimes juice on Saturday. My teeth feel better, and my mom is very happy.",
      "בחודש שעבר הכיתה שלנו למדה על סוכר. המורה הראתה לנו כמה סוכר יש בבקבוק קולה אחד: בערך שמונה כפות! הייתי בהלם, כי שתיתי שני בקבוקים כל יום. עכשיו אני שותה מים עם לימון, ולפעמים מיץ בשבת. השיניים שלי מרגישות טוב יותר, ואמא שלי מאוד שמחה.",
      [
        g("sugar", "noun", "דבר מתוק שמוסיפים לאוכל ולשתייה", "There is a lot of sugar in cola.", "סוכר"),
        g("spoon", "noun", "כלי לאכילת מרק", "I eat soup with a spoon.", "כף"),
        g("shocked", "adjective", "מופתע מאוד, בדרך רעה", "I was shocked by the news.", "המום"),
      ],
      [
        q("How much sugar is in one bottle of cola?", "כמה סוכר יש בבקבוק קולה אחד?", ["About eight spoons","About two spoons","About twenty spoons","No sugar"], ["בערך שמונה כפות","בערך שתי כפות","בערך עשרים כפות","אין סוכר"], 0, "כתוב 'about eight spoons'."),
        q("What does the writer usually drink now?", "מה הכותב שותה בדרך כלל עכשיו?", ["Water with lemon","Two bottles of cola","Coffee","Milk with sugar"], ["מים עם לימון","שני בקבוקי קולה","קפה","חלב עם סוכר"], 0, "כתוב 'Now I drink water with lemon'."),
      ],
    ),
    R(
      "The Bird on the Balcony (הציפור במרפסת)",
      "In spring a small bird built a nest in a plant pot on our balcony. Soon there were four tiny eggs in it. My dad said we must not touch the nest or open the balcony door too often. We watched quietly from the kitchen window. After two weeks the babies came out, and now they make a lot of noise every morning.",
      "באביב ציפור קטנה בנתה קן בעציץ במרפסת שלנו. מהר מאוד היו בו ארבע ביצים קטנטנות. אבא שלי אמר שאסור לנו לגעת בקן או לפתוח את דלת המרפסת לעיתים קרובות מדי. הסתכלנו בשקט מחלון המטבח. אחרי שבועיים הגוזלים יצאו, ועכשיו הם עושים הרבה רעש כל בוקר.",
      [
        g("nest", "noun", "הבית של ציפור", "The bird built a nest.", "קן"),
        g("tiny", "adjective", "קטן מאוד", "There were four tiny eggs.", "קטנטן"),
        g("balcony", "noun", "מקום פתוח מחוץ לדירה", "The nest is on our balcony.", "מרפסת"),
      ],
      [
        q("Where did the bird build its nest?", "איפה הציפור בנתה את הקן?", ["In a plant pot on the balcony","In a tree in the garden","On the roof","In the kitchen"], ["בעציץ במרפסת","בעץ בגינה","על הגג","במטבח"], 0, "כתוב 'in a plant pot on our balcony'."),
        q("How many eggs were in the nest?", "כמה ביצים היו בקן?", ["Four","Two","Six","One"], ["ארבע","שתיים","שש","אחת"], 0, "כתוב 'four tiny eggs'."),
      ],
    ),
    R(
      "A Bad Grade (ציון גרוע)",
      "Last week I got my history test back, and my grade was very low. I felt terrible, and I did not want to show it to my parents. My dad saw my sad face and asked what happened. He was not angry. He said, \"Let's study together.\" We read the book every evening, and on the next test I got eighty-five.",
      "בשבוע שעבר קיבלתי בחזרה את המבחן בהיסטוריה, והציון שלי היה נמוך מאוד. הרגשתי נורא, ולא רציתי להראות אותו להורים שלי. אבא שלי ראה את הפנים העצובות שלי ושאל מה קרה. הוא לא כעס. הוא אמר: “בואי נלמד ביחד.” קראנו את הספר בכל ערב, ובמבחן הבא קיבלתי שמונים וחמש.",
      [
        g("grade", "noun", "המספר שמקבלים במבחן", "My grade was very low.", "ציון"),
        g("low", "adjective", "לא גבוה", "The grade was low.", "נמוך"),
      ],
      [
        q("What did the dad do?", "מה אבא עשה?", ["He offered to study together","He shouted at her","He called the teacher","He took her phone"], ["הציע ללמוד ביחד","צעק עליה","התקשר למורה","לקח לה את הטלפון"], 0, "כתוב 'He was not angry. He said, \"Let's study together.\"'."),
        q("What grade did she get on the next test?", "איזה ציון היא קיבלה במבחן הבא?", ["Eighty-five","Fifty","One hundred","Sixty"], ["שמונים וחמש","חמישים","מאה","שישים"], 0, "כתוב 'on the next test I got eighty-five'."),
      ],
    ),
    R(
      "A Note on the Fridge (פתק על המקרר)",
      "Hi Noa, Dad and I are working late today. There is rice and chicken in the fridge. Please heat it for you and your brother. Do your homework before you watch TV, and don't forget to give the cat fresh water. We will be home at eight. If you need anything, call Grandma. Love, Mom",
      "היי נועה, אבא ואני עובדים היום עד מאוחר. יש אורז ועוף במקרר. בבקשה תחממי אותם לך ולאח שלך. תכיני שיעורי בית לפני שאת רואה טלוויזיה, ואל תשכחי לתת לחתול מים טריים. נהיה בבית בשמונה. אם את צריכה משהו, תתקשרי לסבתא. אוהבת, אמא",
      [
        g("heat", "verb", "לעשות משהו חם", "Please heat the soup.", "לחמם"),
        g("fresh", "adjective", "חדש ונקי, לא ישן", "Give the cat fresh water.", "טרי"),
      ],
      [
        q("What must Noa do before she watches TV?", "מה נועה צריכה לעשות לפני שהיא רואה טלוויזיה?", ["Her homework","Feed the dog","Clean her room","Call Dad"], ["שיעורי בית","להאכיל את הכלב","לנקות את החדר","להתקשר לאבא"], 0, "כתוב 'Do your homework before you watch TV'."),
        q("When will the parents be home?", "מתי ההורים יהיו בבית?", ["At eight","At six","At ten","At noon"], ["בשמונה","בשש","בעשר","בצהריים"], 0, "כתוב 'We will be home at eight'."),
      ],
    ),
    R(
      "The Wrong Size (המידה הלא נכונה)",
      "Last week I bought a blue shirt for my brother's birthday. When he tried it on, it was too small. Today we went back to the store together. I showed the receipt, and the young man in the store was very kind. He gave my brother a bigger shirt in the same color. It fits him well now.",
      "בשבוע שעבר קניתי חולצה כחולה ליום ההולדת של אחי. כשהוא מדד אותה, היא הייתה קטנה מדי. היום חזרנו ביחד לחנות. הראיתי את הקבלה, והבחור הצעיר בחנות היה נחמד מאוד. הוא נתן לאחי חולצה גדולה יותר באותו צבע. עכשיו היא מתאימה לו טוב.",
      [
        g("receipt", "noun", "פתק שמראה מה קנית ובכמה", "Keep the receipt after you pay.", "קבלה"),
        g("fit", "verb", "להיות במידה הנכונה", "The shirt fits him well.", "להתאים"),
      ],
      [
        q("What was the problem with the shirt?", "מה הייתה הבעיה עם החולצה?", ["It was too small","It was the wrong color","It was dirty","It was too expensive"], ["היא הייתה קטנה מדי","היא הייתה בצבע הלא נכון","היא הייתה מלוכלכת","היא הייתה יקרה מדי"], 0, "כתוב 'it was too small'."),
        q("What did the man at the store give them?", "מה האיש בחנות נתן להם?", ["A bigger shirt in the same color","Their money back","A red shirt","A new jacket"], ["חולצה גדולה יותר באותו צבע","את הכסף בחזרה","חולצה אדומה","מעיל חדש"], 0, "כתוב 'a bigger shirt in the same color'."),
      ],
    ),
    R(
      "An Email to a Hotel (מייל למלון)",
      "Dear Sea View Hotel, my family is coming to Eilat in August. We are two adults and three children. Do you have a family room for four nights, from August 10 to August 14? We would like a room with a balcony, if possible. Is breakfast included in the price? Also, is there a bus from the airport to the hotel? Thank you, Yael.",
      "למלון סי ויו שלום, המשפחה שלי מגיעה לאילת באוגוסט. אנחנו שני מבוגרים ושלושה ילדים. יש לכם חדר משפחתי לארבעה לילות, מה־10 באוגוסט עד ה־14 באוגוסט? היינו רוצים חדר עם מרפסת, אם אפשר. האם ארוחת הבוקר כלולה במחיר? וגם, יש אוטובוס משדה התעופה למלון? תודה, יעל.",
      [
        g("balcony", "noun", "מקום פתוח מחוץ לחדר בקומה גבוהה", "Our room has a balcony.", "מרפסת"),
        g("include", "verb", "להיות חלק ממשהו", "Breakfast is included in the price.", "לכלול"),
      ],
      [
        q("How many nights does the family want to stay?", "כמה לילות המשפחה רוצה להישאר?", ["Four","Three","Ten","Two"], ["ארבעה","שלושה","עשרה","שניים"], 0, "כתוב 'a family room for four nights'."),
        q("What does Yael ask about the airport?", "מה יעל שואלת על שדה התעופה?", ["If there is a bus to the hotel","Where to park the car","When the flight leaves","How much a taxi costs"], ["אם יש אוטובוס למלון","איפה להחנות את המכונית","מתי יוצאת הטיסה","כמה עולה מונית"], 0, "כתוב 'is there a bus from the airport to the hotel?'."),
      ],
    ),
    R(
      "Chess with Grandpa (שחמט עם סבא)",
      "Every Saturday afternoon I play chess with my grandpa. He taught me the game when I was seven. For years he won every game, and sometimes I was angry. But I practiced on my computer, and last week I finally won! Grandpa laughed and shook my hand. He said, \"Next week I will win again.\"",
      "בכל שבת אחר הצהריים אני משחק שחמט עם סבא שלי. הוא לימד אותי את המשחק כשהייתי בן שבע. במשך שנים הוא ניצח בכל משחק, ולפעמים כעסתי. אבל התאמנתי במחשב, ובשבוע שעבר סוף סוף ניצחתי! סבא צחק ולחץ לי את היד. הוא אמר: “בשבוע הבא אני אנצח שוב.”",
      [
        g("chess", "noun", "משחק לוח לשני אנשים", "I play chess with my grandpa.", "שחמט"),
        g("practice", "verb", "לעשות משהו הרבה כדי להשתפר", "I practiced on my computer.", "להתאמן"),
        g("finally", "adverb", "אחרי הרבה זמן", "Last week I finally won.", "סוף סוף"),
      ],
      [
        q("Who taught the writer to play chess?", "מי לימד את הכותב לשחק שחמט?", ["His grandpa","His teacher","His father","A friend"], ["סבא שלו","המורה שלו","אבא שלו","חבר"], 0, "כתוב 'He taught me the game when I was seven'."),
        q("What happened last week?", "מה קרה בשבוע שעבר?", ["The writer won","Grandpa won again","They did not play","The computer broke"], ["הכותב ניצח","סבא ניצח שוב","הם לא שיחקו","המחשב התקלקל"], 0, "כתוב 'last week I finally won'."),
      ],
    ),
    R(
      "A Walk in the Forest (הליכה ביער)",
      "On Saturday morning my family went for a walk in the forest near our town. The air was cool and fresh, and the trees gave us a lot of shade. We saw a big turtle on the path, so we stopped and waited until it crossed. At lunchtime we sat on some rocks and ate sandwiches. We took all our garbage home with us.",
      "בשבת בבוקר המשפחה שלי יצאה להליכה ביער ליד העיר שלנו. האוויר היה קריר ורענן, והעצים נתנו לנו הרבה צל. ראינו צב גדול על השביל, אז עצרנו וחיכינו עד שהוא חצה. בצהריים ישבנו על כמה סלעים ואכלנו כריכים. לקחנו את כל הזבל שלנו איתנו הביתה.",
      [
        g("shade", "noun", "מקום בלי שמש", "The trees gave us shade.", "צל"),
        g("turtle", "noun", "חיה איטית עם בית על הגב", "We saw a big turtle.", "צב"),
        g("rock", "noun", "אבן גדולה", "We sat on some rocks.", "סלע"),
      ],
      [
        q("What did they see on the path?", "מה הם ראו על השביל?", ["A big turtle","A snake","A dog","A bird"], ["צב גדול","נחש","כלב","ציפור"], 0, "כתוב 'We saw a big turtle on the path'."),
        q("What did they do with their garbage?", "מה הם עשו עם הזבל שלהם?", ["They took it home","They left it on the rocks","They gave it to the turtle","They put it under a tree"], ["לקחו אותו הביתה","השאירו אותו על הסלעים","נתנו אותו לצב","שמו אותו מתחת לעץ"], 0, "כתוב 'We took all our garbage home with us'."),
      ],
    ),
    R(
      "Field Day (יום הספורט)",
      "Today was field day at our school. There were no classes, and everyone wore a T-shirt in the color of their team. My team was blue. I ran in the long race and finished fourth, but my best friend won the high jump. In the end the green team won the cup, but we all had a great day in the sun.",
      "היום היה יום ספורט בבית הספר שלנו. לא היו שיעורים, וכולם לבשו חולצה בצבע של הקבוצה שלהם. הקבוצה שלי הייתה כחולה. רצתי במרוץ הארוך והגעתי רביעי, אבל החבר הכי טוב שלי ניצח בקפיצה לגובה. בסוף הקבוצה הירוקה זכתה בגביע, אבל לכולנו היה יום נהדר בשמש.",
      [
        g("race", "noun", "תחרות ריצה", "I ran in the long race.", "מרוץ"),
        g("cup", "noun", "פרס לקבוצה המנצחת", "The green team won the cup.", "גביע"),
      ],
      [
        q("What color was the writer's team?", "באיזה צבע הייתה הקבוצה של הכותב?", ["Blue","Green","Red","Yellow"], ["כחול","ירוק","אדום","צהוב"], 0, "כתוב 'My team was blue'."),
        q("Which team won the cup?", "איזו קבוצה זכתה בגביע?", ["The green team","The blue team","The red team","Nobody"], ["הקבוצה הירוקה","הקבוצה הכחולה","הקבוצה האדומה","אף אחד"], 0, "כתוב 'the green team won the cup'."),
      ],
    ),
    R(
      "The New Neighbors (השכנים החדשים)",
      "Last month a new family moved into the apartment across from ours. They have two small kids and a big gray cat. On their first evening my mom baked a cake, and we took it to them. They were very happy and invited us in for tea. Now their kids play with my little sister every afternoon, and the cat sometimes visits our balcony.",
      "בחודש שעבר משפחה חדשה עברה לדירה שמול הדירה שלנו. יש להם שני ילדים קטנים וחתול אפור גדול. בערב הראשון שלהם אמא שלי אפתה עוגה, ולקחנו אותה אליהם. הם שמחו מאוד והזמינו אותנו להיכנס לתה. עכשיו הילדים שלהם משחקים עם אחותי הקטנה בכל אחר צהריים, והחתול לפעמים מבקר במרפסת שלנו.",
      [
        g("move", "verb", "לעבור לגור במקום אחר", "A new family moved into the building.", "לעבור דירה"),
        g("invite", "verb", "לבקש ממישהו לבוא", "They invited us in for tea.", "להזמין"),
      ],
      [
        q("What did the writer's family take to the new neighbors?", "מה המשפחה של הכותב לקחה לשכנים החדשים?", ["A cake","Flowers","A cat","A bottle of juice"], ["עוגה","פרחים","חתול","בקבוק מיץ"], 0, "כתוב 'my mom baked a cake, and we took it to them'."),
        q("Who plays with the new kids every afternoon?", "מי משחק עם הילדים החדשים בכל אחר צהריים?", ["The writer's little sister","The writer's mom","The writer's grandpa","Nobody"], ["האחות הקטנה של הכותב","האמא של הכותב","הסבא של הכותב","אף אחד"], 0, "כתוב 'their kids play with my little sister every afternoon'."),
      ],
    ),
    R(
      "In the Waiting Room (בחדר ההמתנה)",
      "Dear diary, today I took my little sister to the doctor. The waiting room was full, so we sat near the window. A baby cried the whole time, and an old man read the newspaper. My sister was afraid, but the doctor was gentle and funny. She only needed to rest for two days. On the way home I bought her ice cream.",
      "יומן יקר, היום לקחתי את אחותי הקטנה לרופא. חדר ההמתנה היה מלא, אז ישבנו ליד החלון. תינוק בכה כל הזמן, ואיש זקן קרא עיתון. אחותי פחדה, אבל הרופא היה עדין ומצחיק. היא הייתה צריכה רק לנוח יומיים. בדרך הביתה קניתי לה גלידה.",
      [
        g("waiting room", "noun", "חדר שבו מחכים לרופא", "The waiting room was full.", "חדר המתנה"),
        g("gentle", "adjective", "רך ונעים, לא חזק", "The doctor was gentle.", "עדין"),
      ],
      [
        q("Where did they sit?", "איפה הם ישבו?", ["Near the window","Near the door","On the floor","Next to the old man"], ["ליד החלון","ליד הדלת","על הרצפה","ליד האיש הזקן"], 0, "כתוב 'we sat near the window'."),
        q("What did the sister need?", "מה האחות הייתה צריכה?", ["To rest for two days","To go to the hospital","To take a test","To stay home for a month"], ["לנוח יומיים","ללכת לבית החולים","לעשות בדיקה","להישאר בבית חודש"], 0, "כתוב 'She only needed to rest for two days'."),
      ],
    ),
    R(
      "When the Phone Died (כשהטלפון נכבה)",
      "We were walking in a new city, and we used a map on my phone. Suddenly the battery died. We did not know where our hotel was. My sister went into a small shop and asked for a paper map. The man drew a line from the shop to our street. We walked for twenty minutes and found the hotel. Now I always carry a paper map.",
      "טיילנו בעיר חדשה, והשתמשנו במפה בטלפון שלי. פתאום הסוללה נגמרה. לא ידענו איפה המלון שלנו. אחותי נכנסה לחנות קטנה וביקשה מפת נייר. האיש צייר קו מהחנות לרחוב שלנו. הלכנו עשרים דקות ומצאנו את המלון. עכשיו אני תמיד נושא איתי מפת נייר.",
      [
        g("battery", "noun", "מה שנותן חשמל לטלפון", "My phone battery is low.", "סוללה"),
        g("suddenly", "adverb", "פתאום, בלי סימן", "Suddenly it started to rain.", "פתאום"),
      ],
      [
        q("What happened to the phone?", "מה קרה לטלפון?", ["The battery died","It fell in the water","Someone took it","It was in the hotel"], ["הסוללה נגמרה","הוא נפל למים","מישהו לקח אותו","הוא היה במלון"], 0, "כתוב 'Suddenly the battery died'."),
        q("What did the man in the shop do?", "מה עשה האיש בחנות?", ["He drew a line on a map","He called a taxi","He charged the phone","He walked with them"], ["הוא צייר קו על מפה","הוא הזמין מונית","הוא טען את הטלפון","הוא הלך איתם"], 0, "כתוב 'The man drew a line from the shop to our street'."),
      ],
    ),
    R(
      "Early to Bed (הולכים לישון מוקדם)",
      "Dear diary, this week I tried something new. I turned off my phone at nine o'clock every night and read a book in bed. On the first night I couldn't sleep, but on the third night I fell asleep before ten. In the morning I wasn't tired, and I wasn't late for school. I think I will continue.",
      "יומן יקר, השבוע ניסיתי משהו חדש. כיביתי את הטלפון בתשע בכל ערב וקראתי ספר במיטה. בלילה הראשון לא הצלחתי להירדם, אבל בלילה השלישי נרדמתי לפני עשר. בבוקר לא הייתי עייפה, ולא איחרתי לבית הספר. אני חושבת שאמשיך.",
      [
        g("diary", "noun", "מחברת שכותבים בה מה קרה בכל יום", "I write in my diary every night.", "יומן"),
        g("asleep", "adjective", "ישן", "I fell asleep before ten.", "ישן, נרדם"),
        g("continue", "verb", "להמשיך לעשות", "I will continue to read in bed.", "להמשיך"),
      ],
      [
        q("What did the writer do at nine o'clock?", "מה הכותבת עשתה בתשע?", ["Turned off the phone","Watched TV","Ate dinner","Went running"], ["כיבתה את הטלפון","צפתה בטלוויזיה","אכלה ארוחת ערב","יצאה לרוץ"], 0, "כתוב 'I turned off my phone at nine o'clock'."),
        q("What happened on the third night?", "מה קרה בלילה השלישי?", ["She fell asleep before ten","She couldn't sleep","She read until midnight","She was late for school"], ["היא נרדמה לפני עשר","היא לא הצליחה לישון","היא קראה עד חצות","היא איחרה לבית הספר"], 0, "כתוב 'on the third night I fell asleep before ten'."),
      ],
    ),
    R(
      "Sunset at the Beach (שקיעה בחוף)",
      "Yesterday after school I went to the beach with two friends. The water was still warm, even in October. We swam for a while and then sat on the sand with a box of watermelon. At about half past five the sky turned orange and pink, and we watched the sunset over the sea. We took a lot of photos, but the real sunset was more beautiful.",
      "אתמול אחרי בית הספר הלכתי לים עם שני חברים. המים עדיין היו חמימים, אפילו באוקטובר. שחינו קצת ואז ישבנו על החול עם קופסה של אבטיח. בערך בחמש וחצי השמיים נהיו כתומים וורודים, וצפינו בשקיעה מעל הים. צילמנו הרבה תמונות, אבל השקיעה האמיתית הייתה יפה יותר.",
      [
        g("sunset", "noun", "הזמן שבו השמש יורדת בערב", "We watched the sunset over the sea.", "שקיעה"),
        g("watermelon", "noun", "פרי גדול, ירוק מבחוץ ואדום מבפנים", "We ate watermelon on the sand.", "אבטיח"),
        g("sand", "noun", "מה שיש על החוף", "We sat on the sand.", "חול"),
      ],
      [
        q("In which month did they go to the beach?", "באיזה חודש הם הלכו לים?", ["October","August","January","May"], ["אוקטובר","אוגוסט","ינואר","מאי"], 0, "כתוב 'even in October'."),
        q("What color was the sky?", "באיזה צבע היו השמיים?", ["Orange and pink","Blue and white","Gray","Black"], ["כתום וורוד","כחול ולבן","אפור","שחור"], 0, "כתוב 'the sky turned orange and pink'."),
      ],
    ),
    R(
      "Our New English Teacher (המורה החדשה שלנו לאנגלית)",
      "Our new English teacher is from Canada, and she never speaks Hebrew in class. At first it was hard to understand her, but she uses a lot of pictures and games. Every Thursday we watch a short movie in English and talk about it. Now I am not afraid to speak, even when I make mistakes.",
      "המורה החדשה שלנו לאנגלית היא מקנדה, והיא אף פעם לא מדברת עברית בשיעור. בהתחלה היה קשה להבין אותה, אבל היא משתמשת בהרבה תמונות ומשחקים. בכל יום חמישי אנחנו צופים בסרט קצר באנגלית ומדברים עליו. עכשיו אני לא מפחד לדבר, גם כשאני עושה טעויות.",
      [
        g("afraid", "adjective", "מרגיש פחד", "I am not afraid to speak.", "מפחד"),
        g("mistake", "noun", "משהו לא נכון שעושים", "I make mistakes when I speak.", "טעות"),
      ],
      [
        q("What happens every Thursday?", "מה קורה בכל יום חמישי?", ["They watch a short movie in English","They have a big test","They sing songs","They go to the library"], ["הם צופים בסרט קצר באנגלית","יש להם מבחן גדול","הם שרים שירים","הם הולכים לספרייה"], 0, "כתוב 'Every Thursday we watch a short movie in English'."),
        q("How does the writer feel about speaking now?", "איך הכותב מרגיש עכשיו לגבי דיבור?", ["He is not afraid","He is very afraid","He is bored","He is angry"], ["הוא לא מפחד","הוא מפחד מאוד","משעמם לו","הוא כועס"], 0, "כתוב 'Now I am not afraid to speak'."),
      ],
    ),
    R(
      "Baking Bread on Friday (אופים לחם ביום שישי)",
      "Every Friday morning my dad and I bake bread for Shabbat. First we mix flour, yeast, water, eggs, sugar and a little salt. Then we leave it for an hour in a warm place. After that we make it into long shapes and put it in the oven. The whole apartment smells wonderful, and my little brother always wants to eat it before dinner.",
      "בכל יום שישי בבוקר אבא שלי ואני אופים לחם לשבת. קודם אנחנו מערבבים קמח, שמרים, מים, ביצים, סוכר וקצת מלח. אחר כך אנחנו משאירים את הבצק שעה במקום חם. אחרי זה אנחנו עושים ממנו צורות ארוכות ומכניסים אותו לתנור. כל הדירה מריחה נפלא, ואחי הקטן תמיד רוצה לאכול את הלחם לפני ארוחת הערב.",
      [
        g("flour", "noun", "אבקה לבנה שעושים ממנה לחם", "We mix flour and water.", "קמח"),
        g("mix", "verb", "לשים דברים יחד ולהזיז אותם", "First we mix everything.", "לערבב"),
        g("smell", "verb", "להוציא ריח", "The apartment smells wonderful.", "להריח"),
      ],
      [
        q("How long do they leave the bread in a warm place?", "כמה זמן הם משאירים את הלחם במקום חם?", ["An hour","Ten minutes","All night","Three hours"], ["שעה","עשר דקות","כל הלילה","שלוש שעות"], 0, "כתוב 'we leave it for an hour in a warm place'."),
        q("What does the little brother always want?", "מה האח הקטן תמיד רוצה?", ["To eat the bread before dinner","To make the bread alone","To go to the beach","To sleep in the afternoon"], ["לאכול את הלחם לפני ארוחת הערב","להכין את הלחם לבד","ללכת לים","לישון אחר הצהריים"], 0, "כתוב 'my little brother always wants to eat it before dinner'."),
      ],
    ),
    R(
      "The Book Swap (החלפת ספרים)",
      "This Friday morning there is a book swap in the town square. Bring books you have already read, and take home books you want to read. Each book you bring gets you one new book. There will be books for adults and children, in Hebrew, English and other languages. Any books that are left at the end will go to the school library.",
      "ביום שישי הזה בבוקר תהיה החלפת ספרים בכיכר העיר. הביאו ספרים שכבר קראתם, וקחו הביתה ספרים שאתם רוצים לקרוא. כל ספר שאתם מביאים נותן לכם ספר חדש אחד. יהיו ספרים למבוגרים ולילדים, בעברית, באנגלית ובשפות אחרות. ספרים שיישארו בסוף יעברו לספריית בית הספר.",
      [
        g("swap", "noun", "החלפה של דבר בדבר", "There is a book swap on Friday.", "החלפה"),
        g("square", "noun", "מקום פתוח ורחב בעיר", "We met in the town square.", "כיכר"),
      ],
      [
        q("How many new books do you get for one book?", "כמה ספרים חדשים מקבלים על ספר אחד?", ["One","Two","Three","Zero"], ["אחד","שניים","שלושה","אפס"], 0, "כתוב 'Each book you bring gets you one new book'."),
        q("What will happen to the books left at the end?", "מה יקרה לספרים שיישארו בסוף?", ["They will go to the school library","They will be sold","They will go in the garbage","They will go back to their owners"], ["הם יעברו לספריית בית הספר","ימכרו אותם","הם ייזרקו לפח","הם יחזרו לבעלים שלהם"], 0, "כתוב 'will go to the school library'."),
      ],
    ),
    R(
      "The Night Train (רכבת הלילה)",
      "Last summer my family took a night train across Italy. Our room on the train had four small beds, one above the other. I slept on the top bed. The train moved slowly, and the noise helped me sleep. When I woke up, I looked out of the window and saw mountains and green fields. We had breakfast in Rome.",
      "בקיץ שעבר המשפחה שלי נסעה ברכבת לילה לאורך איטליה. בחדר שלנו ברכבת היו ארבע מיטות קטנות, אחת מעל השנייה. אני ישנתי במיטה העליונה. הרכבת נסעה לאט, והרעש עזר לי להירדם. כשהתעוררתי, הסתכלתי מהחלון וראיתי הרים ושדות ירוקים. אכלנו ארוחת בוקר ברומא.",
      [
        g("above", "preposition", "מעל, למעלה ממשהו", "My bed is above my brother's bed.", "מעל"),
        g("field", "noun", "אדמה פתוחה עם דשא או צמחים", "There are cows in the field.", "שדה"),
      ],
      [
        q("Where did the writer sleep?", "איפה הכותב ישן?", ["On the top bed","On the floor","On a seat","In a hotel"], ["במיטה העליונה","על הרצפה","על מושב","במלון"], 0, "כתוב 'I slept on the top bed'."),
        q("What did the writer see in the morning?", "מה הכותב ראה בבוקר?", ["Mountains and green fields","The sea","A big city","A desert"], ["הרים ושדות ירוקים","את הים","עיר גדולה","מדבר"], 0, "כתוב 'saw mountains and green fields'."),
      ],
    ),
    R(
      "A Winter Cold (הצטננות בחורף)",
      "Dear teacher, my son Ori is sick today and he can't come to school. He has a cold, his throat hurts, and he has a high temperature. The doctor told him to stay in bed for two days and drink a lot of hot tea with honey. Could you please send me his homework by email? He wants to do it when he feels better. Thank you.",
      "למורה שלום, הבן שלי אורי חולה היום והוא לא יכול לבוא לבית הספר. יש לו הצטננות, כואב לו הגרון ויש לו חום גבוה. הרופא אמר לו להישאר במיטה יומיים ולשתות הרבה תה חם עם דבש. תוכלי בבקשה לשלוח לי את שיעורי הבית שלו במייל? הוא רוצה להכין אותם כשירגיש טוב יותר. תודה.",
      [
        g("throat", "noun", "החלק בצוואר שדרכו עובר האוכל", "His throat hurts.", "גרון"),
        g("temperature", "noun", "כמה חם הגוף", "He has a high temperature.", "חום"),
        g("cold", "noun", "מחלה קלה עם נזלת", "He has a cold.", "הצטננות"),
      ],
      [
        q("How long must Ori stay in bed?", "כמה זמן אורי צריך להישאר במיטה?", ["Two days","One week","One day","Five days"], ["יומיים","שבוע","יום אחד","חמישה ימים"], 0, "כתוב 'stay in bed for two days'."),
        q("What does the parent ask the teacher?", "מה ההורה מבקש מהמורה?", ["To send the homework by email","To call the doctor","To visit Ori","To give Ori a test"], ["לשלוח את שיעורי הבית במייל","להתקשר לרופא","לבקר את אורי","לתת לאורי מבחן"], 0, "כתוב 'Could you please send me his homework by email?'."),
      ],
    ),
    R(
      "Rules for the Dog Park (כללים לגינת הכלבים)",
      "Welcome to the dog park! Please read these rules. Dogs must be on a leash until they are inside the gate. Always close the gate behind you. Clean up after your dog; there are free bags next to the bench. Children under twelve must come with an adult. The park is open from six in the morning until ten at night. Thank you, and have fun!",
      "ברוכים הבאים לגינת הכלבים! בבקשה קראו את הכללים האלה. כלבים חייבים להיות ברצועה עד שהם בפנים, אחרי השער. תמיד סגרו את השער אחריכם. נקו אחרי הכלב שלכם; יש שקיות בחינם ליד הספסל. ילדים מתחת לגיל שתים עשרה חייבים לבוא עם מבוגר. הגינה פתוחה משש בבוקר עד עשר בלילה. תודה, ותיהנו!",
      [
        g("leash", "noun", "חבל שמחזיקים בו כלב", "Dogs must be on a leash.", "רצועה"),
        g("gate", "noun", "דלת בגדר", "Always close the gate.", "שער"),
        g("bench", "noun", "כיסא ארוך בפארק", "The bags are next to the bench.", "ספסל"),
      ],
      [
        q("Where are the free bags?", "איפה השקיות בחינם?", ["Next to the bench","At the gate","On the fence","Under the tree"], ["ליד הספסל","בשער","על הגדר","מתחת לעץ"], 0, "כתוב 'there are free bags next to the bench'."),
        q("Who must come with an adult?", "מי חייב לבוא עם מבוגר?", ["Children under twelve","All dogs","Everyone","Children over twelve"], ["ילדים מתחת לגיל שתים עשרה","כל הכלבים","כולם","ילדים מעל גיל שתים עשרה"], 0, "כתוב 'Children under twelve must come with an adult'."),
      ],
    ),
    R(
      "The School Garden (הגינה של בית הספר)",
      "Our class has a small garden behind the school. In the winter we planted tomatoes, carrots and some flowers. Every morning two students water the plants, and this week it was my turn. Yesterday we picked the first tomatoes and made a salad for the whole class. It tasted better than any salad from the shop!",
      "לכיתה שלנו יש גינה קטנה מאחורי בית הספר. בחורף שתלנו עגבניות, גזרים וכמה פרחים. בכל בוקר שני תלמידים משקים את הצמחים, והשבוע היה תורי. אתמול קטפנו את העגבניות הראשונות והכנו סלט לכל הכיתה. הוא היה טעים יותר מכל סלט מהחנות!",
      [
        g("turn", "noun", "הזמן שלך לעשות משהו", "This week it was my turn.", "תור"),
        g("pick", "verb", "לקחת פרי או ירק מהצמח", "We picked the first tomatoes.", "לקטוף"),
      ],
      [
        q("Where is the garden?", "איפה הגינה?", ["Behind the school","On the roof","Next to the writer's home","In the city park"], ["מאחורי בית הספר","על הגג","ליד הבית של הכותב","בפארק העירוני"], 0, "כתוב 'a small garden behind the school'."),
        q("What did they make with the first tomatoes?", "מה הם הכינו מהעגבניות הראשונות?", ["A salad for the whole class","Soup","Pizza","Juice"], ["סלט לכל הכיתה","מרק","פיצה","מיץ"], 0, "כתוב 'made a salad for the whole class'."),
      ],
    ),
    R(
      "Our Orange Fish (הדגים הכתומים שלנו)",
      "We have three small orange fish in a big glass bowl in the living room. Taking care of them is easy, but you have to do it every day. I give them a little food every morning, not too much. Once a week my mom and I clean the water. When we go on vacation, our neighbor comes in and feeds them for us.",
      "יש לנו שלושה דגים כתומים קטנים בקערת זכוכית גדולה בסלון. לטפל בהם זה קל, אבל צריך לעשות את זה כל יום. אני נותן להם קצת אוכל כל בוקר, לא יותר מדי. פעם בשבוע אמא שלי ואני מנקים את המים. כשאנחנו נוסעים לחופשה, השכנה שלנו נכנסת ומאכילה אותם בשבילנו.",
      [
        g("take care of", "verb", "לדאוג למישהו או למשהו", "I take care of our fish.", "לטפל ב"),
        g("once", "adverb", "פעם אחת", "We clean the water once a week.", "פעם אחת"),
      ],
      [
        q("How often do they clean the water?", "באיזו תדירות הם מנקים את המים?", ["Once a week","Every day","Once a year","Never"], ["פעם בשבוע","כל יום","פעם בשנה","אף פעם"], 0, "כתוב 'Once a week my mom and I clean the water'."),
        q("Who feeds the fish when the family is on vacation?", "מי מאכיל את הדגים כשהמשפחה בחופשה?", ["The neighbor","The writer's grandma","A friend from school","Nobody"], ["השכנה","הסבתא של הכותב","חבר מבית הספר","אף אחד"], 0, "כתוב 'our neighbor comes in and feeds them'."),
      ],
    ),
    R(
      "Friday Errands (סידורים ביום שישי)",
      "Every Friday morning my dad and I do the errands together. First we buy fresh bread at the bakery. Then we stop at the flower shop, because Mom loves flowers on the table for Shabbat. After that we pick up Dad's clean suit from the dry cleaner. We are always home before noon, tired but happy.",
      "בכל יום שישי בבוקר אבא שלי ואני עושים ביחד את הסידורים. קודם אנחנו קונים לחם טרי במאפייה. אחר כך אנחנו עוצרים בחנות הפרחים, כי אמא אוהבת פרחים על השולחן לשבת. אחרי זה אנחנו אוספים את החליפה הנקייה של אבא מהניקוי היבש. אנחנו תמיד בבית לפני הצהריים, עייפים אבל שמחים.",
      [
        g("errand", "noun", "דבר קטן שצריך לעשות מחוץ לבית", "We do the errands on Friday.", "סידור"),
        g("bakery", "noun", "חנות של לחם ועוגות", "We buy bread at the bakery.", "מאפייה"),
        g("dry cleaner", "noun", "מקום שמנקה בגדים", "Dad's suit is at the dry cleaner.", "ניקוי יבש"),
      ],
      [
        q("Where do they go first?", "לאן הם הולכים קודם?", ["To the bakery","To the flower shop","To the dry cleaner","To the market"], ["למאפייה","לחנות הפרחים","לניקוי היבש","לשוק"], 0, "כתוב 'First we buy fresh bread at the bakery'."),
        q("Why do they buy flowers?", "למה הם קונים פרחים?", ["Mom loves flowers on the table for Shabbat","It is Mom's birthday","They are cheap on Friday","Dad works at the flower shop"], ["אמא אוהבת פרחים על השולחן לשבת","זה יום ההולדת של אמא","הם זולים ביום שישי","אבא עובד בחנות הפרחים"], 0, "כתוב 'Mom loves flowers on the table for Shabbat'."),
      ],
    ),
    R(
      "Where Is My Suitcase? (איפה המזוודה שלי?)",
      "When we landed in London, everyone took their bags, but my suitcase did not come. I waited for thirty minutes. Then I went to a desk and filled out a form. The woman there was very kind. She said, “Don't worry, it is probably still in Tel Aviv.” The next day a driver brought my suitcase to the hotel. Everything was inside.",
      "כשנחתנו בלונדון, כולם לקחו את התיקים שלהם, אבל המזוודה שלי לא הגיעה. חיכיתי שלושים דקות. אז הלכתי לדלפק ומילאתי טופס. האישה שם הייתה נחמדה מאוד. היא אמרה: “אל תדאגי, היא כנראה עדיין בתל אביב.” למחרת נהג הביא את המזוודה שלי למלון. הכול היה בפנים.",
      [
        g("suitcase", "noun", "תיק גדול לבגדים בנסיעה", "My suitcase is very heavy.", "מזוודה"),
        g("land", "verb", "לרדת עם המטוס לקרקע", "The plane landed at six.", "לנחות"),
        g("probably", "adverb", "כנראה", "It is probably still at the airport.", "כנראה"),
      ],
      [
        q("What did the writer do at the desk?", "מה עשתה הכותבת בדלפק?", ["She filled out a form","She bought a new bag","She called her mom","She took a taxi"], ["היא מילאה טופס","היא קנתה תיק חדש","היא התקשרה לאמא שלה","היא לקחה מונית"], 0, "כתוב 'I went to a desk and filled out a form'."),
        q("When did the suitcase arrive?", "מתי המזוודה הגיעה?", ["The next day","After thirty minutes","A week later","It never arrived"], ["למחרת","אחרי שלושים דקות","אחרי שבוע","היא אף פעם לא הגיעה"], 0, "כתוב 'The next day a driver brought my suitcase to the hotel'."),
      ],
    ),
    R(
      "Dinner by the Sea (ארוחת ערב ליד הים)",
      "For my sister's birthday, we went to a fish restaurant near the sea. We sat outside and watched the sun go down. My dad ordered fish for everyone, but I don't like fish, so I had pasta. At the end the waiters came with a cake and sang \"Happy Birthday.\" My sister's face was red, but she was very happy.",
      "ליום ההולדת של אחותי הלכנו למסעדת דגים ליד הים. ישבנו בחוץ וראינו את השמש שוקעת. אבא שלי הזמין דגים לכולם, אבל אני לא אוהב דגים, אז אכלתי פסטה. בסוף המלצרים באו עם עוגה ושרו “יום הולדת שמח”. הפנים של אחותי היו אדומות, אבל היא הייתה מאוד שמחה.",
      [
        g("waiter", "noun", "מי שמביא אוכל במסעדה", "The waiters came with a cake.", "מלצר"),
        g("outside", "adverb", "לא בתוך הבניין", "We sat outside.", "בחוץ"),
        g("pasta", "noun", "מאכל איטלקי מקמח, כמו ספגטי", "I had pasta for dinner.", "פסטה"),
      ],
      [
        q("Why didn't the writer eat fish?", "למה הכותב לא אכל דגים?", ["He doesn't like fish","There was no fish","The fish was too expensive","The fish was cold"], ["הוא לא אוהב דגים","לא היו דגים","הדגים היו יקרים מדי","הדגים היו קרים"], 0, "כתוב 'I don't like fish, so I had pasta'."),
        q("What did the waiters bring at the end?", "מה המלצרים הביאו בסוף?", ["A cake","The bill","More fish","Flowers"], ["עוגה","את החשבון","עוד דגים","פרחים"], 0, "כתוב 'the waiters came with a cake'."),
      ],
    ),
    R(
      "My Guitar Teacher (המורה שלי לגיטרה)",
      "I started guitar lessons in September. My teacher is a young musician who plays in a band at night. In the first month my fingers hurt a lot, and I wanted to stop. She told me that every beginner feels the same. Now I practice for twenty minutes every day, and last week I played my first whole song for my grandparents. They clapped and asked for another one!",
      "התחלתי שיעורי גיטרה בספטמבר. המורה שלי היא מוזיקאית צעירה שמנגנת בלהקה בלילות. בחודש הראשון האצבעות שלי כאבו מאוד, ורציתי להפסיק. היא אמרה לי שכל מתחיל מרגיש אותו דבר. עכשיו אני מתאמן עשרים דקות כל יום, ובשבוע שעבר ניגנתי את השיר השלם הראשון שלי לסבא ולסבתא. הם מחאו כפיים וביקשו עוד אחד!",
      [
        g("beginner", "noun", "מי שרק התחיל ללמוד", "Every beginner feels the same.", "מתחיל"),
        g("musician", "noun", "מי שמנגן מוזיקה", "My teacher is a young musician.", "מוזיקאי"),
        g("clap", "verb", "להכות כף ביד כדי להראות שאוהבים", "They clapped after the song.", "למחוא כפיים"),
      ],
      [
        q("Why did the writer want to stop at first?", "למה הכותב רצה להפסיק בהתחלה?", ["His fingers hurt","The teacher was angry","The guitar was broken","The lessons were expensive"], ["האצבעות שלו כאבו","המורה כעסה","הגיטרה הייתה שבורה","השיעורים היו יקרים"], 0, "כתוב 'my fingers hurt a lot, and I wanted to stop'."),
        q("How long does the writer practice every day?", "כמה זמן הכותב מתאמן כל יום?", ["Twenty minutes","Two hours","Ten minutes","One hour"], ["עשרים דקות","שעתיים","עשר דקות","שעה"], 0, "כתוב 'I practice for twenty minutes every day'."),
      ],
    ),
    R(
      "Learning to Code (לומדים לתכנת)",
      "This year I joined an after-school computer club. We are learning to write code and make simple games. My first game was about a cat that catches fish. It had a lot of mistakes, but our teacher helped me find them. Now I am making a game about a dog on a bus for my little brother. He tests every new part.",
      "השנה הצטרפתי לחוג מחשבים אחרי בית הספר. אנחנו לומדים לכתוב קוד ולהכין משחקים פשוטים. המשחק הראשון שלי היה על חתול שתופס דגים. היו בו הרבה טעויות, אבל המורה שלנו עזר לי למצוא אותן. עכשיו אני מכינה משחק על כלב באוטובוס בשביל אחי הקטן. הוא בודק כל חלק חדש.",
      [
        g("code", "noun", "מילים ומספרים שאומרים למחשב מה לעשות", "We write code in the club.", "קוד"),
        g("simple", "adjective", "קל, לא מסובך", "We make simple games.", "פשוט"),
      ],
      [
        q("What was the writer's first game about?", "על מה היה המשחק הראשון של הכותבת?", ["A cat that catches fish","A dog on a bus","A car race","A soccer match"], ["חתול שתופס דגים","כלב באוטובוס","מרוץ מכוניות","משחק כדורגל"], 0, "כתוב 'My first game was about a cat that catches fish'."),
        q("Who is the new game for?", "בשביל מי המשחק החדש?", ["Her little brother","Her teacher","The whole club","Her mother"], ["אחיה הקטן","המורה שלה","כל החוג","אמא שלה"], 0, "כתוב 'a game about a dog on a bus for my little brother'."),
      ],
    ),
    R(
      "A Sweet New Year (שנה טובה ומתוקה)",
      "Every year we eat the New Year holiday dinner at my grandparents' house. This year there were twenty-two of us, so my uncle brought extra tables from his office. Before dinner we ate apples with honey for a sweet year. Grandma cooked for three days, and there was a lot of food. After dinner the kids played outside, and the adults talked until midnight.",
      "בכל שנה אנחנו אוכלים את ארוחת החג של ראש השנה בבית של סבא וסבתא שלי. השנה היינו עשרים ושניים אנשים, אז הדוד שלי הביא שולחנות נוספים מהמשרד שלו. לפני הארוחה אכלנו תפוחים בדבש לשנה מתוקה. סבתא בישלה שלושה ימים, והיה הרבה אוכל. אחרי הארוחה הילדים שיחקו בחוץ, והמבוגרים דיברו עד חצות.",
      [
        g("extra", "adjective", "יותר ממה שיש בדרך כלל", "My uncle brought extra tables.", "נוסף"),
        g("adult", "noun", "אדם גדול, לא ילד", "The adults talked until midnight.", "מבוגר"),
      ],
      [
        q("Why did the uncle bring extra tables?", "למה הדוד הביא שולחנות נוספים?", ["There were twenty-two people","Grandma's tables were broken","For a party at his office","For the children's games"], ["היו עשרים ושניים אנשים","השולחנות של סבתא היו שבורים","בשביל מסיבה במשרד שלו","בשביל המשחקים של הילדים"], 0, "כתוב 'there were twenty-two of us, so my uncle brought extra tables'."),
        q("What did they eat before dinner?", "מה הם אכלו לפני הארוחה?", ["Apples with honey","Chocolate cake","Chicken soup","Bread with butter"], ["תפוחים בדבש","עוגת שוקולד","מרק עוף","לחם עם חמאה"], 0, "כתוב 'Before dinner we ate apples with honey'."),
      ],
    ),
    R(
      "The Umbrella on the Bus (המטרייה באוטובוס)",
      "On a rainy morning I left my umbrella on the bus. It was a present from my aunt, so I was very sad. In the afternoon I went to the lost and found office at the main bus station. The man there opened a big box full of umbrellas. I looked for ten minutes, and there it was, my green umbrella with yellow spots!",
      "בבוקר גשום שכחתי את המטרייה שלי באוטובוס. היא הייתה מתנה מהדודה שלי, אז הייתי עצובה מאוד. אחר הצהריים הלכתי למשרד האבדות והמציאות בתחנה המרכזית. האיש שם פתח קופסה גדולה מלאה במטריות. חיפשתי עשר דקות, והנה היא, המטרייה הירוקה שלי עם הנקודות הצהובות!",
      [
        g("umbrella", "noun", "דבר שמחזיקים מעל הראש בגשם", "Take an umbrella, it is raining.", "מטרייה"),
        g("spot", "noun", "נקודה קטנה בצבע אחר", "It is green with yellow spots.", "נקודה"),
      ],
      [
        q("Why was the umbrella special?", "למה המטרייה הייתה מיוחדת?", ["It was a present from her aunt","It was very expensive","It was new","It was her first umbrella"], ["היא הייתה מתנה מהדודה שלה","היא הייתה יקרה מאוד","היא הייתה חדשה","זו הייתה המטרייה הראשונה שלה"], 0, "כתוב 'It was a present from my aunt'."),
        q("Where did she find it?", "איפה היא מצאה אותה?", ["In a box at the lost and found office","On the next bus","At her aunt's house","In the street"], ["בקופסה במשרד האבדות והמציאות","באוטובוס הבא","בבית של הדודה","ברחוב"], 0, "כתוב 'a big box full of umbrellas'."),
      ],
    ),
    R(
      "Bikes for Rent (אופניים להשכרה)",
      "City Bikes: Rent a bike in the city center! Find a green bike at any of our twenty stations. Pay with a credit card on the screen and the bike will open. The first thirty minutes are free. After that, it costs five shekels for every hour. Please return the bike to any station and lock it. Riders under sixteen must wear a helmet.",
      "אופני העיר: שכרו אופניים במרכז העיר! מצאו אופניים ירוקים בכל אחת מעשרים התחנות שלנו. שלמו בכרטיס אשראי על המסך והאופניים ייפתחו. שלושים הדקות הראשונות בחינם. אחרי זה, המחיר הוא חמישה שקלים לכל שעה. נא להחזיר את האופניים לאחת התחנות ולנעול אותם. רוכבים מתחת לגיל שש עשרה חייבים לחבוש קסדה.",
      [
        g("rent", "verb", "לשלם כדי להשתמש במשהו לזמן קצר", "We rented a bike for a day.", "לשכור"),
        g("rider", "noun", "מי שרוכב על אופניים או סוס", "Every rider must be careful.", "רוכב"),
        g("helmet", "noun", "כובע קשה ששומר על הראש", "Riders under sixteen must wear a helmet.", "קסדה"),
      ],
      [
        q("How much do the first thirty minutes cost?", "כמה עולות שלושים הדקות הראשונות?", ["Nothing","Five shekels","Twenty shekels","Sixteen shekels"], ["כלום","חמישה שקלים","עשרים שקלים","שישה עשר שקלים"], 0, "כתוב 'The first thirty minutes are free'."),
        q("Who must wear a helmet?", "מי חייב לחבוש קסדה?", ["Riders under sixteen","All riders","Only tourists","Riders over sixteen"], ["רוכבים מתחת לגיל שש עשרה","כל הרוכבים","רק תיירים","רוכבים מעל גיל שש עשרה"], 0, "כתוב 'Riders under sixteen must wear a helmet'."),
      ],
    ),
    R(
      "Before the Big Game (לפני המשחק הגדול)",
      "Tomorrow is our volleyball final, and I feel nervous. My stomach hurts, and I can't stop thinking about it. My coach told me that everyone feels nervous before a big game. She said, \"Breathe slowly, eat a good dinner and go to bed early.\" I am going to try. Win or lose, I will do my best.",
      "מחר הגמר שלנו בכדורעף, ואני מרגישה לחוצה. כואבת לי הבטן, ואני לא מפסיקה לחשוב על זה. המאמנת אמרה לי שכולם לחוצים לפני משחק גדול. היא אמרה: “תנשמי לאט, תאכלי ארוחת ערב טובה ותלכי לישון מוקדם.” אני אנסה. ננצח או נפסיד, אני אעשה כמיטב יכולתי.",
      [
        g("coach", "noun", "מי שמאמן קבוצת ספורט", "My coach helps me before games.", "מאמן"),
        g("stomach", "noun", "הבטן, איפה שהאוכל נמצא בגוף", "My stomach hurts.", "בטן, קיבה"),
        g("breathe", "verb", "להכניס ולהוציא אוויר", "Breathe slowly.", "לנשום"),
      ],
      [
        q("How does the writer feel?", "איך הכותבת מרגישה?", ["Nervous","Bored","Angry","Sleepy"], ["לחוצה","משועממת","כועסת","ישנונית"], 0, "כתוב 'I feel nervous'."),
        q("What did the coach tell her to do?", "מה המאמנת אמרה לה לעשות?", ["Go to bed early","Practice all night","Eat nothing","Stay at home tomorrow"], ["ללכת לישון מוקדם","להתאמן כל הלילה","לא לאכול כלום","להישאר בבית מחר"], 0, "כתוב 'go to bed early'."),
      ],
    ),
    R(
      "A Drawing a Day (ציור אחד ביום)",
      "In January I made a promise to myself: one drawing every day for a whole year. I carry a small notebook and a pencil in my bag. Some days I draw people on the bus, and some days I draw my cat or a cup of tea. Not every drawing is good, but my mom says my faces look much better now. Today is day one hundred and twelve!",
      "בינואר הבטחתי לעצמי הבטחה: ציור אחד כל יום במשך שנה שלמה. אני נושאת מחברת קטנה ועיפרון בתיק. יש ימים שאני מציירת אנשים באוטובוס, ויש ימים שאני מציירת את החתול שלי או כוס תה. לא כל ציור טוב, אבל אמא שלי אומרת שהפרצופים שלי נראים הרבה יותר טוב עכשיו. היום זה היום המאה ושנים עשר!",
      [
        g("promise", "noun", "מה שאומרים שבטוח נעשה", "I made a promise to myself.", "הבטחה"),
        g("drawing", "noun", "תמונה שעושים בעיפרון", "I make one drawing every day.", "ציור"),
        g("whole", "adjective", "כל ה..., מההתחלה עד הסוף", "I will draw for a whole year.", "שלם"),
      ],
      [
        q("What does the writer carry in her bag?", "מה הכותבת נושאת בתיק?", ["A small notebook and a pencil","A camera","A big painting","A book about cats"], ["מחברת קטנה ועיפרון","מצלמה","ציור גדול","ספר על חתולים"], 0, "כתוב 'I carry a small notebook and a pencil in my bag'."),
        q("What does her mom say?", "מה אמא שלה אומרת?", ["Her faces look much better now","She must stop drawing","She must draw only the cat","All her drawings are bad"], ["הפרצופים שלה נראים הרבה יותר טוב עכשיו","היא חייבת להפסיק לצייר","היא חייבת לצייר רק את החתול","כל הציורים שלה גרועים"], 0, "כתוב 'my mom says my faces look much better now'."),
      ],
    ),
    R(
      "The End-of-Year Party (מסיבת סוף השנה)",
      "On the last day of school our class had a party. Everyone brought something to eat: cakes, fruit, cookies and drinks. We put the tables together and played music. Then each student wrote a short message to our teacher in a big card. She read it and cried a little. It was a happy day and a sad day at the same time.",
      "ביום האחרון של הלימודים הכיתה שלנו עשתה מסיבה. כל אחד הביא משהו לאכול: עוגות, פירות, עוגיות ושתייה. חיברנו את השולחנות והשמענו מוזיקה. אחר כך כל תלמיד כתב הודעה קצרה למורה שלנו בכרטיס גדול. היא קראה אותו ובכתה קצת. זה היה יום שמח ויום עצוב באותו זמן.",
      [
        g("message", "noun", "כמה מילים שכותבים למישהו", "Each student wrote a short message.", "הודעה, ברכה"),
        g("cry", "verb", "כשיוצאים מים מהעיניים", "She read the card and cried.", "לבכות"),
      ],
      [
        q("What did the students write?", "מה התלמידים כתבו?", ["A short message to the teacher in a big card","A long test","A poem about summer","Their names on the board"], ["הודעה קצרה למורה בכרטיס גדול","מבחן ארוך","שיר על הקיץ","את השמות שלהם על הלוח"], 0, "כתוב 'each student wrote a short message to our teacher in a big card'."),
        q("What did the teacher do when she read the card?", "מה המורה עשתה כשקראה את הכרטיס?", ["She cried a little","She was angry","She went home","She threw it away"], ["בכתה קצת","כעסה","הלכה הביתה","זרקה אותו"], 0, "כתוב 'She read it and cried a little'."),
      ],
    ),
    R(
      "Washing the Car with Dad (שוטפים את המכונית עם אבא)",
      "On Friday afternoon Dad asked me to help him wash the car. We filled two buckets with water and soap. I washed the windows, and Dad cleaned the wheels. Then my little sister came out and started to throw water at us. Suddenly everybody was wet, and we laughed a lot. In the end the car was clean, but we all needed clean clothes.",
      "ביום שישי אחר הצהריים אבא ביקש ממני לעזור לו לשטוף את המכונית. מילאנו שני דליים במים וסבון. אני שטפתי את החלונות, ואבא ניקה את הגלגלים. אז אחותי הקטנה יצאה והתחילה לזרוק עלינו מים. פתאום כולם היו רטובים, וצחקנו הרבה. בסוף המכונית הייתה נקייה, אבל כולנו היינו צריכים בגדים נקיים.",
      [
        g("soap", "noun", "משהו שמנקים איתו עם מים", "We filled the buckets with water and soap.", "סבון"),
        g("wheel", "noun", "החלק העגול של מכונית", "Dad cleaned the wheels.", "גלגל"),
        g("suddenly", "adverb", "מהר ובלי שחיכו לזה", "Suddenly everybody was wet.", "פתאום"),
      ],
      [
        q("What did the writer wash?", "מה הכותב שטף?", ["The windows","The wheels","The garden","The dog"], ["את החלונות","את הגלגלים","את הגינה","את הכלב"], 0, "כתוב 'I washed the windows'."),
        q("Why did they all need clean clothes?", "למה כולם היו צריכים בגדים נקיים?", ["Everybody got wet","It started to rain","They fell in the garden","Their clothes were too old"], ["כולם נרטבו","התחיל לרדת גשם","הם נפלו בגינה","הבגדים שלהם היו ישנים מדי"], 0, "כתוב 'Suddenly everybody was wet'."),
      ],
    ),
    R(
      "My First Library Card (כרטיס הספרייה הראשון שלי)",
      "When I turned eight, my mom took me to the town library to get my own card. I wrote my name on a form, and the librarian took my photo. Then she gave me a small blue card. I can borrow three books at a time and keep them for two weeks. That first day I chose a book about space.",
      "כשמלאו לי שמונה, אמא שלי לקחה אותי לספרייה העירונית כדי לקבל כרטיס משלי. כתבתי את השם שלי על טופס, והספרנית צילמה אותי. אחר כך היא נתנה לי כרטיס כחול קטן. אני יכולה לשאול שלושה ספרים בכל פעם ולהחזיק אותם שבועיים. ביום הראשון ההוא בחרתי ספר על החלל.",
      [
        g("borrow", "verb", "לקחת משהו לזמן קצר ולהחזיר", "I borrow books from the library.", "לשאול"),
        g("space", "noun", "המקום שבו נמצאים הכוכבים", "I chose a book about space.", "חלל"),
        g("librarian", "noun", "מי שעובד בספרייה", "The librarian took my photo.", "ספרן, ספרנית"),
      ],
      [
        q("How many books can she borrow at a time?", "כמה ספרים היא יכולה לשאול בכל פעם?", ["Three","One","Five","Ten"], ["שלושה","אחד","חמישה","עשרה"], 0, "כתוב 'three books at a time'."),
        q("What did she choose on the first day?", "מה היא בחרה ביום הראשון?", ["A book about space","A book about animals","A comic book","A cookbook"], ["ספר על החלל","ספר על חיות","ספר קומיקס","ספר בישול"], 0, "כתוב 'a book about space'."),
      ],
    ),
    R(
      "A Weekend in Eilat (סוף שבוע באילת)",
      "Dear diary, we arrived in Eilat on Thursday evening after a five-hour drive. On Friday morning we swam in the Red Sea and saw colorful fish under the water. In the afternoon it was too hot to walk, so we rested in the hotel. On Saturday we visited the mountains near the city. I am tired, but it was a great weekend.",
      "יומני היקר, הגענו לאילת ביום חמישי בערב אחרי נסיעה של חמש שעות. ביום שישי בבוקר שחינו בים סוף וראינו דגים צבעוניים מתחת למים. אחר הצהריים היה חם מדי ללכת, אז נחנו במלון. בשבת ביקרנו בהרים ליד העיר. אני עייפה, אבל זה היה סוף שבוע נהדר.",
      [
        g("colorful", "adjective", "עם הרבה צבעים", "I saw colorful fish.", "צבעוני"),
        g("rest", "verb", "לנוח, לא לעבוד", "We rested in the hotel.", "לנוח"),
      ],
      [
        q("How long was the drive to Eilat?", "כמה זמן נמשכה הנסיעה לאילת?", ["Five hours","Two hours","One hour","Ten hours"], ["חמש שעות","שעתיים","שעה אחת","עשר שעות"], 0, "כתוב 'after a five-hour drive'."),
        q("Why did they stay in the hotel on Friday afternoon?", "למה הם נשארו במלון ביום שישי אחר הצהריים?", ["It was too hot to walk","It was raining","They were sick","The beach was closed"], ["היה חם מדי ללכת","ירד גשם","הם היו חולים","החוף היה סגור"], 0, "כתוב 'it was too hot to walk, so we rested in the hotel'."),
      ],
    ),
    R(
      "A Note from the School Nurse (פתק מאחות בית הספר)",
      "Dear parents, the weather is going to be very hot next week. Please send your child to school with a big bottle of water and a hat. Children must not play in the sun at lunchtime, so they will play in the gym. If your child feels sick or has a headache, they can come to my room at any time. Thank you, the school nurse.",
      "הורים יקרים, מזג האוויר יהיה חם מאוד בשבוע הבא. בבקשה שלחו את הילד שלכם לבית הספר עם בקבוק מים גדול וכובע. אסור לילדים לשחק בשמש בהפסקת הצהריים, ולכן הם ישחקו באולם. אם הילד שלכם מרגיש לא טוב או שכואב לו הראש, הוא יכול לבוא לחדר שלי בכל זמן. תודה, אחות בית הספר.",
      [
        g("nurse", "noun", "מי שעוזרת לחולים ועובדת עם רופאים", "The school nurse helps sick children.", "אחות"),
        g("headache", "noun", "כאב ראש", "I have a headache.", "כאב ראש"),
        g("lunchtime", "noun", "הזמן של ארוחת הצהריים", "We play outside at lunchtime.", "שעת הצהריים"),
      ],
      [
        q("What must children bring next week?", "מה הילדים צריכים להביא בשבוע הבא?", ["A bottle of water and a hat","A warm coat","An umbrella","A book"], ["בקבוק מים וכובע","מעיל חם","מטרייה","ספר"], 0, "כתוב 'a big bottle of water and a hat'."),
        q("Where will children play at lunchtime?", "איפה הילדים ישחקו בהפסקת הצהריים?", ["In the gym","In the sun","In the park","At the beach"], ["באולם","בשמש","בפארק","בחוף"], 0, "כתוב 'they will play in the gym'."),
      ],
    ),
    R(
      "A Book I Could Not Stop Reading (ספר שלא יכולתי להפסיק לקרוא)",
      "Last week my cousin lent me a mystery novel. I started it on Thursday evening and planned to read only one chapter. But every chapter ended with a new question, and I could not stop. I read until midnight, and on Friday I finished it on the bus. Now I know who the thief was, but I can't tell my friends, because they want to read it too!",
      "בשבוע שעבר בן הדוד שלי השאיל לי רומן מתח. התחלתי אותו ביום חמישי בערב ותכננתי לקרוא רק פרק אחד. אבל כל פרק נגמר בשאלה חדשה, ולא יכולתי להפסיק. קראתי עד חצות, וביום שישי סיימתי אותו באוטובוס. עכשיו אני יודע מי היה הגנב, אבל אני לא יכול לספר לחברים שלי, כי גם הם רוצים לקרוא אותו!",
      [
        g("novel", "noun", "ספר ארוך עם סיפור", "My cousin lent me a novel.", "רומן"),
        g("chapter", "noun", "חלק של ספר", "I read only one chapter.", "פרק"),
        g("thief", "noun", "מי שלוקח דברים של אחרים", "Who was the thief?", "גנב"),
      ],
      [
        q("Who lent the writer the book?", "מי השאיל לכותב את הספר?", ["His cousin","A teacher","The library","A friend from school"], ["בן הדוד שלו","מורה","הספרייה","חבר מבית הספר"], 0, "כתוב 'my cousin lent me a mystery novel'."),
        q("Where did the writer finish the book?", "איפה הכותב סיים את הספר?", ["On the bus","In bed","At school","In the library"], ["באוטובוס","במיטה","בבית הספר","בספרייה"], 0, "כתוב 'on Friday I finished it on the bus'."),
      ],
    ),
    R(
      "My Little Brother's First Day (היום הראשון של אחי הקטן)",
      "Today my little brother started first grade. He was very excited and got up at six o'clock. He put on his new shoes and carried a bag that was almost bigger than him. At the school door he held Mom's hand and did not want to go in. Then he saw a friend from kindergarten and ran into the class without saying goodbye.",
      "היום אחי הקטן התחיל כיתה א׳. הוא היה נרגש מאוד וקם בשש. הוא נעל את הנעליים החדשות שלו וסחב תיק שהיה כמעט גדול ממנו. ליד הדלת של בית הספר הוא החזיק את היד של אמא ולא רצה להיכנס. ואז הוא ראה חבר מהגן ורץ לתוך הכיתה בלי להגיד שלום.",
      [
        g("kindergarten", "noun", "המקום שבו ילדים קטנים לומדים לפני בית הספר", "He saw a friend from kindergarten.", "גן ילדים"),
        g("excited", "adjective", "שמח מאוד ומחכה למשהו", "He was very excited.", "נרגש"),
      ],
      [
        q("What time did the little brother get up?", "באיזו שעה האח הקטן קם?", ["At six o'clock","At eight o'clock","At nine o'clock","At five o'clock"], ["בשש","בשמונה","בתשע","בחמש"], 0, "כתוב 'got up at six o'clock'."),
        q("Why did he run into the class?", "למה הוא רץ לתוך הכיתה?", ["He saw a friend from kindergarten","The teacher called him","It started to rain","Mom told him to run"], ["הוא ראה חבר מהגן","המורה קראה לו","התחיל לרדת גשם","אמא אמרה לו לרוץ"], 0, "כתוב 'he saw a friend from kindergarten and ran into the class'."),
      ],
    ),
    R(
      "Looking After My Cousin (שומרת על בן הדוד שלי)",
      "Last night my aunt and uncle went to a wedding, and I looked after my cousin. He is five. First we built a tall tower with blocks, and then I made him pasta for dinner. At eight he took a bath and went to bed. I read him two stories, and he fell asleep before the end of the second one. It was easier than I thought.",
      "אתמול בערב הדודה והדוד שלי הלכו לחתונה, ואני שמרתי על בן הדוד שלי. הוא בן חמש. קודם בנינו מגדל גבוה מקוביות, ואחר כך הכנתי לו פסטה לארוחת ערב. בשמונה הוא התרחץ ונכנס למיטה. קראתי לו שני סיפורים, והוא נרדם לפני הסוף של השני. זה היה יותר קל ממה שחשבתי.",
      [
        g("look after", "verb", "לשמור על מישהו", "I looked after my cousin.", "לשמור על"),
        g("tower", "noun", "בניין גבוה וצר", "We built a tall tower.", "מגדל"),
        g("asleep", "adjective", "ישן", "He fell asleep.", "ישן, נרדם"),
      ],
      [
        q("Where did the aunt and uncle go?", "לאן הדודה והדוד הלכו?", ["To a wedding","To the movie theater","To work","To the hospital"], ["לחתונה","לקולנוע","לעבודה","לבית החולים"], 0, "כתוב 'went to a wedding'."),
        q("When did the cousin fall asleep?", "מתי בן הדוד נרדם?", ["Before the end of the second story","After the first story","At midnight","During dinner"], ["לפני הסוף של הסיפור השני","אחרי הסיפור הראשון","בחצות","בזמן ארוחת הערב"], 0, "כתוב 'he fell asleep before the end of the second one'."),
      ],
    ),
    R(
      "The Old Man at the Market (האיש הזקן בשוק)",
      "In our market there is an old man who sells oranges. He has worked there for forty years. He always remembers the names of his customers and asks about their families. When children come with their parents, he gives each child a free orange. His oranges are not the cheapest, but people still wait in line to buy from him.",
      "בשוק שלנו יש איש זקן שמוכר תפוזים. הוא עובד שם כבר ארבעים שנה. הוא תמיד זוכר את השמות של הלקוחות שלו ושואל על המשפחות שלהם. כשילדים באים עם ההורים שלהם, הוא נותן לכל ילד תפוז בחינם. התפוזים שלו לא הכי זולים, אבל אנשים עדיין עומדים בתור כדי לקנות ממנו.",
      [
        g("customer", "noun", "מי שקונה בחנות", "He knows all his customers.", "לקוח"),
        g("line", "noun", "אנשים שעומדים אחד אחרי השני", "People wait in line.", "תור"),
      ],
      [
        q("How long has he worked at the market?", "כמה זמן הוא עובד בשוק?", ["For forty years","For four years","For one year","For fourteen years"], ["ארבעים שנה","ארבע שנים","שנה אחת","ארבע עשרה שנה"], 0, "כתוב 'He has worked there for forty years'."),
        q("What does he give children?", "מה הוא נותן לילדים?", ["A free orange","Candy","A small toy","Some money"], ["תפוז בחינם","ממתק","צעצוע קטן","קצת כסף"], 0, "כתוב 'he gives each child a free orange'."),
      ],
    ),
    R(
      "No Money on My Bus Card (אין כסף בכרטיס האוטובוס)",
      "This morning I got on the bus and put my card on the machine. It made a loud noise, and the screen said there was no money on it. I did not have any cash. I was very embarrassed. Then an old woman behind me used her card for my ride too. I thanked her many times. This evening I put money on my card for the whole month.",
      "הבוקר עליתי לאוטובוס ושמתי את הכרטיס שלי על המכונה. היא השמיעה רעש חזק, ועל המסך היה כתוב שאין עליו כסף. לא היה לי מזומן. הייתי נבוך מאוד. אז אישה מבוגרת שעמדה מאחוריי השתמשה בכרטיס שלה גם בשביל הנסיעה שלי. הודיתי לה הרבה פעמים. הערב טענתי כסף בכרטיס שלי לכל החודש.",
      [
        g("cash", "noun", "כסף בשטרות ומטבעות", "I did not have any cash.", "מזומן"),
        g("embarrassed", "adjective", "מרגיש לא נוח מול אנשים", "I was embarrassed in front of everyone.", "נבוך"),
      ],
      [
        q("What was the problem with the bus card?", "מה הייתה הבעיה עם כרטיס האוטובוס?", ["There was no money on it","It was broken","It was lost","It was the wrong card"], ["לא היה עליו כסף","הוא היה שבור","הוא הלך לאיבוד","זה היה הכרטיס הלא נכון"], 0, "כתוב 'the screen said there was no money on it'."),
        q("Who helped the writer?", "מי עזר לכותב?", ["An old woman behind the writer","The bus driver","The writer's mom","A friend from school"], ["אישה מבוגרת מאחורי הכותב","נהג האוטובוס","אמא של הכותב","חבר מבית הספר"], 0, "כתוב 'an old woman behind me used her card for my ride too'."),
      ],
    ),
    R(
      "Walking to School (הולכים ברגל לבית הספר)",
      "This year my friend and I decided to walk to school instead of taking the bus. It takes us twenty-five minutes. At first my legs were tired, but now it feels easy. We talk the whole way, and sometimes we buy fresh bread at the bakery. When it rains, we still take the bus.",
      "השנה החבר שלי ואני החלטנו ללכת ברגל לבית הספר במקום לנסוע באוטובוס. זה לוקח לנו עשרים וחמש דקות. בהתחלה הרגליים שלי היו עייפות, אבל עכשיו זה מרגיש קל. אנחנו מדברים כל הדרך, ולפעמים קונים לחם טרי במאפייה. כשיורד גשם, אנחנו עדיין נוסעים באוטובוס.",
      [
        g("instead", "adverb", "במקום משהו אחר", "We walk instead of taking the bus.", "במקום"),
        g("fresh", "adjective", "חדש, שהוכן עכשיו", "We buy fresh bread.", "טרי"),
        g("bakery", "noun", "חנות שאופים ומוכרים בה לחם", "There is a bakery on our street.", "מאפייה"),
      ],
      [
        q("How long does the walk take?", "כמה זמן לוקחת ההליכה?", ["Twenty-five minutes","Ten minutes","One hour","Five minutes"], ["עשרים וחמש דקות","עשר דקות","שעה","חמש דקות"], 0, "כתוב 'It takes us twenty-five minutes'."),
        q("When do they take the bus?", "מתי הם נוסעים באוטובוס?", ["When it rains","Every Monday","When they are late","Never"], ["כשיורד גשם","בכל יום שני","כשהם מאחרים","אף פעם"], 0, "כתוב 'When it rains, we still take the bus'."),
      ],
    ),
    R(
      "Game Night (ערב משחקים)",
      "Every Tuesday evening my family turns off the TV and plays board games. My little sister always chooses the same game with animals and colors. My dad is very good at chess, but he hates losing. Last night I won against him for the first time! He was surprised, and then he laughed and asked for another game. We played until ten o'clock.",
      "כל יום שלישי בערב המשפחה שלי מכבה את הטלוויזיה ומשחקת במשחקי קופסה. אחותי הקטנה תמיד בוחרת את אותו משחק עם חיות וצבעים. אבא שלי טוב מאוד בשחמט, אבל הוא שונא להפסיד. אתמול בערב ניצחתי אותו בפעם הראשונה! הוא הופתע, ואז צחק וביקש עוד משחק. שיחקנו עד עשר.",
      [
        g("board game", "noun", "משחק על לוח, כמו שחמט", "We play board games on Tuesday.", "משחק קופסה"),
        g("chess", "noun", "משחק עם מלך ומלכה על לוח", "My dad is good at chess.", "שחמט"),
        g("against", "preposition", "נגד מישהו במשחק", "I won against my dad.", "נגד"),
      ],
      [
        q("When does the family play games?", "מתי המשפחה משחקת?", ["Every Tuesday evening","Every Saturday morning","Every Friday night","Only on holidays"], ["כל יום שלישי בערב","כל שבת בבוקר","כל יום שישי בלילה","רק בחגים"], 0, "כתוב 'Every Tuesday evening'."),
        q("What happened last night?", "מה קרה אתמול בערב?", ["The writer won against Dad at chess","Dad won every game","The sister cried","The TV was broken"], ["הכותב ניצח את אבא בשחמט","אבא ניצח בכל המשחקים","האחות בכתה","הטלוויזיה הייתה מקולקלת"], 0, "כתוב 'Last night I won against him for the first time'."),
      ],
    ),
    R(
      "The Drama Club Play (ההצגה של חוג הדרמה)",
      "Our drama club is putting on a play for the parents at the end of the month. I wanted to be the king, but the teacher gave me the part of a tree. At first I was sad. Then I found out that the tree has a funny song in the middle of the play. Now everyone says the tree is the best character!",
      "חוג הדרמה שלנו מעלה הצגה להורים בסוף החודש. רציתי להיות המלך, אבל המורה נתנה לי את התפקיד של עץ. בהתחלה הייתי עצוב. ואז גיליתי שלעץ יש שיר מצחיק באמצע ההצגה. עכשיו כולם אומרים שהעץ הוא הדמות הכי טובה!",
      [
        g("play", "noun", "סיפור ששחקנים מציגים על במה", "We are putting on a play.", "הצגה"),
        g("part", "noun", "הדמות ששחקן משחק", "I got the part of a tree.", "תפקיד"),
      ],
      [
        q("What part did the teacher give the writer?", "איזה תפקיד המורה נתנה לכותב?", ["A tree","The king","A dog","A teacher"], ["עץ","המלך","כלב","מורה"], 0, "כתוב 'the teacher gave me the part of a tree'."),
        q("Why does everyone like the tree now?", "למה כולם אוהבים את העץ עכשיו?", ["The tree has a funny song","The tree is the king","The tree has a lot of words","The tree does not come on stage"], ["לעץ יש שיר מצחיק","העץ הוא המלך","לעץ יש הרבה מילים","העץ לא עולה לבמה"], 0, "כתוב 'the tree has a funny song in the middle of the play'."),
      ],
    ),
    R(
      "Locked Out (נשארתי בחוץ)",
      "Yesterday I came home from school and found that my key was not in my bag. Nobody was home, and it started to rain. I knocked on the door of our old neighbor on the first floor. She gave me hot tea and cookies, and I did my homework at her kitchen table. At five my mom came home. Now our neighbor keeps an extra key for us.",
      "אתמול חזרתי הביתה מבית הספר וגיליתי שהמפתח שלי לא בתיק. אף אחד לא היה בבית, והתחיל לרדת גשם. דפקתי על הדלת של השכנה הזקנה שלנו בקומה הראשונה. היא נתנה לי תה חם ועוגיות, והכנתי שיעורי בית ליד שולחן המטבח שלה. בחמש אמא שלי הגיעה הביתה. עכשיו השכנה שלנו שומרת בשבילנו מפתח נוסף.",
      [
        g("knock", "verb", "להכות בדלת כדי שיפתחו", "I knocked on the door.", "לדפוק"),
        g("key", "noun", "חפץ שפותח דלת", "I lost my key.", "מפתח"),
      ],
      [
        q("What was not in the writer's bag?", "מה לא היה בתיק של הכותב?", ["The key","The phone","The homework","The lunch"], ["המפתח","הטלפון","שיעורי הבית","האוכל לצהריים"], 0, "כתוב 'my key was not in my bag'."),
        q("What does the neighbor keep now?", "מה השכנה שומרת עכשיו?", ["An extra key for the family","The writer's bag","An umbrella for the writer","The family's cat"], ["מפתח נוסף בשביל המשפחה","התיק של הכותב","מטרייה בשביל הכותב","החתול של המשפחה"], 0, "כתוב 'our neighbor keeps an extra key for us'."),
      ],
    ),
    R(
      "A Copy of the Key (העתק של המפתח)",
      "My son is starting middle school, and he will come home before me. So today we went to the key shop on Main Street. The man made a copy of our door key in five minutes. It cost fifteen shekels. My son put the key on a ring with a small ball. I hope he does not lose it!",
      "הבן שלי מתחיל חטיבת ביניים, והוא יחזור הביתה לפניי. אז היום הלכנו לחנות המפתחות ברחוב הראשי. האיש הכין העתק של מפתח הדלת שלנו בחמש דקות. זה עלה חמישה עשר שקלים. הבן שלי שם את המפתח על טבעת עם כדור קטן. אני מקווה שהוא לא יאבד אותו!",
      [
        g("copy", "noun", "דבר שנראה בדיוק כמו המקורי", "He made a copy of the key.", "העתק"),
        g("lose", "verb", "לא למצוא משהו שהיה לך", "Do not lose your key.", "לאבד"),
      ],
      [
        q("Why does the son need a key?", "למה הבן צריך מפתח?", ["He will come home before his parent","He lost his old key","He is moving to a new house","His friend asked for it"], ["הוא יחזור הביתה לפני ההורה","הוא איבד את המפתח הישן","הוא עובר לבית חדש","החבר שלו ביקש אותו"], 0, "כתוב 'he will come home before me'."),
        q("How much did the copy cost?", "כמה עלה ההעתק?", ["Fifteen shekels","Fifty shekels","Five shekels","It was free"], ["חמישה עשר שקלים","חמישים שקלים","חמישה שקלים","זה היה בחינם"], 0, "כתוב 'It cost fifteen shekels'."),
      ],
    ),
    R(
      "A Message from Paris (הודעה מפריז)",
      "Hi Grandma! We are in Paris, and it is beautiful. Yesterday we went up a very tall tower and saw the whole city. Today we took a boat on the river. The food is great, but everything is expensive. I have bought you a small present, but it is a surprise. We are flying home on Monday. See you soon! Love, Noa.",
      "היי סבתא! אנחנו בפריז, והיא יפהפייה. אתמול עלינו על מגדל גבוה מאוד וראינו את כל העיר. היום שטנו בסירה על הנהר. האוכל מעולה, אבל הכול יקר. קניתי לך מתנה קטנה, אבל זו הפתעה. אנחנו טסים הביתה ביום שני. נתראה בקרוב! אוהבת, נועה.",
      [
        g("tower", "noun", "בניין גבוה וצר", "We went up a tall tower.", "מגדל"),
        g("whole", "adjective", "כל, שלם", "We saw the whole city.", "כל, שלם"),
      ],
      [
        q("What did Noa do today?", "מה נועה עשתה היום?", ["She took a boat on the river","She went up a tower","She flew home","She went to a museum"], ["היא שטה בסירה על הנהר","היא עלתה על מגדל","היא טסה הביתה","היא הלכה למוזיאון"], 0, "כתוב 'Today we took a boat on the river'."),
        q("What does Noa say about the present?", "מה נועה אומרת על המתנה?", ["It is a surprise","It is very big","It was expensive","She forgot to buy it"], ["זו הפתעה","היא גדולה מאוד","היא הייתה יקרה","היא שכחה לקנות אותה"], 0, "כתוב 'I have bought you a small present, but it is a surprise'."),
      ],
    ),
    R(
      "My Morning Routine (שגרת הבוקר שלי)",
      "On school days my alarm rings at half past six. First I wash my face and brush my teeth. Then I get dressed and make my bed. At seven I eat breakfast with my brother, usually cereal with milk and a banana. I leave the house at twenty past seven. On Friday and Saturday I sleep until nine!",
      "בימי לימודים השעון המעורר שלי מצלצל בשש וחצי. קודם אני שוטף פנים ומצחצח שיניים. אחר כך אני מתלבש ומסדר את המיטה. בשבע אני אוכל ארוחת בוקר עם אחי, בדרך כלל דגני בוקר עם חלב ובננה. אני יוצא מהבית בשבע ועשרים. בשישי ובשבת אני ישן עד תשע!",
      [
        g("alarm", "noun", "שעון שמעיר אותך", "My alarm rings at six.", "שעון מעורר"),
        g("cereal", "noun", "דגני בוקר שאוכלים עם חלב", "I eat cereal with milk.", "דגני בוקר"),
        g("get dressed", "verb", "לשים בגדים", "I get dressed after I wash.", "להתלבש"),
      ],
      [
        q("What time does the alarm ring on school days?", "באיזו שעה השעון המעורר מצלצל בימי לימודים?", ["At half past six","At seven","At twenty past seven","At nine"], ["בשש וחצי","בשבע","בשבע ועשרים","בתשע"], 0, "כתוב 'my alarm rings at half past six'."),
        q("What does the writer usually eat for breakfast?", "מה הכותב אוכל בדרך כלל לארוחת בוקר?", ["Cereal with milk and a banana","Eggs and bread","Nothing","A cheese sandwich"], ["דגני בוקר עם חלב ובננה","ביצים ולחם","כלום","כריך גבינה"], 0, "כתוב 'usually cereal with milk and a banana'."),
      ],
    ),
    R(
      "A Strange Message (הודעה מוזרה)",
      "Yesterday I got a text message from a number I did not know. It said: You won a new phone! Click here and send us your address. I almost clicked, but then I remembered what our teacher told us. I did not answer, and I showed the message to my dad. He said it was a trick to steal information, and we blocked the number together.",
      "אתמול קיבלתי הודעת טקסט ממספר שלא הכרתי. היה כתוב בה: זכית בטלפון חדש! לחץ כאן ושלח לנו את הכתובת שלך. כמעט לחצתי, אבל אז נזכרתי במה שהמורה שלנו אמרה לנו. לא עניתי, והראיתי את ההודעה לאבא שלי. הוא אמר שזה תרגיל כדי לגנוב מידע, וחסמנו את המספר ביחד.",
      [
        g("trick", "noun", "משהו שעושים כדי לרמות", "The message was a trick.", "תרגיל"),
        g("steal", "verb", "לקחת משהו שלא שלך", "They want to steal information.", "לגנוב"),
        g("block", "verb", "לא לתת למישהו לשלוח לך הודעות", "We blocked the number.", "לחסום"),
      ],
      [
        q("What did the message say?", "מה היה כתוב בהודעה?", ["That the writer won a new phone","That school is closed","That Dad is late","That a friend is sick"], ["שהכותב זכה בטלפון חדש","שבית הספר סגור","שאבא מאחר","שחבר חולה"], 0, "כתוב 'You won a new phone!'."),
        q("What did the writer do?", "מה הכותב עשה?", ["He showed the message to his dad","He clicked and sent his address","He called the number","He sent it to his friends"], ["הראה את ההודעה לאבא שלו","לחץ ושלח את הכתובת שלו","התקשר למספר","שלח אותה לחברים שלו"], 0, "כתוב 'I did not answer, and I showed the message to my dad'."),
      ],
    ),
    R(
      "Helping a Friend with Math (עוזרים לחבר בחשבון)",
      "My friend Omer finds math very difficult, but he is great at drawing. So we made a deal. Twice a week I help him with his math homework, and he teaches me how to draw people's faces. After two months his math grades are better, and my pictures of people do not look like potatoes anymore!",
      "לחבר שלי עומר חשבון קשה מאוד, אבל הוא מצוין בציור. אז עשינו עסקה. פעמיים בשבוע אני עוזר לו בשיעורי הבית בחשבון, והוא מלמד אותי לצייר פנים של אנשים. אחרי חודשיים הציונים שלו בחשבון טובים יותר, והציורים שלי של אנשים כבר לא נראים כמו תפוחי אדמה!",
      [
        g("deal", "noun", "הסכם בין שני אנשים", "We made a deal.", "עסקה"),
        g("twice", "adverb", "פעמיים", "I help him twice a week.", "פעמיים"),
      ],
      [
        q("What does Omer teach the writer?", "מה עומר מלמד את הכותב?", ["How to draw faces","Math","How to play guitar","How to play soccer"], ["איך לצייר פנים","חשבון","איך לנגן בגיטרה","איך לשחק כדורגל"], 0, "כתוב 'he teaches me how to draw people's faces'."),
        q("How often does the writer help Omer?", "כמה פעמים הכותב עוזר לעומר?", ["Twice a week","Every day","Once a month","Only on Fridays"], ["פעמיים בשבוע","כל יום","פעם בחודש","רק בימי שישי"], 0, "כתוב 'Twice a week I help him'."),
      ],
    ),
    R(
      "Fifty Years Together (חמישים שנה ביחד)",
      "This month my grandparents are celebrating fifty years of marriage. My cousins and I wanted to give them something special. We collected old photos from everyone in the family and made a big album. On every page we wrote a short story about Grandma and Grandpa. When we gave it to them, Grandma cried, and Grandpa read every page twice.",
      "החודש סבא וסבתא שלי חוגגים חמישים שנות נישואים. בני הדודים שלי ואני רצינו לתת להם משהו מיוחד. אספנו תמונות ישנות מכל המשפחה והכנו אלבום גדול. בכל עמוד כתבנו סיפור קצר על סבתא וסבא. כשנתנו להם אותו, סבתא בכתה, וסבא קרא כל עמוד פעמיים.",
      [
        g("celebrate", "verb", "לעשות משהו מיוחד ביום שמח", "They are celebrating fifty years.", "לחגוג"),
        g("marriage", "noun", "החיים של בעל ואישה ביחד", "Fifty years of marriage is a long time.", "נישואים"),
        g("collect", "verb", "לאסוף דברים למקום אחד", "We collected old photos.", "לאסוף"),
      ],
      [
        q("What did the cousins make?", "מה בני הדודים הכינו?", ["A photo album","A cake","A video","A song"], ["אלבום תמונות","עוגה","סרטון","שיר"], 0, "כתוב 'made a big album'."),
        q("What did Grandpa do with the gift?", "מה סבא עשה עם המתנה?", ["He read every page twice","He put it away","He gave it to a friend","He did not open it"], ["הוא קרא כל עמוד פעמיים","הוא שם אותה בצד","הוא נתן אותה לחבר","הוא לא פתח אותה"], 0, "כתוב 'Grandpa read every page twice'."),
      ],
    ),
    R(
      "Thank You, Dr. Cohen (תודה, ד״ר כהן)",
      "Dear Dr. Cohen, I want to thank you for your help last month. When I broke my arm at the playground, I was very afraid. You explained everything to me in easy words, and you let me choose the color of my cast. I chose purple. My arm is fine now, and I can play basketball again. Thank you!",
      "ד״ר כהן היקר, אני רוצה להודות לך על העזרה שלך בחודש שעבר. כששברתי את היד בגן המשחקים, פחדתי מאוד. הסברת לי הכול במילים פשוטות, ונתת לי לבחור את הצבע של הגבס שלי. בחרתי סגול. היד שלי בסדר עכשיו, ואני יכול לשחק שוב כדורסל. תודה!",
      [
        g("cast", "noun", "כיסוי קשה סביב יד או רגל שבורה", "I had a purple cast on my arm.", "גבס"),
        g("playground", "noun", "מקום עם משחקים לילדים בחוץ", "I broke my arm at the playground.", "גן משחקים"),
      ],
      [
        q("What did the doctor let the child choose?", "מה הרופא נתן לילד לבחור?", ["The color of the cast","A toy","A day to come back","A book to read"], ["את הצבע של הגבס","צעצוע","יום לחזור","ספר לקרוא"], 0, "כתוב 'you let me choose the color of my cast'."),
        q("What can the child do again now?", "מה הילד יכול לעשות שוב עכשיו?", ["Play basketball","Swim","Ride a horse","Play the piano"], ["לשחק כדורסל","לשחות","לרכוב על סוס","לנגן בפסנתר"], 0, "כתוב 'I can play basketball again'."),
      ],
    ),
    R(
      "How to Get to My House (איך מגיעים לבית שלי)",
      "Hi Ben, here is the way to my house for the party. Take bus number 18 from the train station and get off at the third stop, near the big park. Walk past the park and turn right at the pharmacy. My building is the second one on the left. It is white with a blue door. I live on the fourth floor. See you at six!",
      "היי בן, הנה הדרך לבית שלי למסיבה. קח את אוטובוס מספר 18 מתחנת הרכבת ורד בתחנה השלישית, ליד הפארק הגדול. תעבור את הפארק ותפנה ימינה בבית המרקחת. הבניין שלי הוא השני משמאל. הוא לבן עם דלת כחולה. אני גר בקומה הרביעית. נתראה בשש!",
      [
        g("get off", "phrasal verb", "לרדת מאוטובוס או רכבת", "Get off at the third stop.", "לרדת"),
        g("past", "preposition", "ליד ואחרי משהו, בלי לעצור", "Walk past the park.", "ליד, על פני"),
      ],
      [
        q("Where should Ben turn right?", "איפה בן צריך לפנות ימינה?", ["At the pharmacy","At the park","At the train station","At the school"], ["בבית המרקחת","בפארק","בתחנת הרכבת","בבית הספר"], 0, "כתוב 'turn right at the pharmacy'."),
        q("What does the building look like?", "איך הבניין נראה?", ["White with a blue door","Blue with a white door","Red with a green door","Very old and gray"], ["לבן עם דלת כחולה","כחול עם דלת לבנה","אדום עם דלת ירוקה","ישן מאוד ואפור"], 0, "כתוב 'It is white with a blue door'."),
      ],
    ),
    R(
      "A Bad Mood (מצב רוח רע)",
      "Yesterday I was in a bad mood all day. I got a low grade on my English test, and it rained, so I couldn't go to the park. I didn't want to talk to anyone. In the evening my older sister made popcorn, and we watched a funny movie together. We laughed a lot, and I felt much better.",
      "אתמול הייתי במצב רוח רע כל היום. קיבלתי ציון נמוך במבחן באנגלית, וירד גשם, אז לא יכולתי ללכת לפארק. לא רציתי לדבר עם אף אחד. בערב אחותי הגדולה הכינה פופקורן, וצפינו יחד בסרט מצחיק. צחקנו הרבה, והרגשתי הרבה יותר טוב.",
      [
        g("mood", "noun", "איך מרגישים באותו זמן", "I was in a bad mood.", "מצב רוח"),
        g("grade", "noun", "המספר שמקבלים במבחן", "I got a low grade.", "ציון"),
        g("popcorn", "noun", "תירס חם שקופץ", "We ate popcorn and watched a movie.", "פופקורן"),
      ],
      [
        q("Why was the writer in a bad mood?", "למה הכותב היה במצב רוח רע?", ["A low grade on a test and the rain","A fight with a friend","A broken phone","A long day at work"], ["ציון נמוך במבחן והגשם","ריב עם חבר","טלפון שבור","יום ארוך בעבודה"], 0, "כתוב 'I got a low grade on my English test, and it rained'."),
        q("What helped the writer feel better?", "מה עזר לכותב להרגיש טוב יותר?", ["A funny movie with his sister","A walk in the park","A phone call","A long sleep"], ["סרט מצחיק עם אחותו","טיול בפארק","שיחת טלפון","שינה ארוכה"], 0, "כתוב 'we watched a funny movie together. We laughed a lot'."),
      ],
    ),
    R(
      "Our Family Phone Rules (כללי הטלפון של המשפחה שלנו)",
      "In our house we have three phone rules. First, no phones at the dinner table, not even for Mom and Dad. Second, all phones go in a basket in the kitchen at nine o'clock at night. Third, we only download new games or apps after we ask a parent. At first I did not like the rules, but now I sleep better and we talk more at dinner.",
      "בבית שלנו יש שלושה כללים לטלפון. ראשית, אין טלפונים ליד השולחן בארוחת הערב, אפילו לא לאמא ולאבא. שנית, כל הטלפונים הולכים לסל במטבח בתשע בלילה. שלישית, אנחנו מורידים משחקים או אפליקציות חדשים רק אחרי שאנחנו שואלים הורה. בהתחלה לא אהבתי את הכללים, אבל עכשיו אני ישן טוב יותר ואנחנו מדברים יותר בארוחת הערב.",
      [
        g("app", "noun", "תוכנה בטלפון", "We download apps after we ask.", "אפליקציה"),
        g("download", "verb", "להעביר משהו מהאינטרנט לטלפון או למחשב", "Can I download this game?", "להוריד"),
        g("basket", "noun", "סל", "The phones go in a basket.", "סל"),
      ],
      [
        q("Where do the phones go at nine o'clock?", "לאן הטלפונים הולכים בתשע?", ["In a basket in the kitchen","In the bedrooms","In Dad's bag","On the dinner table"], ["לסל במטבח","לחדרי השינה","לתיק של אבא","לשולחן ארוחת הערב"], 0, "כתוב 'all phones go in a basket in the kitchen at nine o'clock'."),
        q("What is better for the writer now?", "מה טוב יותר לכותב עכשיו?", ["He sleeps better","He plays more games","He has a new phone","He watches more TV"], ["הוא ישן טוב יותר","הוא משחק יותר משחקים","יש לו טלפון חדש","הוא רואה יותר טלוויזיה"], 0, "כתוב 'now I sleep better'."),
      ],
    ),
    R(
      "The Class Trip to the Desert (הטיול השנתי למדבר)",
      "Last week we went on our school trip to the desert in the south. We slept in a big tent, and at night it was really cold. In the morning we walked for four hours and climbed a small mountain. The view from the top was wonderful. I was very tired, but it was the best trip of the year.",
      "בשבוע שעבר יצאנו לטיול השנתי של בית הספר למדבר בדרום. ישנו באוהל גדול, ובלילה היה ממש קר. בבוקר הלכנו ארבע שעות וטיפסנו על הר קטן. הנוף מהפסגה היה נפלא. הייתי עייפה מאוד, אבל זה היה הטיול הכי טוב של השנה.",
      [
        g("tent", "noun", "בית מבד שישנים בו בטיול", "We slept in a big tent.", "אוהל"),
        g("view", "noun", "מה שרואים ממקום גבוה", "The view from the top was wonderful.", "נוף"),
        g("climb", "verb", "לעלות על משהו גבוה", "We climbed a small mountain.", "לטפס"),
      ],
      [
        q("Where did the students sleep?", "איפה התלמידים ישנו?", ["In a big tent","In a hotel","On the bus","At home"], ["באוהל גדול","במלון","באוטובוס","בבית"], 0, "כתוב 'We slept in a big tent'."),
        q("What did they do in the morning?", "מה הם עשו בבוקר?", ["They walked and climbed a small mountain","They swam in the sea","They slept late","They visited a museum"], ["הלכו וטיפסו על הר קטן","שחו בים","ישנו עד מאוחר","ביקרו במוזיאון"], 0, "כתוב 'In the morning we walked for four hours and climbed a small mountain'."),
      ],
    ),
    R(
      "An Email to My Uncle (מייל לדוד שלי)",
      "Dear Uncle, How are you, and how is your new job? We all miss you a lot. Here at home there is some big news: Mom is going to have a baby in the spring! We don't know yet if it is a boy or a girl. Also, I started guitar lessons, and Dad says I am getting better every week. Please come and visit us in the summer vacation. Love, Tom",
      "דוד יקר, מה שלומך, ואיך העבודה החדשה שלך? כולנו מתגעגעים אליך מאוד. כאן בבית יש חדשות גדולות: אמא הולכת ללדת תינוק באביב! אנחנו עוד לא יודעים אם זה בן או בת. חוץ מזה, התחלתי שיעורי גיטרה, ואבא אומר שאני משתפר בכל שבוע. בבקשה תבוא לבקר אותנו בחופש הגדול. באהבה, טום",
      [
        g("miss", "verb", "להרגיש עצוב כי מישהו רחוק", "We all miss you a lot.", "להתגעגע"),
        g("news", "noun", "מידע חדש", "There is some big news.", "חדשות"),
      ],
      [
        q("What is the big news?", "מהן החדשות הגדולות?", ["Mom is going to have a baby","The family is moving","Dad has a new job","Tom is going abroad"], ["אמא הולכת ללדת תינוק","המשפחה עוברת דירה","לאבא יש עבודה חדשה","טום נוסע לחו״ל"], 0, "כתוב 'Mom is going to have a baby in the spring'."),
        q("What does Tom ask his uncle to do?", "מה טום מבקש מהדוד שלו לעשות?", ["Visit in the summer vacation","Send him a guitar","Call every day","Find him a job"], ["לבקר בחופש הגדול","לשלוח לו גיטרה","להתקשר כל יום","למצוא לו עבודה"], 0, "כתוב 'Please come and visit us in the summer vacation'."),
      ],
    ),
    R(
      "The Spring Festival (פסטיבל האביב)",
      "Come to the town spring festival in the big park on Thursday from five to ten in the evening! There will be music, food stalls, and games for children. Local people will sell their paintings and jewelry. At eight o'clock the school dance group will perform on the big stage. Entrance is free. Please leave your car at home and come by bus or on foot.",
      "בואו לפסטיבל האביב העירוני בפארק הגדול ביום חמישי מחמש עד עשר בערב! יהיו מוזיקה, דוכני אוכל ומשחקים לילדים. אנשים מהעיר ימכרו ציורים ותכשיטים. בשמונה להקת הריקוד של בית הספר תופיע על הבמה הגדולה. הכניסה חופשית. בבקשה השאירו את המכונית בבית ובואו באוטובוס או ברגל.",
      [
        g("stall", "noun", "שולחן קטן שמוכרים בו דברים", "We bought food at a stall.", "דוכן"),
        g("stage", "noun", "מקום גבוה שבו מופיעים", "The dancers are on the stage.", "במה"),
        g("perform", "verb", "להופיע מול קהל", "The group will perform at eight.", "להופיע"),
      ],
      [
        q("What happens at eight o'clock?", "מה קורה בשמונה?", ["The school dance group is on the stage","The festival ends","The food stalls open","A movie starts"], ["להקת הריקוד של בית הספר על הבמה","הפסטיבל נגמר","דוכני האוכל נפתחים","סרט מתחיל"], 0, "כתוב 'At eight o'clock the school dance group will perform'."),
        q("How should people come?", "איך אנשים צריכים להגיע?", ["By bus or on foot","By car","By train only","By bike only"], ["באוטובוס או ברגל","במכונית","רק ברכבת","רק באופניים"], 0, "כתוב 'come by bus or on foot'."),
      ],
    ),
    R(
      "Hotel Rules (חוקי המלון)",
      "Welcome to the Green Hill Hotel. Breakfast is served in the dining room from seven to ten. The swimming pool is open from eight in the morning to eight in the evening. Please take a pool towel from the desk, not from your room. Please be quiet after eleven at night. You must leave your room by twelve o'clock on your last day.",
      "ברוכים הבאים למלון גרין היל. ארוחת הבוקר מוגשת בחדר האוכל משבע עד עשר. הבריכה פתוחה משמונה בבוקר עד שמונה בערב. נא לקחת מגבת לבריכה מהדלפק, לא מהחדר. נא לשמור על שקט אחרי אחת עשרה בלילה. חובה לפנות את החדר עד השעה שתים עשרה ביום האחרון.",
      [
        g("serve", "verb", "לתת אוכל או שתייה לאנשים", "Lunch is served at one.", "להגיש"),
        g("towel", "noun", "בד לייבוש הגוף", "Take a towel to the pool.", "מגבת"),
      ],
      [
        q("Where should guests get a pool towel?", "מאיפה האורחים צריכים לקחת מגבת לבריכה?", ["From the desk","From their room","From the pool","From the dining room"], ["מהדלפק","מהחדר שלהם","מהבריכה","מחדר האוכל"], 0, "כתוב 'take a pool towel from the desk, not from your room'."),
        q("When must guests leave their room on the last day?", "עד מתי האורחים צריכים לפנות את החדר ביום האחרון?", ["By twelve o'clock","By ten o'clock","By eight in the evening","By eleven at night"], ["עד השעה שתים עשרה","עד השעה עשר","עד שמונה בערב","עד אחת עשרה בלילה"], 0, "כתוב 'by twelve o'clock on your last day'."),
      ],
    ),
    R(
      "A Dance Class (שיעור ריקוד)",
      "Every Monday after school I go to a dance class at the community center. There are twelve girls and three boys in the class. Our teacher plays loud music, and we learn new steps every week. At the end of the year we are going to dance in a big show for our families. I practice in my room every evening.",
      "בכל יום שני אחרי בית הספר אני הולכת לשיעור ריקוד במתנ״ס. יש בכיתה שתים עשרה בנות ושלושה בנים. המורה שלנו משמיעה מוזיקה רועשת, ואנחנו לומדים צעדים חדשים כל שבוע. בסוף השנה אנחנו הולכים לרקוד במופע גדול למשפחות שלנו. אני מתאמנת בחדר שלי כל ערב.",
      [
        g("community center", "noun", "בניין עם חוגים ופעילויות לשכונה", "I go to a class at the community center.", "מתנ״ס"),
        g("step", "noun", "תנועה של הרגל בריקוד או בהליכה", "We learn new steps.", "צעד"),
        g("show", "noun", "הופעה מול קהל", "We are going to dance in a big show.", "מופע"),
      ],
      [
        q("How many boys are in the class?", "כמה בנים יש בכיתה?", ["Three","Twelve","Fifteen","Zero"], ["שלושה","שתים עשרה","חמישה עשר","אפס"], 0, "כתוב 'twelve girls and three boys'."),
        q("What will happen at the end of the year?", "מה יקרה בסוף השנה?", ["A big show for the families","A trip to another city","A dance test","A party at school"], ["מופע גדול למשפחות","טיול לעיר אחרת","מבחן בריקוד","מסיבה בבית הספר"], 0, "כתוב 'we are going to dance in a big show for our families'."),
      ],
    ),
    R(
      "A Good Password (סיסמה טובה)",
      "Dear students, this week we are going to make new passwords for the school website. A good password is long and has letters, numbers and symbols. Do not use your name or your birthday. Never share your password with a friend, even your best friend. If you forget it, come to my office, and I will help you. Thank you, your computer teacher.",
      "תלמידים יקרים, השבוע ניצור סיסמאות חדשות לאתר של בית הספר. סיסמה טובה היא ארוכה ויש בה אותיות, מספרים וסימנים. אל תשתמשו בשם שלכם או ביום ההולדת שלכם. לעולם אל תשתפו את הסיסמה שלכם עם חבר, אפילו לא עם החבר הכי טוב. אם תשכחו אותה, בואו למשרד שלי ואעזור לכם. תודה, המורה למחשבים שלכם.",
      [
        g("password", "noun", "מילה סודית שנכנסים איתה לאתר", "Never share your password.", "סיסמה"),
        g("symbol", "noun", "סימן כמו # או !", "A good password has symbols.", "סימן"),
        g("share", "verb", "לתת גם לאחר", "Don't share your password with a friend.", "לשתף"),
      ],
      [
        q("What should a good password have?", "מה צריך להיות בסיסמה טובה?", ["Letters, numbers and symbols","Only your name","Only numbers","Your birthday"], ["אותיות, מספרים וסימנים","רק השם שלך","רק מספרים","יום ההולדת שלך"], 0, "כתוב 'has letters, numbers and symbols'."),
        q("What should students do if they forget the password?", "מה התלמידים צריכים לעשות אם הם שוכחים את הסיסמה?", ["Go to the teacher's office","Ask a friend","Make a new website","Call their parents"], ["ללכת למשרד של המורה","לשאול חבר","לבנות אתר חדש","להתקשר להורים"], 0, "כתוב 'If you forget it, come to my office'."),
      ],
    ),
    R(
      "Mom Goes Back to School (אמא חוזרת ללימודים)",
      "My mom is forty-two, and this year she started studying again. Every Tuesday and Thursday evening she goes to college to learn about computers. After dinner we sit at the same table: I do my homework and she does hers. Sometimes she asks me for help, and I feel like the teacher!",
      "אמא שלי בת ארבעים ושתיים, והשנה היא התחילה ללמוד שוב. בכל יום שלישי וחמישי בערב היא הולכת למכללה ללמוד על מחשבים. אחרי ארוחת הערב אנחנו יושבות ליד אותו שולחן: אני עושה את שיעורי הבית שלי והיא את שלה. לפעמים היא מבקשת ממני עזרה, ואני מרגישה כמו המורה!",
      [
        g("college", "noun", "מקום שלומדים בו אחרי בית הספר", "She goes to college.", "מכללה"),
        g("again", "adverb", "עוד פעם", "She started studying again.", "שוב"),
      ],
      [
        q("When does Mom go to college?", "מתי אמא הולכת למכללה?", ["On Tuesday and Thursday evenings","Every morning","On Saturdays","On Monday afternoons"], ["בימי שלישי וחמישי בערב","בכל בוקר","בשבתות","בימי שני אחר הצהריים"], 0, "כתוב 'Every Tuesday and Thursday evening she goes to college'."),
        q("How does the writer feel when Mom asks for help?", "איך הכותבת מרגישה כשאמא מבקשת עזרה?", ["Like the teacher","Angry","Bored","Tired"], ["כמו המורה","כועסת","משועממת","עייפה"], 0, "כתוב 'I feel like the teacher'."),
      ],
    ),
    R(
      "Grandma's Balcony Garden (הגינה של סבתא במרפסת)",
      "My grandma lives in a small apartment, but she has a wonderful garden on her balcony. She grows tomatoes, flowers and small red peppers in old boxes. When I visit her, I help her water the plants. Last week we picked the first tomatoes and made a salad together. Grandma says that vegetables from your own garden always taste better.",
      "סבתא שלי גרה בדירה קטנה, אבל יש לה גינה נפלאה במרפסת. היא מגדלת עגבניות, פרחים ופלפלים אדומים קטנים בקופסאות ישנות. כשאני מבקר אותה, אני עוזר לה להשקות את הצמחים. בשבוע שעבר קטפנו את העגבניות הראשונות והכנו יחד סלט. סבתא אומרת שירקות מהגינה שלך תמיד טעימים יותר.",
      [
        g("grow", "verb", "לגדל צמחים", "She grows tomatoes.", "לגדל"),
        g("pick", "verb", "לקחת פרי או ירק מהצמח", "We picked the first tomatoes.", "לקטוף"),
        g("taste", "verb", "כשלאוכל יש טעם מסוים", "Vegetables from the garden taste better.", "להיות בעל טעם"),
      ],
      [
        q("How does the writer help Grandma?", "איך הכותב עוזר לסבתא?", ["He waters the plants","He cooks dinner","He cleans the windows","He buys vegetables"], ["הוא משקה את הצמחים","הוא מבשל ארוחת ערב","הוא מנקה את החלונות","הוא קונה ירקות"], 0, "כתוב 'I help her water the plants'."),
        q("What did they make with the first tomatoes?", "מה הם הכינו מהעגבניות הראשונות?", ["A salad","Soup","Pizza","Juice"], ["סלט","מרק","פיצה","מיץ"], 0, "כתוב 'made a salad together'."),
      ],
    ),
    R(
      "Grandpa's Glasses (המשקפיים של סבא)",
      "On Sunday Grandpa had coffee at the small café near the post office. When he got home, he could not find his glasses. He looked everywhere in the house. The next morning the café owner called. She found the glasses under the table and kept them for him. Grandpa was so happy that he bought her a box of chocolates.",
      "ביום ראשון סבא שתה קפה בבית הקפה הקטן ליד הדואר. כשהוא הגיע הביתה, הוא לא מצא את המשקפיים שלו. הוא חיפש בכל מקום בבית. למחרת בבוקר בעלת בית הקפה התקשרה. היא מצאה את המשקפיים מתחת לשולחן ושמרה אותם בשבילו. סבא שמח כל כך שהוא קנה לה קופסת שוקולדים.",
      [
        g("owner", "noun", "מי שהמקום או הדבר שלו", "The café owner called.", "בעלים"),
        g("everywhere", "adverb", "בכל מקום", "He looked everywhere.", "בכל מקום"),
      ],
      [
        q("Where were the glasses?", "איפה היו המשקפיים?", ["Under a table at the café","In Grandpa's car","At the post office","In his coat"], ["מתחת לשולחן בבית הקפה","במכונית של סבא","בסניף הדואר","במעיל שלו"], 0, "כתוב 'She found the glasses under the table'."),
        q("What did Grandpa buy for the owner?", "מה סבא קנה לבעלת בית הקפה?", ["A box of chocolates","Flowers","A cup of coffee","A book"], ["קופסת שוקולדים","פרחים","כוס קפה","ספר"], 0, "כתוב 'he bought her a box of chocolates'."),
      ],
    ),
    R(
      "Walking from Sea to Sea (הולכים מים לים)",
      "My uncle and I walked from the Mediterranean Sea to the Sea of Galilee. It took us four days. We walked about fifteen kilometers every day and slept in small villages. Every evening my feet hurt, but the views were wonderful. We carried water, bread, and fruit in our bags. When we finally reached the lake, we jumped into the water.",
      "הדוד שלי ואני הלכנו מהים התיכון עד הכנרת. זה לקח לנו ארבעה ימים. הלכנו בערך חמישה עשר קילומטרים בכל יום וישנו בכפרים קטנים. בכל ערב כאבו לי הרגליים, אבל הנופים היו נפלאים. נשאנו מים, לחם ופירות בתיקים שלנו. כשסוף סוף הגענו לאגם, קפצנו למים.",
      [
        g("view", "noun", "מה שרואים ממקום מסוים", "The view from the hill is wonderful.", "נוף"),
        g("reach", "verb", "להגיע למקום", "We reached the lake in the evening.", "להגיע"),
      ],
      [
        q("How long did the walk take?", "כמה זמן נמשכה ההליכה?", ["Four days","One day","Two weeks","Fifteen days"], ["ארבעה ימים","יום אחד","שבועיים","חמישה עשר ימים"], 0, "כתוב 'It took us four days'."),
        q("Where did they sleep?", "איפה הם ישנו?", ["In small villages","In a big hotel","In a car","At home"], ["בכפרים קטנים","במלון גדול","במכונית","בבית"], 0, "כתוב 'slept in small villages'."),
      ],
    ),
    R(
      "A Healthy Lunch Box (קופסת אוכל בריאה)",
      "My little brother never wanted to eat vegetables. So my mom had an idea: every evening he helps her make his lunch box for the next day. He chooses one vegetable, one fruit and a sandwich. Yesterday he chose carrots, grapes and a cheese sandwich. Now he eats everything, because he made it himself.",
      "אחי הקטן אף פעם לא רצה לאכול ירקות. אז לאמא שלי היה רעיון: בכל ערב הוא עוזר לה להכין את קופסת האוכל שלו ליום הבא. הוא בוחר ירק אחד, פרי אחד וכריך. אתמול הוא בחר גזר, ענבים וכריך גבינה. עכשיו הוא אוכל הכול, כי הוא הכין את זה בעצמו.",
      [
        g("vegetable", "noun", "צמח שאוכלים, כמו גזר או מלפפון", "Carrots are a vegetable.", "ירק"),
        g("lunch box", "noun", "קופסה לאוכל שלוקחים לבית הספר", "He makes his own lunch box.", "קופסת אוכל"),
        g("himself", "pronoun", "הוא לבד, בלי עזרה", "He made it himself.", "בעצמו"),
      ],
      [
        q("What did the brother choose yesterday?", "מה האח בחר אתמול?", ["Carrots, grapes and a cheese sandwich","Pizza and cake","Apples and eggs","Rice and chicken"], ["גזר, ענבים וכריך גבינה","פיצה ועוגה","תפוחים וביצים","אורז ועוף"], 0, "כתוב 'he chose carrots, grapes and a cheese sandwich'."),
        q("Why does he eat everything now?", "למה הוא אוכל הכול עכשיו?", ["Because he made it himself","Because his mom watches him","Because he is always hungry","Because his teacher said so"], ["כי הוא הכין את זה בעצמו","כי אמא שלו מסתכלת עליו","כי הוא תמיד רעב","כי המורה אמרה לו"], 0, "כתוב 'because he made it himself'."),
      ],
    ),
    R(
      "My Mom the Nurse (אמא שלי האחות)",
      "My mom is a nurse in a big hospital. Some weeks she works in the day, and some weeks she works at night. When she works at night, she sleeps in the afternoon, and we have to be very quiet at home. Her job is hard, but she loves it. She says the best part is when a patient goes home healthy and says thank you.",
      "אמא שלי אחות בבית חולים גדול. יש שבועות שהיא עובדת ביום, ויש שבועות שהיא עובדת בלילה. כשהיא עובדת בלילה, היא ישנה אחר הצהריים, ואנחנו צריכים להיות שקטים מאוד בבית. העבודה שלה קשה, אבל היא אוהבת אותה. היא אומרת שהחלק הכי טוב הוא כשחולה הולך הביתה בריא ואומר תודה.",
      [
        g("nurse", "noun", "מי שעוזר לחולים בבית חולים", "My mom is a nurse.", "אחות"),
        g("patient", "noun", "אדם חולה שמקבל טיפול", "The patient went home.", "חולה"),
        g("healthy", "adjective", "לא חולה", "He goes home healthy.", "בריא"),
      ],
      [
        q("What must the family do when Mom sleeps in the afternoon?", "מה המשפחה צריכה לעשות כשאמא ישנה אחר הצהריים?", ["Be very quiet","Go to the hospital","Cook dinner","Leave the house"], ["להיות שקטים מאוד","ללכת לבית החולים","לבשל ארוחת ערב","לצאת מהבית"], 0, "כתוב 'we have to be very quiet at home'."),
        q("What is the best part of the job for Mom?", "מה החלק הכי טוב בעבודה בשביל אמא?", ["When a patient goes home healthy","Working at night","The money","Sleeping in the afternoon"], ["כשחולה הולך הביתה בריא","העבודה בלילה","הכסף","השינה אחר הצהריים"], 0, "כתוב 'the best part is when a patient goes home healthy'."),
      ],
    ),
    R(
      "My Favorite Place at School (המקום האהוב עליי בבית הספר)",
      "My favorite place at school is the library. During the long break, when everyone runs outside, I go there and read. The librarian knows me well, and she always keeps the new books for me. Last month she asked me to help other students find books. Now I work there on Mondays, and I love it.",
      "המקום האהוב עליי בבית הספר הוא הספרייה. בהפסקה הגדולה, כשכולם רצים החוצה, אני הולך לשם וקורא. הספרנית מכירה אותי טוב, והיא תמיד שומרת לי את הספרים החדשים. בחודש שעבר היא ביקשה ממני לעזור לתלמידים אחרים למצוא ספרים. עכשיו אני עובד שם בימי שני, ואני אוהב את זה.",
      [
        g("librarian", "noun", "מי שעובד בספרייה", "The librarian keeps new books for me.", "ספרן, ספרנית"),
        g("break", "noun", "זמן מנוחה בין שיעורים", "I read during the long break.", "הפסקה"),
      ],
      [
        q("When does the writer go to the library?", "מתי הכותב הולך לספרייה?", ["During the long break","Before school","On Saturdays","At night"], ["בהפסקה הגדולה","לפני בית הספר","בשבתות","בלילה"], 0, "כתוב 'During the long break... I go there and read'."),
        q("What does the writer do on Mondays now?", "מה הכותב עושה עכשיו בימי שני?", ["He works in the library","He plays soccer","He goes home early","He has a test"], ["עובד בספרייה","משחק כדורגל","הולך הביתה מוקדם","יש לו מבחן"], 0, "כתוב 'Now I work there on Mondays'."),
      ],
    ),
    R(
      "A Notice in Our Building (מודעה בבניין שלנו)",
      "Dear neighbors, On Thursday at eight in the evening we are going to have a meeting in the entrance hall. We will talk about two things: painting the stairs and new lights for the parking lot. Please come, because we want to hear everyone's opinion. Children are welcome, and there will be coffee and cake. Thank you, Your neighbors from apartment four",
      "שכנים יקרים, ביום חמישי בשמונה בערב תהיה לנו אסיפה בלובי הכניסה. נדבר על שני דברים: צביעת המדרגות ותאורה חדשה לחניה. בבקשה בואו, כי אנחנו רוצים לשמוע את הדעה של כולם. ילדים מוזמנים, ויהיו קפה ועוגה. תודה, השכנים שלכם מדירה ארבע",
      [
        g("entrance", "noun", "המקום שבו נכנסים", "The meeting is in the entrance hall.", "כניסה"),
        g("opinion", "noun", "מה שאתה חושב על משהו", "We want to hear everyone's opinion.", "דעה"),
      ],
      [
        q("Where is the meeting?", "איפה האסיפה?", ["In the entrance hall","On the roof","In apartment four","In the parking lot"], ["בלובי הכניסה","על הגג","בדירה ארבע","בחניה"], 0, "כתוב 'a meeting in the entrance hall'."),
        q("What will the neighbors talk about?", "על מה השכנים ידברו?", ["Painting the stairs and new lights","A new elevator","A summer party","The garden and the trees"], ["צביעת המדרגות ותאורה חדשה","מעלית חדשה","מסיבת קיץ","הגינה והעצים"], 0, "כתוב 'painting the stairs and new lights for the parking lot'."),
      ],
    ),
    R(
      "The New Bakery (המאפייה החדשה)",
      "A new bakery opened on our street last month. Every morning at six, the smell of fresh bread comes in through my window. The baker is a young woman who learned her job in France. Her cakes are the best in town, and on Fridays she makes sweet challah. Now I get up early just to buy breakfast there.",
      "מאפייה חדשה נפתחה ברחוב שלנו בחודש שעבר. בכל בוקר בשש ריח של לחם טרי נכנס דרך החלון שלי. האופה היא אישה צעירה שלמדה את המקצוע שלה בצרפת. העוגות שלה הן הכי טובות בעיר, ובימי שישי היא מכינה חלה מתוקה. עכשיו אני קם מוקדם רק כדי לקנות שם ארוחת בוקר.",
      [
        g("smell", "noun", "מה שמרגישים עם האף", "I love the smell of fresh bread.", "ריח"),
        g("baker", "noun", "מי שמכין לחם ועוגות", "The baker gets up very early.", "אופה"),
        g("bakery", "noun", "חנות שמכינה ומוכרת לחם ועוגות", "A new bakery opened on our street.", "מאפייה"),
      ],
      [
        q("When does the smell of bread come in through the window?", "מתי ריח הלחם נכנס דרך החלון?", ["Every morning at six","Every evening at six","At noon","Only on Fridays"], ["בכל בוקר בשש","בכל ערב בשש","בצהריים","רק בימי שישי"], 0, "כתוב 'Every morning at six, the smell of fresh bread comes in'."),
        q("What does she make on Fridays?", "מה היא מכינה בימי שישי?", ["Sweet challah","Pizza","Chocolate cake","Cookies"], ["חלה מתוקה","פיצה","עוגת שוקולד","עוגיות"], 0, "כתוב 'on Fridays she makes sweet challah'."),
      ],
    ),
    R(
      "Packing for a Trip (אורזים לטיול)",
      "Tomorrow we are going to fly to Berlin, and I am packing my suitcase. It is winter there, so I have put in a warm coat, gloves, and a hat. I also packed my camera and a book for the plane. My mom says I can only take one small bag, so I am leaving my shoes at home. I am wearing my boots on the plane.",
      "מחר אנחנו טסים לברלין, ואני אורזת את המזוודה שלי. שם עכשיו חורף, אז שמתי מעיל חם, כפפות וכובע. ארזתי גם את המצלמה שלי וספר למטוס. אמא שלי אומרת שאני יכולה לקחת רק תיק קטן אחד, אז אני משאירה את הנעליים בבית. אני אנעל את המגפיים שלי במטוס.",
      [
        g("pack", "verb", "לשים דברים בתיק לפני נסיעה", "I am packing my suitcase.", "לארוז"),
        g("boots", "noun", "נעליים גבוהות לחורף", "I am wearing my boots.", "מגפיים"),
      ],
      [
        q("Why did the writer pack a warm coat?", "למה הכותבת ארזה מעיל חם?", ["It is winter in Berlin","Her mom has no coat","The plane is cold","It is raining at home"], ["בברלין חורף","לאמא שלה אין מעיל","במטוס קר","יורד גשם בבית"], 0, "כתוב 'It is winter there, so I have put in a warm coat'."),
        q("Why is she leaving her shoes at home?", "למה היא משאירה את הנעליים בבית?", ["She can take only one small bag","They are old","They are too big","She does not like them"], ["היא יכולה לקחת רק תיק קטן אחד","הן ישנות","הן גדולות מדי","היא לא אוהבת אותן"], 0, "כתוב 'I can only take one small bag, so I am leaving my shoes at home'."),
      ],
    ),
    R(
      "The Wrong Order (ההזמנה הלא נכונה)",
      "On Thursday evening we ordered dinner from a new restaurant. After forty minutes the delivery arrived, but it was the wrong food. We ordered two pizzas and a salad, and we got three burgers! I called the restaurant. They said sorry, sent the right food in twenty minutes, and we kept the burgers for free.",
      "ביום חמישי בערב הזמנו ארוחת ערב ממסעדה חדשה. אחרי ארבעים דקות המשלוח הגיע, אבל זה היה האוכל הלא נכון. הזמנו שתי פיצות וסלט, וקיבלנו שלושה המבורגרים! התקשרתי למסעדה. הם התנצלו, שלחו את האוכל הנכון תוך עשרים דקות, ונשארנו עם ההמבורגרים בחינם.",
      [
        g("delivery", "noun", "משלוח שמגיע הביתה", "The delivery arrived after forty minutes.", "משלוח"),
        g("arrive", "verb", "להגיע למקום", "The food arrived late.", "להגיע"),
        g("wrong", "adjective", "לא נכון", "It was the wrong food.", "לא נכון"),
      ],
      [
        q("What did the family order?", "מה המשפחה הזמינה?", ["Two pizzas and a salad","Three burgers","Pasta and soup","Fish and rice"], ["שתי פיצות וסלט","שלושה המבורגרים","פסטה ומרק","דג ואורז"], 0, "כתוב 'We ordered two pizzas and a salad'."),
        q("What happened in the end?", "מה קרה בסוף?", ["They got the right food and kept the burgers","They got their money back","They went to the restaurant","They ate nothing"], ["הם קיבלו את האוכל הנכון ונשארו עם ההמבורגרים","הם קיבלו את הכסף בחזרה","הם הלכו למסעדה","הם לא אכלו כלום"], 0, "כתוב 'sent the right food in twenty minutes, and we kept the burgers for free'."),
      ],
    ),
    R(
      "Jobs Day at School (יום המקצועות בבית הספר)",
      "Today was Jobs Day at our school. Parents came to our class to talk about their work. One father is a pilot, and he showed us photos from his airplane. A mother who is a dentist gave everyone a new toothbrush. My favorite was a police officer who told us funny stories. Now I don't know what I want to be: a pilot or a police officer!",
      "היום היה יום המקצועות בבית הספר שלנו. הורים באו לכיתה שלנו לדבר על העבודה שלהם. אבא אחד הוא טייס, והוא הראה לנו תמונות מהמטוס שלו. אמא שהיא רופאת שיניים נתנה לכולם מברשת שיניים חדשה. הכי אהבתי את השוטר שסיפר לנו סיפורים מצחיקים. עכשיו אני לא יודע מה אני רוצה להיות: טייס או שוטר!",
      [
        g("pilot", "noun", "מי שמטיס מטוס", "One father is a pilot.", "טייס"),
        g("dentist", "noun", "רופא שיניים", "The dentist gave us a toothbrush.", "רופא שיניים"),
        g("police", "noun", "האנשים ששומרים על החוק", "She is a police officer.", "משטרה"),
      ],
      [
        q("What did the dentist give everyone?", "מה רופאת השיניים נתנה לכולם?", ["A new toothbrush","A photo","Candy","A book"], ["מברשת שיניים חדשה","תמונה","ממתקים","ספר"], 0, "כתוב 'gave everyone a new toothbrush'."),
        q("Who was the writer's favorite visitor?", "מי היה האורח האהוב על הכותב?", ["A police officer","The pilot","The dentist","A teacher"], ["שוטר","הטייס","רופאת השיניים","מורה"], 0, "כתוב 'My favorite was a police officer'."),
      ],
    ),
    R(
      "The Class Rabbit (הארנב של הכיתה)",
      "Our class has a pet rabbit called Snow. Every weekend one student takes him home, and this weekend it was my turn. I gave him carrots and fresh water and cleaned his little house. My sister played with him all Saturday. On Sunday morning I brought him back to class, and he looked happy to see everyone.",
      "לכיתה שלנו יש ארנב בשם שלג. בכל סוף שבוע תלמיד אחד לוקח אותו הביתה, ובסוף השבוע הזה היה תורי. נתתי לו גזרים ומים טריים וניקיתי את הבית הקטן שלו. אחותי שיחקה איתו כל השבת. ביום ראשון בבוקר החזרתי אותו לכיתה, והוא נראה שמח לראות את כולם.",
      [
        g("rabbit", "noun", "חיה קטנה עם אוזניים ארוכות", "Our class has a pet rabbit.", "ארנב"),
        g("fresh", "adjective", "חדש ונקי", "I gave him fresh water.", "טרי"),
      ],
      [
        q("What did the writer give the rabbit?", "מה הכותב נתן לארנב?", ["Carrots and fresh water","Cake and juice","Meat","Milk and bread"], ["גזרים ומים טריים","עוגה ומיץ","בשר","חלב ולחם"], 0, "כתוב 'I gave him carrots and fresh water'."),
        q("When did the writer bring the rabbit back?", "מתי הכותב החזיר את הארנב?", ["On Sunday morning","On Friday","On Saturday night","After a month"], ["ביום ראשון בבוקר","ביום שישי","במוצאי שבת","אחרי חודש"], 0, "כתוב 'On Sunday morning I brought him back to class'."),
      ],
    ),
    R(
      "Breakfast in Bed (ארוחת בוקר במיטה)",
      "On Saturday morning my sister and I woke up early to make breakfast for our parents. We were very quiet in the kitchen because they were still asleep. We made eggs, cut vegetables for a salad and made fresh orange juice. Then we carried everything to their bedroom. Mom and Dad were very surprised. The only problem was the kitchen: it took us an hour to clean it!",
      "בשבת בבוקר אחותי ואני קמנו מוקדם כדי להכין ארוחת בוקר להורים שלנו. היינו שקטים מאוד במטבח כי הם עוד ישנו. הכנו ביצים, חתכנו ירקות לסלט והכנו מיץ תפוזים טרי. אחר כך נשאנו הכול לחדר השינה שלהם. אמא ואבא הופתעו מאוד. הבעיה היחידה הייתה המטבח: לקח לנו שעה לנקות אותו!",
      [
        g("surprised", "adjective", "כך מרגישים כשקורה משהו שלא חיכינו לו", "Mom and Dad were very surprised.", "מופתע"),
        g("quiet", "adjective", "בלי רעש", "We were very quiet in the kitchen.", "שקט"),
      ],
      [
        q("What did the children make to drink?", "מה הילדים הכינו לשתות?", ["Fresh orange juice","Coffee","Tea","Hot chocolate"], ["מיץ תפוזים טרי","קפה","תה","שוקו חם"], 0, "כתוב 'made fresh orange juice'."),
        q("What was the only problem?", "מה הייתה הבעיה היחידה?", ["The kitchen took an hour to clean","The eggs were cold","The parents were not hungry","There was no juice"], ["לקח שעה לנקות את המטבח","הביצים היו קרות","ההורים לא היו רעבים","לא היה מיץ"], 0, "כתוב 'it took us an hour to clean it'."),
      ],
    ),
    R(
      "Collecting Food for Families (אוספים אוכל למשפחות)",
      "Before Passover, our neighborhood collects food for families who need help. This year my class helped too. We stood outside the supermarket for two hours and asked people to buy one more item for the box. Some people gave rice and oil, and one man gave two big bags. In the end we filled twelve boxes. I felt really proud.",
      "לפני פסח השכונה שלנו אוספת אוכל למשפחות שצריכות עזרה. השנה גם הכיתה שלי עזרה. עמדנו מחוץ לסופרמרקט שעתיים וביקשנו מאנשים לקנות עוד מוצר אחד בשביל הקופסה. חלק מהאנשים נתנו אורז ושמן, ואיש אחד נתן שתי שקיות גדולות. בסוף מילאנו שתים עשרה קופסאות. הרגשתי ממש גאה.",
      [
        g("collect", "verb", "לאסוף דברים למקום אחד", "We collect food for families.", "לאסוף"),
        g("proud", "adjective", "מרגיש טוב על משהו שעשית", "I felt really proud.", "גאה"),
        g("neighborhood", "noun", "האזור שבו גרים, כמה רחובות יחד", "Our neighborhood collects food for families.", "שכונה"),
      ],
      [
        q("Where did the class stand?", "איפה הכיתה עמדה?", ["Outside the supermarket","In the school hall","At the post office","In the park"], ["מחוץ לסופרמרקט","באולם בית הספר","בסניף הדואר","בפארק"], 0, "כתוב 'We stood outside the supermarket'."),
        q("How many boxes did they fill?", "כמה קופסאות הם מילאו?", ["Twelve","Two","Twenty","Six"], ["שתים עשרה","שתיים","עשרים","שש"], 0, "כתוב 'we filled twelve boxes'."),
      ],
    ),
    R(
      "Around the Lake by Bike (סביב האגם באופניים)",
      "During the holiday my brother and I rode our bikes around the Sea of Galilee. We started early in the morning because it gets very hot later. We stopped many times to drink and to swim. In the afternoon my bike had a flat tire, but a family at the beach helped us fix it. We finished the ride just before dark.",
      "בחופש אחי ואני רכבנו על האופניים סביב הכנרת. התחלנו מוקדם בבוקר כי מאוחר יותר נהיה חם מאוד. עצרנו הרבה פעמים כדי לשתות ולשחות. אחר הצהריים היה לאופניים שלי פנצ׳ר, אבל משפחה בחוף עזרה לנו לתקן אותו. סיימנו את הרכיבה ממש לפני החושך.",
      [
        g("flat tire", "noun", "גלגל בלי אוויר", "My bike has a flat tire.", "פנצ׳ר"),
        g("fix", "verb", "לתקן", "They helped us fix the bike.", "לתקן"),
      ],
      [
        q("Why did they start early in the morning?", "למה הם התחילו מוקדם בבוקר?", ["It gets very hot later","The beach closes early","They had a train to catch","Their parents told them to"], ["מאוחר יותר נהיה חם מאוד","החוף נסגר מוקדם","הם היו צריכים לתפוס רכבת","ההורים שלהם אמרו להם"], 0, "כתוב 'because it gets very hot later'."),
        q("Who helped with the flat tire?", "מי עזר עם הפנצ׳ר?", ["A family at the beach","A bike shop","Their father","A bus driver"], ["משפחה בחוף","חנות אופניים","אבא שלהם","נהג אוטובוס"], 0, "כתוב 'a family at the beach helped us fix it'."),
      ],
    ),
    R(
      "Yoga with Mom (יוגה עם אמא)",
      "My mom started doing yoga at home last winter. At first I laughed at her, but one day I joined her. It was much harder than I thought! Now we do it together for twenty minutes every morning before school. My back doesn't hurt after I sit at my desk, and I feel calm all day.",
      "אמא שלי התחילה לעשות יוגה בבית בחורף שעבר. בהתחלה צחקתי עליה, אבל יום אחד הצטרפתי אליה. זה היה הרבה יותר קשה ממה שחשבתי! עכשיו אנחנו עושות את זה יחד עשרים דקות בכל בוקר לפני בית הספר. הגב שלי לא כואב אחרי שאני יושבת ליד השולחן, ואני מרגישה רגועה כל היום.",
      [
        g("yoga", "noun", "תרגילים לגוף ולנשימה", "My mom does yoga at home.", "יוגה"),
        g("join", "verb", "להצטרף למישהו", "One day I joined her.", "להצטרף"),
        g("calm", "adjective", "שקט ורגוע", "I feel calm all day.", "רגוע"),
      ],
      [
        q("When do they do yoga together?", "מתי הן עושות יוגה יחד?", ["Every morning before school","Every evening","Only on weekends","Once a month"], ["כל בוקר לפני בית הספר","כל ערב","רק בסופי שבוע","פעם בחודש"], 0, "כתוב 'every morning before school'."),
        q("How does the writer feel now?", "איך הכותבת מרגישה עכשיו?", ["Calm","Tired","Angry","Bored"], ["רגועה","עייפה","כועסת","משועממת"], 0, "כתוב 'I feel calm all day'."),
      ],
    ),
    R(
      "The Baker on Our Street (האופה ברחוב שלנו)",
      "There is a small bakery at the end of our street. The baker starts work at four o'clock every morning, when the whole town is asleep. By seven the shop smells of fresh bread and warm cakes. On Fridays there is always a long line outside. Sometimes the baker gives my little brother a free cookie, and my brother says it is the best job in the world.",
      "בסוף הרחוב שלנו יש מאפייה קטנה. האופה מתחיל לעבוד בארבע כל בוקר, כשכל העיר ישנה. בשבע החנות כבר מריחה מלחם טרי ומעוגות חמות. בימי שישי תמיד יש תור ארוך בחוץ. לפעמים האופה נותן לאחי הקטן עוגייה בחינם, ואחי אומר שזו העבודה הכי טובה בעולם.",
      [
        g("baker", "noun", "מי שאופה לחם ועוגות", "The baker starts work early.", "אופה"),
        g("bakery", "noun", "חנות של לחם ועוגות", "There is a bakery on our street.", "מאפייה"),
        g("asleep", "adjective", "ישן", "The whole town is asleep.", "ישן"),
      ],
      [
        q("When does the baker start work?", "מתי האופה מתחיל לעבוד?", ["At four o'clock in the morning","At seven o'clock","At noon","At midnight"], ["בארבע בבוקר","בשבע","בצהריים","בחצות"], 0, "כתוב 'starts work at four o'clock every morning'."),
        q("What happens on Fridays?", "מה קורה בימי שישי?", ["There is a long line outside","The bakery is closed","The cakes are free","The baker sleeps late"], ["יש תור ארוך בחוץ","המאפייה סגורה","העוגות בחינם","האופה ישן עד מאוחר"], 0, "כתוב 'On Fridays there is always a long line outside'."),
      ],
    ),
    R(
      "The School Newspaper (עיתון בית הספר)",
      "This year I write for the school newspaper. We make one paper every month, and each student writes one article. My first article was about the new playground. I asked ten students what they liked about it and took some photos. When the paper came out, my name was on page two. My grandmother keeps a copy on her fridge.",
      "השנה אני כותבת בעיתון של בית הספר. אנחנו מוציאים עיתון אחד בכל חודש, וכל תלמיד כותב כתבה אחת. הכתבה הראשונה שלי הייתה על מגרש המשחקים החדש. שאלתי עשרה תלמידים מה הם אוהבים בו וצילמתי כמה תמונות. כשהעיתון יצא, השם שלי היה בעמוד שתיים. סבתא שלי שומרת עותק על המקרר שלה.",
      [
        g("newspaper", "noun", "דפים עם חדשות וכתבות", "I write for the school newspaper.", "עיתון"),
        g("article", "noun", "טקסט קצר בעיתון", "My first article was about the playground.", "כתבה"),
      ],
      [
        q("What was the writer's first article about?", "על מה הייתה הכתבה הראשונה של הכותבת?", ["The new playground","The teachers","A soccer game","The school food"], ["מגרש המשחקים החדש","המורים","משחק כדורגל","האוכל בבית הספר"], 0, "כתוב 'My first article was about the new playground'."),
        q("Where does her grandmother keep a copy?", "איפה סבתא שלה שומרת עותק?", ["On her fridge","In her bag","Under her bed","At the school"], ["על המקרר","בתיק","מתחת למיטה","בבית הספר"], 0, "כתוב 'My grandmother keeps a copy on her fridge'."),
      ],
    ),
    R(
      "Game Night at Home (ערב משחקים בבית)",
      "Every Tuesday evening our family turns off the TV and the phones and plays board games. My favorite is a word game, but my dad likes card games more. Grandpa usually joins us, and he almost always wins. Last week, for the first time, my little brother won. He was so happy that he danced around the living room. It is the best evening of the week.",
      "בכל יום שלישי בערב המשפחה שלנו מכבה את הטלוויזיה ואת הטלפונים ומשחקת במשחקי קופסה. המשחק האהוב עליי הוא משחק מילים, אבל אבא שלי אוהב יותר משחקי קלפים. סבא בדרך כלל מצטרף אלינו, והוא כמעט תמיד מנצח. בשבוע שעבר, בפעם הראשונה, אחי הקטן ניצח. הוא היה כל כך שמח שהוא רקד בכל הסלון. זה הערב הכי טוב בשבוע.",
      [
        g("board game", "noun", "משחק על לוח עם חלקים קטנים", "We play board games on Tuesday.", "משחק קופסה"),
        g("usually", "adverb", "ברוב הפעמים", "Grandpa usually joins us.", "בדרך כלל"),
      ],
      [
        q("Who almost always wins?", "מי כמעט תמיד מנצח?", ["Grandpa","Dad","Mom","The writer"], ["סבא","אבא","אמא","הכותב"], 0, "כתוב 'Grandpa usually joins us, and he almost always wins'."),
        q("What happened last week?", "מה קרה בשבוע שעבר?", ["The little brother won for the first time","Grandpa did not come","The family watched TV","Dad won a card game"], ["האח הקטן ניצח בפעם הראשונה","סבא לא בא","המשפחה ראתה טלוויזיה","אבא ניצח במשחק קלפים"], 0, "כתוב 'Last week, for the first time, my little brother won'."),
      ],
    ),
    R(
      "A Package for the Neighbor (חבילה בשביל השכנה)",
      "Hi Ruth, a delivery man came today while you were at work. He could not leave the package outside your door, so I took it for you. It is a big brown box, and it is quite heavy. I will be home all evening, so you can knock on my door any time after six. See you later, your neighbor from the second floor.",
      "היי רות, שליח הגיע היום בזמן שהיית בעבודה. הוא לא יכול היה להשאיר את החבילה מחוץ לדלת שלך, אז לקחתי אותה בשבילך. זו קופסה חומה גדולה, והיא די כבדה. אני אהיה בבית כל הערב, אז את יכולה לדפוק על הדלת שלי בכל זמן אחרי שש. נתראה אחר כך, השכנה שלך מהקומה השנייה.",
      [
        g("delivery", "noun", "הבאה של חבילה או דבר עד הבית", "The delivery man came at ten.", "משלוח"),
        g("knock", "verb", "להכות בדלת עם היד", "Knock on my door after six.", "לדפוק"),
        g("package", "noun", "קופסה או חבילה שנשלחת למישהו", "He could not leave the package outside your door.", "חבילה"),
      ],
      [
        q("Why did the neighbor take the package?", "למה השכנה לקחה את החבילה?", ["Ruth was at work","Ruth asked her yesterday","The box was for her","The delivery man was her friend"], ["רות הייתה בעבודה","רות ביקשה ממנה אתמול","הקופסה הייתה בשבילה","השליח היה חבר שלה"], 0, "כתוב 'while you were at work'."),
        q("When can Ruth get the package?", "מתי רות יכולה לקבל את החבילה?", ["Any time after six","Only in the morning","Tomorrow at noon","Before six"], ["בכל זמן אחרי שש","רק בבוקר","מחר בצהריים","לפני שש"], 0, "כתוב 'any time after six'."),
      ],
    ),
    R(
      "Help at the Ticket Machine (עזרה במכונת הכרטיסים)",
      "In Madrid I wanted to buy a train ticket, but the machine was only in Spanish. People behind me were waiting, and I started to feel nervous. Then a young man asked, “Can I help you?” in English. He showed me which buttons to press, and in one minute I had my ticket. He was going to the same station, so we talked all the way.",
      "במדריד רציתי לקנות כרטיס רכבת, אבל המכונה הייתה רק בספרדית. אנשים מאחוריי חיכו, והתחלתי להרגיש לחוץ. אז בחור צעיר שאל באנגלית: “אפשר לעזור לך?” הוא הראה לי על אילו כפתורים ללחוץ, ותוך דקה היה לי כרטיס. הוא נסע לאותה תחנה, אז דיברנו כל הדרך.",
      [
        g("machine", "noun", "מכשיר שעושה עבודה", "The ticket machine is near the door.", "מכונה"),
        g("press", "verb", "ללחוץ באצבע", "Press the green button.", "ללחוץ"),
      ],
      [
        q("What was the problem with the machine?", "מה הייתה הבעיה עם המכונה?", ["It was only in Spanish","It was broken","It did not take cards","It had no tickets"], ["היא הייתה רק בספרדית","היא הייתה שבורה","היא לא קיבלה כרטיסי אשראי","לא היו בה כרטיסים"], 0, "כתוב 'the machine was only in Spanish'."),
        q("Why did they talk all the way?", "למה הם דיברו כל הדרך?", ["The man was going to the same station","They were old friends","The train was very late","They were in the same class"], ["הבחור נסע לאותה תחנה","הם היו חברים ותיקים","הרכבת איחרה מאוד","הם היו באותה כיתה"], 0, "כתוב 'He was going to the same station, so we talked all the way'."),
      ],
    ),
    R(
      "Too Much Screen Time (יותר מדי זמן מסך)",
      "Last month my phone showed me that I used it for six hours every day. I couldn't believe it! I decided to make a new rule: no phone at dinner and no phone in bed. The first week was hard, and I felt bored. But now I read more, I sleep better, and I talk with my family at dinner.",
      "בחודש שעבר הטלפון שלי הראה לי שהשתמשתי בו שש שעות בכל יום. לא האמנתי! החלטתי לקבוע כלל חדש: בלי טלפון בארוחת הערב ובלי טלפון במיטה. השבוע הראשון היה קשה, והרגשתי משועמם. אבל עכשיו אני קורא יותר, ישן טוב יותר ומדבר עם המשפחה שלי בארוחת הערב.",
      [
        g("bored", "adjective", "לא מעניין לך", "I feel bored at home.", "משועמם"),
        g("rule", "noun", "מה שמותר ומה שאסור", "I made a new rule.", "כלל"),
        g("believe", "verb", "לחשוב שמשהו נכון", "I couldn't believe it!", "להאמין"),
      ],
      [
        q("How many hours a day did the writer use the phone?", "כמה שעות ביום הכותב השתמש בטלפון?", ["Six","Two","Ten","One"], ["שש","שתיים","עשר","אחת"], 0, "כתוב 'I used it for six hours every day'."),
        q("What is the new rule?", "מה הכלל החדש?", ["No phone at dinner and no phone in bed","No phone at school","A phone only on Saturday","No TV after dinner"], ["בלי טלפון בארוחת הערב ובלי טלפון במיטה","בלי טלפון בבית הספר","טלפון רק בשבת","בלי טלוויזיה אחרי ארוחת הערב"], 0, "כתוב 'no phone at dinner and no phone in bed'."),
      ],
    ),
    R(
      "Snow in the North (שלג בצפון)",
      "It snowed on the mountain in the north this weekend, so we drove there early on Saturday. The road was full of cars, and it took us four hours. When we arrived, everything was white. My sister and I built a small snowman and threw snowballs at Dad. We did not have gloves, and after an hour our hands were very cold. It was still the best day of the winter.",
      "בסוף השבוע ירד שלג על ההר בצפון, אז נסענו לשם מוקדם בשבת. הכביש היה מלא מכוניות, ולקח לנו ארבע שעות. כשהגענו, הכול היה לבן. אחותי ואני בנינו איש שלג קטן וזרקנו כדורי שלג על אבא. לא היו לנו כפפות, ואחרי שעה הידיים שלנו היו קרות מאוד. זה עדיין היה היום הכי טוב של החורף.",
      [
        g("snowball", "noun", "כדור משלג", "We threw snowballs at Dad.", "כדור שלג"),
        g("glove", "noun", "בגד לידיים", "We did not have gloves.", "כפפה"),
        g("arrive", "verb", "להגיע למקום", "When we arrived, everything was white.", "להגיע"),
      ],
      [
        q("How long did the drive take?", "כמה זמן לקחה הנסיעה?", ["Four hours","One hour","Two hours","Six hours"], ["ארבע שעות","שעה","שעתיים","שש שעות"], 0, "כתוב 'it took us four hours'."),
        q("Why were their hands cold?", "למה הידיים שלהם היו קרות?", ["They did not have gloves","They fell in the water","They forgot their coats","The car was cold"], ["לא היו להם כפפות","הם נפלו למים","הם שכחו את המעילים","המכונית הייתה קרה"], 0, "כתוב 'We did not have gloves'."),
      ],
    ),
    R(
      "Homework for a Sick Friend (שיעורי בית לחבר חולה)",
      "Hi! Are you feeling better? You missed two days of school, so here is the homework. In math, do page forty-five, numbers one to ten. In English, read the story about the lost dog and answer the questions. The science test moved to next Wednesday, so don't worry. I can bring you my notes after school. See you soon!",
      "היי! אתה מרגיש יותר טוב? פספסת יומיים של לימודים, אז הנה שיעורי הבית. בחשבון, תעשה את עמוד ארבעים וחמש, תרגילים אחת עד עשר. באנגלית, תקרא את הסיפור על הכלב האבוד ותענה על השאלות. המבחן במדעים עבר ליום רביעי הבא, אז אל תדאג. אני יכול להביא לך את הסיכומים שלי אחרי בית הספר. נתראה בקרוב!",
      [
        g("miss", "verb", "לא להיות במקום שהיית צריך להיות בו", "You missed two days of school.", "להחמיץ, לפספס"),
        g("notes", "noun", "מה שכותבים בשיעור כדי לזכור", "I can bring you my notes.", "סיכומים, רשימות"),
      ],
      [
        q("What happened to the science test?", "מה קרה למבחן במדעים?", ["It moved to next Wednesday","It is tomorrow","It is very easy","The teacher lost it"], ["הוא עבר ליום רביעי הבא","הוא מחר","הוא קל מאוד","המורה איבד אותו"], 0, "כתוב 'The science test moved to next Wednesday'."),
        q("What can the writer bring after school?", "מה הכותב יכול להביא אחרי בית הספר?", ["His notes","Some food","A new book","The test"], ["את הסיכומים שלו","קצת אוכל","ספר חדש","את המבחן"], 0, "כתוב 'I can bring you my notes after school'."),
      ],
    ),
    R(
      "Our Old Dog (הכלב הזקן שלנו)",
      "Our dog is fourteen years old. When I was a baby, he slept next to my bed every night. Now he is old and slow. He can't run after balls anymore, and he sleeps most of the day. We take him for short walks, and my mom makes soft food for him. He is still the best dog in the world, and we love him very much.",
      "הכלב שלנו בן ארבע עשרה. כשהייתי תינוק, הוא ישן ליד המיטה שלי כל לילה. עכשיו הוא זקן ואיטי. הוא כבר לא יכול לרוץ אחרי כדורים, והוא ישן רוב היום. אנחנו לוקחים אותו לטיולים קצרים, ואמא שלי מכינה לו אוכל רך. הוא עדיין הכלב הכי טוב בעולם, ואנחנו אוהבים אותו מאוד.",
      [
        g("slow", "adjective", "לא מהיר", "Now he is old and slow.", "איטי"),
        g("soft", "adjective", "לא קשה", "Mom makes soft food for him.", "רך"),
      ],
      [
        q("Where did the dog sleep when the writer was a baby?", "איפה הכלב ישן כשהכותב היה תינוק?", ["Next to the writer's bed","In the garden","In the kitchen","On the balcony"], ["ליד המיטה של הכותב","בגינה","במטבח","במרפסת"], 0, "כתוב 'he slept next to my bed every night'."),
        q("What does Mom make for the dog?", "מה אמא מכינה לכלב?", ["Soft food","A new bed","A toy","A cake"], ["אוכל רך","מיטה חדשה","צעצוע","עוגה"], 0, "כתוב 'my mom makes soft food for him'."),
      ],
    ),
    R(
      "The Second-Hand Shop (חנות יד שנייה)",
      "There is a small second-hand shop near the town hall. People give it old clothes, toys and dishes, and the money from the shop helps sick children. Last year I found a wonderful wooden chess set there for only twenty shekels. My uncle and I play with it every Saturday. Next month I am going to give the shop some of my old games.",
      "יש חנות יד שנייה קטנה ליד העירייה. אנשים נותנים לה בגדים ישנים, צעצועים וכלים, והכסף מהחנות עוזר לילדים חולים. בשנה שעברה מצאתי שם ערכת שחמט מעץ נהדרת בעשרים שקלים בלבד. הדוד שלי ואני משחקים בה בכל שבת. בחודש הבא אני הולך לתת לחנות כמה מהמשחקים הישנים שלי.",
      [
        g("second-hand", "adjective", "שהיה כבר של מישהו אחר", "I bought a second-hand bike.", "יד שנייה"),
        g("wooden", "adjective", "עשוי מעץ", "It is a wooden chess set.", "מעץ"),
      ],
      [
        q("Who does the money from the shop help?", "למי הכסף מהחנות עוזר?", ["Sick children","Old people","Animals","The town hall"], ["ילדים חולים","אנשים זקנים","בעלי חיים","העירייה"], 0, "כתוב 'the money from the shop helps sick children'."),
        q("What is the writer going to give the shop?", "מה הכותב הולך לתת לחנות?", ["Some of his old games","His chess set","Twenty shekels","His old clothes"], ["כמה מהמשחקים הישנים שלו","את ערכת השחמט שלו","עשרים שקלים","את הבגדים הישנים שלו"], 0, "כתוב 'some of my old games'."),
      ],
    ),
    R(
      "A Rainy Night at the Campsite (לילה גשום בחניון הלילה)",
      "We put up our tent near a river and went to sleep early. At two in the morning I woke up because my sleeping bag was wet. It was raining hard, and water was coming into the tent. We ran to the car and slept there until morning. In the morning the sun came out, and we dried everything. Next time we will check the weather first.",
      "הקמנו את האוהל שלנו ליד נהר והלכנו לישון מוקדם. בשתיים בלילה התעוררתי כי שק השינה שלי היה רטוב. ירד גשם חזק, ומים נכנסו לאוהל. רצנו למכונית וישנו שם עד הבוקר. בבוקר השמש יצאה, וייבשנו את הכול. בפעם הבאה נבדוק קודם את מזג האוויר.",
      [
        g("sleeping bag", "noun", "שק חם שישנים בתוכו בטיול", "My sleeping bag was wet.", "שק שינה"),
        g("wet", "adjective", "עם מים, לא יבש", "My shoes are wet.", "רטוב"),
        g("tent", "noun", "בית קטן מבד שישנים בו בטיול", "Water was coming into the tent.", "אוהל"),
      ],
      [
        q("Why did the writer wake up?", "למה הכותב התעורר?", ["His sleeping bag was wet","A dog was making noise","He was hungry","His alarm rang"], ["שק השינה שלו היה רטוב","כלב עשה רעש","הוא היה רעב","השעון המעורר צלצל"], 0, "כתוב 'I woke up because my sleeping bag was wet'."),
        q("Where did they sleep for the rest of the night?", "איפה הם ישנו בשאר הלילה?", ["In the car","In a hotel","In the tent","At a friend's house"], ["במכונית","במלון","באוהל","בבית של חבר"], 0, "כתוב 'We ran to the car and slept there until morning'."),
      ],
    ),
    R(
      "Missing My Best Friend (מתגעגעת לחברה הכי טובה)",
      "Last summer my best friend moved to Eilat with her family. Now she lives five hours away from me. At first I felt very lonely, and I cried a few times. Now we talk on video every Tuesday, and we send each other photos. In the winter vacation she is going to visit me for a week. I can't wait!",
      "בקיץ שעבר החברה הכי טובה שלי עברה לאילת עם המשפחה שלה. עכשיו היא גרה במרחק חמש שעות ממני. בהתחלה הרגשתי בודדה מאוד, ובכיתי כמה פעמים. עכשיו אנחנו מדברות בווידאו בכל יום שלישי, ושולחות זו לזו תמונות. בחופשת החורף היא הולכת לבקר אותי לשבוע. אני לא יכולה לחכות!",
      [
        g("lonely", "adjective", "עצוב כי אין איתך אף אחד", "I felt lonely at first.", "בודד"),
        g("move", "verb", "לעבור לגור במקום אחר", "My friend moved to another city.", "לעבור דירה"),
        g("each other", "pronoun", "אחד לשני", "We send each other photos.", "זה לזה"),
      ],
      [
        q("How far away does the friend live now?", "כמה רחוק החברה גרה עכשיו?", ["Five hours away","Next door","Ten minutes away","In another country"], ["במרחק חמש שעות","בבית הסמוך","במרחק עשר דקות","בארץ אחרת"], 0, "כתוב 'she lives five hours away from me'."),
        q("When will the friend visit?", "מתי החברה תבוא לבקר?", ["In the winter vacation","Next Tuesday","Next summer","Never"], ["בחופשת החורף","ביום שלישי הבא","בקיץ הבא","אף פעם"], 0, "כתוב 'In the winter vacation she is going to visit me'."),
      ],
    ),
    R(
      "Spring Flowers (פרחי האביב)",
      "In March our class went on a trip to see the spring flowers in the south. After the winter rain, the desert was not yellow anymore. It was green, with red and purple flowers everywhere. Our guide asked us not to pick any flowers, because they are protected and other people want to see them too. I took a lot of photos and sent one to my grandmother.",
      "במרץ הכיתה שלנו יצאה לטיול לראות את פרחי האביב בדרום. אחרי גשמי החורף, המדבר כבר לא היה צהוב. הוא היה ירוק, עם פרחים אדומים וסגולים בכל מקום. המדריך שלנו ביקש מאיתנו לא לקטוף אף פרח, כי הם מוגנים וגם אנשים אחרים רוצים לראות אותם. צילמתי הרבה תמונות ושלחתי אחת לסבתא שלי.",
      [
        g("desert", "noun", "מקום יבש עם מעט גשם", "The desert was green after the rain.", "מדבר"),
        g("protected", "adjective", "שאסור לפגוע בו", "These flowers are protected.", "מוגן"),
        g("guide", "noun", "מי שמראה את הדרך בטיול", "Our guide asked us not to pick flowers.", "מדריך"),
      ],
      [
        q("What color was the desert after the rain?", "באיזה צבע היה המדבר אחרי הגשם?", ["Green","Yellow","White","Brown"], ["ירוק","צהוב","לבן","חום"], 0, "כתוב 'It was green'."),
        q("Why must they not pick the flowers?", "למה אסור להם לקטוף את הפרחים?", ["They are protected","They are dangerous","They smell bad","They are expensive"], ["הם מוגנים","הם מסוכנים","יש להם ריח רע","הם יקרים"], 0, "כתוב 'because they are protected'."),
      ],
    ),
    R(
      "A New Seat in Class (מקום חדש בכיתה)",
      "On Sunday our teacher changed all our seats. Now I sit next to Gal, a quiet boy who never talks in class. At first I was not happy, because my best friend sits far away. But Gal is very kind. He helped me with my math homework, and he lent me his blue pen when mine stopped working. Now we eat lunch together every day.",
      "ביום ראשון המורה שלנו שינתה את כל המקומות בכיתה. עכשיו אני יושב ליד גל, ילד שקט שאף פעם לא מדבר בשיעור. בהתחלה לא הייתי מרוצה, כי החבר הכי טוב שלי יושב רחוק. אבל גל נחמד מאוד. הוא עזר לי בשיעורי הבית בחשבון, והוא השאיל לי את העט הכחול שלו כשהעט שלי הפסיק לכתוב. עכשיו אנחנו אוכלים ארוחת צהריים ביחד כל יום.",
      [
        g("seat", "noun", "המקום שבו יושבים", "I have a new seat in class.", "מקום ישיבה"),
        g("lend", "verb", "לתת משהו לזמן קצר", "He lent me his blue pen.", "להשאיל"),
        g("quiet", "adjective", "בלי הרבה רעש או דיבור", "Gal is a quiet boy.", "שקט"),
      ],
      [
        q("Why was the writer not happy at first?", "למה הכותב לא היה מרוצה בהתחלה?", ["His best friend sits far away","Gal talks a lot in class","His new chair is broken","He does not like math"], ["החבר הכי טוב שלו יושב רחוק","גל מדבר הרבה בשיעור","הכיסא החדש שלו שבור","הוא לא אוהב חשבון"], 0, "כתוב 'I was not happy, because my best friend sits far away'."),
        q("What did Gal lend him?", "מה גל השאיל לו?", ["A blue pen","A math book","His lunch","A red pencil"], ["עט כחול","ספר חשבון","את ארוחת הצהריים שלו","עיפרון אדום"], 0, "כתוב 'he lent me his blue pen'."),
      ],
    ),
    R(
      "Painting My Room (צובעים את החדר שלי)",
      "My room was white for ten years, and I was bored of it. Last weekend my dad and I painted it light green. First we moved the bed and the desk to the middle of the room and put old sheets over them. Then we painted the walls. It took two days, and my hands were green too! Now my room feels new, and I love it.",
      "החדר שלי היה לבן עשר שנים, ונמאס לי ממנו. בסוף השבוע שעבר אבא שלי ואני צבענו אותו בירוק בהיר. קודם הזזנו את המיטה ואת השולחן לאמצע החדר ושמנו עליהם סדינים ישנים. אחר כך צבענו את הקירות. זה לקח יומיים, וגם הידיים שלי היו ירוקות! עכשיו החדר שלי מרגיש חדש, ואני אוהב אותו.",
      [
        g("paint", "verb", "לשים צבע על משהו", "We painted the walls green.", "לצבוע"),
        g("sheet", "noun", "בד גדול שמכסה את המיטה", "We put old sheets over the bed.", "סדין"),
        g("wall", "noun", "הצד של החדר", "My room has white walls.", "קיר"),
      ],
      [
        q("What color is the room now?", "באיזה צבע החדר עכשיו?", ["Light green","White","Dark blue","Yellow"], ["ירוק בהיר","לבן","כחול כהה","צהוב"], 0, "כתוב 'painted it light green'."),
        q("How long did the work take?", "כמה זמן לקחה העבודה?", ["Two days","One hour","One week","Ten days"], ["יומיים","שעה אחת","שבוע אחד","עשרה ימים"], 0, "כתוב 'It took two days'."),
      ],
    ),
    R(
      "An Old Pair of Shoes (זוג נעליים ישן)",
      "My favorite shoes are three years old, and last week a hole opened in one of them. Mom wanted to throw them away, but I love them. So we took them to the small shoe shop on the corner of our street. The old man there looked at them and smiled. He fixed them in one day, and it cost only thirty shekels. Now they look almost new.",
      "הנעליים האהובות עליי בנות שלוש שנים, ובשבוע שעבר נפתח חור באחת מהן. אמא רצתה לזרוק אותן, אבל אני אוהב אותן. אז לקחנו אותן לחנות הנעליים הקטנה בפינת הרחוב שלנו. האיש הזקן שם הסתכל עליהן וחייך. הוא תיקן אותן ביום אחד, וזה עלה רק שלושים שקלים. עכשיו הן נראות כמעט חדשות.",
      [
        g("hole", "noun", "מקום פתוח ושבור בדבר", "There is a hole in my shoe.", "חור"),
        g("throw away", "phrase", "לשים בפח כי לא צריך יותר", "Mom wanted to throw them away.", "לזרוק"),
        g("corner", "noun", "המקום שבו שני רחובות נפגשים", "The shop is on the corner.", "פינה"),
      ],
      [
        q("Why did Mom want to throw the shoes away?", "למה אמא רצתה לזרוק את הנעליים?", ["There was a hole in one shoe","They were too small","They were very dirty","The writer did not like them"], ["היה חור באחת הנעליים","הן היו קטנות מדי","הן היו מלוכלכות מאוד","הכותב לא אהב אותן"], 0, "כתוב 'a hole opened in one of them. Mom wanted to throw them away'."),
        q("How long did the man need to fix the shoes?", "כמה זמן האיש היה צריך כדי לתקן את הנעליים?", ["One day","One hour","One week","Two days"], ["יום אחד","שעה אחת","שבוע אחד","יומיים"], 0, "כתוב 'He fixed them in one day'."),
      ],
    ),
    R(
      "A Boat Trip from Jaffa (שיט מיפו)",
      "Last summer we took a boat trip from Jaffa to see the city from the sea. The sky was blue, but the wind was strong, and the boat went up and down. After ten minutes I felt sick. A man who worked on the boat told me to look at the land, not at the water, and to breathe slowly. It helped a little. Next time I will see the city by bus!",
      "בקיץ שעבר יצאנו לשיט מיפו כדי לראות את העיר מהים. השמיים היו כחולים, אבל הרוח הייתה חזקה, והסירה עלתה וירדה. אחרי עשר דקות הרגשתי רע. איש שעבד בסירה אמר לי להסתכל על היבשה, לא על המים, ולנשום לאט. זה עזר קצת. בפעם הבאה אראה את העיר מהאוטובוס!",
      [
        g("wind", "noun", "אוויר שזז מהר", "The wind was strong.", "רוח"),
        g("land", "noun", "האדמה, לא הים", "Look at the land, not at the water.", "יבשה"),
        g("breathe", "verb", "להכניס ולהוציא אוויר", "Breathe slowly and you will feel better.", "לנשום"),
      ],
      [
        q("What was the weather like?", "איך היה מזג האוויר?", ["Blue sky but a strong wind","Rainy and cold","Very hot with no wind","Dark and cloudy"], ["שמיים כחולים אבל רוח חזקה","גשום וקר","חם מאוד בלי רוח","חשוך ומעונן"], 0, "כתוב 'The sky was blue, but the wind was strong'."),
        q("What did the man tell the writer to do?", "מה האיש אמר לכותבת לעשות?", ["Look at the land and breathe slowly","Drink a lot of water","Lie down and sleep","Close her eyes and sing"], ["להסתכל על היבשה ולנשום לאט","לשתות הרבה מים","לשכב ולישון","לעצום עיניים ולשיר"], 0, "כתוב 'told me to look at the land, not at the water, and to breathe slowly'."),
      ],
    ),
    R(
      "My First Tennis Lesson (שיעור הטניס הראשון שלי)",
      "Yesterday I had my first tennis lesson. I thought it was going to be easy, but it was not! The ball was very fast, and I missed it again and again. My teacher, Ruth, was very patient. She showed me how to hold the racket and told me to watch the ball, not the other player. By the end of the hour I hit the ball over the net five times. I can't wait for next week.",
      "אתמול היה לי שיעור הטניס הראשון שלי. חשבתי שזה יהיה קל, אבל זה לא היה! הכדור היה מהיר מאוד, ופספסתי אותו שוב ושוב. המורה שלי, רות, הייתה סבלנית מאוד. היא הראתה לי איך להחזיק את המחבט ואמרה לי להסתכל על הכדור, לא על השחקן השני. בסוף השעה העברתי את הכדור מעל הרשת חמש פעמים. אני כבר מחכה לשבוע הבא.",
      [
        g("patient", "adjective", "מי שיכול לחכות בלי לכעוס", "My teacher was very patient.", "סבלני"),
        g("racket", "noun", "מה שמכים בו בכדור בטניס", "She showed me how to hold the racket.", "מחבט"),
        g("net", "noun", "מה שיש באמצע מגרש הטניס", "I hit the ball over the net.", "רשת"),
      ],
      [
        q("What did the teacher tell the writer to watch?", "על מה המורה אמרה לכותבת להסתכל?", ["The ball","The other player","Her feet","The clock"], ["על הכדור","על השחקן השני","על הרגליים שלה","על השעון"], 0, "כתוב 'told me to watch the ball, not the other player'."),
        q("How many times did she hit the ball over the net?", "כמה פעמים היא העבירה את הכדור מעל הרשת?", ["Five","One","Ten","Twenty"], ["חמש","אחת","עשר","עשרים"], 0, "כתוב 'I hit the ball over the net five times'."),
      ],
    ),
    R(
      "The Big Puzzle (הפאזל הגדול)",
      "For my birthday my aunt gave me a puzzle with a thousand pieces. The picture shows a forest with a river and some deer. Every evening after homework I worked on it for half an hour. The sky was the hardest part, because all the pieces were the same blue. After three weeks I finished it. Now it is on the wall above my bed.",
      "ליום ההולדת שלי הדודה שלי נתנה לי פאזל של אלף חלקים. בתמונה יש יער עם נהר וכמה צבאים. בכל ערב אחרי שיעורי הבית עבדתי עליו חצי שעה. השמיים היו החלק הכי קשה, כי כל החלקים היו באותו כחול. אחרי שלושה שבועות סיימתי אותו. עכשיו הוא על הקיר מעל המיטה שלי.",
      [
        g("puzzle", "noun", "משחק שמחברים בו חלקים לתמונה", "My aunt gave me a puzzle.", "פאזל"),
        g("piece", "noun", "חלק קטן של משהו", "The puzzle has a thousand pieces.", "חלק"),
        g("deer", "noun", "חיה ביער עם רגליים ארוכות", "The picture shows some deer.", "צבי"),
      ],
      [
        q("Who gave the writer the puzzle?", "מי נתן לכותבת את הפאזל?", ["Her aunt","Her mother","Her best friend","Her teacher"], ["הדודה שלה","אמא שלה","החברה הכי טובה שלה","המורה שלה"], 0, "כתוב 'my aunt gave me a puzzle'."),
        q("What was the hardest part?", "מה היה החלק הכי קשה?", ["The sky","The river","The trees","The animals"], ["השמיים","הנהר","העצים","החיות"], 0, "כתוב 'The sky was the hardest part'."),
      ],
    ),
    R(
      "The English Spelling Test (מבחן האיות באנגלית)",
      "Every Thursday we have a spelling test in English. The teacher says ten words, and we write them in our notebooks. Last week I got only four right, so this week I tried something new. Every evening my brother read the words to me, and I wrote each word three times. On Thursday I got nine out of ten! I made only one mistake, in a very long word.",
      "בכל יום חמישי יש לנו מבחן איות באנגלית. המורה אומרת עשר מילים, ואנחנו כותבים אותן במחברות. בשבוע שעבר הצלחתי רק בארבע, אז השבוע ניסיתי משהו חדש. בכל ערב אחי הקריא לי את המילים, ואני כתבתי כל מילה שלוש פעמים. ביום חמישי קיבלתי תשע מתוך עשר! עשיתי רק טעות אחת, במילה ארוכה מאוד.",
      [
        g("spelling", "noun", "איך כותבים מילה נכון, אות אחרי אות", "We have a spelling test every week.", "איות"),
        g("notebook", "noun", "ספר עם דפים ריקים לכתיבה", "Write the words in your notebook.", "מחברת"),
        g("mistake", "noun", "משהו לא נכון", "I made only one mistake.", "טעות"),
      ],
      [
        q("How many words did the writer get right last week?", "בכמה מילים הכותב הצליח בשבוע שעבר?", ["Four","Nine","Ten","Three"], ["ארבע","תשע","עשר","שלוש"], 0, "כתוב 'Last week I got only four right'."),
        q("Who helped the writer?", "מי עזר לכותב?", ["His brother","His teacher","His mother","His friend"], ["אחיו","המורה שלו","אמא שלו","החבר שלו"], 0, "כתוב 'my brother read the words to me'."),
      ],
    ),
    R(
      "Grandma Moves In (סבתא עוברת לגור איתנו)",
      "Grandma lived alone in a big apartment, and she often felt lonely. Last month she moved in with us. My parents gave her my room, because it is next to the bathroom, and I moved in with my little brother. At first I was angry, but now I am happy that she is here. She tells us stories from when she was young, and every Friday she makes soup for the whole family.",
      "סבתא גרה לבד בדירה גדולה, ולעיתים קרובות היא הרגישה בודדה. בחודש שעבר היא עברה לגור איתנו. ההורים שלי נתנו לה את החדר שלי, כי הוא ליד חדר האמבטיה, ואני עברתי לחדר של אחי הקטן. בהתחלה כעסתי, אבל עכשיו אני שמח שהיא כאן. היא מספרת לנו סיפורים מהזמן שהייתה צעירה, ובכל יום שישי היא מכינה מרק לכל המשפחה.",
      [
        g("lonely", "adjective", "עצוב כי אין אנשים לידך", "Grandma often felt lonely.", "בודד"),
        g("move in", "phrase", "להתחיל לגור במקום", "Last month she moved in with us.", "לעבור לגור"),
        g("alone", "adjective", "בלי אנשים אחרים", "Grandma lived alone.", "לבד"),
      ],
      [
        q("Why did Grandma get the writer's room?", "למה סבתא קיבלה את החדר של הכותב?", ["It is next to the bathroom","It is the biggest room","It has a big window","It is very quiet"], ["הוא ליד חדר האמבטיה","הוא החדר הכי גדול","יש בו חלון גדול","הוא שקט מאוד"], 0, "כתוב 'gave her my room, because it is next to the bathroom'."),
        q("What does Grandma make every Friday?", "מה סבתא מכינה בכל יום שישי?", ["Soup","A cake","Bread","Pizza"], ["מרק","עוגה","לחם","פיצה"], 0, "כתוב 'every Friday she makes soup for the whole family'."),
      ],
    ),
    R(
      "The Old Town Clock (השעון הישן של העיר)",
      "In the middle of our town there is a very old clock on a tall stone tower. Everyone uses it to know the time. Last month the clock stopped at a quarter past four, and for two weeks it was always a quarter past four! People were late for buses and meetings. Then a man came from the city with his tools and fixed it. Now it works again, and it rings every hour.",
      "באמצע העיר שלנו יש שעון ישן מאוד על מגדל אבן גבוה. כולם משתמשים בו כדי לדעת מה השעה. בחודש שעבר השעון נעצר בארבע ורבע, ובמשך שבועיים השעה הייתה תמיד ארבע ורבע! אנשים איחרו לאוטובוסים ולפגישות. אז הגיע איש מהעיר הגדולה עם הכלים שלו ותיקן אותו. עכשיו הוא עובד שוב, והוא מצלצל כל שעה.",
      [
        g("tower", "noun", "בניין צר וגבוה מאוד", "The clock is on a tall tower.", "מגדל"),
        g("tool", "noun", "דבר שעובדים איתו, כמו פטיש", "The man came with his tools.", "כלי עבודה"),
        g("fix", "verb", "לגרום לדבר שבור לעבוד שוב", "He fixed the old clock.", "לתקן"),
      ],
      [
        q("What time did the clock show for two weeks?", "איזו שעה הראה השעון במשך שבועיים?", ["A quarter past four","Half past four","Four o'clock","A quarter to four"], ["ארבע ורבע","ארבע וחצי","ארבע בדיוק","רבע לארבע"], 0, "כתוב 'for two weeks it was always a quarter past four'."),
        q("What does the clock do now?", "מה השעון עושה עכשיו?", ["It rings every hour","It shows the wrong time","It stops every day","It rings only at night"], ["מצלצל כל שעה","מראה שעה לא נכונה","נעצר כל יום","מצלצל רק בלילה"], 0, "כתוב 'Now it works again, and it rings every hour'."),
      ],
    ),
    R(
      "A Train Ride to Haifa (נסיעה ברכבת לחיפה)",
      "On Monday I went to visit my friend in Haifa by train. I bought my ticket at the machine and found a seat by the window. For most of the trip I could see the sea on my left. A woman next to me was going to the same city, and she told me where to get off. My friend was waiting for me at the station with a big smile.",
      "ביום שני נסעתי ברכבת לבקר את החברה שלי בחיפה. קניתי כרטיס במכונה ומצאתי מקום ליד החלון. ברוב הנסיעה יכולתי לראות את הים משמאלי. אישה שישבה לידי נסעה לאותה עיר, והיא אמרה לי איפה לרדת. החברה שלי חיכתה לי בתחנה עם חיוך גדול.",
      [
        g("ride", "noun", "נסיעה ברכב, באוטובוס או ברכבת", "The train ride was two hours long.", "נסיעה"),
        g("get off", "phrase", "לרדת מאוטובוס או מרכבת", "She told me where to get off.", "לרדת"),
        g("smile", "noun", "פנים שמחות עם פה פתוח קצת", "My friend had a big smile.", "חיוך"),
      ],
      [
        q("What could the writer see from the window?", "מה הכותבת יכלה לראות מהחלון?", ["The sea","Snow on the mountains","A big lake","The desert"], ["את הים","שלג על ההרים","אגם גדול","את המדבר"], 0, "כתוב 'I could see the sea on my left'."),
        q("Who was waiting at the station?", "מי חיכה בתחנה?", ["The writer's friend","The woman from the train","The writer's mother","A taxi driver"], ["החברה של הכותבת","האישה מהרכבת","אמא של הכותבת","נהג מונית"], 0, "כתוב 'My friend was waiting for me at the station'."),
      ],
    ),
    R(
      "Drinking More Water (שותים יותר מים)",
      "I often had headaches in the afternoon, and I felt tired at school. The school nurse asked me how much water I drink. \"Only one glass in the morning,\" I said. She told me to drink six to eight glasses every day. Now I take a big bottle of water to school and fill it at the break. After two weeks, my headaches are gone, and I feel much better.",
      "לעיתים קרובות כאב לי הראש אחר הצהריים, והרגשתי עייף בבית הספר. האחות של בית הספר שאלה אותי כמה מים אני שותה. “רק כוס אחת בבוקר,” אמרתי. היא אמרה לי לשתות שש עד שמונה כוסות בכל יום. עכשיו אני לוקח בקבוק מים גדול לבית הספר וממלא אותו בהפסקה. אחרי שבועיים כאבי הראש נעלמו, ואני מרגיש הרבה יותר טוב.",
      [
        g("headache", "noun", "כאב בראש", "I often had headaches.", "כאב ראש"),
        g("nurse", "noun", "מי שעוזרת לאנשים חולים", "The school nurse asked me a question.", "אחות"),
        g("fill", "verb", "לשים בתוך משהו עד שהוא מלא", "I fill my bottle at the break.", "למלא"),
      ],
      [
        q("How much water did the writer drink before?", "כמה מים הכותב שתה קודם?", ["One glass in the morning","Six glasses a day","Eight glasses a day","A big bottle at school"], ["כוס אחת בבוקר","שש כוסות ביום","שמונה כוסות ביום","בקבוק גדול בבית הספר"], 0, "כתוב 'Only one glass in the morning'."),
        q("How does the writer feel now?", "איך הכותב מרגיש עכשיו?", ["Much better","More tired","Sick and hungry","The same as before"], ["הרבה יותר טוב","יותר עייף","חולה ורעב","כמו קודם"], 0, "כתוב 'my headaches are gone, and I feel much better'."),
      ],
    ),
    R(
      "My Coin Collection (אוסף המטבעות שלי)",
      "When I was eight, my grandpa gave me an old coin from his trip to Italy. Now I have more than two hundred coins from forty countries. I keep them in a special book with small plastic windows. My oldest coin is almost one hundred years old. When my friends travel, I ask them to bring me a coin. My dream is to have a coin from every country in the world.",
      "כשהייתי בן שמונה, סבא שלי נתן לי מטבע ישן מהטיול שלו לאיטליה. עכשיו יש לי יותר ממאתיים מטבעות מארבעים ארצות. אני שומר אותם בספר מיוחד עם חלונות קטנים מפלסטיק. המטבע הכי ישן שלי בן כמעט מאה שנה. כשהחברים שלי נוסעים לחו״ל, אני מבקש מהם להביא לי מטבע. החלום שלי הוא שיהיה לי מטבע מכל ארץ בעולם.",
      [
        g("coin", "noun", "כסף קטן ועגול ממתכת", "Grandpa gave me an old coin.", "מטבע"),
        g("plastic", "noun", "חומר קל שעושים ממנו בקבוקים וקופסאות", "The book has small plastic windows.", "פלסטיק"),
        g("dream", "noun", "משהו שרוצים מאוד שיקרה", "My dream is to visit every country.", "חלום"),
      ],
      [
        q("Who gave the writer the first coin?", "מי נתן לכותב את המטבע הראשון?", ["His grandpa","His father","A friend","His teacher"], ["סבא שלו","אבא שלו","חבר","המורה שלו"], 0, "כתוב 'my grandpa gave me an old coin'."),
        q("What is the writer's dream?", "מה החלום של הכותב?", ["To have a coin from every country","To visit Italy","To sell all his coins","To make a new book"], ["שיהיה לו מטבע מכל ארץ","לבקר באיטליה","למכור את כל המטבעות שלו","להכין ספר חדש"], 0, "כתוב 'My dream is to have a coin from every country in the world'."),
      ],
    ),
    R(
      "A Letter from a Pen Pal (מכתב מחברה לעט)",
      "This year our class writes letters in English to pen pals in Canada. Each of us writes to one student there. My pen pal is a girl my age. In her first letter she told me about the snow in her town. In winter it is much colder there than here, and the lakes turn to ice! I sent her a photo of our class on the beach in October. She could not believe it.",
      "השנה הכיתה שלנו כותבת מכתבים באנגלית לחברים לעט בקנדה. כל אחד מאיתנו כותב לתלמיד אחד שם. החברה שלי לעט היא ילדה בגילי. במכתב הראשון שלה היא סיפרה לי על השלג בעיר שלה. בחורף הרבה יותר קר שם מאשר כאן, והאגמים הופכים לקרח! שלחתי לה תמונה של הכיתה שלנו בחוף הים באוקטובר. היא לא האמינה.",
      [
        g("pen pal", "noun", "חבר רחוק שכותבים לו מכתבים", "My pen pal lives far away.", "חבר לעט"),
        g("turn", "verb", "להפוך למשהו אחר", "In winter the lakes turn to ice.", "להפוך"),
        g("ice", "noun", "מים קרים וקשים", "The lake is ice in winter.", "קרח"),
      ],
      [
        q("Where does the pen pal live?", "איפה גרה החברה לעט?", ["In Canada","Near the writer's school","In a very hot country","On a small island"], ["בקנדה","ליד בית הספר של הכותבת","בארץ חמה מאוד","על אי קטן"], 0, "כתוב 'pen pals in Canada'."),
        q("What did the writer send to her pen pal?", "מה הכותבת שלחה לחברה לעט?", ["A photo of the class on the beach","A letter about the snow","A book in English","A birthday present"], ["תמונה של הכיתה בחוף הים","מכתב על השלג","ספר באנגלית","מתנת יום הולדת"], 0, "כתוב 'I sent her a photo of our class on the beach'."),
      ],
    ),
    R(
      "My Brother Joins the Army (אחי מתגייס)",
      "Last week my big brother joined the army. The night before, the whole family had dinner together, and Mom made his favorite food. In the morning we drove him to the bus. Mom cried a little, and Dad gave him a long hug. Now his room is very quiet. He called us yesterday and said he is tired but happy. He will come home for the weekend in two weeks.",
      "בשבוע שעבר אחי הגדול התגייס לצבא. בערב שלפני, כל המשפחה אכלה ארוחת ערב ביחד, ואמא הכינה את האוכל שהוא הכי אוהב. בבוקר הסענו אותו לאוטובוס. אמא בכתה קצת, ואבא חיבק אותו חיבוק ארוך. עכשיו החדר שלו שקט מאוד. הוא התקשר אלינו אתמול ואמר שהוא עייף אבל שמח. הוא יבוא הביתה לסוף שבוע בעוד שבועיים.",
      [
        g("army", "noun", "החיילים של מדינה", "My brother is in the army.", "צבא"),
        g("join", "verb", "להיכנס לקבוצה ולהיות חלק ממנה", "He joined the army last week.", "להצטרף"),
        g("hug", "noun", "כשמחזיקים מישהו קרוב בידיים", "Dad gave him a long hug.", "חיבוק"),
      ],
      [
        q("What did Mom make for dinner?", "מה אמא הכינה לארוחת ערב?", ["Her son's favorite food","A big birthday cake","Only soup and bread","Nothing, they went out"], ["את האוכל שהבן שלה הכי אוהב","עוגת יום הולדת גדולה","רק מרק ולחם","כלום, הם יצאו"], 0, "כתוב 'Mom made his favorite food'."),
        q("When will the brother come home?", "מתי האח יבוא הביתה?", ["For the weekend in two weeks","Tomorrow","Next month","In one week"], ["לסוף שבוע בעוד שבועיים","מחר","בחודש הבא","בעוד שבוע"], 0, "כתוב 'He will come home for the weekend in two weeks'."),
      ],
    ),
    R(
      "The Post Office Line (התור בדואר)",
      "Yesterday I had to send a package to my cousin in Eilat. When I got to the post office, the line was very long, almost to the door. I took a number and saw that I had to wait for thirty people. So I went to the café next door, had a cup of tea, and came back forty minutes later. Only two people were ahead of me. Next time I will go early in the morning.",
      "אתמול הייתי צריכה לשלוח חבילה לבת הדודה שלי באילת. כשהגעתי לסניף הדואר, התור היה ארוך מאוד, כמעט עד הדלת. לקחתי מספר וראיתי שאני צריכה לחכות לשלושים אנשים. אז הלכתי לבית הקפה הסמוך, שתיתי כוס תה, וחזרתי אחרי ארבעים דקות. רק שני אנשים היו לפניי. בפעם הבאה אלך מוקדם בבוקר.",
      [
        g("line", "noun", "אנשים שמחכים אחד אחרי השני", "The line at the post office was long.", "תור"),
        g("package", "noun", "קופסה ששולחים בדואר", "I sent a package to my cousin.", "חבילה"),
        g("next door", "phrase", "במקום הקרוב ביותר, ליד", "I went to the café next door.", "בסמוך, בשכנות"),
      ],
      [
        q("What did the writer do while she waited?", "מה הכותבת עשתה בזמן שחיכתה?", ["She had tea at the café next door","She read a book in the line","She went back home","She talked on the phone"], ["שתתה תה בבית הקפה הסמוך","קראה ספר בתור","חזרה הביתה","דיברה בטלפון"], 0, "כתוב 'I went to the café next door, had a cup of tea'."),
        q("When will she go next time?", "מתי היא תלך בפעם הבאה?", ["Early in the morning","In the evening","At lunchtime","On Saturday"], ["מוקדם בבוקר","בערב","בצהריים","בשבת"], 0, "כתוב 'Next time I will go early in the morning'."),
      ],
    ),
  ],
};

// --- LISTENING -------------------------------------------------------------
export const MORE_LISTENINGS16 = {
  A2: [
    L(
      "Okay, everyone, listen, please. For homework, I want you to write a short story about your weekend. It should be about one page long. Please write it in your notebook, not on the computer. You have to give it to me on Sunday. If you have a question, you can find me in the teachers' lounge during the break.",
      "טוב, כולם, תקשיבו בבקשה. לשיעורי בית אני רוצה שתכתבו סיפור קצר על סוף השבוע שלכם. הוא צריך להיות באורך של עמוד אחד בערך. בבקשה כתבו אותו במחברת, לא במחשב. אתם צריכים לתת לי אותו ביום ראשון. אם יש לכם שאלה, אפשר למצוא אותי בחדר המורים בהפסקה.",
      [
        q("What must the students write about?", "על מה התלמידים צריכים לכתוב?", ["Their weekend","Their family","A school trip","Their favorite food"], ["סוף השבוע שלהם","המשפחה שלהם","טיול שנתי","האוכל האהוב עליהם"], 0, "נאמר 'write a short story about your weekend'."),
        q("When must they give the story to the teacher?", "מתי הם צריכים לתת את הסיפור למורה?", ["On Sunday","Tomorrow","On Thursday","Next month"], ["ביום ראשון","מחר","ביום חמישי","בחודש הבא"], 0, "נאמר 'You have to give it to me on Sunday'."),
      ],
    ),
    L(
      "Hi, it's Grandpa. My computer is doing something strange again. The screen is all black, and I can't find my photos. Can you come over on Sunday after school and help me? Grandma is going to make your favorite pasta. If Sunday is not good for you, call me and tell me another day.",
      "היי, זה סבא. המחשב שלי עושה שוב משהו מוזר. המסך שחור לגמרי, ואני לא מוצא את התמונות שלי. אתה יכול לבוא ביום ראשון אחרי בית הספר ולעזור לי? סבתא הולכת להכין את הפסטה שאתה הכי אוהב. אם יום ראשון לא מתאים לך, תתקשר אליי ותגיד לי יום אחר.",
      [
        q("What is the problem with the computer?", "מה הבעיה עם המחשב?", ["The screen is black and the photos are lost","It is very slow","It makes a loud noise","It has no sound"], ["המסך שחור והתמונות לא נמצאות","הוא איטי מאוד","הוא עושה רעש חזק","אין לו קול"], 0, "נאמר 'The screen is all black, and I can't find my photos'."),
        q("What will Grandma make?", "מה סבתא תכין?", ["Pasta","Soup","A cake","Pizza"], ["פסטה","מרק","עוגה","פיצה"], 0, "נאמר 'Grandma is going to make your favorite pasta'."),
      ],
    ),
    L(
      "Good morning and welcome to the post office. Please take a number from the machine by the door. Number forty-two, please go to window three. Number forty-three, window one. If you only want to buy stamps, you can use the machine near the way out. Today we close at one o'clock.",
      "בוקר טוב וברוכים הבאים לסניף הדואר. בבקשה קחו מספר מהמכונה ליד הדלת. מספר ארבעים ושתיים, בבקשה גשו לחלון שלוש. מספר ארבעים ושלוש, חלון אחת. אם אתם רוצים רק לקנות בולים, אפשר להשתמש במכונה ליד היציאה. היום אנחנו סוגרים באחת.",
      [
        q("Where must number forty-two go?", "לאן מספר ארבעים ושתיים צריך ללכת?", ["To window three","To window one","To the stamp machine","To window two"], ["לחלון שלוש","לחלון אחת","למכונת הבולים","לחלון שתיים"], 0, "נאמר 'Number forty-two, please go to window three'."),
        q("When does the post office close today?", "מתי סניף הדואר נסגר היום?", ["At one o'clock","At five o'clock","At noon","At seven"], ["באחת","בחמש","בצהריים","בשבע"], 0, "נאמר 'Today we close at one o'clock'."),
      ],
    ),
    L(
      "Hello, this is the front desk of the Palm Hotel. Your room is ready early, so you can check in at eleven, not at three. Your room is on floor five, with a view of the sea. Breakfast is from seven to ten in the restaurant downstairs. If you need anything, please call us. See you soon!",
      "שלום, כאן הקבלה של מלון פאלם. החדר שלך מוכן מוקדם, אז אפשר להיכנס אליו באחת עשרה, לא בשלוש. החדר שלך בקומה חמש, עם נוף לים. ארוחת הבוקר משבע עד עשר במסעדה למטה. אם צריך משהו, נא להתקשר אלינו. נתראה בקרוב!",
      [
        q("When can the guest check in?", "מתי האורח יכול להיכנס לחדר?", ["At eleven","At three","At seven","At ten"], ["באחת עשרה","בשלוש","בשבע","בעשר"], 0, "שומעים 'you can check in at eleven, not at three'."),
        q("What can the guest see from the room?", "מה האורח יכול לראות מהחדר?", ["The sea","The mountains","The city park","The airport"], ["את הים","את ההרים","את הפארק העירוני","את שדה התעופה"], 0, "שומעים 'with a view of the sea'."),
      ],
    ),
    L(
      "Hello, this is the school nurse. I am calling about your daughter. She came to my room twenty minutes ago because she felt sick. She has a high temperature and a headache. She is lying on the bed in my room now. Please come and take her home as soon as you can. You can call me back at the school number. Thank you.",
      "שלום, כאן האחות של בית הספר. אני מתקשרת בקשר לבת שלכם. היא הגיעה לחדר שלי לפני עשרים דקות כי היא הרגישה לא טוב. יש לה חום גבוה וכאב ראש. היא שוכבת עכשיו על המיטה בחדר שלי. בבקשה בואו לקחת אותה הביתה מהר ככל שאפשר. אפשר לחזור אליי למספר של בית הספר. תודה.",
      [
        q("Why did the girl go to the nurse?", "למה הילדה הלכה לאחות?", ["She felt sick","She hurt her leg","She lost her bag","She was hungry"], ["היא הרגישה לא טוב","היא נפגעה ברגל","היא איבדה את התיק","היא הייתה רעבה"], 0, "נאמר 'because she felt sick'."),
        q("What does the nurse want the parent to do?", "מה האחות רוצה שההורה יעשה?", ["Take the girl home","Send medicine to school","Call the doctor","Come tomorrow"], ["לקחת את הילדה הביתה","לשלוח תרופה לבית הספר","להתקשר לרופא","לבוא מחר"], 0, "נאמר 'Please come and take her home'."),
      ],
    ),
    L(
      "Attention, please. Here is a message for everyone on the beach. The sea is very dangerous today because of the strong wind. You can swim only in front of this tower, between the two red and white flags. Children must stay close to an adult. Please don't swim after six o'clock, when the beach closes. Thank you.",
      "שימו לב, בבקשה. הנה הודעה לכל מי שנמצא בחוף. הים מסוכן מאוד היום בגלל הרוח החזקה. אפשר לשחות רק מול המגדל הזה, בין שני הדגלים האדומים־לבנים. ילדים חייבים להישאר קרוב למבוגר. בבקשה אל תשחו אחרי שש, כשהחוף נסגר. תודה.",
      [
        q("Why is the sea dangerous today?", "למה הים מסוכן היום?", ["Because of the strong wind","Because of the rain","Because the water is cold","Because of the fish"], ["בגלל הרוח החזקה","בגלל הגשם","כי המים קרים","בגלל הדגים"], 0, "נאמר 'because of the strong wind'."),
        q("Where can people swim?", "איפה אפשר לשחות?", ["Between the two flags","Anywhere","Only in the pool","Behind the tower"], ["בין שני הדגלים","בכל מקום","רק בבריכה","מאחורי המגדל"], 0, "נאמר 'between the two red and white flags'."),
      ],
    ),
    L(
      "Good morning. Please put your phones and books in your bags and put the bags at the back of the room. You only need a pen. The test is forty-five minutes long. Read every question carefully before you answer. When you finish, check your answers and sit quietly until the bell. Good luck, everyone.",
      "בוקר טוב. בבקשה שימו את הטלפונים והספרים בתיקים, ושימו את התיקים בסוף החדר. אתם צריכים רק עט. המבחן נמשך ארבעים וחמש דקות. קראו כל שאלה בעיון לפני שאתם עונים. כשאתם מסיימים, בדקו את התשובות ושבו בשקט עד הצלצול. בהצלחה לכולם.",
      [
        q("What do the students need for the test?", "מה התלמידים צריכים למבחן?", ["Only a pen","Their phones","Their books","A computer"], ["רק עט","את הטלפונים שלהם","את הספרים שלהם","מחשב"], 0, "נאמר 'You only need a pen'."),
        q("How long is the test?", "כמה זמן נמשך המבחן?", ["Forty-five minutes","Two hours","Twenty minutes","Ten minutes"], ["ארבעים וחמש דקות","שעתיים","עשרים דקות","עשר דקות"], 0, "נאמר 'The test is forty-five minutes long'."),
      ],
    ),
    L(
      "Hello, this is a message for everyone in the building. The elevator will not work on Tuesday from nine in the morning until four in the afternoon, because workers are going to fix it. Please use the stairs. If you need help with heavy bags, call the family on the first floor. Thank you, and sorry for the trouble.",
      "שלום, זו הודעה לכל הדיירים בבניין. המעלית לא תעבוד ביום שלישי מתשע בבוקר עד ארבע אחר הצהריים, כי עובדים הולכים לתקן אותה. בבקשה השתמשו במדרגות. אם אתם צריכים עזרה עם תיקים כבדים, התקשרו למשפחה בקומה הראשונה. תודה, וסליחה על אי הנוחות.",
      [
        q("When will the elevator not work?", "מתי המעלית לא תעבוד?", ["On Tuesday from nine to four","All week","On Sunday morning","On Tuesday evening"], ["ביום שלישי מתשע עד ארבע","כל השבוע","ביום ראשון בבוקר","ביום שלישי בערב"], 0, "נאמר 'on Tuesday from nine in the morning until four in the afternoon'."),
        q("Who can help with heavy bags?", "מי יכול לעזור עם תיקים כבדים?", ["The family on the first floor","The workers","The bus driver","The school"], ["המשפחה בקומה הראשונה","העובדים","נהג האוטובוס","בית הספר"], 0, "נאמר 'call the family on the first floor'."),
      ],
    ),
    L(
      "Hello, this is a message from the post office on King Street. We have a box for you, but nobody was at home when we came. You can pick it up from us after ten on any day, starting tomorrow. Please bring this message and a card with your photo. We will keep the box for two weeks.",
      "שלום, זו הודעה מסניף הדואר ברחוב המלך. יש לנו קופסה בשבילכם, אבל אף אחד לא היה בבית כשהגענו. אפשר לאסוף אותה מאיתנו בכל יום אחרי עשר, החל ממחר. בבקשה הביאו את ההודעה הזאת וכרטיס עם התמונה שלכם. נשמור את הקופסה שבועיים.",
      [
        q("Why didn't they leave the box?", "למה הם לא השאירו את הקופסה?", ["Nobody was at home","The address was wrong","The box was broken","It was too late"], ["אף אחד לא היה בבית","הכתובת הייתה שגויה","הקופסה הייתה שבורה","היה מאוחר מדי"], 0, "נאמר 'nobody was at home when we came'."),
        q("How long will they keep the box?", "כמה זמן הם ישמרו את הקופסה?", ["For two weeks","For two days","For a month","Until tomorrow"], ["שבועיים","יומיים","חודש","עד מחר"], 0, "נאמר 'We will keep the box for two weeks'."),
      ],
    ),
    L(
      "Hi, this is City Taxi. Your taxi is on the way and will arrive in about ten minutes. It is a white car, and the driver's name is Avi. Please wait outside your building, near the main door. You can pay the driver with cash or with a card. Thank you for choosing City Taxi.",
      "היי, כאן סיטי טקסי. המונית שלך בדרך ותגיע בעוד כעשר דקות. זו מכונית לבנה, ושם הנהג הוא אבי. נא לחכות מחוץ לבניין שלך, ליד הדלת הראשית. אפשר לשלם לנהג במזומן או בכרטיס. תודה שבחרת בסיטי טקסי.",
      [
        q("What color is the taxi?", "באיזה צבע המונית?", ["White","Yellow","Black","Blue"], ["לבן","צהוב","שחור","כחול"], 0, "שומעים 'It is a white car'."),
        q("Where should the person wait?", "איפה האדם צריך לחכות?", ["Outside the building, near the main door","At the bus stop","Inside the apartment","At the taxi station"], ["מחוץ לבניין, ליד הדלת הראשית","בתחנת האוטובוס","בתוך הדירה","בתחנת המוניות"], 0, "שומעים 'Please wait outside your building, near the main door'."),
      ],
    ),
    L(
      "Good morning. What can I get you? — Hi. Can I have a large coffee and a cheese sandwich, please? — Of course. Do you want milk in your coffee? — No milk, thanks. I can't drink it. — No problem. Do you want to eat here or take it with you? — I'll eat here, by the window. — Great. That's twenty-eight shekels. I'll bring it to your table.",
      "בוקר טוב. מה אפשר להביא לך? — היי. אפשר קפה גדול וכריך גבינה, בבקשה? — כמובן. אתה רוצה חלב בקפה? — בלי חלב, תודה. אני לא יכול לשתות חלב. — אין בעיה. אתה רוצה לאכול כאן או לקחת איתך? — אני אוכל כאן, ליד החלון. — מצוין. זה עשרים ושמונה שקלים. אני אביא לך את זה לשולחן.",
      [
        q("Why doesn't the customer want milk?", "למה הלקוח לא רוצה חלב?", ["He can't drink it","It is too expensive","The café has no milk","It is too cold"], ["הוא לא יכול לשתות חלב","זה יקר מדי","אין חלב בבית הקפה","זה קר מדי"], 0, "נאמר 'No milk, thanks. I can't drink it'."),
        q("How much does it cost?", "כמה זה עולה?", ["Twenty-eight shekels","Eighteen shekels","Twenty shekels","Eight shekels"], ["עשרים ושמונה שקלים","שמונה עשר שקלים","עשרים שקלים","שמונה שקלים"], 0, "נאמר 'That's twenty-eight shekels'."),
      ],
    ),
    L(
      "Good morning, visitors, and welcome to the zoo. Today at eleven o'clock you can watch the elephants take a shower in the big pool. At two o'clock we will feed the lions near the main gate. Please do not give food to the animals; it can make them sick. The café near the monkeys is open all day.",
      "בוקר טוב, מבקרים, וברוכים הבאים לגן החיות. היום באחת עשרה אפשר לראות את הפילים מתקלחים בבריכה הגדולה. בשתיים נאכיל את האריות ליד השער הראשי. בבקשה אל תתנו אוכל לבעלי החיים; זה יכול לגרום להם לחלות. בית הקפה ליד הקופים פתוח כל היום.",
      [
        q("What can visitors watch at eleven o'clock?", "מה המבקרים יכולים לראות באחת עשרה?", ["The elephants take a shower","The lions eat","A bird show","The monkeys play"], ["הפילים מתקלחים","האריות אוכלים","מופע ציפורים","הקופים משחקים"], 0, "נאמר 'at eleven o'clock you can watch the elephants take a shower'."),
        q("Why must visitors not feed the animals?", "למה אסור למבקרים להאכיל את בעלי החיים?", ["It can make them sick","They are not hungry","It is too expensive","The café is closed"], ["זה יכול לגרום להם לחלות","הם לא רעבים","זה יקר מדי","בית הקפה סגור"], 0, "נאמר 'it can make them sick'."),
      ],
    ),
    L(
      "Hi, this is the teacher from the after-school art club. Our first meeting is next Monday at four o'clock in room twelve. Please bring an old shirt, because we are going to use paint. We give you the paper and everything else. The club is free for students at our school. Call me back if you have any questions.",
      "היי, כאן המורה של חוג האמנות אחרי בית הספר. המפגש הראשון שלנו הוא ביום שני הבא בארבע בחדר שתים עשרה. בבקשה הביאו חולצה ישנה, כי אנחנו הולכים להשתמש בצבע. אנחנו נותנים את הנייר ואת כל השאר. החוג בחינם לתלמידי בית הספר שלנו. תחזרו אליי אם יש לכם שאלות.",
      [
        q("What should the child bring?", "מה הילד צריך להביא?", ["An old shirt","Paper","Money","A new bag"], ["חולצה ישנה","נייר","כסף","תיק חדש"], 0, "נאמר 'Please bring an old shirt'."),
        q("Where is the first meeting?", "איפה המפגש הראשון?", ["In room twelve","In the gym","In the library","In the park"], ["בחדר שתים עשרה","באולם הספורט","בספרייה","בפארק"], 0, "נאמר 'in room twelve'."),
      ],
    ),
    L(
      "Sister: Mom said we have to clean the house before Grandma comes. Brother: OK. I'll wash the dishes and clean the kitchen. Sister: Then I'll take out the garbage and clean the bathroom. Brother: What about the living room? Sister: Let's do it together, it's the biggest room. Brother: Fine, but first I want breakfast!",
      "אחות: אמא אמרה שאנחנו צריכים לנקות את הבית לפני שסבתא באה. אח: בסדר. אני אשטוף את הכלים ואנקה את המטבח. אחות: אז אני אוציא את הזבל ואנקה את האמבטיה. אח: ומה עם הסלון? אחות: בוא נעשה אותו ביחד, זה החדר הכי גדול. אח: בסדר, אבל קודם אני רוצה ארוחת בוקר!",
      [
        q("Why do they have to clean the house?", "למה הם צריכים לנקות את הבית?", ["Grandma is coming","There is a party tonight","The house is for sale","Their friends are coming"], ["סבתא באה","יש מסיבה הערב","הבית למכירה","החברים שלהם באים"], 0, "נאמר 'we have to clean the house before Grandma comes'."),
        q("Which room will they clean together?", "איזה חדר הם ינקו ביחד?", ["The living room","The kitchen","The bathroom","The bedroom"], ["הסלון","המטבח","האמבטיה","חדר השינה"], 0, "נאמר 'What about the living room? Let's do it together'."),
      ],
    ),
    L(
      "Hello, children, and welcome to story time. Please sit on the floor in a circle. Today's story is about a little bear who loses his hat. When I hold up the book, you can see the pictures. Please listen quietly, and you can ask questions at the end. After the story, there are paper and crayons on the table.",
      "שלום ילדים, וברוכים הבאים לשעת הסיפור. בבקשה שבו על הרצפה במעגל. הסיפור של היום הוא על דוב קטן שמאבד את הכובע שלו. כשאני מרימה את הספר, אתם יכולים לראות את התמונות. בבקשה הקשיבו בשקט, ואפשר לשאול שאלות בסוף. אחרי הסיפור יש נייר וצבעים על השולחן.",
      [
        q("What is the story about?", "על מה הסיפור?", ["A little bear who loses his hat","A cat who finds a ball","A girl who goes to school","A dog who can fly"], ["דוב קטן שמאבד את הכובע שלו","חתול שמוצא כדור","ילדה שהולכת לבית הספר","כלב שיכול לעוף"], 0, "נאמר 'a little bear who loses his hat'."),
        q("When can the children ask questions?", "מתי הילדים יכולים לשאול שאלות?", ["At the end","At the start","Any time","Never"], ["בסוף","בהתחלה","בכל זמן","אף פעם"], 0, "נאמר 'you can ask questions at the end'."),
      ],
    ),
    L(
      "Okay, here is your bike. First, check the brakes before you start. Here is a lock for the bike. When you stop to visit a place, always lock the bike. The bike path goes along the beach for ten kilometers. Please bring the bike back before six o'clock, because we close at six. Have a nice ride!",
      "אוקיי, הנה האופניים שלך. קודם כול, תבדוק את הבלמים לפני שאתה מתחיל. הנה מנעול לאופניים. כשאתה עוצר כדי לבקר במקום, תמיד תנעל את האופניים. שביל האופניים עובר לאורך החוף ואורכו עשרה קילומטרים. נא להחזיר את האופניים לפני שש, כי אנחנו סוגרים בשש. רכיבה נעימה!",
      [
        q("What should you do first?", "מה צריך לעשות קודם?", ["Check the brakes","Pay for the bike","Buy a map","Lock the bike"], ["לבדוק את הבלמים","לשלם על האופניים","לקנות מפה","לנעול את האופניים"], 0, "שומעים 'First, check the brakes before you start'."),
        q("Why must the bike come back before six?", "למה צריך להחזיר את האופניים לפני שש?", ["The shop closes at six","It gets dark at six","The path closes at six","Another person needs it"], ["החנות נסגרת בשש","בשש נהיה חושך","השביל נסגר בשש","אדם אחר צריך אותם"], 0, "שומעים 'because we close at six'."),
      ],
    ),
    L(
      "Okay, everyone, sit down for a minute. I know you are sad. We lost three to two, but you played very well today. In the second half we were the better team. Don't be angry with each other. Go home, eat well and sleep. Our next practice is on Sunday at five, and next week we will win.",
      "אוקיי, כולם, שבו לדקה. אני יודע שאתם עצובים. הפסדנו שלוש שתיים, אבל שיחקתם טוב מאוד היום. במחצית השנייה היינו הקבוצה הטובה יותר. אל תכעסו זה על זה. לכו הביתה, תאכלו טוב ותישנו. האימון הבא שלנו ביום ראשון בחמש, ובשבוע הבא ננצח.",
      [
        q("What happened in the game?", "מה קרה במשחק?", ["They lost three to two","They won three to two","It was two to two","They lost five to nothing"], ["הם הפסידו שלוש שתיים","הם ניצחו שלוש שתיים","זה נגמר שתיים שתיים","הם הפסידו חמש אפס"], 0, "נאמר 'We lost three to two'."),
        q("When is the next practice?", "מתי האימון הבא?", ["On Sunday at five","On Monday at five","Tomorrow morning","On Sunday at three"], ["ביום ראשון בחמש","ביום שני בחמש","מחר בבוקר","ביום ראשון בשלוש"], 0, "נאמר 'Our next practice is on Sunday at five'."),
      ],
    ),
    L(
      "Look up, everyone! Every autumn hundreds of birds fly over our country on their way to the south, where the winter is warm. Here at the lake they stop to rest and eat. Please speak quietly and stay on the path, because the birds get frightened easily. We will walk to the next place in ten minutes.",
      "תסתכלו למעלה, כולם! בכל סתיו מאות ציפורים עפות מעל הארץ שלנו בדרכן דרומה, למקום שבו החורף חם. כאן באגם הן עוצרות לנוח ולאכול. בבקשה דברו בשקט והישארו על השביל, כי הציפורים נבהלות בקלות. נלך למקום הבא בעוד עשר דקות.",
      [
        q("Why do the birds stop at the lake?", "למה הציפורים עוצרות באגם?", ["To rest and eat","To stay for the summer","To swim with the fish","To hide from the rain"], ["כדי לנוח ולאכול","כדי להישאר לקיץ","כדי לשחות עם הדגים","כדי להסתתר מהגשם"], 0, "נאמר 'they stop to rest and eat'."),
        q("Why must people speak quietly?", "למה צריך לדבר בשקט?", ["The birds get frightened easily","The guide is tired","Other groups are sleeping","It is very early"], ["הציפורים נבהלות בקלות","המדריך עייף","קבוצות אחרות ישנות","זה מוקדם מאוד"], 0, "נאמר 'the birds get frightened easily'."),
      ],
    ),
    L(
      "Hello, and welcome to Study Time. Exams are coming, so here are three simple ideas. First, study in short parts: thirty minutes, then a five-minute break. Second, put your phone in another room. Third, explain the lesson to a friend or to your parents. If you can explain it, you really understand it. Good luck!",
      "שלום, וברוכים הבאים לתוכנית “זמן ללמוד”. המבחנים מתקרבים, אז הנה שלושה רעיונות פשוטים. ראשית, למדו בחלקים קצרים: שלושים דקות, ואז הפסקה של חמש דקות. שנית, שימו את הטלפון בחדר אחר. שלישית, הסבירו את החומר לחבר או להורים. אם אתם יכולים להסביר את זה, אתם באמת מבינים. בהצלחה!",
      [
        q("How long should you study before a break?", "כמה זמן כדאי ללמוד לפני הפסקה?", ["Thirty minutes","Five minutes","Two hours","Ten minutes"], ["שלושים דקות","חמש דקות","שעתיים","עשר דקות"], 0, "נאמר 'thirty minutes, then a five-minute break'."),
        q("Where should you put your phone?", "איפה כדאי לשים את הטלפון?", ["In another room","On the table","Under your book","In your hand"], ["בחדר אחר","על השולחן","מתחת לספר","ביד"], 0, "נאמר 'put your phone in another room'."),
      ],
    ),
    L(
      "Here is today's tip for families with pets. This week is going to be very hot, so please take care of your animals. Always leave fresh water for them in a cool place. Walk your dog early in the morning or late in the evening, not at noon, because the street is too hot for its feet. And never leave a pet alone in a car.",
      "הנה הטיפ של היום למשפחות עם חיות מחמד. השבוע הולך להיות חם מאוד, אז בבקשה תדאגו לבעלי החיים שלכם. תמיד השאירו להם מים טריים במקום קריר. תוציאו את הכלב לטיול מוקדם בבוקר או מאוחר בערב, לא בצהריים, כי הרחוב חם מדי לרגליים שלו. ולעולם אל תשאירו חיית מחמד לבד במכונית.",
      [
        q("When should you walk your dog this week?", "מתי כדאי להוציא את הכלב לטיול השבוע?", ["Early in the morning or late in the evening","At noon","Only at night","In the afternoon"], ["מוקדם בבוקר או מאוחר בערב","בצהריים","רק בלילה","אחר הצהריים"], 0, "נאמר 'early in the morning or late in the evening, not at noon'."),
        q("Why not walk the dog at noon?", "למה לא להוציא את הכלב בצהריים?", ["The street is too hot for its feet","The dog is hungry","There are too many cars","The parks are closed"], ["הרחוב חם מדי לרגליים שלו","הכלב רעב","יש יותר מדי מכוניות","הפארקים סגורים"], 0, "נאמר 'the street is too hot for its feet'."),
      ],
    ),
    L(
      "Woman: Hello, I have a cold and a little fever. What can I take? Man: Is this for you or for a child? Woman: It is for me. Man: Then take these, one every six hours. Drink a lot of warm water. If you still have a fever in three days, please see a doctor. Woman: Thank you very much.",
      "אישה: שלום, אני מצוננת ויש לי קצת חום. מה אני יכולה לקחת? איש: זה בשבילך או בשביל ילד? אישה: זה בשבילי. איש: אז קחי את אלה, אחת כל שש שעות. תשתי הרבה מים חמימים. אם עדיין יהיה לך חום בעוד שלושה ימים, בבקשה לכי לרופא. אישה: תודה רבה.",
      [
        q("How often should she take the medicine?", "כמה פעמים היא צריכה לקחת את התרופה?", ["Every six hours","Once a day","Every hour","Twice a week"], ["כל שש שעות","פעם ביום","כל שעה","פעמיים בשבוע"], 0, "נאמר 'one every six hours'."),
        q("When should she see a doctor?", "מתי היא צריכה ללכת לרופא?", ["If she still has a fever in three days","Today","Tomorrow morning","Only if she feels fine"], ["אם עדיין יהיה לה חום בעוד שלושה ימים","היום","מחר בבוקר","רק אם היא מרגישה טוב"], 0, "נאמר 'If you still have a fever in three days, please see a doctor'."),
      ],
    ),
    L(
      "Excuse me, how do I get to the train station? — It is not far. Go straight down this street and turn left at the traffic lights. Then walk past the bank. The station is across the road from the post office. — Can I walk there? — Yes, it takes about ten minutes. — Thank you very much!",
      "סליחה, איך אני מגיע לתחנת הרכבת? — זה לא רחוק. לך ישר ברחוב הזה ותפנה שמאלה ברמזור. אחר כך תעבור את הבנק. התחנה נמצאת מעבר לכביש מול הדואר. — אפשר ללכת לשם ברגל? — כן, זה לוקח בערך עשר דקות. — תודה רבה!",
      [
        q("Where should the man turn left?", "איפה האיש צריך לפנות שמאלה?", ["At the traffic lights","At the bank","At the post office","At the station"], ["ברמזור","בבנק","בדואר","בתחנה"], 0, "שומעים 'turn left at the traffic lights'."),
        q("How long does the walk take?", "כמה זמן לוקחת ההליכה?", ["About ten minutes","About an hour","Two minutes","Thirty minutes"], ["בערך עשר דקות","בערך שעה","שתי דקות","שלושים דקות"], 0, "שומעים 'it takes about ten minutes'."),
      ],
    ),
    L(
      "And now, our health tip for today. It is going to be very hot this week, up to thirty-eight degrees. Remember to drink water often, even when you are not thirsty. Adults need about eight glasses a day, and more when they exercise. Stay inside between twelve and four, and wear a hat when you go out. Stay cool!",
      "ועכשיו, טיפ הבריאות שלנו להיום. השבוע יהיה חם מאוד, עד שלושים ושמונה מעלות. זכרו לשתות מים לעתים קרובות, גם כשאתם לא צמאים. מבוגרים צריכים בערך שמונה כוסות ביום, ויותר כשהם עושים ספורט. הישארו בפנים בין שתים עשרה לארבע, וחבשו כובע כשאתם יוצאים. תישארו רעננים!",
      [
        q("How many glasses of water do adults need a day?", "כמה כוסות מים מבוגרים צריכים ביום?", ["About eight","About two","About twenty","About four"], ["בערך שמונה","בערך שתיים","בערך עשרים","בערך ארבע"], 0, "נאמר 'Adults need about eight glasses a day'."),
        q("When should people stay inside?", "מתי כדאי להישאר בפנים?", ["Between twelve and four","Early in the morning","After eight at night","All week"], ["בין שתים עשרה לארבע","מוקדם בבוקר","אחרי שמונה בערב","כל השבוע"], 0, "נאמר 'Stay inside between twelve and four'."),
      ],
    ),
    L(
      "Hello, this is the animal hospital. We are calling about your cat. Everything went well, and she is awake now. She can go home this evening after five. Please don't give her food until tomorrow morning, only water. She also has to stay inside the house for a week. See you later.",
      "שלום, כאן בית החולים לבעלי חיים. אנחנו מתקשרים בקשר לחתולה שלכם. הכול עבר טוב, והיא ערה עכשיו. היא יכולה לחזור הביתה הערב אחרי חמש. בבקשה אל תתנו לה אוכל עד מחר בבוקר, רק מים. היא גם צריכה להישאר בתוך הבית במשך שבוע. נתראה אחר כך.",
      [
        q("When can the cat go home?", "מתי החתולה יכולה לחזור הביתה?", ["This evening after five","Tomorrow morning","In a week","Right now"], ["הערב אחרי חמש","מחר בבוקר","בעוד שבוע","עכשיו"], 0, "נאמר 'She can go home this evening after five'."),
        q("What can the cat have until tomorrow morning?", "מה החתולה יכולה לקבל עד מחר בבוקר?", ["Only water","Only milk","Fish","Any food"], ["רק מים","רק חלב","דגים","כל אוכל"], 0, "נאמר 'don't give her food until tomorrow morning, only water'."),
      ],
    ),
    L(
      "Girl: Hi, were you in the history lesson today? Boy: Yes, why? Girl: I was at the dentist, so I missed it. Can I copy your notes? Boy: Sure. The teacher also gave us homework. Girl: Oh no. What is it? Boy: Read pages twenty to twenty-five and answer the questions at the end. Girl: Thanks, you're the best!",
      "ילדה: היי, היית היום בשיעור היסטוריה? ילד: כן, למה? ילדה: הייתי אצל רופא השיניים, אז פספסתי אותו. אפשר להעתיק את הסיכומים שלך? ילד: בטח. המורה גם נתנה לנו שיעורי בית. ילדה: אוי לא. מה זה? ילד: לקרוא את העמודים עשרים עד עשרים וחמש ולענות על השאלות בסוף. ילדה: תודה, אתה הכי טוב!",
      [
        q("Why did the girl miss the lesson?", "למה הילדה פספסה את השיעור?", ["She was at the dentist","She was on a trip","She got up late","She was at a soccer game"], ["היא הייתה אצל רופא השיניים","היא הייתה בטיול","היא קמה מאוחר","היא הייתה במשחק כדורגל"], 0, "נאמר 'I was at the dentist'."),
        q("What is the homework?", "מה שיעורי הבית?", ["Read some pages and answer the questions","Write a story","Draw a map","Learn a song"], ["לקרוא כמה עמודים ולענות על השאלות","לכתוב סיפור","לצייר מפה","ללמוד שיר"], 0, "נאמר 'Read pages twenty to twenty-five and answer the questions at the end'."),
      ],
    ),
    L(
      "Hi, it's your neighbor from the second floor. A man came with a big box for you this morning, but nobody was home, so I took it. It's quite heavy, and your aunt's name is on it. I'll be home all evening, so come and get it any time before ten. See you later!",
      "היי, זו השכנה שלך מהקומה השנייה. הבוקר הגיע איש עם קופסה גדולה בשבילכם, אבל אף אחד לא היה בבית, אז לקחתי אותה. היא די כבדה, והשם של הדודה שלך כתוב עליה. אני אהיה בבית כל הערב, אז בוא לקחת אותה מתי שתרצה לפני עשר. נתראה אחר כך!",
      [
        q("Why did the neighbor take the box?", "למה השכנה לקחה את הקופסה?", ["Nobody was home","It was for her","The man asked her to open it","It was broken"], ["אף אחד לא היה בבית","היא הייתה בשבילה","האיש ביקש ממנה לפתוח אותה","היא הייתה שבורה"], 0, "נאמר 'nobody was home, so I took it'."),
        q("Until what time can they get the box?", "עד איזו שעה אפשר לקחת את הקופסה?", ["Until ten","Until noon","Until six","Until tomorrow morning"], ["עד עשר","עד הצהריים","עד שש","עד מחר בבוקר"], 0, "נאמר 'any time before ten'."),
      ],
    ),
    L(
      "Come, come, everybody! Fresh apples from the farm, this morning! One box for ten shekels, three boxes for twenty-five! Sweet tomatoes, cheap today, only five shekels! Lady, taste one, it is free! Bring your bags, friends, we close at two today because of Shabbat!",
      "בואו, בואו, כולם! תפוחים טריים מהחווה, מהבוקר! קופסה אחת בעשרה שקלים, שלוש קופסאות בעשרים וחמישה! עגבניות מתוקות, זולות היום, רק חמישה שקלים! גברת, תטעמי אחת, זה בחינם! הביאו את השקיות, חברים, היום אנחנו סוגרים בשתיים בגלל שבת!",
      [
        q("How much are three boxes of apples?", "כמה עולות שלוש קופסאות תפוחים?", ["Twenty-five shekels","Ten shekels","Thirty shekels","Five shekels"], ["עשרים וחמישה שקלים","עשרה שקלים","שלושים שקלים","חמישה שקלים"], 0, "נאמר 'three boxes for twenty-five'."),
        q("Why do they close at two?", "למה הם סוגרים בשתיים?", ["Because of Shabbat","Because of the rain","They are tired","There are no more apples"], ["בגלל שבת","בגלל הגשם","הם עייפים","אין יותר תפוחים"], 0, "נאמר 'we close at two today because of Shabbat'."),
      ],
    ),
    L(
      "Good morning, everyone, and welcome to our bus tour to Jerusalem. The drive takes about one hour. On the way, we will stop at a small village for coffee. In Jerusalem we will visit the old market and walk on the city walls. Lunch is at one o'clock. Please be back on the bus by four.",
      "בוקר טוב לכולם, וברוכים הבאים לסיור האוטובוס שלנו לירושלים. הנסיעה לוקחת בערך שעה. בדרך נעצור בכפר קטן לקפה. בירושלים נבקר בשוק הישן ונלך על חומות העיר. ארוחת הצהריים בשעה אחת. נא לחזור לאוטובוס עד ארבע.",
      [
        q("Where will the bus stop on the way?", "איפה האוטובוס יעצור בדרך?", ["At a small village","At a beach","At a hotel","At a museum"], ["בכפר קטן","בחוף","במלון","במוזיאון"], 0, "שומעים 'we will stop at a small village for coffee'."),
        q("When must people be back on the bus?", "עד מתי האנשים צריכים לחזור לאוטובוס?", ["By four","By one","By two","By six"], ["עד ארבע","עד אחת","עד שתיים","עד שש"], 0, "שומעים 'Please be back on the bus by four'."),
      ],
    ),
    L(
      "Okay, class, listen. First we are going to warm up. Run around the field two times, slowly. Then stand in a circle and move your arms and legs. After that we will play soccer, boys and girls together, in four teams. If something hurts, stop and tell me. Don't forget to drink water in the break.",
      "אוקיי, כיתה, תקשיבו. קודם אנחנו הולכים להתחמם. רוצו מסביב למגרש פעמיים, לאט. אחר כך תעמדו במעגל ותזיזו את הידיים והרגליים. אחרי זה נשחק כדורגל, בנים ובנות יחד, בארבע קבוצות. אם משהו כואב לכם, תעצרו ותגידו לי. אל תשכחו לשתות מים בהפסקה.",
      [
        q("How many times do they run around the field?", "כמה פעמים הם רצים מסביב למגרש?", ["Two times","Four times","One time","Ten times"], ["פעמיים","ארבע פעמים","פעם אחת","עשר פעמים"], 0, "נאמר 'Run around the field two times'."),
        q("What must students do if something hurts?", "מה התלמידים צריכים לעשות אם משהו כואב להם?", ["Stop and tell the teacher","Run faster","Go home","Play on another team"], ["לעצור ולהגיד למורה","לרוץ מהר יותר","ללכת הביתה","לשחק בקבוצה אחרת"], 0, "נאמר 'If something hurts, stop and tell me'."),
      ],
    ),
    L(
      "Hi, it's your neighbors from the second floor. We think your dog is in our garden. He came in through a hole in the fence about ten minutes ago. He is fine, and he is playing with our children. We gave him some water. We are at home all afternoon, so come and get him when you can. And maybe fix that fence!",
      "היי, כאן השכנים שלכם מהקומה השנייה. אנחנו חושבים שהכלב שלכם בגינה שלנו. הוא נכנס דרך חור בגדר לפני בערך עשר דקות. הוא בסדר, והוא משחק עם הילדים שלנו. נתנו לו קצת מים. אנחנו בבית כל אחר הצהריים, אז בואו לקחת אותו כשתוכלו. ואולי תתקנו את הגדר הזאת!",
      [
        q("How did the dog get into the garden?", "איך הכלב נכנס לגינה?", ["Through a hole in the fence","Through the door","Over the roof","With the children"], ["דרך חור בגדר","דרך הדלת","מעל הגג","עם הילדים"], 0, "נאמר 'through a hole in the fence'."),
        q("What is the dog doing now?", "מה הכלב עושה עכשיו?", ["Playing with the children","Sleeping","Eating dinner","Running in the street"], ["משחק עם הילדים","ישן","אוכל ארוחת ערב","רץ ברחוב"], 0, "נאמר 'he is playing with our children'."),
      ],
    ),
    L(
      "Good morning, students. This is a message from the school office. Tomorrow all classes will end at twelve o'clock, because the teachers have a meeting in the afternoon. The school buses will come at a quarter past twelve. There are no after-school clubs tomorrow, but they will meet as usual next week. Please tell your parents.",
      "בוקר טוב, תלמידים. זו הודעה ממזכירות בית הספר. מחר כל השיעורים יסתיימו בשתים עשרה, כי למורים יש ישיבה אחר הצהריים. ההסעות יגיעו בשתים עשרה ורבע. מחר לא יהיו חוגים אחרי בית הספר, אבל הם ייפגשו כרגיל בשבוע הבא. בבקשה ספרו להורים שלכם.",
      [
        q("Why do classes end early tomorrow?", "למה השיעורים מסתיימים מוקדם מחר?", ["The teachers have a meeting","There is a storm","It is a holiday","The buses are broken"], ["למורים יש ישיבה","יש סערה","יש חג","ההסעות מקולקלות"], 0, "נאמר 'because the teachers have a meeting in the afternoon'."),
        q("What about the after-school clubs tomorrow?", "מה עם החוגים מחר?", ["There are no clubs tomorrow","They start early","They are in the gym","They are longer"], ["מחר אין חוגים","הם מתחילים מוקדם","הם באולם הספורט","הם ארוכים יותר"], 0, "נאמר 'There are no after-school clubs tomorrow'."),
      ],
    ),
    L(
      "OK, kids, Mom and I are going to a friend's birthday dinner, and we'll be back around eleven. The pizza is coming at seven, and the money is on the kitchen table. You can watch one movie, but you have to be in bed by half past nine. Please check that your brother brushes his teeth. Our phones are on, so call us if you need anything.",
      "טוב, ילדים, אמא ואני הולכים לארוחת יום הולדת של חבר, ונחזור בסביבות אחת עשרה. הפיצה מגיעה בשבע, והכסף על שולחן המטבח. מותר לכם לראות סרט אחד, אבל אתם צריכים להיות במיטה עד תשע וחצי. בבקשה תבדקו שאחיכם מצחצח שיניים. הטלפונים שלנו פתוחים, אז תתקשרו אלינו אם אתם צריכים משהו.",
      [
        q("When must the kids be in bed?", "מתי הילדים צריכים להיות במיטה?", ["By half past nine","By eleven","By seven","By midnight"], ["עד תשע וחצי","עד אחת עשרה","עד שבע","עד חצות"], 0, "נאמר 'you have to be in bed by half past nine'."),
        q("Where is the money for the pizza?", "איפה הכסף לפיצה?", ["On the kitchen table","In Dad's bag","Under the door","In the fridge"], ["על שולחן המטבח","בתיק של אבא","מתחת לדלת","במקרר"], 0, "נאמר 'the money is on the kitchen table'."),
      ],
    ),
    L(
      "Attention, please. A little boy is waiting for his parents at the information desk on the ground floor, next to the main door. His name is Ben, he is about four years old, and he is wearing a yellow T-shirt and blue shorts. Ben's parents, please come to the information desk now. Thank you.",
      "תשומת לבכם, בבקשה. ילד קטן מחכה להורים שלו בדלפק המודיעין בקומת הקרקע, ליד הדלת הראשית. קוראים לו בן, הוא בערך בן ארבע, והוא לובש חולצת טי צהובה ומכנסיים קצרים כחולים. ההורים של בן, בבקשה בואו עכשיו לדלפק המודיעין. תודה.",
      [
        q("Where is the boy waiting?", "איפה הילד מחכה?", ["At the information desk","In the parking lot","At the café","On the top floor"], ["בדלפק המודיעין","בחניון","בבית הקפה","בקומה העליונה"], 0, "נאמר 'at the information desk on the ground floor'."),
        q("What is he wearing?", "מה הוא לובש?", ["A yellow T-shirt and blue shorts","A red coat","A green hat","A white shirt and black pants"], ["חולצת טי צהובה ומכנסיים קצרים כחולים","מעיל אדום","כובע ירוק","חולצה לבנה ומכנסיים שחורים"], 0, "נאמר 'a yellow T-shirt and blue shorts'."),
      ],
    ),
    L(
      "And now, our travel tip for this week. Many people take too many clothes on vacation. Try to pack for only five days, and wash your clothes if you stay longer. Choose clothes in two or three colors, so everything goes together. Put heavy things at the bottom of the bag. A small bag is easier to carry on buses and trains.",
      "ועכשיו, טיפ הנסיעות שלנו לשבוע הזה. הרבה אנשים לוקחים יותר מדי בגדים לחופשה. נסו לארוז רק לחמישה ימים, ולכבס את הבגדים אם אתם נשארים יותר זמן. בחרו בגדים בשניים או שלושה צבעים, כך שהכול מתאים ביחד. שימו דברים כבדים בתחתית התיק. תיק קטן קל יותר לסחוב באוטובוסים ורכבות.",
      [
        q("For how many days should you pack?", "לכמה ימים כדאי לארוז?", ["Five","Two","Ten","Seven"], ["חמישה","שניים","עשרה","שבעה"], 0, "שומעים 'Try to pack for only five days'."),
        q("Where should you put heavy things?", "איפה כדאי לשים דברים כבדים?", ["At the bottom of the bag","At the top of the bag","In your pocket","In a second bag"], ["בתחתית התיק","בחלק העליון של התיק","בכיס","בתיק שני"], 0, "שומעים 'Put heavy things at the bottom of the bag'."),
      ],
    ),
    L(
      "Excuse me, can we have the check, please? — Of course. Did you enjoy your meal? — Yes, the soup was excellent, but the chicken was a little cold. — Oh, I'm sorry about that. I'll tell the cook. The dessert is free for you today. — Thank you, that's very kind. Can we pay by card? — Yes, no problem.",
      "סליחה, אפשר לקבל את החשבון, בבקשה? — כמובן. נהניתם מהארוחה? — כן, המרק היה מצוין, אבל העוף היה קצת קר. — אוי, אני מצטער על זה. אני אגיד לטבח. הקינוח בחינם בשבילכם היום. — תודה, זה מאוד נחמד. אפשר לשלם בכרטיס? — כן, אין בעיה.",
      [
        q("What was the problem with the food?", "מה הייתה הבעיה עם האוכל?", ["The chicken was a little cold","The soup was cold","The dessert was bad","The check was wrong"], ["העוף היה קצת קר","המרק היה קר","הקינוח היה רע","החשבון היה לא נכון"], 0, "נאמר 'the chicken was a little cold'."),
        q("What is free for them today?", "מה בחינם בשבילם היום?", ["The dessert","The soup","A drink","The chicken"], ["הקינוח","המרק","משקה","העוף"], 0, "נאמר 'The dessert is free for you today'."),
      ],
    ),
    L(
      "OK, everyone, that is the end of our lesson. For next week, please practice the new song for ten minutes every day. Play it slowly at first; speed is not important yet. Remember to keep your guitar in its bag, away from the window and the sun. And please wash your hands before you play. Great work today!",
      "טוב, כולם, זה סוף השיעור שלנו. לשבוע הבא, בבקשה תתאמנו על השיר החדש עשר דקות כל יום. נגנו אותו לאט בהתחלה; המהירות עוד לא חשובה. זכרו לשמור את הגיטרה בתיק שלה, רחוק מהחלון ומהשמש. ובבקשה תשטפו ידיים לפני שאתם מנגנים. עבודה מצוינת היום!",
      [
        q("How long should the students practice every day?", "כמה זמן התלמידים צריכים להתאמן כל יום?", ["Ten minutes","One hour","Thirty minutes","Five minutes"], ["עשר דקות","שעה","שלושים דקות","חמש דקות"], 0, "נאמר 'for ten minutes every day'."),
        q("Where should they keep the guitar?", "איפה הם צריכים לשמור את הגיטרה?", ["In its bag, away from the sun","Next to the window","In the car","At school"], ["בתיק שלה, רחוק מהשמש","ליד החלון","במכונית","בבית הספר"], 0, "נאמר 'keep your guitar in its bag, away from the window and the sun'."),
      ],
    ),
    L(
      "Today we are going to do a science lesson with water and salt. Before we start, put on your special glasses and tie back long hair. Do not eat or drink anything in this room, not even water. Work with your partner and write everything you see in your notebook. At the end, please wash your hands and clean your table.",
      "היום נעשה שיעור מדעים עם מים ומלח. לפני שמתחילים, הרכיבו את משקפי המגן ואספו שיער ארוך. אל תאכלו ואל תשתו כלום בחדר הזה, אפילו לא מים. עבדו עם השותף שלכם וכתבו במחברת את כל מה שאתם רואים. בסוף, בבקשה שטפו ידיים ונקו את השולחן.",
      [
        q("What must the students put on?", "מה התלמידים צריכים לשים על עצמם?", ["Special glasses","Hats","Coats","Shoes"], ["משקפי מגן","כובעים","מעילים","נעליים"], 0, "נאמר 'put on your special glasses'."),
        q("What should they do at the end?", "מה הם צריכים לעשות בסוף?", ["Wash their hands and clean the table","Drink some water","Take the salt home","Go outside"], ["לשטוף ידיים ולנקות את השולחן","לשתות מים","לקחת את המלח הביתה","לצאת להפסקה"], 0, "נאמר 'wash your hands and clean your table'."),
      ],
    ),
    L(
      "Hi, it's your aunt. As you know, Grandma is going to be eighty next month. We want to have a surprise lunch for her at our house on Saturday the twelfth. Can your family bring two salads and something to drink? And please don't say anything to Grandma! She thinks we are just coming over for coffee.",
      "היי, זו הדודה שלך. כמו שאתה יודע, סבתא הולכת להיות בת שמונים בחודש הבא. אנחנו רוצים לעשות לה ארוחת צהריים בהפתעה אצלנו בבית בשבת, השנים עשר בחודש. המשפחה שלכם יכולה להביא שני סלטים ומשהו לשתות? ובבקשה אל תגידו כלום לסבתא! היא חושבת שאנחנו רק באים לקפה.",
      [
        q("How old will Grandma be?", "בת כמה סבתא תהיה?", ["Eighty","Seventy","Ninety","Sixty"], ["שמונים","שבעים","תשעים","שישים"], 0, "נאמר 'Grandma is going to be eighty next month'."),
        q("What should the family bring?", "מה המשפחה צריכה להביא?", ["Two salads and something to drink","A cake and flowers","Chairs and a table","Coffee and cookies"], ["שני סלטים ומשהו לשתות","עוגה ופרחים","כיסאות ושולחן","קפה ועוגיות"], 0, "נאמר 'bring two salads and something to drink'."),
      ],
    ),
    L(
      "Hi, my name is Daniel. I think I found your keys. They were on a bench in the park near the playground. There are three keys and a small toy car on them, and your phone number is on a card. I am at the café across the street until five. You can come and get them, or call me back.",
      "היי, קוראים לי דניאל. אני חושב שמצאתי את המפתחות שלך. הם היו על ספסל בפארק ליד גן המשחקים. יש שלושה מפתחות ומכונית צעצוע קטנה עליהם, ומספר הטלפון שלך כתוב על כרטיס. אני בבית הקפה ממול עד חמש. אפשר לבוא לקחת אותם, או להתקשר אליי בחזרה.",
      [
        q("Where did Daniel find the keys?", "איפה דניאל מצא את המפתחות?", ["On a bench in the park","On the bus","In the café","At the playground gate"], ["על ספסל בפארק","באוטובוס","בבית הקפה","בשער של גן המשחקים"], 0, "נאמר 'They were on a bench in the park'."),
        q("Until when is Daniel at the café?", "עד מתי דניאל בבית הקפה?", ["Until five","Until two","Until nine","All night"], ["עד חמש","עד שתיים","עד תשע","כל הלילה"], 0, "נאמר 'I am at the café across the street until five'."),
      ],
    ),
    L(
      "Good evening, campers. A few rules for tonight. The showers and toilets are behind the shop, and there is hot water until ten. You can make a fire only in the fire places near the trees. Please keep this place clean and put your garbage in the green cans. After eleven o'clock, please be quiet. Good night!",
      "ערב טוב, מטיילים. כמה כללים להלילה. המקלחות והשירותים נמצאים מאחורי החנות, ויש מים חמים עד עשר. מותר להדליק מדורה רק במקומות למדורה ליד העצים. נא לשמור על המקום נקי ולשים את הזבל בפחים הירוקים. אחרי אחת עשרה, נא לשמור על שקט. לילה טוב!",
      [
        q("Where are the showers?", "איפה נמצאות המקלחות?", ["Behind the shop","Near the trees","Next to the river","At the gate"], ["מאחורי החנות","ליד העצים","ליד הנהר","בשער"], 0, "שומעים 'The showers and toilets are behind the shop'."),
        q("Where can campers make a fire?", "איפה מותר להדליק מדורה?", ["Only in the fire places near the trees","Anywhere","Next to their cars","Behind the shop"], ["רק במקומות למדורה ליד העצים","בכל מקום","ליד המכוניות שלהם","מאחורי החנות"], 0, "שומעים 'only in the fire places near the trees'."),
      ],
    ),
    L(
      "Hi, it's Yoni. Bad news: I can't play in the game on Friday. Yesterday I hurt my foot when I jumped for the ball. The doctor says it's not broken, but I have to rest it for a week. I'm really sad, but I'm going to come and watch. Can you tell the coach? Thanks, and good luck!",
      "היי, זה יוני. חדשות רעות: אני לא יכול לשחק במשחק ביום שישי. אתמול נפגעתי ברגל כשקפצתי לכדור. הרופא אומר שהיא לא שבורה, אבל אני צריך לנוח שבוע. אני ממש עצוב, אבל אני אבוא לראות. תוכל להגיד למאמן? תודה, ובהצלחה!",
      [
        q("Why can't Yoni play on Friday?", "למה יוני לא יכול לשחק ביום שישי?", ["He hurt his foot","He has a cold","He is going on a trip","He has an exam"], ["הוא נפגע ברגל","הוא מצונן","הוא יוצא לטיול","יש לו מבחן"], 0, "נאמר 'I hurt my foot when I jumped for the ball'."),
        q("What does Yoni ask his friend to do?", "מה יוני מבקש מהחבר שלו לעשות?", ["Tell the coach","Bring him food","Call the doctor","Visit him at home"], ["להגיד למאמן","להביא לו אוכל","להתקשר לרופא","לבקר אותו בבית"], 0, "נאמר 'Can you tell the coach?'."),
      ],
    ),
    L(
      "Good afternoon, everyone. Today we are going to paint the sea. Take a big piece of paper and three colors: blue, green and white. First, paint the sky at the top. Then wait five minutes until it is dry, and paint the water. Use the white for the waves. Please wash your brushes in the cups of water, not in the sink.",
      "צהריים טובים, כולם. היום נצייר את הים. קחו דף נייר גדול ושלושה צבעים: כחול, ירוק ולבן. קודם ציירו את השמיים למעלה. אחר כך חכו חמש דקות עד שזה יתייבש, וציירו את המים. השתמשו בלבן בשביל הגלים. בבקשה שטפו את המכחולים בכוסות המים, לא בכיור.",
      [
        q("What do they paint first?", "מה הם מציירים קודם?", ["The sky","The water","The waves","The sand"], ["את השמיים","את המים","את הגלים","את החול"], 0, "נאמר 'First, paint the sky at the top'."),
        q("Where must they wash their brushes?", "איפה הם צריכים לשטוף את המכחולים?", ["In the cups of water","In the sink","In the sea","In the bathroom"], ["בכוסות המים","בכיור","בים","בשירותים"], 0, "נאמר 'in the cups of water, not in the sink'."),
      ],
    ),
    L(
      "Mom: Your teacher called. There is a parents' meeting on Wednesday evening. Boy: Oh. Is it about my grades? Mom: No, it's for all the parents. She wants to talk about the school trip and the new computer room. Boy: Can I come too? Mom: Yes, students can come. It starts at seven.",
      "אמא: המורה שלך התקשרה. יש אסיפת הורים ביום רביעי בערב. ילד: אוי. זה בגלל הציונים שלי? אמא: לא, זה לכל ההורים. היא רוצה לדבר על הטיול השנתי ועל חדר המחשבים החדש. ילד: גם אני יכול לבוא? אמא: כן, תלמידים יכולים לבוא. זה מתחיל בשבע.",
      [
        q("When is the meeting?", "מתי האסיפה?", ["On Wednesday evening","On Monday morning","On Friday","Tomorrow afternoon"], ["ביום רביעי בערב","ביום שני בבוקר","ביום שישי","מחר אחר הצהריים"], 0, "נאמר 'a parents' meeting on Wednesday evening'."),
        q("What is the meeting about?", "על מה האסיפה?", ["The school trip and the new computer room","The boy's grades","A party","A new teacher"], ["הטיול השנתי וחדר המחשבים החדש","הציונים של הילד","מסיבה","מורה חדשה"], 0, "נאמר 'the school trip and the new computer room'."),
      ],
    ),
    L(
      "On Saturday mornings in my family, nobody gets up early. At about nine my dad makes a big breakfast with eggs, salad and warm bread. We eat slowly and talk about our week. After breakfast my mom reads the newspaper, and my sister and I take the dog to the park. In the afternoon we usually visit my grandparents.",
      "בשבת בבוקר במשפחה שלי אף אחד לא קם מוקדם. בסביבות תשע אבא שלי מכין ארוחת בוקר גדולה עם ביצים, סלט ולחם חם. אנחנו אוכלים לאט ומדברים על השבוע שלנו. אחרי ארוחת הבוקר אמא שלי קוראת עיתון, ואחותי ואני לוקחים את הכלב לפארק. אחר הצהריים אנחנו בדרך כלל מבקרים את סבא וסבתא שלי.",
      [
        q("Who makes breakfast on Saturday?", "מי מכין ארוחת בוקר בשבת?", ["The father","The mother","The sister","The grandparents"], ["האבא","האמא","האחות","סבא וסבתא"], 0, "נאמר 'my dad makes a big breakfast'."),
        q("What do they usually do in the afternoon?", "מה הם בדרך כלל עושים אחר הצהריים?", ["Visit the grandparents","Go to the beach","Clean the house","Watch a movie"], ["מבקרים את סבא וסבתא","הולכים לים","מנקים את הבית","רואים סרט"], 0, "נאמר 'In the afternoon we usually visit my grandparents'."),
      ],
    ),
    L(
      "This is your local radio with town news. On Friday morning we are going to have a big clean-up day in the town. Everyone can help. Meet at the town hall at eight, and we will give you gloves and bags. We will clean the parks, the streets and the beach. At twelve there will be free lunch for everyone who helps.",
      "זה הרדיו המקומי שלכם עם חדשות העיר. ביום שישי בבוקר יהיה לנו יום ניקיון גדול בעיר. כולם יכולים לעזור. נפגשים בעירייה בשמונה, ואנחנו ניתן לכם כפפות ושקיות. ננקה את הפארקים, את הרחובות ואת החוף. בשתים עשרה תהיה ארוחת צהריים חינם לכל מי שעוזר.",
      [
        q("Where does everyone meet?", "איפה כולם נפגשים?", ["At the town hall","At the beach","At the school","In the park"], ["בעירייה","בחוף","בבית הספר","בפארק"], 0, "נאמר 'Meet at the town hall at eight'."),
        q("What will people who help get at twelve?", "מה יקבלו בשתים עשרה האנשים שעוזרים?", ["A free lunch","Some money","A T-shirt","A ticket to a concert"], ["ארוחת צהריים חינם","קצת כסף","חולצת טי","כרטיס להופעה"], 0, "נאמר 'free lunch for everyone who helps'."),
      ],
    ),
    L(
      "Hello, this message is from the lost bags office at the airport. We have found your suitcase. It came on the next flight from Athens this morning. A driver will bring it to your hotel this afternoon, between two and four o'clock. You do not need to pay anything. We are sorry for the problem.",
      "שלום, ההודעה הזו ממשרד הכבודה האבודה בשדה התעופה. מצאנו את המזוודה שלך. היא הגיעה בטיסה הבאה מאתונה הבוקר. נהג יביא אותה למלון שלך היום אחר הצהריים, בין שתיים לארבע. אין צורך לשלם כלום. אנחנו מצטערים על הבעיה.",
      [
        q("How did the suitcase arrive?", "איך המזוודה הגיעה?", ["On the next flight from Athens","By train","By ship","With a friend"], ["בטיסה הבאה מאתונה","ברכבת","באונייה","עם חבר"], 0, "שומעים 'It came on the next flight from Athens'."),
        q("How much does the person need to pay?", "כמה האדם צריך לשלם?", ["Nothing","Ten dollars","Twenty dollars","Half the price"], ["כלום","עשרה דולר","עשרים דולר","חצי מהמחיר"], 0, "שומעים 'You do not need to pay anything'."),
      ],
    ),
    L(
      "Good morning, students. Today is our school sports day. Each class has a team color. Class seven is blue, class eight is green, and class nine is red. The races start at nine on the field, and the last game finishes at twelve. Please wear your team shirt and comfortable shoes. Lunch will be in the dining hall.",
      "בוקר טוב, תלמידים. היום יום הספורט של בית הספר שלנו. לכל כיתה יש צבע קבוצה. כיתה ז׳ כחולה, כיתה ח׳ ירוקה, וכיתה ט׳ אדומה. המרוצים מתחילים בתשע במגרש, והמשחק האחרון נגמר בשתים עשרה. בבקשה לבשו את חולצת הקבוצה ונעליים נוחות. ארוחת הצהריים תהיה בחדר האוכל.",
      [
        q("What color is class eight?", "באיזה צבע כיתה ח׳?", ["Green","Blue","Red","Yellow"], ["ירוק","כחול","אדום","צהוב"], 0, "נאמר 'class eight is green'."),
        q("When does the last game finish?", "מתי המשחק האחרון נגמר?", ["At twelve","At nine","At one","At ten"], ["בשתים עשרה","בתשע","באחת","בעשר"], 0, "נאמר 'the last game finishes at twelve'."),
      ],
    ),
    L(
      "And now, our book tip of the week. If you love animals, try a new novel called The Last Wolf. It is about a girl who finds a hurt wolf in the forest and looks after it all winter. It is exciting, a little sad, and good for readers from age ten. You can find it in most libraries, so you don't have to buy it.",
      "ועכשיו, המלצת הספר של השבוע. אם אתם אוהבים בעלי חיים, נסו רומן חדש בשם הזאב האחרון. הוא מספר על ילדה שמוצאת זאב פצוע ביער ומטפלת בו כל החורף. הוא מרגש, קצת עצוב, ומתאים לקוראים מגיל עשר. אפשר למצוא אותו ברוב הספריות, אז לא צריך לקנות אותו.",
      [
        q("What does the girl find in the forest?", "מה הילדה מוצאת ביער?", ["A hurt wolf","A lost dog","An old book","A small house"], ["זאב פצוע","כלב אבוד","ספר ישן","בית קטן"], 0, "נאמר 'finds a hurt wolf in the forest'."),
        q("Who is the book good for?", "למי הספר מתאים?", ["Readers from age ten","Only adults","Very small children","Only teachers"], ["קוראים מגיל עשר","רק מבוגרים","ילדים קטנים מאוד","רק מורים"], 0, "נאמר 'good for readers from age ten'."),
      ],
    ),
    L(
      "Hello, everyone, and welcome to the school swimming team. We practice twice a week, on Sunday and Wednesday, from four to five. Please come ten minutes early to change your clothes. Don't forget your swimming cap, because you cannot get in the pool without one. In March we are going to swim against other schools.",
      "שלום לכולם, וברוכים הבאים לנבחרת השחייה של בית הספר. אנחנו מתאמנים פעמיים בשבוע, בימי ראשון ורביעי, מארבע עד חמש. בבקשה בואו עשר דקות מוקדם כדי להחליף בגדים. אל תשכחו את כובע השחייה, כי אי אפשר להיכנס לבריכה בלעדיו. במרץ אנחנו הולכים לשחות נגד בתי ספר אחרים.",
      [
        q("When does the team practice?", "מתי הנבחרת מתאמנת?", ["On Sunday and Wednesday","Every day","On Monday and Thursday","On Saturday"], ["בימי ראשון ורביעי","כל יום","בימי שני וחמישי","בשבת"], 0, "נאמר 'on Sunday and Wednesday'."),
        q("What must they not forget?", "מה אסור להם לשכוח?", ["Their swimming cap","Their phone","Their lunch","Their notebook"], ["כובע שחייה","הטלפון","ארוחת הצהריים","המחברת"], 0, "נאמר 'Don't forget your swimming cap'."),
      ],
    ),
    L(
      "Hello, young cooks! Today we are making a very easy fruit salad. You need an apple, a banana, some grapes and an orange. Ask an adult to help you cut the fruit into small pieces. Put everything in a big bowl, add a little honey, and mix. Keep it in the fridge for twenty minutes, and then enjoy!",
      "שלום, טבחים צעירים! היום אנחנו מכינים סלט פירות קל מאוד. אתם צריכים תפוח, בננה, כמה ענבים ותפוז. בקשו ממבוגר לעזור לכם לחתוך את הפירות לחתיכות קטנות. שימו הכול בקערה גדולה, הוסיפו קצת דבש, וערבבו. שמרו את זה במקרר עשרים דקות, ואז תיהנו!",
      [
        q("Who should help cut the fruit?", "מי צריך לעזור לחתוך את הפירות?", ["An adult","A friend","A little brother","Nobody"], ["מבוגר","חבר","אח קטן","אף אחד"], 0, "נאמר 'Ask an adult to help you cut the fruit'."),
        q("How long should the salad stay in the fridge?", "כמה זמן הסלט צריך להישאר במקרר?", ["Twenty minutes","Two hours","Five minutes","All night"], ["עשרים דקות","שעתיים","חמש דקות","כל הלילה"], 0, "נאמר 'Keep it in the fridge for twenty minutes'."),
      ],
    ),
    L(
      "Hello, this is the health center on Rose Street. We want to tell you that the health center is moving to a new building next month. The new address is twenty Park Road, near the big supermarket. The phone number is the same, and your doctor is the same. From the first of May, please come to the new building.",
      "שלום, כאן המרפאה ברחוב הוורדים. אנחנו רוצים להודיע לכם שהמרפאה עוברת לבניין חדש בחודש הבא. הכתובת החדשה היא דרך הפארק עשרים, ליד הסופרמרקט הגדול. מספר הטלפון אותו דבר, והרופא שלכם אותו דבר. מהראשון במאי, בבקשה בואו לבניין החדש.",
      [
        q("What is changing?", "מה משתנה?", ["The health center's address","The doctor","The phone number","The opening hours"], ["הכתובת של המרפאה","הרופא","מספר הטלפון","שעות הפתיחה"], 0, "נאמר 'the health center is moving to a new building'."),
        q("Where is the new building?", "איפה הבניין החדש?", ["Near the big supermarket","Next to the school","On Rose Street","Near the post office"], ["ליד הסופרמרקט הגדול","ליד בית הספר","ברחוב הוורדים","ליד הדואר"], 0, "נאמר 'near the big supermarket'."),
      ],
    ),
    L(
      "The next station is Central Park. Passengers for the green line, please change trains here. The doors will open on the left side. Please let people get off before you get on. Please do not eat or drink on the subway. Remember to take all your bags with you. Thank you, and have a good day.",
      "התחנה הבאה היא סנטרל פארק. נוסעים לקו הירוק, נא להחליף רכבת כאן. הדלתות ייפתחו בצד שמאל. נא לתת לאנשים לרדת לפני שאתם עולים. נא לא לאכול ולא לשתות ברכבת התחתית. זכרו לקחת את כל התיקים שלכם. תודה, ויום טוב.",
      [
        q("Who should change trains at Central Park?", "מי צריך להחליף רכבת בסנטרל פארק?", ["Passengers for the green line","All passengers","Passengers with bags","Passengers for the airport"], ["נוסעים לקו הירוק","כל הנוסעים","נוסעים עם תיקים","נוסעים לשדה התעופה"], 0, "שומעים 'Passengers for the green line, please change trains here'."),
        q("Which doors will open?", "אילו דלתות ייפתחו?", ["The doors on the left side","The doors on the right side","Only the first door","No doors"], ["הדלתות בצד שמאל","הדלתות בצד ימין","רק הדלת הראשונה","אף דלת"], 0, "שומעים 'The doors will open on the left side'."),
      ],
    ),
    L(
      "Good morning, honey. I left early for work today, so here is what you need to do. Your breakfast is on the table: bread, cheese and a salad. After you eat, put the plate in the sink and brush your teeth. Take your lunch box from the fridge. Lock the door when you leave, and don't be late for the bus at half past seven.",
      "בוקר טוב, מותק. יצאתי מוקדם לעבודה היום, אז הנה מה שאתה צריך לעשות. ארוחת הבוקר שלך על השולחן: לחם, גבינה וסלט. אחרי שאתה אוכל, שים את הצלחת בכיור וצחצח שיניים. קח את קופסת האוכל שלך מהמקרר. נעל את הדלת כשאתה יוצא, ואל תאחר לאוטובוס בשבע וחצי.",
      [
        q("Where is the breakfast?", "איפה ארוחת הבוקר?", ["On the table","In the fridge","In the school bag","At school"], ["על השולחן","במקרר","בתיק של בית הספר","בבית הספר"], 0, "נאמר 'Your breakfast is on the table'."),
        q("What time is the bus?", "באיזו שעה האוטובוס?", ["At half past seven","At seven","At eight","At half past eight"], ["בשבע וחצי","בשבע","בשמונה","בשמונה וחצי"], 0, "נאמר 'the bus at half past seven'."),
      ],
    ),
    L(
      "Son: Dad, do you want to play a game? Dad: Sure, but not chess again. You always win! Son: OK, what about cards? Dad: Cards are boring with two people. Let's play the word game on my phone. Son: No, you said no phones on Saturday. Dad: You're right. Then let's play cards, but I choose the game. Son: Deal!",
      "הבן: אבא, אתה רוצה לשחק משחק? אבא: בטח, אבל לא שוב שחמט. אתה תמיד מנצח! הבן: בסדר, מה עם קלפים? אבא: קלפים משעממים בשניים. בוא נשחק במשחק המילים בטלפון שלי. הבן: לא, אמרת שאין טלפונים בשבת. אבא: אתה צודק. אז בוא נשחק קלפים, אבל אני בוחר את המשחק. הבן: סגור!",
      [
        q("Why doesn't Dad want to play chess?", "למה אבא לא רוצה לשחק שחמט?", ["His son always wins","He doesn't know the rules","It takes too long","He is tired"], ["הבן שלו תמיד מנצח","הוא לא מכיר את הכללים","זה לוקח יותר מדי זמן","הוא עייף"], 0, "נאמר 'not chess again. You always win!'."),
        q("What will they play in the end?", "במה הם ישחקו בסוף?", ["Cards","Chess","A game on the phone","Soccer"], ["קלפים","שחמט","משחק בטלפון","כדורגל"], 0, "נאמר 'Then let's play cards'."),
      ],
    ),
    L(
      "My favorite class at school is about the countries of the world. I love maps, and I want to know about every country in the world. Our teacher shows us photos from her trips, and sometimes she brings food from other places. Last week we tried a cake from Japan. When I finish school, I want to travel and see these places with my own eyes.",
      "השיעור שאני הכי אוהב בבית הספר הוא על הארצות של העולם. אני אוהב מפות, ואני רוצה לדעת על כל ארץ בעולם. המורה שלנו מראה לנו תמונות מהטיולים שלה, ולפעמים היא מביאה אוכל ממקומות אחרים. בשבוע שעבר טעמנו עוגה מיפן. כשאסיים את בית הספר, אני רוצה לטייל ולראות את המקומות האלה בעיניים שלי.",
      [
        q("Why does the speaker love this subject?", "למה הדובר אוהב את המקצוע הזה?", ["He loves maps and countries","He loves numbers","The tests are easy","The lessons are short"], ["הוא אוהב מפות וארצות","הוא אוהב מספרים","המבחנים קלים","השיעורים קצרים"], 0, "נאמר 'I love maps, and I want to know about every country in the world'."),
        q("What did they try last week?", "מה הם טעמו בשבוע שעבר?", ["A cake from Japan","Hot soup","Fresh fruit","Chocolate"], ["עוגה מיפן","מרק חם","פירות טריים","שוקולד"], 0, "נאמר 'we tried a cake from Japan'."),
      ],
    ),
    L(
      "Hello, this is the animal doctor's office. Your cat needs her check next week. We have two free times: Monday at four in the afternoon or Wednesday at ten in the morning. Please call us back to choose one. And please don't give her any food for two hours before you come. Thank you!",
      "שלום, כאן המרפאה של הווטרינר. החתולה שלכם צריכה בדיקה בשבוע הבא. יש לנו שני זמנים פנויים: יום שני בארבע אחר הצהריים או יום רביעי בעשר בבוקר. בבקשה תחזרו אלינו כדי לבחור אחד. ובבקשה אל תתנו לה אוכל שעתיים לפני שאתם באים. תודה!",
      [
        q("What are the two free times?", "מהם שני הזמנים הפנויים?", ["Monday at four or Wednesday at ten","Sunday at nine or Tuesday at five","Monday at ten or Friday at four","Thursday at noon or Saturday morning"], ["יום שני בארבע או יום רביעי בעשר","יום ראשון בתשע או יום שלישי בחמש","יום שני בעשר או יום שישי בארבע","יום חמישי בצהריים או שבת בבוקר"], 0, "נאמר 'Monday at four in the afternoon or Wednesday at ten in the morning'."),
        q("What should you not do before the visit?", "מה אסור לעשות לפני הביקור?", ["Feed the cat in the two hours before","Give the cat water","Wash the cat","Call the office"], ["להאכיל את החתולה בשעתיים שלפני","לתת לחתולה מים","לרחוץ את החתולה","להתקשר למרפאה"], 0, "נאמר 'don't give her any food for two hours before you come'."),
      ],
    ),
    L(
      "Good afternoon, everyone. Today only, all fruit and vegetables are half price! Our fresh fish is in the back of the shop, next to the bread. Also, we are looking for new workers for the evening. If you are interested, please ask for a form at the front desk. Thank you for shopping with us.",
      "צהריים טובים לכולם. היום בלבד, כל הפירות והירקות בחצי מחיר! הדגים הטריים שלנו נמצאים בחלק האחורי של החנות, ליד הלחם. בנוסף, אנחנו מחפשים עובדים חדשים לערב. אם אתם מעוניינים, בבקשה בקשו טופס בדלפק הקבלה. תודה שקניתם אצלנו.",
      [
        q("What is half price today?", "מה בחצי מחיר היום?", ["All fruit and vegetables","The fish","The bread","Everything in the shop"], ["כל הפירות והירקות","הדגים","הלחם","הכול בחנות"], 0, "נאמר 'all fruit and vegetables are half price'."),
        q("What should people do if they want a job?", "מה אנשים צריכים לעשות אם הם רוצים עבודה?", ["Ask for a form at the front desk","Send an email","Call tomorrow","Buy some fish"], ["לבקש טופס בדלפק הקבלה","לשלוח מייל","להתקשר מחר","לקנות דגים"], 0, "נאמר 'please ask for a form at the front desk'."),
      ],
    ),
    L(
      "Good morning. One ticket to Haifa, please. — One way or round trip? — Round trip, please. I am coming back this evening. — That is forty shekels. The next train leaves in fifteen minutes from platform one. — Do I need to change trains? — No, it goes straight to Haifa. — Great, thank you.",
      "בוקר טוב. כרטיס אחד לחיפה, בבקשה. — לכיוון אחד או הלוך ושוב? — הלוך ושוב, בבקשה. אני חוזר הערב. — זה ארבעים שקלים. הרכבת הבאה יוצאת בעוד חמש עשרה דקות מרציף אחת. — אני צריך להחליף רכבת? — לא, היא נוסעת ישר לחיפה. — מצוין, תודה.",
      [
        q("Why does the man want a round-trip ticket?", "למה האיש רוצה כרטיס הלוך ושוב?", ["He is coming back this evening","It is cheaper","His friend asked him","He is going to the airport"], ["הוא חוזר הערב","זה זול יותר","החבר שלו ביקש","הוא נוסע לשדה התעופה"], 0, "שומעים 'I am coming back this evening'."),
        q("Does he need to change trains?", "האם הוא צריך להחליף רכבת?", ["No, the train goes straight to Haifa","Yes, once","Yes, two times","Only on the way back"], ["לא, הרכבת נוסעת ישר לחיפה","כן, פעם אחת","כן, פעמיים","רק בדרך חזרה"], 0, "שומעים 'No, it goes straight to Haifa'."),
      ],
    ),
    L(
      "Hi, I want to tell you about my favorite snack. After school I am always hungry, and before, I usually ate cookies. Now I make a fruit drink. I put a banana, an apple and some milk in a blender. It takes two minutes, and it's delicious. My friends come to my house just to drink it!",
      "היי, אני רוצה לספר לכם על החטיף האהוב עליי. אחרי בית הספר אני תמיד רעב, ופעם בדרך כלל אכלתי עוגיות. עכשיו אני מכין משקה פירות. אני שם בננה, תפוח וקצת חלב בבלנדר. זה לוקח שתי דקות, וזה טעים מאוד. החברים שלי באים אליי הביתה רק כדי לשתות אותו!",
      [
        q("What did the speaker usually eat after school before?", "מה הדובר אכל בדרך כלל אחרי בית הספר בעבר?", ["Cookies","Fruit","Bread and cheese","Nothing"], ["עוגיות","פירות","לחם וגבינה","כלום"], 0, "נאמר 'before, I usually ate cookies'."),
        q("How long does the drink take to make?", "כמה זמן לוקח להכין את המשקה?", ["Two minutes","Ten minutes","An hour","Twenty minutes"], ["שתי דקות","עשר דקות","שעה","עשרים דקות"], 0, "נאמר 'It takes two minutes'."),
      ],
    ),
    L(
      "Before we start using the computers, listen carefully. On the internet, never write your home address, your phone number or the name of your school. Don't send photos to people you don't know. If someone writes something that makes you feel bad or afraid, don't answer. Tell me or your parents. You are not in trouble when you ask for help.",
      "לפני שנתחיל להשתמש במחשבים, הקשיבו טוב. באינטרנט, לעולם אל תכתבו את כתובת הבית שלכם, את מספר הטלפון שלכם או את שם בית הספר שלכם. אל תשלחו תמונות לאנשים שאתם לא מכירים. אם מישהו כותב משהו שגורם לכם להרגיש רע או לפחד, אל תענו. ספרו לי או להורים שלכם. אתם לא בצרות כשאתם מבקשים עזרה.",
      [
        q("What should students never write on the internet?", "מה אסור לתלמידים לכתוב באינטרנט?", ["Their home address","Their favorite color","The name of a book","A poem"], ["את כתובת הבית שלהם","את הצבע האהוב עליהם","שם של ספר","שיר"], 0, "נאמר 'never write your home address'."),
        q("What should they do if someone makes them afraid?", "מה הם צריכים לעשות אם מישהו מפחיד אותם?", ["Not answer and tell an adult","Answer quickly","Send a photo","Write their address"], ["לא לענות ולספר למבוגר","לענות מהר","לשלוח תמונה","לכתוב את הכתובת שלהם"], 0, "נאמר 'don't answer. Tell me or your parents'."),
      ],
    ),
    L(
      "Welcome to your first dance class. Before we start, please take off your shoes and leave them by the door. Wear comfortable clothes and bring water. We start every lesson with ten minutes of easy exercise, so please don't be late. At the end of the year, we will dance in a show for your families.",
      "ברוכים הבאים לשיעור הריקוד הראשון שלכם. לפני שמתחילים, בבקשה חלצו נעליים והשאירו אותן ליד הדלת. לבשו בגדים נוחים והביאו מים. אנחנו מתחילים כל שיעור בעשר דקות של תרגילים קלים, אז בבקשה אל תאחרו. בסוף השנה נרקוד במופע למשפחות שלכם.",
      [
        q("Where should the students leave their shoes?", "איפה התלמידים צריכים להשאיר את הנעליים?", ["By the door","In their bags","On a chair","At home"], ["ליד הדלת","בתיקים","על כיסא","בבית"], 0, "נאמר 'leave them by the door'."),
        q("What will happen at the end of the year?", "מה יקרה בסוף השנה?", ["A show for the families","A big test","A trip to the beach","A new teacher will come"], ["מופע למשפחות","מבחן גדול","טיול לים","תגיע מורה חדשה"], 0, "נאמר 'we will dance in a show for your families'."),
      ],
    ),
    L(
      "Son: Mom, can we get a rabbit? Mom: A rabbit? Who is going to take care of it? Son: Me! I'll feed it and clean its house every week. Mom: You said that about the fish, and now I clean the fish bowl. Son: This time I promise. Mom: OK. For one month, feed the fish every day without forgetting. Then we'll talk about the rabbit.",
      "בן: אמא, אפשר לקנות ארנב? אמא: ארנב? מי ידאג לו? בן: אני! אני אאכיל אותו ואנקה את הבית שלו כל שבוע. אמא: אמרת את זה על הדגים, ועכשיו אני מנקה את האקווריום. בן: הפעם אני מבטיח. אמא: בסדר. במשך חודש אחד, תאכיל את הדגים כל יום בלי לשכוח. אחר כך נדבר על הארנב.",
      [
        q("What animal does the son want?", "איזו חיה הבן רוצה?", ["A rabbit","A dog","A fish","A bird"], ["ארנב","כלב","דג","ציפור"], 0, "נאמר 'can we get a rabbit?'."),
        q("What must he do first?", "מה הוא צריך לעשות קודם?", ["Feed the fish every day for a month","Clean his room","Buy the rabbit with his money","Walk the dog every day"], ["להאכיל את הדגים כל יום במשך חודש","לנקות את החדר שלו","לקנות את הארנב בכסף שלו","להוציא את הכלב כל יום"], 0, "נאמר 'For one month, feed the fish every day without forgetting'."),
      ],
    ),
    L(
      "Man: Excuse me, do you have this sweater in a bigger size? Woman: Let me check. Yes, here is a large one. The fitting room is over there. Man: Thanks. Hmm, it fits well. How much is it? Woman: It was two hundred shekels, but this week it is one hundred and fifty. Man: Great, I will take it.",
      "גבר: סליחה, יש לכם את הסוודר הזה במידה גדולה יותר? אישה: רגע, אני אבדוק. כן, הנה אחד במידה לרג׳. חדר ההלבשה שם. גבר: תודה. הממ, הוא מתאים טוב. כמה הוא עולה? אישה: הוא היה מאתיים שקלים, אבל השבוע הוא מאה וחמישים. גבר: מצוין, אני אקח אותו.",
      [
        q("What does the man want?", "מה הגבר רוצה?", ["A bigger sweater","A smaller sweater","A different color","His money back"], ["סוודר גדול יותר","סוודר קטן יותר","צבע אחר","את הכסף שלו בחזרה"], 0, "נאמר 'do you have this sweater in a bigger size?'."),
        q("How much does he pay?", "כמה הוא משלם?", ["One hundred and fifty shekels","Two hundred shekels","Fifty shekels","One hundred shekels"], ["מאה וחמישים שקלים","מאתיים שקלים","חמישים שקלים","מאה שקלים"], 0, "נאמר 'this week it is one hundred and fifty'."),
      ],
    ),
    L(
      "Hi, it's Uncle Dan. I will pick you up at the airport tomorrow. Your flight lands at eight, but it takes time to get your bags, so I will be there at half past eight. Meet me at the café near the way out. I will wear a red jacket. If there is a problem, send me a message. See you tomorrow!",
      "היי, זה הדוד דן. אני אאסוף אותך משדה התעופה מחר. הטיסה שלך נוחתת בשמונה, אבל לוקח זמן לקבל את התיקים, אז אני אהיה שם בשמונה וחצי. תפגוש אותי בבית הקפה ליד היציאה. אני אלבש מעיל אדום. אם יש בעיה, שלח לי הודעה. נתראה מחר!",
      [
        q("Why will Uncle Dan come at half past eight?", "למה הדוד דן יגיע בשמונה וחצי?", ["It takes time to get the bags","He finishes work late","The flight is late","There is a lot of traffic"], ["לוקח זמן לקבל את התיקים","הוא מסיים לעבוד מאוחר","הטיסה מאחרת","יש הרבה תנועה"], 0, "שומעים 'it takes time to get your bags, so I will be there at half past eight'."),
        q("Where will they meet?", "איפה הם ייפגשו?", ["At the café near the way out","At the car","At the bus stop","At the gate"], ["בבית הקפה ליד היציאה","ליד המכונית","בתחנת האוטובוס","בשער"], 0, "שומעים 'Meet me at the café near the way out'."),
      ],
    ),
    L(
      "Hey, what's wrong? You look sad. — I didn't make the school basketball team. Only ten players got in, and I wasn't one of them. — Oh, I'm sorry. But you can try again next year, right? — Yes, I guess so. — And you can practice with me in the park every Tuesday. I'm sure you'll get in next time. — Thanks, that makes me feel a bit better.",
      "היי, מה קרה? אתה נראה עצוב. — לא התקבלתי לקבוצת הכדורסל של בית הספר. רק עשרה שחקנים התקבלו, ואני לא הייתי אחד מהם. — אוי, אני מצטער. אבל אתה יכול לנסות שוב בשנה הבאה, נכון? — כן, אני מניח. — ואתה יכול להתאמן איתי בפארק בכל יום שלישי. אני בטוח שתתקבל בפעם הבאה. — תודה, זה גורם לי להרגיש קצת יותר טוב.",
      [
        q("Why is one friend sad?", "למה אחד החברים עצוב?", ["He didn't make the basketball team","He lost a game","He hurt his leg","He got a low grade"], ["הוא לא התקבל לקבוצת הכדורסל","הוא הפסיד במשחק","הוא נפגע ברגל","הוא קיבל ציון נמוך"], 0, "נאמר 'I didn't make the school basketball team'."),
        q("When can they practice together?", "מתי הם יכולים להתאמן יחד?", ["Every Tuesday in the park","Every day at school","On Saturday at the beach","Only next year"], ["בכל יום שלישי בפארק","כל יום בבית הספר","בשבת בחוף","רק בשנה הבאה"], 0, "נאמר 'practice with me in the park every Tuesday'."),
      ],
    ),
    L(
      "Here is a tip from the city police. Every week we see people who cross the road while they look at their phones. Please stop, put your phone in your pocket, and look left and right before you cross. Don't wear headphones in both ears near busy roads, because you can't hear the cars. Your message can wait.",
      "הנה טיפ ממשטרת העיר. כל שבוע אנחנו רואים אנשים שחוצים את הכביש בזמן שהם מסתכלים בטלפון. בבקשה עצרו, שימו את הטלפון בכיס, והסתכלו שמאלה וימינה לפני שאתם חוצים. אל תשימו אוזניות בשתי האוזניים ליד כבישים עמוסים, כי אי אפשר לשמוע את המכוניות. ההודעה שלכם יכולה לחכות.",
      [
        q("Where should you put your phone before you cross?", "איפה כדאי לשים את הטלפון לפני שחוצים?", ["In your pocket","In your hand","On the road","On your ear"], ["בכיס","ביד","על הכביש","על האוזן"], 0, "נאמר 'put your phone in your pocket'."),
        q("Why shouldn't you wear headphones in both ears near busy roads?", "למה לא כדאי לשים אוזניות בשתי האוזניים ליד כבישים עמוסים?", ["You can't hear the cars","They can fall","They are expensive","The music is too loud for others"], ["אי אפשר לשמוע את המכוניות","הן יכולות ליפול","הן יקרות","המוזיקה רועשת מדי לאחרים"], 0, "נאמר 'because you can't hear the cars'."),
      ],
    ),
    L(
      "This is a message from the school office. We have a lot of lost things in the big box next to the office: jackets, water bottles, lunch boxes and even one shoe! Please come and look for your things this week. On Thursday afternoon we will give everything that is left to people who need clothes.",
      "זו הודעה ממזכירות בית הספר. יש לנו הרבה חפצים אבודים בארגז הגדול ליד המזכירות: מעילים, בקבוקי מים, קופסאות אוכל ואפילו נעל אחת! בבקשה בואו לחפש את הדברים שלכם השבוע. ביום חמישי אחר הצהריים ניתן את כל מה שנשאר לאנשים שצריכים בגדים.",
      [
        q("Where are the lost things?", "איפה החפצים האבודים?", ["In a box next to the office","In the gym","In the library","In the classroom"], ["בארגז ליד המזכירות","באולם הספורט","בספרייה","בכיתה"], 0, "נאמר 'in the big box next to the office'."),
        q("What will happen to the things that are left?", "מה יקרה לדברים שיישארו?", ["They will go to people who need clothes","They will go in the garbage","The school will sell them","The teachers will keep them"], ["הם יינתנו לאנשים שצריכים בגדים","הם ייזרקו לפח","בית הספר ימכור אותם","המורים ישמרו אותם"], 0, "נאמר 'we will give everything that is left to people who need clothes'."),
      ],
    ),
    L(
      "Hi, it's your neighbor from apartment six. We're going on vacation to the north for a week, from Sunday. Could you please water the plants on our balcony every two days? I'll leave the key under your door tonight. The big plants need a lot of water, but the small ones only need a little. Thank you so much!",
      "היי, זו השכנה שלך מדירה שש. אנחנו נוסעים לחופשה בצפון לשבוע, מיום ראשון. אתה יכול בבקשה להשקות את הצמחים במרפסת שלנו כל יומיים? אני אשאיר את המפתח מתחת לדלת שלך הערב. הצמחים הגדולים צריכים הרבה מים, אבל הקטנים צריכים רק קצת. תודה רבה!",
      [
        q("How often should the plants get water?", "באיזו תדירות צריך להשקות את הצמחים?", ["Every two days","Every day","Once a week","Three times a day"], ["כל יומיים","כל יום","פעם בשבוע","שלוש פעמים ביום"], 0, "נאמר 'every two days'."),
        q("Where will the neighbor leave the key?", "איפה השכנה תשאיר את המפתח?", ["Under the door","At the school","On the balcony","With the grandmother"], ["מתחת לדלת","בבית הספר","במרפסת","אצל הסבתא"], 0, "נאמר 'I'll leave the key under your door tonight'."),
      ],
    ),
    L(
      "I have run this small bread shop for twenty years. I get up at three every morning and start the bread at four. My son helps me on weekends. The most popular thing here is our cheesecake, and on Thursday people buy a lot of challah for Shabbat. It is hard work, but I love the people who come here.",
      "אני מנהלת את המאפייה הקטנה הזאת כבר עשרים שנה. אני קמה בשלוש כל בוקר ומתחילה להכין את הלחם בארבע. הבן שלי עוזר לי בסופי שבוע. הדבר הכי פופולרי כאן הוא עוגת הגבינה שלנו, וביום חמישי אנשים קונים הרבה חלות לשבת. זו עבודה קשה, אבל אני אוהבת את האנשים שבאים לכאן.",
      [
        q("What time does she get up?", "באיזו שעה היא קמה?", ["At three","At four","At six","At seven"], ["בשלוש","בארבע","בשש","בשבע"], 0, "נאמר 'I get up at three every morning'."),
        q("Who helps her on weekends?", "מי עוזר לה בסופי שבוע?", ["Her son","Her husband","Her sister","Nobody"], ["הבן שלה","בעלה","אחותה","אף אחד"], 0, "נאמר 'My son helps me on weekends'."),
      ],
    ),
    L(
      "Listen, everyone, before we get on the bus. Each of you has a seat number on your ticket, so please sit in your seat. Put your big bags under the bus and keep only a small bag with you. Wear your seat belt the whole time. We will stop every two hours. If you feel sick, tell me right away.",
      "תקשיבו כולם, לפני שאנחנו עולים לאוטובוס. לכל אחד מכם יש מספר מושב על הכרטיס, אז בבקשה שבו במקום שלכם. שימו את התיקים הגדולים מתחת לאוטובוס ותשאירו איתכם רק תיק קטן. חגרו חגורת בטיחות כל הזמן. נעצור כל שעתיים. אם מישהו מרגיש לא טוב, תגידו לי מיד.",
      [
        q("Where should the big bags go?", "איפה צריך לשים את התיקים הגדולים?", ["Under the bus","On the seats","Next to the driver","On the floor of the bus"], ["מתחת לאוטובוס","על המושבים","ליד הנהג","על רצפת האוטובוס"], 0, "שומעים 'Put your big bags under the bus'."),
        q("How often will the bus stop?", "כל כמה זמן האוטובוס יעצור?", ["Every two hours","Every hour","Every thirty minutes","Only once"], ["כל שעתיים","כל שעה","כל שלושים דקות","רק פעם אחת"], 0, "שומעים 'We will stop every two hours'."),
      ],
    ),
    L(
      "Welcome to the city hospital. Visiting hours are from eleven in the morning to eight in the evening. Only two visitors can stay with each patient at one time. Children under twelve must come with an adult. Please wash your hands when you come in, and speak quietly. The café is on the first floor, next to the front door.",
      "ברוכים הבאים לבית החולים העירוני. שעות הביקור הן מאחת עשרה בבוקר עד שמונה בערב. רק שני מבקרים יכולים להיות עם כל חולה באותו זמן. ילדים מתחת לגיל שתים עשרה חייבים לבוא עם מבוגר. בבקשה שטפו ידיים כשאתם נכנסים, ודברו בשקט. בית הקפה נמצא בקומה הראשונה, ליד הדלת הראשית.",
      [
        q("Until when can people visit?", "עד מתי אפשר לבקר?", ["Until eight in the evening","Until eleven in the morning","Until midnight","Until six in the evening"], ["עד שמונה בערב","עד אחת עשרה בבוקר","עד חצות","עד שש בערב"], 0, "נאמר 'from eleven in the morning to eight in the evening'."),
        q("How many visitors can stay with each patient?", "כמה מבקרים יכולים להיות עם כל חולה?", ["Two","One","Four","Ten"], ["שניים","אחד","ארבעה","עשרה"], 0, "נאמר 'Only two visitors can stay with each patient'."),
      ],
    ),
    L(
      "Daughter: Mom, can I download this new game? All my friends have it. Mom: Let me see. Is it free? Daughter: Yes, but you can buy extra things in the game. Mom: OK, you can download it, but you can't buy anything without asking me. And only after your homework. Daughter: Thanks! Can I play with my friends online? Mom: Only with friends you know from school.",
      "הבת: אמא, אפשר להוריד את המשחק החדש הזה? לכל החברות שלי יש אותו. אמא: תני לי לראות. הוא בחינם? הבת: כן, אבל אפשר לקנות דברים נוספים במשחק. אמא: בסדר, את יכולה להוריד אותו, אבל אסור לך לקנות שום דבר בלי לשאול אותי. ורק אחרי שיעורי הבית. הבת: תודה! אפשר לשחק עם החברות שלי ברשת? אמא: רק עם חברות שאת מכירה מבית הספר.",
      [
        q("What must the daughter not do?", "מה אסור לבת לעשות?", ["Buy things without asking","Play after her homework","Play with friends from school","Download the game"], ["לקנות דברים בלי לשאול","לשחק אחרי שיעורי הבית","לשחק עם חברות מבית הספר","להוריד את המשחק"], 0, "נאמר 'you can't buy anything without asking me'."),
        q("Who can she play with online?", "עם מי היא יכולה לשחק ברשת?", ["Friends she knows from school","Anyone","Only her mom","People from other countries"], ["חברות שהיא מכירה מבית הספר","כל אחד","רק עם אמא","אנשים מארצות אחרות"], 0, "נאמר 'Only with friends you know from school'."),
      ],
    ),
    L(
      "Boy: Which club are you going to join this year? Girl: I'm not sure. Maybe drama or cooking. Boy: I'm going to join the cooking club. On the first day we make pizza! Girl: That sounds fun, but drama is on the same day as my piano lesson. Boy: So come with me to cooking. It's on Tuesday. Girl: Okay, let's do it together.",
      "ילד: לאיזה חוג את הולכת להצטרף השנה? ילדה: אני לא בטוחה. אולי דרמה או בישול. ילד: אני הולך להצטרף לחוג הבישול. ביום הראשון מכינים פיצה! ילדה: נשמע כיף, אבל דרמה באותו יום כמו שיעור הפסנתר שלי. ילד: אז בואי איתי לבישול. זה ביום שלישי. ילדה: בסדר, בוא נעשה את זה ביחד.",
      [
        q("Why can't the girl go to drama?", "למה הילדה לא יכולה ללכת לדרמה?", ["It is on the same day as her piano lesson","It is too expensive","She doesn't like it","It is very far"], ["זה באותו יום כמו שיעור הפסנתר שלה","זה יקר מדי","היא לא אוהבת את זה","זה רחוק מאוד"], 0, "נאמר 'drama is on the same day as my piano lesson'."),
        q("Which day is the cooking club?", "באיזה יום חוג הבישול?", ["Tuesday","Monday","Thursday","Sunday"], ["שלישי","שני","חמישי","ראשון"], 0, "נאמר 'It's on Tuesday'."),
      ],
    ),
    L(
      "Hi, it's Grandma. For the holiday dinner on Monday, please come at seven, not eight, because the little children get tired late at night. I'm making the chicken soup and the fish. Your mother is bringing the desserts. And please bring your guitar, so we can all sing after dinner. There are going to be eighteen of us this year!",
      "היי, זו סבתא. לארוחת החג ביום שני, בבקשה תבואו בשבע, לא בשמונה, כי הילדים הקטנים מתעייפים מאוחר בלילה. אני מכינה את מרק העוף ואת הדג. אמא שלך מביאה את הקינוחים. ובבקשה תביא את הגיטרה שלך, כדי שכולנו נוכל לשיר אחרי הארוחה. השנה אנחנו הולכים להיות שמונה עשר אנשים!",
      [
        q("Why should they come at seven?", "למה הם צריכים לבוא בשבע?", ["The little children get tired late at night","Grandma has to go out at eight","The soup will be cold","The shops close at eight"], ["הילדים הקטנים מתעייפים מאוחר בלילה","סבתא צריכה לצאת בשמונה","המרק יהיה קר","החנויות נסגרות בשמונה"], 0, "נאמר 'because the little children get tired late at night'."),
        q("What is the mother bringing?", "מה האמא מביאה?", ["The desserts","The chicken soup","The fish","A guitar"], ["את הקינוחים","את מרק העוף","את הדג","גיטרה"], 0, "נאמר 'Your mother is bringing the desserts'."),
      ],
    ),
    L(
      "Here is today's money tip. If you shop at the market, go in the last hour before it closes. The people who work there want to go home, so the fruit and vegetables are often much cheaper. Bring your own bags from home, and always look at the fruit before you pay. And make a list, so you do not buy things you do not need.",
      "הנה הטיפ של היום לחיסכון בכסף. אם אתם קונים בשוק, לכו בשעה האחרונה לפני שהוא נסגר. האנשים שעובדים שם רוצים ללכת הביתה, אז הפירות והירקות לעיתים קרובות הרבה יותר זולים. הביאו שקיות משלכם מהבית, ותמיד הסתכלו על הפירות לפני שאתם משלמים. וכתבו רשימה, כדי שלא תקנו דברים שאתם לא צריכים.",
      [
        q("When is a good time to go to the market?", "מתי זה זמן טוב ללכת לשוק?", ["In the last hour before it closes","Early in the morning","At lunchtime","On a rainy day"], ["בשעה האחרונה לפני שהוא נסגר","מוקדם בבוקר","בצהריים","ביום גשום"], 0, "נאמר 'go in the last hour before it closes'."),
        q("Why should you make a list?", "למה כדאי לכתוב רשימה?", ["So you do not buy things you do not need","So you can go faster","Because the shops ask for it","So you remember the prices"], ["כדי לא לקנות דברים שלא צריכים","כדי ללכת מהר יותר","כי החנויות מבקשות","כדי לזכור את המחירים"], 0, "נאמר 'so you do not buy things you do not need'."),
      ],
    ),
    L(
      "This is the traffic report. Tomorrow is the first day of the holiday, and the roads will be very busy. Many families are driving to the north. If you can, leave home before seven in the morning or after eight in the evening. You can also take the train. It is often faster than the car on holidays.",
      "זה דיווח התנועה. מחר הוא היום הראשון של החג, והכבישים יהיו עמוסים מאוד. הרבה משפחות נוסעות צפונה. אם אפשר, צאו מהבית לפני שבע בבוקר או אחרי שמונה בערב. אפשר גם לנסוע ברכבת. היא לעתים קרובות מהירה יותר מהמכונית בימי חג.",
      [
        q("Why will the roads be busy tomorrow?", "למה הכבישים יהיו עמוסים מחר?", ["It is the first day of the holiday","There is road work","There was an accident","It is going to rain"], ["זה היום הראשון של החג","יש עבודות בכביש","הייתה תאונה","עומד לרדת גשם"], 0, "שומעים 'Tomorrow is the first day of the holiday, and the roads will be very busy'."),
        q("What does the report say about the train?", "מה אומר הדיווח על הרכבת?", ["It is often faster than the car","It is closed tomorrow","It is very expensive","It is always late"], ["היא לעתים קרובות מהירה יותר מהמכונית","היא סגורה מחר","היא יקרה מאוד","היא תמיד מאחרת"], 0, "שומעים 'It is often faster than the car on holidays'."),
      ],
    ),
    L(
      "Are you hot and thirsty? Come to Fresh Corner, the new juice bar on Park Street! We make all our juices from fresh fruit and vegetables, with no sugar. Try our orange and carrot juice or our green apple drink. This week, every second juice is half price. We are open every day from eight in the morning until ten at night.",
      "חם לכם ואתם צמאים? בואו לפרש קורנר, בר המיצים החדש ברחוב הפארק! אנחנו מכינים את כל המיצים שלנו מפירות וירקות טריים, בלי סוכר. נסו את מיץ התפוזים והגזר שלנו או את משקה התפוח הירוק. השבוע, כל מיץ שני בחצי מחיר. אנחנו פתוחים כל יום משמונה בבוקר עד עשר בלילה.",
      [
        q("What is special about the juices?", "מה מיוחד במיצים?", ["They have no sugar","They are very cheap","They are hot","They come in big bottles"], ["אין בהם סוכר","הם זולים מאוד","הם חמים","הם בבקבוקים גדולים"], 0, "נאמר 'from fresh fruit and vegetables, with no sugar'."),
        q("What is half price this week?", "מה בחצי מחיר השבוע?", ["Every second juice","All the juices","The first juice","Only the orange juice"], ["כל מיץ שני","כל המיצים","המיץ הראשון","רק מיץ התפוזים"], 0, "נאמר 'every second juice is half price'."),
      ],
    ),
    L(
      "I have been a bus driver for fifteen years. I start at half past five in the morning and drive through the city eight times a day. The hardest part is the traffic in the afternoon. The best part is the people. Many passengers say good morning to me every day, and some children draw pictures for me. I keep them all in my bus.",
      "אני נהג אוטובוס כבר חמש עשרה שנה. אני מתחיל בחמש וחצי בבוקר ונוסע בעיר שמונה פעמים ביום. החלק הכי קשה הוא הפקקים אחר הצהריים. החלק הכי טוב הוא האנשים. הרבה נוסעים אומרים לי בוקר טוב כל יום, וכמה ילדים מציירים לי ציורים. אני שומר את כולם באוטובוס שלי.",
      [
        q("How long has the speaker been a bus driver?", "כמה זמן הדובר נהג אוטובוס?", ["Fifteen years","Five years","Eight years","Fifty years"], ["חמש עשרה שנה","חמש שנים","שמונה שנים","חמישים שנה"], 0, "נאמר 'I have been a bus driver for fifteen years'."),
        q("What is the hardest part of the job?", "מה החלק הכי קשה בעבודה?", ["The traffic in the afternoon","The children","The passengers","The pictures"], ["הפקקים אחר הצהריים","הילדים","הנוסעים","הציורים"], 0, "נאמר 'The hardest part is the traffic in the afternoon'."),
      ],
    ),
    L(
      "Next week each of you will speak to the class for three minutes about an animal. Choose any animal you like, but tell me by Thursday, so two people don't choose the same one. You can show pictures on the board. Speak slowly and look at the class, not at your paper. Good luck!",
      "בשבוע הבא כל אחד מכם ידבר מול הכיתה שלוש דקות על בעל חיים. בחרו כל בעל חיים שאתם אוהבים, אבל תגידו לי עד יום חמישי, כדי ששני אנשים לא יבחרו את אותו אחד. אפשר להראות תמונות על הלוח. דברו לאט ותסתכלו על הכיתה, לא על הדף. בהצלחה!",
      [
        q("How long will each student speak?", "כמה זמן כל תלמיד ידבר?", ["Three minutes","Ten minutes","One hour","One minute"], ["שלוש דקות","עשר דקות","שעה","דקה אחת"], 0, "נאמר 'for three minutes'."),
        q("Why must they tell the teacher by Thursday?", "למה הם צריכים להגיד למורה עד יום חמישי?", ["So two people don't choose the same animal","So the teacher can buy pictures","Because the board is broken","Because Thursday is the test"], ["כדי ששני אנשים לא יבחרו את אותו בעל חיים","כדי שהמורה תקנה תמונות","כי הלוח שבור","כי ביום חמישי יש מבחן"], 0, "נאמר 'so two people don't choose the same one'."),
      ],
    ),
    L(
      "My pet is a bird. She is green and yellow, and she lives in our kitchen. She can say three words: hello, Mom and pizza! Every morning she wakes up the whole family at six. She eats seeds and fruit, and her favorite is apple. When I come home from school, she always says hello to me.",
      "חיית המחמד שלי היא ציפור. היא ירוקה וצהובה, והיא גרה במטבח שלנו. היא יודעת להגיד שלוש מילים: הלו, אמא ופיצה! כל בוקר היא מעירה את כל המשפחה בשש. היא אוכלת זרעים ופירות, והאהוב עליה הוא תפוח. כשאני חוזר מבית הספר, היא תמיד אומרת לי הלו.",
      [
        q("How many words can the bird say?", "כמה מילים הציפור יודעת להגיד?", ["Three","One","Ten","Five"], ["שלוש","אחת","עשר","חמש"], 0, "נאמר 'She can say three words'."),
        q("What is the bird's favorite food?", "מה האוכל האהוב על הציפור?", ["Apple","Pizza","Bread","Banana"], ["תפוח","פיצה","לחם","בננה"], 0, "נאמר 'her favorite is apple'."),
      ],
    ),
    L(
      "This is a message from the town water office. On Tuesday there will be no water in the houses on Oak Street and Palm Street from nine in the morning until two in the afternoon. We are fixing the old water lines under the street. Please keep some water in bottles before Tuesday. We are sorry for the trouble.",
      "זו הודעה ממחלקת המים של העירייה. ביום שלישי לא יהיו מים בבתים ברחוב האלון וברחוב הדקל מתשע בבוקר עד שתיים אחר הצהריים. אנחנו מתקנים את צינורות המים הישנים מתחת לרחוב. בבקשה שמרו קצת מים בבקבוקים לפני יום שלישי. אנחנו מצטערים על הטרחה.",
      [
        q("When will there be no water?", "מתי לא יהיו מים?", ["On Tuesday from nine to two","On Tuesday evening","All day on Monday","On Sunday morning"], ["ביום שלישי מתשע עד שתיים","ביום שלישי בערב","כל היום ביום שני","ביום ראשון בבוקר"], 0, "נאמר 'On Tuesday ... from nine in the morning until two in the afternoon'."),
        q("What should people do before Tuesday?", "מה אנשים צריכים לעשות לפני יום שלישי?", ["Keep some water in bottles","Leave their houses","Call the water office","Buy new bottles"], ["לשמור קצת מים בבקבוקים","לעזוב את הבתים","להתקשר למחלקת המים","לקנות בקבוקים חדשים"], 0, "נאמר 'Please keep some water in bottles'."),
      ],
    ),
    L(
      "Hello, front desk? This is room 204. — Good evening, how can I help you? — There is no hot water in our shower, and the air conditioner is very noisy. — I am very sorry. I can give you a new room on the sixth floor. It is quiet and has a nice view. — Thank you, that is perfect.",
      "הלו, קבלה? כאן חדר 204. — ערב טוב, איך אפשר לעזור? — אין מים חמים במקלחת שלנו, והמזגן רועש מאוד. — אני מאוד מצטער. אני יכול לתת לכם חדר חדש בקומה השישית. הוא שקט ויש בו נוף יפה. — תודה, זה מושלם.",
      [
        q("What is wrong with the shower?", "מה הבעיה עם המקלחת?", ["There is no hot water","It is dirty","It is too small","There is no towel"], ["אין מים חמים","היא מלוכלכת","היא קטנה מדי","אין מגבת"], 0, "שומעים 'There is no hot water in our shower'."),
        q("What does the hotel offer?", "מה המלון מציע?", ["A new room on the sixth floor","Free breakfast","Their money back","A taxi to another hotel"], ["חדר חדש בקומה השישית","ארוחת בוקר חינם","החזר כספי","מונית למלון אחר"], 0, "שומעים 'I can give you a new room on the sixth floor'."),
      ],
    ),
    L(
      "Hello, students. This is a message about the new chess club. It meets every Wednesday in room fourteen, from two to three o'clock. You don't need to know how to play, because our teacher will teach you. Everyone is welcome! In March we will have a competition with other schools. If you want to join, write your name on the list next to the library.",
      "שלום, תלמידים. זו הודעה על מועדון השחמט החדש. הוא נפגש בכל יום רביעי בחדר ארבע עשרה, משתיים עד שלוש. לא צריך לדעת לשחק, כי המורה שלנו ילמד אתכם. כולם מוזמנים! במרץ תהיה לנו תחרות עם בתי ספר אחרים. אם אתם רוצים להצטרף, כתבו את השם שלכם ברשימה ליד הספרייה.",
      [
        q("Where does the chess club meet?", "איפה מועדון השחמט נפגש?", ["In room fourteen","In the library","In room four","In the school hall"], ["בחדר ארבע עשרה","בספרייה","בחדר ארבע","באולם בית הספר"], 0, "נאמר 'in room fourteen'."),
        q("What will happen in March?", "מה יקרה במרץ?", ["A competition with other schools","A school trip","A party","The club will close"], ["תחרות עם בתי ספר אחרים","טיול של בית הספר","מסיבה","המועדון ייסגר"], 0, "נאמר 'In March we will have a competition with other schools'."),
      ],
    ),
    L(
      "Good morning, and welcome to our farm. My grandfather planted these trees sixty years ago, and today we have about five hundred orange and lemon trees. The fruit is ready in winter, and we pick it all by hand. Later you can pick some oranges yourselves and take one bag home. Please don't climb the trees, and stay with your group.",
      "בוקר טוב, וברוכים הבאים לחווה שלנו. סבא שלי שתל את העצים האלה לפני שישים שנה, והיום יש לנו בערך חמש מאות עצי תפוזים ולימונים. הפרי מוכן בחורף, ואנחנו קוטפים את כולו ביד. אחר כך תוכלו לקטוף תפוזים בעצמכם ולקחת שקית אחת הביתה. בבקשה אל תטפסו על העצים, והישארו עם הקבוצה שלכם.",
      [
        q("Who planted the trees?", "מי שתל את העצים?", ["The speaker's grandfather","The speaker's children","The visitors","A school class"], ["סבא של הדובר","הילדים של הדובר","המבקרים","כיתה מבית ספר"], 0, "נאמר 'My grandfather planted these trees sixty years ago'."),
        q("What can the visitors take home?", "מה המבקרים יכולים לקחת הביתה?", ["One bag of oranges","A small tree","Lemon juice","Nothing"], ["שקית אחת של תפוזים","עץ קטן","מיץ לימון","כלום"], 0, "נאמר 'take one bag home'."),
      ],
    ),
    L(
      "Hello, this is the school nurse. Your daughter hurt her knee on the playground during the break. Don't worry, it isn't serious, and she is fine now. I cleaned it and put a small bandage on it. She wants to stay at school, but please look at her knee this evening. If you have questions, call the school office.",
      "שלום, כאן האחות של בית הספר. הבת שלכם נפגעה בברך במגרש המשחקים בהפסקה. אל תדאגו, זה לא רציני, והיא בסדר עכשיו. ניקיתי את הפצע ושמתי עליו פלסטר קטן. היא רוצה להישאר בבית הספר, אבל בבקשה תסתכלו על הברך שלה הערב. אם יש לכם שאלות, התקשרו למזכירות.",
      [
        q("What happened to the girl?", "מה קרה לילדה?", ["She hurt her knee on the playground","She felt sick in class","She lost her bag","She missed the bus"], ["היא נפגעה בברך במגרש המשחקים","היא הרגישה רע בשיעור","היא איבדה את התיק","היא פספסה את האוטובוס"], 0, "נאמר 'Your daughter hurt her knee on the playground'."),
        q("What should the parent do this evening?", "מה ההורה צריך לעשות הערב?", ["Look at the girl's knee","Come to the school","Buy new shoes","Call the teacher"], ["להסתכל על הברך של הילדה","לבוא לבית הספר","לקנות נעליים חדשות","להתקשר למורה"], 0, "נאמר 'please look at her knee this evening'."),
      ],
    ),
    L(
      "Good morning, parents! Today's tip is about chores. Children can help at home from a young age. A four-year-old can put toys back in a box. A seven-year-old can set the table and feed a pet. Older children can wash dishes and make their own bed. Start with small jobs, and always say thank you. Children who help at home feel important.",
      "בוקר טוב, הורים! הטיפ של היום הוא על מטלות בית. ילדים יכולים לעזור בבית מגיל צעיר. ילד בן ארבע יכול להחזיר צעצועים לקופסה. ילד בן שבע יכול לערוך את השולחן ולהאכיל חיית מחמד. ילדים גדולים יותר יכולים לשטוף כלים ולסדר את המיטה שלהם. תתחילו בעבודות קטנות, ותמיד תגידו תודה. ילדים שעוזרים בבית מרגישים חשובים.",
      [
        q("What can a four-year-old do?", "מה ילד בן ארבע יכול לעשות?", ["Put toys back in a box","Wash the dishes","Cook dinner","Feed a pet"], ["להחזיר צעצועים לקופסה","לשטוף כלים","לבשל ארוחת ערב","להאכיל חיית מחמד"], 0, "נאמר 'A four-year-old can put toys back in a box'."),
        q("How do children who help at home feel?", "איך מרגישים ילדים שעוזרים בבית?", ["Important","Tired","Bored","Angry"], ["חשובים","עייפים","משועממים","כועסים"], 0, "נאמר 'Children who help at home feel important'."),
      ],
    ),
    L(
      "Listen, class. Tomorrow we are going to visit the fire station in town. We will walk there together, so wear comfortable shoes. The workers there will show us their big red truck and tell us how to stay safe at home. Please bring a hat and water. We will come back to school before lunch.",
      "תקשיבו, כיתה. מחר אנחנו הולכים לבקר בתחנת הכיבוי בעיר. נלך לשם ביחד ברגל, אז תנעלו נעליים נוחות. העובדים שם יראו לנו את המשאית האדומה הגדולה שלהם ויספרו לנו איך לשמור על עצמנו בבית. בבקשה הביאו כובע ומים. נחזור לבית הספר לפני ארוחת הצהריים.",
      [
        q("How will the class get to the fire station?", "איך הכיתה תגיע לתחנת הכיבוי?", ["They will walk","By bus","By car","By train"], ["הם ילכו ברגל","באוטובוס","במכונית","ברכבת"], 0, "נאמר 'We will walk there together'."),
        q("What must the children bring?", "מה הילדים צריכים להביא?", ["A hat and water","A camera","Lunch and a book","Money"], ["כובע ומים","מצלמה","ארוחת צהריים וספר","כסף"], 0, "נאמר 'Please bring a hat and water'."),
      ],
    ),
    L(
      "Good morning, passengers. Before the check, please take your computer out of your bag and put it in a box. Take off your belt and your jacket. Small bottles of water are not allowed, so please drink them or put them in the garbage. Keep your passport and boarding pass in your hand. Thank you.",
      "בוקר טוב, נוסעים. לפני הבדיקה, נא להוציא את המחשב הנייד מהתיק ולשים אותו בקופסה. הורידו את החגורה ואת המעיל. בקבוקי מים קטנים אסורים, אז נא לשתות אותם או לזרוק אותם לפח. החזיקו את הדרכון ואת כרטיס העלייה למטוס ביד. תודה.",
      [
        q("Where should passengers put their computer?", "איפה הנוסעים צריכים לשים את המחשב?", ["In a box","In their pocket","Under the seat","In the garbage"], ["בקופסה","בכיס","מתחת למושב","בפח"], 0, "שומעים 'take your computer out of your bag and put it in a box'."),
        q("What should passengers keep in their hand?", "מה הנוסעים צריכים להחזיק ביד?", ["Their passport and boarding pass","Their bottle of water","Their belt","Their phone and keys"], ["הדרכון וכרטיס העלייה למטוס","בקבוק המים","החגורה","הטלפון והמפתחות"], 0, "שומעים 'Keep your passport and boarding pass in your hand'."),
      ],
    ),
    L(
      "It's ten o'clock. Time for bed. — But Mom, I'm not tired! Can I watch one more show? — No, you have school tomorrow, and you have to get up at half past six. — Please, just twenty minutes. — No. But you can watch it tomorrow after your homework. Now brush your teeth and turn off the light. — Okay. Good night, Mom.",
      "השעה עשר. הגיע הזמן ללכת לישון. — אבל אמא, אני לא עייף! אפשר לראות עוד תוכנית אחת? — לא, יש לך בית ספר מחר, ואתה צריך לקום בשש וחצי. — בבקשה, רק עשרים דקות. — לא. אבל אתה יכול לראות אותה מחר אחרי שיעורי הבית. עכשיו צחצח שיניים וכבה את האור. — בסדר. לילה טוב, אמא.",
      [
        q("What does the child want to do?", "מה הילד רוצה לעשות?", ["Watch one more show","Play outside","Eat something","Call a friend"], ["לראות עוד תוכנית אחת","לשחק בחוץ","לאכול משהו","להתקשר לחבר"], 0, "נאמר 'Can I watch one more show?'."),
        q("When can the child watch it?", "מתי הילד יכול לראות את זה?", ["Tomorrow after his homework","Tonight","On Saturday morning","Never"], ["מחר אחרי שיעורי הבית","הלילה","בשבת בבוקר","אף פעם"], 0, "נאמר 'you can watch it tomorrow after your homework'."),
      ],
    ),
    L(
      "Do you love animals? Are you looking for a summer job? Our small company is looking for teenagers from age fifteen to walk dogs in our area. You need to work three mornings a week, for about two hours. You must be careful and always on time. To join us, send a message with your name and age before the end of June.",
      "אתם אוהבים בעלי חיים? מחפשים עבודה לקיץ? החברה הקטנה שלנו מחפשת בני נוער מגיל חמש עשרה כדי להוציא כלבים לטיול באזור שלנו. צריך לעבוד שלושה בקרים בשבוע, בערך שעתיים. חייבים להיות זהירים ולהגיע תמיד בזמן. כדי להצטרף אלינו, שלחו הודעה עם השם והגיל שלכם לפני סוף יוני.",
      [
        q("How old must you be?", "בן כמה צריך להיות?", ["At least fifteen","At least ten","Over eighteen","Any age"], ["לפחות בן חמש עשרה","לפחות בן עשר","מעל שמונה עשרה","כל גיל"], 0, "נאמר 'teenagers from age fifteen'."),
        q("What do you need to send?", "מה צריך לשלוח?", ["Your name and age","A photo of your dog","Money","A letter from school"], ["את השם והגיל שלך","תמונה של הכלב שלך","כסף","מכתב מבית הספר"], 0, "נאמר 'send a message with your name and age'."),
      ],
    ),
    L(
      "Last year my grandmother decided to learn to use a computer. She was seventy-five, and she was a little afraid. She went to a class at the library twice a week. Now she sends emails, reads the news online and talks to us on video every Friday. She says you are never too old to learn something new.",
      "בשנה שעברה סבתא שלי החליטה ללמוד להשתמש במחשב. היא הייתה בת שבעים וחמש, והיא פחדה קצת. היא הלכה לשיעור בספרייה פעמיים בשבוע. עכשיו היא שולחת מיילים, קוראת חדשות באינטרנט ומדברת איתנו בווידאו בכל יום שישי. היא אומרת שאף פעם לא מאוחר מדי ללמוד משהו חדש.",
      [
        q("How old was the grandmother when she started?", "בת כמה הייתה הסבתא כשהתחילה?", ["Seventy-five","Fifty","Ninety","Sixty"], ["שבעים וחמש","חמישים","תשעים","שישים"], 0, "נאמר 'She was seventy-five'."),
        q("What does she do every Friday?", "מה היא עושה בכל יום שישי?", ["She talks to the family on video","She goes to her class","She reads books at the library","She bakes a cake"], ["מדברת עם המשפחה בווידאו","הולכת לשיעור","קוראת ספרים בספרייה","אופה עוגה"], 0, "נאמר 'talks to us on video every Friday'."),
      ],
    ),
    L(
      "Hey, it's your cousin. My parents are going away this weekend, so I'm coming to stay at your place from Thursday to Saturday. Your mom said I can sleep in your room. Is that OK with you? I'm bringing my new video game, so we can play together. See you on Thursday after school!",
      "היי, זה בן הדוד שלך. ההורים שלי נוסעים בסוף השבוע, אז אני בא להתארח אצלכם מיום חמישי עד שבת. אמא שלך אמרה שאני יכול לישון בחדר שלך. זה בסדר מבחינתך? אני מביא את משחק הווידאו החדש שלי, כדי שנוכל לשחק ביחד. נתראה ביום חמישי אחרי בית הספר!",
      [
        q("Where will the cousin sleep?", "איפה בן הדוד יישן?", ["In his cousin's room","In the living room","At a hotel","At Grandma's house"], ["בחדר של בן הדוד שלו","בסלון","במלון","בבית של סבתא"], 0, "נאמר 'Your mom said I can sleep in your room'."),
        q("What is the cousin bringing?", "מה בן הדוד מביא?", ["A new video game","A guitar","His dog","A cake"], ["משחק וידאו חדש","גיטרה","את הכלב שלו","עוגה"], 0, "נאמר 'I'm bringing my new video game'."),
      ],
    ),
    L(
      "Woman: Excuse me, how do I get to the post office? Man: It is not far. Go straight down this street and turn left at the bank. Then walk past the pharmacy. The post office is next to the flower shop, on your right. Woman: Is it a long walk? Man: No, about five minutes. Woman: Thank you!",
      "אישה: סליחה, איך מגיעים לסניף הדואר? גבר: זה לא רחוק. לכי ישר ברחוב הזה ופני שמאלה ליד הבנק. אחר כך תעברי את בית המרקחת. סניף הדואר נמצא ליד חנות הפרחים, מצד ימין. אישה: זו הליכה ארוכה? גבר: לא, בערך חמש דקות. אישה: תודה!",
      [
        q("Where is the post office?", "איפה סניף הדואר?", ["Next to the flower shop","Next to the bank","Inside the pharmacy","Behind the school"], ["ליד חנות הפרחים","ליד הבנק","בתוך בית המרקחת","מאחורי בית הספר"], 0, "נאמר 'The post office is next to the flower shop'."),
        q("How long is the walk?", "כמה זמן לוקחת ההליכה?", ["About five minutes","About half an hour","About an hour","About two minutes"], ["בערך חמש דקות","בערך חצי שעה","בערך שעה","בערך שתי דקות"], 0, "נאמר 'about five minutes'."),
      ],
    ),
    L(
      "I would like to rent a small car for three days, please. — Of course. Can I see your driver's license? — Here it is. — Thank you. The car is fifty dollars a day. Please bring it back clean, and fill it with gas before you return it. The car is in the parking lot, number twelve. Here are the keys.",
      "הייתי רוצה לשכור מכונית קטנה לשלושה ימים, בבקשה. — כמובן. אפשר לראות את רישיון הנהיגה שלך? — הנה הוא. — תודה. המכונית עולה חמישים דולר ליום. נא להחזיר אותה נקייה, ולמלא דלק לפני שמחזירים אותה. המכונית נמצאת בחניון, מספר שתים עשרה. הנה המפתחות.",
      [
        q("How long does the man want the car?", "לכמה זמן האיש רוצה את המכונית?", ["Three days","One week","One day","Twelve days"], ["שלושה ימים","שבוע","יום אחד","שנים עשר ימים"], 0, "שומעים 'a small car for three days'."),
        q("How much is the car?", "כמה עולה המכונית?", ["Fifty dollars a day","Twelve dollars a day","Fifty dollars a week","Three dollars an hour"], ["חמישים דולר ליום","שנים עשר דולר ליום","חמישים דולר לשבוע","שלושה דולר לשעה"], 0, "שומעים 'The car is fifty dollars a day'."),
      ],
    ),
    L(
      "Attention, please. This Friday morning there will be a bike race in the city. Many roads in the center will be closed from six until eleven. Buses will not go on Main Street during that time. If you want to watch, the best place is the park near the river. Everyone can ride, and there is a short race for children at ten.",
      "שימו לב, בבקשה. ביום שישי הקרוב בבוקר יהיה מרוץ אופניים בעיר. הרבה כבישים במרכז ייסגרו משש עד אחת עשרה. אוטובוסים לא ייסעו ברחוב הראשי בזמן הזה. אם אתם רוצים לצפות, המקום הכי טוב הוא הפארק ליד הנהר. כולם יכולים לרכוב, ויש מרוץ קצר לילדים בעשר.",
      [
        q("When will the roads be closed?", "מתי הכבישים ייסגרו?", ["From six until eleven","All day","From ten until twelve","On Saturday"], ["משש עד אחת עשרה","כל היום","מעשר עד שתים עשרה","בשבת"], 0, "נאמר 'closed from six until eleven'."),
        q("Where is the best place to watch?", "מה המקום הכי טוב לצפות?", ["The park near the river","Main Street","The bus station","The beach"], ["הפארק ליד הנהר","הרחוב הראשי","תחנת האוטובוס","החוף"], 0, "נאמר 'the best place is the park near the river'."),
      ],
    ),
    L(
      "Mom: Do you have everything for the beach? Son: A towel, my swimsuit and a ball. Mom: What about a hat and sunscreen? Son: I don't need a hat, it's only for two hours. Mom: The sun is very strong between twelve and four. Take the hat, and put on more cream after you swim. Son: OK, OK. Can I buy ice cream there? Mom: Yes, if you drink water first.",
      "אמא: יש לך הכול בשביל הים? הבן: מגבת, בגד ים וכדור. אמא: ומה עם כובע וקרם הגנה? הבן: אני לא צריך כובע, זה רק לשעתיים. אמא: השמש חזקה מאוד בין שתים עשרה לארבע. קח את הכובע, ושים עוד קרם אחרי שאתה שוחה. הבן: בסדר, בסדר. אפשר לקנות שם גלידה? אמא: כן, אם תשתה מים קודם.",
      [
        q("When is the sun very strong?", "מתי השמש חזקה מאוד?", ["Between twelve and four","In the early morning","After six","At night"], ["בין שתים עשרה לארבע","מוקדם בבוקר","אחרי שש","בלילה"], 0, "נאמר 'between twelve and four'."),
        q("What must the son do before he buys ice cream?", "מה הבן צריך לעשות לפני שהוא קונה גלידה?", ["Drink water","Go home","Wash the towel","Call his mom"], ["לשתות מים","ללכת הביתה","לכבס את המגבת","להתקשר לאמא שלו"], 0, "נאמר 'Yes, if you drink water first'."),
      ],
    ),
    L(
      "Good morning, students. From next Sunday there is a new rule about phones. You can bring your phone to school, but it must stay off and in your bag during lessons and breaks. If a teacher sees your phone, the teacher will keep it until the end of the day. If you need to call home, you can use the phone in the office.",
      "בוקר טוב, תלמידים. מיום ראשון הבא יש כלל חדש לגבי טלפונים. מותר להביא את הטלפון לבית הספר, אבל הוא חייב להיות כבוי ובתיק בזמן השיעורים וההפסקות. אם מורה רואה את הטלפון שלכם, המורה ישמור אותו עד סוף היום. אם אתם צריכים להתקשר הביתה, אפשר להשתמש בטלפון במזכירות.",
      [
        q("When does the new rule start?", "מתי הכלל החדש מתחיל?", ["Next Sunday","Today","Next month","After the holiday"], ["ביום ראשון הבא","היום","בחודש הבא","אחרי החג"], 0, "נאמר 'From next Sunday there is a new rule'."),
        q("How can students call home?", "איך תלמידים יכולים להתקשר הביתה?", ["With the phone in the office","With their own phone in the break","With a teacher's phone in class","They can't call home"], ["בטלפון שבמזכירות","בטלפון שלהם בהפסקה","בטלפון של מורה בשיעור","אי אפשר להתקשר הביתה"], 0, "נאמר 'you can use the phone in the office'."),
      ],
    ),
    L(
      "Hi, it's Dad. The washing machine is broken again, and there's water all over the bathroom floor. A man is coming to fix it tomorrow between eight and twelve. I have an important meeting, so can you stay home in the morning? Your school starts at ten tomorrow anyway. Please open the door for him and show him the bathroom.",
      "היי, זה אבא. מכונת הכביסה שוב מקולקלת, ויש מים על כל רצפת האמבטיה. מחר יבוא איש לתקן אותה בין שמונה לשתים עשרה. יש לי פגישה חשובה, אז אתה יכול להישאר בבית בבוקר? בית הספר שלך מתחיל מחר בעשר בכל מקרה. בבקשה תפתח לו את הדלת ותראה לו את האמבטיה.",
      [
        q("When is the man coming?", "מתי האיש בא?", ["Tomorrow between eight and twelve","Today at ten","Tomorrow evening","Next week"], ["מחר בין שמונה לשתים עשרה","היום בעשר","מחר בערב","בשבוע הבא"], 0, "נאמר 'tomorrow between eight and twelve'."),
        q("Why can the child stay home in the morning?", "למה הילד יכול להישאר בבית בבוקר?", ["School starts at ten tomorrow","There is no school tomorrow","The child is sick","Dad is at home too"], ["בית הספר מתחיל מחר בעשר","אין מחר בית ספר","הילד חולה","גם אבא בבית"], 0, "נאמר 'Your school starts at ten tomorrow anyway'."),
      ],
    ),
    L(
      "Hello, everyone. Our center has new evening classes this year. On Mondays there is a cooking class, and on Wednesdays you can learn to paint. There is also a computer class for older people on Sunday mornings. Each class costs thirty shekels. You can sign up at the center or on our website.",
      "שלום לכולם. במתנ״ס יש השנה חוגי ערב חדשים. בימי שני יש חוג בישול, ובימי רביעי אפשר ללמוד לצייר. יש גם חוג מחשבים לאנשים מבוגרים בימי ראשון בבוקר. כל שיעור עולה שלושים שקלים. אפשר להירשם במתנ״ס או באתר שלנו.",
      [
        q("What can you learn on Wednesdays?", "מה אפשר ללמוד בימי רביעי?", ["To paint","To cook","To use a computer","To dance"], ["לצייר","לבשל","להשתמש במחשב","לרקוד"], 0, "נאמר 'on Wednesdays you can learn to paint'."),
        q("How much does each class cost?", "כמה עולה כל שיעור?", ["Thirty shekels","Thirteen shekels","Three shekels","It is free"], ["שלושים שקלים","שלושה עשר שקלים","שלושה שקלים","זה בחינם"], 0, "נאמר 'Each class costs thirty shekels'."),
      ],
    ),
    L(
      "Good news for people who ride bikes in our city. This month the city opened a new bike path from the university to the beach. It is six kilometers long, and cars cannot use it. There are lights along the path, so it is safe at night too. Next year the city plans to build two more paths.",
      "חדשות טובות לאנשים שרוכבים על אופניים בעיר שלנו. החודש העירייה פתחה שביל אופניים חדש מהאוניברסיטה לחוף. הוא באורך שישה קילומטרים, ומכוניות לא יכולות לנסוע בו. יש פנסים לאורך השביל, כך שהוא בטוח גם בלילה. בשנה הבאה העירייה מתכננת לבנות עוד שני שבילים.",
      [
        q("Where does the new bike path go?", "לאן מוביל שביל האופניים החדש?", ["From the university to the beach","From the station to the park","Around the city center","From the school to the mall"], ["מהאוניברסיטה לחוף","מהתחנה לפארק","מסביב למרכז העיר","מבית הספר לקניון"], 0, "שומעים 'from the university to the beach'."),
        q("Why is the path safe at night?", "למה השביל בטוח בלילה?", ["There are lights along the path","Police are there","It is very short","It is closed at night"], ["יש פנסים לאורך השביל","יש שם שוטרים","הוא קצר מאוד","הוא סגור בלילה"], 0, "שומעים 'There are lights along the path, so it is safe at night too'."),
      ],
    ),
    L(
      "Class, please listen. Next Monday is our healthy food day. Everyone has to bring one healthy dish from home, like a salad, fruit or brown bread. Please don't bring cake, candy or sweet drinks. We will put all the food on one big table and eat together at ten. Write the name of your dish on a small card.",
      "כיתה, בבקשה תקשיבו. ביום שני הבא יש לנו יום אוכל בריא. כל אחד צריך להביא מנה בריאה אחת מהבית, כמו סלט, פירות או לחם מלא. בבקשה אל תביאו עוגה, ממתקים או משקאות מתוקים. נשים את כל האוכל על שולחן גדול אחד ונאכל יחד בעשר. כתבו את שם המנה שלכם על כרטיס קטן.",
      [
        q("What must students not bring?", "מה אסור לתלמידים להביא?", ["Cake and candy","A salad","Fruit","Brown bread"], ["עוגה וממתקים","סלט","פירות","לחם מלא"], 0, "נאמר 'Please don't bring cake, candy or sweet drinks'."),
        q("When will they eat together?", "מתי הם יאכלו יחד?", ["At ten","At twelve","At nine","At one"], ["בעשר","בשתים עשרה","בתשע","באחת"], 0, "נאמר 'eat together at ten'."),
      ],
    ),
    L(
      "Good morning, and welcome to the spring festival in City Park! The flower show is next to the lake, and it is open until four. At eleven there is a free music show on the big stage. Children can plant flowers in small pots and take them home. Please put your garbage in the green boxes, and remember to drink water. It is going to be warm today.",
      "בוקר טוב, וברוכים הבאים לפסטיבל האביב בפארק העירוני! תערוכת הפרחים נמצאת ליד האגם, והיא פתוחה עד ארבע. באחת עשרה יש מופע מוזיקה בחינם על הבמה הגדולה. ילדים יכולים לשתול פרחים בעציצים קטנים ולקחת אותם הביתה. בבקשה זרקו את הזבל לפחים הירוקים, וזכרו לשתות מים. היום יהיה חם.",
      [
        q("Where is the flower show?", "איפה תערוכת הפרחים?", ["Next to the lake","On the big stage","Near the gate","In the café"], ["ליד האגם","על הבמה הגדולה","ליד השער","בבית הקפה"], 0, "נאמר 'The flower show is next to the lake'."),
        q("What can children take home?", "מה ילדים יכולים לקחת הביתה?", ["Flowers in small pots","A free ticket","A green box","A music show"], ["פרחים בעציצים קטנים","כרטיס בחינם","פח ירוק","מופע מוזיקה"], 0, "נאמר 'plant flowers in small pots and take them home'."),
      ],
    ),
    L(
      "Girl: Excuse me, can I give you my work on Monday and not today? Teacher: Why? What happened? Girl: My computer broke yesterday, and I lost half of my work. Teacher: Oh, I'm sorry. Okay, you can bring it on Monday. But next time, please keep your work in two places. Girl: Thank you, I will!",
      "ילדה: סליחה, אפשר לתת לך את העבודה שלי ביום שני ולא היום? מורה: למה? מה קרה? ילדה: המחשב שלי התקלקל אתמול, ואיבדתי חצי מהעבודה. מורה: אוי, אני מצטערת. בסדר, את יכולה להביא אותה ביום שני. אבל בפעם הבאה, בבקשה שמרי את העבודה בשני מקומות. ילדה: תודה, אני אעשה את זה!",
      [
        q("Why is the girl's work late?", "למה הילדה מגישה את העבודה באיחור?", ["Her computer broke","She was sick","She forgot about it","Her dog ate it"], ["המחשב שלה התקלקל","היא הייתה חולה","היא שכחה ממנה","הכלב שלה אכל אותה"], 0, "נאמר 'My computer broke yesterday'."),
        q("What does the teacher tell her to do next time?", "מה המורה אומרת לה לעשות בפעם הבאה?", ["Keep her work in two places","Start a month earlier","Write by hand","Ask a friend for help"], ["לשמור את העבודה בשני מקומות","להתחיל חודש מוקדם יותר","לכתוב בכתב יד","לבקש עזרה מחבר"], 0, "נאמר 'please keep your work in two places'."),
      ],
    ),
    L(
      "When I was a little girl, we lived in a small house with my grandparents, my parents and six children. For the holidays, my mother and grandmother cooked for two days. We didn't have a fridge, so we kept the food in a cold room. The neighbors came to eat with us, and we sang until late at night. I still remember the smell of that kitchen.",
      "כשהייתי ילדה קטנה, גרנו בבית קטן עם סבא וסבתא שלי, ההורים שלי ושישה ילדים. לקראת החגים, אמא שלי וסבתא שלי בישלו יומיים. לא היה לנו מקרר, אז שמרנו את האוכל בחדר קר. השכנים באו לאכול איתנו, ושרנו עד מאוחר בלילה. אני עדיין זוכרת את הריח של המטבח ההוא.",
      [
        q("How many children were in the family?", "כמה ילדים היו במשפחה?", ["Six","Two","Four","Ten"], ["שישה","שניים","ארבעה","עשרה"], 0, "נאמר 'my parents and six children'."),
        q("Where did they keep the food?", "איפה הם שמרו את האוכל?", ["In a cold room","In the fridge","At the neighbors' house","In the garden"], ["בחדר קר","במקרר","בבית של השכנים","בגינה"], 0, "נאמר 'we kept the food in a cold room'."),
      ],
    ),
    L(
      "Man: Hello, I left my black bag on bus number eighteen this morning. Woman: What time was that? Man: About half past eight. There is a computer and a lunch box in it. Woman: Let me look. Yes, a driver brought one in an hour ago. Can you tell me the color of the lunch box? Man: It is orange. Woman: Then this is yours!",
      "גבר: שלום, שכחתי את התיק השחור שלי באוטובוס מספר שמונה עשרה הבוקר. אישה: באיזו שעה זה היה? גבר: בערך בשמונה וחצי. יש בו מחשב וקופסת אוכל. אישה: רגע, אני אבדוק. כן, נהג הביא תיק לפני שעה. אתה יכול להגיד לי את הצבע של קופסת האוכל? גבר: היא כתומה. אישה: אז זה שלך!",
      [
        q("What is in the bag?", "מה יש בתיק?", ["A computer and a lunch box","Books and a phone","Clothes and shoes","A camera"], ["מחשב וקופסת אוכל","ספרים וטלפון","בגדים ונעליים","מצלמה"], 0, "נאמר 'There is a computer and a lunch box in it'."),
        q("Who brought the bag to the office?", "מי הביא את התיק למשרד?", ["A bus driver","A passenger","The man's friend","A police officer"], ["נהג אוטובוס","נוסע","החבר של הגבר","שוטר"], 0, "נאמר 'a driver brought one in an hour ago'."),
      ],
    ),
    L(
      "My favorite way to travel is by train. On a bus I feel sick when I read, but on a train I can read or sleep. I can also walk around and buy a drink. Last year I went by train from my town to the capital, and it took only one hour. In the car with my parents, it usually takes two.",
      "הדרך האהובה עליי לנסוע היא ברכבת. באוטובוס אני מרגיש לא טוב כשאני קורא, אבל ברכבת אני יכול לקרוא או לישון. אני יכול גם להסתובב ולקנות משהו לשתות. בשנה שעברה נסעתי ברכבת מהעיר שלי לבירה, וזה לקח רק שעה. במכונית עם ההורים שלי, זה בדרך כלל לוקח שעתיים.",
      [
        q("What happens when the speaker reads on a bus?", "מה קורה כשהדובר קורא באוטובוס?", ["He feels sick","He falls asleep","He misses his stop","He feels happy"], ["הוא מרגיש לא טוב","הוא נרדם","הוא מפספס את התחנה שלו","הוא מרגיש שמח"], 0, "שומעים 'On a bus I feel sick when I read'."),
        q("How long did the train trip to the capital take?", "כמה זמן לקחה הנסיעה ברכבת לבירה?", ["One hour","Two hours","Thirty minutes","Three hours"], ["שעה אחת","שעתיים","שלושים דקות","שלוש שעות"], 0, "שומעים 'it took only one hour'."),
      ],
    ),
    L(
      "Hi, it's me. I'm calling about my birthday dinner on Thursday. We're going to an Italian restaurant near the beach. The table is for half past seven, for eight people. Don't eat too much before, because the pizzas there are really big! If you can't come, please send me a message by Tuesday so I can tell the restaurant. See you!",
      "היי, זה אני. אני מתקשר בקשר לארוחת יום ההולדת שלי ביום חמישי. אנחנו הולכים למסעדה איטלקית ליד החוף. השולחן לשבע וחצי, לשמונה אנשים. אל תאכלו יותר מדי לפני, כי הפיצות שם ממש גדולות! אם אתם לא יכולים לבוא, בבקשה שלחו לי הודעה עד יום שלישי כדי שאוכל להגיד למסעדה. נתראה!",
      [
        q("What time is the table for?", "לאיזו שעה השולחן?", ["Half past seven","Seven o'clock","Eight o'clock","Half past eight"], ["שבע וחצי","שבע","שמונה","שמונה וחצי"], 0, "נאמר 'The table is for half past seven'."),
        q("What should friends do if they can't come?", "מה החברים צריכים לעשות אם הם לא יכולים לבוא?", ["Send a message by Tuesday","Call on Thursday","Bring a gift","Go to the beach"], ["לשלוח הודעה עד יום שלישי","להתקשר ביום חמישי","להביא מתנה","ללכת לחוף"], 0, "נאמר 'send me a message by Tuesday'."),
      ],
    ),
    L(
      "My favorite time of year is winter. Most people here love summer and the beach, but I don't like the heat. In winter I can wear my big sweater, drink hot chocolate, and read under a blanket. When it rains, I sit by the window and listen. And once every few years it snows in our city. That is the best day of all.",
      "העונה האהובה עליי היא החורף. רוב האנשים כאן אוהבים את הקיץ ואת הים, אבל אני לא אוהב את החום. בחורף אני יכול ללבוש את הסוודר הגדול שלי, לשתות שוקו חם ולקרוא מתחת לשמיכה. כשיורד גשם, אני יושב ליד החלון ומקשיב. ופעם בכמה שנים יורד שלג בעיר שלנו. זה היום הכי טוב מכולם.",
      [
        q("What is the speaker's favorite time of year?", "מה העונה האהובה על הדובר?", ["Winter","Summer","Spring","Autumn"], ["חורף","קיץ","אביב","סתיו"], 0, "נאמר 'My favorite time of year is winter'."),
        q("What does the speaker do when it rains?", "מה הדובר עושה כשיורד גשם?", ["Sits by the window and listens","Goes to the beach","Rides a bike","Plays soccer outside"], ["יושב ליד החלון ומקשיב","הולך לים","רוכב על אופניים","משחק כדורגל בחוץ"], 0, "נאמר 'When it rains, I sit by the window and listen'."),
      ],
    ),
    L(
      "Okay, class, we are almost at the beach. Before you get off the bus, listen carefully. You can swim only in the area near the teachers, and only with your group. Put on sunscreen and drink a lot of water. We will eat lunch together at twelve under the big umbrellas. The bus goes back to school at three, so don't be late.",
      "טוב, ילדים, אנחנו כמעט בים. לפני שאתם יורדים מהאוטובוס, תקשיבו טוב. מותר לשחות רק באזור שליד המורים, ורק עם הקבוצה שלכם. מרחו קרם הגנה ושתו הרבה מים. נאכל ארוחת צהריים ביחד בשתים עשרה מתחת לשמשיות הגדולות. האוטובוס חוזר לבית הספר בשלוש, אז אל תאחרו.",
      [
        q("Where can the students swim?", "איפה התלמידים יכולים לשחות?", ["Only in the area near the teachers","Anywhere they want","In the school pool","They cannot swim today"], ["רק באזור שליד המורים","בכל מקום שהם רוצים","בבריכה של בית הספר","היום אסור לשחות"], 0, "נאמר 'You can swim only in the area near the teachers'."),
        q("When does the bus go back to school?", "מתי האוטובוס חוזר לבית הספר?", ["At three","At twelve","At five","At one"], ["בשלוש","בשתים עשרה","בחמש","באחת"], 0, "נאמר 'The bus goes back to school at three'."),
      ],
    ),
    L(
      "Girl: Dad's birthday is on Friday. What should we buy him? Boy: Maybe a new shirt? Girl: He has too many shirts. What about a cookbook? He loves to cook. Boy: Good idea! He always makes the same three dishes. Girl: OK, let's go to the bookstore after school today. I have some money. Do you? Boy: Yes, a little.",
      "ילדה: יום ההולדת של אבא ביום שישי. מה כדאי לנו לקנות לו? ילד: אולי חולצה חדשה? ילדה: יש לו יותר מדי חולצות. מה דעתך על ספר בישול? הוא אוהב לבשל. ילד: רעיון טוב! הוא תמיד מכין את אותן שלוש מנות. ילדה: בסדר, בוא נלך לחנות הספרים אחרי בית הספר היום. יש לי קצת כסף. ולך? ילד: כן, קצת.",
      [
        q("When is Dad's birthday?", "מתי יום ההולדת של אבא?", ["On Friday","Today","On Sunday","Next month"], ["ביום שישי","היום","ביום ראשון","בחודש הבא"], 0, "נאמר 'Dad's birthday is on Friday'."),
        q("What are they going to buy?", "מה הם הולכים לקנות?", ["A cookbook","A new shirt","A cake","A guitar"], ["ספר בישול","חולצה חדשה","עוגה","גיטרה"], 0, "נאמר 'What about a cookbook? ... Good idea!'."),
      ],
    ),
    L(
      "Good evening, neighbors, and welcome to our street party! Thank you all for coming. The food is on the long tables, and every family brought something, so please try everything. At seven, there will be a short show by the children of building number six. Later we will have music and dancing. Please take your garbage home at the end.",
      "ערב טוב, שכנים, וברוכים הבאים למסיבת הרחוב שלנו! תודה לכולכם שבאתם. האוכל על השולחנות הארוכים, וכל משפחה הביאה משהו, אז בבקשה טעמו הכול. בשבע תהיה הופעה קצרה של הילדים מבניין מספר שש. אחר כך יהיו מוזיקה וריקודים. בבקשה קחו את הזבל שלכם הביתה בסוף.",
      [
        q("Who brought the food?", "מי הביא את האוכל?", ["Every family","A restaurant","The town hall","Only the children"], ["כל משפחה","מסעדה","העירייה","רק הילדים"], 0, "נאמר 'every family brought something'."),
        q("What will happen at seven?", "מה יקרה בשבע?", ["A short show by the children","The party will end","Dinner will start","A movie"], ["הופעה קצרה של הילדים","המסיבה תיגמר","ארוחת הערב תתחיל","סרט"], 0, "נאמר 'At seven, there will be a short show by the children'."),
      ],
    ),
    L(
      "Hi sweetie, it's Grandma. I'm so happy you're coming on Friday. Here is how to get to my house. Take bus number seven from the station and get off at the post office. Then turn left and walk up the hill. My house is the yellow one at the end of the street. I will make your favorite cake!",
      "היי מתוקה, זאת סבתא. אני כל כך שמחה שאת באה ביום שישי. הנה איך מגיעים לבית שלי. קחי את אוטובוס מספר שבע מהתחנה ורדי ליד הדואר. אחר כך תפני שמאלה ותעלי במעלה הגבעה. הבית שלי הוא הצהוב בסוף הרחוב. אני אכין את העוגה האהובה עלייך!",
      [
        q("Where should the girl get off the bus?", "איפה הילדה צריכה לרדת מהאוטובוס?", ["At the post office","At the station","At the top of the hill","At the school"], ["ליד הדואר","בתחנה","בראש הגבעה","ליד בית הספר"], 0, "שומעים 'get off at the post office'."),
        q("What does Grandma's house look like?", "איך נראה הבית של סבתא?", ["It is yellow, at the end of the street","It is white, near the station","It is red, on the hill","It is blue, next to the post office"], ["הוא צהוב, בסוף הרחוב","הוא לבן, ליד התחנה","הוא אדום, על הגבעה","הוא כחול, ליד הדואר"], 0, "שומעים 'My house is the yellow one at the end of the street'."),
      ],
    ),
    L(
      "Do you feel nervous before a test? Here is a simple idea. Sit down and close your eyes. Breathe in slowly for four seconds, wait for four seconds, and breathe out for four seconds. Do this five times. Your heart will slow down, and you will feel calmer. You can do it anywhere, even in class, and nobody will know.",
      "אתם מרגישים לחוצים לפני מבחן? הנה רעיון פשוט. שבו ועצמו עיניים. נשמו פנימה לאט ארבע שניות, חכו ארבע שניות, ונשפו החוצה ארבע שניות. עשו את זה חמש פעמים. הלב שלכם יאט, ותרגישו רגועים יותר. אפשר לעשות את זה בכל מקום, אפילו בכיתה, ואף אחד לא יידע.",
      [
        q("How many times should you do it?", "כמה פעמים צריך לעשות את זה?", ["Five times","Four times","Ten times","Once"], ["חמש פעמים","ארבע פעמים","עשר פעמים","פעם אחת"], 0, "נאמר 'Do this five times'."),
        q("Where can you do it?", "איפה אפשר לעשות את זה?", ["Anywhere, even in class","Only at home","Only in bed","Only outside"], ["בכל מקום, אפילו בכיתה","רק בבית","רק במיטה","רק בחוץ"], 0, "נאמר 'You can do it anywhere, even in class'."),
      ],
    ),
    L(
      "Hi, it's Grandma. Thank you for helping me choose my new phone. I can call people now, and I can read messages, but I don't know how to send photos. I want to send everyone pictures of my garden! Can you come on Thursday after school and show me again? I will make your favorite pasta.",
      "היי, זאת סבתא. תודה שעזרת לי לבחור את הטלפון החדש שלי. עכשיו אני יכולה להתקשר לאנשים, ואני יכולה לקרוא הודעות, אבל אני לא יודעת איך לשלוח תמונות. אני רוצה לשלוח לכולם תמונות של הגינה שלי! אתה יכול לבוא ביום חמישי אחרי בית הספר ולהראות לי שוב? אכין לך את הפסטה שאתה הכי אוהב.",
      [
        q("What can't Grandma do with her phone?", "מה סבתא לא יודעת לעשות בטלפון שלה?", ["Send photos","Call people","Read messages","Turn it on"], ["לשלוח תמונות","להתקשר לאנשים","לקרוא הודעות","להדליק אותו"], 0, "נאמר 'I don't know how to send photos'."),
        q("When does Grandma want a visit?", "מתי סבתא רוצה ביקור?", ["On Thursday after school","On Saturday morning","Tonight","On Sunday evening"], ["ביום חמישי אחרי בית הספר","בשבת בבוקר","הלילה","ביום ראשון בערב"], 0, "נאמר 'Can you come on Thursday after school'."),
      ],
    ),
    L(
      "Good morning, students. This is your principal. Next Thursday the whole school is going to see a play at the city theater. The buses will leave at half past eight, so please come to school on time. The play is about two hours long, and we will be back at school by one o'clock. Please bring water and a small snack. Your parents must sign the form by Monday.",
      "בוקר טוב, תלמידים. מדברת המנהלת. ביום חמישי הבא כל בית הספר הולך לראות הצגה בתיאטרון העירוני. האוטובוסים ייצאו בשמונה וחצי, אז בבקשה תגיעו לבית הספר בזמן. ההצגה נמשכת בערך שעתיים, ונחזור לבית הספר עד השעה אחת. בבקשה הביאו מים וחטיף קטן. ההורים שלכם צריכים לחתום על הטופס עד יום שני.",
      [
        q("When will the buses leave?", "מתי ייצאו האוטובוסים?", ["At half past eight","At eight o'clock","At one o'clock","At half past nine"], ["בשמונה וחצי","בשמונה בדיוק","באחת","בתשע וחצי"], 0, "נאמר 'The buses will leave at half past eight'."),
        q("What must the parents do by Monday?", "מה ההורים צריכים לעשות עד יום שני?", ["Sign the form","Pay for the bus","Call the teacher","Come to the school"], ["לחתום על הטופס","לשלם על האוטובוס","להתקשר למורה","לבוא לבית הספר"], 0, "נאמר 'Your parents must sign the form by Monday'."),
      ],
    ),
    L(
      "Hi, it's Mom. I'm still at work, and I'll be home late tonight, at about eight. Can you do a few things for me? Please feed the cat, and give some water to the plants on the balcony. There's soup in the fridge for dinner. You only need to make it hot. And please don't forget your homework. Thanks, sweetie. See you later.",
      "היי, זאת אמא. אני עדיין בעבודה, ואחזור הביתה מאוחר הערב, בערך בשמונה. אתה יכול לעשות בשבילי כמה דברים? בבקשה תאכיל את החתול, ותשקה את העציצים במרפסת. יש מרק במקרר לארוחת ערב. צריך רק לחמם אותו. ובבקשה אל תשכח את שיעורי הבית. תודה, מתוק. נתראה אחר כך.",
      [
        q("What time will Mom be home?", "מתי אמא תחזור הביתה?", ["At about eight","At about six","At about ten","At noon"], ["בערך בשמונה","בערך בשש","בערך בעשר","בצהריים"], 0, "נאמר 'I'll be home late tonight, at about eight'."),
        q("What is there for dinner?", "מה יש לארוחת ערב?", ["Soup","Pizza","Chicken","Pasta"], ["מרק","פיצה","עוף","פסטה"], 0, "נאמר 'There's soup in the fridge for dinner'."),
      ],
    ),
    L(
      "Thank you for calling City Bank. Our office on Main Street is open from Sunday to Thursday, from half past eight to two o'clock. On Friday we are closed. If you lost your card, please press one. If you want to speak to a worker, please press two and wait. You can also do most things on our website at any time.",
      "תודה שהתקשרתם לבנק העירוני. הסניף שלנו ברחוב הראשי פתוח מיום ראשון עד יום חמישי, משמונה וחצי עד שתיים. ביום שישי אנחנו סגורים. אם איבדתם את הכרטיס, הקישו אחת. אם אתם רוצים לדבר עם עובד, הקישו שתיים וחכו. אפשר גם לעשות את רוב הדברים באתר שלנו בכל שעה.",
      [
        q("On which day is the bank office closed?", "באיזה יום הסניף סגור?", ["Friday","Sunday","Monday","Thursday"], ["שישי","ראשון","שני","חמישי"], 0, "נאמר 'On Friday we are closed'."),
        q("What should you press if you lost your card?", "על מה צריך להקיש אם איבדת את הכרטיס?", ["One","Two","Three","Zero"], ["אחת","שתיים","שלוש","אפס"], 0, "נאמר 'If you lost your card, please press one'."),
      ],
    ),
    L(
      "Good afternoon, everyone. We have just landed in Rome. The time here is now three o'clock, one hour earlier than at home. Please stay in your seats until the plane stops. Don't forget to take your bags and your phones with you. Your suitcases will arrive at belt number six. Thank you for flying with us, and have a great vacation.",
      "צהריים טובים לכולם. נחתנו עכשיו ברומא. השעה כאן עכשיו שלוש, שעה אחת מוקדם יותר מאשר בבית. בבקשה הישארו במקומות שלכם עד שהמטוס עוצר. אל תשכחו לקחת איתכם את התיקים והטלפונים. המזוודות שלכם יגיעו למסוע מספר שש. תודה שטסתם איתנו, וחופשה נהדרת.",
      [
        q("Where can the passengers get their suitcases?", "איפה הנוסעים יכולים לקבל את המזוודות שלהם?", ["At belt number six","At gate number six","At belt number three","At the information desk"], ["במסוע מספר שש","בשער מספר שש","במסוע מספר שלוש","בדלפק המידע"], 0, "נאמר 'Your suitcases will arrive at belt number six'."),
        q("What time is it in Rome now?", "מה השעה עכשיו ברומא?", ["Three o'clock","Four o'clock","Two o'clock","Six o'clock"], ["שלוש","ארבע","שתיים","שש"], 0, "נאמר 'The time here is now three o'clock'."),
      ],
    ),
    L(
      "And now, our health tip for today. Many people sit for many hours every day, at a desk, in a car or in front of the TV. This is not good for your back. Try to stand up and walk for a few minutes every hour. When you talk on the phone, you can walk around the room. And when you can, take the stairs, not the elevator. Small changes can help a lot.",
      "ועכשיו, טיפ הבריאות שלנו להיום. הרבה אנשים יושבים שעות רבות בכל יום, ליד שולחן, במכונית או מול הטלוויזיה. זה לא טוב לגב. נסו לקום וללכת כמה דקות כל שעה. כשאתם מדברים בטלפון, אפשר להסתובב בחדר. וכשאפשר, עלו במדרגות, לא במעלית. שינויים קטנים יכולים לעזור הרבה.",
      [
        q("How often should you stand up and walk?", "באיזו תדירות כדאי לקום וללכת?", ["Every hour","Once a day","Once a week","Every ten hours"], ["כל שעה","פעם ביום","פעם בשבוע","כל עשר שעות"], 0, "נאמר 'stand up and walk for a few minutes every hour'."),
        q("What should you take, not the elevator?", "במה כדאי להשתמש במקום במעלית?", ["The stairs","A bus","A taxi","A bike"], ["במדרגות","באוטובוס","במונית","באופניים"], 0, "נאמר 'take the stairs, not the elevator'."),
      ],
    ),
    L(
      "Hello, and welcome to Sky Time on our radio. Tonight is a good night to look up. After nine o'clock you can see the moon, and very close to it there is a bright star. Well, it isn't really a star: it's a planet! You don't need anything special to see it. Just go outside, away from the city lights, and look to the east.",
      "שלום, וברוכים הבאים ל״זמן שמיים״ ברדיו שלנו. הלילה הוא לילה טוב להסתכל למעלה. אחרי תשע אפשר לראות את הירח, וקרוב מאוד אליו יש כוכב בהיר. טוב, זה לא באמת כוכב: זה כוכב לכת! לא צריך שום דבר מיוחד כדי לראות אותו. פשוט צאו החוצה, רחוק מהאורות של העיר, והסתכלו מזרחה.",
      [
        q("What is the bright thing next to the moon?", "מה הדבר הבהיר שליד הירח?", ["A planet","An airplane","A cloud","A city light"], ["כוכב לכת","מטוס","ענן","אור של העיר"], 0, "נאמר 'it isn't really a star: it's a planet'."),
        q("Where should you go to see it?", "לאן כדאי ללכת כדי לראות אותו?", ["Away from the city lights","To the city center","Into a big shop","Under a tree"], ["רחוק מהאורות של העיר","למרכז העיר","לתוך חנות גדולה","מתחת לעץ"], 0, "נאמר 'go outside, away from the city lights'."),
      ],
    ),
    L(
      "Hi, it's Noa from class. Sorry to call so late. Tomorrow we have the English test, and I lost the paper with the pages we need to study. Is it pages twenty to thirty, or twenty to forty? Can you send me a photo of your paper? Also, do we need to learn the new words from the last lesson? Please call me back before ten. Thanks!",
      "היי, זאת נועה מהכיתה. סליחה שאני מתקשרת כל כך מאוחר. מחר יש לנו מבחן באנגלית, ואיבדתי את הדף עם העמודים שצריך ללמוד. זה עמודים עשרים עד שלושים, או עשרים עד ארבעים? את יכולה לשלוח לי תמונה של הדף שלך? וגם, אנחנו צריכות ללמוד את המילים החדשות מהשיעור האחרון? בבקשה תתקשרי אליי בחזרה לפני עשר. תודה!",
      [
        q("Why is Noa calling?", "למה נועה מתקשרת?", ["She lost the paper with the test pages","She is sick and can't come","She wants to play after school","She found her friend's book"], ["היא איבדה את הדף עם עמודי המבחן","היא חולה ולא יכולה לבוא","היא רוצה לשחק אחרי בית הספר","היא מצאה את הספר של החברה"], 0, "נאמר 'I lost the paper with the pages we need to study'."),
        q("When should her friend call back?", "מתי החברה צריכה להתקשר בחזרה?", ["Before ten","Before eight","Tomorrow morning","After the test"], ["לפני עשר","לפני שמונה","מחר בבוקר","אחרי המבחן"], 0, "נאמר 'Please call me back before ten'."),
      ],
    ),
    L(
      "I share a room with my older sister, and it isn't always easy. She likes to listen to music when she does her homework, but I need a quiet room. She goes to sleep late, and I go to sleep early. So we made some rules. Now she listens to music only in the living room, and after ten o'clock she reads with a small light. We are much happier now.",
      "אני חולקת חדר עם אחותי הגדולה, וזה לא תמיד קל. היא אוהבת לשמוע מוזיקה כשהיא עושה שיעורי בית, אבל אני צריכה חדר שקט. היא הולכת לישון מאוחר, ואני הולכת לישון מוקדם. אז קבענו כמה כללים. עכשיו היא שומעת מוזיקה רק בסלון, ואחרי עשר בלילה היא קוראת עם מנורה קטנה. אנחנו הרבה יותר מרוצות עכשיו.",
      [
        q("What does the sister like to do during homework?", "מה האחות אוהבת לעשות בזמן שיעורי הבית?", ["Listen to music","Watch TV","Talk on the phone","Eat snacks"], ["לשמוע מוזיקה","לראות טלוויזיה","לדבר בטלפון","לאכול חטיפים"], 0, "נאמר 'She likes to listen to music when she does her homework'."),
        q("What does the sister do after ten o'clock?", "מה האחות עושה אחרי עשר?", ["She reads with a small light","She goes out with friends","She listens to loud music","She does her homework"], ["קוראת עם מנורה קטנה","יוצאת עם חברים","שומעת מוזיקה רועשת","עושה שיעורי בית"], 0, "נאמר 'after ten o'clock she reads with a small light'."),
      ],
    ),
    L(
      "Good morning, passengers. This is bus number four to the train station. Please pay with your bus card at the front when you get on. Please do not stand near the doors. The next stop is the city hospital, and after that the main post office. Passengers for the train, please get off at the last stop. Have a good day.",
      "בוקר טוב, נוסעים. זה אוטובוס מספר ארבע לתחנת הרכבת. בבקשה שלמו עם כרטיס האוטובוס בדלת הקדמית כשאתם עולים. בבקשה אל תעמדו ליד הדלתות. התחנה הבאה היא בית החולים העירוני, ואחריה סניף הדואר הראשי. נוסעים לרכבת, בבקשה רדו בתחנה האחרונה. יום טוב.",
      [
        q("What is the next stop?", "מה התחנה הבאה?", ["The city hospital","The main post office","The train station","The school"], ["בית החולים העירוני","סניף הדואר הראשי","תחנת הרכבת","בית הספר"], 0, "נאמר 'The next stop is the city hospital'."),
        q("Where should passengers for the train get off?", "איפה נוסעים לרכבת צריכים לרדת?", ["At the last stop","At the hospital","At the post office","At the first stop"], ["בתחנה האחרונה","בבית החולים","בסניף הדואר","בתחנה הראשונה"], 0, "נאמר 'Passengers for the train, please get off at the last stop'."),
      ],
    ),
    L(
      "Here is our travel tip for this week. Are you going on a long flight? Here are some ideas to feel good when you arrive. Drink a lot of water, and not much coffee. Every two hours, stand up and walk a little on the plane. Wear comfortable clothes and bring a warm sweater, because it is often cold on planes. And try to sleep at night, like at home.",
      "הנה טיפ הטיולים שלנו השבוע. אתם יוצאים לטיסה ארוכה? הנה כמה רעיונות כדי להרגיש טוב כשמגיעים. שתו הרבה מים, ולא הרבה קפה. כל שעתיים, קומו והלכו קצת במטוס. לבשו בגדים נוחים והביאו סוודר חם, כי לעיתים קרובות קר במטוסים. ונסו לישון בלילה, כמו בבית.",
      [
        q("How often should you walk on the plane?", "באיזו תדירות כדאי ללכת במטוס?", ["Every two hours","Every ten minutes","Only one time","Every six hours"], ["כל שעתיים","כל עשר דקות","רק פעם אחת","כל שש שעות"], 0, "נאמר 'Every two hours, stand up and walk a little on the plane'."),
        q("Why should you bring a warm sweater?", "למה כדאי להביא סוודר חם?", ["It is often cold on planes","You can sleep on it","The airport is very cold","It looks nice in photos"], ["לעיתים קרובות קר במטוסים","אפשר לישון עליו","שדה התעופה קר מאוד","הוא נראה יפה בתמונות"], 0, "נאמר 'because it is often cold on planes'."),
      ],
    ),
    L(
      "All right, team, sit down for a minute. We lost today, three to one, but I am not angry. You played very well in the first half. In the second half you were tired, and you stopped talking to each other. This week we will run more at practice, and we will work on kicking the ball to each other. See you on Tuesday at five.",
      "טוב, קבוצה, שבו לרגע. הפסדנו היום, שלוש אחת, אבל אני לא כועס. שיחקתם טוב מאוד במחצית הראשונה. במחצית השנייה הייתם עייפים, והפסקתם לדבר אחד עם השני. השבוע נרוץ יותר באימון, ונעבוד על מסירות של הכדור אחד לשני. נתראה ביום שלישי בחמש.",
      [
        q("When did the team play very well?", "מתי הקבוצה שיחקה טוב מאוד?", ["In the first half","In the second half","In the whole game","Only at the end"], ["במחצית הראשונה","במחצית השנייה","בכל המשחק","רק בסוף"], 0, "נאמר 'You played very well in the first half'."),
        q("When is the next practice?", "מתי האימון הבא?", ["On Tuesday at five","On Monday at five","On Tuesday at four","On Thursday at five"], ["ביום שלישי בחמש","ביום שני בחמש","ביום שלישי בארבע","ביום חמישי בחמש"], 0, "נאמר 'See you on Tuesday at five'."),
      ],
    ),
    L(
      "Every Saturday morning my dad and I go to the park with a small book about birds. We sit quietly near the lake and wait. In the book there are pictures of all the birds in our country, and we mark every bird we see. So far we have found thirty-two kinds. My favorite is a small blue bird that catches fish in the water.",
      "בכל שבת בבוקר אבא שלי ואני הולכים לפארק עם ספר קטן על ציפורים. אנחנו יושבים בשקט ליד האגם ומחכים. בספר יש תמונות של כל הציפורים בארץ שלנו, ואנחנו מסמנים כל ציפור שאנחנו רואים. עד עכשיו מצאנו שלושים ושניים סוגים. האהובה עליי היא ציפור כחולה קטנה שתופסת דגים במים.",
      [
        q("What do they take to the park?", "מה הם לוקחים לפארק?", ["A small book about birds","A big camera","Food for the birds","A map of the city"], ["ספר קטן על ציפורים","מצלמה גדולה","אוכל לציפורים","מפה של העיר"], 0, "נאמר 'a small book about birds'."),
        q("How many kinds of birds have they found?", "כמה סוגי ציפורים הם מצאו?", ["Thirty-two","Twenty-three","Twelve","Forty"], ["שלושים ושניים","עשרים ושלושה","שתים עשרה","ארבעים"], 0, "נאמר 'So far we have found thirty-two kinds'."),
      ],
    ),
    L(
      "Okay, class, it's raining hard, so today we are not going outside for the break. You can stay in the classroom and play quiet games, read or draw. Please don't run in the halls, because the floors are wet. The art room is open too, if you want to paint. When the bell rings, please go back to your seats.",
      "טוב, כיתה, יורד גשם חזק, אז היום אנחנו לא יוצאים החוצה להפסקה. אפשר להישאר בכיתה ולשחק משחקים שקטים, לקרוא או לצייר. בבקשה אל תרוצו במסדרונות, כי הרצפות רטובות. גם חדר האמנות פתוח, אם אתם רוצים לצייר בצבעים. כשהפעמון יצלצל, בבקשה חזרו למקומות שלכם.",
      [
        q("Why are the children not going outside?", "למה הילדים לא יוצאים החוצה?", ["It's raining hard","It's too hot","There is a test","The teacher is sick"], ["יורד גשם חזק","חם מדי","יש מבחן","המורה חולה"], 0, "נאמר 'it's raining hard, so today we are not going outside'."),
        q("Why must they not run in the halls?", "למה אסור לרוץ במסדרונות?", ["The floors are wet","The teachers are working","The art room is closed","It is too dark"], ["הרצפות רטובות","המורים עובדים","חדר האמנות סגור","חשוך מדי"], 0, "נאמר 'don't run in the halls, because the floors are wet'."),
      ],
    ),
    L(
      "My brother Ben and I were born on the same day. We look the same, and even our teachers sometimes call us by the wrong name. But inside we are very different. I love sports and I am always outside, but Ben likes to stay at home and read. I get up early, and he sleeps late. We fight sometimes, but when one of us is sad, the other one always helps.",
      "אחי בן ואני נולדנו באותו יום. אנחנו נראים אותו דבר, ואפילו המורים שלנו לפעמים קוראים לנו בשם הלא נכון. אבל בפנים אנחנו שונים מאוד. אני אוהב ספורט ואני תמיד בחוץ, אבל בן אוהב להישאר בבית ולקרוא. אני קם מוקדם, והוא ישן עד מאוחר. לפעמים אנחנו רבים, אבל כשאחד מאיתנו עצוב, השני תמיד עוזר.",
      [
        q("Why do the teachers sometimes call them by the wrong name?", "למה המורים לפעמים קוראים להם בשם הלא נכון?", ["They look the same","They sit together","They have the same name","They are new at school"], ["הם נראים אותו דבר","הם יושבים ביחד","יש להם אותו שם","הם חדשים בבית הספר"], 0, "נאמר 'We look the same, and even our teachers sometimes call us by the wrong name'."),
        q("What does Ben like to do?", "מה בן אוהב לעשות?", ["Stay at home and read","Play sports outside","Get up early","Watch TV all day"], ["להישאר בבית ולקרוא","לשחק ספורט בחוץ","לקום מוקדם","לראות טלוויזיה כל היום"], 0, "נאמר 'Ben likes to stay at home and read'."),
      ],
    ),
    L(
      "Hi, this is Tony's Pizza. We got your order for two large pizzas, one with cheese and one with vegetables. I'm sorry, but we are very busy tonight, so your pizzas will arrive in fifty minutes, not thirty. If you want, you can come and take them from the shop in twenty minutes. Please call us back and tell us what you want to do.",
      "היי, כאן הפיצה של טוני. קיבלנו את ההזמנה שלך לשתי פיצות גדולות, אחת עם גבינה ואחת עם ירקות. אני מצטער, אבל יש לנו הרבה עבודה הערב, אז הפיצות שלך יגיעו בעוד חמישים דקות, לא שלושים. אם אתה רוצה, אפשר לבוא ולקחת אותן מהחנות בעוד עשרים דקות. בבקשה תתקשר אלינו בחזרה ותגיד לנו מה אתה רוצה לעשות.",
      [
        q("When will the pizzas arrive?", "מתי הפיצות יגיעו?", ["In fifty minutes","In thirty minutes","In twenty minutes","In two hours"], ["בעוד חמישים דקות","בעוד שלושים דקות","בעוד עשרים דקות","בעוד שעתיים"], 0, "נאמר 'your pizzas will arrive in fifty minutes, not thirty'."),
        q("Why are the pizzas late?", "למה הפיצות מאחרות?", ["The shop is very busy tonight","The driver is sick","They forgot the order","The shop is closed"], ["יש בחנות הרבה עבודה הערב","השליח חולה","הם שכחו את ההזמנה","החנות סגורה"], 0, "נאמר 'we are very busy tonight'."),
      ],
    ),
  ],
};
