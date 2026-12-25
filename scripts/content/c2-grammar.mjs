// The C2 grammar syllabus: one lesson per learning day, five a week.
//
// It follows the A1 … C1 syllabi (a1-grammar.mjs … c1-grammar.mjs) in shape and rules.
// The app shows `lessons[courseDay]` (see src/utils/course.ts), so lesson N here is what
// a C2 learner meets on their Nth finished day. Every learner-visible English word is a
// card word of A1 … C2 or a starter word (`node scripts/check-curated.mjs C2 --lessons`
// checks it), so each lesson can be shown in order.
//
// Each lesson: a Hebrew explanation with English examples, then 3 questions.
// The 24 weekly foci are listed below, and every week has its five lessons: 120 days,
// the whole C2 course.

const gap = (sentence, options, correctIndex, explanation) => ({
  question: sentence,
  questionHe: `השלימו: ${sentence}`,
  options,
  optionsHe: options,
  correctIndex,
  explanation,
});
const pick = (question, questionHe, options, correctIndex, explanation) => ({
  question,
  questionHe,
  options,
  optionsHe: options,
  correctIndex,
  explanation,
});
const lesson = (title, explanation, questions) => ({ title, explanation, questions });

/** The 24 weekly foci, in teaching order (24 weeks of five lessons: 120 days). */
export const C2_GRAMMAR_WEEKS = [
  { week: 1, title: "Review: tenses, aspect and time", titleHe: "חזרה: זמנים, היבטים וזמן" },
  { week: 2, title: "Review: conditionals and inversion", titleHe: "חזרה: תנאים והיפוך" },
  { week: 3, title: "Hypothetical meaning and mixed conditionals", titleHe: "משמעות היפותטית ותנאים מעורבים" },
  { week: 4, title: "The subjunctive and fine points of modals", titleHe: "subjunctive וניואנסים של מודלים" },
  { week: 5, title: "Cleft and pseudo-cleft sentences", titleHe: "משפטי הדגשה" },
  { week: 6, title: "Fronting and information structure", titleHe: "הקדמה ומבנה מידע" },
  { week: 7, title: "Complex passives and causatives", titleHe: "סביל מורכב וסיבתיות" },
  { week: 8, title: "Participle and absolute constructions", titleHe: "משפטי participle ומשפטים מוחלטים" },
  { week: 9, title: "Nominalization and abstract nouns", titleHe: "הפיכה לשם עצם ושמות מופשטים" },
  { week: 10, title: "Complex noun phrases", titleHe: "צירופי שם מורכבים" },
  { week: 11, title: "Stance and hedging in formal writing", titleHe: "עמדה וריכוך בכתיבה רשמית" },
  { week: 12, title: "Cohesion and discourse markers", titleHe: "לכידות ומילות קישור" },
  { week: 13, title: "Concession, contrast and paradox", titleHe: "וויתור, ניגוד ופרדוקס" },
  { week: 14, title: "Cause, consequence and proviso", titleHe: "סיבה, תוצאה ותנאי" },
  { week: 15, title: "Ellipsis and substitution", titleHe: "השמטה והחלפה" },
  { week: 16, title: "Reporting and attribution", titleHe: "דיווח וייחוס" },
  { week: 17, title: "Idioms and proverbs", titleHe: "ניבים ופתגמים" },
  { week: 18, title: "Collocations and fixed phrases", titleHe: "צירופים וביטויים קבועים" },
  { week: 19, title: "Phrasal and prepositional verbs", titleHe: "פעלים עם מילית" },
  { week: 20, title: "Word formation and word origins", titleHe: "בניית מילים ומקורות" },
  { week: 21, title: "Register and tone", titleHe: "משלב וטון" },
  { week: 22, title: "Rhetoric: emphasis, irony and understatement", titleHe: "רטוריקה: הדגשה, אירוניה והמעטה" },
  { week: 23, title: "Style and punctuation", titleHe: "סגנון ופיסוק" },
  { week: 24, title: "Final review", titleHe: "חזרה סופית" },
];

