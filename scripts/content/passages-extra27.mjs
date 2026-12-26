// Round 27 of additional Reading and Listening content — B2, batch 5 (25 + 28).
//
// Continues the B2 pools. Same shape as
// the B1 rounds. Themes: relationships, food, sport and daily life. `node scripts/check-curated.mjs B2`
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

export const MORE_READINGS27 = {
  B2: [
    R(
      "The Neighbor Who Waved (השכן שנופף)",
      "Every morning, an old man waved at me from his window as I walked to the bus stop. I never knew his name, but the small gesture made my mornings brighter. One day, the window stayed empty. I knocked on his door and found that he was ill and alone. Now I bring him soup every week, and we both look forward to it.",
      "בכל בוקר איש זקן נופף אליי מהחלון בזמן שהלכתי לתחנת האוטובוס. מעולם לא ידעתי את שמו, אבל המחווה הקטנה האירה את הבקרים שלי. יום אחד החלון נשאר ריק. דפקתי על דלתו ומצאתי שהוא חולה ולבד. עכשיו אני מביא לו מרק כל שבוע, ושנינו מחכים לזה.",
      [["gesture", "noun", "תנועה שמראה רגש", "A smile is a kind gesture.", "מחווה"], ["alone", "adjective", "בלי אנשים אחרים", "She lives alone.", "לבד"]],
      [["What did the old man do every morning?", "מה האיש הזקן עשה כל בוקר?", ["Waved from his window", "Called him", "Sold bread", "Sang"], ["נופף מהחלון", "התקשר אליו", "מכר לחם", "שר"], "כתוב 'waved at me from his window'."], ["What does the writer bring now?", "מה הכותב מביא עכשיו?", ["Soup", "Flowers", "Books", "Bread"], ["מרק", "פרחים", "ספרים", "לחם"], "כתוב 'bring him soup every week'."]],
    ),
    R(
      "A Family Recipe (מתכון משפחתי)",
      "My grandmother never wrote down her recipes. She cooked by feeling, adding a bit of this and a handful of that. After she died, my cousins and I tried to copy her famous soup, but each version tasted different. We finally understood that the missing ingredient was not in the pot: it was the person who stood next to it.",
      "סבתא שלי מעולם לא רשמה את המתכונים שלה. היא בישלה בתחושה, הוסיפה קצת מזה וקומץ מזה. אחרי שמתה בני דודיי ואני ניסינו להעתיק את המרק המפורסם שלה, אבל כל גרסה טעמה אחרת. סוף סוף הבנו שהמרכיב החסר לא היה בסיר: זה היה האדם שעמד לידו.",
      [["ingredient", "noun", "דבר שמוסיפים לאוכל", "Salt is an ingredient.", "מרכיב"], ["cousin", "noun", "ילד של דוד או דודה", "My cousin lives abroad.", "בן דוד"]],
      [["How did the grandmother cook?", "איך סבתא בישלה?", ["By feeling", "By a book", "By a clock", "By a machine"], ["בתחושה", "מספר", "לפי שעון", "במכונה"], "כתוב 'cooked by feeling'."], ["What was the missing ingredient?", "מהו המרכיב החסר?", ["The person next to the pot", "Salt", "Water", "A spice"], ["האדם שעמד ליד הסיר", "מלח", "מים", "תבלין"], "כתוב 'the person who stood next to it'."]],
    ),
    R(
      "The Marathon Runner (רץ המרתון)",
      "At sixty, Alon ran his first marathon. He had never been an athlete, but after a heart problem, his doctor told him to walk daily. Walking became jogging, and jogging became a goal. The race took him almost six hours, but when he crossed the finish line, his children were waiting with a banner that said, Dad, we are proud.",
      "בגיל שישים אלון רץ את המרתון הראשון שלו. הוא מעולם לא היה ספורטאי, אבל אחרי בעיית לב הרופא אמר לו ללכת כל יום. ההליכה הפכה לריצה קלה, והריצה הפכה למטרה. המרוץ לקח לו כמעט שש שעות, אבל כשחצה את קו הסיום ילדיו חיכו עם שלט שכתוב עליו: אבא, אנחנו גאים.",
      [["goal", "noun", "מה שרוצים להשיג", "My goal is to win.", "מטרה"], ["banner", "noun", "שלט גדול מבד", "They held a banner.", "שלט"]],
      [["How old was Alon?", "בן כמה היה אלון?", ["Sixty", "Twenty", "Forty", "Ten"], ["שישים", "עשרים", "ארבעים", "עשר"], "כתוב 'At sixty'."], ["Why did he start walking?", "למה הוא התחיל ללכת?", ["After a heart problem", "To lose a job", "For a bet", "For fun"], ["אחרי בעיית לב", "כדי לאבד עבודה", "בגלל התערבות", "בשביל הכיף"], "כתוב 'after a heart problem'."]],
    ),
    R(
      "A Coffee with a Stranger (קפה עם זר)",
      "In a small cafe, there is a sign: Sit with someone new today. At first, I thought it was a joke, but then a woman invited me to her table. We talked for an hour about books and travel. I never saw her again, but the conversation reminded me how rarely I speak to people I do not already know.",
      "בבית קפה קטן יש שלט: שבו היום עם מישהו חדש. בהתחלה חשבתי שזו בדיחה, אבל אז אישה הזמינה אותי לשולחנה. דיברנו שעה על ספרים וטיולים. לא ראיתי אותה שוב, אבל השיחה הזכירה לי כמה לעיתים רחוקות אני מדבר עם אנשים שאני עוד לא מכיר.",
      [["sign", "noun", "לוח עם מילים", "The sign said Open.", "שלט"], ["invite", "verb", "לבקש ממישהו לבוא", "She invited me to dinner.", "להזמין"]],
      [["What did the sign say?", "מה כתוב בשלט?", ["Sit with someone new", "Be quiet", "No phones", "Pay first"], ["שבו עם מישהו חדש", "היו בשקט", "בלי טלפונים", "שלמו קודם"], "כתוב 'Sit with someone new today'."], ["What did they talk about?", "על מה הם דיברו?", ["Books and travel", "Money", "Work", "Weather"], ["ספרים וטיולים", "כסף", "עבודה", "מזג אוויר"], "כתוב 'books and travel'."]],
    ),
    R(
      "The Soccer Game in the Rain (משחק הכדורגל בגשם)",
      "The game was supposed to be canceled because of the storm, but both teams decided to play. The field turned into mud, and nobody could run properly. Players slid, fell and laughed more than they played. The final score was seven to six, and everyone agreed that it was the most fun they had ever had on a field.",
      "המשחק היה אמור להתבטל בגלל הסערה, אבל שתי הקבוצות החליטו לשחק. המגרש הפך לבוץ, ואף אחד לא יכול היה לרוץ כראוי. שחקנים החליקו, נפלו וצחקו יותר ממה ששיחקו. התוצאה הסופית הייתה שבע שש, והכול הסכימו שזה היה הכי כיף שהיה להם אי פעם על מגרש.",
      [["mud", "noun", "אדמה רטובה", "My boots were full of mud.", "בוץ"], ["slide", "verb", "לזוז בקלות על משטח חלק", "He slid on the ice.", "להחליק"]],
      [["What happened to the field?", "מה קרה למגרש?", ["It became mud", "It froze", "It burned", "It flooded"], ["הוא הפך לבוץ", "הוא קפא", "הוא נשרף", "הוא הוצף"], "כתוב 'turned into mud'."], ["What was the score?", "מה הייתה התוצאה?", ["Seven to six", "Zero to zero", "One to two", "Ten to nine"], ["שבע שש", "אפס אפס", "אחד שניים", "עשר תשע"], "כתוב 'seven to six'."]],
    ),
    R(
      "A Gift That Was Not Wanted (מתנה שלא רצו)",
      "On my birthday, my aunt gave me a very ugly sweater. I smiled, said thank you and put it at the bottom of the closet. Ten years later, she passed away, and I found it again. I wore it that evening and realized that she had knitted every stitch by hand. It is now my favorite piece of clothing.",
      "ביום ההולדת שלי דודתי נתנה לי סוודר מכוער מאוד. חייכתי, אמרתי תודה והנחתי אותו בתחתית הארון. עשר שנים אחר כך היא הלכה לעולמה, ומצאתי אותו שוב. לבשתי אותו באותו ערב והבנתי שהיא סרגה כל עין ביד. הוא כעת פריט הלבוש האהוב עליי.",
      [["knit", "verb", "לעשות בגד בחוטים", "Grandma knits socks.", "לסרוג"], ["realize", "verb", "להבין פתאום", "I realized my mistake.", "להבין"]],
      [["What was the gift?", "מה הייתה המתנה?", ["An ugly sweater", "A book", "A watch", "A ring"], ["סוודר מכוער", "ספר", "שעון", "טבעת"], "כתוב 'ugly sweater'."], ["What did he realize?", "מה הוא הבין?", ["She had knitted it by hand", "It was expensive", "It was too small", "It was old"], ["היא סרגה אותו ביד", "הוא יקר", "הוא קטן מדי", "הוא ישן"], "כתוב 'knitted every stitch by hand'."]],
    ),
    R(
      "The Joy of Cooking Together (שמחת הבישול המשותף)",
      "On Sundays, our family cooks one large meal together. My father chops vegetables, my sister makes the sauce, and I am in charge of the dessert. The kitchen is noisy and messy, but it is the best part of the week. We talk about everything, and we often discover that the food tastes better when many hands have touched it.",
      "בימי ראשון המשפחה שלנו מבשלת ארוחה גדולה אחת יחד. אבא חותך ירקות, אחותי מכינה את הרוטב, ואני אחראי לקינוח. המטבח רועש ומבולגן, אבל זה החלק הטוב ביותר של השבוע. אנחנו מדברים על הכול, ולעיתים קרובות מגלים שהאוכל טעים יותר כשידיים רבות נגעו בו.",
      [["chop", "verb", "לחתוך לחתיכות קטנות", "Chop the onions.", "לקצוץ"], ["messy", "adjective", "לא מסודר", "My room is messy.", "מבולגן"]],
      [["Who makes the sauce?", "מי מכין את הרוטב?", ["His sister", "His father", "His mother", "He does"], ["אחותו", "אבא שלו", "אמא שלו", "הוא"], "כתוב 'my sister makes the sauce'."], ["When does the family cook?", "מתי המשפחה מבשלת?", ["On Sundays", "On Mondays", "Every day", "Never"], ["בימי ראשון", "בימי שני", "כל יום", "אף פעם"], "כתוב 'On Sundays'."]],
    ),
    R(
      "Why We Love Underdogs (למה אנחנו אוהבים את החלשים)",
      "People enjoy cheering for the team that is expected to lose. Psychologists say that this happens because we see ourselves in the weaker side. When an underdog wins, it feels like a victory for everyone who has been told that something is impossible. That is why such stories are told again and again, in films, books and sports.",
      "אנשים נהנים לעודד את הקבוצה שצפויה להפסיד. פסיכולוגים אומרים שזה קורה כי אנחנו רואים את עצמנו בצד החלש יותר. כשהחלש מנצח, זה מרגיש כמו ניצחון לכל מי שנאמר לו שמשהו בלתי אפשרי. לכן סיפורים כאלה מסופרים שוב ושוב, בסרטים, בספרים ובספורט.",
      [["cheer", "verb", "לצעוק כדי לתמוך", "The crowd cheered the team.", "לעודד"], ["victory", "noun", "הצלחה בתחרות או במאבק", "It was a great victory.", "ניצחון"]],
      [["Who do people cheer for?", "את מי אנשים מעודדים?", ["The weaker team", "The richest team", "The oldest team", "The loudest team"], ["הקבוצה החלשה", "הקבוצה העשירה ביותר", "הקבוצה הוותיקה ביותר", "הקבוצה הרועשת ביותר"], "כתוב 'expected to lose'."], ["Why do we like underdogs?", "למה אנחנו אוהבים חלשים?", ["We see ourselves in them", "They are rich", "They are funny", "They are tall"], ["אנחנו רואים בהם את עצמנו", "הם עשירים", "הם מצחיקים", "הם גבוהים"], "כתוב 'we see ourselves in the weaker side'."]],
    ),
    R(
      "The Surprise at the Market (ההפתעה בשוק)",
      "While buying vegetables, Dina found a coin from another country at the bottom of her bag. She remembered receiving it as change from a traveler a year before. Out of curiosity, she searched online and discovered that the coin was quite rare. She did not sell it. She keeps it on her desk as a reminder that small things can hide a story.",
      "בזמן שקנתה ירקות דינה מצאה מטבע ממדינה אחרת בתחתית התיק. היא נזכרה שקיבלה אותו כעודף מתייר שנה קודם. מתוך סקרנות היא חיפשה ברשת וגילתה שהמטבע די נדיר. היא לא מכרה אותו. היא שומרת אותו על שולחנה כתזכורת שדברים קטנים יכולים להסתיר סיפור.",
      [["coin", "noun", "כסף קטן ממתכת", "He gave me a coin.", "מטבע"], ["change", "noun", "כסף שמחזירים אחרי תשלום", "Keep the change.", "עודף"]],
      [["What did Dina find?", "מה דינה מצאה?", ["A coin from another country", "A ring", "A key", "A letter"], ["מטבע ממדינה אחרת", "טבעת", "מפתח", "מכתב"], "כתוב 'a coin from another country'."], ["Did she sell it?", "האם היא מכרה אותו?", ["No", "Yes", "Maybe", "Always"], ["לא", "כן", "אולי", "תמיד"], "כתוב 'She did not sell it'."]],
    ),
    R(
      "A Chess Game in the Park (משחק שח בפארק)",
      "Every afternoon, two old friends meet at the same bench in the park to play chess. They have been playing for thirty years, and each knows the other's tricks. They rarely speak, but they say everything with the moves. When one of them was ill last winter, the other sat at the empty bench and waited until he returned.",
      "בכל אחר צהריים שני חברים ותיקים נפגשים באותו ספסל בפארק לשחק שח. הם משחקים שלושים שנה, וכל אחד מכיר את הטריקים של השני. הם מדברים לעיתים רחוקות, אבל אומרים הכול דרך המהלכים. כשאחד מהם חלה בחורף האחרון, השני ישב ליד הספסל הריק וחיכה עד שחזר.",
      [["bench", "noun", "מושב ארוך בחוץ", "We sat on a bench.", "ספסל"], ["trick", "noun", "דרך חכמה להצליח", "He knows a clever trick.", "טריק"]],
      [["How long have they played?", "כמה זמן הם משחקים?", ["Thirty years", "Three days", "One year", "Ten minutes"], ["שלושים שנה", "שלושה ימים", "שנה", "עשר דקות"], "כתוב 'thirty years'."], ["What did one do when the other was ill?", "מה אחד עשה כשהשני חלה?", ["Waited at the bench", "Went home", "Played alone", "Called"], ["חיכה ליד הספסל", "הלך הביתה", "שיחק לבד", "התקשר"], "כתוב 'sat at the empty bench and waited'."]],
    ),
    R(
      "The Wedding That Went Wrong (החתונה שהשתבשה)",
      "The groom lost the rings, the cake arrived in pieces and it began to rain just before the ceremony. Guests ran inside, laughing, with wet hair and muddy shoes. The bride, who had planned everything for a year, simply smiled and said that now everyone would have a story to tell. Years later, they still call it the best wedding they ever attended.",
      "החתן איבד את הטבעות, העוגה הגיעה בחתיכות והתחיל לרדת גשם ממש לפני הטקס. האורחים רצו פנימה, צוחקים, עם שיער רטוב ונעליים מלאות בוץ. הכלה, שתכננה הכול שנה, פשוט חייכה ואמרה שעכשיו לכולם יהיה סיפור לספר. שנים אחר כך הם עדיין קוראים לה החתונה הטובה ביותר שבה השתתפו.",
      [["groom", "noun", "החתן בחתונה", "The groom wore a black suit.", "חתן"], ["ceremony", "noun", "אירוע רשמי", "The ceremony was short.", "טקס"]],
      [["What went wrong?", "מה השתבש?", ["Rings lost, cake broken, rain", "Nothing", "The music", "The flowers"], ["הטבעות אבדו, העוגה נשברה, גשם", "שום דבר", "המוזיקה", "הפרחים"], "כתוב 'lost the rings... rain'."], ["How did the bride react?", "איך הכלה הגיבה?", ["She smiled", "She cried", "She left", "She shouted"], ["היא חייכה", "היא בכתה", "היא עזבה", "היא צעקה"], "כתוב 'simply smiled'."]],
    ),
    R(
      "Learning to Ride a Bike at Forty (לומדים לרכוב על אופניים בגיל ארבעים)",
      "Sara had never learned to ride a bicycle as a child. When her daughter asked her to join a family ride, she felt ashamed. A neighbor offered to teach her in an empty parking lot. After many falls and some bruises, she finally cycled the whole length without stopping, while her daughter cheered from the side.",
      "שרה מעולם לא למדה לרכוב על אופניים כילדה. כשבתה ביקשה ממנה להצטרף לרכיבה משפחתית היא התביישה. שכן הציע ללמד אותה בחניון ריק. אחרי נפילות רבות וכמה חבורות היא סוף סוף רכבה את כל האורך בלי לעצור, בזמן שבתה עודדה מהצד.",
      [["ashamed", "adjective", "מרגיש לא טוב בגלל משהו", "He was ashamed of his mistake.", "מתבייש"], ["bruise", "noun", "כתם כחול על העור", "She had a bruise on her arm.", "חבורה"]],
      [["Why did Sara feel ashamed?", "למה שרה התביישה?", ["She could not ride", "She was late", "She was poor", "She was ill"], ["לא ידעה לרכוב", "איחרה", "הייתה ענייה", "הייתה חולה"], "כתוב 'never learned to ride'."], ["Where did she practice?", "איפה היא התאמנה?", ["In a parking lot", "In a park", "At home", "At school"], ["בחניון", "בפארק", "בבית", "בבית הספר"], "כתוב 'empty parking lot'."]],
    ),
    R(
      "A Strange Hobby (תחביב מוזר)",
      "Ido collects the receipts of everything he has bought for twenty years. He keeps them in boxes by year and can tell you what he had for lunch on a Tuesday in 2012. Friends find it strange, but Ido explains that numbers on paper tell stories about a life: where he went, whom he met and what he valued.",
      "עידו אוסף את הקבלות של כל מה שקנה במשך עשרים שנה. הוא שומר אותן בקופסאות לפי שנה ויכול לספר לכם מה אכל בארוחת צהריים ביום שלישי ב־2012. חברים מוצאים את זה מוזר, אבל עידו מסביר שמספרים על נייר מספרים סיפורים על חיים: לאן הלך, את מי פגש ומה העריך.",
      [["receipt", "noun", "נייר שמוכיח שקנית משהו", "Keep the receipt.", "קבלה"], ["value", "verb", "להעריך מאוד", "I value my friends.", "להעריך"]],
      [["What does Ido collect?", "מה עידו אוסף?", ["Receipts", "Stamps", "Coins", "Letters"], ["קבלות", "בולים", "מטבעות", "מכתבים"], "כתוב 'collects the receipts'."], ["How does he keep them?", "איך הוא שומר אותן?", ["In boxes by year", "In a book", "On a wall", "On a computer"], ["בקופסאות לפי שנה", "בספר", "על קיר", "במחשב"], "כתוב 'boxes by year'."]],
    ),
    R(
      "The Boy and the Stray Dog (הילד והכלב הנודד)",
      "A thin stray dog began to follow a boy to school every day. The boy shared his sandwich, and soon the dog waited at the gate until the end of class. His parents were worried about the cost, but after seeing how happy he was, they agreed to adopt it. The dog now sleeps at the foot of the boy's bed.",
      "כלב משוטט ורזה התחיל ללוות ילד לבית הספר כל יום. הילד חלק את הכריך שלו, ועד מהרה הכלב חיכה בשער עד סוף השיעורים. הוריו דאגו מהעלות, אבל אחרי שראו כמה הוא שמח הסכימו לאמץ אותו. הכלב ישן עכשיו למרגלות מיטת הילד.",
      [["stray", "adjective", "בלי בעלים", "A stray cat sat outside.", "משוטט"], ["adopt", "verb", "לקחת לבית", "They adopted a puppy.", "לאמץ"]],
      [["What did the boy share?", "מה הילד חלק?", ["His sandwich", "His toy", "His book", "His bed"], ["את הכריך שלו", "את הצעצוע שלו", "את הספר שלו", "את המיטה שלו"], "כתוב 'shared his sandwich'."], ["Why were the parents worried?", "למה ההורים דאגו?", ["The cost", "The noise", "The size", "The color"], ["העלות", "הרעש", "הגודל", "הצבע"], "כתוב 'worried about the cost'."]],
    ),
    R(
      "Learning Chess from a Child (לומדים שח מילד)",
      "At sixty-five, Mr. Peretz decided to learn chess, and his seven-year-old grandson became his teacher. The boy was strict and did not allow him to take back a single move. Grandfather lost twenty games in a row. Then, to the surprise of both, he won, and the boy hugged him as if he had won the world championship.",
      "בגיל שישים וחמש מר פרץ החליט ללמוד שח, ונכדו בן השבע הפך למורה שלו. הילד היה קפדן ולא אפשר לו להחזיר אפילו מהלך אחד. הסב הפסיד עשרים משחקים ברצף. אז, להפתעת שניהם, הוא ניצח, והילד חיבק אותו כאילו זכה באליפות העולם.",
      [["strict", "adjective", "לא מוותר על כללים", "The teacher is strict.", "קפדן"], ["championship", "noun", "תחרות גדולה", "He won the championship.", "אליפות"]],
      [["Who taught Mr. Peretz?", "מי לימד את מר פרץ?", ["His grandson", "A teacher", "A friend", "A book"], ["נכדו", "מורה", "חבר", "ספר"], "כתוב 'his seven-year-old grandson became his teacher'."], ["How many games did he lose first?", "כמה משחקים הוא הפסיד קודם?", ["Twenty", "Two", "One", "Ten"], ["עשרים", "שניים", "אחד", "עשרה"], "כתוב 'twenty games in a row'."]],
    ),
    R(
      "The Importance of Small Talk (חשיבותה של שיחת חולין)",
      "Many people dislike small talk, but it has a hidden purpose. Comments about the weather or the bus are not really about the weather. They are ways of saying that we are friendly and willing to talk. Without this simple exchange, many friendships would never begin, and many neighbors would remain strangers forever.",
      "אנשים רבים לא אוהבים שיחות חולין, אבל יש להן מטרה נסתרת. הערות על מזג האוויר או האוטובוס לא עוסקות באמת במזג האוויר. הן דרכים לומר שאנחנו ידידותיים ומוכנים לדבר. בלי חילופי הדברים הפשוטים האלה חברויות רבות לא היו מתחילות, ושכנים רבים היו נשארים זרים לנצח.",
      [["purpose", "noun", "הסיבה שעושים משהו", "What is the purpose of this tool?", "מטרה"], ["exchange", "noun", "מתן וקבלה", "They had a friendly exchange.", "חילופי דברים"]],
      [["What do comments about weather really show?", "מה הערות על מזג האוויר מראות באמת?", ["That we are friendly", "That we are cold", "That we are bored", "That we are wet"], ["שאנחנו ידידותיים", "שקר לנו", "שמשעמם לנו", "שאנחנו רטובים"], "כתוב 'friendly and willing to talk'."], ["What would happen without it?", "מה יקרה בלי זה?", ["Neighbors would stay strangers", "Nothing", "Cities would grow", "People would sing"], ["שכנים יישארו זרים", "כלום", "ערים יגדלו", "אנשים ישירו"], "כתוב 'remain strangers forever'."]],
    ),
    R(
      "A Lighthouse Keeper's Story (סיפורו של שומר המגדלור)",
      "For forty years, Mr. Aron lived alone in a lighthouse on a rocky coast. Every night, he lit the lamp, and every morning, he recorded the weather in a notebook. Ships passed without knowing his name, but they trusted his light. When machines replaced him, he said that he did not mind, because he had never wanted to be famous, only useful.",
      "במשך ארבעים שנה מר ארון חי לבד במגדלור על חוף סלעי. כל לילה הדליק את המנורה, וכל בוקר רשם את מזג האוויר במחברת. ספינות עברו בלי לדעת את שמו, אבל סמכו על האור שלו. כשמכונות החליפו אותו הוא אמר שלא אכפת לו, כי מעולם לא רצה להיות מפורסם, רק מועיל.",
      [["lighthouse", "noun", "מגדל עם אור לספינות", "The lighthouse stands by the sea.", "מגדלור"], ["rocky", "adjective", "מלא באבנים", "A rocky road.", "סלעי"]],
      [["How long did he work there?", "כמה זמן הוא עבד שם?", ["Forty years", "Four years", "One year", "Ten days"], ["ארבעים שנה", "ארבע שנים", "שנה", "עשרה ימים"], "כתוב 'forty years'."], ["What did he want to be?", "מה הוא רצה להיות?", ["Useful", "Famous", "Rich", "Strong"], ["מועיל", "מפורסם", "עשיר", "חזק"], "כתוב 'only useful'."]],
    ),
    R(
      "Making Peace with Mistakes (עושים שלום עם טעויות)",
      "A potter once told her students that every cracked bowl was a teacher. Instead of throwing them away, she kept them on a shelf, where they reminded her of what she had learned. A student asked if she was ever embarrassed by the shelf. She laughed and answered that she was only embarrassed by the days when she did not try.",
      "קדרית אמרה פעם לתלמידיה שכל קערה סדוקה היא מורה. במקום לזרוק אותן היא שמרה אותן על מדף, שם הזכירו לה מה למדה. תלמיד שאל אם היא מתביישת במדף. היא צחקה וענתה שהיא מתביישת רק בימים שבהם לא ניסתה.",
      [["potter", "noun", "מי שמכין כלי חרס", "The potter made a vase.", "קדרית"], ["crack", "verb", "להישבר בלי להתפרק", "The plate cracked.", "להיסדק"]],
      [["Where did she keep cracked bowls?", "איפה היא שמרה קערות סדוקות?", ["On a shelf", "In the garbage", "In a box", "At home"], ["על מדף", "באשפה", "בקופסה", "בבית"], "כתוב 'kept them on a shelf'."], ["When is she embarrassed?", "מתי היא מתביישת?", ["When she did not try", "When bowls break", "When students ask", "When she laughs"], ["כשלא ניסתה", "כשקערות נשברות", "כשתלמידים שואלים", "כשהיא צוחקת"], "כתוב 'days when she did not try'."]],
    ),
    R(
      "The Street Artist (אמן הרחוב)",
      "Every weekend, a young man draws enormous pictures on the sidewalk with chalk. Passersby stop to watch, and children try to step inside the drawings. By evening, the rain or the feet of the crowd erase everything. The artist is not sad. He says that he prefers art that lives for a day and is enjoyed by everyone.",
      "בכל סוף שבוע צעיר מצייר תמונות עצומות על המדרכה בעזרת גיר. עוברים ושבים עוצרים לצפות, וילדים מנסים לדרוך בתוך הציורים. עד הערב הגשם או רגלי ההמון מוחקים הכול. האמן לא עצוב. הוא אומר שהוא מעדיף אמנות שחיה יום אחד ושכולם נהנים ממנה.",
      [["sidewalk", "noun", "הדרך שהולכים עליה ליד הכביש", "He walked on the sidewalk.", "מדרכה"], ["erase", "verb", "להסיר משהו שכתוב או מצויר", "Erase the board.", "למחוק"]],
      [["What does he draw with?", "במה הוא מצייר?", ["Chalk", "Paint", "Pencil", "Pen"], ["גיר", "צבע", "עיפרון", "עט"], "כתוב 'with chalk'."], ["Why is he not sad?", "למה הוא לא עצוב?", ["He prefers art that lives a day", "He sold it", "He is rich", "He is tired"], ["הוא מעדיף אמנות שחיה יום", "הוא מכר אותה", "הוא עשיר", "הוא עייף"], "כתוב 'lives for a day'."]],
    ),
    R(
      "Why Teenagers Sleep Late (למה בני נוער ישנים מאוחר)",
      "Parents often complain that their teenage children cannot get up in the morning. Research shows that this is not laziness: during these years, the body clock moves, and teenagers naturally feel tired later at night. Some schools that started lessons an hour later found better grades and fewer accidents among students.",
      "הורים מתלוננים לעיתים קרובות שילדיהם המתבגרים לא מצליחים לקום בבוקר. מחקרים מראים שזו לא עצלות: בשנים האלה השעון הביולוגי זז, ובני נוער מרגישים עייפים באופן טבעי מאוחר יותר בלילה. בתי ספר שהתחילו שיעורים שעה מאוחר יותר מצאו ציונים טובים יותר ופחות תאונות בקרב תלמידים.",
      [["laziness", "noun", "חוסר רצון לעבוד", "Laziness is a bad habit.", "עצלות"], ["accident", "noun", "אירוע לא מתוכנן ורע", "He had an accident.", "תאונה"]],
      [["Is it laziness?", "האם זו עצלות?", ["No, the body clock moves", "Yes", "Sometimes", "Always"], ["לא, השעון הביולוגי זז", "כן", "לפעמים", "תמיד"], "כתוב 'not laziness'."], ["What happened in schools that started later?", "מה קרה בבתי ספר שהתחילו מאוחר?", ["Better grades", "Worse grades", "More noise", "Fewer teachers"], ["ציונים טובים יותר", "ציונים גרועים יותר", "יותר רעש", "פחות מורים"], "כתוב 'better grades'."]],
    ),
    R(
      "A Picnic Disaster (אסון פיקניק)",
      "We chose the perfect spot by the lake and spread out the blanket. Then we discovered that we had forgotten the bread, the knife and the water. Worse, the ants had already found the cake. In the end, we shared one orange and laughed so hard that a passing family offered us half of their lunch.",
      "בחרנו את המקום המושלם ליד האגם ופרשנו את השמיכה. אז גילינו ששכחנו את הלחם, את הסכין ואת המים. גרוע מזה, הנמלים כבר מצאו את העוגה. בסוף חלקנו תפוז אחד וצחקנו כל כך חזק שמשפחה שעברה שם הציעה לנו חצי מארוחת הצהריים שלה.",
      [["blanket", "noun", "בד גדול לשכב עליו", "We sat on a blanket.", "שמיכה"], ["ant", "noun", "חרק קטן ושחור", "An ant carried a crumb.", "נמלה"]],
      [["What had they forgotten?", "מה הם שכחו?", ["Bread, knife and water", "The lake", "The blanket", "The cake"], ["לחם, סכין ומים", "את האגם", "את השמיכה", "את העוגה"], "כתוב 'forgotten the bread, the knife and the water'."], ["What did the family offer?", "מה המשפחה הציעה?", ["Half of their lunch", "A map", "A ride", "A blanket"], ["חצי מארוחת הצהריים", "מפה", "טרמפ", "שמיכה"], "כתוב 'half of their lunch'."]],
    ),
    R(
      "The Value of Routine (הערך של שגרה)",
      "Routine has a bad name, but many successful people say that it is the secret of their creativity. When small decisions, such as what to eat or wear, are made in advance, the mind is free for bigger questions. A simple morning ritual can turn a chaotic day into a calm one.",
      "לשגרה יש שם רע, אבל אנשים מצליחים רבים אומרים שהיא הסוד של היצירתיות שלהם. כשהחלטות קטנות, כמו מה לאכול או ללבוש, מתקבלות מראש, המוח פנוי לשאלות גדולות יותר. טקס בוקר פשוט יכול להפוך יום כאוטי ליום רגוע.",
      [["routine", "noun", "דברים שעושים תמיד באותו סדר", "My morning routine is simple.", "שגרה"], ["chaotic", "adjective", "מבולבל ובלי סדר", "The room was chaotic.", "כאוטי"]],
      [["What does routine free?", "מה שגרה משחררת?", ["The mind", "The hands", "The house", "The money"], ["את המוח", "את הידיים", "את הבית", "את הכסף"], "כתוב 'the mind is free for bigger questions'."], ["What can a morning ritual do?", "מה טקס בוקר יכול לעשות?", ["Make a day calm", "Make a day short", "Make money", "Make noise"], ["להפוך יום לרגוע", "לקצר יום", "להרוויח כסף", "ליצור רעש"], "כתוב 'a calm one'."]],
    ),
    R(
      "A Message in a Bottle (הודעה בבקבוק)",
      "A girl once threw a bottle with a letter into the sea. Three years later, a fisherman on a distant coast found it and wrote back. They exchanged letters for many years and finally met when she was twenty. Neither could explain how a small piece of glass crossed an ocean, but both believe that some friendships are meant to happen.",
      "ילדה זרקה פעם בקבוק עם מכתב לים. שלוש שנים אחר כך דייג בחוף רחוק מצא אותו וכתב בחזרה. הם החליפו מכתבים שנים רבות ולבסוף נפגשו כשהייתה בת עשרים. אף אחד מהם לא יכול להסביר איך חתיכת זכוכית קטנה חצתה אוקיינוס, אבל שניהם מאמינים שיש חברויות שנועדו לקרות.",
      [["fisherman", "noun", "מי שתופס דגים", "The fisherman caught a big fish.", "דייג"], ["exchange", "verb", "לתת ולקבל", "We exchanged gifts.", "להחליף"]],
      [["What did the girl throw?", "מה הילדה זרקה?", ["A bottle with a letter", "A ball", "A coin", "A stone"], ["בקבוק עם מכתב", "כדור", "מטבע", "אבן"], "כתוב 'a bottle with a letter'."], ["Who found it?", "מי מצא אותו?", ["A fisherman", "A teacher", "A farmer", "A sailor"], ["דייג", "מורה", "חקלאי", "מלח"], "כתוב 'a fisherman'."]],
    ),
  ],
};

