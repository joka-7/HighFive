// Round 20 of additional Reading and Listening content — B1, batch 4 (30 + 30).
//
// Same shape as rounds 17–19. Themes: technology, media, money, work and study.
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

export const MORE_READINGS20 = {
  B1: [
    R(
      "Saving for a Bike (חוסכים לאופניים)",
      "When I was twelve, I wanted a bicycle, but my parents could not afford it. So I washed cars on weekends and put every coin in a jar. It took me eight months. The day I bought the bike, I did not ride it for an hour. I just stood in the shop and looked at it. Nothing I have bought since has made me feel so rich.",
      "כשהייתי בן שתים עשרה רציתי אופניים, אבל ההורים שלי לא יכלו להרשות לעצמם. אז שטפתי מכוניות בסופי שבוע והכנסתי כל מטבע לצנצנת. זה לקח לי שמונה חודשים. ביום שקניתי את האופניים, לא רכבתי עליהם שעה. פשוט עמדתי בחנות והסתכלתי עליהם. שום דבר שקניתי מאז לא גרם לי להרגיש כל כך עשיר.",
      [["afford", "verb", "להיות מסוגל לשלם", "I cannot afford a new car.", "להרשות לעצמו"], ["jar", "noun", "כלי זכוכית עם מכסה", "Put the coins in the jar.", "צנצנת"]],
      [["How did the writer get the money?", "איך הכותב השיג את הכסף?", ["He washed cars", "He sold books", "He found it", "His parents gave it"], ["הוא שטף מכוניות", "הוא מכר ספרים", "הוא מצא אותו", "ההורים נתנו"], "כתוב 'I washed cars on weekends'."], ["How long did it take?", "כמה זמן זה לקח?", ["Eight months", "Eight days", "Two years", "One month"], ["שמונה חודשים", "שמונה ימים", "שנתיים", "חודש"], "כתוב 'It took me eight months'."]],
    ),
    R(
      "The Online Meeting (הפגישה המקוונת)",
      "During my first online meeting, I forgot to turn off my microphone and sang along with the radio. Twelve colleagues heard me, and my manager began to laugh. I wanted to hide under the desk. The next day, nobody mentioned it, except one person who said that I had a nice voice. Since then, I always check the microphone twice.",
      "בפגישה המקוונת הראשונה שלי שכחתי לכבות את המיקרופון ושרתי יחד עם הרדיו. שנים עשר עמיתים שמעו אותי, והמנהלת שלי התחילה לצחוק. רציתי להתחבא מתחת לשולחן. למחרת אף אחד לא הזכיר את זה, חוץ מאדם אחד שאמר שיש לי קול יפה. מאז אני תמיד בודק את המיקרופון פעמיים.",
      [["microphone", "noun", "מכשיר שקולט קול", "Turn on the microphone.", "מיקרופון"], ["mention", "verb", "להגיד בקצרה", "Do not mention it.", "להזכיר"]],
      [["What did the writer forget to do?", "מה הכותב שכח לעשות?", ["Turn off the microphone", "Turn on the camera", "Send a message", "Arrive early"], ["לכבות את המיקרופון", "להדליק את המצלמה", "לשלוח הודעה", "להגיע מוקדם"], "כתוב 'forgot to turn off my microphone'."], ["What does he do now?", "מה הוא עושה עכשיו?", ["Checks the microphone twice", "Never joins meetings", "Uses a phone", "Sings more"], ["בודק את המיקרופון פעמיים", "אף פעם לא מצטרף לפגישות", "משתמש בטלפון", "שר יותר"], "כתוב 'I always check the microphone twice'."]],
    ),
    R(
      "A Message From the Bank (הודעה מהבנק)",
      "I received a message that said my bank account was in danger and that I should click a link immediately. I almost clicked, because I was tired and worried. Then I noticed that the address of the sender was strange, and the message had spelling mistakes. I called my bank, and they told me it was a trick. A moment of patience saved my savings.",
      "קיבלתי הודעה שאמרה שחשבון הבנק שלי בסכנה ושעליי ללחוץ מיד על קישור. כמעט לחצתי, כי הייתי עייף ודואג. אז שמתי לב שכתובת השולח מוזרה, ובהודעה היו שגיאות כתיב. התקשרתי לבנק, והם אמרו לי שזו הטעיה. רגע של סבלנות הציל את החסכונות שלי.",
      [["trick", "noun", "דבר שנעשה כדי להטעות", "It was a trick.", "הטעיה"], ["savings", "noun", "כסף שחסכת", "He spent all his savings.", "חסכונות"]],
      [["What was strange about the message?", "מה היה מוזר בהודעה?", ["The sender's address and spelling mistakes", "The color", "The length", "The time"], ["כתובת השולח ושגיאות כתיב", "הצבע", "האורך", "השעה"], "כתוב 'the address of the sender was strange'."], ["What did the writer do?", "מה הכותב עשה?", ["Called the bank", "Clicked the link", "Deleted his account", "Ignored it"], ["התקשר לבנק", "לחץ על הקישור", "מחק את החשבון", "התעלם"], "כתוב 'I called my bank'."]],
    ),
    R(
      "My Grandfather's Radio (הרדיו של סבא)",
      "My grandfather had an old radio on the kitchen shelf, and every evening he listened to the news. When he died, I took it home. The radio did not work, so I took it to a repair shop. The old man in the shop fixed it in an afternoon. Now the news fills my kitchen again, and for a moment, I feel that he is sitting beside me.",
      "לסבא שלי היה רדיו ישן על מדף המטבח, ובכל ערב הוא הקשיב לחדשות. כשהוא מת, לקחתי את הרדיו הביתה. הרדיו לא עבד, אז לקחתי אותו לחנות תיקונים. הזקן בחנות תיקן אותו באחר צהריים אחד. עכשיו החדשות ממלאות את המטבח שלי שוב, ולרגע אני מרגיש שהוא יושב לידי.",
      [["shelf", "noun", "לוח על הקיר לדברים", "The radio is on the shelf.", "מדף"], ["repair", "verb", "לגרום למשהו שבור לעבוד שוב", "I repair old radios.", "לתקן"]],
      [["What did the grandfather do every evening?", "מה סבא עשה בכל ערב?", ["Listened to the news", "Cooked", "Read a book", "Walked"], ["הקשיב לחדשות", "בישל", "קרא ספר", "הלך"], "כתוב 'every evening he listened to the news'."], ["Who fixed the radio?", "מי תיקן את הרדיו?", ["An old man in a shop", "The writer", "A friend", "His father"], ["זקן בחנות", "הכותב", "חבר", "אביו"], "כתוב 'The old man in the shop fixed it'."]],
    ),
    R(
      "The Job Interview (ראיון העבודה)",
      "I prepared for the interview for a week, but when I sat in the room, my mind went blank. The manager noticed and asked me a simple question: what do you enjoy doing in your free time? I started to talk about cooking, and slowly I relaxed. In the end, they did not hire me because of my answers, but because I was honest about being nervous.",
      "התכוננתי לראיון שבוע, אבל כשישבתי בחדר, המוח שלי התרוקן. המנהל שם לב ושאל שאלה פשוטה: מה אתה אוהב לעשות בזמן הפנוי? התחלתי לדבר על בישול, ולאט לאט נרגעתי. בסוף הם קיבלו אותי לא בגלל התשובות שלי, אלא בגלל שהייתי כן לגבי זה שאני לחוץ.",
      [["interview", "noun", "שיחה לפני קבלה לעבודה", "I have an interview today.", "ראיון"], ["honest", "adjective", "אומר את האמת", "She is an honest person.", "כן"]],
      [["What happened when he sat in the room?", "מה קרה כשהוא ישב בחדר?", ["His mind went blank", "He fell asleep", "He ran away", "He cried"], ["המוח שלו התרוקן", "הוא נרדם", "הוא ברח", "הוא בכה"], "כתוב 'my mind went blank'."], ["Why did they hire him?", "למה הם קיבלו אותו?", ["He was honest about being nervous", "He knew everything", "He was early", "He was rich"], ["הוא היה כן לגבי הלחץ שלו", "הוא ידע הכול", "הוא הגיע מוקדם", "הוא היה עשיר"], "כתוב 'because I was honest about being nervous'."]],
    ),
    R(
      "Paying by Phone (משלמים בטלפון)",
      "My grandmother still pays for everything in cash. She says that numbers on a screen are not real money. Last week I showed her how to pay with a phone, and she was surprised by the speed. Then she asked, \u201cBut where does the money go?\u201d I realized that I did not know how to explain it, and we ended up laughing.",
      "סבתא שלי עדיין משלמת הכול במזומן. היא אומרת שמספרים על מסך אינם כסף אמיתי. בשבוע שעבר הראיתי לה איך לשלם בטלפון, והיא הופתעה מהמהירות. אז היא שאלה, \u201cאבל לאן הכסף הולך?\u201d הבנתי שאני לא יודע איך להסביר, ובסוף צחקנו.",
      [["cash", "noun", "כסף בשטרות ומטבעות", "I paid in cash.", "מזומן"], ["speed", "noun", "כמה מהר משהו קורה", "The speed was amazing.", "מהירות"]],
      [["How does the grandmother usually pay?", "איך סבתא בדרך כלל משלמת?", ["In cash", "By phone", "By card", "She does not pay"], ["במזומן", "בטלפון", "בכרטיס", "היא לא משלמת"], "כתוב 'pays for everything in cash'."], ["What did she ask?", "מה היא שאלה?", ["Where does the money go?", "How much is it?", "Who made it?", "When can I stop?"], ["לאן הכסף הולך?", "כמה זה עולה?", "מי יצר את זה?", "מתי אפשר להפסיק?"], "כתוב 'where does the money go?'."]],
    ),
    R(
      "A Day Without the Internet (יום בלי אינטרנט)",
      "The internet in our building stopped working on Tuesday and came back only on Thursday. At first I felt lost. I could not read the news, check the weather or watch anything. So I cleaned the apartment, called an old friend and finished a book that I had started two years ago. When the internet came back, I turned it on with less excitement than I expected.",
      "האינטרנט בבניין שלנו הפסיק לעבוד ביום שלישי וחזר רק ביום חמישי. בהתחלה הרגשתי אבוד. לא יכולתי לקרוא חדשות, לבדוק מזג אוויר או לצפות בשום דבר. אז ניקיתי את הדירה, התקשרתי לחבר ישן וסיימתי ספר שהתחלתי לפני שנתיים. כשהאינטרנט חזר, הדלקתי אותו בפחות התרגשות ממה שציפיתי.",
      [["lost", "adjective", "לא יודע מה לעשות", "I felt lost without it.", "אבוד"], ["excitement", "noun", "תחושה חזקה של שמחה", "She jumped with excitement.", "התרגשות"]],
      [["How long was the internet down?", "כמה זמן האינטרנט היה מושבת?", ["Two days", "Two hours", "A week", "A month"], ["יומיים", "שעתיים", "שבוע", "חודש"], "כתוב 'on Tuesday and came back only on Thursday'."], ["What did the writer do instead?", "מה הכותב עשה במקום?", ["Finished an old book", "Went on a trip", "Slept", "Watched TV"], ["סיים ספר ישן", "יצא לטיול", "ישן", "צפה בטלוויזיה"], "כתוב 'finished a book that I had started two years ago'."]],
    ),
    R(
      "The Office Plant (הצמח במשרד)",
      "Three years ago a colleague gave me a small plant for my desk. I almost forgot about it, but I watered it every Friday. Today it is as tall as I am and covers the whole window. Visitors always ask me what my secret is, and I tell them that I have none. A little attention, given regularly, is more powerful than a lot of attention given rarely.",
      "לפני שלוש שנים עמית נתן לי צמח קטן לשולחן. כמעט שכחתי ממנו, אבל השקיתי אותו בכל יום שישי. היום הוא גבוה כמוני ומכסה את כל החלון. מבקרים תמיד שואלים אותי מה הסוד שלי, ואני אומר להם שאין לי. מעט תשומת לב, שניתנת בקביעות, חזקה יותר מהרבה תשומת לב שניתנת לעיתים רחוקות.",
      [["water", "verb", "לתת מים לצמח", "Water the flowers.", "להשקות"], ["regularly", "adverb", "באותו זמן שוב ושוב", "Exercise regularly.", "בקביעות"]],
      [["How often did he water the plant?", "באיזו תדירות הוא השקה את הצמח?", ["Every Friday", "Every day", "Once a month", "Never"], ["בכל יום שישי", "כל יום", "פעם בחודש", "אף פעם"], "כתוב 'watered it every Friday'."], ["What is the lesson of the story?", "מהו הלקח של הסיפור?", ["Regular small attention is powerful", "Plants need sun", "Gifts are bad", "Work is hard"], ["לתשומת לב קטנה וקבועה יש כוח רב", "צמחים צריכים שמש", "מתנות הן דבר רע", "העבודה קשה"], "כתוב 'A little attention, given regularly'."]],
    ),
    R(
      "The Last Day at School (היום האחרון בבית הספר)",
      "On the last day of school, our teacher asked each of us to write a letter to ourselves, to be opened in ten years. I wrote that I hoped to be a pilot. Last month the teacher called and sent me the letter. I am now an accountant, and I have never flown a plane. But I laughed when I read it, and I booked my first flying lesson the same day.",
      "ביום האחרון בבית הספר המורה שלנו ביקשה מכל אחד לכתוב מכתב לעצמו, שייפתח בעוד עשר שנים. כתבתי שאני מקווה להיות טייס. בחודש שעבר המורה התקשרה ושלחה לי את המכתב. אני עכשיו רואה חשבון ומעולם לא הטסתי מטוס. אבל צחקתי כשקראתי אותו, וקבעתי את שיעור הטיסה הראשון שלי באותו יום.",
      [["accountant", "noun", "מי שעובד עם מספרים וכסף", "My uncle is an accountant.", "רואה חשבון"], ["pilot", "noun", "מי שמטיס מטוס", "The pilot is flying.", "טייס"]],
      [["What did the writer hope to be at school?", "מה הכותב קיווה להיות בבית הספר?", ["A pilot", "A doctor", "A teacher", "A cook"], ["טייס", "רופא", "מורה", "טבח"], "כתוב 'I hoped to be a pilot'."], ["What did he do after reading the letter?", "מה הוא עשה אחרי שקרא את המכתב?", ["Booked a flying lesson", "Quit his job", "Wrote a new letter", "Called a friend"], ["קבע שיעור טיסה", "התפטר", "כתב מכתב חדש", "התקשר לחבר"], "כתוב 'booked my first flying lesson'."]],
    ),
    R(
      "Why I Left Social Media (למה עזבתי רשתות חברתיות)",
      "I left social media a year ago and never went back. I used to spend two hours a day looking at the lives of people I hardly knew, and I always ended up feeling worse. Now I call my friends or meet them. It is more work, and I miss some news. But I have more time, and my head is quieter than it has been for a long time.",
      "עזבתי את הרשתות החברתיות לפני שנה ולא חזרתי. נהגתי לבלות שעתיים ביום בהסתכלות על חייהם של אנשים שבקושי הכרתי, ותמיד הרגשתי גרוע יותר. עכשיו אני מתקשר לחברים או פוגש אותם. זו יותר עבודה, ואני מפספס כמה חדשות. אבל יש לי יותר זמן והראש שלי שקט יותר משהיה זה זמן רב.",
      [["hardly", "adverb", "כמעט לא", "I hardly know him.", "בקושי"], ["media", "noun", "אמצעים לשידור חדשות", "Social media is popular.", "מדיה"]],
      [["How much time did he spend on social media?", "כמה זמן הוא בילה ברשתות?", ["Two hours a day", "Ten minutes", "All day", "Never"], ["שעתיים ביום", "עשר דקות", "כל היום", "אף פעם"], "כתוב 'two hours a day'."], ["What does he do now?", "מה הוא עושה עכשיו?", ["Calls or meets friends", "Reads the news", "Writes blogs", "Sleeps more"], ["מתקשר לחברים או פוגש אותם", "קורא חדשות", "כותב בלוגים", "ישן יותר"], "כתוב 'I call my friends or meet them'."]],
    ),
    R(
      "A New Machine at Work (מכונה חדשה בעבודה)",
      "Last year our factory installed a new machine that does the work of five people. The workers were worried about their jobs. The manager promised that nobody would be fired and offered training for new positions. Half a year later, the same workers manage three machines, and they earn more. It is not always as terrible as people expect.",
      "בשנה שעברה המפעל שלנו התקין מכונה חדשה שעושה את עבודתם של חמישה אנשים. העובדים חששו למקומות העבודה שלהם. המנהל הבטיח שאיש לא יפוטר והציע הכשרה לתפקידים חדשים. חצי שנה אחר כך אותם עובדים מנהלים שלוש מכונות, והם מרוויחים יותר. זה לא תמיד נורא כמו שאנשים מצפים.",
      [["install", "verb", "להרכיב ולהפעיל", "They installed a new machine.", "להתקין"], ["fire", "verb", "לסיים עבודה של אדם", "He was fired last week.", "לפטר"]],
      [["How many people does the machine replace?", "כמה אנשים המכונה מחליפה?", ["Five", "One", "Fifty", "Ten"], ["חמישה", "אחד", "חמישים", "עשרה"], "כתוב 'the work of five people'."], ["What did the manager promise?", "מה המנהל הבטיח?", ["That nobody would be fired", "More machines", "A vacation", "A party"], ["שאיש לא יפוטר", "עוד מכונות", "חופשה", "מסיבה"], "כתוב 'nobody would be fired'."]],
    ),
    R(
      "The Teacher Who Believed in Me (המורה שהאמינה בי)",
      "I was a poor student, and most teachers had stopped expecting anything from me. Then one teacher gave me a book and said, \u201cI think you will like this.\u201d I read it in two nights. She gave me another, and another. Years later I became a writer. I never told her, because I could not find the words, but she is in every page that I write.",
      "הייתי תלמיד חלש, ורוב המורים הפסיקו לצפות ממני למשהו. אז מורה אחת נתנה לי ספר ואמרה, \u201cאני חושבת שתאהב את זה.\u201d קראתי אותו בשני לילות. היא נתנה לי עוד אחד, ועוד אחד. שנים אחר כך הפכתי לסופר. אף פעם לא סיפרתי לה, כי לא מצאתי את המילים, אבל היא נמצאת בכל עמוד שאני כותב.",
      [["expect", "verb", "לחכות שמשהו יקרה", "I expect good news.", "לצפות"], ["writer", "noun", "מי שכותב ספרים", "He is a famous writer.", "סופר"]],
      [["What did the teacher give him?", "מה המורה נתנה לו?", ["A book", "A prize", "Money", "A letter"], ["ספר", "פרס", "כסף", "מכתב"], "כתוב 'gave me a book'."], ["What did he become?", "מה הוא הפך להיות?", ["A writer", "A teacher", "A doctor", "A pilot"], ["סופר", "מורה", "רופא", "טייס"], "כתוב 'I became a writer'."]],
    ),
    R(
      "Learning a Skill on Video (לומדים מיומנות מסרטון)",
      "When my washing machine stopped working, a repairman wanted a hundred dollars just to look at it. I decided to search the internet instead. A video showed me a small piece that was blocked with a coin. I opened the machine, took out the coin and everything worked. I saved the money, and I felt like a hero for the whole day.",
      "כשמכונת הכביסה שלי הפסיקה לעבוד, בעל מקצוע ביקש מאה דולר רק כדי להסתכל עליה. החלטתי לחפש באינטרנט במקום. סרטון הראה לי חלק קטן שנחסם במטבע. פתחתי את המכונה, הוצאתי את המטבע והכול עבד. חסכתי את הכסף והרגשתי כמו גיבור כל היום.",
      [["repairman", "noun", "אדם שמתקן דברים", "The repairman came today.", "בעל מקצוע"], ["hero", "noun", "אדם אמיץ", "He felt like a hero.", "גיבור"]],
      [["What was wrong with the machine?", "מה היה לא בסדר במכונה?", ["A coin blocked a part", "It was too old", "No water", "No power"], ["מטבע חסם חלק", "היא הייתה ישנה", "אין מים", "אין חשמל"], "כתוב 'blocked with a coin'."], ["How did he learn to fix it?", "איך הוא למד לתקן?", ["From an internet video", "From a book", "From a friend", "From the repairman"], ["מסרטון באינטרנט", "מספר", "מחבר", "מבעל המקצוע"], "כתוב 'A video showed me'."]],
    ),
    R(
      "A Quiet Revolution (מהפכה שקטה)",
      "In our company, we started a rule that emails are not sent after six in the evening or on weekends. At first, people worried that work would suffer. Instead, it improved. Workers came on Monday rested, and fewer people got sick. Nobody could prove why, but everyone felt it. The rule was the smallest change we ever made, and the most important.",
      "בחברה שלנו הנהגנו כלל שלפיו לא שולחים מיילים אחרי שש בערב או בסופי שבוע. בהתחלה אנשים חששו שהעבודה תיפגע. במקום זה היא השתפרה. העובדים הגיעו ביום שני רעננים, ופחות אנשים חלו. אף אחד לא יכול היה להוכיח למה, אבל כולם הרגישו זאת. הכלל היה השינוי הקטן ביותר שעשינו, והחשוב ביותר.",
      [["suffer", "verb", "לקבל נזק", "Our work did not suffer.", "לסבול"], ["prove", "verb", "להראות שמשהו נכון", "I can prove it.", "להוכיח"]],
      [["What is the new rule?", "מהו הכלל החדש?", ["No emails after six or on weekends", "No meetings", "No phones", "Shorter days"], ["אין מיילים אחרי שש או בסופי שבוע", "אין פגישות", "אין טלפונים", "ימים קצרים יותר"], "כתוב 'emails are not sent after six'."], ["What happened to the workers?", "מה קרה לעובדים?", ["They came to work rested", "They quit", "They worked less", "They were angry"], ["הם הגיעו רעננים", "הם התפטרו", "הם עבדו פחות", "הם כעסו"], "כתוב 'came on Monday rested'."]],
    ),
    R(
      "Reading the Contract (קוראים את החוזה)",
      "When I rented my first apartment, I signed the contract without reading it. Three months later, I discovered that I had to pay for repairs that I thought were the owner's responsibility. It was an expensive lesson. Since then I read every line, and I ask a friend to read it too. A few minutes of reading can save months of worry.",
      "כששכרתי את הדירה הראשונה שלי, חתמתי על החוזה בלי לקרוא אותו. שלושה חודשים אחר כך גיליתי שאני צריך לשלם על תיקונים שחשבתי שהם באחריות הבעלים. זה היה לקח יקר. מאז אני קורא כל שורה ומבקש מחבר לקרוא גם. כמה דקות של קריאה יכולות לחסוך חודשים של דאגה.",
      [["contract", "noun", "הסכם כתוב", "I signed the contract.", "חוזה"], ["discover", "verb", "למצוא משהו שלא ידעת", "He discovered the problem.", "לגלות"]],
      [["What did he not do before signing?", "מה הוא לא עשה לפני החתימה?", ["Read the contract", "Visit the apartment", "Pay", "Ask the price"], ["לקרוא את החוזה", "לבקר בדירה", "לשלם", "לשאול את המחיר"], "כתוב 'signed the contract without reading it'."], ["What does he do now?", "מה הוא עושה עכשיו?", ["Reads every line", "Signs fast", "Hires a lawyer", "Avoids renting"], ["קורא כל שורה", "חותם מהר", "שוכר עורך דין", "נמנע משכירות"], "כתוב 'I read every line'."]],
    ),
    R(
      "A Strange Phone Call (שיחת טלפון מוזרה)",
      "At three in the morning, my phone rang. A man said that he was calling from my bank and needed my password. I was sleepy but suspicious. I asked him for his name and the name of the branch, and he hung up. In the morning I told my brother, who said that he had also received a call. We agreed to warn our parents.",
      "בשלוש בלילה הטלפון שלי צלצל. אדם אמר שהוא מתקשר מהבנק שלי וצריך את הסיסמה שלי. הייתי ישנוני אבל חשדן. שאלתי אותו את שמו ואת שם הסניף, והוא ניתק. בבוקר סיפרתי לאחי, שאמר שגם הוא קיבל שיחה. הסכמנו להזהיר את ההורים שלנו.",
      [["password", "noun", "מילה סודית להיכנס לחשבון", "Do not share your password.", "סיסמה"], ["suspicious", "adjective", "חושב שמשהו לא בסדר", "I was suspicious of him.", "חשדן"]],
      [["What did the caller want?", "מה המתקשר רצה?", ["The writer's password", "Money", "A meeting", "A recipe"], ["את הסיסמה של הכותב", "כסף", "פגישה", "מתכון"], "כתוב 'needed my password'."], ["What did they agree to do?", "על מה הם הסכימו?", ["To warn their parents", "To change phones", "To call the bank", "To ignore it"], ["להזהיר את ההורים", "להחליף טלפונים", "להתקשר לבנק", "להתעלם"], "כתוב 'We agreed to warn our parents'."]],
    ),
    R(
      "The Painter (הצייר)",
      "My neighbor is a painter who sells his pictures at the weekend market. He does not earn much, but he says that he would be unhappy in any other job. Every morning he opens his window, looks at the street, and starts to paint. When I buy a picture from him, I feel that I am paying for his freedom as well.",
      "השכן שלי הוא צייר שמוכר את התמונות שלו בשוק של סוף השבוע. הוא לא מרוויח הרבה, אבל הוא אומר שהוא היה אומלל בכל עבודה אחרת. בכל בוקר הוא פותח את החלון, מסתכל על הרחוב ומתחיל לצייר. כשאני קונה ממנו תמונה, אני מרגיש שאני משלם גם על החופש שלו.",
      [["earn", "verb", "לקבל כסף על עבודה", "He earns a good salary.", "להרוויח"], ["freedom", "noun", "היכולת לבחור", "Freedom is important.", "חופש"]],
      [["Where does the painter sell his pictures?", "איפה הצייר מוכר את התמונות?", ["At the weekend market", "In a gallery", "Online", "At a school"], ["בשוק של סוף השבוע", "בגלריה", "באינטרנט", "בבית ספר"], "כתוב 'at the weekend market'."], ["What does the writer feel when he buys one?", "מה הכותב מרגיש כשהוא קונה תמונה?", ["He pays for the painter's freedom", "He is angry", "He is bored", "He feels poor"], ["הוא משלם על החופש של הצייר", "הוא כועס", "הוא משועמם", "הוא מרגיש עני"], "כתוב 'paying for his freedom as well'."]],
    ),
    R(
      "My First Salary (המשכורת הראשונה שלי)",
      "When I received my first salary, I wanted to spend it all on something beautiful. Instead, I bought a gift for each of my parents and put half of the rest in the bank. The first gift was a scarf for my mother, and she wore it in the summer, in the heat, because she was so proud. I will never forget that day.",
      "כשקיבלתי את המשכורת הראשונה שלי, רציתי להוציא אותה כולה על משהו יפה. במקום זה קניתי מתנה לכל אחד מההורים והכנסתי חצי מהשאר לבנק. המתנה הראשונה הייתה צעיף לאמא שלי, והיא עטתה אותו בקיץ, בחום, כי הייתה כל כך גאה. לעולם לא אשכח את היום ההוא.",
      [["salary", "noun", "כסף חודשי מעבודה", "My salary is low.", "משכורת"], ["proud", "adjective", "מרוצה מהישג", "She was proud of him.", "גאה"]],
      [["What did he buy his mother?", "מה הוא קנה לאמא שלו?", ["A scarf", "A book", "A dress", "A bag"], ["צעיף", "ספר", "שמלה", "תיק"], "כתוב 'a scarf for my mother'."], ["What did he do with half of the rest?", "מה הוא עשה עם חצי מהשאר?", ["Put it in the bank", "Gave it away", "Lost it", "Spent it"], ["הכניס לבנק", "נתן", "איבד", "הוציא"], "כתוב 'half of the rest in the bank'."]],
    ),
    R(
      "The Exam Week (שבוע הבחינות)",
      "During exam week, I drank too much coffee and slept too little. On the third day, I sat in front of a question and could not remember anything. I closed my eyes, took a deep breath and began to write whatever came to my mind. Slowly, the answers returned. I learned that the brain works better when you are calm than when you are afraid.",
      "בשבוע הבחינות שתיתי יותר מדי קפה וישנתי מעט מדי. ביום השלישי ישבתי מול שאלה ולא יכולתי לזכור כלום. עצמתי עיניים, נשמתי עמוק והתחלתי לכתוב כל מה שעלה בדעתי. לאט לאט התשובות חזרו. למדתי שהמוח עובד טוב יותר כשרגועים מאשר כשפוחדים.",
      [["exam", "noun", "מבחן", "I have an exam tomorrow.", "בחינה"], ["answer", "noun", "תגובה לשאלה", "I know the answer.", "תשובה"]],
      [["What went wrong on the third day?", "מה השתבש ביום השלישי?", ["He could not remember anything", "He was late", "He lost his pen", "He was ill"], ["הוא לא יכול היה לזכור כלום", "הוא איחר", "הוא איבד עט", "הוא היה חולה"], "כתוב 'could not remember anything'."], ["What did he do to help himself?", "מה הוא עשה כדי לעזור לעצמו?", ["Took a deep breath", "Left the room", "Asked for help", "Drank coffee"], ["נשם עמוק", "עזב את החדר", "ביקש עזרה", "שתה קפה"], "כתוב 'took a deep breath'."]],
    ),
    R(
      "The Photo Album (אלבום התמונות)",
      "In the age of phones, nobody prints pictures anymore, but my parents still have a big photo album. On rainy Sundays, we sit together and turn the pages. I see my mother as a girl, my father with long hair and myself as a baby. A screen can hold thousands of pictures, but a heavy album, somehow, holds more.",
      "בעידן הטלפונים אף אחד כבר לא מדפיס תמונות, אבל להורים שלי עדיין יש אלבום תמונות גדול. בימי ראשון גשומים אנחנו יושבים יחד ומדפדפים. אני רואה את אמא שלי כילדה, את אבא שלי עם שיער ארוך ואת עצמי כתינוק. מסך יכול להחזיק אלפי תמונות, אבל אלבום כבד, איכשהו, מחזיק יותר.",
      [["album", "noun", "ספר לתמונות", "We looked at the album.", "אלבום"], ["print", "verb", "להוציא על נייר", "Print the photo.", "להדפיס"]],
      [["When do they look at the album?", "מתי הם מסתכלים באלבום?", ["On rainy Sundays", "Every morning", "At night", "In summer"], ["בימי ראשון גשומים", "כל בוקר", "בלילה", "בקיץ"], "כתוב 'On rainy Sundays'."], ["What does the writer think about albums?", "מה הכותב חושב על אלבומים?", ["They hold more than a screen", "They are old", "They are boring", "They are useless"], ["הם מחזיקים יותר ממסך", "הם ישנים", "הם משעממים", "הם חסרי תועלת"], "כתוב 'a heavy album, somehow, holds more'."]],
    ),
    R(
      "The Delivery Man (שליח המשלוחים)",
      "Every day at noon, the same delivery man brings packages to our office. He is always smiling, even in the rain. One day I asked him how he stays so cheerful. He said that every package is a small present for someone, and he is the one who brings the joy. I thought about that for the rest of the week.",
      "בכל יום בצהריים אותו שליח מביא חבילות למשרד שלנו. הוא תמיד מחייך, אפילו בגשם. יום אחד שאלתי אותו איך הוא נשאר כל כך עליז. הוא אמר שכל חבילה היא מתנה קטנה למישהו, והוא זה שמביא את השמחה. חשבתי על זה בשאר השבוע.",
      [["package", "noun", "קופסה שנשלחת", "A package arrived today.", "חבילה"], ["cheerful", "adjective", "שמח ואופטימי", "She is always cheerful.", "עליז"]],
      [["When does the delivery man come?", "מתי השליח מגיע?", ["At noon", "At night", "In the morning", "On Sundays"], ["בצהריים", "בלילה", "בבוקר", "בימי ראשון"], "כתוב 'Every day at noon'."], ["How does he see his work?", "איך הוא רואה את עבודתו?", ["He brings joy with small presents", "It is boring", "It is hard", "It is easy"], ["הוא מביא שמחה עם מתנות קטנות", "זה משעמם", "זה קשה", "זה קל"], "כתוב 'every package is a small present'."]],
    ),
    R(
      "Learning Music Online (לומדים מוזיקה באינטרנט)",
      "I started to learn the piano through an app because I could not afford lessons. Every day, the app gave me a small task and a short song. After six months, I could play simple pieces, and after a year, I played at my sister's wedding. The app is not a teacher, but it gave me something more valuable: the habit of practice.",
      "התחלתי ללמוד פסנתר דרך אפליקציה כי לא יכולתי להרשות לעצמי שיעורים. בכל יום האפליקציה נתנה לי משימה קטנה ושיר קצר. אחרי חצי שנה יכולתי לנגן קטעים פשוטים, ואחרי שנה ניגנתי בחתונה של אחותי. האפליקציה אינה מורה, אבל היא נתנה לי משהו יקר יותר: הרגל של תרגול.",
      [["app", "noun", "תוכנה בטלפון", "I use an app to learn.", "אפליקציה"], ["valuable", "adjective", "שווה הרבה", "Time is valuable.", "יקר ערך"]],
      [["Why did he use an app?", "למה הוא השתמש באפליקציה?", ["He could not afford lessons", "It was easier", "A friend asked", "He liked phones"], ["הוא לא יכול היה להרשות לעצמו שיעורים", "זה היה קל יותר", "חבר ביקש", "הוא אהב טלפונים"], "כתוב 'could not afford lessons'."], ["What did the app give him?", "מה האפליקציה נתנה לו?", ["The habit of practice", "A teacher", "A piano", "A job"], ["הרגל של תרגול", "מורה", "פסנתר", "עבודה"], "כתוב 'the habit of practice'."]],
    ),
    R(
      "A Good Neighbor Online (שכן טוב ברשת)",
      "Our neighborhood has an online group where people post things they do not need. Last week someone gave away a baby bed, and someone else offered to fix old bicycles for free. I posted my old books, and in ten minutes, five people answered. It is a simple idea, but it has made our street feel like a village again.",
      "בשכונה שלנו יש קבוצה מקוונת שבה אנשים מפרסמים דברים שהם לא צריכים. בשבוע שעבר מישהו נתן מיטת תינוק, ומישהו אחר הציע לתקן אופניים ישנים בחינם. פרסמתי את הספרים הישנים שלי, ותוך עשר דקות חמישה אנשים ענו. זה רעיון פשוט, אבל הוא גרם לרחוב שלנו להרגיש כמו כפר שוב.",
      [["post", "verb", "לפרסם באינטרנט", "I posted a picture.", "לפרסם"], ["neighborhood", "noun", "האזור שבו אתה גר", "It is a quiet neighborhood.", "שכונה"]],
      [["What do people post in the group?", "מה אנשים מפרסמים בקבוצה?", ["Things they do not need", "Their problems", "News", "Jokes"], ["דברים שהם לא צריכים", "הבעיות שלהם", "חדשות", "בדיחות"], "כתוב 'things they do not need'."], ["How fast did people answer?", "כמה מהר אנשים ענו?", ["In ten minutes", "In a week", "In a day", "Never"], ["תוך עשר דקות", "בשבוע", "ביום", "אף פעם"], "כתוב 'in ten minutes, five people answered'."]],
    ),
    R(
      "Studying Late at Night (לימודים בלילה)",
      "I studied for my degree at night while working during the day. Many times I fell asleep on the book. It took me six years instead of three. At the graduation ceremony, my mother cried and said that she was proud of me, but I was proud of something else: that I never gave up, even when I was very tired.",
      "למדתי לתואר שלי בלילות בזמן שעבדתי ביום. פעמים רבות נרדמתי על הספר. זה לקח לי שש שנים במקום שלוש. בטקס הסיום אמא שלי בכתה ואמרה שהיא גאה בי, אבל אני הייתי גאה במשהו אחר: שלא ויתרתי אף פעם, גם כשהייתי עייף מאוד.",
      [["degree", "noun", "תואר אקדמי", "She has a degree in law.", "תואר"], ["graduation", "noun", "טקס סיום לימודים", "We went to the graduation.", "סיום לימודים"]],
      [["How long did the degree take?", "כמה זמן לקח התואר?", ["Six years", "Three years", "One year", "Ten years"], ["שש שנים", "שלוש שנים", "שנה", "עשר שנים"], "כתוב 'six years instead of three'."], ["What was the writer proud of?", "במה הכותב היה גאה?", ["That he never gave up", "His grades", "His mother", "His job"], ["שלא ויתר אף פעם", "בציונים שלו", "באמו", "בעבודתו"], "כתוב 'I never gave up'."]],
    ),
    R(
      "A Lost Package (חבילה שאבדה)",
      "I waited three weeks for a package that never came. I sent emails, made phone calls and waited in line at the post office. In the end, a woman at the counter found it in a corner of the storeroom, under a pile of boxes. She apologized so warmly that I forgot my anger. I realized that a kind word can solve a problem that a hundred emails cannot.",
      "חיכיתי שלושה שבועות לחבילה שלא הגיעה. שלחתי מיילים, התקשרתי וחיכיתי בתור בדואר. בסוף אישה בדלפק מצאה אותה בפינה של מחסן, מתחת לערימת קופסאות. היא התנצלה כל כך בחום שהכעס שלי נעלם. הבנתי שמילה טובה יכולה לפתור בעיה שמאה מיילים לא יכולים.",
      [["counter", "noun", "שולחן שבו משרתים אנשים", "Wait at the counter.", "דלפק"], ["apologize", "verb", "להגיד סליחה", "He apologized for being late.", "להתנצל"]],
      [["Where was the package?", "איפה הייתה החבילה?", ["In a corner of the storeroom", "At home", "At the bank", "In a car"], ["בפינה של מחסן", "בבית", "בבנק", "במכונית"], "כתוב 'in a corner of the storeroom'."], ["What made him forget his anger?", "מה גרם לו לשכוח את הכעס?", ["The woman's warm apology", "A gift", "Money", "A letter"], ["ההתנצלות החמה של האישה", "מתנה", "כסף", "מכתב"], "כתוב 'apologized so warmly'."]],
    ),
    R(
      "A Shop With No Cashier (חנות בלי קופאי)",
      "A new shop opened near my home, and it has no cashier. You take what you want, scan it with your phone and walk out. The first time I felt like a thief. Soon I noticed how fast and easy it was. But when I think about the cashier who always asked about my day, I feel that something quiet was lost.",
      "חנות חדשה נפתחה ליד הבית שלי, ואין בה קופאי. לוקחים מה שרוצים, סורקים בטלפון ויוצאים. בפעם הראשונה הרגשתי כמו גנב. עד מהרה שמתי לב כמה זה מהיר וקל. אבל כשאני חושב על הקופאי ששאל תמיד איך עבר עלי היום, אני מרגיש שמשהו שקט אבד.",
      [["scan", "verb", "לקרוא קוד במכשיר", "Scan the code.", "לסרוק"], ["thief", "noun", "מי שגונב", "The thief ran away.", "גנב"]],
      [["What is special about the shop?", "מה מיוחד בחנות?", ["It has no cashier", "It is very big", "It is cheap", "It is open at night"], ["אין בה קופאי", "היא גדולה מאוד", "היא זולה", "היא פתוחה בלילה"], "כתוב 'it has no cashier'."], ["What does he miss?", "למה הוא מתגעגע?", ["The cashier who asked about his day", "The prices", "The music", "The bags"], ["לקופאי ששאל על היום שלו", "למחירים", "למוזיקה", "לשקיות"], "כתוב 'the cashier who always asked about my day'."]],
    ),
    R(
      "The Birthday Card (כרטיס יום ההולדת)",
      "These days we send birthday wishes by phone in two seconds. But every year my uncle sends me a paper card with a short note in his handwriting. It comes a few days late, and it always has a bad joke. I keep them all in a drawer. When I read them in order, I see my whole life in my uncle's crooked letters.",
      "בימינו אנחנו שולחים איחולי יום הולדת בטלפון בשתי שניות. אבל בכל שנה הדוד שלי שולח לי כרטיס נייר עם פתק קצר בכתב ידו. הוא מגיע כמה ימים באיחור ותמיד יש בו בדיחה גרועה. אני שומר את כולם במגירה. כשאני קורא אותם לפי הסדר, אני רואה את כל חיי באותיות העקומות של הדוד שלי.",
      [["handwriting", "noun", "הדרך שבה אדם כותב", "I like her handwriting.", "כתב יד"], ["drawer", "noun", "תיבה שנפתחת בשולחן", "Keep it in the drawer.", "מגירה"]],
      [["What does the uncle send every year?", "מה הדוד שולח כל שנה?", ["A paper card", "A phone message", "A gift", "Money"], ["כרטיס נייר", "הודעה בטלפון", "מתנה", "כסף"], "כתוב 'a paper card with a short note'."], ["Where does the writer keep the cards?", "איפה הכותב שומר את הכרטיסים?", ["In a drawer", "On a shelf", "In a box", "On the wall"], ["במגירה", "על מדף", "בקופסה", "על הקיר"], "כתוב 'I keep them all in a drawer'."]],
    ),
    R(
      "The Wrong Number (המספר הלא נכון)",
      "Someone sent me a message by mistake: \u201cThe cake is ready. Come at five.\u201d I told them that they had the wrong number. The person apologized and said they were making a birthday cake for their grandmother. I wished them luck, and the next day, I received a picture of a happy old woman with a big smile. A wrong number gave me the best part of my week.",
      "מישהו שלח לי הודעה בטעות: \u201cהעוגה מוכנה. בוא בחמש.\u201d אמרתי לו שהמספר שגוי. האדם התנצל ואמר שהוא מכין עוגת יום הולדת לסבתא שלו. איחלתי לו בהצלחה, ולמחרת קיבלתי תמונה של אישה זקנה מאושרת עם חיוך גדול. מספר שגוי נתן לי את החלק הכי טוב בשבוע שלי.",
      [["mistake", "noun", "דבר שנעשה בטעות", "It was a mistake.", "טעות"], ["wish", "verb", "לאחל משהו טוב", "I wish you luck.", "לאחל"]],
      [["What did the message say?", "מה ההודעה אמרה?", ["The cake is ready", "Come to work", "I am sorry", "Call me"], ["העוגה מוכנה", "בוא לעבודה", "אני מצטער", "התקשר אליי"], "כתוב 'The cake is ready. Come at five.'."], ["What did he receive the next day?", "מה הוא קיבל למחרת?", ["A picture of a happy old woman", "A cake", "A gift", "A call"], ["תמונה של אישה זקנה מאושרת", "עוגה", "מתנה", "שיחה"], "כתוב 'a picture of a happy old woman'."]],
    ),
    R(
      "Working From a Cafe (עובדים מבית קפה)",
      "Some people say that they cannot work in a noisy cafe, but I do my best work there. The sound of the coffee machine and quiet voices around me help me concentrate. At home, I look for excuses to wash dishes. In the cafe, there are no dishes, only me and my screen. I leave at the end of the day with a lot of work done.",
      "יש אנשים שאומרים שהם לא יכולים לעבוד בבית קפה רועש, אבל אני עושה שם את העבודה הכי טובה שלי. הקול של מכונת הקפה וקולות שקטים סביבי עוזרים לי להתרכז. בבית אני מחפש תירוצים לשטוף כלים. בבית הקפה אין כלים, רק אני והמסך שלי. אני יוצא בסוף היום עם הרבה עבודה גמורה.",
      [["concentrate", "verb", "להתמקד במשהו", "I cannot concentrate here.", "להתרכז"], ["noisy", "adjective", "עם הרבה רעש", "The street is noisy.", "רועש"]],
      [["Where does he do his best work?", "איפה הוא עושה את העבודה הכי טובה?", ["In a cafe", "At home", "In a library", "In a park"], ["בבית קפה", "בבית", "בספרייה", "בפארק"], "כתוב 'I do my best work there'."], ["Why does he not work well at home?", "למה הוא לא עובד טוב בבית?", ["He finds excuses to wash dishes", "It is cold", "It is dark", "He has no desk"], ["הוא מוצא תירוצים לשטוף כלים", "קר", "חשוך", "אין לו שולחן"], "כתוב 'I look for excuses to wash dishes'."]],
    ),
    R(
      "A Teacher's Surprise (ההפתעה של המורה)",
      "At the end of the year, our teacher gave each student a small stone with a word painted on it. Mine said, \u201cpatient.\u201d I thought it was a joke, because I was always the first to complain. But he explained that he saw in me a quiet strength that I had not yet noticed. I still keep the stone on my desk, and I look at it when I am upset.",
      "בסוף השנה המורה שלנו נתן לכל תלמיד אבן קטנה עם מילה מצוירת עליה. על שלי היה כתוב, \u201cסבלני.\u201d חשבתי שזו בדיחה, כי תמיד הייתי הראשון להתלונן. אבל הוא הסביר שהוא ראה בי כוח שקט שעוד לא שמתי לב אליו. אני עדיין שומר את האבן על השולחן שלי, ומסתכל עליה כשאני נסער.",
      [["strength", "noun", "כוח פנימי", "She has great strength.", "כוח"], ["patient", "adjective", "מסוגל לחכות בשקט", "Be patient with me.", "סבלני"]],
      [["What was written on the stone?", "מה כתוב על האבן?", ["Patient", "Strong", "Happy", "Kind"], ["סבלני", "חזק", "שמח", "טוב לב"], "כתוב 'Mine said, patient'."], ["Why did the teacher choose that word?", "למה המורה בחר במילה הזאת?", ["He saw a quiet strength in him", "He liked jokes", "The student was slow", "It was easy"], ["הוא ראה בו כוח שקט", "הוא אהב בדיחות", "התלמיד היה איטי", "זה היה קל"], "כתוב 'a quiet strength'."]],
    ),
    R(
      "Writing a Letter by Hand (כותבים מכתב ביד)",
      "I decided to write a letter by hand to an old friend who lives far away. It took me an hour, because my fingers were not used to holding a pen. When I read it again, I noticed how slowly I had chosen each word. My friend called me two days later, and her voice was shaking. She said it was the best letter she had ever received.",
      "החלטתי לכתוב מכתב ביד לחברה ותיקה שגרה רחוק. זה לקח לי שעה, כי האצבעות שלי לא היו רגילות להחזיק עט. כשקראתי אותו שוב, שמתי לב כמה לאט בחרתי כל מילה. החברה שלי התקשרה יומיים אחר כך, והקול שלה רעד. היא אמרה שזה המכתב הכי טוב שקיבלה אי פעם.",
      [["pen", "noun", "מכשיר לכתיבה בדיו", "I need a pen.", "עט"], ["voice", "noun", "הקול של אדם", "Her voice is soft.", "קול"]],
      [["How long did the letter take?", "כמה זמן לקח המכתב?", ["An hour", "A minute", "A day", "A week"], ["שעה", "דקה", "יום", "שבוע"], "כתוב 'It took me an hour'."], ["How did the friend react?", "איך החברה הגיבה?", ["She called, and her voice was shaking", "She wrote back", "She laughed", "She did not answer"], ["היא התקשרה וקולה רעד", "היא כתבה בחזרה", "היא צחקה", "היא לא ענתה"], "כתוב 'her voice was shaking'."]],
    ),
  ],
};