export const C2_GRAMMAR = [
  // --- Week 1: review of tenses, aspect and time ------------------------------
  lesson(
    "Present tenses for narrative and commentary (הווה בסיפור ובפרשנות)",
    "הווה פשוט משמש גם לסיפור חי ולכותרות: The minister resigns after a scandal. הווה ממושך מוסיף ביקורת או זמניות: She is always complaining. הווה מושלם מציג תוצאה שחשובה עכשיו: The market has collapsed.",
    [
      gap("In the novel, the hero ___ the city in the morning and never returns.", ["leaves", "left", "has left", "is leaving"], 0, "הווה סיפורי בסקירת ספר: הווה פשוט."),
      gap("She ___ always telling us what to do!", ["is", "does", "has", "be"], 0, "is always telling: ביקורת בהווה ממושך."),
      gap("Prices ___ so sharply that many families can't cope.", ["have increased", "had increased", "increase", "were increasing"], 0, "תוצאה שחשובה עכשיו: הווה מושלם."),
    ],
  ),
  lesson(
    "Past tenses: sequence and background (עבר: רצף ורקע)",
    "עבר פשוט מקדם את הסיפור, עבר ממושך נותן רקע, ועבר מושלם מראה מה קדם: When I arrived, the meeting had already begun. עבר מושלם ממושך מדגיש משך לפני אירוע: She had been waiting for hours.",
    [
      gap("When I arrived, the meeting ___ already begun.", ["had", "has", "was", "did"], 0, "פעולה שקדמה לעבר: had begun."),
      gap("She ___ for hours when the doctor finally called her.", ["had been waiting", "waited", "has waited", "was wait"], 0, "משך לפני אירוע בעבר: עבר מושלם ממושך."),
      gap("It ___ hard, so we stayed inside.", ["was raining", "rain", "has rained", "rains"], 0, "רקע: עבר ממושך."),
    ],
  ),
  lesson(
    "Future forms and the future in the past (עתיד ועתיד בעבר)",
    "will מבטא החלטה או חיזוי, going to מבטא כוונה או סימן, והווה ממושך מבטא תוכנית: We are meeting at six. will have + הצורה השלישית מבטא עתיד מושלם: By June, I will have finished. עתיד בעבר: He said he would help.",
    [
      gap("By June, I ___ the whole course.", ["will have finished", "have finished", "finish", "am finishing"], 0, "עד זמן בעתיד: עתיד מושלם."),
      gap("He said he ___ help us the next day.", ["would", "will", "has", "can"], 0, "עתיד בעבר: would."),
      gap("Look at those clouds! It ___ rain.", ["is going to", "will to", "going to", "shall to"], 0, "סימן ברור עכשיו: going to."),
    ],
  ),
  lesson(
    "Time expressions and adverbials (ביטויי זמן)",
    "for מציין משך (for two years), since מציין נקודת התחלה (since 2010), by מציין מועד אחרון (by Friday), until מציין עד מתי (until Friday). during לפני שם עצם, while לפני משפט: during the night, while we were away.",
    [
      gap("I have worked here ___ 2015.", ["since", "for", "during", "by"], 0, "since עם נקודת התחלה."),
      gap("Please send the report ___ Friday at the latest.", ["by", "until", "for", "during"], 0, "מועד אחרון: by."),
      gap("Someone broke in ___ we were away.", ["while", "during", "for", "since"], 0, "while מחבר שני משפטים."),
    ],
  ),
  lesson(
    "Review: aspect in context (חזרה: היבטים)",
    "חזרה: הבחירה בין פשוט, ממושך ומושלם תלויה במה שרוצים להדגיש: אירוע, תהליך או תוצאה. I have been reading the book (תהליך) לעומת I have read the book (תוצאה).",
    [
      gap("I ___ the book, so I can tell you the ending.", ["have read", "have been reading", "am reading", "had read"], 0, "תוצאה: הווה מושלם."),
      gap("My eyes hurt because I ___ at the screen all day.", ["have been looking", "was look", "looking", "had look"], 0, "הסבר למצב עכשווי: מושלם ממושך."),
      gap("This time next week, we ___ on the beach.", ["will be relaxing", "will relaxing", "relax", "have relaxed"], 0, "פעולה שתתרחש בזמן מסוים: עתיד ממושך."),
    ],
  ),
  // --- Week 2: review of conditionals and inversion ---------------------------
  lesson(
    "Real and unreal conditionals (תנאי אמיתי ולא אמיתי)",
    "if + הווה, will: תנאי אמיתי. if + עבר, would: תנאי דמיוני בהווה. if + עבר מושלם, would have: תנאי דמיוני בעבר. If I had known, I would have told you.",
    [
      gap("If I had known, I ___ you.", ["would have told", "would tell", "will tell", "told"], 0, "תנאי בעבר: would have + הצורה השלישית"),
      gap("If she ___ more time, she would learn a new language.", ["had", "has", "would have", "will have"], 0, "תנאי דמיוני בהווה: עבר."),
      gap("If it rains, we ___ the picnic.", ["will cancel", "would cancel", "canceled", "had canceled"], 0, "תנאי אמיתי: will."),
    ],
  ),
  lesson(
    "Alternatives to if (תחליפים ל-if)",
    "unless פירושו if not. provided / providing that ו-as long as מציינים תנאי: You may go provided that you finish the work. suppose ו-supposing פותחים משערים: Suppose he refuses?",
    [
      gap("You may leave early ___ you finish the work.", ["provided that", "unless", "despite", "whereas"], 0, "תנאי מותר: provided that."),
      gap("We will not go ___ it stops raining.", ["unless", "provided", "until if", "as long"], 0, "unless = if not."),
      gap("___ he refuses to help, what then?", ["Suppose", "Despite", "Unless", "While"], 0, "suppose פותח השערה."),
    ],
  ),
  lesson(
    "Inversion with negative adverbials (היפוך אחרי מילים שליליות)",
    "מילים שליליות בתחילת משפט גוררות היפוך של עוזר ונושא: Never have I seen such courage. Rarely does he complain. Not only did she win, but she also broke the record. No sooner had we left than it began to rain.",
    [
      gap("Never ___ such courage.", ["have I seen", "I have seen", "I seen", "had seen I"], 0, "Never בתחילת משפט: היפוך."),
      gap("No sooner had we left ___ it began to rain.", ["than", "when", "then", "that"], 0, "No sooner ... than."),
      gap("Rarely ___ he complain about his work.", ["does", "do", "is", "has"], 0, "Rarely + does + נושא."),
    ],
  ),
  lesson(
    "Inversion in conditions (היפוך בתנאים)",
    "בכתיבה רשמית מחליפים if בהיפוך: Had I known, I would have called. Should you need help, ask me. Were she here, she would agree. כך אין צורך ב-if.",
    [
      gap("___ I known, I would have called.", ["Had", "If had", "Have", "Would"], 0, "Had I known = If I had known."),
      gap("___ you need any help, please ask me.", ["Should", "Would", "Do", "Might"], 0, "Should you need = If you need."),
      gap("___ she here, she would agree.", ["Were", "Is", "Had", "Be"], 0, "Were she here = If she were here."),
    ],
  ),
  lesson(
    "Inversion with so, such and only (היפוך עם so, such ו-only)",
    "Only after / only when / only then גוררים היפוך: Only then did I understand. So + תואר בתחילת משפט: So tired was she that she fell asleep. Such was the noise that nobody could think.",
    [
      gap("Only then ___ I understand the problem.", ["did", "am", "was", "had"], 0, "Only then + did + נושא."),
      gap("So tired ___ she that she fell asleep.", ["was", "is", "has", "did"], 0, "So + תואר + was + נושא."),
      gap("___ was the noise that nobody could think.", ["Such", "So", "Very", "Much"], 0, "Such was ... that."),
    ],
  ),
  // --- Week 3: hypothetical meaning and mixed conditionals --------------------
  lesson(
    "Mixed conditionals (תנאים מעורבים)",
    "מערבבים זמנים: סיבה בעבר ותוצאה בהווה: If I had studied law, I would be a judge now. סיבה בהווה ותוצאה בעבר: If she were braver, she would have spoken up.",
    [
      gap("If I had studied law, I ___ a judge now.", ["would be", "would have been", "will be", "was"], 0, "תוצאה בהווה: would be."),
      gap("If she were braver, she ___ spoken up.", ["would have", "would", "will have", "had"], 0, "תוצאה בעבר: would have + הצורה השלישית"),
      gap("If we had left earlier, we ___ there now.", ["would be", "were", "are", "had been"], 0, "תנאי מעורב."),
    ],
  ),
  lesson(
    "Wish and if only (משאלות)",
    "wish + עבר = משאלה על הווה: I wish I knew. wish + עבר מושלם = חרטה על העבר: I wish I had listened. wish + would = תסכול מהתנהגות: I wish he would stop. If only חזק יותר.",
    [
      gap("I wish I ___ the answer now.", ["knew", "know", "had known", "would know"], 0, "משאלה על הווה: עבר."),
      gap("I wish I ___ to my teacher then.", ["had listened", "listened", "would listen", "listen"], 0, "חרטה על העבר: עבר מושלם."),
      gap("I wish he ___ making that noise.", ["would stop", "stopping", "will stop", "stops"], 0, "תסכול: wish + would."),
    ],
  ),
  lesson(
    "As if, as though and it's time (כאילו ו-it's time)",
    "as if / as though + עבר מבטא דמיון לא אמיתי: He talks as if he owned the place. It's time + עבר: It's time we left. would rather + עבר: I would rather you stayed.",
    [
      gap("He talks as if he ___ the place.", ["owned", "owning", "has owned", "will own"], 0, "דמיון לא אמיתי: עבר."),
      gap("It's time we ___.", ["left", "leaving", "will leave", "have left"], 0, "It's time + עבר."),
      gap("I would rather you ___ here.", ["stayed", "stay to", "will stay", "staying"], 0, "would rather + עבר."),
    ],
  ),
  lesson(
    "Conditionals without if: otherwise, or else, but for (תנאי בלי if)",
    "otherwise ו-or else מציינים מה יקרה אחרת: Leave now, otherwise you will miss the train. but for + שם עצם: But for your help, we would have failed. without: Without water, we could not live.",
    [
      gap("Leave now, ___ you will miss the train.", ["otherwise", "unless", "provided", "whereas"], 0, "otherwise = אחרת."),
      gap("But ___ your help, we would have failed.", ["for", "of", "with", "by"], 0, "But for + שם עצם."),
      gap("___ water, we could not live.", ["Without", "Unless", "Despite", "Having"], 0, "Without = אילולא."),
    ],
  ),
  lesson(
    "Review: hypothetical meaning (חזרה: משמעות היפותטית)",
    "חזרה: תנאי, wish, as if והיפוך. כל המבנים מזיזים את הזמן צעד אחורה כדי לבטא משהו לא אמיתי או לא קרה.",
    [
      gap("If only I ___ more time yesterday.", ["had had", "have", "would have", "had"], 0, "חרטה: עבר מושלם."),
      gap("___ it not for the rain, we would have gone.", ["Were", "Was", "Had", "Should"], 0, "Were it not for = אילולא."),
      gap("She acts as though she ___ everything.", ["knew", "will know", "knows to", "is knowing"], 0, "as though + עבר."),
    ],
  ),
  // --- Week 4: the subjunctive and fine points of modals ----------------------
  lesson(
    "The formal subjunctive (subjunctive רשמי)",
    "אחרי פעלים כמו insist, demand, recommend, suggest משתמשים בצורת הבסיס: He insisted that she attend. It is essential that every student be present. אין s בגוף שלישי.",
    [
      gap("He insisted that she ___ the meeting.", ["attend", "to attend", "attending", "will attends"], 0, "subjunctive: צורת הבסיס."),
      gap("It is essential that every student ___ present.", ["be", "being", "are", "was"], 0, "be אחרי essential that."),
      gap("They demanded that the minister ___.", ["resign", "resigns", "resigned", "to resign"], 0, "demand that + צורת בסיס."),
    ],
  ),
  lesson(
    "Should in formal English (should רשמי)",
    "should יכול להחליף את צורת הבסיס: They insisted that he should leave. should אחרי הפתעה: I am surprised that she should say that. in case ... should: Take an umbrella in case it should rain.",
    [
      gap("They insisted that he ___ leave.", ["should", "would to", "shall to", "must to"], 0, "insisted that + should."),
      gap("I am surprised that she ___ say such a thing.", ["should", "will", "has", "does"], 0, "הפתעה: should."),
      gap("Take a coat in case it ___ get cold.", ["should", "shall", "has", "is"], 0, "in case it should."),
    ],
  ),
  lesson(
    "Modals of deduction and the past (מודלים של הסקה)",
    "must have + הצורה השלישית = בטוח שקרה: He must have forgotten. can't have + הצורה השלישית = בטוח שלא קרה: She can't have left. might have + הצורה השלישית = אולי קרה: They might have missed the bus.",
    [
      gap("He is not here; he ___ forgotten.", ["must have", "must", "should", "can"], 0, "הסקה בטוחה על העבר: must have."),
      gap("She ___ have left; her coat is still here.", ["can't", "doesn't", "hasn't", "isn't"], 0, "בטוח שלא: can't have."),
      gap("They ___ have missed the bus; I am not sure.", ["might", "must", "will", "shall"], 0, "ספק: might have."),
    ],
  ),
  lesson(
    "Modals of criticism and regret (מודלים של ביקורת וחרטה)",
    "should have + הצורה השלישית = היה צריך אבל לא: You should have called. needn't have + הצורה השלישית = עשית בלי צורך: You needn't have waited. ought to have = should have. could have = הייתה אפשרות.",
    [
      gap("I was so worried! You ___ have called me earlier.", ["should", "needn't", "might to", "can"], 0, "ביקורת: should have."),
      gap("You ___ have waited; the shop was open.", ["needn't", "mustn't", "wouldn't", "haven't"], 0, "בלי צורך: needn't have."),
      gap("We ___ have won, but we made a mistake.", ["could", "must", "need", "ought"], 0, "הייתה אפשרות: could have."),
    ],
  ),
  lesson(
    "Review: modals and formal structures (חזרה: מודלים)",
    "חזרה: מודלים של הסקה, ביקורת, צורת הבסיס הרשמית ו-should. בחרו מודל לפי מידת הוודאות ולפי היחס שלכם למעשה.",
    [
      gap("It ___ be true; nobody could do that.", ["can't", "must", "should", "may to"], 0, "בטוח שלא נכון: can't."),
      gap("The board recommended that he ___ his post.", ["leave", "leaves", "left", "leaving"], 0, "צורת בסיס אחרי recommend."),
      gap("She ___ have told us; now it is too late.", ["should", "might to", "can", "will"], 0, "ביקורת על העבר."),
    ],
  ),
  // --- Week 5: cleft and pseudo-cleft sentences --------------------------------
  lesson(
    "It-clefts (משפטי it להדגשה)",
    "משפט it מדגיש חלק מהמשפט: It was my sister who found the answer. It is the cost that worries me. אחרי who או that בא שאר המשפט, והפועל מתאים לחלק המודגש.",
    [
      gap("It was my sister ___ found the answer.", ["who", "whom", "which", "what"], 0, "מדגישים אדם: who."),
      gap("It is the cost ___ worries me, not the time.", ["that", "who", "what", "whose"], 0, "מדגישים דבר: that."),
      gap("It was not until midnight ___ we arrived.", ["that", "when", "then", "who"], 0, "It was not until ... that."),
    ],
  ),
  lesson(
    "Wh-clefts (משפטי what להדגשה)",
    "משפט what מציג את המידע החשוב בסוף: What I need is a rest. What surprised me was her calm. All I want is peace. The thing that annoys me is the delay.",
    [
      gap("___ I need is a long rest.", ["What", "That", "Which", "Who"], 0, "What I need is ..."),
      gap("___ surprised me was her calm.", ["What", "That", "It", "Which"], 0, "What surprised me was ..."),
      gap("All I want ___ peace and quiet.", ["is", "are", "be", "being"], 0, "All I want is ..."),
    ],
  ),
  lesson(
    "Reversed emphasis and there (הדגשה הפוכה ו-there)",
    "אפשר להפוך: A rest is what I need. אפשר גם עם there: There is a man who wants to see you. מבנה נוסף: The reason I left is that I was tired.",
    [
      gap("A rest is ___ I need.", ["what", "that", "who", "which"], 0, "הפוך: X is what ..."),
      gap("The reason I left ___ that I was tired.", ["is", "has", "does", "can"], 0, "The reason ... is that ..."),
      gap("There is a man ___ wants to see you.", ["who", "whom", "what", "whose"], 0, "there + שם + who."),
    ],
  ),
  lesson(
    "Emphasis with do and other devices (הדגשה עם do)",
    "do מדגיש פועל חיובי: I do like it! She did warn us. הדגשה אחרת: the very, on earth, at all: What on earth is that? That is the very thing I wanted. I have no money at all.",
    [
      gap("I ___ like your plan; I just have doubts.", ["do", "am", "have", "did to"], 0, "do מדגיש."),
      gap("What ___ earth are you doing?", ["on", "in", "at", "by"], 0, "What on earth ...?"),
      gap("That is the ___ thing I wanted.", ["very", "much", "so", "too"], 0, "the very thing."),
    ],
  ),
  lesson(
    "Review: cleft sentences (חזרה: משפטי הדגשה)",
    "חזרה: it, what, הדגשה הפוכה ו-do. כל אחד מדגיש חלק אחר: אדם, תוצאה, סיבה או פועל. בחרו לפי מה שחשוב.",
    [
      gap("It was in March ___ we met.", ["that", "who", "what", "then"], 0, "it-cleft על זמן."),
      gap("What we need ___ more time.", ["is", "are", "has", "do"], 0, "What we need is ..."),
      gap("She ___ tell me about it, but I forgot.", ["did", "was", "had", "does"], 0, "did מדגיש עבר."),
    ],
  ),
  // --- Week 6: fronting and information structure ------------------------------
  lesson(
    "Fronting for focus (הקדמה להדגשה)",
    "מקדימים חלק כדי להדגיש או לקשר: Strange as it may seem, he won. Most important of all is honesty. Gone are the days when we could relax.",
    [
      gap("___ as it may seem, he won.", ["Strange", "Strangely", "Stranger", "Strangest"], 0, "תואר + as + it may seem."),
      gap("Most important of all ___ honesty.", ["is", "are", "be", "being"], 0, "הקדמה של הנשוא."),
      gap("Gone ___ the days when we could relax.", ["are", "is", "were to", "have"], 0, "Gone are the days."),
    ],
  ),
  lesson(
    "Given and new information (ישן וחדש)",
    "משפט בנוי מידע ידוע בהתחלה ומידע חדש בסוף: We bought a house. The house has a large garden. בסוף המשפט שמים את המידע החשוב והארוך.",
    [
      pick("We know the neighbor. Which sentence puts the new information at the end?", "אנחנו מכירים את השכן. איזה משפט שם את החדש בסוף?", ["My neighbor owns a dog that never stops barking.", "A dog that never stops barking is owned by my neighbor.", "Owns a neighbor my dog.", "The dog is my neighbor's that never barks."], 0, "השכן ידוע ולכן הוא בהתחלה, והחדש בסוף."),
      gap("She bought a car. ___ car was very old.", ["The", "A", "An", "Some"], 0, "ידוע: the."),
      gap("There ___ a problem with the plan.", ["is", "are", "have", "does"], 0, "מציגים מידע חדש עם there."),
    ],
  ),
  lesson(
    "Subject-verb inversion with place (היפוך אחרי מקום)",
    "אחרי ביטוי מקום בתחילת משפט אפשר להפוך נושא ופועל: On the hill stood an old castle. Here comes the bus. At the door appeared a tall man.",
    [
      gap("On the hill ___ an old castle.", ["stood", "did stand", "it stood", "was stood"], 0, "היפוך אחרי מקום."),
      gap("Here ___ the bus.", ["comes", "does come", "coming", "is come"], 0, "Here comes ..."),
      gap("At the door ___ a tall man.", ["appeared", "he appeared", "was appear", "did appear"], 0, "מקום + פועל + נושא."),
    ],
  ),
  lesson(
    "Dislocation and topic markers (as for, as regards)",
    "as for ו-as regards ו-regarding מציגים נושא חדש: As for the budget, we will discuss it later. With regard to your request, we can't help you.",
    [
      gap("___ the budget, we will discuss it later.", ["As for", "As of", "As if", "As to if"], 0, "as for מציג נושא."),
      gap("With ___ to your request, we can't help.", ["regard", "regarded", "regarding to", "regards of"], 0, "with regard to."),
      gap("___ regards the schedule, nothing has changed.", ["As", "So", "Since", "While"], 0, "as regards."),
    ],
  ),
  lesson(
    "Review: fronting and focus (חזרה: הקדמה)",
    "חזרה: הקדמה, היפוך מקום, נושא ידוע וחדש. המטרה: שהמידע החשוב יופיע במקום שבו הקורא ישים לב.",
    [
      gap("Never before ___ so much snow.", ["had we seen", "we had seen", "we seen", "did we saw"], 0, "הקדמה עם היפוך."),
      gap("Under the bridge ___ an old man.", ["sat", "he sat", "did sat", "sitting"], 0, "היפוך מקום."),
      gap("___ for the cost, it is too high.", ["As", "So", "Since", "Which"], 0, "As for."),
    ],
  ),
  // --- Week 7: complex passives and causatives ---------------------------------
  lesson(
    "Passive with modals and perfect forms (סביל עם מודלים)",
    "מודל + be + הצורה השלישית: The work must be finished. מושלם: The work has been finished. מודל על העבר: It should have been done earlier. ממושך: The road is being repaired.",
    [
      gap("The road ___ repaired at the moment.", ["is being", "is", "has", "was being to"], 0, "סביל ממושך."),
      gap("The work must ___ finished by Friday.", ["be", "been", "being", "is"], 0, "מודל + be + הצורה השלישית"),
      gap("It should ___ been done earlier.", ["have", "has", "be", "had"], 0, "should have been done."),
    ],
  ),
  lesson(
    "The get-passive (get סביל)",
    "get + הצורה השלישית לא רשמי ומדגיש שינוי או אירוע לא צפוי: He got fired. The window got broken. get + הצורה השלישית לא באה עם by אלא לעיתים רחוקות.",
    [
      gap("He ___ fired last week.", ["got", "was get", "has get", "gets to"], 0, "get passive."),
      gap("The window ___ broken in the storm.", ["got", "get", "getting", "gets"], 0, "got broken."),
      gap("We ___ stuck in traffic for an hour.", ["got", "were get", "had get", "have get"], 0, "got stuck."),
    ],
  ),
  lesson(
    "Have and get something done (causative)",
    "have / get + object + הצורה השלישית = מישהו אחר עושה בשבילנו: I had my car repaired. She got her hair cut. I will have it checked. לפעמים משמעות שלילית: He had his bag stolen.",
    [
      gap("I had my car ___ yesterday.", ["repaired", "repair", "repairing", "to repair"], 0, "have + object + הצורה השלישית"),
      gap("She got her hair ___ last week.", ["cut", "cutting", "to cut", "cuts"], 0, "get + object + הצורה השלישית"),
      gap("He had his bag ___ on the train.", ["stolen", "steal", "stealing", "stole"], 0, "משמעות שלילית."),
    ],
  ),
  lesson(
    "Make, let, get and have as causatives (גרימה)",
    "make + object + הפועל הבסיסי: She made me wait. let + object + הפועל הבסיסי: He let us go. get + object + to: I got him to help. have + object + הפועל הבסיסי: She had them sign the form.",
    [
      gap("She made me ___ for an hour.", ["wait", "to wait", "waiting", "waited"], 0, "make + base."),
      gap("I got him ___ me with the work.", ["to help", "help", "helping", "helped"], 0, "get + to."),
      gap("He let us ___ early.", ["leave", "to leave", "leaving", "left"], 0, "let + base."),
    ],
  ),
  lesson(
    "Review: passives and causatives (חזרה: סביל וגרימה)",
    "חזרה: סביל עם מודלים, get, have something done וגרימה. סביל מדגיש את הפעולה ולא את מי שעשה אותה.",
    [
      gap("The report ___ by next week.", ["will have been finished", "will finish", "finishes", "is finish"], 0, "עתיד מושלם סביל."),
      gap("I need to ___ my eyes tested.", ["have", "make", "let", "do"], 0, "have my eyes tested."),
      gap("The teacher made the students ___ the text.", ["read", "to read", "reading", "reads"], 0, "make + base."),
    ],
  ),
  // --- Week 8: participle and absolute constructions ---------------------------
  lesson(
    "Short clauses with ing (פסוקיות עם ing)",
    "צורת ing מחליפה משפט זמן או סיבה: Walking home, I met an old friend. Feeling tired, she went to bed. הנושא של שני החלקים חייב להיות זהה.",
    [
      gap("___ home, I met an old friend.", ["Walking", "Walked", "To walk", "Walks"], 0, "שני פעלים באותו נושא."),
      gap("___ tired, she went to bed.", ["Feeling", "Felt", "Feels", "Feel"], 0, "סיבה: צורת ing."),
      gap("___ the news, he called his mother.", ["Hearing", "Heard", "Hear", "Hears"], 0, "Hearing the news = When he heard the news."),
    ],
  ),
  lesson(
    "Perfect and passive short clauses (פסוקיות מושלמות וסבילות)",
    "having + הצורה השלישית מראה שהפעולה קדמה: Having finished the report, she went home. צורה סבילה: Built in 1900, the house is still strong. Given more time, I would agree.",
    [
      gap("___ the report, she went home.", ["Having finished", "Having finish", "Finished to", "To have finish"], 0, "פעולה שקדמה."),
      gap("___ in 1900, the house is still strong.", ["Built", "Building", "Having build", "To build"], 0, "צורה סבילה."),
      gap("___ more time, I would agree.", ["Given", "Giving", "Gave", "Give"], 0, "Given = If I were given."),
    ],
  ),
  lesson(
    "Absolute constructions (משפטים מוחלטים)",
    "יש נושא משלו: The weather being bad, we stayed home. The work done, they left. With the door closed, it was quiet. אפשר גם בלי פועל: Hands in his pockets, he walked away.",
    [
      gap("The weather ___ bad, we stayed home.", ["being", "was", "to be", "been"], 0, "נושא + being."),
      gap("The work ___, they left.", ["done", "doing", "did", "do"], 0, "נושא + הצורה השלישית"),
      gap("With the door ___, it was quiet.", ["closed", "closing", "close", "closes"], 0, "with + object + הצורה השלישית"),
    ],
  ),
  lesson(
    "Wrong subject in short clauses (נושא שגוי)",
    "הנושא של הפסוקית הקצרה חייב להיות הנושא של המשפט. שגוי: Walking down the street, the trees were beautiful. נכון: Walking down the street, I admired the trees.",
    [
      pick("Which sentence is correct? (walking)", "איזה משפט נכון? (הליכה)", ["Walking down the street, I admired the trees.", "Walking down the street, the trees were beautiful.", "Walking down the street, were the trees.", "The trees, walking down the street, admired."], 0, "הנושא הוא I."),
      pick("Which sentence is correct? (finished)", "איזה משפט נכון? (סיום)", ["Having finished his work, he went home.", "Having finished his work, the door was closed.", "Having finished, the work went home.", "He having finished, went the home."], 0, "הנושא הוא he."),
      pick("Which sentence is correct? (tired)", "איזה משפט נכון? (עייפות)", ["Tired after the trip, she fell asleep.", "Tired after the trip, the bed was welcome.", "The bed, tired, fell asleep.", "Tired, the bed she slept."], 0, "הנושא הוא she."),
    ],
  ),
  lesson(
    "Review: short clauses (חזרה: פסוקיות מקוצרות)",
    "חזרה: ing, מושלם, סביל ומשפט מוחלט. בדקו שהנושא זהה בשני חלקי המשפט. במשפט מוחלט יש לפסוקית נושא משלה.",
    [
      gap("___ her keys, she called a friend.", ["Having lost", "Having lose", "Lost to", "Lose"], 0, "פעולה שקדמה: having lost."),
      gap("The meeting ___ over, everyone left.", ["being", "was", "has", "is"], 0, "משפט מוחלט."),
      gap("___ by the noise, he could not sleep.", ["Disturbed", "Disturbing", "Disturb", "To disturb"], 0, "צורה סבילה: הוא הוטרד."),
    ],
  ),
  // --- Week 9: nominalization and abstract nouns -------------------------------
  lesson(
    "From verbs to nouns (מפועל לשם עצם)",
    "בכתיבה רשמית הופכים פעולה לשם עצם: They decided quickly → Their quick decision. לדוגמה decide הופך ל-decision ו-arrive הופך ל-arrival. The government banned smoking, and the ban caused anger.",
    [
      gap("The ___ of the new rule caused anger.", ["announcement", "announce", "announced", "announcing to"], 0, "שם עצם אחרי the."),
      gap("Her quick ___ surprised everyone.", ["decision", "decide", "decided", "deciding"], 0, "תואר + שם עצם."),
      gap("The ___ of the building took two years.", ["construction", "construct", "constructing", "constructs"], 0, "שם עצם של construct."),
    ],
  ),
  lesson(
    "From adjectives to nouns (מתואר לשם עצם)",
    "תואר הופך לשם עצם: important → importance, able → ability, wise → wisdom, free → freedom. The importance of sleep is clear. We value freedom.",
    [
      gap("The ___ of sleep is clear.", ["importance", "important", "importantly", "import"], 0, "שם עצם: importance."),
      gap("She showed great ___ in her choice.", ["wisdom", "wise", "wisely", "wiser"], 0, "wise → wisdom."),
      gap("Their ___ to adapt saved the company.", ["ability", "able", "enable", "enabling"], 0, "able → ability."),
    ],
  ),
  lesson(
    "Using nominalization to link ideas (קישור עם שם עצם)",
    "שם עצם מסכם רעיון קודם: The company closed early. This decision caused problems. שמות כמו this development, this failure, this decline מקשרים משפטים.",
    [
      gap("The company closed early. This ___ caused problems.", ["decision", "decide", "decided", "deciding to"], 0, "שם עצם מסכם."),
      gap("Prices rose sharply. This ___ worried many families.", ["increase", "increasing", "increased", "increases to"], 0, "this increase."),
      gap("The experiment failed. This ___ surprised the team.", ["failure", "fail", "failed", "failing to"], 0, "this failure."),
    ],
  ),
  lesson(
    "Abstract nouns and verbs of weak meaning (שמות מופשטים)",
    "פעלים כמו make, take, have, give עם שם עצם: make a decision, take a look, have a discussion, give an explanation. הם נפוצים מאוד באנגלית טבעית. בכתיבה רשמית מעדיפים לעיתים פועל בודד, כמו decide.",
    [
      gap("We must ___ a decision soon.", ["make", "do", "take to", "put"], 0, "make a decision."),
      gap("Let me ___ a look at the report.", ["take", "make", "do", "put"], 0, "take a look."),
      gap("She ___ an explanation of the delay.", ["gave", "made", "did", "took"], 0, "give an explanation."),
    ],
  ),
  lesson(
    "Review: nominalization (חזרה: שם עצם במקום פועל)",
    "חזרה: פועל לשם עצם, תואר לשם עצם, ושם עצם מסכם. כתיבה ברמה גבוהה משתמשת בשמות עצם כדי להפוך משפטים לקצרים וצפופים.",
    [
      gap("The ___ of the road was delayed.", ["opening", "open", "openly", "opens"], 0, "שם עצם."),
      gap("Her ___ to help was clear.", ["ability", "able", "able to", "enable"], 0, "able → ability."),
      gap("They argued for hours. This ___ tired everyone.", ["argument", "argue", "arguing to", "argued"], 0, "this argument."),
    ],
  ),
  // --- Week 10: complex noun phrases -------------------------------------------
  lesson(
    "Pre-modification (תארים לפני שם עצם)",
    "אפשר להוסיף כמה תארים: a long, difficult journey. סדר: דעה, גודל, גיל, צבע, מקור, חומר: a lovely small old brown wooden table. מקף יוצר תואר מורכב: a well-known author.",
    [
      pick("Which is correct?", "מה נכון?", ["a lovely small old table", "an old small lovely table", "a table old lovely small", "a small old lovely table"], 0, "סדר: דעה, גודל, גיל."),
      gap("He is a ___ author.", ["well-known", "well known to", "known well", "knowing well"], 0, "תואר מורכב עם מקף."),
      gap("It was a ___ journey.", ["long, difficult", "long difficult and", "difficult, longs", "longly difficult"], 0, "שני תארים עם פסיק."),
    ],
  ),
  lesson(
    "Post-modification (תוספות אחרי שם עצם)",
    "אחרי שם עצם באים: משפט זיקה (the man who called), ביטוי יחס (the book on the table), או צורת ing (the man standing there). Every report written by experts is useful.",
    [
      gap("The man ___ there is my uncle.", ["standing", "stands", "stood to", "to stand"], 0, "צורת ing אחרי שם."),
      gap("The book ___ the table is mine.", ["on", "in", "at to", "by on"], 0, "ביטוי יחס."),
      gap("Every report ___ by experts is useful.", ["written", "writing", "wrote", "to write"], 0, "צורה סבילה."),
    ],
  ),
  lesson(
    "Compound nouns (שמות עצם מורכבים)",
    "שם עצם עוזר לשם עצם אחר: a bus stop, a language school. אחרי מספר שם העצם הראשון בא בלי s: a five-year plan, a ten-minute walk. אבל: The plan is for five years.",
    [
      gap("We took a ten-___ walk.", ["minute", "minutes", "of minute", "minuting"], 0, "ללא s עם מקף."),
      gap("It is a five-___ plan.", ["year", "years", "year's", "of year"], 0, "five-year plan."),
      gap("She works at a language ___.", ["school", "schools", "schooling", "of school"], 0, "שם עצם מורכב."),
    ],
  ),
  lesson(
    "Long noun phrases in academic style (צירוף ארוך)",
    "בכתיבה אקדמית שמים הרבה מידע בצירוף אחד: The recent decline in the number of students entering higher education worried the government. מחפשים את שם העצם הראשי: decline.",
    [
      pick("What is the main noun in: The recent decline in the number of students worried the government?", "מהו שם העצם הראשי?", ["decline", "number", "students", "government"], 0, "decline."),
      gap("The ___ in the number of students worried us.", ["decline", "declining of", "declined", "declines for"], 0, "שם עצם + in."),
      gap("The ___ of the guests was delayed.", ["arrival", "arrive", "arriving", "arrived to"], 0, "שם עצם אחרי the."),
    ],
  ),
  lesson(
    "Review: noun phrases (חזרה: צירופי שם)",
    "חזרה: תארים לפני, תוספות אחריו, שמות מורכבים וצירופים ארוכים. שאלו תמיד: מהו הראש של הצירוף?",
    [
      gap("A ___ boy sat near the window.", ["tall, quiet", "tall quiet and", "quietly tall", "talls quiet"], 0, "תארים לפני שם."),
      gap("The woman ___ next to me is a doctor.", ["sitting", "sits", "sat to", "to sit"], 0, "צורת ing."),
      gap("It was a three-___ delay.", ["hour", "hours", "of hour", "houring"], 0, "three-hour."),
    ],
  ),
  // --- Week 11: stance and hedging in formal writing ---------------------------
  lesson(
    "Hedging verbs and adverbs (ריכוך)",
    "מרככים טענות כדי לא להיראות בטוחים מדי: The results suggest that ... It seems that ... This may indicate ... Perhaps, probably, arguably. במקום This proves אומרים This suggests.",
    [
      gap("We can't be sure yet, but the results ___ that the method works.", ["suggest", "prove", "demand", "insist"], 0, "ריכוך."),
      gap("This ___ be a sign of change, but we are not sure yet.", ["may", "must", "will to", "shall"], 0, "may = אולי."),
      gap("She is ___ the best writer of her time.", ["arguably", "arguing", "argued", "argue"], 0, "arguably = אפשר לטעון."),
    ],
  ),
  lesson(
    "Boosters and certainty (חיזוק)",
    "כשבטוחים אומרים: clearly, undoubtedly, it is evident that, there is no doubt that. אבל כותבים טובים משתמשים בהם רק כשיש הוכחה.",
    [
      gap("There is no ___ that the plan failed.", ["doubt", "doubtful", "doubted", "doubting"], 0, "no doubt."),
      gap("It is ___ that the policy worked.", ["evident", "evidently", "evidence", "evidents"], 0, "It is evident that."),
      gap("The evidence ___ shows the effect.", ["clearly", "clear", "clearer", "clears"], 0, "תואר פועל."),
    ],
  ),
  lesson(
    "Attitude markers (סימני עמדה)",
    "מילים שמביעות יחס: fortunately, surprisingly, sadly, naturally, of course. Surprisingly, the plan worked. Naturally, they were angry.",
    [
      gap("___, the plan worked; nobody expected it.", ["Surprisingly", "Surprising", "Surprise", "Surprised"], 0, "תואר פועל עם פסיק."),
      gap("___, they were angry after the delay.", ["Naturally", "Nature", "Natural", "Naturally to"], 0, "attitude marker."),
      gap("___, the bridge was not damaged.", ["Fortunately", "Fortunate", "Fortune", "Fortunes"], 0, "למרבה המזל: fortunately."),
    ],
  ),
  lesson(
    "Impersonal structures (מבנים לא אישיים)",
    "כתיבה רשמית מעדיפה it ולא I: It is believed that ... It can be argued that ... It should be noted that ... It appears that ... It is generally accepted that ...",
    [
      gap("It ___ be argued that the law is unfair.", ["can", "does", "must to", "is"], 0, "It can be argued."),
      gap("It should be ___ that the group was small.", ["noted", "note", "noting", "to note"], 0, "should be noted."),
      gap("It is generally ___ that exercise is healthy.", ["accepted", "accepting", "accept", "to accept"], 0, "generally accepted."),
    ],
  ),
  lesson(
    "Review: stance (חזרה: עמדה)",
    "חזרה: ריכוך, חיזוק, עמדה ומבנים לא אישיים. בחרו את הדרגה הנכונה של ודאות: suggest, indicate, show, prove.",
    [
      gap("The numbers ___ that prices may fall.", ["indicate", "offer", "demand", "order"], 0, "ריכוך מתון."),
      gap("It ___ that nobody noticed the error.", ["appears", "appear", "appeared to", "appearing"], 0, "It appears that."),
      gap("___, he declined the offer.", ["Sadly", "Sad", "Sadder", "Sadly of"], 0, "attitude marker."),
    ],
  ),
  // --- Week 12: cohesion and discourse markers ---------------------------------
  lesson(
    "Addition and sequence (הוספה ורצף)",
    "מוסיפים: moreover, in addition, besides, also. מסדרים: first, second, finally, subsequently, thereafter. In addition, the plan is cheap.",
    [
      gap("The plan is cheap. ___, it is quick.", ["Moreover", "However", "Although", "Despite"], 0, "הוספה."),
      gap("___, we reviewed the plan; subsequently, we wrote the report.", ["First", "Firstly of", "At first of", "First of"], 0, "רצף."),
      gap("___ the cost, there is the time.", ["Besides", "Despite", "Unless", "Whereas"], 0, "Besides = נוסף על."),
    ],
  ),
  lesson(
    "Contrast and alternatives (ניגוד וחלופות)",
    "ניגוד: however, nevertheless, on the other hand, whereas, while. חלופה: alternatively, otherwise, instead. Some people agree; others, however, do not.",
    [
      gap("The method is slow; ___, it is reliable.", ["nevertheless", "moreover", "therefore", "besides"], 0, "ניגוד."),
      gap("Some people agree; others, ___, do not.", ["however", "therefore", "moreover", "thus"], 0, "however בתוך משפט."),
      gap("He enjoys city life, ___ his wife prefers the country.", ["whereas", "so", "because", "therefore"], 0, "whereas מציג ניגוד."),
    ],
  ),
  lesson(
    "Cause and result (סיבה ותוצאה)",
    "סיבה: because of, due to, since, as. תוצאה: therefore, consequently, as a result, hence, thus. Prices rose; consequently, demand fell.",
    [
      gap("Prices rose; ___, demand fell.", ["consequently", "although", "despite", "whereas"], 0, "תוצאה."),
      gap("The flight was canceled ___ the storm.", ["due to", "due of", "because", "as if"], 0, "due to + שם עצם."),
      gap("He was late; ___, he missed the start.", ["therefore", "however", "although", "unless"], 0, "תוצאה."),
    ],
  ),
  lesson(
    "Summary and conclusion (סיכום)",
    "מסכמים: in conclusion, to sum up, in short, on balance, all in all. On balance, the plan is a good one.",
    [
      gap("___, the plan is a good one.", ["On balance", "On the other of", "In spite", "By chance"], 0, "On balance = בסך הכול."),
      gap("To ___ up, we need more time.", ["sum", "add", "make", "take"], 0, "To sum up."),
      gap("___, the results were encouraging.", ["All in all", "All the in", "In all of", "All of in"], 0, "All in all = בסך הכול."),
    ],
  ),
  lesson(
    "Review: discourse markers (חזרה: מילות קישור)",
    "חזרה: הוספה, ניגוד, סיבה, תוצאה וסיכום. בחרו את מילת הקישור לפי הקשר בין שני הרעיונות.",
    [
      gap("The task was hard; ___, we finished it.", ["nevertheless", "moreover", "for example", "consequently"], 0, "ניגוד."),
      gap("It rained all day; ___, we stayed in.", ["therefore", "however", "although", "while"], 0, "תוצאה."),
      gap("___, I agree with the plan.", ["On balance", "On balanced", "By balance", "In balances"], 0, "סיכום."),
    ],
  ),
  // --- Week 13: concession, contrast and paradox ------------------------------
  lesson(
    "Although, though and even though (למרות ש)",
    "although ו-though פותחים משפט ניגוד: Although it was late, we kept working. even though חזק יותר. though בסוף משפט פירושו אבל: It was cheap. It broke quickly, though.",
    [
      gap("___ it was late, we kept working.", ["Although", "Despite", "Because", "Unless"], 0, "although + משפט."),
      gap("It was cheap. It broke quickly, ___.", ["though", "although", "despite", "because"], 0, "though בסוף משפט."),
      gap("___ though she was tired, she smiled.", ["Even", "Ever", "Much", "Still to"], 0, "even though."),
    ],
  ),
  lesson(
    "Despite and in spite of (למרות)",
    "despite ו-in spite of באים לפני שם עצם או ing: Despite the rain, we went out. In spite of being tired, she helped. Despite the fact that ... לפני משפט.",
    [
      gap("___ the rain, we went out.", ["Despite", "Although", "However", "Whereas"], 0, "despite + שם עצם."),
      gap("In spite ___ being tired, she helped.", ["of", "from", "to", "with"], 0, "in spite of."),
      gap("Despite the ___ that he tried, he failed.", ["fact", "reason", "cause", "result"], 0, "despite the fact that."),
    ],
  ),
  lesson(
    "However, whatever and no matter (ויתור כללי)",
    "However + תואר או תואר פועל: However hard I try, I fail. Whatever you say, I will go. No matter how late it is, call me. Whoever comes, welcome them. Wherever you go, take care.",
    [
      gap("___ hard I try, I fail.", ["However", "Although", "Despite", "Whereas"], 0, "However + תואר פועל."),
      gap("___ you say, I will go.", ["Whatever", "However", "Whatever to", "Whenever to"], 0, "Whatever."),
      gap("No ___ how late it is, call me.", ["matter", "more", "doubt", "case"], 0, "No matter how."),
    ],
  ),
  lesson(
    "Paradox and irony in contrast (פרדוקס וניגוד)",
    "פרדוקס הוא משפט שנשמע סותר אך נכון: Less is more. The more I learn, the less I know. אפשר לבנות עם the + השוואה: The harder he worked, the less he earned.",
    [
      gap("The more I learn, the ___ I know.", ["less", "least", "lesser", "little"], 0, "the more ... the less."),
      gap("The ___ he worked, the less he earned.", ["harder", "hardest", "hard", "hardly"], 0, "the harder ..."),
      gap("The sooner, the ___.", ["better", "good", "best", "well"], 0, "the sooner, the better."),
    ],
  ),
  lesson(
    "Review: concession and contrast (חזרה: ויתור וניגוד)",
    "חזרה: although, despite, however ו-whatever. הקפידו על המבנה: אחרי despite בא שם עצם או ing, ואחרי although בא משפט.",
    [
      gap("___ the delay, we arrived on time.", ["Despite", "Although", "Even though", "Whereas"], 0, "despite + שם עצם."),
      gap("___ he is rich, he lives simply.", ["Although", "Despite", "In spite", "Because of"], 0, "although + משפט."),
      gap("___ you go, take care.", ["Wherever", "Whoever", "Whenever of", "Whatever of"], 0, "Wherever."),
    ],
  ),
  // --- Week 14: cause, consequence and proviso --------------------------------
  lesson(
    "Because, since and as (בגלל)",
    "because הוא הכי חזק, since ו-as מציגים סיבה ידועה: Since you are here, we can start. As it was late, we left. because of בא לפני שם עצם.",
    [
      gap("___ you are here, we can start.", ["Since", "Despite", "Unless", "Whereas"], 0, "since = מאחר ש."),
      gap("We left early ___ the weather.", ["because of", "because", "since of", "as of"], 0, "because of + שם."),
      gap("___ it was late, we took a taxi.", ["As", "Despite", "Whether", "Because of"], 0, "as = מאחר ש."),
    ],
  ),
  lesson(
    "So, such and so that (כל כך ...ש)",
    "so + תואר ... that: It was so cold that we stayed in. such + שם עצם ... that: It was such a cold day that we stayed in. so that מציין מטרה: We left early so that we could avoid the traffic.",
    [
      gap("It was ___ cold that we stayed in.", ["so", "such", "too", "very of"], 0, "so + תואר."),
      gap("It was ___ a cold day that we stayed in.", ["such", "so", "too", "very"], 0, "such a + שם."),
      gap("We left early ___ we could avoid the traffic.", ["so that", "such that", "in that", "because that"], 0, "מטרה: so that."),
    ],
  ),
  lesson(
    "Purpose: in order to, so as to, with a view to (מטרה)",
    "in order to ו-so as to + infinitive: She left early in order to catch the train. שלילי: so as not to wake him. with a view to + ing: We are saving money with a view to buying a house.",
    [
      gap("She left early in order ___ catch the train.", ["to", "for", "that", "of"], 0, "in order to."),
      gap("He spoke quietly so as ___ to wake the baby.", ["not", "no", "never to", "don't"], 0, "so as not to."),
      gap("We are saving money with a view ___ buying a house.", ["to", "for", "of", "at"], 0, "with a view to + ing."),
    ],
  ),
  lesson(
    "Provided, on condition that, as long as (תנאי)",
    "מחזקים תנאי: provided that, providing, on condition that, as long as. You can borrow it as long as you return it. On condition that you keep it secret, I will tell you.",
    [
      gap("You can borrow it ___ you return it.", ["as long as", "as far", "so far", "in case of"], 0, "as long as = בתנאי ש."),
      gap("I will tell you on ___ that you keep it secret.", ["condition", "term", "case", "order"], 0, "on condition that."),
      gap("___ that you pay, you may stay.", ["Provided", "Despite", "Whereas", "Unless"], 0, "provided that."),
    ],
  ),
  lesson(
    "Review: cause, result and condition (חזרה: סיבה ותוצאה)",
    "חזרה: because, so that, in order to ו-provided. הבחינו בין סיבה (because), תוצאה (so ... that) ומטרה (in order to).",
    [
      gap("She was ___ tired that she fell asleep.", ["so", "such", "too", "very of"], 0, "so + תואר ... that."),
      gap("He saved money ___ to buy a car.", ["in order", "for order", "so that", "order"], 0, "in order to."),
      gap("___ the road was closed, we took another one.", ["Since", "Unless", "Whether", "Despite"], 0, "since = מאחר ש."),
    ],
  ),
  // --- Week 15: ellipsis and substitution -------------------------------------
  lesson(
    "Leaving words out after and, but and or (השמטה)",
    "משמיטים מילים שחוזרות: She opened the door and (she) walked in. He can sing but (he) can't dance. אפשר להשמיט נושא ועוזר אם הם זהים.",
    [
      pick("Which version leaves words out correctly?", "איזו גרסה נכונה?", ["She opened the door and walked in.", "She opened the door and she walked she in.", "Opened she the door and walked.", "She and door opened walked in."], 0, "משמיטים she."),
      gap("He can sing but ___ dance.", ["can't", "can't to", "not can", "don't"], 0, "השמטת הנושא."),
      gap("We bought some bread and ___ some cheese.", ["also", "also of", "too of", "either"], 0, "הוספה."),
    ],
  ),
  lesson(
    "Substitution with so, not and do so (החלפה)",
    "so מחליף משפט שלם: Will it rain? I think so. I hope not. do so מחליף פועל: He asked me to leave, and I did so. one / ones מחליפים שם עצם: I prefer the red one.",
    [
      gap("Will it rain? I ___ so.", ["think", "am", "have", "do"], 0, "I think so."),
      gap("Is it free? I hope ___.", ["not", "no", "never", "none"], 0, "I hope not."),
      gap("There are two cars. I prefer the red ___.", ["one", "some", "it", "that of"], 0, "one מחליף שם."),
    ],
  ),
  lesson(
    "Short answers and tags (תשובות קצרות ותוספות אישור)",
    "תשובה קצרה משתמשת בעוזר: Do you like it? Yes, I do. תוספת קצרה בסוף משפט מבקשת אישור: You know him, don't you? He isn't here, is he?",
    [
      gap("You know him, ___ you?", ["don't", "do", "aren't", "haven't"], 0, "tag שלילי אחרי משפט חיובי."),
      gap("He isn't here, ___ he?", ["is", "isn't", "does", "was"], 0, "tag חיובי אחרי שלילי."),
      gap("Do you like it? Yes, I ___.", ["do", "like", "am", "have"], 0, "תשובה קצרה."),
    ],
  ),
  lesson(
    "Avoiding repetition with to and it (להימנע מחזרה)",
    "אחרי פועל אפשר להשאיר רק to: Do you want to come? I would love to. אחרי חלקים ידועים אפשר להשמיט: She said she would help, and she did.",
    [
      gap("Do you want to come? I would love ___.", ["to", "to it", "so", "for"], 0, "I would love to."),
      gap("She said she would help, and she ___.", ["did", "was", "had", "does"], 0, "did = helped."),
      gap("He asked me to wait, and I ___ so.", ["did", "made", "had", "was"], 0, "did so."),
    ],
  ),
  lesson(
    "Review: leaving words out and substitution (חזרה: השמטה)",
    "חזרה: השמטה, so ו-do so, תשובות קצרות ותגיות. המטרה: לדבר בקצרה בלי לאבד הבנה.",
    [
      gap("Is he coming? I ___ not.", ["hope", "am", "have", "will"], 0, "I hope not."),
      gap("She likes tea; I prefer ___.", ["coffee", "that of", "to", "one of"], 0, "אחרי prefer בא שם עצם: I prefer coffee."),
      gap("They won, ___ they?", ["didn't", "did", "won't", "weren't"], 0, "tag שלילי."),
    ],
  ),
  // --- Week 16: reporting and attribution ------------------------------------
  lesson(
    "Reporting verbs with that (פעלי דיווח)",
    "פעלי דיווח מראים עמדה: He claimed that, she argued that, they admitted that, he denied that, we agreed that. claim מרמז שאולי לא נכון, admit מרמז שלא נעים.",
    [
      gap("He ___ that he had ever seen it.", ["denied", "advised", "reminded", "asked"], 0, "denied that."),
      gap("She ___ that the plan was unfair.", ["argued", "ordered", "allowed", "persuaded"], 0, "argued that."),
      gap("They ___ that they had made a mistake.", ["admitted", "refused", "promised to", "wanted"], 0, "admitted that."),
    ],
  ),
  lesson(
    "Reporting verbs with ing and to (דיווח ב-ing וב-to)",
    "admit / deny / suggest + ing: He denied taking the money. She suggested going early. promise / refuse / offer + to: He promised to call. They refused to help.",
    [
      gap("He denied ___ the money.", ["taking", "to take", "take", "took"], 0, "deny + ing."),
      gap("She suggested ___ early.", ["going", "to go", "go", "went"], 0, "suggest + ing."),
      gap("They refused ___ us.", ["to help", "helping", "help", "helped"], 0, "refuse + to."),
    ],
  ),
  lesson(
    "Reporting with the passive (דיווח בסביל)",
    "אפשר לדווח בלי לציין מי אמר: It is said that he is rich. He is said to be rich. He is believed to have left. They are thought to be missing.",
    [
      gap("He is said ___ very rich.", ["to be", "being", "be", "to being"], 0, "is said to be."),
      gap("He is believed ___ left the country.", ["to have", "having", "to had", "have"], 0, "is believed to have left."),
      gap("It is ___ that the road will close.", ["said", "say", "saying", "to say"], 0, "It is said that."),
    ],
  ),
  lesson(
    "Citing sources (ציטוט מקורות)",
    "אקדמאי מציין מקורות: According to the report, ... As the author points out, ... The author argues that ... In the words of ... The study found that ...",
    [
      gap("___ to the report, sales fell.", ["According", "Following to", "Looking", "Because"], 0, "According to."),
      gap("As the writer ___ out, the book is old.", ["points", "puts", "turns", "looks"], 0, "points out."),
      gap("The study ___ that sales fell.", ["found", "founded", "finded", "finds to"], 0, "The study found that."),
    ],
  ),
  lesson(
    "Review: reporting (חזרה: דיווח)",
    "חזרה: פעלי דיווח, ing ו-to, סביל וציטוט מקורות. כל פועל דיווח מצמיד דקדוק משלו, ולכן לומדים אותו בצירוף.",
    [
      gap("He ___ taking the money.", ["admitted", "promised", "refused", "offered"], 0, "admit + ing."),
      gap("She is thought ___ the best writer.", ["to be", "being", "be", "to being"], 0, "thought to be."),
      gap("___ to the teacher, the test is easy.", ["According", "Following", "Because", "Despite"], 0, "According to."),
    ],
  ),
  // --- Week 17: idioms and proverbs -------------------------------------------
  lesson(
    "Idioms about success and failure (ניבים: הצלחה וכישלון)",
    "ניב הוא ביטוי שאי אפשר להבין מכל מילה בנפרד: hit the nail on the head = לקלוע בול. back to square one = חזרה להתחלה. a piece of cake = קל מאוד. break the ice = להפיג מבוכה.",
    [
      gap("Your answer hit the nail on the ___.", ["head", "hand", "wall", "door"], 0, "hit the nail on the head."),
      gap("The test was a piece of ___; everyone passed.", ["cake", "bread", "paper", "cheese"], 0, "a piece of cake = קל."),
      gap("We failed, so we are back to square ___.", ["one", "two", "first", "none"], 0, "back to square one."),
    ],
  ),
  lesson(
    "Idioms about time and effort (ניבים: זמן ומאמץ)",
    "once in a blue moon = לעיתים נדירות. burn the midnight oil = לעבוד עד מאוחר. under the weather = לא מרגיש טוב. at the last minute = ברגע האחרון. the ball is in your court = עכשיו אתה צריך להחליט.",
    [
      gap("We see each other once in a blue ___.", ["moon", "sun", "star", "month"], 0, "once in a blue moon."),
      gap("She burned the midnight ___ to finish the work.", ["oil", "light", "candle to", "hour"], 0, "burn the midnight oil."),
      gap("I am feeling a bit under the ___.", ["weather", "rain", "sky", "cloud"], 0, "under the weather."),
    ],
  ),
  lesson(
    "Idioms about people and feelings (ניבים: אנשים ורגשות)",
    "over the moon = שמח מאוד. down in the dumps = מדוכא. on cloud nine = באושר. cost an arm and a leg = יקר מאוד. keep your chin up = אל תאבד תקווה.",
    [
      gap("She was over the ___ when she heard the news.", ["moon", "sun", "world", "roof"], 0, "over the moon."),
      gap("The ticket cost an arm and a ___.", ["leg", "hand", "foot", "head"], 0, "cost an arm and a leg."),
      gap("Keep your ___ up; things will improve.", ["chin", "head to", "hand", "chest"], 0, "keep your chin up."),
    ],
  ),
  lesson(
    "Proverbs and sayings (פתגמים)",
    "פתגמים מסכמים חוכמה: Actions speak louder than words. Practice makes perfect. Don't put all your eggs in one basket. Better late than never. Many hands make light work.",
    [
      gap("Actions speak ___ than words.", ["louder", "loud", "loudest", "louder as"], 0, "Actions speak louder than words."),
      gap("Better late than ___.", ["never", "ever", "early", "soon"], 0, "Better late than never."),
      gap("Many hands make ___ work.", ["light", "easy", "fast", "much"], 0, "Many hands make light work."),
    ],
  ),
  lesson(
    "Review: idioms and proverbs (חזרה: ניבים ופתגמים)",
    "חזרה: ניבים ופתגמים. אל תתרגמו מילה במילה: הביטוי נלמד כיחידה אחת. השתמשו בו בכתיבה לא רשמית ובשיחה.",
    [
      gap("Don't put all your eggs in one ___.", ["basket", "box", "room", "hand"], 0, "Don't put all your eggs in one basket."),
      gap("It was easy, a real piece of ___.", ["cake", "meat", "milk", "fruit"], 0, "a piece of cake."),
      gap("He finished the work at the last ___.", ["minute", "week", "day", "night"], 0, "at the last minute."),
    ],
  ),
  // --- Week 18: collocations and fixed phrases --------------------------------
  lesson(
    "Verb and noun collocations (צירופי פועל ושם)",
    "מילים שחברות יחד: make progress, take a risk, pay attention, reach an agreement, draw a conclusion, meet a deadline, raise a question. אי אפשר להחליף בכל פועל: not do progress.",
    [
      gap("We need to ___ progress this year.", ["make", "do", "take", "get to"], 0, "make progress."),
      gap("Please ___ attention to the road.", ["pay", "give", "do", "make"], 0, "pay attention."),
      gap("They managed to ___ an agreement.", ["reach", "arrive", "come", "get at"], 0, "reach an agreement."),
    ],
  ),
  lesson(
    "Adjective and noun collocations (צירופי תואר ושם)",
    "heavy rain, strong tea, deep sleep, high hopes, bitter disappointment, fierce competition, sound advice. אומרים heavy rain ולא strong rain.",
    [
      gap("We had ___ rain all night.", ["heavy", "strong", "big", "tall"], 0, "heavy rain."),
      gap("She gave me ___ advice.", ["sound", "strong", "fast", "loud"], 0, "sound advice."),
      gap("There is ___ competition for the job.", ["fierce", "thick", "tall", "narrow"], 0, "fierce competition."),
    ],
  ),
  lesson(
    "Adverb and adjective collocations (צירופי תואר פועל ותואר)",
    "deeply grateful, highly unlikely, bitterly cold, totally silly, fully aware, perfectly clear. אומרים highly successful, ולא deeply successful.",
    [
      gap("It is ___ unlikely that he will come.", ["highly", "deeply", "bitterly", "fully"], 0, "highly unlikely."),
      gap("It was ___ cold outside.", ["bitterly", "highly", "fully", "deeply of"], 0, "bitterly cold."),
      gap("I am ___ aware of the risks.", ["fully", "bitterly", "highly of", "deeply of"], 0, "fully aware."),
    ],
  ),
  lesson(
    "Fixed phrases and binomials (ביטויים קבועים)",
    "זוגות קבועים: up and down, black and white, more or less, sooner or later, trial and error, odds and ends. הסדר קבוע: אומרים salt and pepper ולא pepper and salt.",
    [
      gap("Sooner ___ later, you will have to decide.", ["or", "and", "than", "but"], 0, "sooner or later."),
      gap("We learned by trial and ___.", ["error", "mistake", "fail", "doubt"], 0, "trial and error."),
      gap("The room was more or ___ empty.", ["less", "few", "little", "much"], 0, "more or less."),
    ],
  ),
  lesson(
    "Review: collocations (חזרה: צירופים)",
    "חזרה: צירופי פועל, תואר ותואר פועל. כשלומדים מילה חדשה, כדאי ללמוד גם את המילים שבאות איתה.",
    [
      gap("They ___ a risk and it worked.", ["took", "made", "did", "put"], 0, "take a risk."),
      gap("I have ___ hopes for the new year.", ["high", "tall", "wide", "long"], 0, "high hopes."),
      gap("She is ___ grateful for your help.", ["deeply", "heavy", "highly of", "bitterly"], 0, "deeply grateful."),
    ],
  ),
  // --- Week 19: phrasal and prepositional verbs ------------------------------
  lesson(
    "Phrasal verbs with up and down (פעלים עם up ו-down)",
    "פועל עם מילית משנה משמעות: give up = להפסיק, put up with = לסבול, come up with = להמציא, back down = לוותר, break down = להתקלקל או לבכות, set up = להקים.",
    [
      gap("She came ___ with a brilliant idea.", ["up", "down", "at", "off"], 0, "come up with."),
      gap("I can't put ___ with this noise any longer.", ["up", "down", "on", "by"], 0, "put up with."),
      gap("The car broke ___ on the way.", ["down", "up", "in", "out"], 0, "broke down."),
    ],
  ),
  lesson(
    "Phrasal verbs with out and off (פעלים עם out ו-off)",
    "carry out = לבצע, point out = להצביע, find out = לגלות, turn out = להתברר, call off = לבטל, set off = לצאת לדרך, put off = לדחות, work out = להסתדר או להתאמן.",
    [
      gap("The match was called ___ because of rain.", ["off", "on", "up", "in"], 0, "called off = בוטל."),
      gap("The plan turned ___ well.", ["out", "up to", "off", "down"], 0, "turned out."),
      gap("They set ___ in the morning.", ["off", "on", "in", "by"], 0, "set off = יצאו."),
    ],
  ),
  lesson(
    "Phrasal verbs with on, in and over (פעלים עם on, in ו-over)",
    "carry on = להמשיך, rely on = להסתמך, take over = להשתלט, look into = לחקור, get over = להתגבר, turn in = להגיש, bring in = להכניס.",
    [
      gap("Please carry ___ with your work.", ["on", "in", "up", "by"], 0, "carry on."),
      gap("It took her a year to get ___ the illness.", ["over", "on", "off", "up to"], 0, "get over."),
      gap("The police will look ___ the matter.", ["into", "onto", "at to", "up on"], 0, "look into."),
    ],
  ),
  lesson(
    "Separable and inseparable phrasal verbs (פעלים ניתנים להפרדה)",
    "בחלק מהפעלים אפשר לשים את המושא באמצע: turn the light off או turn off the light. עם כינוי חובה באמצע: turn it off. בחלק אי אפשר: look after the children, look after them.",
    [
      gap("Please turn ___ off.", ["it", "off it", "of it", "the it"], 0, "כינוי באמצע."),
      gap("She looks ___ her little brother while their mother works.", ["after", "by", "of", "in to"], 0, "look after."),
      gap("He put ___ on.", ["it", "on it", "up it", "off it"], 0, "put it on."),
    ],
  ),
  lesson(
    "Review: phrasal verbs (חזרה: פעלים עם מילית)",
    "חזרה: up, down, out, off, on, in. כשלא ברור, נסו לנחש את המשמעות מההקשר, ואז בדקו במילון.",
    [
      gap("We ran ___ of milk this morning.", ["out", "off", "up", "over"], 0, "run out of."),
      gap("She takes ___ her mother.", ["after", "up", "off", "over to"], 0, "take after = דומה."),
      gap("I will pick you ___ at six.", ["up", "out", "off", "down"], 0, "pick up."),
    ],
  ),
  // --- Week 20: word formation and word origins ------------------------------
  lesson(
    "Prefixes that change meaning (תחיליות)",
    "תחילית בתחילת המילה משנה את המשמעות: happy → unhappy (ההפך), agree → disagree (ההפך), understand → misunderstand (בטעות), estimate → underestimate (פחות מדי). כשמכירים את הדפוס, מבינים מילים חדשות.",
    [
      pick("Which word means to understand something wrongly?", "איזו מילה פירושה להבין לא נכון?", ["misunderstand", "disagree", "underestimate", "dislike"], 0, "mis = בטעות."),
      pick("Which word is the opposite of 'agree'?", "איזו מילה היא ההפך של agree?", ["disagree", "misunderstand", "predict", "respect"], 0, "dis = ההפך."),
      pick("Which word means to think something is smaller than it is?", "איזו מילה פירושה להעריך פחות מדי?", ["underestimate", "disagree", "dislike", "respect"], 0, "under = פחות מדי."),
    ],
  ),
  lesson(
    "Suffixes that change the word class (סופיות)",
    "סוף המילה משנה את סוג המילה: care → careful (תואר) → carefully (תואר פועל), happy → happiness (שם עצם), rely → reliable (תואר). מכירים את הסוף ויודעים איזה סוג מילה מתאים למשפט.",
    [
      gap("She did the work ___.", ["carefully", "careful", "care", "caring of"], 0, "תואר פועל."),
      gap("He is a very ___ person.", ["reliable", "rely", "reliance of", "relying"], 0, "תואר."),
      gap("Her ___ made everyone smile.", ["happiness", "happy", "happily", "unhappy"], 0, "שם עצם."),
    ],
  ),
  lesson(
    "Words from Latin and Greek roots (שורשים)",
    "הרבה מילים רשמיות באות מלטינית ויש להן שורש משותף: inspect ו-respect (לראות), transport ו-import (לשאת), predict ו-contradict (לומר), describe ו-prescribe (לכתוב). אם מכירים את השורש, קל לנחש מילים חדשות.",
    [
      gap("To ___ means to say what will happen.", ["predict", "prescribe", "import", "inspect"], 0, "dict = לומר."),
      gap("To ___ goods means to bring them in from abroad.", ["import", "predict", "respect", "describe"], 0, "port = לשאת."),
      gap("To ___ something is to tell what it is like.", ["describe", "import", "predict", "transport"], 0, "scrib = לכתוב."),
    ],
  ),
  lesson(
    "Germanic and Latinate pairs (זוגות גרמאניים ולטיניים)",
    "מילים קצרות ויומיומיות באות לרוב מאנגלית עתיקה (שפה גרמאנית), ומילים ארוכות ורשמיות מצרפתית ומלטינית: ask – question, buy – purchase, start – commence, help – assist, end – terminate. בכתיבה רשמית מעדיפים את השנייה.",
    [
      pick("Which word is more formal?", "איזו מילה רשמית יותר?", ["purchase", "buy", "get", "pick up"], 0, "purchase הוא רשמי."),
      pick("Which word is the formal word for help?", "איזו מילה רשמית במקום help?", ["assist", "back up", "give hand", "put up"], 0, "assist."),
      pick("Which word is the formal word for start?", "איזו מילה רשמית במקום start?", ["commence", "get going", "kick off", "set to"], 0, "commence."),
    ],
  ),
  lesson(
    "Review: word formation (חזרה: בניית מילים)",
    "חזרה: תחיליות, סופיות, שורשים וזוגות. כשפוגשים מילה חדשה, פצלו אותה לחלקים וחפשו משמעות.",
    [
      gap("He ___ the size of the task.", ["underestimated", "respect", "describe", "disagreed"], 0, "underestimate."),
      gap("She is a very ___ worker.", ["careful", "care", "carefully", "carelessly"], 0, "תואר."),
      pick("What does the verb 'transport' mean?", "מה פירוש הפועל transport?", ["to carry things from place to place", "to say what will happen", "to write about something", "to look at something"], 0, "לשאת."),
    ],
  ),
  // --- Week 21: register and tone ----------------------------------------------
  lesson(
    "Formal and informal vocabulary (משלב: מילים)",
    "אותו רעיון בשני משלבים: get / obtain, buy / purchase, ask for / request, need / require, show / demonstrate, think about / consider. במכתב רשמי בוחרים את הצורה הרשמית.",
    [
      pick("Which word is more formal?", "איזו מילה רשמית יותר?", ["require", "need", "want", "get"], 0, "require רשמי."),
      pick("Which word is more formal than 'show'?", "איזו מילה רשמית יותר מ-show?", ["demonstrate", "tell", "let see", "put out"], 0, "demonstrate."),
      gap("We would like to ___ a refund.", ["request", "ask", "want of", "get at"], 0, "request = בקשה רשמית."),
    ],
  ),
  lesson(
    "Contractions and sentence style (קיצורים וסגנון)",
    "בשיחה אומרים don't, can't, I'm. בכתיבה רשמית כותבים do not, will not בלי קיצור, ומעדיפים משפטים ארוכים וברורים. סימני קריאה ושאלות רטוריות מתאימים לכתיבה לא רשמית.",
    [
      gap("In a formal letter, write: We ___ accept your offer.", ["do not", "don't", "isn't", "doesn't"], 0, "ללא קיצור."),
      gap("In a letter, write: I ___ to inform you of a change.", ["am writing", "wrote", "am write", "will write"], 0, "פתיחה רשמית."),
      pick("Which sentence sounds formal?", "איזה משפט נשמע רשמי?", ["I would be grateful if you could reply soon.", "Write back quick, OK?", "Just answer me soon!", "Give me an answer now."], 0, "רשמי."),
    ],
  ),
  lesson(
    "Politeness and softening requests (נימוס וריכוך)",
    "ככל שהבקשה מנומסת יותר, המבנה ארוך יותר: Give me the file. Can you give me the file? Could you possibly give me the file? I was wondering whether you might give me the file.",
    [
      pick("Which request is the most polite?", "איזו בקשה מנומסת ביותר?", ["I was wondering whether you could help me.", "Help me.", "Can you help?", "You must help me."], 0, "הכי מרוכך."),
      gap("___ you possibly open the window?", ["Could", "Do", "Will to", "Are"], 0, "Could you possibly."),
      gap("I would be ___ if you could reply soon.", ["grateful", "gratefully", "great", "thanks"], 0, "I would be grateful."),
    ],
  ),
  lesson(
    "Warm and cold writing (כתיבה חמה וקרה)",
    "אותו תוכן יכול להישמע קר או חם לפי המילים: I regret to inform you ... (קר ורשמי). I'm sorry to tell you ... (חם יותר). אם אומרים Well, that went well! אחרי כישלון, הכוונה הפוכה.",
    [
      pick("Which sentence sounds the warmest?", "איזה משפט נשמע חם ביותר?", ["I'm so glad you could come.", "Your visit is noted.", "You came.", "Visit recorded."], 0, "חם."),
      gap("I ___ to inform you that the job has been filled.", ["regret", "enjoy", "wish of", "love"], 0, "regret to inform = רשמי."),
      pick("After a disaster, someone says: Well, that went well! What does the speaker mean?", "מה הדובר מתכוון?", ["It went badly.", "It went well.", "I am proud.", "It was easy."], 0, "אירוניה: ההפך."),
    ],
  ),
  lesson(
    "Review: register (חזרה: משלב)",
    "חזרה: מילים רשמיות, קיצורים, נימוס וטון. לפני שכותבים שאלו: מי הקורא ומה המטרה?",
    [
      pick("Which word is more formal than 'buy'?", "איזו מילה רשמית מ-buy?", ["purchase", "get", "pick up", "grab"], 0, "purchase."),
      gap("___ you mind closing the door?", ["Would", "Can", "Are", "Will to"], 0, "Would you mind."),
      gap("We ___ to announce a new plan.", ["are pleased", "pleased", "are pleasing", "please"], 0, "are pleased to."),
    ],
  ),
  // --- Week 22: rhetoric: emphasis, irony and understatement -------------------
  lesson(
    "Questions that need no answer (שאלות רטוריות)",
    "שאלה שלא מחכה לתשובה: Who cares? = לאף אחד לא אכפת. What difference does it make? Isn't it obvious? משמשת להדגשה בנאום ובכתיבה.",
    [
      pick("What does the question Who cares really mean?", "מה באמת פירוש Who cares?", ["Nobody cares.", "Someone must care.", "Please ask someone.", "I do not know."], 0, "לאף אחד לא אכפת."),
      gap("What ___ does it make?", ["difference", "different", "differently", "differences"], 0, "What difference does it make?"),
      gap("Isn't it ___ that we need help?", ["obvious", "obviously", "obvious of", "obvious to"], 0, "Isn't it obvious?"),
    ],
  ),
  lesson(
    "Repetition and the rule of three (חזרה ושלישייה)",
    "חזרה מדגישה: We shall not give up. We shall not stop. We shall not fail. שלישייה נשמעת שלמה ומשכנעת: We came, we worked, we won. Government of the people, by the people, for the people.",
    [
      gap("We came, we worked, we ___.", ["won", "win", "winning", "wins"], 0, "שלישייה."),
      gap("We shall not give up. We shall not ___. We shall not fail.", ["stop", "stopped", "stopping", "stops"], 0, "חזרה."),
      pick("Why do speakers use three examples?", "למה משתמשים בשלושה דברים?", ["It sounds complete and strong.", "It is shorter.", "It is more formal.", "It is simpler to spell."], 0, "הכלל של שלוש."),
    ],
  ),
  lesson(
    "Saying less and saying the opposite (המעטה ואירוניה)",
    "המעטה אומרת פחות ממה שנכון: It was a bit cold (בשלג של מינוס עשרים). אירוניה אומרת את ההפך: What lovely weather! (בגשם). שניהם דורשים הקשר.",
    [
      pick("Which sentence says much less than the truth about a very big storm?", "מה המעטה לסופה גדולה?", ["It was a bit windy.", "It was a disaster.", "It was the worst storm ever.", "Everyone was terrified."], 0, "המעטה."),
      pick("In the rain, someone says: What lovely weather! What does the speaker mean?", "מה הדובר אומר בגשם?", ["The weather is bad.", "The weather is good.", "I love the rain.", "It is warm."], 0, "אירוניה."),
      gap("It's ___ a problem, just a small matter.", ["hardly", "highly", "greatly", "fully"], 0, "hardly = כמעט לא."),
    ],
  ),
  lesson(
    "Metaphor and comparison (מטאפורה ודימוי)",
    "דימוי משתמש ב-like או as: as brave as a lion, as quiet as a mouse, like a star. מטאפורה אומרת שדבר אחד הוא דבר אחר: Time is money. The world is a stage. Life is a journey.",
    [
      gap("She is as brave as a ___.", ["lion", "mouse", "dog", "bird"], 0, "דימוי."),
      gap("Time ___ money.", ["is", "like", "as", "looks"], 0, "מטאפורה."),
      pick("Which sentence uses like to compare?", "איזה משפט הוא דימוי?", ["He ran like the wind.", "He was the wind.", "Wind is time.", "He ran fast."], 0, "like."),
    ],
  ),
  lesson(
    "Review: rhetoric (חזרה: רטוריקה)",
    "חזרה: שאלות רטוריות, חזרה, המעטה, אירוניה ודימוי. אלה כלים שנותנים לדיבור ולכתיבה כוח.",
    [
      pick("Which sentence is a question that needs no answer?", "איזה משפט הוא שאלה רטורית?", ["Who doesn't want to be happy?", "What time is it?", "Where is the bank?", "Can you spell it?"], 0, "שאלה רטורית."),
      gap("He is as ___ as a mouse.", ["quiet", "quietly", "quieter", "more quiet"], 0, "as ... as."),
      pick("What is the effect of repeating a phrase?", "מה ההשפעה של חזרה?", ["It makes the idea stronger.", "It makes the text shorter.", "It makes the text formal.", "It hides the idea."], 0, "חיזוק."),
    ],
  ),
  // --- Week 23: style and punctuation -----------------------------------------
  lesson(
    "Small marks in writing: lists and extra information (פיסוק: פסיקים)",
    "פסיק מפריד בין פריטים: I bought bread, milk and eggs. אחרי פתיח: However, we stayed. סביב מידע נוסף: My brother, who lives abroad, is a doctor. בלי פסיקים המשמעות משתנה.",
    [
      pick("Which sentence is written correctly?", "איזה משפט כתוב נכון?", ["My brother, who lives abroad, is a doctor.", "My brother who, lives abroad is a doctor.", "My, brother who lives abroad, is a doctor.", "My brother who lives, abroad is a doctor."], 0, "מידע נוסף בין פסיקים."),
      pick("Which sentence about staying home is correct?", "איזה משפט כתוב נכון? (שימו לב לפסיק)", ["However, we stayed at home.", "However we, stayed at home.", "However we stayed, at home.", "However we stayed at, home."], 0, "אחרי מילת קישור בתחילת המשפט, כמו However, שמים פסיק."),
      pick("Which list is correct?", "איזו רשימה נכונה?", ["I bought bread, milk and eggs.", "I bought, bread milk and eggs.", "I bought bread milk, and eggs.", "I, bought bread milk and eggs."], 0, "פסיקים בין פריטים."),
    ],
  ),
  lesson(
    "Joining and explaining (נקודה-פסיק, נקודותיים וקו מפריד)",
    "נקודה-פסיק מחברת שני משפטים קרובים: It was late; we went home. נקודותיים מציגות הסבר או רשימה: He had one wish: peace. קו מפריד מדגיש: She won — at last — after ten years.",
    [
      pick("Which sentence joins two close sentences correctly?", "איזה משפט משתמש נכון בנקודה-פסיק?", ["It was late; we went home.", "It was; late we went home.", "It was late we; went home.", "It; was late we went home."], 0, "בין שני משפטים."),
      pick("Which sentence introduces an explanation correctly?", "איזה משפט משתמש נכון בנקודותיים?", ["He had one wish: peace.", "He had: one wish peace.", "He: had one wish peace.", "He had one: wish peace."], 0, "הסבר."),
      gap("The box contained three things: a book, a pen ___ a key.", ["and", "but", "or of", "so"], 0, "רשימה."),
    ],
  ),
  lesson(
    "Apostrophes and quotation marks (גרש וציטוט)",
    "גרש מראה בעלות: the boy's book (ספר של ילד), the boys' books (של כמה ילדים). וגם קיצור: it's = it is. its הוא בעלות בלי גרש. מצטטים במרכאות: She said, \"I will come.\"",
    [
      gap("The ___ coat was wet.", ["boy's", "boys", "boy", "boyes"], 0, "בעלות של ילד אחד."),
      gap("___ raining again.", ["It's", "Its", "Its'", "Is"], 0, "it's = it is."),
      gap("The dog loves ___ food.", ["its", "it's", "its'", "it"], 0, "its = שלו."),
    ],
  ),
  lesson(
    "Paragraphs and topic sentences (פסקאות)",
    "פסקה אחת = רעיון אחד. משפט הנושא בהתחלה אומר מה הרעיון. אחריו באים הסבר, דוגמה ומשפט סיום. פסקה חדשה בכל רעיון חדש.",
    [
      pick("What does a topic sentence do?", "מה עושה משפט נושא?", ["It says the main idea of the paragraph.", "It ends the essay.", "It lists every example.", "It repeats the title."], 0, "משפט נושא."),
      pick("When should you start a new paragraph?", "מתי מתחילים פסקה חדשה?", ["When you start a new idea.", "After every sentence.", "Only at the end.", "Never."], 0, "רעיון חדש."),
      pick("Where is the topic sentence usually?", "איפה בדרך כלל משפט הנושא?", ["At the beginning.", "In the middle of the example.", "After the conclusion.", "In the title only."], 0, "בהתחלה."),
    ],
  ),
  lesson(
    "Review: style and punctuation (חזרה: סגנון ופיסוק)",
    "חזרה: פסיק, נקודה-פסיק, נקודותיים, גרש ופסקאות. פיסוק טוב הוא הקול של הכותב.",
    [
      pick("Which sentence is correct?", "איזה משפט נכון?", ["The teacher's desk was empty.", "The teachers desk's was empty.", "The teacher desk's was empty.", "The teachers' desks' empty."], 0, "גרש."),
      gap("It was cold, ___ we stayed in.", ["so", "but", "or if", "although"], 0, "תוצאה."),
      pick("Which sentence is written correctly?", "איזה משפט כתוב נכון?", ["After lunch, we went home.", "After, lunch we went home.", "After lunch we, went home.", "After lunch we went, home."], 0, "פסיק אחרי פתיח."),
    ],
  ),
  // --- Week 24: final review --------------------------------------------------
  lesson(
    "Final review: tenses, conditionals and modals (חזרה סופית: זמנים ותנאים)",
    "חזרה: זמנים, תנאי, wish והיפוך, ומודלים של הסקה. אלה היסודות שכל כותב ברמה גבוהה שולט בהם.",
    [
      gap("If I had known, I ___ you.", ["would have told", "would tell", "will tell", "told"], 0, "תנאי בעבר."),
      gap("He ___ left; his coat is gone.", ["must have", "can", "should", "might to"], 0, "הסקה."),
      gap("Never ___ I seen such a crowd.", ["have", "had to", "was", "did"], 0, "היפוך."),
    ],
  ),
  lesson(
    "Final review: structures (חזרה סופית: מבנים)",
    "חזרה: משפטי הדגשה, סביל, פסוקיות קצרות ושם עצם. כך כותבים טקסט צפוף וברור.",
    [
      gap("It was my sister ___ found the answer.", ["who", "which", "what", "whose"], 0, "הדגשה."),
      gap("___ the report, she went home.", ["Having finished", "Having finish", "Finishes", "Finish"], 0, "פסוקית מושלמת."),
      gap("The report ___ by next week.", ["will have been finished", "will finish", "finished", "is finish"], 0, "סביל בעתיד מושלם."),
    ],
  ),
  lesson(
    "Final review: connectors and stance (חזרה סופית: קישור ועמדה)",
    "חזרה: מילות קישור, ריכוך ועמדה. מילות הקישור בונות את הטיעון, והריכוך מראה זהירות.",
    [
      gap("Prices rose; ___, demand fell.", ["consequently", "although", "despite", "whereas"], 0, "תוצאה."),
      gap("We can't be sure yet, but the results ___ that the method works.", ["suggest", "prove", "order", "insist"], 0, "ריכוך."),
      gap("___ the delay, we arrived on time.", ["Despite", "Although", "Because", "Unless"], 0, "ויתור."),
    ],
  ),
  lesson(
    "Final review: reporting and vocabulary (חזרה סופית: דיווח ואוצר מילים)",
    "חזרה: פעלי דיווח, צירופים, ניבים ופעלים עם מילית. ללמוד מילים בצירוף, ולא לבד.",
    [
      gap("He ___ taking the money.", ["denied", "promised", "refused", "offered"], 0, "deny + ing."),
      gap("We must ___ a decision by Friday.", ["make", "do", "give", "put"], 0, "make a decision."),
      gap("They called ___ the meeting.", ["off", "on", "in", "at"], 0, "called off."),
    ],
  ),
  lesson(
    "Final review: writing well at C2 (חזרה סופית: כתיבה ברמה גבוהה)",
    "סיכום הקורס: בחרו משלב, קשרו רעיונות, רככו טענות, הדגישו מה שחשוב ופסקו נכון. זו רמת הכתיבה של דובר שולט.",
    [
      pick("Which phrase makes a claim softer?", "איזה כלי מרכך טענה?", ["It seems that ...", "Everyone knows that ...", "Obviously ...", "It is a fact that ..."], 0, "ריכוך."),
      pick("Which linker shows contrast?", "איזו מילה מראה ניגוד?", ["however", "moreover", "therefore", "besides"], 0, "ניגוד."),
      pick("Which sentence is written correctly?", "איזה משפט כתוב נכון?", ["My sister, who lives abroad, called me.", "My sister who, lives abroad called me.", "My, sister who lives abroad called me.", "My sister who lives, abroad called me."], 0, "מידע נוסף בין פסיקים."),
    ],
  ),
];