export const MORE_LISTENINGS27 = {
  B2: [
    L(
      "Welcome, everyone, to the first meeting of our neighborhood cooking club. Each month, one member will choose a dish and teach the others. We begin with a simple soup, because everybody can make one. Please bring a pot, a spoon and an apron. We will eat together at the end.",
      "ברוכים הבאים לכולם לפגישה הראשונה של מועדון הבישול של השכונה. בכל חודש חבר אחד יבחר מנה וילמד את האחרים. נתחיל במרק פשוט, כי כולם יכולים להכין מרק כזה. אנא הביאו סיר, כף וסינר. נאכל יחד בסוף.",
      [["What will they cook first?", "מה הם יבשלו קודם?", ["A simple soup", "A cake", "A salad", "Bread"], ["מרק פשוט", "עוגה", "סלט", "לחם"], "נאמר 'a simple soup'."], ["What should members bring?", "מה החברים צריכים להביא?", ["A pot, a spoon and an apron", "A cake", "Wine", "A chair"], ["סיר, כף וסינר", "עוגה", "יין", "כיסא"], "נאמר 'a pot, a spoon and an apron'."]],
    ),
    L(
      "When I lost my job, my neighbor knocked on my door with a plate of food. She did not ask any questions. She just said that nobody should eat alone during hard times. That small kindness changed my week, and later I was able to help someone else in the same way.",
      "כשאיבדתי את העבודה, השכנה שלי דפקה על דלתי עם צלחת אוכל. היא לא שאלה שום שאלה. היא רק אמרה שאף אחד לא צריך לאכול לבד בזמנים קשים. החסד הקטן הזה שינה לי את השבוע, ומאוחר יותר יכולתי לעזור למישהו אחר באותה דרך.",
      [["What did the neighbor bring?", "מה השכנה הביאה?", ["A plate of food", "A letter", "Flowers", "Money"], ["צלחת אוכל", "מכתב", "פרחים", "כסף"], "נאמר 'a plate of food'."], ["What happened later?", "מה קרה מאוחר יותר?", ["He helped someone else", "He moved", "He got angry", "He forgot"], ["הוא עזר למישהו אחר", "הוא עבר דירה", "הוא כעס", "הוא שכח"], "נאמר 'help someone else'."]],
    ),
    L(
      "This weekend, the city is organizing a free sports day for families. There will be races for children, a soccer game for teenagers and a slow walk for people over sixty. Prizes will be given for fun, not just for winning. Please bring a hat and plenty of water.",
      "בסוף השבוע הזה העיר מארגנת יום ספורט חינם למשפחות. יהיו מרוצים לילדים, משחק כדורגל לבני נוער והליכה איטית לבני יותר משישים. פרסים יינתנו בשביל הכיף, לא רק על ניצחון. אנא הביאו כובע והרבה מים.",
      [["Who is the walk for?", "למי ההליכה?", ["People over sixty", "Children", "Teenagers", "Everyone"], ["מעל גיל שישים", "ילדים", "בני נוער", "כולם"], "נאמר 'for people over sixty'."], ["What are prizes for?", "על מה הפרסים?", ["Fun, not only winning", "Only winning", "Only speed", "Only age"], ["הכיף, לא רק ניצחון", "רק ניצחון", "רק מהירות", "רק גיל"], "נאמר 'for fun, not just for winning'."]],
    ),
    L(
      "I have a confession: I do not like birthdays. Every year, people expect me to be happy, and I feel pressure to enjoy it. This year, I decided to do something different. I spent the day alone in the mountains, with a book and a sandwich. It was the best birthday of my life.",
      "יש לי הודאה: אני לא אוהב ימי הולדת. כל שנה אנשים מצפים ממני להיות שמח, ואני מרגיש לחץ ליהנות. השנה החלטתי לעשות משהו אחר. ביליתי את היום לבד בהרים, עם ספר וכריך. זה היה יום ההולדת הטוב בחיי.",
      [["Why does he dislike birthdays?", "למה הוא לא אוהב ימי הולדת?", ["People expect him to be happy", "He is old", "He is poor", "He is busy"], ["אנשים מצפים שיהיה שמח", "הוא זקן", "הוא עני", "הוא עסוק"], "נאמר 'expect me to be happy'."], ["Where did he spend the day?", "איפה הוא בילה את היום?", ["In the mountains", "At home", "At work", "At a party"], ["בהרים", "בבית", "בעבודה", "במסיבה"], "נאמר 'in the mountains'."]],
    ),
    L(
      "Today's recipe is a simple apple cake that requires only five ingredients. First, mix the eggs and sugar until pale. Then add flour and the sliced apples. Bake for forty minutes at a medium temperature. The kitchen will smell wonderful, and you will not need any special skills.",
      "המתכון של היום הוא עוגת תפוחים פשוטה שדורשת רק חמישה מרכיבים. קודם ערבבו את הביצים והסוכר עד שהתערובת בהירה. אחר כך הוסיפו קמח ותפוחים פרוסים. אפו ארבעים דקות בטמפרטורה בינונית. המטבח יריח נפלא, ולא תצטרכו כישורים מיוחדים.",
      [["How many ingredients does the cake need?", "כמה מרכיבים העוגה דורשת?", ["Five", "Ten", "Two", "Twenty"], ["חמישה", "עשרה", "שניים", "עשרים"], "נאמר 'only five ingredients'."], ["How long should it bake?", "כמה זמן לאפות?", ["Forty minutes", "Ten minutes", "Two hours", "One hour"], ["ארבעים דקות", "עשר דקות", "שעתיים", "שעה"], "נאמר 'forty minutes'."]],
    ),
    L(
      "In our village, every family has a tradition on the first day of spring: we open all the windows and air the house for the whole morning. My grandmother says that it pushes the winter out. I am not sure about that, but the house always feels lighter afterwards.",
      "בכפר שלנו לכל משפחה יש מסורת ביום הראשון של האביב: אנחנו פותחים את כל החלונות ומאווררים את הבית כל הבוקר. סבתא שלי אומרת שזה מגרש את החורף. אני לא בטוח לגבי זה, אבל הבית תמיד מרגיש קל יותר אחר כך.",
      [["What is the tradition?", "מהי המסורת?", ["Opening all the windows", "Painting the house", "Cooking", "Dancing"], ["לפתוח את כל החלונות", "לצבוע את הבית", "לבשל", "לרקוד"], "נאמר 'open all the windows'."], ["When is it done?", "מתי עושים זאת?", ["On the first day of spring", "At night", "In winter", "On birthdays"], ["ביום הראשון של האביב", "בלילה", "בחורף", "בימי הולדת"], "נאמר 'first day of spring'."]],
    ),
    L(
      "As a child, I was the slowest runner in my class. I used to finish last in every race, and the other children laughed. My father said that it did not matter, as long as I finished. Today, I run long races, and I still finish near the end, but I always smile at the finish line.",
      "כילד הייתי הרץ האיטי ביותר בכיתה. נהגתי לסיים אחרון בכל מרוץ, והילדים האחרים צחקו. אבא שלי אמר שלא משנה, כל עוד אני מסיים. היום אני רץ מרוצים ארוכים, ועדיין מסיים קרוב לסוף, אבל תמיד מחייך בקו הסיום.",
      [["How did he finish races as a child?", "איך הוא סיים מרוצים כילד?", ["Last", "First", "Second", "He never ran"], ["אחרון", "ראשון", "שני", "הוא לא רץ"], "נאמר 'finish last'."], ["What did his father say?", "מה אביו אמר?", ["It does not matter as long as you finish", "Run faster", "Stop running", "Eat more"], ["לא משנה כל עוד מסיימים", "רוץ מהר יותר", "הפסק לרוץ", "אכול יותר"], "נאמר 'as long as I finished'."]],
    ),
    L(
      "Our bakery is celebrating its fiftieth birthday this Saturday. Everyone is invited to taste the original recipe that my grandfather used in the first year. The first twenty customers will receive a small loaf for free, and children can decorate their own cookies at the back of the shop.",
      "המאפייה שלנו חוגגת יום הולדת חמישים ביום שבת. כולם מוזמנים לטעום את המתכון המקורי שסבא שלי השתמש בו בשנה הראשונה. עשרים הלקוחות הראשונים יקבלו כיכר קטנה בחינם, וילדים יכולים לקשט עוגיות משלהם בחלק האחורי של החנות.",
      [["How old is the bakery?", "בת כמה המאפייה?", ["Fifty years", "Five years", "One year", "Twenty years"], ["חמישים שנה", "חמש שנים", "שנה", "עשרים שנה"], "נאמר 'fiftieth birthday'."], ["What can children do?", "מה ילדים יכולים לעשות?", ["Decorate cookies", "Bake bread", "Wash dishes", "Sing"], ["לקשט עוגיות", "לאפות לחם", "לשטוף כלים", "לשיר"], "נאמר 'decorate their own cookies'."]],
    ),
    L(
      "The secret to a good friendship is not seeing each other every day. It is being able to meet after a year and continue as if no time had passed. I have a friend like that. We speak only twice a year, but when we do, the conversation never stops.",
      "הסוד לחברות טובה הוא לא לראות זה את זה כל יום. הוא להיות מסוגלים להיפגש אחרי שנה ולהמשיך כאילו לא עבר זמן. יש לי חבר כזה. אנחנו מדברים רק פעמיים בשנה, אבל כשאנחנו מדברים, השיחה אף פעם לא נפסקת.",
      [["How often do they speak?", "באיזו תדירות הם מדברים?", ["Twice a year", "Every day", "Every week", "Never"], ["פעמיים בשנה", "כל יום", "כל שבוע", "אף פעם"], "נאמר 'only twice a year'."], ["What is the secret?", "מהו הסוד?", ["Meeting after a year as if no time passed", "Seeing each other daily", "Sending gifts", "Living together"], ["להיפגש אחרי שנה כאילו לא עבר זמן", "להתראות כל יום", "לשלוח מתנות", "לגור יחד"], "נאמר 'as if no time had passed'."]],
    ),
    L(
      "If you often feel tired in the afternoon, try a short walk instead of another coffee. Fresh air and gentle movement wake the body more gently than caffeine. Many workers who started this habit say that they feel more energetic and also sleep better at night.",
      "אם אתם מרגישים עייפים לעיתים קרובות אחר הצהריים, נסו הליכה קצרה במקום עוד קפה. אוויר צח ותנועה עדינה מעירים את הגוף בעדינות רבה יותר מקפאין. עובדים רבים שהתחילו את ההרגל הזה אומרים שהם מרגישים אנרגטיים יותר וגם ישנים טוב יותר בלילה.",
      [["What is the advice?", "מהי העצה?", ["Take a short walk", "Drink more coffee", "Sleep at work", "Eat sugar"], ["ללכת הליכה קצרה", "לשתות עוד קפה", "לישון בעבודה", "לאכול סוכר"], "נאמר 'a short walk instead of another coffee'."], ["What else improves?", "מה עוד משתפר?", ["Sleep at night", "Eyesight", "Hearing", "Memory only"], ["השינה בלילה", "הראייה", "השמיעה", "זיכרון בלבד"], "נאמר 'sleep better at night'."]],
    ),
    L(
      "The wedding was supposed to be small, but somehow half of the village came. We had planned for fifty people, and two hundred appeared. The cook looked at the food, then at the guests, and calmly said that there was a lot of bread. We ate, we danced, and nobody left hungry.",
      "החתונה הייתה אמורה להיות קטנה, אבל איכשהו חצי כפר הגיע. תכננו לחמישים איש, והופיעו מאתיים. הטבח הסתכל על האוכל, אחר כך על האורחים, ואמר ברוגע שיש הרבה לחם. אכלנו, רקדנו ואף אחד לא עזב רעב.",
      [["How many guests came?", "כמה אורחים הגיעו?", ["Two hundred", "Fifty", "Ten", "Five hundred"], ["מאתיים", "חמישים", "עשרה", "חמש מאות"], "נאמר 'two hundred appeared'."], ["What did the cook say?", "מה הטבח אמר?", ["There was a lot of bread", "There was no food", "He was leaving", "It was late"], ["יש הרבה לחם", "אין אוכל", "הוא עוזב", "מאוחר"], "נאמר 'there was a lot of bread'."]],
    ),
    L(
      "I used to think that my grandmother was strict because she cared little about fun. Years later, I understood that she worked two jobs so that I could go to school. Her rules were her way of telling me that I mattered. I wish that I had thanked her while she was still alive.",
      "פעם חשבתי שסבתא שלי קפדנית כי לא אכפת לה מכיף. שנים אחר כך הבנתי שהיא עבדה בשתי עבודות כדי שאוכל ללכת לבית ספר. הכללים שלה היו הדרך שלה לומר שאני חשוב. הלוואי שהודיתי לה בעודה בחיים.",
      [["Why was the grandmother strict?", "למה סבתא הייתה קפדנית?", ["She cared about him", "She disliked fun", "She was bored", "She was old"], ["אכפת לה ממנו", "היא לא אהבה כיף", "היא השתעממה", "היא הייתה זקנה"], "נאמר 'her way of telling me that I mattered'."], ["What does he regret?", "על מה הוא מצטער?", ["Not thanking her", "Leaving school", "Moving", "Working"], ["שלא הודה לה", "שעזב בית ספר", "שעבר דירה", "שעבד"], "נאמר 'thanked her'."]],
    ),
    L(
      "To make a good first impression, smile, make eye contact and listen carefully. Do not look at your phone, even for a second. People remember how you made them feel more than what you said. And if you forget someone's name, simply ask again. Most people prefer that to a wrong guess.",
      "כדי ליצור רושם ראשוני טוב, חייכו, צרו קשר עין והקשיבו בקפידה. אל תסתכלו בטלפון, אפילו לשנייה. אנשים זוכרים איך גרמתם להם להרגיש יותר ממה שאמרתם. ואם שכחתם שם של מישהו, פשוט שאלו שוב. רוב האנשים מעדיפים את זה על ניחוש שגוי.",
      [["What should you not look at?", "במה לא להסתכל?", ["Your phone", "Their eyes", "The room", "The clock"], ["בטלפון", "בעיניים שלהם", "בחדר", "בשעון"], "נאמר 'do not look at your phone'."], ["What if you forget a name?", "מה אם שכחתם שם?", ["Ask again", "Guess", "Leave", "Stay silent"], ["לשאול שוב", "לנחש", "לעזוב", "לשתוק"], "נאמר 'simply ask again'."]],
    ),
    L(
      "The soccer club is looking for volunteers to help the youth team. You do not need to be an expert. We need people who can carry equipment, bring water or simply cheer from the side. The children play every Saturday morning, and they always say that having parents there makes them braver.",
      "מועדון הכדורגל מחפש מתנדבים שיעזרו לקבוצת הנוער. אין צורך להיות מומחים. אנחנו צריכים אנשים שיכולים לשאת ציוד, להביא מים או פשוט לעודד מהצד. הילדים משחקים כל שבת בבוקר, והם תמיד אומרים שנוכחות הורים גורמת להם להיות אמיצים יותר.",
      [["When do the children play?", "מתי הילדים משחקים?", ["Saturday morning", "Monday night", "Sunday noon", "Every day"], ["שבת בבוקר", "ליל שני", "ראשון בצהריים", "כל יום"], "נאמר 'every Saturday morning'."], ["What does having parents there do?", "מה נוכחות הורים עושה?", ["Makes the children braver", "Makes noise", "Costs money", "Slows the game"], ["הופכת את הילדים לאמיצים יותר", "יוצרת רעש", "עולה כסף", "מאטה את המשחק"], "נאמר 'makes them braver'."]],
    ),
    L(
      "A strange thing happened to me yesterday. I was walking in the street, and a stranger gave me a flower and said that I looked like I needed one. He was right. I had had a terrible day, and that small flower made me smile for the first time in hours.",
      "דבר מוזר קרה לי אתמול. הלכתי ברחוב, ואדם זר נתן לי פרח ואמר שנראה לו שאני צריך אחד. הוא צדק. היה לי יום נורא, והפרח הקטן הזה גרם לי לחייך בפעם הראשונה אחרי שעות.",
      [["What did the stranger give him?", "מה הזר נתן לו?", ["A flower", "A book", "A coin", "A map"], ["פרח", "ספר", "מטבע", "מפה"], "נאמר 'gave me a flower'."], ["How had his day been?", "איך היה היום שלו?", ["Terrible", "Wonderful", "Boring", "Short"], ["נורא", "נפלא", "משעמם", "קצר"], "נאמר 'a terrible day'."]],
    ),
    L(
      "When you travel with children, always carry a small bag with snacks, a book and a change of clothes. Delays are almost certain, and a hungry child is the fastest way to ruin a trip. A few simple toys can also save you hours of complaints.",
      "כשנוסעים עם ילדים, תמיד שאו תיק קטן עם חטיפים, ספר ובגדים להחלפה. עיכובים כמעט בטוחים, וילד רעב הוא הדרך המהירה ביותר להרוס טיול. כמה צעצועים פשוטים יכולים גם לחסוך לכם שעות של תלונות.",
      [["What should you carry?", "מה כדאי לשאת?", ["Snacks, a book and clothes", "A tent", "Money only", "A phone only"], ["חטיפים, ספר ובגדים", "אוהל", "כסף בלבד", "טלפון בלבד"], "נאמר 'snacks, a book and a change of clothes'."], ["What ruins a trip fastest?", "מה הורס טיול הכי מהר?", ["A hungry child", "Rain", "A map", "A bag"], ["ילד רעב", "גשם", "מפה", "תיק"], "נאמר 'a hungry child'."]],
    ),
    L(
      "After the match, the players of both teams shook hands, and the winning captain gave his medal to the other side. Reporters were amazed. When asked why, he explained that the opponent had played better for most of the game, and that he only won because of luck. The crowd stood and applauded.",
      "אחרי המשחק שחקני שתי הקבוצות לחצו ידיים, וקפטן הקבוצה המנצחת נתן את המדליה שלו לצד השני. עיתונאים היו נדהמים. כששאלו למה, הוא הסביר שהיריב שיחק טוב יותר רוב המשחק, ושהוא ניצח רק בגלל מזל. הקהל קם ומחא כפיים.",
      [["What did the winning captain do?", "מה קפטן המנצחים עשה?", ["Gave his medal away", "Left", "Cried", "Shouted"], ["נתן את המדליה שלו", "עזב", "בכה", "צעק"], "נאמר 'gave his medal to the other side'."], ["What did the crowd do?", "מה הקהל עשה?", ["Stood and applauded", "Left", "Booed", "Slept"], ["קם ומחא כפיים", "עזב", "שרק בוז", "ישן"], "נאמר 'stood and applauded'."]],
    ),
    L(
      "My mother taught me that the best gift is time. She never gave expensive presents, but every Friday she took me for a walk and let me talk for as long as I liked. Today, I cannot remember a single present from my childhood, but I remember every one of those walks.",
      "אמא שלי לימדה אותי שהמתנה הטובה ביותר היא זמן. היא מעולם לא נתנה מתנות יקרות, אבל בכל יום שישי לקחה אותי להליכה ונתנה לי לדבר כל עוד רציתי. היום אני לא זוכר מתנה אחת מילדותי, אבל אני זוכר כל אחת מההליכות האלה.",
      [["What did she say is the best gift?", "מהי המתנה הטובה ביותר לדבריה?", ["Time", "Money", "Toys", "Books"], ["זמן", "כסף", "צעצועים", "ספרים"], "נאמר 'the best gift is time'."], ["What did they do every Friday?", "מה הם עשו כל יום שישי?", ["Went for a walk", "Went shopping", "Cooked", "Watched television"], ["הלכו לטייל", "הלכו לקניות", "בישלו", "צפו בטלוויזיה"], "נאמר 'took me for a walk'."]],
    ),
    L(
      "This is a reminder to all residents: from next month, trash will be collected on Tuesday and Friday, not on Monday. Please put your bins outside before seven in the morning. Bins with broken lids will not be collected, so check them carefully. Thank you for helping to keep our street clean.",
      "זו תזכורת לכל התושבים: מהחודש הבא הזבל ייאסף בימי שלישי ושישי ולא ביום שני. אנא הוציאו את הפחים לפני שבע בבוקר. פחים עם מכסים שבורים לא ייאספו, אז בדקו אותם בקפידה. תודה שאתם עוזרים לשמור על ניקיון הרחוב שלנו.",
      [["When will trash be collected?", "מתי הזבל ייאסף?", ["Tuesday and Friday", "Monday", "Sunday", "Every day"], ["שלישי ושישי", "שני", "ראשון", "כל יום"], "נאמר 'Tuesday and Friday'."], ["Which bins will not be collected?", "אילו פחים לא ייאספו?", ["With broken lids", "Full ones", "Blue ones", "Heavy ones"], ["עם מכסים שבורים", "מלאים", "כחולים", "כבדים"], "נאמר 'broken lids will not be collected'."]],
    ),
    L(
      "I have never been good at drawing, but last year, I joined an evening art class for adults. At first, my pictures looked like those of a five-year-old. The teacher said that the point was not to draw well, but to look carefully. I now notice details that I never saw before.",
      "אף פעם לא הייתי טוב בציור, אבל בשנה שעברה הצטרפתי לשיעור ערב באמנות למבוגרים. בהתחלה התמונות שלי נראו כמו של ילד בן חמש. המורה אמר שהנקודה היא לא לצייר יפה אלא להסתכל בקפידה. עכשיו אני שם לב לפרטים שמעולם לא ראיתי.",
      [["What class did he join?", "לאיזה שיעור הוא הצטרף?", ["An art class", "A cooking class", "A music class", "A dance class"], ["שיעור אמנות", "שיעור בישול", "שיעור מוזיקה", "שיעור ריקוד"], "נאמר 'art class for adults'."], ["What did the teacher say?", "מה המורה אמר?", ["Look carefully", "Draw fast", "Use color", "Do not stop"], ["להסתכל בקפידה", "לצייר מהר", "להשתמש בצבע", "לא להפסיק"], "נאמר 'to look carefully'."]],
    ),
    L(
      "People who live in small villages often know all their neighbors by name. In big cities, it is possible to live next to someone for twenty years and never speak. Some cities now organize street parties once a year, hoping that a few hours of music and food can break the silence.",
      "אנשים שגרים בכפרים קטנים מכירים לעיתים קרובות את כל שכניהם בשמם. בערים גדולות אפשר לגור ליד מישהו עשרים שנה ולא לדבר אף פעם. כמה ערים מארגנות עכשיו מסיבות רחוב פעם בשנה, בתקווה שכמה שעות של מוזיקה ואוכל יכולות לשבור את השקט.",
      [["Who knows neighbors by name?", "מי מכיר שכנים בשמם?", ["People in small villages", "City people", "Children", "Tourists"], ["אנשים בכפרים קטנים", "אנשי העיר", "ילדים", "תיירים"], "נאמר 'small villages... by name'."], ["What do some cities organize?", "מה כמה ערים מארגנות?", ["Street parties", "Races", "Exams", "Markets"], ["מסיבות רחוב", "מרוצים", "מבחנים", "שווקים"], "נאמר 'street parties'."]],
    ),
    L(
      "Last night, the power went out, so we decided to play board games by candlelight. My brother won every game, and my sister accused him of cheating. We argued, we laughed, and at midnight, we realized that we had not touched our phones for five hours. It was the best evening in months.",
      "אמש החשמל נפל, אז החלטנו לשחק משחקי קופסה לאור נרות. אחי ניצח בכל משחק, ואחותי האשימה אותו ברמאות. התווכחנו, צחקנו, ובחצות הבנו שלא נגענו בטלפונים חמש שעות. זה היה הערב הטוב ביותר מזה חודשים.",
      [["What did they play?", "במה הם שיחקו?", ["Board games", "Soccer", "Cards only", "Video games"], ["משחקי קופסה", "כדורגל", "קלפים בלבד", "משחקי וידאו"], "נאמר 'board games'."], ["How long did they not touch phones?", "כמה זמן לא נגעו בטלפונים?", ["Five hours", "One hour", "A day", "Ten minutes"], ["חמש שעות", "שעה", "יום", "עשר דקות"], "נאמר 'five hours'."]],
    ),
    L(
      "When you are learning to play an instrument, practice a little every day rather than a lot once a week. The brain learns by repetition, and short daily sessions are far more effective. Even ten minutes help. After a month, you will be surprised at how your fingers know where to go.",
      "כשלומדים לנגן בכלי, התאמנו קצת כל יום ולא הרבה פעם בשבוע. המוח לומד באמצעות חזרה, ואימונים יומיים קצרים יעילים הרבה יותר. אפילו עשר דקות עוזרות. אחרי חודש תופתעו איך האצבעות שלכם יודעות לאן ללכת.",
      [["How should you practice?", "איך כדאי להתאמן?", ["A little every day", "A lot once a week", "Only on weekends", "Never"], ["קצת כל יום", "הרבה פעם בשבוע", "רק בסופי שבוע", "אף פעם"], "נאמר 'a little every day'."], ["How much time already helps?", "כמה זמן כבר עוזר?", ["Ten minutes", "Ten hours", "One second", "One day"], ["עשר דקות", "עשר שעות", "שנייה", "יום"], "נאמר 'Even ten minutes help'."]],
    ),
    L(
      "My brother and I never agreed about anything as children. He liked loud music, and I liked quiet. He ate everything, and I was fussy. Yet, when he left home to study abroad, the house felt empty, and I wrote him a long letter. We have been the best of friends ever since.",
      "אחי ואני מעולם לא הסכמנו על שום דבר כילדים. הוא אהב מוזיקה חזקה ואני אהבתי שקט. הוא אכל הכול ואני הייתי בררן. ובכל זאת כשעזב את הבית ללמוד בחו״ל, הבית הרגיש ריק, וכתבתי לו מכתב ארוך. אנחנו החברים הכי טובים מאז.",
      [["Did they agree as children?", "האם הסכימו כילדים?", ["No, about nothing", "Yes, always", "Sometimes", "Only about food"], ["לא, על כלום", "כן, תמיד", "לפעמים", "רק על אוכל"], "נאמר 'never agreed about anything'."], ["What did the writer do when he left?", "מה הכותב עשה כשהוא עזב?", ["Wrote him a letter", "Called him", "Visited him", "Forgot him"], ["כתב לו מכתב", "התקשר אליו", "ביקר אותו", "שכח אותו"], "נאמר 'wrote him a long letter'."]],
    ),
    L(
      "Welcome to the city tour. Our first stop is the old fountain, where visitors traditionally throw a coin and make a wish. Legend says that the coin must be thrown with the left hand over the right shoulder. Each year, the city collects the money and gives it to a children's hospital.",
      "ברוכים הבאים לסיור בעיר. התחנה הראשונה שלנו היא המזרקה הישנה, שם מבקרים זורקים באופן מסורתי מטבע ומבקשים משאלה. האגדה אומרת שצריך לזרוק את המטבע ביד שמאל מעל הכתף הימנית. בכל שנה העיר אוספת את הכסף ונותנת אותו לבית חולים לילדים.",
      [["What do visitors throw?", "מה מבקרים זורקים?", ["A coin", "A stone", "A flower", "A ball"], ["מטבע", "אבן", "פרח", "כדור"], "נאמר 'throw a coin and make a wish'."], ["Where does the money go?", "לאן הכסף הולך?", ["A children's hospital", "The mayor", "A school", "A bank"], ["בית חולים לילדים", "ראש העיר", "בית ספר", "בנק"], "נאמר 'a children's hospital'."]],
    ),
    L(
      "I once spent a whole summer in a village without electricity. At first, I missed the television and the internet, but slowly I began to enjoy the evenings. We sat outside, watched the stars and listened to the old people telling stories. I returned home feeling lighter than when I left.",
      "פעם ביליתי קיץ שלם בכפר בלי חשמל. בהתחלה התגעגעתי לטלוויזיה ולאינטרנט, אבל לאט לאט התחלתי ליהנות מהערבים. ישבנו בחוץ, התבוננו בכוכבים והקשבנו לזקנים מספרים סיפורים. חזרתי הביתה מרגיש קל יותר מכפי שיצאתי.",
      [["What did the village lack?", "מה היה חסר בכפר?", ["Electricity", "Water", "Food", "People"], ["חשמל", "מים", "אוכל", "אנשים"], "נאמר 'without electricity'."], ["What did they do in the evenings?", "מה הם עשו בערבים?", ["Watched stars and listened to stories", "Watched television", "Worked", "Slept"], ["הסתכלו בכוכבים והקשיבו לסיפורים", "צפו בטלוויזיה", "עבדו", "ישנו"], "נאמר 'watched the stars and listened'."]],
    ),
  ],
};