export const MORE_LISTENINGS20 = {
  B1: [
    L(
      "Hello, thank you for calling customer service. Our office is open from nine to five, Monday to Friday. If you have a question about your order, press one. For problems with a payment, press two. To talk to a person, please stay on the line.",
      "שלום, תודה שהתקשרתם לשירות הלקוחות. המשרד שלנו פתוח מתשע עד חמש, מיום שני עד יום שישי. אם יש לכם שאלה על ההזמנה, הקישו אחת. לבעיות בתשלום, הקישו שתיים. כדי לדבר עם אדם, הישארו על הקו.",
      [["What should you press for payment problems?", "מה להקיש לבעיות בתשלום?", ["Two", "One", "Three", "Nine"], ["שתיים", "אחת", "שלוש", "תשע"], "נאמר 'For problems with a payment, press two'."], ["When is the office open?", "מתי המשרד פתוח?", ["From nine to five", "At night", "On weekends", "All day and night"], ["מתשע עד חמש", "בלילה", "בסופי שבוע", "כל היום והלילה"], "נאמר 'open from nine to five'."]],
    ),
    L(
      "Our company is looking for a new assistant. You must speak two languages, work well in a team and be ready to learn fast. The job is full time, and the salary is good. If you are interested, send a short letter and your email address before the end of the month.",
      "החברה שלנו מחפשת עוזר חדש. עליכם לדבר שתי שפות, לעבוד טוב בצוות ולהיות מוכנים ללמוד מהר. המשרה היא משרה מלאה והמשכורת טובה. אם אתם מעוניינים, שלחו מכתב קצר ואת כתובת המייל לפני סוף החודש.",
      [["How many languages should you speak?", "כמה שפות צריך לדבר?", ["Two", "One", "Five", "Three"], ["שתיים", "אחת", "חמש", "שלוש"], "נאמר 'speak two languages'."], ["When is the deadline?", "מתי המועד האחרון?", ["Before the end of the month", "Tomorrow", "Next year", "Today"], ["לפני סוף החודש", "מחר", "בשנה הבאה", "היום"], "נאמר 'before the end of the month'."]],
    ),
    L(
      "I used to write everything on paper: lists, plans and even my shopping notes. Then I discovered a notes app on my phone, and I never looked back. Everything is in one place, and I never lose it. But I admit that I still write birthday cards by hand.",
      "פעם כתבתי הכול על נייר: רשימות, תוכניות ואפילו פתקי קניות. אז גיליתי אפליקציית פתקים בטלפון ולא הסתכלתי אחורה. הכול במקום אחד ואני אף פעם לא מאבד כלום. אבל אני מודה שאני עדיין כותב כרטיסי יום הולדת ביד.",
      [["What did he use before the app?", "במה הוא השתמש לפני האפליקציה?", ["Paper", "A computer", "A phone", "A board"], ["נייר", "מחשב", "טלפון", "לוח"], "נאמר 'write everything on paper'."], ["What does he still write by hand?", "מה הוא עדיין כותב ביד?", ["Birthday cards", "Shopping lists", "Plans", "Emails"], ["כרטיסי יום הולדת", "רשימות קניות", "תוכניות", "מיילים"], "נאמר 'birthday cards by hand'."]],
    ),
    L(
      "When you ask for a loan, the bank checks how much you earn and how much you already owe. If the amount is too high, they may refuse. Before you sign, check the interest rate carefully. A small difference in the interest can mean thousands of dollars after a few years.",
      "כשמבקשים הלוואה, הבנק בודק כמה אתם מרוויחים וכמה אתם כבר חייבים. אם הסכום גבוה מדי, הוא עשוי לסרב. לפני שחותמים, בדקו בקפידה את שיעור הריבית. הבדל קטן בריבית יכול להסתכם באלפי דולרים אחרי כמה שנים.",
      [["What does the bank check?", "מה הבנק בודק?", ["How much you earn and owe", "Your age", "Your address", "Your job title"], ["כמה אתה מרוויח וחייב", "את גילך", "את כתובתך", "את תפקידך"], "נאמר 'how much you earn and how much you already owe'."], ["What should you check carefully?", "מה צריך לבדוק בקפידה?", ["The interest rate", "The date", "The color", "The name"], ["את הריבית", "את התאריך", "את הצבע", "את השם"], "נאמר 'check the interest rate carefully'."]],
    ),
    L(
      "Welcome to the first day of the course. My name is Miriam, and I will be your teacher for the next three months. We will meet twice a week, on Tuesday and Thursday evenings. Please bring a notebook and a pen, and do not be afraid to ask questions.",
      "ברוכים הבאים ליום הראשון של הקורס. שמי מרים, ואהיה המורה שלכם בשלושת החודשים הקרובים. נפגש פעמיים בשבוע, בערבי שלישי וחמישי. בבקשה הביאו מחברת ועט, ואל תפחדו לשאול שאלות.",
      [["How long is the course?", "כמה זמן הקורס?", ["Three months", "Three days", "One year", "One week"], ["שלושה חודשים", "שלושה ימים", "שנה", "שבוע"], "נאמר 'the next three months'."], ["When do they meet?", "מתי הם נפגשים?", ["Tuesday and Thursday evenings", "Every morning", "On weekends", "Once a month"], ["בערבי שלישי וחמישי", "כל בוקר", "בסופי שבוע", "פעם בחודש"], "נאמר 'Tuesday and Thursday evenings'."]],
    ),
    L(
      "I had a problem with my internet last week. I called the company, and they told me to turn the router off and on. It did not help. Then they sent a technician, who found out that the cable outside was damaged. It took him ten minutes to fix it, and I wasted two days.",
      "הייתה לי בעיה באינטרנט בשבוע שעבר. התקשרתי לחברה, והם אמרו לי לכבות ולהדליק את הנתב. זה לא עזר. אז הם שלחו טכנאי, שגילה שהכבל בחוץ ניזוק. לקח לו עשר דקות לתקן, ואני בזבזתי יומיים.",
      [["What did the company first suggest?", "מה החברה הציעה קודם?", ["Turn the router off and on", "Buy a new one", "Wait", "Call again"], ["לכבות ולהדליק את הנתב", "לקנות חדש", "לחכות", "להתקשר שוב"], "נאמר 'turn the router off and on'."], ["What was the real problem?", "מה הייתה הבעיה האמיתית?", ["A damaged cable outside", "The computer", "The phone", "The password"], ["כבל פגום בחוץ", "המחשב", "הטלפון", "הסיסמה"], "נאמר 'the cable outside was damaged'."]],
    ),
    L(
      "The local newspaper reports that the number of young people who read books is growing. Libraries now offer evening programs, and sales of paper books have risen. Experts say that after years of screens, people are looking for something slower and quieter.",
      "העיתון המקומי מדווח שמספר הצעירים שקוראים ספרים גדל. ספריות מציעות עכשיו תוכניות ערב, ומכירות הספרים מנייר עלו. מומחים אומרים שאחרי שנים של מסכים, אנשים מחפשים משהו איטי ושקט יותר.",
      [["What is growing?", "מה גדל?", ["The number of young readers", "The price of books", "The size of libraries", "The number of screens"], ["מספר הקוראים הצעירים", "מחיר הספרים", "גודל הספריות", "מספר המסכים"], "נאמר 'the number of young people who read books is growing'."], ["What are people looking for?", "מה אנשים מחפשים?", ["Something slower and quieter", "Something faster", "Something cheaper", "Something louder"], ["משהו איטי ושקט יותר", "משהו מהיר יותר", "משהו זול יותר", "משהו רועש יותר"], "נאמר 'slower and quieter'."]],
    ),
    L(
      "I work as a waiter, and I have learned that people are very different when they are hungry. Before the food arrives, some are impatient and angry. After the first bite, almost everyone smiles. So I always bring bread quickly, because a small piece of bread makes a big difference.",
      "אני עובד כמלצר ולמדתי שאנשים שונים מאוד כשהם רעבים. לפני שהאוכל מגיע, חלקם חסרי סבלנות וכועסים. אחרי הביס הראשון כמעט כולם מחייכים. אז אני תמיד מביא לחם מהר, כי חתיכה קטנה של לחם עושה הבדל גדול.",
      [["What does the waiter bring quickly?", "מה המלצר מביא מהר?", ["Bread", "The bill", "Water", "Dessert"], ["לחם", "חשבון", "מים", "קינוח"], "נאמר 'I always bring bread quickly'."], ["How are people after the first bite?", "איך אנשים אחרי הביס הראשון?", ["They smile", "They complain", "They leave", "They sleep"], ["הם מחייכים", "הם מתלוננים", "הם עוזבים", "הם ישנים"], "נאמר 'almost everyone smiles'."]],
    ),
    L(
      "My brother is a programmer, and he says that his job is mostly looking for mistakes. He writes a few lines, and then he spends hours finding out why they do not work. The best programmers, he says, are not the ones who never make mistakes, but the ones who are patient with them.",
      "אחי הוא מתכנת, והוא אומר שהעבודה שלו היא בעיקר חיפוש טעויות. הוא כותב כמה שורות, ואז מבלה שעות בניסיון להבין למה הן לא עובדות. המתכנתים הטובים ביותר, הוא אומר, אינם אלה שאף פעם לא טועים, אלא אלה שסבלניים כלפי הטעויות.",
      [["What is his brother's job?", "מה העבודה של אחיו?", ["Programmer", "Teacher", "Doctor", "Driver"], ["מתכנת", "מורה", "רופא", "נהג"], "נאמר 'My brother is a programmer'."], ["What makes a good programmer?", "מה הופך מתכנת לטוב?", ["Being patient with mistakes", "Never making mistakes", "Typing fast", "Working at night"], ["סבלנות כלפי טעויות", "אף פעם לא לטעות", "להקליד מהר", "לעבוד בלילה"], "נאמר 'the ones who are patient with them'."]],
    ),
    L(
      "To reset your password, click on the link at the bottom of the page. We will send you an email with a code. Type the code into the box, then choose a new password. Make sure it is long and different from your old one. Never share it with anyone.",
      "כדי לאפס את הסיסמה, לחצו על הקישור בתחתית הדף. נשלח לכם מייל עם קוד. הקלידו את הקוד בתיבה, ואז בחרו סיסמה חדשה. ודאו שהיא ארוכה ושונה מהישנה. לעולם אל תשתפו אותה עם אף אחד.",
      [["What do you receive by email?", "מה מקבלים במייל?", ["A code", "A password", "A gift", "A bill"], ["קוד", "סיסמה", "מתנה", "חשבון"], "נאמר 'an email with a code'."], ["What should the new password be like?", "איך הסיסמה החדשה צריכה להיות?", ["Long and different", "Short", "The same", "Easy"], ["ארוכה ושונה", "קצרה", "זהה", "קלה"], "נאמר 'long and different from your old one'."]],
    ),
    L(
      "When I was a student, I worked in a restaurant kitchen. I washed dishes for eight hours a day, and my hands hurt. But I learned how a team works when everyone is tired and hungry. That experience was more useful to me than half of my university courses.",
      "כשהייתי סטודנט עבדתי במטבח של מסעדה. שטפתי כלים שמונה שעות ביום והידיים שלי כאבו. אבל למדתי איך צוות עובד כשכולם עייפים ורעבים. החוויה הזאת הייתה שימושית לי יותר מחצי מהקורסים באוניברסיטה.",
      [["What did he do in the kitchen?", "מה הוא עשה במטבח?", ["Washed dishes", "Cooked", "Served", "Cleaned the floor"], ["שטף כלים", "בישל", "הגיש", "ניקה את הרצפה"], "נאמר 'I washed dishes'."], ["What did he learn?", "מה הוא למד?", ["How a team works when tired", "How to cook", "How to speak", "How to count"], ["איך צוות עובד כשעייפים", "איך לבשל", "איך לדבר", "איך לספור"], "נאמר 'how a team works when everyone is tired'."]],
    ),
    L(
      "There is a new law that says that shops must give a receipt by email instead of on paper, unless the customer asks for paper. The goal is to save trees and reduce garbage. Some shop owners are happy, but older customers complain that they cannot keep track of their spending.",
      "יש חוק חדש שאומר שחנויות חייבות לתת קבלה במייל במקום על נייר, אלא אם הלקוח מבקש נייר. המטרה היא לחסוך עצים ולהפחית אשפה. כמה בעלי חנויות שמחים, אבל לקוחות מבוגרים מתלוננים שהם לא יכולים לעקוב אחרי ההוצאות שלהם.",
      [["What does the new law say?", "מה החוק החדש אומר?", ["Receipts by email unless asked for paper", "No receipts", "Receipts on paper", "Receipts after a week"], ["קבלות במייל אלא אם מבקשים נייר", "אין קבלות", "קבלות על נייר", "קבלות אחרי שבוע"], "נאמר 'receipt by email instead of on paper'."], ["Who complains?", "מי מתלונן?", ["Older customers", "Shop owners", "Children", "Workers"], ["לקוחות מבוגרים", "בעלי חנויות", "ילדים", "עובדים"], "נאמר 'older customers complain'."]],
    ),
    L(
      "In the morning, I check three things: the weather, my calendar and my bank account. This takes five minutes, and it gives me a feeling of control. On days when I skip it, I feel that the day is running away from me. A small habit can give a lot of peace.",
      "בבוקר אני בודק שלושה דברים: את מזג האוויר, את היומן ואת חשבון הבנק. זה לוקח חמש דקות ונותן לי תחושת שליטה. בימים שאני מדלג על זה, אני מרגיש שהיום בורח לי. הרגל קטן יכול לתת הרבה שלווה.",
      [["How many things does he check?", "כמה דברים הוא בודק?", ["Three", "One", "Five", "Ten"], ["שלושה", "אחד", "חמישה", "עשרה"], "נאמר 'three things'."], ["How does he feel on days he skips it?", "איך הוא מרגיש בימים שהוא מדלג?", ["The day is running away from him", "Calm", "Happy", "Hungry"], ["שהיום בורח לו", "רגוע", "שמח", "רעב"], "נאמר 'the day is running away from me'."]],
    ),
    L(
      "My neighbor opened a small shop selling only umbrellas. People laughed at him, because who needs a shop with just one product? But on rainy days, there is a long line outside the door, and he sells more than most big stores. He says that doing one thing well is better than doing everything badly.",
      "השכן שלי פתח חנות קטנה שמוכרת רק מטריות. אנשים צחקו עליו, כי מי צריך חנות עם מוצר אחד בלבד? אבל בימים גשומים יש תור ארוך מחוץ לדלת, והוא מוכר יותר מרוב החנויות הגדולות. הוא אומר שעדיף לעשות דבר אחד טוב מאשר לעשות הכול רע.",
      [["What does the shop sell?", "מה החנות מוכרת?", ["Only umbrellas", "Shoes", "Books", "Food"], ["רק מטריות", "נעליים", "ספרים", "אוכל"], "נאמר 'selling only umbrellas'."], ["When is there a long line?", "מתי יש תור ארוך?", ["On rainy days", "On Sundays", "At night", "In summer"], ["בימים גשומים", "בימי ראשון", "בלילה", "בקיץ"], "נאמר 'on rainy days, there is a long line'."]],
    ),
    L(
      "Last year I spent too much money on things I did not need. This year I made a rule: before I buy anything, I wait for three days. After three days, I usually forget about it. In a year, this simple rule has saved me more than a thousand dollars.",
      "בשנה שעברה בזבזתי יותר מדי כסף על דברים שלא הייתי צריך. השנה קבעתי כלל: לפני שאני קונה משהו, אני מחכה שלושה ימים. אחרי שלושה ימים אני בדרך כלל שוכח מזה. בשנה, הכלל הפשוט הזה חסך לי יותר מאלף דולר.",
      [["How long does he wait before buying?", "כמה זמן הוא מחכה לפני שקונה?", ["Three days", "One hour", "One month", "One year"], ["שלושה ימים", "שעה", "חודש", "שנה"], "נאמר 'I wait for three days'."], ["How much did he save?", "כמה הוא חסך?", ["More than a thousand dollars", "Ten dollars", "A hundred dollars", "Nothing"], ["יותר מאלף דולר", "עשרה דולר", "מאה דולר", "כלום"], "נאמר 'more than a thousand dollars'."]],
    ),
    L(
      "My grandmother learned to use a computer at the age of seventy-eight. Her first email was only two words: hello, world. She printed it and put it on the refrigerator. Now she writes to all her grandchildren every week, and she asks us to correct her spelling.",
      "סבתא שלי למדה להשתמש במחשב בגיל שבעים ושמונה. המייל הראשון שלה היה רק שתי מילים: שלום, עולם. היא הדפיסה אותו ושמה על המקרר. עכשיו היא כותבת לכל הנכדים שלה בכל שבוע ומבקשת מאיתנו לתקן את האיות שלה.",
      [["How old was she when she learned?", "בת כמה היא הייתה כשלמדה?", ["Seventy-eight", "Eighteen", "Fifty", "Ninety"], ["שבעים ושמונה", "שמונה עשרה", "חמישים", "תשעים"], "נאמר 'at the age of seventy-eight'."], ["Where did she put the first email?", "איפה היא שמה את המייל הראשון?", ["On the refrigerator", "In a box", "On the wall", "In a book"], ["על המקרר", "בקופסה", "על הקיר", "בספר"], "נאמר 'put it on the refrigerator'."]],
    ),
    L(
      "The meeting starts at ten, and it should end at eleven. Please be on time, because we have a lot to discuss. First, the manager will talk about the plans for next month. Then we will hear from each team. At the end, there will be time for questions.",
      "הפגישה מתחילה בעשר, והיא אמורה להסתיים באחת עשרה. בבקשה הגיעו בזמן, כי יש לנו הרבה לדון בו. קודם המנהלת תדבר על התוכניות לחודש הבא. אחר כך נשמע מכל צוות. בסוף יהיה זמן לשאלות.",
      [["How long is the meeting?", "כמה זמן הפגישה?", ["One hour", "Ten minutes", "Three hours", "All day"], ["שעה", "עשר דקות", "שלוש שעות", "כל היום"], "נאמר 'starts at ten... end at eleven'."], ["Who speaks first?", "מי מדבר ראשון?", ["The manager", "Each team", "A guest", "The assistant"], ["המנהלת", "כל צוות", "אורח", "העוזר"], "נאמר 'the manager will talk'."]],
    ),
    L(
      "Today I want to talk about how to write a good email. Keep it short, start with the main point and end with a clear request. Do not write in capital letters, because it looks like shouting. And always read it again before you send it.",
      "היום אני רוצה לדבר על איך לכתוב מייל טוב. כתבו בקצרה, התחילו בנקודה העיקרית וסיימו בבקשה ברורה. אל תכתבו באותיות גדולות, כי זה נראה כמו צעקה. ותמיד קראו אותו שוב לפני שאתם שולחים.",
      [["How should the email start?", "איך המייל צריך להתחיל?", ["With the main point", "With a joke", "With a question", "With a greeting only"], ["בנקודה העיקרית", "בבדיחה", "בשאלה", "רק בברכה"], "נאמר 'start with the main point'."], ["Why not use capital letters?", "למה לא להשתמש באותיות גדולות?", ["It looks like shouting", "It is hard to read", "It is long", "It is old"], ["זה נראה כמו צעקה", "קשה לקרוא", "זה ארוך", "זה ישן"], "נאמר 'it looks like shouting'."]],
    ),
    L(
      "I always keep one coin in my wallet that my father gave me when I was ten. It is not worth much, but he told me that it will bring me luck if I never spend it. Many times I was almost out of money, but I never touched it. I think it is not about luck, but about remembering him.",
      "אני תמיד שומר מטבע אחד בארנק שאבא שלי נתן לי כשהייתי בן עשר. הוא לא שווה הרבה, אבל הוא אמר לי שהוא יביא לי מזל אם לא אוציא אותו. פעמים רבות כמעט נגמר לי הכסף, אבל מעולם לא נגעתי בו. אני חושב שזה לא עניין של מזל, אלא דרך לזכור אותו.",
      [["Who gave him the coin?", "מי נתן לו את המטבע?", ["His father", "His mother", "A friend", "A teacher"], ["אביו", "אמו", "חבר", "מורה"], "נאמר 'my father gave me'."], ["What does the coin mean to him?", "מה המטבע אומר לו?", ["A way to remember his father", "Money", "A game", "A tool"], ["דרך לזכור את אביו", "כסף", "משחק", "כלי"], "נאמר 'remembering him'."]],
    ),
    L(
      "This semester, I am taking a course about the history of food. Last week the teacher told us that the tomato came to Europe from America only five hundred years ago, and people thought it was poisonous. I could not imagine Italian food without tomatoes, and I laughed.",
      "בסמסטר הזה אני לוקח קורס על ההיסטוריה של האוכל. בשבוע שעבר המורה סיפר לנו שהעגבנייה הגיעה לאירופה מאמריקה רק לפני חמש מאות שנה, ואנשים חשבו שהיא רעילה. לא יכולתי לדמיין אוכל איטלקי בלי עגבניות, וצחקתי.",
      [["What is the course about?", "על מה הקורס?", ["The history of food", "Cooking", "Farming", "Health"], ["ההיסטוריה של האוכל", "בישול", "חקלאות", "בריאות"], "נאמר 'the history of food'."], ["What did people think about tomatoes?", "מה אנשים חשבו על עגבניות?", ["That they were poisonous", "That they were sweet", "That they were rare", "That they were healthy"], ["שהן רעילות", "שהן מתוקות", "שהן נדירות", "שהן בריאות"], "נאמר 'thought it was poisonous'."]],
    ),
    L(
      "I do not like to talk on the phone, so I usually send messages. But last week I called my grandfather, who does not use a phone for texts. He was so happy to hear my voice that he talked for an hour. I understood that some people need a voice more than words.",
      "אני לא אוהב לדבר בטלפון, אז בדרך כלל אני שולח הודעות. אבל בשבוע שעבר התקשרתי לסבא שלי, שלא משתמש בטלפון להודעות. הוא היה כל כך שמח לשמוע את הקול שלי שהוא דיבר שעה. הבנתי שיש אנשים שצריכים קול יותר ממילים.",
      [["Why did he call his grandfather?", "למה הוא התקשר לסבא?", ["His grandfather does not use texts", "He had news", "It was a birthday", "He needed help"], ["סבא לא משתמש בהודעות", "היו לו חדשות", "זה היה יום הולדת", "הוא היה צריך עזרה"], "נאמר 'does not use a phone for texts'."], ["How long did they talk?", "כמה זמן הם דיברו?", ["An hour", "A minute", "All night", "Five minutes"], ["שעה", "דקה", "כל הלילה", "חמש דקות"], "נאמר 'he talked for an hour'."]],
    ),
    L(
      "The new library opens on Monday, and it has something special: a quiet room for people who want to work, a room for children and a cafe where you can talk. Membership is free for students and costs ten dollars a year for adults.",
      "הספרייה החדשה נפתחת ביום שני, ויש בה משהו מיוחד: חדר שקט לאנשים שרוצים לעבוד, חדר לילדים ובית קפה שבו אפשר לדבר. המנוי חינם לסטודנטים ועולה עשרה דולר בשנה למבוגרים.",
      [["When does the library open?", "מתי הספרייה נפתחת?", ["On Monday", "Tomorrow", "On Friday", "Next year"], ["ביום שני", "מחר", "ביום שישי", "בשנה הבאה"], "נאמר 'opens on Monday'."], ["How much does membership cost for adults?", "כמה עולה מנוי למבוגרים?", ["Ten dollars a year", "Free", "A hundred dollars", "One dollar"], ["עשרה דולר בשנה", "חינם", "מאה דולר", "דולר"], "נאמר 'ten dollars a year for adults'."]],
    ),
    L(
      "When I got my first job, I was so nervous that I arrived an hour early and waited outside. The security guard saw me and invited me in for a cup of tea. He told me that he had worked in the same place for thirty years, and that the secret is to be kind. I have never forgotten it.",
      "כשקיבלתי את העבודה הראשונה שלי, הייתי כל כך לחוץ שהגעתי שעה מוקדם וחיכיתי בחוץ. המאבטח ראה אותי והזמין אותי להיכנס לכוס תה. הוא סיפר לי שהוא עבד באותו מקום שלושים שנה, ושהסוד הוא להיות אדיב. מעולם לא שכחתי.",
      [["How early did he arrive?", "כמה מוקדם הוא הגיע?", ["An hour early", "Ten minutes", "Late", "On time"], ["שעה מוקדם", "עשר דקות", "באיחור", "בזמן"], "נאמר 'an hour early'."], ["What was the guard's secret?", "מהו הסוד של המאבטח?", ["Be kind", "Work hard", "Be rich", "Be early"], ["להיות אדיב", "לעבוד קשה", "להיות עשיר", "להקדים"], "נאמר 'the secret is to be kind'."]],
    ),
    L(
      "My manager has a rule: no phones in meetings. At first, I thought it would be impossible, but now the meetings are shorter and better. People listen to each other, and nobody asks you to repeat what you just said. The rule is simple, but it works.",
      "למנהלת שלי יש כלל: אין טלפונים בפגישות. בהתחלה חשבתי שזה בלתי אפשרי, אבל עכשיו הפגישות קצרות וטובות יותר. אנשים מקשיבים זה לזה ואף אחד לא מבקש שתחזור על מה שאמרת. הכלל פשוט, אבל הוא עובד.",
      [["What is the manager's rule?", "מהו הכלל של המנהלת?", ["No phones in meetings", "No meetings", "No talking", "No coffee"], ["אין טלפונים בפגישות", "אין פגישות", "אין דיבורים", "אין קפה"], "נאמר 'no phones in meetings'."], ["How are the meetings now?", "איך הפגישות עכשיו?", ["Shorter and better", "Longer", "More boring", "Noisier"], ["קצרות וטובות יותר", "ארוכות יותר", "משעממות יותר", "רועשות יותר"], "נאמר 'shorter and better'."]],
    ),
    L(
      "A friend of mine started a tiny business selling homemade jam. She began with ten jars and sold them to neighbors. Now she sells in three shops, and she makes a hundred jars every week. She says that the hardest part was not the cooking, but the courage to start.",
      "חברה שלי התחילה עסק זעיר למכירת ריבה ביתית. היא התחילה עם עשר צנצנות ומכרה אותן לשכנים. עכשיו היא מוכרת בשלוש חנויות ומכינה מאה צנצנות בכל שבוע. היא אומרת שהחלק הקשה ביותר לא היה הבישול, אלא האומץ להתחיל.",
      [["What does she sell?", "מה היא מוכרת?", ["Homemade jam", "Bread", "Cakes", "Soup"], ["ריבה ביתית", "לחם", "עוגות", "מרק"], "נאמר 'homemade jam'."], ["What was the hardest part?", "מה היה החלק הקשה ביותר?", ["The courage to start", "The cooking", "The money", "The shops"], ["האומץ להתחיל", "הבישול", "הכסף", "החנויות"], "נאמר 'the courage to start'."]],
    ),
    L(
      "In many offices, people eat lunch at their desks. In our office, we have a long table in the kitchen where everyone eats together. At first, it felt strange, but I now know more about my colleagues than about my neighbors. A shared lunch is a simple way to build a team.",
      "בהרבה משרדים אנשים אוכלים ארוחת צהריים ליד השולחן. במשרד שלנו יש שולחן ארוך במטבח שבו כולם אוכלים יחד. בהתחלה זה הרגיש מוזר, אבל עכשיו אני יודע יותר על העמיתים שלי מאשר על השכנים. ארוחת צהריים משותפת היא דרך פשוטה לבנות צוות.",
      [["Where do people eat lunch in his office?", "איפה אנשים אוכלים צהריים במשרד שלו?", ["At a long table in the kitchen", "At their desks", "In a restaurant", "Outside"], ["ליד שולחן ארוך במטבח", "ליד השולחן שלהם", "במסעדה", "בחוץ"], "נאמר 'a long table in the kitchen'."], ["What does a shared lunch do?", "מה ארוחה משותפת עושה?", ["Builds a team", "Saves money", "Takes time", "Makes noise"], ["בונה צוות", "חוסכת כסף", "לוקחת זמן", "עושה רעש"], "נאמר 'a simple way to build a team'."]],
    ),
    L(
      "Two years ago, I changed my job completely. I was a bank clerk, and now I am a gardener. My friends thought I was crazy, because I earn less. But I wake up happy, my hands are in the earth, and I go to sleep tired in a good way. That is worth more to me than any salary.",
      "לפני שנתיים שיניתי את העבודה שלי לגמרי. הייתי פקיד בנק, ועכשיו אני גנן. החברים שלי חשבו שאני משוגע, כי אני מרוויח פחות. אבל אני מתעורר שמח, הידיים שלי באדמה ואני הולך לישון עייף בדרך טובה. זה שווה לי יותר מכל משכורת.",
      [["What was his old job?", "מה הייתה העבודה הישנה שלו?", ["Bank clerk", "Gardener", "Teacher", "Cook"], ["פקיד בנק", "גנן", "מורה", "טבח"], "נאמר 'I was a bank clerk'."], ["Why do his friends think he is crazy?", "למה החברים חושבים שהוא משוגע?", ["He earns less", "He moved", "He is rich", "He is old"], ["הוא מרוויח פחות", "הוא עבר דירה", "הוא עשיר", "הוא זקן"], "נאמר 'I earn less'."]],
    ),
    L(
      "I usually find the best ideas when I walk, not when I sit at the desk. When I am stuck on a problem, I put on my shoes and walk around the block. After twenty minutes, the answer often comes by itself. My colleagues now call this my walking office.",
      "אני בדרך כלל מוצא את הרעיונות הטובים ביותר כשאני הולך, לא כשאני יושב ליד השולחן. כשאני תקוע בבעיה, אני נועל נעליים והולך סביב הבלוק. אחרי עשרים דקות התשובה לעיתים קרובות מגיעה מעצמה. העמיתים שלי קוראים לזה עכשיו המשרד המהלך שלי.",
      [["When does he find the best ideas?", "מתי הוא מוצא את הרעיונות הטובים ביותר?", ["When he walks", "When he sits", "At night", "In meetings"], ["כשהוא הולך", "כשהוא יושב", "בלילה", "בפגישות"], "נאמר 'when I walk'."], ["What do colleagues call it?", "איך העמיתים קוראים לזה?", ["His walking office", "A break", "A game", "A habit"], ["המשרד המהלך שלו", "הפסקה", "משחק", "הרגל"], "נאמר 'my walking office'."]],
    ),
  ],
};
