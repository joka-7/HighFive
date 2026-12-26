// Round 22 of additional Reading and Listening content — B1, batch 6 (29 + 36).
//
// Completes the B1 pools: with rounds 17–21 and the earlier B1 items there are
// now at least 215 readings and 215 listenings, one per learning day, so a B1
// learner no longer falls back to the generated word-of-the-day text. Same shape
// as rounds 17–21. Themes: relationships, celebrations, school, feelings and
// culture. `node scripts/check-curated.mjs B1` verifies the app's gate lets each
// item through.

const Q = ([question, questionHe, options, optionsHe, explanation]) => ({ question, questionHe, options, optionsHe, correctIndex: 0, explanation });
const R = (title, text, textHe, glossary, questions) => ({
  title,
  text,
  textHe,
  glossary: glossary.map(([word, partOfSpeech, definition, example, translation]) => ({ word, partOfSpeech, definition, example, translation })),
  questions: questions.map(Q),
});
const L = (transcript, transcriptHe, questions) => ({ transcript, transcriptHe, questions: questions.map(Q) });

export const MORE_READINGS22 = {
  B1: [
    R(
      "The Best Friend I Almost Lost (החבר הכי טוב שכמעט איבדתי)",
      "My best friend and I did not speak for a year after a silly argument. I was too proud to call, and so was he. Then one rainy night, I saw him at a bus stop, without an umbrella. I offered him mine, and we both started to laugh. We never explained what the argument was about, because neither of us could remember.",
      "החבר הכי טוב שלי ואני לא דיברנו שנה אחרי ויכוח מטופש. הייתי גאה מכדי להתקשר, וגם הוא. אז בלילה גשום אחד ראיתי אותו בתחנת אוטובוס, בלי מטרייה. הצעתי לו את שלי, ושנינו התחלנו לצחוק. אף פעם לא הסברנו על מה היה הוויכוח, כי אף אחד מאיתנו לא זכר.",
      [["argument", "noun", "שיחה שבה כועסים", "They had an argument.", "ויכוח"], ["proud", "adjective", "לא מוכן להתנצל", "He was too proud to call.", "גאה"]],
      [["How long did they not speak?", "כמה זמן הם לא דיברו?", ["A year", "A day", "A month", "Ten years"], ["שנה", "יום", "חודש", "עשר שנים"], "כתוב 'did not speak for a year'."], ["How did they make peace?", "איך הם עשו שלום?", ["The writer offered him an umbrella", "They wrote letters", "A friend called", "They met at a party"], ["הכותב הציע לו מטרייה", "הם כתבו מכתבים", "חבר התקשר", "הם נפגשו במסיבה"], "כתוב 'I offered him mine'."]],
    ),
    R(
      "A Surprise Party (מסיבת הפתעה)",
      "We spent two weeks planning a surprise party for my sister. We hid the cake at a neighbor's house and sent her a false message about a meeting. When she walked in, the room was dark, and we all shouted. She looked at us, took a step back and said, \u201cBut my birthday is next week!\u201d We had made a mistake with the date.",
      "בילינו שבועיים בתכנון מסיבת הפתעה לאחותי. החבאנו את העוגה בבית של שכן ושלחנו לה הודעה כוזבת על פגישה. כשהיא נכנסה, החדר היה חשוך וכולנו צעקנו. היא הסתכלה עלינו, עשתה צעד אחורה ואמרה, \u201cאבל יום ההולדת שלי בשבוע הבא!\u201d טעינו בתאריך.",
      [["false", "adjective", "לא נכון", "It was a false message.", "כוזב"], ["shout", "verb", "לדבר חזק מאוד", "We all shouted.", "לצעוק"]],
      [["Where did they hide the cake?", "איפה הם החביאו את העוגה?", ["At a neighbor's house", "In the car", "At school", "In the garden"], ["בבית של שכן", "במכונית", "בבית הספר", "בגינה"], "כתוב 'hid the cake at a neighbor's house'."], ["What was the mistake?", "מהי הטעות?", ["The wrong date", "The wrong cake", "The wrong time", "The wrong room"], ["התאריך הלא נכון", "העוגה הלא נכונה", "השעה הלא נכונה", "החדר הלא נכון"], "כתוב 'a mistake with the date'."]],
    ),
    R(
      "My Teacher's Handwriting (כתב היד של המורה)",
      "My old teacher had the worst handwriting I have ever seen. When she returned our papers, we spent more time trying to read her comments than learning from them. One day, a student asked her to write more clearly. She laughed and said that she would try. The next week, her notes looked like a pattern of small, tired birds.",
      "למורה הישנה שלי היה כתב היד הגרוע ביותר שראיתי. כשהיא החזירה את העבודות, בילינו יותר זמן בניסיון לקרוא את ההערות שלה מאשר ללמוד מהן. יום אחד תלמיד ביקש ממנה לכתוב בצורה ברורה יותר. היא צחקה ואמרה שתנסה. בשבוע שאחרי, ההערות שלה נראו כמו דוגמה של ציפורים קטנות ועייפות.",
      [["comment", "noun", "מה שכותבים או אומרים על משהו", "She wrote a comment.", "הערה"], ["pattern", "noun", "צורה שחוזרת", "A pattern of birds.", "דוגמה"]],
      [["What was wrong with the teacher's writing?", "מה לא היה בסדר בכתב של המורה?", ["It was hard to read", "It was too small", "It was in pencil", "It was too long"], ["קשה לקרוא אותו", "הוא היה קטן מדי", "הוא היה בעיפרון", "הוא היה ארוך מדי"], "כתוב 'trying to read her comments'."], ["How did the teacher react?", "איך המורה הגיבה?", ["She laughed and said she would try", "She was angry", "She quit", "She ignored it"], ["היא צחקה ואמרה שתנסה", "היא כעסה", "היא התפטרה", "היא התעלמה"], "כתוב 'She laughed and said that she would try'."]],
    ),
    R(
      "The Wedding Dress (שמלת הכלה)",
      "My grandmother kept her wedding dress in a box for sixty years. When my cousin decided to get married, she asked if she could wear it. We took it out carefully, and it still smelled of lavender. It needed only a few small changes. At the wedding, when she walked in, the whole room became quiet, and I saw my grandmother cry.",
      "סבתא שלי שמרה את שמלת הכלה שלה בקופסה שישים שנה. כשבת הדודה שלי החליטה להתחתן, היא שאלה אם היא יכולה ללבוש אותה. הוצאנו אותה בזהירות והיא עדיין הריחה כמו לבנדר. היא הייתה צריכה רק כמה שינויים קטנים. בחתונה, כשהיא נכנסה, כל החדר השתתק, וראיתי את סבתא בוכה.",
      [["lavender", "noun", "צמח סגול עם ריח נעים", "I like the smell of lavender.", "לבנדר"], ["careful", "adjective", "עושה משהו בלי לגרום נזק", "Be careful with it.", "זהיר"]],
      [["How long was the dress in the box?", "כמה זמן השמלה הייתה בקופסה?", ["Sixty years", "Six years", "A week", "One year"], ["שישים שנה", "שש שנים", "שבוע", "שנה"], "כתוב 'for sixty years'."], ["What happened when the cousin walked in?", "מה קרה כשבת הדודה נכנסה?", ["The room became quiet", "Everybody laughed", "The music started", "She fell"], ["החדר השתתק", "כולם צחקו", "המוזיקה התחילה", "היא נפלה"], "כתוב 'the whole room became quiet'."]],
    ),
    R(
      "A Letter to My Daughter (מכתב לבתי)",
      "On the day my daughter was born, I wrote her a letter. I wrote about the weather, about how afraid and happy I felt, and about all the things I hoped for her. I put it in a drawer, and I plan to give it to her when she is eighteen. I hope that she will understand how much love can fit on a single page.",
      "ביום שבו נולדה בתי כתבתי לה מכתב. כתבתי על מזג האוויר, על כמה פחדתי ושמחתי ועל כל הדברים שקיוויתי בשבילה. הנחתי אותו במגירה, ואני מתכנן לתת לה אותו כשתהיה בת שמונה עשרה. אני מקווה שהיא תבין כמה אהבה יכולה להיכנס בעמוד אחד.",
      [["hope", "verb", "לרצות שמשהו טוב יקרה", "I hope you are well.", "לקוות"], ["page", "noun", "צד אחד של נייר בספר", "Read page ten.", "עמוד"]],
      [["When did the writer write the letter?", "מתי הכותב כתב את המכתב?", ["On the day she was born", "On her first birthday", "Last year", "Yesterday"], ["ביום שבו נולדה", "ביום ההולדת הראשון שלה", "בשנה שעברה", "אתמול"], "כתוב 'On the day my daughter was born'."], ["When will he give it to her?", "מתי הוא ייתן לה אותו?", ["When she is eighteen", "When she is ten", "Tomorrow", "Never"], ["כשתהיה בת שמונה עשרה", "כשתהיה בת עשר", "מחר", "אף פעם"], "כתוב 'when she is eighteen'."]],
    ),
    R(
      "The Choir (המקהלה)",
      "I joined a choir because a friend dragged me. I thought I had a terrible voice, and I stood at the back, hardly opening my mouth. After a month, the conductor asked me to sing alone for a few notes. I trembled, but I did it. She smiled and said, \u201cNo voice is terrible when it is honest.\u201d I have not missed a rehearsal since.",
      "הצטרפתי למקהלה כי חבר גרר אותי. חשבתי שהקול שלי נורא, ועמדתי מאחור, בקושי פותח את הפה. אחרי חודש המנצחת ביקשה ממני לשיר לבד כמה צלילים. רעדתי, אבל עשיתי את זה. היא חייכה ואמרה, \u201cשום קול אינו נורא כשהוא כן.\u201d מאז לא החמצתי חזרה.",
      [["choir", "noun", "קבוצה של אנשים ששרים", "She sings in a choir.", "מקהלה"], ["rehearsal", "noun", "תרגול לפני הופעה", "We have a rehearsal tonight.", "חזרה"]],
      [["Why did he join the choir?", "למה הוא הצטרף למקהלה?", ["A friend dragged him", "He loved singing", "He wanted money", "It was a job"], ["חבר גרר אותו", "הוא אהב לשיר", "הוא רצה כסף", "זו הייתה עבודה"], "כתוב 'because a friend dragged me'."], ["What did the conductor say?", "מה המנצחת אמרה?", ["No voice is terrible when it is honest", "You are the best", "Sing louder", "Leave"], ["שום קול אינו נורא כשהוא כן", "אתה הכי טוב", "שיר חזק יותר", "עזוב"], "כתוב 'No voice is terrible when it is honest'."]],
    ),
    R(
      "The Lunch Box (קופסת האוכל)",
      "Every morning, my mother packed a lunch box for me with a small note inside. Some days it said, \u201cGood luck on your test.\u201d On other days, it said only, \u201cSmile.\u201d I thought it was embarrassing and hid the notes from my friends. Now that I have moved away, I would give anything to open a lunch box and find one more.",
      "בכל בוקר אמא שלי ארזה לי קופסת אוכל עם פתק קטן בפנים. בימים מסוימים היה כתוב, \u201cבהצלחה במבחן.\u201d בימים אחרים היה כתוב רק, \u201cחייך.\u201d חשבתי שזה מביך והסתרתי את הפתקים מהחברים. עכשיו כשאני כבר גר רחוק מהבית, הייתי נותן הכול כדי לפתוח קופסת אוכל ולמצוא עוד אחד.",
      [["note", "noun", "הודעה קצרה", "I left a note.", "פתק"], ["embarrassing", "adjective", "גורם להרגיש לא נוח", "It was embarrassing.", "מביך"]],
      [["What did the mother put in the lunch box?", "מה אמא שמה בקופסת האוכל?", ["A small note", "A toy", "Money", "A photo"], ["פתק קטן", "צעצוע", "כסף", "תמונה"], "כתוב 'with a small note inside'."], ["How does the writer feel now?", "איך הכותב מרגיש עכשיו?", ["He misses the notes", "He is angry", "He is bored", "He is embarrassed"], ["הוא מתגעגע לפתקים", "הוא כועס", "הוא משועמם", "הוא נבוך"], "כתוב 'I would give anything to... find one more'."]],
    ),
    R(
      "Learning to Say Sorry (לומדים להגיד סליחה)",
      "For years, I thought that saying sorry was a sign of weakness. Then I broke a promise to my brother and lost his trust. It took me weeks to find the courage to apologize. When I did, he said, \u201cThank you, I was waiting.\u201d I realized that a few honest words can repair what silence breaks.",
      "במשך שנים חשבתי שלהגיד סליחה זה סימן של חולשה. אז הפרתי הבטחה לאחי ואיבדתי את אמונו. לקח לי שבועות למצוא את האומץ להתנצל. כשעשיתי זאת, הוא אמר, \u201cתודה, חיכיתי.\u201d הבנתי שכמה מילים כנות יכולות לתקן מה ששתיקה שוברת.",
      [["weakness", "noun", "היעדר כוח", "It is not a weakness.", "חולשה"], ["trust", "noun", "האמונה שמישהו אמין", "I lost his trust.", "אמון"]],
      [["What did the writer think about saying sorry?", "מה הכותב חשב על להגיד סליחה?", ["It was a sign of weakness", "It was easy", "It was funny", "It was needed"], ["זה סימן לחולשה", "זה קל", "זה מצחיק", "זה נחוץ"], "כתוב 'a sign of weakness'."], ["What did the brother say?", "מה האח אמר?", ["Thank you, I was waiting", "I do not forgive you", "It is too late", "Go away"], ["תודה, חיכיתי", "אני לא סולח", "מאוחר מדי", "לך"], "כתוב 'Thank you, I was waiting'."]],
    ),
    R(
      "A Picnic With Grandfather (פיקניק עם סבא)",
      "My grandfather is ninety, and last Sunday we took him on a picnic by the river. He sat in a chair, wearing his best hat, and told us about the time he caught a fish bigger than himself. We all knew the story by heart, but nobody stopped him, because we wanted him to be happy. At the end, he said that it was the best day of his year.",
      "סבא שלי בן תשעים, וביום ראשון שעבר לקחנו אותו לפיקניק ליד הנהר. הוא ישב בכיסא, חובש את הכובע הכי טוב שלו, וסיפר לנו על הפעם שבה תפס דג גדול ממנו. כולנו ידענו את הסיפור בעל פה, אבל אף אחד לא עצר אותו, כי רצינו שהוא יהיה שמח. בסוף הוא אמר שזה היום הכי טוב של השנה שלו.",
      [["by heart", "phrase", "בלי לקרוא", "I know the song by heart.", "בעל פה"], ["fish", "noun", "חיה שחיה במים", "He caught a big fish.", "דג"]],
      [["How old is the grandfather?", "בן כמה סבא?", ["Ninety", "Seventy", "Nineteen", "Fifty"], ["תשעים", "שבעים", "תשע עשרה", "חמישים"], "כתוב 'ninety'."], ["Why did nobody stop him?", "למה אף אחד לא עצר אותו?", ["They wanted him to be happy", "They were tired", "They did not hear", "They were busy"], ["הם רצו שהוא יהיה שמח", "הם היו עייפים", "הם לא שמעו", "הם היו עסוקים"], "כתוב 'because we wanted him to be happy'."]],
    ),
    R(
      "An Old Friendship (ידידות ישנה)",
      "My mother has a friend she has known for fifty years. They live in different countries and talk only on holidays. But when they meet, it is as if they had said goodbye the day before. They sit in the kitchen, drink tea and laugh at the same old jokes. I envy them a little, because true friendship seems to survive anything except hurry.",
      "לאמא שלי יש חברה שהיא מכירה חמישים שנה. הן חיות במדינות שונות ומדברות רק בחגים. אבל כשהן נפגשות, זה כאילו נפרדו יום קודם. הן יושבות במטבח, שותות תה וצוחקות על אותן בדיחות ישנות. אני מקנא בהן קצת, כי נדמה שידידות אמיתית שורדת הכול חוץ מחיפזון.",
      [["envy", "verb", "לרצות את מה שיש לאחר", "I envy her.", "לקנא"], ["survive", "verb", "להישאר חי", "Friendship can survive.", "לשרוד"]],
      [["How long have the friends known each other?", "כמה זמן החברות מכירות?", ["Fifty years", "Five years", "One year", "Ten years"], ["חמישים שנה", "חמש שנים", "שנה", "עשר שנים"], "כתוב 'fifty years'."], ["What can friendship not survive?", "מה ידידות לא יכולה לשרוד?", ["Hurry", "Distance", "Time", "Silence"], ["חיפזון", "מרחק", "זמן", "שתיקה"], "כתוב 'survive anything except hurry'."]],
    ),
    R(
      "The First Day of School (היום הראשון בבית הספר)",
      "On my daughter's first day of school, she wore a new backpack that was almost as big as her. At the door, she did not cry, but I did. She looked at me and said, \u201cDo not worry, Dad. I will be back after lunch.\u201d I watched her walk into the building and realized that it is the parents who need more time to get used to it.",
      "ביום הראשון של בתי בבית הספר היא נשאה תיק גב חדש שהיה כמעט גדול כמוה. בדלת היא לא בכתה, אבל אני כן. היא הסתכלה עליי ואמרה, \u201cאל תדאג, אבא. אחזור אחרי ארוחת הצהריים.\u201d צפיתי בה נכנסת לבניין והבנתי שההורים הם אלה שצריכים יותר זמן להתרגל.",
      [["backpack", "noun", "תיק שנושאים על הגב", "She has a new backpack.", "תיק גב"], ["worry", "verb", "לחשוב על דברים רעים שעלולים לקרות", "Do not worry.", "לדאוג"]],
      [["Who cried at the door?", "מי בכה בדלת?", ["The father", "The daughter", "The teacher", "Both"], ["האבא", "הבת", "המורה", "שניהם"], "כתוב 'she did not cry, but I did'."], ["Who needs more time to get used to school?", "מי צריך יותר זמן להתרגל?", ["The parents", "The children", "The teachers", "Nobody"], ["ההורים", "הילדים", "המורים", "אף אחד"], "כתוב 'the parents who need more time'."]],
    ),
    R(
      "A Song on the Radio (שיר ברדיו)",
      "Yesterday, a song came on the radio that I had not heard for twenty years. I stopped what I was doing and listened. Suddenly I was seventeen again, in my first car, with the windows open and my friends singing too loudly. When the song ended, I stayed for a minute in the silence, thankful for the strange way that music keeps the past alive.",
      "אתמול עלה ברדיו שיר שלא שמעתי עשרים שנה. עצרתי את מה שעשיתי והקשבתי. פתאום הייתי בן שבע עשרה שוב, במכונית הראשונה שלי, עם חלונות פתוחים והחברים שרו חזק מדי. כשהשיר נגמר, נשארתי דקה בשקט, אסיר תודה על הדרך המוזרה שבה מוזיקה שומרת על העבר חי.",
      [["silence", "noun", "מצב בלי קול", "There was silence.", "שקט"], ["alive", "adjective", "חי", "The past is alive.", "חי"]],
      [["How long had he not heard the song?", "כמה זמן הוא לא שמע את השיר?", ["Twenty years", "Two days", "A year", "A month"], ["עשרים שנה", "יומיים", "שנה", "חודש"], "כתוב 'had not heard for twenty years'."], ["How did he feel?", "איך הוא הרגיש?", ["Seventeen again", "Angry", "Tired", "Bored"], ["בן שבע עשרה שוב", "כועס", "עייף", "משועמם"], "כתוב 'I was seventeen again'."]],
    ),
    R(
      "The Toy Box (קופסת הצעצועים)",
      "While cleaning the attic, I found the old toy box that I had as a child. Inside were a wooden train, a one-eyed bear and a small set of cards. I sat there for an hour, playing with the train as if I were seven. Then I took the bear downstairs and put it on my daughter's bed. She looked at it for a moment and said, \u201cHe looks tired.\u201d",
      "בזמן שניקיתי את עליית הגג מצאתי את קופסת הצעצועים הישנה שהייתה לי כילד. בפנים היו רכבת עץ, דובי עם עין אחת וסט קלפים קטן. ישבתי שם שעה, משחק ברכבת כאילו הייתי בן שבע. אחר כך לקחתי את הדובי למטה והנחתי אותו על המיטה של בתי. היא הסתכלה עליו רגע ואמרה, \u201cהוא נראה עייף.\u201d",
      [["attic", "noun", "החדר שמתחת לגג", "The boxes are in the attic.", "עליית גג"], ["wooden", "adjective", "עשוי עץ", "A wooden table.", "מעץ"]],
      [["What did he find in the attic?", "מה הוא מצא בעליית הגג?", ["An old toy box", "A letter", "A painting", "A key"], ["קופסת צעצועים ישנה", "מכתב", "ציור", "מפתח"], "כתוב 'the old toy box'."], ["What did the daughter say about the bear?", "מה הבת אמרה על הדובי?", ["He looks tired", "He is mine", "He is scary", "He is ugly"], ["הוא נראה עייף", "הוא שלי", "הוא מפחיד", "הוא מכוער"], "כתוב 'He looks tired'."]],
    ),
    R(
      "Two Languages at Home (שתי שפות בבית)",
      "At home we speak two languages. With my mother, I speak the language of her country, and with my father, the language of his. When I was small, I mixed them, and everyone laughed. Now I move easily from one to the other, and I realize that each language gives me a different personality, a different sense of humor and a different home.",
      "בבית אנחנו מדברים שתי שפות. עם אמא שלי אני מדבר בשפה של המדינה שלה, ועם אבא שלי בשפה של המדינה שלו. כשהייתי קטן ערבבתי אותן וכולם צחקו. עכשיו אני עובר בקלות מאחת לשנייה, ואני מבין שכל שפה נותנת לי אישיות אחרת, חוש הומור אחר ובית אחר.",
      [["mix", "verb", "לשים ביחד", "Do not mix them.", "לערבב"], ["personality", "noun", "האופי של אדם", "She has a strong personality.", "אישיות"]],
      [["How many languages are spoken at home?", "כמה שפות מדברים בבית?", ["Two", "One", "Three", "Four"], ["שתיים", "אחת", "שלוש", "ארבע"], "כתוב 'two languages'."], ["What does each language give him?", "מה כל שפה נותנת לו?", ["A different personality", "More money", "More friends", "A job"], ["אישיות אחרת", "יותר כסף", "יותר חברים", "עבודה"], "כתוב 'a different personality'."]],
    ),
    R(
      "Theater Night (ערב תיאטרון)",
      "I had never been to the theater until my aunt bought tickets for my birthday. I expected to be bored, but from the first minute I could not move. The actors were so close that I could see their breathing, and when the play ended, I forgot to clap. Only after a long silence did the whole room stand up and make a noise like thunder.",
      "מעולם לא הייתי בתיאטרון עד שהדודה שלי קנתה כרטיסים ליום ההולדת שלי. ציפיתי להשתעמם, אבל מהדקה הראשונה לא יכולתי לזוז. השחקנים היו כל כך קרובים שיכולתי לראות את הנשימה שלהם, וכשהמחזה נגמר, שכחתי למחוא כפיים. רק אחרי שתיקה ארוכה כל הקהל קם ועשה רעש כמו רעם.",
      [["theater", "noun", "מקום להצגות", "We went to the theater.", "תיאטרון"], ["clap", "verb", "להכות ידיים", "The crowd clapped.", "למחוא כפיים"]],
      [["Who bought the tickets?", "מי קנתה את הכרטיסים?", ["His aunt", "His mother", "A friend", "His wife"], ["הדודה שלו", "אמו", "חבר", "אשתו"], "כתוב 'my aunt bought tickets'."], ["Why did he forget to clap?", "למה הוא שכח למחוא כפיים?", ["He was amazed", "He was bored", "He was asleep", "He was angry"], ["הוא היה מרותק", "הוא היה משועמם", "הוא ישן", "הוא כעס"], "כתוב 'I forgot to clap'."]],
    ),
    R(
      "The Neighbor Who Sings (השכן ששר)",
      "Our neighbor sings in the shower every morning, and the whole building hears it. At first, people complained. Then a woman on the second floor said that the songs made her mornings easier. Slowly, the building began to wait for them. When he went away on a trip, a few neighbors admitted that the mornings were much too quiet.",
      "השכן שלנו שר במקלחת בכל בוקר, וכל הבניין שומע. בהתחלה אנשים התלוננו. אז אישה מהקומה השנייה אמרה שהשירים הקלו עליה את הבקרים. לאט לאט הבניין התחיל לחכות להם. כשהוא נסע לטיול, כמה שכנים הודו שהבקרים היו שקטים מדי.",
      [["admit", "verb", "להגיד שמשהו נכון", "I admit it was my mistake.", "להודות"], ["shower", "noun", "מקום להתקלח", "He sings in the shower.", "מקלחת"]],
      [["What does the neighbor do every morning?", "מה השכן עושה כל בוקר?", ["Sings in the shower", "Plays music", "Cooks", "Runs"], ["שר במקלחת", "מנגן מוזיקה", "מבשל", "רץ"], "כתוב 'sings in the shower'."], ["What happened when he went away?", "מה קרה כשהוא נסע?", ["Mornings were too quiet", "People were happy", "Nothing", "They complained"], ["הבקרים היו שקטים מדי", "אנשים שמחו", "כלום", "הם התלוננו"], "כתוב 'the mornings were much too quiet'."]],
    ),
    R(
      "Making a Promise (נותנים הבטחה)",
      "When I was young, I promised my grandmother that I would visit her every Sunday. For a few months, I kept the promise easily. Then life got busy, and I started to miss some weeks. One day, she said, \u201cDo not come out of duty. Come when you want.\u201d After that, I came more, not less. Freedom made the promise stronger.",
      "כשהייתי צעיר, הבטחתי לסבתא שלי שאבקר אותה בכל יום ראשון. כמה חודשים שמרתי על ההבטחה בקלות. אז החיים נהיו עמוסים והתחלתי לפספס שבועות. יום אחד היא אמרה, \u201cאל תבוא מתוך חובה. בוא כשאתה רוצה.\u201d אחרי זה באתי יותר, לא פחות. החופש חיזק את ההבטחה.",
      [["duty", "noun", "משהו שחייבים לעשות", "It is my duty.", "חובה"], ["busy", "adjective", "עם הרבה עבודה", "I am busy today.", "עמוס"]],
      [["What did he promise his grandmother?", "מה הוא הבטיח לסבתו?", ["To visit every Sunday", "To call daily", "To write letters", "To bring gifts"], ["לבקר כל יום ראשון", "להתקשר מדי יום", "לכתוב מכתבים", "להביא מתנות"], "כתוב 'visit her every Sunday'."], ["What did the grandmother say?", "מה הסבתא אמרה?", ["Come when you want", "Come every day", "Do not come", "Call me"], ["בוא כשאתה רוצה", "בוא כל יום", "אל תבוא", "התקשר אליי"], "כתוב 'Come when you want'."]],
    ),
    R(
      "The Painter's Gift (המתנה של הציירת)",
      "A friend of mine paints beautiful pictures, but she never shows them. For my wedding, she gave me a picture of the place where we met. I was speechless. It was not perfect, but it contained something that no photo can: the warmth of an afternoon, seen through the eyes of a person who loves us. It hangs above our bed.",
      "חברה שלי מציירת תמונות יפות, אבל היא אף פעם לא מראה אותן. לחתונה שלי היא נתנה לי תמונה של המקום שבו נפגשנו. נותרתי ללא מילים. התמונה לא הייתה מושלמת, אבל היה בה משהו שאף צילום לא יכול להכיל: החום של אחר צהריים, כפי שרואה אותו אדם שאוהב אותנו. היא תלויה מעל המיטה שלנו.",
      [["speechless", "adjective", "לא יכול להגיד כלום", "I was speechless.", "ללא מילים"], ["warmth", "noun", "תחושה נעימה", "The warmth of the sun.", "חום"]],
      [["What did the friend give for the wedding?", "מה החברה נתנה לחתונה?", ["A painting of their meeting place", "Money", "A book", "A cake"], ["ציור של מקום הפגישה", "כסף", "ספר", "עוגה"], "כתוב 'a picture of the place where we met'."], ["Where does it hang?", "איפה זה תלוי?", ["Above their bed", "In the kitchen", "At work", "In the hall"], ["מעל המיטה שלהם", "במטבח", "בעבודה", "במסדרון"], "כתוב 'above our bed'."]],
    ),
    R(
      "Learning to Dance (לומדים לרקוד)",
      "At my cousin's wedding, everyone was dancing, and I sat alone at a table. An old woman took my hand and said, \u201cDo not think, just move.\u201d I laughed, and I stood up. I had no idea what I was doing, but nobody cared. When the music stopped, my shirt was wet, my face was red and I felt more alive than I had in years.",
      "בחתונה של בן הדוד שלי כולם רקדו ואני ישבתי לבד ליד שולחן. אישה זקנה לקחה את היד שלי ואמרה, \u201cאל תחשוב, פשוט זוז.\u201d צחקתי וקמתי. לא היה לי מושג מה אני עושה, אבל לאף אחד לא היה אכפת. כשהמוזיקה נעצרה, החולצה שלי הייתה רטובה, הפנים שלי אדומות והרגשתי חי יותר משהרגשתי זה שנים.",
      [["alone", "adverb", "בלי אף אחד", "She sat alone.", "לבד"], ["idea", "noun", "מחשבה או תוכנית", "I had no idea.", "מושג"]],
      [["What did the old woman say?", "מה האישה הזקנה אמרה?", ["Do not think, just move", "Sit down", "Go home", "Sing"], ["אל תחשוב, פשוט זוז", "שב", "לך הביתה", "שיר"], "כתוב 'Do not think, just move'."], ["How did he feel at the end?", "איך הוא הרגיש בסוף?", ["More alive than in years", "Tired and sad", "Ashamed", "Angry"], ["חי יותר משהרגיש זה שנים", "עייף ועצוב", "נבוך", "כועס"], "כתוב 'more alive than I had in years'."]],
    ),
    R(
      "The Quiet Student (התלמיד השקט)",
      "In my class there was a boy who never spoke. The teachers thought he was shy, and the students stopped trying to talk to him. One day, he handed me a small drawing of the classroom, and every person in it had a funny, kind face. I realized that he had been watching and understanding us all along. Silence is sometimes just another language.",
      "בכיתה שלי היה ילד שאף פעם לא דיבר. המורים חשבו שהוא ביישן, והתלמידים הפסיקו לנסות לדבר איתו. יום אחד הוא הגיש לי ציור קטן של הכיתה, ולכל אדם בו היו פנים מצחיקות וטובות. הבנתי שהוא צפה בנו והבין אותנו כל הזמן. שתיקה היא לפעמים רק שפה אחרת.",
      [["shy", "adjective", "לא מרגיש בנוח עם אנשים", "She is a shy girl.", "ביישן"], ["drawing", "noun", "תמונה שעשויה בעיפרון", "He gave me a drawing.", "ציור"]],
      [["What did the boy give the writer?", "מה הילד נתן לכותב?", ["A drawing of the classroom", "A letter", "A gift", "A book"], ["ציור של הכיתה", "מכתב", "מתנה", "ספר"], "כתוב 'a small drawing of the classroom'."], ["What did the writer realize?", "מה הכותב הבין?", ["Silence is sometimes another language", "The boy was rude", "The boy was lazy", "He was alone"], ["שתיקה היא לפעמים שפה אחרת", "הילד היה גס", "הילד היה עצלן", "הוא היה לבד"], "כתוב 'Silence is sometimes just another language'."]],
    ),
    R(
      "A Rainy Wedding (חתונה בגשם)",
      "My sister planned an outdoor wedding for months. On the morning of the big day, it rained so hard that the garden turned into a lake. Everyone expected her to cry, but she laughed. We moved the tables into the barn, lit hundreds of candles and danced until midnight. She says that the rain was the best decorator she could have asked for.",
      "אחותי תכננה חתונה בחוץ חודשים. בבוקר היום הגדול ירד גשם כל כך חזק שהגינה הפכה לאגם. כולם ציפו שהיא תבכה, אבל היא צחקה. העברנו את השולחנות לאסם, הדלקנו מאות נרות ורקדנו עד חצות. היא אומרת שהגשם היה המעצב הכי טוב שיכלה לבקש.",
      [["barn", "noun", "מבנה גדול בחווה", "The cows are in the barn.", "אסם"], ["decorator", "noun", "מי שמקשט", "The decorator did a great job.", "מעצב"]],
      [["What happened on the wedding morning?", "מה קרה בבוקר החתונה?", ["It rained hard", "It was sunny", "It snowed", "There was a fire"], ["ירד גשם חזק", "היה שמשי", "ירד שלג", "הייתה שריפה"], "כתוב 'it rained so hard'."], ["Where did they move the tables?", "לאן הם העבירו את השולחנות?", ["Into the barn", "Into a hotel", "Into the house", "Into a tent"], ["לאסם", "למלון", "לבית", "לאוהל"], "כתוב 'into the barn'."]],
    ),
    R(
      "The Thank-You Note (פתק התודה)",
      "After my operation, a nurse took special care of me. When I left, I wrote her a note to say thank you, but I did not know her last name. A few days later, I received an answer from the hospital: she had put my note on the wall in the staff room, because, she said, it reminded her why she does the job.",
      "אחרי הניתוח אחות טיפלה בי במיוחד. כשעזבתי, כתבתי לה פתק תודה, אבל לא ידעתי את שם משפחתה. כמה ימים אחר כך קיבלתי תשובה מבית החולים: היא תלתה את הפתק שלי על הקיר בחדר הצוות, כי, כך אמרה, הוא מזכיר לה למה היא עושה את העבודה.",
      [["staff", "noun", "קבוצת העובדים", "The staff is friendly.", "צוות"], ["remind", "verb", "לגרום לזכור", "It reminds me of home.", "להזכיר"]],
      [["Why did he write the note?", "למה הוא כתב את הפתק?", ["To thank the nurse", "To complain", "To ask for help", "To say goodbye"], ["להודות לאחות", "להתלונן", "לבקש עזרה", "להיפרד"], "כתוב 'to say thank you'."], ["Where did the nurse put the note?", "איפה האחות שמה את הפתק?", ["On the wall in the staff room", "In a drawer", "In the trash", "At home"], ["על הקיר בחדר הצוות", "במגירה", "בפח", "בבית"], "כתוב 'on the wall in the staff room'."]],
    ),
    R(
      "The Art Lesson (שיעור האמנות)",
      "In my first art lesson, the teacher gave us a lemon and asked us to draw it for an hour. I thought it was a joke. But as I looked at the lemon, I started to notice things I had never seen: tiny holes in the skin, a darker spot on one side and a shadow that changed color. I learned that to draw is first to learn to look.",
      "בשיעור האמנות הראשון שלי המורה נתן לנו לימון וביקש שנצייר אותו שעה. חשבתי שזו בדיחה. אבל כשהסתכלתי על הלימון, התחלתי לשים לב לדברים שמעולם לא ראיתי: חורים זעירים בקליפה, כתם כהה יותר בצד אחד וצל שמשנה צבע. למדתי שלצייר פירושו קודם כול ללמוד להסתכל.",
      [["shadow", "noun", "אזור כהה שנוצר מאור", "The tree makes a shadow.", "צל"], ["skin", "noun", "הקליפה החיצונית", "The skin of the fruit.", "קליפה"]],
      [["What did the teacher give them to draw?", "מה המורה נתן להם לצייר?", ["A lemon", "An apple", "A flower", "A cup"], ["לימון", "תפוח", "פרח", "כוס"], "כתוב 'gave us a lemon'."], ["What did the writer learn?", "מה הכותב למד?", ["To draw is first to learn to look", "Drawing is easy", "Lemons are sour", "Art is useless"], ["לצייר זה קודם ללמוד להסתכל", "ציור קל", "לימונים חמוצים", "אמנות חסרת תועלת"], "כתוב 'to draw is first to learn to look'."]],
    ),
    R(
      "The Birthday Without a Party (יום הולדת בלי מסיבה)",
      "This year, I decided to celebrate my birthday alone. I woke up late, made my favorite breakfast and went to the movies in the afternoon. In the evening, I walked along the river and thought about the year that had passed. I thought that I would feel lonely. Instead, I felt a quiet pride, like a friend who finally spent time with himself.",
      "השנה החלטתי לחגוג את יום ההולדת שלי לבד. התעוררתי מאוחר, הכנתי את ארוחת הבוקר האהובה עליי והלכתי לקולנוע אחר הצהריים. בערב הלכתי לאורך הנהר וחשבתי על השנה שעברה. חשבתי שארגיש בודד. במקום זה הרגשתי גאווה שקטה, כמו חבר שסוף סוף בילה זמן עם עצמו.",
      [["celebrate", "verb", "לעשות משהו שמח ביום מיוחד", "We celebrate his birthday.", "לחגוג"], ["lonely", "adjective", "מרגיש לבד ועצוב", "I felt lonely.", "בודד"]],
      [["How did he celebrate his birthday?", "איך הוא חגג את יום ההולדת?", ["Alone", "With a big party", "At work", "With his family"], ["לבד", "במסיבה גדולה", "בעבודה", "עם המשפחה"], "כתוב 'celebrate my birthday alone'."], ["How did he feel in the end?", "איך הוא הרגיש בסוף?", ["A quiet pride", "Lonely", "Sad", "Angry"], ["גאווה שקטה", "בודד", "עצוב", "כועס"], "כתוב 'a quiet pride'."]],
    ),
    R(
      "An Unexpected Visitor (אורח לא צפוי)",
      "One evening there was a knock on my door, and an old man I did not know stood there. He said that he had lived in my apartment fifty years ago and had passed by to look at the building. I invited him in for tea. He walked from room to room, touching the walls, and told me stories that made my small kitchen feel like a museum.",
      "בערב אחד נשמעה דפיקה בדלת שלי, ושם עמד אדם זקן שלא הכרתי. הוא אמר שגר בדירה שלי לפני חמישים שנה ובא כדי להסתכל על הבניין. הזמנתי אותו להיכנס לתה. הוא עבר מחדר לחדר, נגע בקירות וסיפר לי סיפורים שגרמו למטבח הקטן שלי להרגיש כמו מוזיאון.",
      [["invite", "verb", "לבקש ממישהו לבוא", "We invite friends for dinner.", "להזמין"], ["museum", "noun", "מקום עם דברים ישנים", "We went to the museum.", "מוזיאון"]],
      [["Who knocked on the door?", "מי דפק בדלת?", ["An old man", "A neighbor", "A child", "The police"], ["זקן", "שכן", "ילד", "המשטרה"], "כתוב 'an old man I did not know'."], ["Why did he come?", "למה הוא בא?", ["He had lived there fifty years ago", "He was lost", "He sold things", "He needed help"], ["הוא גר שם לפני חמישים שנה", "הוא הלך לאיבוד", "הוא מכר דברים", "הוא היה צריך עזרה"], "כתוב 'lived in my apartment fifty years ago'."]],
    ),
    R(
      "The Sunday Market Cheese (הגבינה בשוק של יום ראשון)",
      "At the market, there is a woman who makes cheese in her own kitchen. She offers a small piece to everyone who passes, and you cannot resist it. When I asked her how she makes it, she said that the secret is not the recipe, but the cows: they must be happy. I do not know if it is true, but I always leave with two kilos.",
      "בשוק יש אישה שמכינה גבינה במטבח שלה. היא מציעה חתיכה קטנה לכל מי שעובר, ואי אפשר לעמוד בפני זה. כששאלתי אותה איך היא מכינה אותה, היא אמרה שהסוד אינו המתכון אלא הפרות: הן חייבות להיות שמחות. אני לא יודע אם זה נכון, אבל אני תמיד יוצא עם שני קילו.",
      [["resist", "verb", "לא להיכנע", "I cannot resist cake.", "לעמוד בפני"], ["secret", "noun", "דבר שלא מספרים", "It is a family secret.", "סוד"]],
      [["What does the woman offer?", "מה האישה מציעה?", ["A small piece of cheese", "Bread", "Milk", "Fruit"], ["חתיכה קטנה של גבינה", "לחם", "חלב", "פירות"], "כתוב 'a small piece to everyone'."], ["What is her secret?", "מהו הסוד שלה?", ["Happy cows", "A special recipe", "A cold room", "Salt"], ["פרות שמחות", "מתכון מיוחד", "חדר קר", "מלח"], "כתוב 'the cows: they must be happy'."]],
    ),
    R(
      "An Honest Mirror (מראה כנה)",
      "When I bought a new coat, the saleswoman said it looked wonderful. My friend, however, said nothing and looked at me with a sad smile. At home, I tried it on again in front of the mirror and understood. It was too big and too gray, and it made me look tired. I returned it the next day, grateful for a friend who is also a mirror.",
      "כשקניתי מעיל חדש, המוכרת אמרה שהוא נראה נפלא. החבר שלי, לעומת זאת, לא אמר דבר והסתכל עליי בחיוך עצוב. בבית מדדתי אותו שוב מול המראה והבנתי. הוא היה גדול מדי ואפור מדי, והוא גרם לי להיראות עייף. החזרתי אותו למחרת, אסיר תודה על חבר שהוא גם מראה.",
      [["mirror", "noun", "זכוכית שרואים בה את עצמך", "Look in the mirror.", "מראה"], ["return", "verb", "לתת או להביא משהו בחזרה למקום שממנו הגיע", "I returned the coat.", "להחזיר"]],
      [["What did the saleswoman say?", "מה המוכרת אמרה?", ["It looked wonderful", "It was too big", "It was cheap", "It was old"], ["זה נראה נפלא", "זה גדול מדי", "זה זול", "זה ישן"], "כתוב 'it looked wonderful'."], ["What did he do the next day?", "מה הוא עשה למחרת?", ["Returned the coat", "Wore it", "Sold it", "Lost it"], ["החזיר את המעיל", "לבש אותו", "מכר אותו", "איבד אותו"], "כתוב 'I returned it the next day'."]],
    ),
    R(
      "The Garden Party (מסיבת גן)",
      "Every June, we hold a small party in the garden for all the neighbors. Each person brings a dish, and the tables are full of food from many countries. Children play on the grass, and old people talk under the tree. It does not cost much, and nobody plans it carefully, yet it is the thing that makes our street feel like a family.",
      "בכל יוני אנחנו עורכים מסיבה קטנה בגינה לכל השכנים. כל אחד מביא מנה, והשולחנות מלאים באוכל ממדינות רבות. ילדים משחקים על הדשא וזקנים מדברים מתחת לעץ. זה לא עולה הרבה ואף אחד לא מתכנן בקפידה, ובכל זאת זה מה שגורם לרחוב שלנו להרגיש כמו משפחה.",
      [["dish", "noun", "אוכל מוכן", "She brought a dish.", "מנה"], ["grass", "noun", "צמח ירוק על האדמה", "Sit on the grass.", "דשא"]],
      [["When is the party?", "מתי המסיבה?", ["Every June", "Every Sunday", "Every winter", "Once"], ["בכל יוני", "בכל יום ראשון", "בכל חורף", "פעם אחת"], "כתוב 'Every June'."], ["What does each person bring?", "מה כל אחד מביא?", ["A dish", "A chair", "Flowers", "Money"], ["מנה", "כיסא", "פרחים", "כסף"], "כתוב 'Each person brings a dish'."]],
    ),
    R(
      "The Letter I Did Not Send (המכתב שלא שלחתי)",
      "When I was angry at a friend, I wrote a long letter full of hard words. I put it in an envelope but decided to wait until morning. The next day, I read it again and was ashamed. I tore it up and called him instead. We talked for an hour, and I never regretted that I had waited one night.",
      "כשכעסתי על חבר, כתבתי מכתב ארוך מלא מילים קשות. הכנסתי אותו למעטפה אבל החלטתי לחכות עד הבוקר. למחרת קראתי אותו שוב והתביישתי. קרעתי אותו והתקשרתי אליו במקום. דיברנו שעה, ומעולם לא התחרטתי שחיכיתי לילה אחד.",
      [["envelope", "noun", "נייר שמכניסים בו מכתב", "Put the letter in an envelope.", "מעטפה"], ["ashamed", "adjective", "מרגיש גרוע על משהו שעשה", "I felt ashamed.", "מתבייש"]],
      [["What did he decide to do with the letter?", "מה הוא החליט לעשות עם המכתב?", ["Wait until morning", "Send it at once", "Show a friend", "Keep it"], ["לחכות עד הבוקר", "לשלוח מיד", "להראות לחבר", "לשמור"], "כתוב 'decided to wait until morning'."], ["What did he do instead?", "מה הוא עשה במקום?", ["Called his friend", "Wrote another letter", "Visited him", "Forgot it"], ["התקשר לחבר", "כתב מכתב אחר", "ביקר אותו", "שכח"], "כתוב 'called him instead'."]],
    ),
  ],
};

export const MORE_LISTENINGS22 = {
  B1: [
    L(
      "Welcome to the school open house. This morning, the parents can visit the classrooms and meet the teachers. At eleven o'clock, there will be a short concert by the children's choir. After that, tea and cake will be served in the hall, and the principal would like to talk to everyone.",
      "ברוכים הבאים ליום הפתוח של בית הספר. הבוקר ההורים יכולים לבקר בכיתות ולפגוש את המורים. בשעה אחת עשרה יהיה קונצרט קצר של מקהלת הילדים. אחר כך יוגשו תה ועוגה באולם, והמנהל מבקש לדבר עם כולם.",
      [["What happens at eleven?", "מה קורה בשעה אחת עשרה?", ["A concert by the choir", "A meeting", "A game", "Lunch"], ["קונצרט של המקהלה", "פגישה", "משחק", "ארוחת צהריים"], "נאמר 'a short concert by the children's choir'."], ["What will be served after that?", "מה יוגש אחר כך?", ["Tea and cake", "Lunch", "Juice", "Fruit"], ["תה ועוגה", "ארוחת צהריים", "מיץ", "פירות"], "נאמר 'tea and cake will be served'."]],
    ),
    L(
      "I am so happy to see you all here tonight. Twenty years ago, my wife and I stood in this same room and promised to take care of each other. We have laughed, cried and argued, but we have never stopped being friends. Thank you for being part of our story.",
      "אני כל כך שמח לראות את כולכם כאן הערב. לפני עשרים שנה אשתי ואני עמדנו באותו חדר והבטחנו לדאוג זה לזו. צחקנו, בכינו והתווכחנו, אבל מעולם לא הפסקנו להיות חברים. תודה שאתם חלק מהסיפור שלנו.",
      [["How long ago did they marry?", "לפני כמה זמן הם התחתנו?", ["Twenty years", "Two years", "Ten years", "Fifty years"], ["עשרים שנה", "שנתיים", "עשר שנים", "חמישים שנה"], "נאמר 'Twenty years ago'."], ["What have they never stopped being?", "מה הם מעולם לא הפסיקו להיות?", ["Friends", "Rich", "Young", "Busy"], ["חברים", "עשירים", "צעירים", "עסוקים"], "נאמר 'never stopped being friends'."]],
    ),
    L(
      "My teacher always said that mistakes are proof that you are trying. When I was a child, I was afraid to raise my hand because I did not want to be wrong. She taught us to clap when someone made a mistake. It sounds strange, but it made everyone braver.",
      "המורה שלי תמיד אמרה שטעויות הן הוכחה שמנסים. כילד פחדתי להרים יד כי לא רציתי לטעות. היא לימדה אותנו למחוא כפיים כשמישהו עושה טעות. זה נשמע מוזר, אבל זה הפך את כולם לאמיצים יותר.",
      [["What did the teacher say about mistakes?", "מה המורה אמרה על טעויות?", ["They prove you are trying", "They are bad", "They are rare", "They are funny"], ["הן הוכחה שמנסים", "הן רעות", "הן נדירות", "הן מצחיקות"], "נאמר 'mistakes are proof that you are trying'."], ["What did students do when someone made a mistake?", "מה התלמידים עשו כשמישהו טעה?", ["They clapped", "They laughed", "They left", "They cried"], ["הם מחאו כפיים", "הם צחקו", "הם עזבו", "הם בכו"], "נאמר 'clap when someone made a mistake'."]],
    ),
    L(
      "Last weekend we went to a street music festival. On every corner there was a different band: one played old songs, another played something I had never heard. A group of children danced in front of an old man with a violin. I spent the whole day walking from one sound to another.",
      "בסוף השבוע האחרון הלכנו לפסטיבל מוזיקת רחוב. בכל פינה הייתה להקה אחרת: אחת ניגנה שירים ישנים, אחרת ניגנה משהו שמעולם לא שמעתי. קבוצת ילדים רקדה מול זקן עם כינור. ביליתי את היום כולו בהליכה מצליל לצליל.",
      [["What did the children do?", "מה הילדים עשו?", ["Danced in front of an old man", "Sang", "Played games", "Slept"], ["רקדו מול זקן", "שרו", "שיחקו משחקים", "ישנו"], "נאמר 'danced in front of an old man'."], ["How did the writer spend the day?", "איך הכותב בילה את היום?", ["Walking from one sound to another", "Sitting in a cafe", "Working", "Playing"], ["בהליכה מצליל לצליל", "בישיבה בבית קפה", "בעבודה", "במשחק"], "נאמר 'walking from one sound to another'."]],
    ),
    L(
      "When my sister and I were children, we shared a bed and told each other stories before sleep. We invented a whole country with kings, animals and secret doors. Even now, when we meet, we sometimes say a word from that country, and we both smile. Nobody else would understand.",
      "כשאחותי ואני היינו ילדים, חלקנו מיטה וסיפרנו זו לזו סיפורים לפני השינה. המצאנו מדינה שלמה עם מלכים, חיות ודלתות סודיות. אפילו עכשיו, כשאנחנו נפגשות, אנחנו לפעמים אומרות מילה מהמדינה ההיא ושתינו מחייכות. אף אחד אחר לא היה מבין.",
      [["What did the sisters invent?", "מה האחיות המציאו?", ["A whole country", "A game", "A song", "A language"], ["מדינה שלמה", "משחק", "שיר", "שפה"], "נאמר 'a whole country'."], ["What do they do when they meet?", "מה הן עושות כשהן נפגשות?", ["Say a word from that country", "Cry", "Sing", "Dance"], ["אומרות מילה מהמדינה ההיא", "בוכות", "שרות", "רוקדות"], "נאמר 'say a word from that country'."]],
    ),
    L(
      "I want to thank my teacher, Mrs. Cohen, who believed in me when nobody else did. She stayed after school to help me with my reading, and she never made me feel stupid. Today I am a teacher myself, and when a child struggles, I remember her patient voice.",
      "אני רוצה להודות למורה שלי, גברת כהן, שהאמינה בי כשאף אחד אחר לא האמין. היא נשארה אחרי בית הספר כדי לעזור לי בקריאה, ומעולם לא גרמה לי להרגיש טיפש. היום אני בעצמי מורה, וכשילד מתקשה, אני זוכר את הקול הסבלני שלה.",
      [["What did the teacher help with?", "במה המורה עזרה?", ["Reading", "Math", "Sports", "Music"], ["קריאה", "חשבון", "ספורט", "מוזיקה"], "נאמר 'help me with my reading'."], ["What is the speaker today?", "מה הדובר היום?", ["A teacher", "A doctor", "A pilot", "A writer"], ["מורה", "רופא", "טייס", "סופר"], "נאמר 'I am a teacher myself'."]],
    ),
    L(
      "My brother and I do not look alike, and we do not like the same things. He loves silence, and I love noise. He reads, and I run. But when we need each other, we are the first to call. I have learned that you can be very different and still be on the same side.",
      "אחי ואני לא נראים דומים, ואנחנו לא אוהבים את אותם דברים. הוא אוהב שקט ואני אוהב רעש. הוא קורא ואני רץ. אבל כשאנחנו צריכים זה את זה, אנחנו הראשונים להתקשר. למדתי שאפשר להיות שונים מאוד ועדיין להיות באותו צד.",
      [["What does the brother love?", "מה אחיו אוהב?", ["Silence", "Noise", "Running", "Parties"], ["שקט", "רעש", "ריצה", "מסיבות"], "נאמר 'He loves silence'."], ["What has the speaker learned?", "מה הדובר למד?", ["You can be different and on the same side", "Brothers are alike", "Silence is better", "Noise is bad"], ["אפשר להיות שונים ובאותו צד", "אחים דומים", "שקט עדיף", "רעש רע"], "נאמר 'very different and still be on the same side'."]],
    ),
    L(
      "Today we celebrate a very special day: the last day of school before the summer vacation. The children are excited, and the teachers are tired but happy. Please remember to take all your things from the classroom, and have a wonderful summer. See you in September.",
      "היום אנחנו חוגגים יום מיוחד מאוד: היום האחרון בבית הספר לפני חופשת הקיץ. הילדים מתרגשים והמורים עייפים אבל שמחים. בבקשה זכרו לקחת את כל הדברים שלכם מהכיתה, ושיהיה לכם קיץ נפלא. נתראה בספטמבר.",
      [["What is special about today?", "מה מיוחד בהיום?", ["The last day of school", "A holiday", "A concert", "A test"], ["היום האחרון בבית הספר", "חג", "קונצרט", "מבחן"], "נאמר 'the last day of school'."], ["When will they see each other again?", "מתי הם יתראו שוב?", ["In September", "Tomorrow", "In June", "In winter"], ["בספטמבר", "מחר", "ביוני", "בחורף"], "נאמר 'See you in September'."]],
    ),
    L(
      "My neighbor invited us for dinner, and we brought a cake. When we arrived, she told us that she did not eat sugar. We were embarrassed, but her husband took a big piece and said that he would eat for two. We laughed, and the evening became one of the nicest in years.",
      "השכנה שלי הזמינה אותנו לארוחת ערב, והבאנו עוגה. כשהגענו, היא אמרה לנו שהיא לא אוכלת סוכר. היינו נבוכים, אבל בעלה לקח חתיכה גדולה ואמר שיאכל בשביל שניים. צחקנו, והערב הפך לאחד הנעימים זה שנים.",
      [["What did they bring?", "מה הם הביאו?", ["A cake", "Flowers", "Wine", "Bread"], ["עוגה", "פרחים", "יין", "לחם"], "נאמר 'we brought a cake'."], ["What did the husband do?", "מה הבעל עשה?", ["Took a big piece", "Left", "Refused", "Cried"], ["לקח חתיכה גדולה", "עזב", "סירב", "בכה"], "נאמר 'took a big piece'."]],
    ),
    L(
      "When I was ten, I won a small prize for a story that I wrote. I was so proud that I showed it to everyone. My grandfather read it three times and then said it was the best thing he had read in his life. I do not think that was true, but I wrote every day after that.",
      "כשהייתי בן עשר זכיתי בפרס קטן על סיפור שכתבתי. הייתי כל כך גאה שהראיתי אותו לכולם. סבא שלי קרא אותו שלוש פעמים ואז אמר שזה הדבר הכי טוב שקרא בחייו. אני לא חושב שזה היה נכון, אבל כתבתי כל יום אחרי זה.",
      [["What did he win a prize for?", "על מה הוא זכה בפרס?", ["A story he wrote", "A race", "A drawing", "A song"], ["סיפור שכתב", "מרוץ", "ציור", "שיר"], "נאמר 'a story that I wrote'."], ["What did he do after that?", "מה הוא עשה אחרי זה?", ["Wrote every day", "Stopped writing", "Left school", "Played"], ["כתב כל יום", "הפסיק לכתוב", "עזב בית ספר", "שיחק"], "נאמר 'I wrote every day'."]],
    ),
    L(
      "Our class is learning how to give a speech. First, you must know who your audience is. Second, you need one clear idea. And third, you should practice in front of a mirror. Remember that the audience is on your side. Nobody wants you to fail.",
      "הכיתה שלנו לומדת איך לשאת נאום. קודם עליכם לדעת מי הקהל שלכם. שנית, אתם צריכים רעיון ברור אחד. ושלישית, כדאי להתאמן מול מראה. זכרו שהקהל לצדכם. אף אחד לא רוצה שתיכשלו.",
      [["What is the first thing to know?", "מהו הדבר הראשון שצריך לדעת?", ["Who your audience is", "How long to speak", "What to wear", "Where to stand"], ["מי הקהל שלך", "כמה זמן לדבר", "מה ללבוש", "איפה לעמוד"], "נאמר 'who your audience is'."], ["Where should you practice?", "איפה כדאי להתאמן?", ["In front of a mirror", "In the car", "At school", "Outside"], ["מול מראה", "במכונית", "בבית ספר", "בחוץ"], "נאמר 'in front of a mirror'."]],
    ),
    L(
      "Every morning, my grandmother calls me at seven just to say good morning. At first, I thought it was funny, because she never has anything to say. But on the day she did not call, I felt that something was missing. Now, on some mornings, I call her at seven, to say good morning too.",
      "בכל בוקר סבתא שלי מתקשרת אליי בשבע רק כדי להגיד בוקר טוב. בהתחלה חשבתי שזה מצחיק, כי אין לה אף פעם מה להגיד. אבל ביום שבו היא לא התקשרה, הרגשתי שמשהו חסר. עכשיו, בחלק מהבקרים, אני מתקשר אליה בשבע, כדי להגיד גם אני בוקר טוב.",
      [["When does the grandmother call?", "מתי סבתא מתקשרת?", ["At seven every morning", "At night", "On Sundays", "At noon"], ["בשבע כל בוקר", "בלילה", "בימי ראשון", "בצהריים"], "נאמר 'at seven just to say good morning'."], ["What does he do now?", "מה הוא עושה עכשיו?", ["Calls her too", "Visits her", "Writes to her", "Ignores her"], ["גם הוא מתקשר אליה", "מבקר אותה", "כותב לה", "מתעלם ממנה"], "נאמר 'I call her at seven'."]],
    ),
    L(
      "This is a story about a stone. A boy found a smooth stone on the beach and put it in his pocket. For years, whenever he was worried, he held it. When he grew old, he gave it to his grandson and said, \u201cIt does not do anything, but it listens very well.\u201d",
      "זה סיפור על אבן. ילד מצא אבן חלקה בחוף והכניס אותה לכיס. במשך שנים, בכל פעם שדאג, אחז בה. כשהזדקן, נתן אותה לנכדו ואמר, \u201cהיא לא עושה כלום, אבל היא מקשיבה מצוין.\u201d",
      [["Where did the boy find the stone?", "איפה הילד מצא את האבן?", ["On the beach", "In a garden", "In a river", "At school"], ["בחוף", "בגינה", "בנהר", "בבית ספר"], "נאמר 'on the beach'."], ["What did the old man say about it?", "מה הזקן אמר עליה?", ["It listens very well", "It brings luck", "It is expensive", "It is old"], ["היא מקשיבה מצוין", "היא מביאה מזל", "היא יקרה", "היא ישנה"], "נאמר 'it listens very well'."]],
    ),
    L(
      "My father was a man of few words, but every Friday he made pancakes for the whole family. It was his way of saying that he loved us. After he died, I tried to make his pancakes, and they were not the same. But the smell filled the kitchen, and for a moment, he was there.",
      "אבא שלי היה איש של מעט מילים, אבל בכל יום שישי הוא הכין פנקייקים לכל המשפחה. זו הייתה הדרך שלו להגיד שהוא אוהב אותנו. אחרי שמת ניסיתי להכין את הפנקייקים שלו, והם לא היו אותו דבר. אבל הריח מילא את המטבח, ולרגע הוא היה שם.",
      [["What did the father make every Friday?", "מה אבא הכין בכל יום שישי?", ["Pancakes", "Soup", "Bread", "Cake"], ["פנקייקים", "מרק", "לחם", "עוגה"], "נאמר 'every Friday he made pancakes'."], ["What did the smell do?", "מה הריח עשה?", ["It made it feel as if he were there", "It made him sad", "It made him hungry", "It made him sick"], ["זה הרגיש כאילו הוא שם", "זה עצב אותו", "הוא גרם לו להיות רעב", "זה גרם לו לחלות"], "נאמר 'for a moment, he was there'."]],
    ),
    L(
      "We have a tradition in my family: on New Year's Eve, each person writes a wish on a small piece of paper, and we put them all in a box. The next year, we open the box and read them aloud. Some wishes come true, and some make us laugh. It is the best part of our year.",
      "יש לנו מסורת במשפחה: בערב ראש השנה האזרחי כל אחד כותב משאלה על פיסת נייר קטנה, ואנחנו שמים את כולן בקופסה. בשנה הבאה אנחנו פותחים את הקופסה וקוראים בקול. חלק מהמשאלות מתגשמות, וחלק גורמות לנו לצחוק. זה החלק הכי טוב בשנה שלנו.",
      [["What do they write on paper?", "מה הם כותבים על הנייר?", ["A wish", "A name", "A date", "A joke"], ["משאלה", "שם", "תאריך", "בדיחה"], "נאמר 'writes a wish'."], ["When do they open the box?", "מתי הם פותחים את הקופסה?", ["The next year", "The same night", "In a month", "Never"], ["בשנה הבאה", "באותו לילה", "בעוד חודש", "אף פעם"], "נאמר 'The next year, we open the box'."]],
    ),
    L(
      "I once lived in a house with seven roommates. It was loud, messy and sometimes impossible. But on cold nights, we sat on the kitchen floor with one big pot of soup and talked until the early morning. I have lived in quiet apartments since then, and I miss that noise.",
      "פעם גרתי בבית עם שבעה שותפים. היה רועש, מבולגן ולפעמים בלתי אפשרי. אבל בלילות קרים ישבנו על רצפת המטבח עם סיר גדול אחד של מרק ודיברנו עד לפנות בוקר. מאז גרתי בדירות שקטות, ואני מתגעגע לרעש הזה.",
      [["How many roommates did he have?", "כמה שותפים היו לו?", ["Seven", "Two", "Ten", "One"], ["שבעה", "שניים", "עשרה", "אחד"], "נאמר 'seven roommates'."], ["What does he miss?", "למה הוא מתגעגע?", ["The noise", "The soup", "The silence", "The cold"], ["לרעש", "למרק", "לשקט", "לקור"], "נאמר 'I miss that noise'."]],
    ),
    L(
      "In my village, when a baby is born, the neighbors bring bread and salt to the house. Bread means that the child will never be hungry, and salt means that life will have taste. It is a small thing, but the new parents always cry when they receive the gifts.",
      "בכפר שלי, כשנולד תינוק, השכנים מביאים לחם ומלח לבית. לחם אומר שהילד לעולם לא יהיה רעב, ומלח אומר שלחיים יהיה טעם. זה דבר קטן, אבל ההורים החדשים תמיד בוכים כשהם מקבלים את המתנות.",
      [["What do neighbors bring?", "מה השכנים מביאים?", ["Bread and salt", "Flowers", "Toys", "Money"], ["לחם ומלח", "פרחים", "צעצועים", "כסף"], "נאמר 'bread and salt'."], ["What does the salt mean?", "מה המלח אומר?", ["Life will have taste", "The baby will be strong", "The house is safe", "Luck"], ["לחיים יהיה טעם", "התינוק יהיה חזק", "הבית בטוח", "מזל"], "נאמר 'salt means that life will have taste'."]],
    ),
    L(
      "I was nervous about meeting my girlfriend's parents. I bought flowers, and I practiced what to say. But when her father opened the door, he was wearing a funny apron and holding a spoon. We spent the evening in the kitchen, cooking together, and I forgot that I was nervous.",
      "הייתי לחוץ לקראת הפגישה עם ההורים של החברה שלי. קניתי פרחים ותרגלתי מה להגיד. אבל כשאבא שלה פתח את הדלת, הוא לבש סינר מצחיק והחזיק כף. בילינו את הערב במטבח, מבשלים ביחד, ושכחתי שהייתי לחוץ.",
      [["What was the father wearing?", "מה אבא לבש?", ["A funny apron", "A suit", "A hat", "A coat"], ["סינר מצחיק", "חליפה", "כובע", "מעיל"], "נאמר 'a funny apron'."], ["What did they do in the evening?", "מה הם עשו בערב?", ["Cooked together", "Watched TV", "Played cards", "Talked in the garden"], ["בישלו ביחד", "צפו בטלוויזיה", "שיחקו קלפים", "דיברו בגינה"], "נאמר 'cooking together'."]],
    ),
    L(
      "Our town has an old tradition: on the longest day of the year, everyone gathers on the hill to watch the sunset. There is no program, no speeches and no music. People just sit and watch. When the sun disappears, someone starts to clap, and soon the whole hill applauds the day.",
      "לעיר שלנו יש מסורת ישנה: ביום הארוך ביותר בשנה כולם מתכנסים על הגבעה לצפות בשקיעה. אין תוכנית, אין נאומים ואין מוזיקה. אנשים פשוט יושבים וצופים. כשהשמש נעלמת, מישהו מתחיל למחוא כפיים, ועד מהרה כל הגבעה מוחאת כפיים ליום.",
      [["When is the tradition?", "מתי המסורת?", ["On the longest day of the year", "On New Year's Day", "On a birthday", "In winter"], ["ביום הארוך ביותר בשנה", "ביום הראשון של השנה", "ביום הולדת", "בחורף"], "נאמר 'the longest day of the year'."], ["What happens when the sun disappears?", "מה קורה כשהשמש נעלמת?", ["People clap", "People leave", "Music starts", "People sing"], ["אנשים מוחאים כפיים", "אנשים עוזבים", "מוזיקה מתחילה", "אנשים שרים"], "נאמר 'someone starts to clap'."]],
    ),
    L(
      "In the afternoon, my daughter showed me a drawing of our family. In it, I was very tall and had a huge smile, and I held a balloon. I realized that this is how she sees me: big, happy and holding something light. I put the drawing on the wall of my office.",
      "אחר הצהריים הבת שלי הראתה לי ציור של המשפחה שלנו. בו הייתי גבוה מאוד ועם חיוך ענק, והחזקתי בלון. הבנתי שככה היא רואה אותי: גדול, שמח ואוחז במשהו קל. תליתי את הציור על הקיר במשרד שלי.",
      [["What did the daughter draw?", "מה הבת ציירה?", ["Their family", "A house", "A dog", "A tree"], ["את המשפחה שלהם", "בית", "כלב", "עץ"], "נאמר 'a drawing of our family'."], ["Where did he put the drawing?", "איפה הוא שם את הציור?", ["On the wall of his office", "In a drawer", "On the fridge", "In the car"], ["על הקיר במשרד", "במגירה", "על המקרר", "במכונית"], "נאמר 'on the wall of my office'."]],
    ),
    L(
      "I had to give a presentation to a hundred people, and my knees shook. Then I saw my mother in the front row, smiling and holding her bag on her knees like a schoolgirl. I forgot the numbers, but I remembered why I wanted to tell the story, and the words came.",
      "הייתי צריך להציג מצגת בפני מאה אנשים, והברכיים שלי רעדו. אז ראיתי את אמא שלי בשורה הראשונה, מחייכת ומחזיקה את התיק על הברכיים כמו תלמידה. שכחתי את המספרים, אבל זכרתי למה רציתי לספר את הסיפור, והמילים הגיעו.",
      [["How many people were there?", "כמה אנשים היו שם?", ["A hundred", "Ten", "A thousand", "Two"], ["מאה", "עשרה", "אלף", "שניים"], "נאמר 'a hundred people'."], ["Who did he see in the front row?", "את מי הוא ראה בשורה הראשונה?", ["His mother", "His wife", "His friend", "His boss"], ["את אמו", "את אשתו", "את חברו", "את הבוס שלו"], "נאמר 'my mother in the front row'."]],
    ),
    L(
      "I have a small notebook where I write one sentence every night about my day. Most of the sentences are boring: it rained, I ate soup. But when I read them after a year, I find that the boring days were the happiest, and I did not notice.",
      "יש לי מחברת קטנה שבה אני כותב כל לילה משפט אחד על היום שלי. רוב המשפטים משעממים: ירד גשם, אכלתי מרק. אבל כשאני קורא אותם אחרי שנה, אני מגלה שהימים המשעממים היו הכי שמחים, ולא שמתי לב.",
      [["How many sentences does he write each night?", "כמה משפטים הוא כותב בכל לילה?", ["One", "Ten", "Five", "None"], ["אחד", "עשרה", "חמישה", "אף משפט"], "נאמר 'one sentence every night'."], ["What does he find after a year?", "מה הוא מגלה אחרי שנה?", ["Boring days were the happiest", "He was sad", "He forgot", "He was tired"], ["הימים המשעממים היו השמחים ביותר", "הוא היה עצוב", "הוא שכח", "הוא היה עייף"], "נאמר 'the boring days were the happiest'."]],
    ),
    L(
      "The town library has started a new program: old people read stories to children every Saturday. The children listen with open mouths, and the old people feel useful. A boy of six said that he loves the stories, and that the readers smell like apples.",
      "ספריית העיר התחילה תוכנית חדשה: זקנים מקריאים סיפורים לילדים בכל שבת. הילדים מקשיבים בפה פתוח והזקנים מרגישים שימושיים. ילד בן שש אמר שהוא אוהב את הסיפורים ושהקוראים מריחים כמו תפוחים.",
      [["Who reads to the children?", "מי מקריא לילדים?", ["Old people", "Teachers", "Parents", "Students"], ["זקנים", "מורים", "הורים", "תלמידים"], "נאמר 'old people read stories to children'."], ["What did the boy say about the readers?", "מה הילד אמר על הקוראים?", ["They smell like apples", "They are tall", "They are funny", "They are slow"], ["הם מריחים כמו תפוחים", "הם גבוהים", "הם מצחיקים", "הם איטיים"], "נאמר 'smell like apples'."]],
    ),
    L(
      "My sister lives abroad, and we talk every Sunday by video. We do not have much news to share, but we cook the same dish at the same time, each in her own kitchen, and eat together on the screen. It is the closest we can be, and it is almost enough.",
      "אחותי גרה בחו״ל, ואנחנו מדברות כל יום ראשון בוידאו. אין לנו הרבה חדשות לשתף, אבל אנחנו מבשלות את אותה מנה באותו זמן, כל אחת במטבח שלה, ואוכלות יחד על המסך. זה הכי קרוב שאנחנו יכולות להיות, וזה כמעט מספיק.",
      [["When do they talk?", "מתי הן מדברות?", ["Every Sunday", "Every day", "Once a year", "Every month"], ["כל יום ראשון", "כל יום", "פעם בשנה", "כל חודש"], "נאמר 'every Sunday by video'."], ["What do they do together?", "מה הן עושות יחד?", ["Cook the same dish", "Play games", "Watch movies", "Study"], ["מבשלות את אותה מנה", "משחקות משחקים", "צופות בסרטים", "לומדות"], "נאמר 'cook the same dish at the same time'."]],
    ),
    L(
      "On the morning of my exam, my grandmother put a coin in my shoe for luck. I laughed, but I walked to school feeling its small weight with every step. During the exam, when I could not remember an answer, I thought of the coin, and I smiled. I think that smile helped me more than the luck.",
      "בבוקר הבחינה שלי סבתא שמה מטבע בנעל שלי למזל. צחקתי, אבל הלכתי לבית הספר מרגיש את המשקל הקטן שלו בכל צעד. במהלך הבחינה, כשלא זכרתי תשובה, חשבתי על המטבע וחייכתי. אני חושב שהחיוך הזה עזר לי יותר מהמזל.",
      [["Where did the grandmother put the coin?", "איפה סבתא שמה את המטבע?", ["In his shoe", "In his pocket", "In his bag", "In his hand"], ["בנעל שלו", "בכיס שלו", "בתיק שלו", "בידו"], "נאמר 'a coin in my shoe'."], ["What helped him more than luck?", "מה עזר לו יותר מהמזל?", ["His smile", "His teacher", "His notes", "His friend"], ["החיוך שלו", "המורה שלו", "הפתקים שלו", "חברו"], "נאמר 'that smile helped me more than the luck'."]],
    ),
    L(
      "A man in our town plays the same song on his accordion every evening at the bus stop. People throw him coins, but I think he does not play for the money. One evening, it was raining, and he was not there. The whole stop was strangely quiet, and I understood how much I needed his song.",
      "אדם בעיר שלנו מנגן את אותו שיר באקורדיון בכל ערב בתחנת האוטובוס. אנשים זורקים לו מטבעות, אבל אני חושב שהוא לא מנגן בשביל הכסף. ערב אחד ירד גשם והוא לא היה שם. כל התחנה הייתה שקטה באופן מוזר, והבנתי כמה הייתי צריך את השיר שלו.",
      [["Where does the man play?", "איפה האיש מנגן?", ["At the bus stop", "In a cafe", "In the park", "At the station"], ["בתחנת האוטובוס", "בבית קפה", "בפארק", "בתחנת הרכבת"], "נאמר 'at the bus stop'."], ["What happened on the rainy evening?", "מה קרה בערב הגשום?", ["He was not there", "He played louder", "He stopped", "He cried"], ["הוא לא היה שם", "הוא ניגן חזק יותר", "הוא הפסיק", "הוא בכה"], "נאמר 'he was not there'."]],
    ),
    L(
      "I once spent a whole summer without speaking to anyone. I was working on a farm far from the village, and my only company was a dog. At first, I was lonely, but then I started to enjoy my own thoughts. When I returned, I spoke less, but I listened more.",
      "פעם ביליתי קיץ שלם בלי לדבר עם אף אחד. עבדתי בחווה רחוקה מהכפר, והחברה היחידה שלי הייתה כלב. בהתחלה הייתי בודד, אבל אז התחלתי ליהנות מהמחשבות שלי. כשחזרתי, דיברתי פחות, אבל הקשבתי יותר.",
      [["Who was his only company?", "מי הייתה החברה היחידה שלו?", ["A dog", "A cat", "A horse", "A farmer"], ["כלב", "חתול", "סוס", "חקלאי"], "נאמר 'my only company was a dog'."], ["How did he change?", "איך הוא השתנה?", ["He spoke less but listened more", "He spoke more", "He became shy", "He left"], ["הוא דיבר פחות אבל הקשיב יותר", "הוא דיבר יותר", "הוא נעשה ביישן", "הוא עזב"], "נאמר 'spoke less, but I listened more'."]],
    ),
    L(
      "Two friends were walking in the desert when they began to argue, and one of them hit the other. The injured friend wrote in the sand: today my best friend hit me. They continued to walk, and later, when he fell into a river, his friend saved him. He then wrote on a rock: today my best friend saved my life.",
      "שני חברים הלכו במדבר כשהתחילו להתווכח, ואחד מהם הכה את השני. החבר הפצוע כתב בחול: היום החבר הכי טוב שלי הכה אותי. הם המשיכו ללכת, ומאוחר יותר, כשהוא נפל לנהר, חברו הציל אותו. אז הוא כתב על סלע: היום החבר הכי טוב שלי הציל את חיי.",
      [["Where did he write about the hit?", "איפה הוא כתב על המכה?", ["In the sand", "On a rock", "On paper", "On a tree"], ["בחול", "על סלע", "על נייר", "על עץ"], "נאמר 'wrote in the sand'."], ["Why did he write on a rock later?", "למה הוא כתב על סלע אחר כך?", ["To keep the good memory", "It was cold", "He had no sand", "To hide it"], ["כדי לשמור את הזיכרון הטוב", "היה קר", "לא היה לו חול", "כדי להסתיר"], "נאמר 'on a rock: today my best friend saved my life'."]],
    ),
    L(
      "Our family has a rule at dinner: everyone must tell one good thing that happened that day. Sometimes the answer is small, like finding a coin or seeing a rainbow. But the rule makes us look for good things all day long, and we go to bed with a lighter heart.",
      "במשפחה שלנו יש כלל בארוחת הערב: כל אחד חייב לספר דבר טוב אחד שקרה באותו יום. לפעמים התשובה קטנה, כמו למצוא מטבע או לראות קשת. אבל הכלל גורם לנו לחפש דברים טובים כל היום, ואנחנו הולכים לישון בלב קל יותר.",
      [["What must everyone tell at dinner?", "מה כל אחד חייב לספר בארוחה?", ["One good thing from the day", "A joke", "A story", "A secret"], ["דבר טוב אחד מהיום", "בדיחה", "סיפור", "סוד"], "נאמר 'one good thing that happened that day'."], ["What does the rule make them do?", "מה הכלל גורם להם לעשות?", ["Look for good things all day", "Eat faster", "Talk less", "Cook more"], ["לחפש דברים טובים כל היום", "לאכול מהר יותר", "לדבר פחות", "לבשל יותר"], "נאמר 'look for good things all day long'."]],
    ),
    L(
      "I was always late, and my friends gave up on me. Last year I made a small change: I set my watch ten minutes ahead. I know that it is a trick and that my brain knows it too, but somehow it works. I arrive on time, and my friends are slowly beginning to trust me again.",
      "תמיד איחרתי, והחברים שלי ויתרו עליי. בשנה שעברה עשיתי שינוי קטן: כיוונתי את השעון עשר דקות קדימה. אני יודע שזה תרגיל ושהמוח שלי יודע גם, אבל איכשהו זה עובד. אני מגיע בזמן, והחברים שלי מתחילים לסמוך עליי שוב לאט לאט.",
      [["What was his problem?", "מה הייתה הבעיה שלו?", ["He was always late", "He forgot names", "He was shy", "He talked too much"], ["הוא תמיד איחר", "הוא שכח שמות", "הוא היה ביישן", "הוא דיבר יותר מדי"], "נאמר 'I was always late'."], ["What trick did he use?", "באיזה תרגיל הוא השתמש?", ["Set his watch ten minutes ahead", "Used an alarm", "Left earlier", "Took a taxi"], ["כיוון את השעון עשר דקות קדימה", "השתמש בשעון מעורר", "יצא מוקדם יותר", "לקח מונית"], "נאמר 'set my watch ten minutes ahead'."]],
    ),
    L(
      "My grandfather had a small blue notebook where he wrote the name of every person who helped him in life. After he died, we found it with more than three hundred names. Among them were the baker, the neighbor and a stranger who once gave him a ride. Now we read it on his birthday.",
      "לסבא שלי הייתה מחברת כחולה קטנה שבה כתב את שמו של כל אדם שעזר לו בחיים. אחרי שמת מצאנו אותה עם יותר משלוש מאות שמות. ביניהם היו האופה, השכן וזר שפעם הסיע אותו. עכשיו אנחנו קוראים אותה ביום ההולדת שלו.",
      [["What did he write in the notebook?", "מה הוא כתב במחברת?", ["Names of people who helped him", "His plans", "Recipes", "Jokes"], ["שמות של אנשים שעזרו לו", "תוכניות", "מתכונים", "בדיחות"], "נאמר 'the name of every person who helped him'."], ["When do they read it?", "מתי הם קוראים אותה?", ["On his birthday", "Every night", "On New Year's Day", "Never"], ["ביום ההולדת שלו", "כל לילה", "ביום הראשון של השנה", "אף פעם"], "נאמר 'on his birthday'."]],
    ),
    L(
      "I have started to cook for my neighbor, who is old and lives alone. At first, I brought her soup once a week. Now she waits for me at the door, and we eat together. She tells me about her youth, and I tell her about my work. Both of us, I think, were more alone than we knew.",
      "התחלתי לבשל עבור השכנה שלי, שהיא זקנה וגרה לבד. בהתחלה הבאתי לה מרק פעם בשבוע. עכשיו היא מחכה לי בדלת, ואנחנו אוכלים יחד. היא מספרת לי על נעוריה, ואני מספר לה על העבודה שלי. שנינו, אני חושב, היינו בודדים יותר ממה שידענו.",
      [["Who does he cook for?", "בשביל מי הוא מבשל?", ["An old neighbor", "His mother", "A friend", "A child"], ["שכנה זקנה", "אמו", "חבר", "ילד"], "נאמר 'for my neighbor, who is old'."], ["What do they do together now?", "מה הם עושים יחד עכשיו?", ["Eat and talk", "Watch TV", "Walk", "Play cards"], ["אוכלים ומדברים", "צופים בטלוויזיה", "הולכים", "משחקים קלפים"], "נאמר 'we eat together'."]],
    ),
    L(
      "When I finished my degree, I thought that learning was over. But a year later, I started to learn the guitar, then Spanish, and then to bake bread. I realized that the end of school is not the end of learning, only the end of someone telling you what to learn.",
      "כשסיימתי את התואר חשבתי שהלמידה נגמרה. אבל שנה אחר כך התחלתי ללמוד גיטרה, אחר כך ספרדית ואחר כך לאפות לחם. הבנתי שסוף בית הספר אינו סוף הלמידה, אלא רק הסוף של התקופה שבה מישהו אומר לך מה ללמוד.",
      [["What did he start learning?", "מה הוא התחיל ללמוד?", ["Guitar, Spanish and baking", "Law", "Medicine", "Painting"], ["גיטרה, ספרדית ואפייה", "משפטים", "רפואה", "ציור"], "נאמר 'the guitar, then Spanish, and then to bake bread'."], ["What did he realize?", "מה הוא הבין?", ["The end of school is not the end of learning", "Learning is hard", "School is useless", "He knew everything"], ["סוף בית הספר אינו סוף הלמידה", "ללמוד קשה", "בית ספר חסר תועלת", "הוא ידע הכול"], "נאמר 'not the end of learning'."]],
    ),
    L(
      "There was a boy in my class who always drew on his desk, and the teacher always punished him. Years later, I saw his name on a poster for an art show in the city. I went, and in the first room, there was a huge painting of a school desk covered in tiny drawings. I stood there for a long time.",
      "היה בכיתה שלי ילד שתמיד צייר על השולחן, והמורה תמיד העניש אותו. שנים אחר כך ראיתי את שמו על כרזה של תערוכת אמנות בעיר. הלכתי, ובחדר הראשון היה ציור ענק של שולחן בית ספר מכוסה בציורים זעירים. עמדתי שם זמן רב.",
      [["What did the boy do at school?", "מה הילד עשה בבית הספר?", ["Drew on his desk", "Slept", "Talked", "Ran"], ["צייר על השולחן", "ישן", "דיבר", "רץ"], "נאמר 'always drew on his desk'."], ["What did the speaker see at the art show?", "מה הדובר ראה בתערוכה?", ["A painting of a school desk", "A portrait", "A garden", "A boat"], ["ציור של שולחן בית ספר", "דיוקן", "גינה", "סירה"], "נאמר 'a huge painting of a school desk'."]],
    ),
    L(
      "Last week my friend and I walked for hours in the rain without talking much. Neither of us was in a good mood. In the end, we stopped at a small cafe, ordered hot chocolate and laughed for no reason. Sometimes friendship is only the ability to be quiet together.",
      "בשבוע שעבר חבר שלי ואני הלכנו שעות בגשם בלי לדבר הרבה. אף אחד מאיתנו לא היה במצב רוח טוב. בסוף עצרנו בבית קפה קטן, הזמנו שוקו חם וצחקנו בלי סיבה. לפעמים ידידות היא רק היכולת להיות בשקט ביחד.",
      [["What did they do for hours?", "מה הם עשו שעות?", ["Walked in the rain", "Sat at home", "Shopped", "Studied"], ["הלכו בגשם", "ישבו בבית", "עשו קניות", "למדו"], "נאמר 'walked for hours in the rain'."], ["What is friendship, according to the speaker?", "מהי ידידות, לפי הדובר?", ["The ability to be quiet together", "Talking all day", "Giving gifts", "Never arguing"], ["היכולת להיות בשקט ביחד", "לדבר כל היום", "לתת מתנות", "לעולם לא להתווכח"], "נאמר 'the ability to be quiet together'."]],
    ),
  ],
};
