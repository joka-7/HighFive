// Round 34 of additional Reading and Listening content — C1, batch 5 (20 + 20).
//
// Themes: environment, nature and animals. Same shape as the earlier rounds.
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

export const MORE_READINGS34 = {
  C1: [
    R(
      "The Importance of Wetlands (חשיבותן של ביצות)",
      "Wetlands are often seen as useless land, yet they perform essential tasks. They absorb floodwater, clean polluted streams and provide homes for countless birds and fish. In many regions, however, wetlands have been drained to make room for farms and towns, and scientists now warn that their loss makes floods more severe.",
      "ביצות נתפסות לעיתים קרובות כאדמה חסרת תועלת, אבל הן מבצעות משימות חיוניות. הן סופגות מי שיטפון, מנקות נחלים מזוהמים ומספקות בתים לאינספור ציפורים ודגים. באזורים רבים, עם זאת, ביצות יובשו כדי לפנות מקום לחוות ולעיירות, ומדענים מזהירים כעת שאובדנן מחמיר שיטפונות.",
      [["absorb", "verb", "לספוג", "Towels absorb water.", "לספוג"], ["drained", "verb", "הוציא מים", "They drained the pond.", "ניקז"]],
      [["What do wetlands absorb?", "מה ביצות סופגות?", ["Floodwater", "Sunlight", "Noise", "Heat only"], ["מי שיטפון", "אור שמש", "רעש", "רק חום"], "כתוב 'absorb floodwater'."], ["What does their loss cause?", "למה גורם אובדנן?", ["More severe floods", "Cleaner water", "More birds", "Cooler air"], ["שיטפונות חמורים יותר", "מים נקיים יותר", "יותר ציפורים", "אוויר קריר יותר"], "כתוב 'floods more severe'."]],
    ),
    R(
      "Coral Reefs under Threat (שוניות אלמוגים בסכנה)",
      "Coral reefs cover a tiny fraction of the ocean floor, yet they support a quarter of all marine species. When the water becomes too warm, corals expel the tiny algae that give them color and food, a process known as bleaching. Reefs can recover if conditions improve, but repeated heat waves leave them little time.",
      "שוניות אלמוגים מכסות שבריר זעיר מקרקעית האוקיינוס, אבל הן תומכות ברבע מכל מיני הים. כשהמים מתחממים יותר מדי, אלמוגים מגרשים את האצות הזעירות שנותנות להם צבע ומזון, תהליך שנקרא הלבנה. שוניות יכולות להתאושש אם התנאים משתפרים, אבל גלי חום חוזרים משאירים להן מעט זמן.",
      [["marine", "adjective", "קשור לים", "Marine life.", "ימי"], ["bleaching", "noun", "איבוד צבע", "The bleaching of coral.", "הלבנה"]],
      [["What do reefs support?", "במה שוניות תומכות?", ["A quarter of marine species", "All fish", "Most land animals", "Ships"], ["רבע ממיני הים", "כל הדגים", "רוב בעלי החיים ביבשה", "ספינות"], "כתוב 'a quarter of all marine species'."], ["What causes bleaching?", "מה גורם להלבנה?", ["Water that is too warm", "Cold water", "Too much food", "Noise"], ["מים חמים מדי", "מים קרים", "יותר מדי אוכל", "רעש"], "כתוב 'too warm'."]],
    ),
    R(
      "Why Forests Matter (למה יערות חשובים)",
      "Forests store carbon, regulate rainfall and shelter most of the world's land animals. When trees are cut down faster than they grow back, all of these services are weakened. Conservation groups therefore encourage the planting of native species and the protection of old forests, whose complex ecosystems cannot be replaced quickly.",
      "יערות אוגרים פחמן, מווסתים גשם ומספקים מחסה לרוב בעלי החיים ביבשה. כשעצים נכרתים מהר יותר מכפי שהם צומחים בחזרה, כל השירותים האלה נחלשים. ארגוני שימור מעודדים לכן שתילת מינים מקומיים והגנה על יערות ישנים, שאת המערכות האקולוגיות המורכבות שלהם אי אפשר להחליף במהירות.",
      [["regulate", "verb", "לשלוט בכמות", "Trees regulate temperature.", "לווסת"], ["native", "adjective", "מקומי", "A native plant.", "מקומי"]],
      [["What do forests store?", "מה יערות אוגרים?", ["Carbon", "Oil", "Gold", "Gas"], ["פחמן", "נפט", "זהב", "גז"], "כתוב 'store carbon'."], ["What do conservation groups encourage?", "מה ארגוני שימור מעודדים?", ["Planting native species", "Cutting trees", "Building roads", "Mining"], ["שתילת מינים מקומיים", "כריתת עצים", "בניית כבישים", "כרייה"], "כתוב 'planting of native species'."]],
    ),
    R(
      "The Return of the Wolves (שובם של הזאבים)",
      "When wolves were reintroduced to one large national park, the effects spread through the whole ecosystem. The deer, no longer free to graze everywhere, moved away from the riverbanks, and young trees began to grow again. Birds, beavers and fish followed. The story is often cited to show how one animal can change a landscape.",
      "כשזאבים הוחזרו לפארק לאומי גדול אחד, ההשפעות התפשטו בכל המערכת האקולוגית. האיילים, שכבר לא היו חופשיים לרעות בכל מקום, התרחקו מגדות הנהרות, ועצים צעירים התחילו לצמוח שוב. ציפורים, בונים ודגים באו אחריהם. הסיפור מצוטט לעיתים קרובות כדי להראות איך חיה אחת יכולה לשנות נוף.",
      [["graze", "verb", "לאכול עשב", "Cows graze in the field.", "לרעות"], ["cited", "verb", "הוזכר כדוגמה", "The case is often cited.", "מצוטט"]],
      [["What happened to the deer?", "מה קרה לאיילים?", ["They moved from riverbanks", "They grew", "They disappeared", "They slept"], ["התרחקו מגדות הנהרות", "גדלו", "נעלמו", "ישנו"], "כתוב 'moved away from the riverbanks'."], ["What does the story show?", "מה הסיפור מראה?", ["One animal can change a landscape", "Wolves are dangerous", "Deer are fast", "Parks are small"], ["חיה אחת יכולה לשנות נוף", "זאבים מסוכנים", "איילים מהירים", "פארקים קטנים"], "כתוב 'change a landscape'."]],
    ),
    R(
      "Plastic in the Oceans (פלסטיק באוקיינוסים)",
      "Millions of tons of plastic enter the oceans every year. Larger pieces trap and injure animals, while smaller fragments are swallowed by fish and enter the food chain. Cleaning the sea is extremely difficult, so experts emphasize prevention: better waste collection, fewer disposable items and materials that break down safely.",
      "מיליוני טונות של פלסטיק נכנסים לאוקיינוסים בכל שנה. חתיכות גדולות לוכדות ופוצעות בעלי חיים, ואילו שברים קטנים נבלעים בידי דגים ונכנסים לשרשרת המזון. ניקוי הים קשה מאוד, ולכן מומחים מדגישים מניעה: איסוף פסולת טוב יותר, פחות פריטים חד פעמיים וחומרים שמתפרקים בבטחה.",
      [["fragments", "noun", "חתיכות קטנות", "Fragments of glass.", "שברים"], ["disposable", "adjective", "שזורקים אחרי שימוש", "Disposable cups.", "חד פעמי"]],
      [["What do small fragments do?", "מה שברים קטנים עושים?", ["Enter the food chain", "Make noise", "Cool the sea", "Feed plants"], ["נכנסים לשרשרת המזון", "עושים רעש", "מקררים את הים", "מזינים צמחים"], "כתוב 'enter the food chain'."], ["What do experts emphasize?", "מה מומחים מדגישים?", ["Prevention", "Swimming", "Fishing", "Mining"], ["מניעה", "שחייה", "דיג", "כרייה"], "כתוב 'prevention'."]],
    ),
    R(
      "The Migration of Birds (נדידת ציפורים)",
      "Each autumn, billions of birds travel thousands of kilometers to warmer regions. Some navigate by the stars, others by the Earth's magnetic field, and many follow routes that their ancestors used for centuries. Yet lights from large cities and new buildings can confuse them, and conservationists ask owners to switch off lights at night during the busiest weeks.",
      "בכל סתיו מיליארדי ציפורים נודדות אלפי קילומטרים לאזורים חמים יותר. חלקן מנווטות לפי הכוכבים, אחרות לפי השדה המגנטי של כדור הארץ, ורבות עוקבות אחרי מסלולים שאבותיהן השתמשו בהם מאות שנים. ובכל זאת, אורות מערים גדולות ומבנים חדשים יכולים לבלבל אותן, ושומרי טבע מבקשים מבעלי המבנים לכבות אורות בלילה בשבועות העמוסים ביותר.",
      [["navigate", "verb", "למצוא את הדרך", "Sailors navigate by the stars.", "לנווט"], ["ancestors", "noun", "אבות קדמונים", "Our ancestors lived here.", "אבות"]],
      [["How do some birds navigate?", "איך חלק מהציפורים מנווטות?", ["By the stars", "By radio", "By maps", "By smell only"], ["לפי הכוכבים", "ברדיו", "במפות", "רק בריח"], "כתוב 'by the stars'."], ["What can confuse them?", "מה יכול לבלבל אותן?", ["City lights", "Rain", "Snow", "Wind"], ["אורות העיר", "גשם", "שלג", "רוח"], "כתוב 'lights from large cities'."]],
    ),
    R(
      "A Garden in the City (גן בעיר)",
      "On the roofs and balconies of many cities, residents are creating small gardens. These green spaces provide fresh vegetables, cool the air in summer and offer a place for bees and butterflies. Beyond the practical benefits, tending a plant gives city dwellers a daily link with the changing seasons.",
      "על גגות ומרפסות בערים רבות תושבים יוצרים גנים קטנים. המרחבים הירוקים האלה מספקים ירקות טריים, מקררים את האוויר בקיץ ומציעים מקום לדבורים ולפרפרים. מעבר ליתרונות המעשיים, טיפול בצמח נותן לתושבי ערים קשר יומיומי עם עונות השנה המשתנות.",
      [["balconies", "noun", "מרפסות", "Flowers on the balconies.", "מרפסות"], ["tending", "verb", "מטפל", "She is tending the garden.", "מטפל"]],
      [["Where are small gardens created?", "איפה גנים קטנים נוצרים?", ["On roofs and balconies", "In deserts", "Under bridges", "In schools only"], ["על גגות ומרפסות", "במדבריות", "מתחת לגשרים", "רק בבתי ספר"], "כתוב 'roofs and balconies'."], ["What do gardens cool?", "מה גנים מקררים?", ["The air in summer", "The ground", "The water", "The wind"], ["את האוויר בקיץ", "את הקרקע", "את המים", "את הרוח"], "כתוב 'cool the air in summer'."]],
    ),
    R(
      "The Silent Spring (האביב הדומם)",
      "In the middle of the twentieth century, a writer warned that chemicals used on farms were poisoning birds and rivers. At first, she was attacked by powerful companies, but careful evidence supported her claims. Her book is often credited with starting the modern environmental movement, and it led to bans on several dangerous substances.",
      "באמצע המאה העשרים כותבת הזהירה שכימיקלים שנעשה בהם שימוש בחוות מרעילים ציפורים ונהרות. בהתחלה תקפו אותה חברות חזקות, אבל ראיות קפדניות תמכו בטענותיה. לספרה מיוחסת לעיתים קרובות תחילתה של התנועה הסביבתית המודרנית, והוא הוביל לאיסור על כמה חומרים מסוכנים.",
      [["poisoning", "verb", "מרעיל", "The water was poisoning fish.", "מרעיל"], ["substances", "noun", "חומרים", "Dangerous substances.", "חומרים"]],
      [["What did the writer warn about?", "על מה הכותבת הזהירה?", ["Chemicals poisoning birds and rivers", "Noise", "Traffic", "Cold"], ["כימיקלים שמרעילים ציפורים ונהרות", "רעש", "תנועה", "קור"], "כתוב 'poisoning birds and rivers'."], ["What did the book lead to?", "למה הספר הוביל?", ["Bans on dangerous substances", "A new farm", "A new road", "A war"], ["איסור על חומרים מסוכנים", "חווה חדשה", "כביש חדש", "מלחמה"], "כתוב 'bans on several dangerous substances'."]],
    ),
    R(
      "Glaciers on the Move (קרחונים בתנועה)",
      "Glaciers are rivers of ice that flow very slowly under their own weight. In many mountain ranges, they are now shrinking quickly. Millions of people depend on their meltwater for drinking and farming, so a lasting loss would threaten food and water supplies far from the mountains themselves.",
      "קרחונים הם נהרות של קרח שזורמים לאט מאוד תחת משקלם. ברכסי הרים רבים הם מתכווצים כעת במהירות. מיליוני אנשים תלויים במי ההמסה שלהם לשתייה ולחקלאות, ולכן אובדן מתמשך יאיים על אספקת מזון ומים הרחק מההרים עצמם.",
      [["shrinking", "verb", "נעשה קטן יותר", "The lake is shrinking.", "מתכווץ"], ["meltwater", "noun", "מים מהמסת קרח", "Meltwater feeds the river.", "מי המסה"]],
      [["What are glaciers?", "מהם קרחונים?", ["Rivers of ice", "Lakes", "Clouds", "Mountains of rock"], ["נהרות של קרח", "אגמים", "עננים", "הרי סלע"], "כתוב 'rivers of ice'."], ["Who depends on meltwater?", "מי תלוי במי המסה?", ["Millions of people", "Only animals", "Only ships", "Nobody"], ["מיליוני אנשים", "רק בעלי חיים", "רק ספינות", "אף אחד"], "כתוב 'millions of people depend'."]],
    ),
    R(
      "The Secret Life of Trees (חייהם הסודיים של עצים)",
      "Beneath the forest floor, a network of fine threads links the roots of different trees. Through this network, trees seem to exchange nutrients and even send warnings about insects. The research is still developing, and some scientists urge caution, but it has already changed how many of us picture a forest: not as separate plants, but as a community.",
      "מתחת לקרקע היער רשת של חוטים דקים מקשרת בין שורשיהם של עצים שונים. דרך הרשת הזאת עצים כנראה מחליפים חומרי הזנה ואפילו שולחים אזהרות על חרקים. המחקר עדיין מתפתח, ומדענים מסוימים קוראים לזהירות, אבל הוא כבר שינה איך רבים מאיתנו מדמיינים יער: לא כצמחים נפרדים אלא כקהילה.",
      [["nutrients", "noun", "חומרים שהצמחים צריכים", "Plants need nutrients.", "חומרי הזנה"], ["caution", "noun", "זהירות", "Use caution.", "זהירות"]],
      [["What links tree roots?", "מה מחבר שורשים?", ["A network of fine threads", "Water pipes", "Stones", "Wires"], ["רשת חוטים דקים", "צינורות", "אבנים", "חוטי חשמל"], "כתוב 'network of fine threads'."], ["How do we now picture a forest?", "איך מדמיינים יער?", ["As a community", "As separate plants", "As wood", "As land"], ["כקהילה", "כצמחים נפרדים", "כעץ", "כאדמה"], "כתוב 'as a community'."]],
    ),
    R(
      "Saving the Rhino (להציל את הקרנף)",
      "The rhinoceros is hunted for its horn, which is made of the same material as human fingernails and has no proven medical value. Rangers protect the remaining animals, sometimes at great personal risk. Conservationists believe that lasting success depends on reducing the demand for horn, as well as on guarding the animals themselves.",
      "הקרנף נצוד בגלל קרנו, העשויה מאותו חומר כמו ציפורניים אנושיות ואין לה ערך רפואי מוכח. שומרים מגינים על החיות שנותרו, לפעמים בסיכון אישי גדול. שומרי טבע מאמינים שהצלחה מתמשכת תלויה בהפחתת הביקוש לקרן, וגם בשמירה על בעלי החיים עצמם.",
      [["rangers", "noun", "שומרי שמורות", "Rangers guard the park.", "שומרים"], ["demand", "noun", "רצון של קונים", "Demand is high.", "ביקוש"]],
      [["What is the horn made of?", "ממה הקרן עשויה?", ["The same material as fingernails", "Gold", "Stone", "Metal"], ["אותו חומר כמו ציפורניים", "זהב", "אבן", "מתכת"], "כתוב 'same material as human fingernails'."], ["What does lasting success need?", "מה הצלחה דורשת?", ["Reducing demand for horn", "More hunting", "Bigger zoos", "Cheaper horn"], ["הפחתת הביקוש לקרן", "יותר ציד", "גני חיות גדולים", "קרן זולה"], "כתוב 'reducing the demand'."]],
    ),
    R(
      "Rain Forests and Medicine (יערות גשם ורפואה)",
      "A great many of our medicines have their origins in plants, and the tropical rain forests contain thousands of species that scientists have never studied. Each time a forest is destroyed, a possible cure may disappear before it is discovered. For this reason, protecting biodiversity is not only an ethical duty but also a practical investment.",
      "הרבה מהתרופות שלנו מקורן בצמחים, ויערות הגשם הטרופיים מכילים אלפי מינים שמדענים מעולם לא חקרו. בכל פעם שיער נהרס, תרופה אפשרית עשויה להיעלם לפני שתתגלה. מסיבה זו, הגנה על מגוון ביולוגי אינה רק חובה אתית אלא גם השקעה מעשית.",
      [["tropical", "adjective", "מאזור חם וגשום", "A tropical island.", "טרופי"], ["biodiversity", "noun", "מגוון חיים", "Protect biodiversity.", "מגוון ביולוגי"]],
      [["Where do many medicines originate?", "מהיכן מגיעות תרופות רבות?", ["Plants", "Rocks", "Metals", "Oil"], ["צמחים", "סלעים", "מתכות", "נפט"], "כתוב 'origins in plants'."], ["Why protect biodiversity?", "למה להגן על המגוון הביולוגי?", ["It is an ethical and practical duty", "It is fun", "It is cheap", "It is easy"], ["חובה אתית ומעשית", "זה כיף", "זה זול", "זה קל"], "כתוב 'ethical duty... practical investment'."]],
    ),
    R(
      "Urban Foxes (שועלים עירוניים)",
      "In many cities, wild foxes have learned to live among people. They search for food in trash cans, rest under garden sheds and cross roads at night. Some residents enjoy watching them, while others complain about noise and mess. Wildlife experts advise people not to feed foxes, since it makes them lose their natural fear of humans.",
      "בערים רבות שועלי בר למדו לחיות בין אנשים. הם מחפשים אוכל בפחים, נחים מתחת למחסני גינה וחוצים כבישים בלילה. חלק מהתושבים נהנים לצפות בהם, ואחרים מתלוננים על רעש ולכלוך. מומחי חיות בר ממליצים לא להאכיל שועלים, כי זה גורם להם לאבד את פחדם הטבעי מבני אדם.",
      [["trash cans", "noun", "מכלים שזורקים לתוכם אשפה", "Put it in the trash can.", "פחי אשפה"], ["complain", "verb", "להתלונן", "They complain about noise.", "מתלוננים"]],
      [["Where do foxes search for food?", "איפה שועלים מחפשים אוכל?", ["In trash cans", "In schools", "In rivers", "In trees"], ["בפחים", "בבתי ספר", "בנהרות", "בעצים"], "כתוב 'in trash cans'."], ["Why not feed foxes?", "למה לא להאכיל שועלים?", ["They lose their natural fear", "They get fat", "They sleep", "They leave"], ["הם מאבדים פחד טבעי", "הם משמינים", "הם ישנים", "הם עוזבים"], "כתוב 'lose their natural fear'."]],
    ),
    R(
      "The Desert Blooms (המדבר פורח)",
      "After a rare heavy rain, parts of the desert burst into color. Seeds that have waited years in the dry soil sprout within days, and fields of flowers cover the ground. The display lasts only a few weeks, but it shows how living things can survive hard conditions by waiting patiently for the right moment.",
      "אחרי גשם כבד נדיר, חלקים מהמדבר מתמלאים פתאום בצבע. זרעים שחיכו שנים באדמה היבשה נובטים תוך ימים, ושדות פרחים מכסים את הקרקע. המראה נמשך רק כמה שבועות, אבל הוא מראה איך יצורים חיים יכולים לשרוד תנאים קשים בכך שהם מחכים בסבלנות לרגע המתאים.",
      [["sprout", "verb", "להתחיל לצמוח", "Seeds sprout in spring.", "לנבוט"], ["display", "noun", "הצגה לעיני כולם", "A beautiful display.", "מראה"]],
      [["What happens after rare heavy rain?", "מה קורה אחרי גשם כבד נדיר?", ["The desert bursts into color", "The desert dries", "The sand moves", "Animals leave"], ["המדבר מתמלא פתאום בצבע", "המדבר מתייבש", "החול זז", "בעלי חיים עוזבים"], "כתוב 'burst into color'."], ["How long does the display last?", "כמה זמן המראה נמשך?", ["A few weeks", "Many years", "One hour", "A day"], ["כמה שבועות", "שנים רבות", "שעה", "יום"], "כתוב 'only a few weeks'."]],
    ),
    R(
      "Composting at Home (קומפוסט בבית)",
      "About a third of household waste is food scraps, which release a harmful gas when buried in landfills. Composting turns these scraps into rich soil instead. The process needs little more than a container, some dry leaves and a few weeks of patience, and the result can feed vegetables and flowers.",
      "בערך שליש מהפסולת הביתית הוא שאריות אוכל, שמשחררות גז מזיק כשהן נקברות במטמנות. קומפוסט הופך את השאריות האלה לאדמה עשירה במקום זאת. התהליך לא דורש הרבה מעבר לכלי, קצת עלים יבשים וכמה שבועות של סבלנות, והתוצאה יכולה להזין ירקות ופרחים.",
      [["scraps", "noun", "שאריות קטנות", "Food scraps.", "שאריות"], ["landfills", "noun", "מקומות לקבורת פסולת", "The landfill is full.", "מטמנות"]],
      [["What fraction of household waste is food scraps?", "איזה חלק מהפסולת הביתית הוא שאריות אוכל?", ["About a third", "Half", "A tenth", "All"], ["בערך שליש", "חצי", "עשירית", "הכול"], "כתוב 'about a third'."], ["What does composting produce?", "מה קומפוסט מייצר?", ["Rich soil", "Gas", "Water", "Metal"], ["אדמה עשירה", "גז", "מים", "מתכת"], "כתוב 'rich soil'."]],
    ),
    R(
      "The Honeybee Dance (ריקוד הדבורים)",
      "A honeybee that finds a good source of food returns to the hive and performs a dance. The angle of the dance shows the direction of the flowers relative to the sun, and its length tells how far away they are. Remarkably, the other bees decode this message and fly straight to the spot.",
      "דבורת דבש שמוצאת מקור מזון טוב חוזרת לכוורת ומבצעת ריקוד. זווית הריקוד מראה את כיוון הפרחים ביחס לשמש, ואורכו מספר כמה רחוק הם. למרבה הפלא, שאר הדבורים מפענחות את המסר ועפות ישר למקום.",
      [["hive", "noun", "הבית של דבורים", "Bees live in a hive.", "כוורת"], ["decode", "verb", "לפענח", "Decode the message.", "לפענח"]],
      [["What does the dance show?", "מה הריקוד מראה?", ["Direction and distance of food", "Danger", "Weather", "The queen"], ["כיוון ומרחק של מזון", "סכנה", "מזג אוויר", "המלכה"], "כתוב 'direction... how far'."], ["What do other bees do?", "מה שאר הדבורים עושות?", ["Fly straight to the spot", "Ignore it", "Sleep", "Dance too"], ["עפות ישר למקום", "מתעלמות", "ישנות", "רוקדות גם"], "כתוב 'fly straight to the spot'."]],
    ),
    R(
      "Sustainable Fishing (דיג בר קיימא)",
      "For decades, fishing fleets took more fish than the oceans could replace, and several species nearly vanished. Quotas and protected areas have helped some populations to recover. Consumers can also help by choosing fish from sustainable sources, which are usually marked with an official label.",
      "במשך עשורים ציי דיג לקחו יותר דגים ממה שהאוקיינוסים יכלו להחליף, וכמה מינים כמעט נעלמו. מכסות ואזורים מוגנים עזרו לחלק מהאוכלוסיות להתאושש. גם צרכנים יכולים לעזור בבחירת דגים ממקורות בני קיימא, שבדרך כלל מסומנים בתווית רשמית.",
      [["quotas", "noun", "מגבלות כמות", "Fishing quotas.", "מכסות"], ["sustainable", "adjective", "לא מרוקן משאבים", "Sustainable farming.", "בר קיימא"]],
      [["What did fleets take?", "מה הציים לקחו?", ["More fish than could be replaced", "Less fish", "Only small fish", "Nothing"], ["יותר דגים ממה שאפשר להחליף", "פחות דגים", "רק דגים קטנים", "כלום"], "כתוב 'more fish than the oceans could replace'."], ["How can consumers help?", "איך צרכנים יכולים לעזור?", ["Choose sustainable fish", "Eat more fish", "Buy cheap fish", "Stop eating"], ["לבחור דגים בני קיימא", "לאכול יותר דגים", "לקנות דגים זולים", "להפסיק לאכול"], "כתוב 'sustainable sources'."]],
    ),
    R(
      "A Valley Restored (עמק משוקם)",
      "For many years, a river valley was ruined by mining. Then, a group of volunteers began planting trees, removing waste and rebuilding the banks. Within a decade, fish returned to the water and birds nested in the new woods. Their work shows that damaged land can heal when people commit to the task for the long term.",
      "במשך שנים רבות עמק נהר נהרס בגלל כרייה. אז קבוצת מתנדבים התחילה לשתול עצים, להוציא פסולת ולבנות מחדש את הגדות. תוך עשור דגים חזרו למים וציפורים קיננו ביערות החדשים. עבודתם מראה שאדמה פגועה יכולה להחלים כשאנשים מתחייבים למשימה לטווח ארוך.",
      [["mining", "noun", "הוצאת מתכות מהאדמה", "Coal mining.", "כרייה"], ["nested", "verb", "בנה קן", "Birds nested here.", "קיננו"]],
      [["What ruined the valley?", "מה הרס את העמק?", ["Mining", "Floods", "Fire", "War"], ["כרייה", "שיטפונות", "אש", "מלחמה"], "כתוב 'ruined by mining'."], ["What returned within a decade?", "מה חזר תוך עשור?", ["Fish and birds", "Miners", "Cars", "Houses"], ["דגים וציפורים", "כורים", "מכוניות", "בתים"], "כתוב 'fish returned... birds nested'."]],
    ),
    R(
      "Why Elephants Remember (למה פילים זוכרים)",
      "Elephants are famous for their long memories, and there is good evidence behind the reputation. The oldest females lead their herds to water holes they visited decades earlier, even through droughts. Younger members learn from them, which is one reason why the loss of older elephants, through hunting, harms the whole group.",
      "פילים מפורסמים בזיכרונם הארוך, ויש ראיות טובות מאחורי המוניטין. הנקבות המבוגרות ביותר מובילות את העדרים לבורות מים שביקרו בהם לפני עשורים, גם בבצורות. חברי העדר הצעירים לומדים מהן, וזו אחת הסיבות לכך שאובדן פילים מבוגרים, בגלל ציד, פוגע בקבוצה כולה.",
      [["droughts", "noun", "תקופות בלי גשם", "Droughts harmed crops.", "בצורות"], ["decades", "noun", "עשורים", "Decades of work.", "עשורים"]],
      [["Who leads the herd?", "מי מוביל את העדר?", ["The oldest females", "The young males", "The babies", "Humans"], ["הנקבות המבוגרות", "הזכרים הצעירים", "הגורים", "בני אדם"], "כתוב 'oldest females lead'."], ["What harms the group?", "מה פוגע בקבוצה?", ["Losing older elephants", "Rain", "Sleep", "Food"], ["אובדן פילים מבוגרים", "גשם", "שינה", "אוכל"], "כתוב 'loss of older elephants'."]],
    ),
  ],
};

export const MORE_LISTENINGS34 = {
  C1: [
    L(
      "Good morning, and welcome to our nature reserve. Please stay on the marked paths, because the grass on either side is home to nesting birds. Dogs must be kept on a leash at all times. If you are lucky, you may see deer in the early morning near the lake. We ask all visitors to take their trash home.",
      "בוקר טוב, וברוכים הבאים לשמורת הטבע שלנו. אנא הישארו בשבילים המסומנים, כי העשב משני הצדדים הוא בית לציפורים מקננות. כלבים חייבים להישאר ברצועה בכל עת. אם יתמזל מזלכם, תוכלו לראות איילים מוקדם בבוקר ליד האגם. אנו מבקשים מכל המבקרים לקחת איתם את האשפה הביתה.",
      [["Why stay on paths?", "למה להישאר בשבילים?", ["Birds nest in the grass", "It is muddy", "It is dark", "It is cold"], ["ציפורים מקננות בעשב", "בוצי", "חשוך", "קר"], "נאמר 'home to nesting birds'."], ["Where may deer be seen?", "איפה אפשר לראות איילים?", ["Near the lake", "At the gate", "In the parking lot", "On the roof"], ["ליד האגם", "בשער", "בחניה", "על הגג"], "נאמר 'near the lake'."]],
    ),
    L(
      "I used to throw away everything: bottles, cans, even food. One day, my daughter asked me where it all went, and I had no answer. That question changed my habits. Now we recycle, compost and buy only what we need. It was strange at first, but today it feels like the natural way to live.",
      "פעם זרקתי הכול: בקבוקים, פחיות, אפילו אוכל. יום אחד בתי שאלה אותי לאן הכול הולך, ולא הייתה לי תשובה. השאלה הזאת שינתה את ההרגלים שלי. עכשיו אנחנו ממחזרים, עושים קומפוסט וקונים רק מה שאנחנו צריכים. בהתחלה זה היה מוזר, אבל היום זה מרגיש כמו הדרך הטבעית לחיות.",
      [["What changed his habits?", "מה שינה את הרגליו?", ["His daughter's question", "A law", "A book", "A bill"], ["שאלת בתו", "חוק", "ספר", "חשבון"], "נאמר 'my daughter asked'."], ["What do they do now?", "מה הם עושים?", ["Recycle and compost", "Burn waste", "Buy more", "Move to a new home"], ["ממחזרים ועושים קומפוסט", "שורפים", "קונים יותר", "עוברים"], "נאמר 'recycle, compost'."]],
    ),
    L(
      "Today's lecture is about migration. Every year, a small bird weighing less than a golf ball flies from the northeast of North America to South America without stopping to rest on land. Scientists once thought such a journey was impossible. Tracking devices have now confirmed it, and researchers are still trying to understand how the bird finds its way.",
      "ההרצאה היום עוסקת בנדידה. בכל שנה ציפור קטנה ששוקלת פחות מכדור גולף עפה מצפון־מזרח אמריקה הצפונית לדרום אמריקה בלי לעצור לנוח ביבשה. מדענים חשבו פעם שמסע כזה בלתי אפשרי. מכשירי מעקב אישרו זאת כעת, וחוקרים עדיין מנסים להבין איך הציפור מוצאת את דרכה.",
      [["How heavy is the bird?", "כמה שוקלת הציפור?", ["Less than a golf ball", "A kilogram", "A stone", "A shoe"], ["פחות מכדור גולף", "קילוגרם", "אבן", "נעל"], "נאמר 'less than a golf ball'."], ["What do researchers still want to know?", "מה חוקרים רוצים לדעת?", ["How it finds its way", "How heavy it is", "Where it sleeps", "What it eats"], ["איך היא מוצאת את דרכה", "כמה היא שוקלת", "איפה היא ישנה", "מה היא אוכלת"], "נאמר 'how the bird finds its way'."]],
    ),
    L(
      "This is the weather and travel update. Heavy snow has closed several mountain roads, and drivers are advised to avoid unnecessary travel. Trains in the north are running with delays of up to an hour. The weather service expects the snow to turn to rain by midday, and warns that rivers may rise quickly in the afternoon.",
      "זהו עדכון מזג האוויר והתחבורה. שלג כבד סגר כמה כבישי הרים, ונהגים מתבקשים להימנע מנסיעות מיותרות. רכבות בצפון פועלות באיחורים של עד שעה. שירות מזג האוויר מצפה שהשלג יהפוך לגשם עד הצהריים, ומזהיר שמפלס הנהרות עלול לעלות במהירות אחר הצהריים.",
      [["What has closed roads?", "מה סגר כבישים?", ["Heavy snow", "An accident", "A festival", "A strike"], ["שלג כבד", "תאונה", "פסטיבל", "שביתה"], "נאמר 'heavy snow'."], ["What may rise quickly?", "מה עלול לעלות מהר?", ["Rivers", "Prices", "Trains", "Mountains"], ["נהרות", "מחירים", "רכבות", "הרים"], "נאמר 'rivers may rise'."]],
    ),
    L(
      "When I was a child, I spent summers on my uncle's farm. He showed me how to listen to the land: the sound of wind telling him when rain was near, the color of the sky before a storm. Today, I am a scientist, and I still believe that careful observation is where all real knowledge begins.",
      "כשהייתי ילד, ביליתי קיצים בחווה של דודי. הוא הראה לי איך להקשיב לאדמה: קול הרוח שאמר לו מתי גשם קרוב, צבע השמיים לפני סערה. היום אני מדען, ועדיין מאמין שתצפית זהירה היא המקום שבו כל ידע אמיתי מתחיל.",
      [["Where did he spend summers?", "איפה בילה קיצים?", ["On his uncle's farm", "At the sea", "In a city", "Abroad"], ["בחוות דודו", "בים", "בעיר", "בחו\"ל"], "נאמר 'uncle's farm'."], ["Where does real knowledge begin?", "איפה ידע אמיתי מתחיל?", ["In careful observation", "In books", "In schools", "In money"], ["בתצפית זהירה", "בספרים", "בבתי ספר", "בכסף"], "נאמר 'careful observation'."]],
    ),
    L(
      "Dear residents, the council is planning to plant two thousand trees along the main roads this fall. Volunteers are welcome to join the planting days, and tools will be provided. The trees will reduce noise, give shade in summer and help to clean the air. Please sign up at the town hall or on our website.",
      "תושבים יקרים, המועצה מתכננת לשתול אלפיים עצים לאורך הכבישים הראשיים בסתיו הזה. מתנדבים מוזמנים להצטרף לימי השתילה, וכלים יסופקו. העצים יפחיתו רעש, יתנו צל בקיץ ויעזרו לנקות את האוויר. אנא הירשמו בבניין העירייה או באתר שלנו.",
      [["How many trees?", "כמה עצים?", ["Two thousand", "Twenty", "Two hundred", "Ten thousand"], ["אלפיים", "עשרים", "מאתיים", "עשרת אלפים"], "נאמר 'two thousand trees'."], ["What will trees do?", "מה עצים יעשו?", ["Reduce noise and give shade", "Raise prices", "Block roads", "Stop rain"], ["יפחיתו רעש ויתנו צל", "יעלו מחירים", "יחסמו כבישים", "יעצרו גשם"], "נאמר 'reduce noise, give shade'."]],
    ),
    L(
      "People sometimes say that one person cannot make a difference. I disagree. Last year, I started collecting litter on my morning walk. Neighbors noticed and joined me, then neighbors of neighbors. Now, a group of sixty people cleans our river every month, and the water has never looked so clear.",
      "אנשים אומרים לפעמים שאדם אחד לא יכול לעשות שינוי. אני לא מסכים. בשנה שעברה התחלתי לאסוף פסולת בהליכת הבוקר שלי. שכנים שמו לב והצטרפו, ואז שכנים של שכנים. עכשיו קבוצה של שישים אנשים מנקה את הנהר שלנו כל חודש, והמים מעולם לא נראו כל כך צלולים.",
      [["What did he start collecting?", "מה התחיל לאסוף?", ["Litter", "Stones", "Shells", "Coins"], ["פסולת", "אבנים", "צדפים", "מטבעות"], "נאמר 'collecting litter'."], ["How many people clean the river now?", "כמה מנקים כעת?", ["Sixty", "Six", "Six hundred", "One"], ["שישים", "שישה", "שש מאות", "אחד"], "נאמר 'sixty people'."]],
    ),
    L(
      "Welcome back to our program on wildlife. Our guest today photographs animals in remote places. She says that the most important skill is patience: she once waited three days in a small tent to photograph a single snow leopard. When the animal finally appeared, she felt both fear and a deep gratitude.",
      "ברוכים השבים לתוכנית שלנו על חיות בר. האורחת שלנו היום מצלמת בעלי חיים במקומות מרוחקים. היא אומרת שהמיומנות החשובה ביותר היא סבלנות: פעם היא חיכתה שלושה ימים באוהל קטן כדי לצלם נמר שלג אחד. כשהחיה סוף סוף הופיעה, היא הרגישה גם פחד וגם הכרת תודה עמוקה.",
      [["What is the most important skill?", "מהי המיומנות החשובה ביותר?", ["Patience", "Speed", "Strength", "Luck"], ["סבלנות", "מהירות", "כוח", "מזל"], "נאמר 'patience'."], ["Which animal did she wait for?", "על איזו חיה חיכתה?", ["A snow leopard", "A bear", "A wolf", "A bird"], ["נמר שלג", "דוב", "זאב", "ציפור"], "נאמר 'snow leopard'."]],
    ),
    L(
      "Please note that tomorrow's trip to the island has been moved to Thursday because of expected winds. The boat will leave the harbor at eight in the morning. Bring warm clothes, sunscreen and enough water for the day. We will visit a colony of seabirds and walk along the cliffs.",
      "אנא שימו לב שהטיול של מחר לאי הועבר ליום חמישי בגלל רוחות צפויות. הסירה תצא מהנמל בשמונה בבוקר. הביאו בגדים חמים, קרם הגנה ומספיק מים ליום. נבקר במושבת ציפורי ים ונלך לאורך הצוקים.",
      [["Why was the trip moved?", "למה הטיול הועבר?", ["Expected winds", "Rain", "Low numbers", "A holiday"], ["רוחות צפויות", "גשם", "מעט משתתפים", "חג"], "נאמר 'expected winds'."], ["What will they visit?", "במה יבקרו?", ["A colony of seabirds", "A castle", "A farm", "A museum"], ["מושבת ציפורי ים", "טירה", "חווה", "מוזיאון"], "נאמר 'colony of seabirds'."]],
    ),
    L(
      "Last summer, the river near our town almost dried up. Farmers lost crops, fish died and children could no longer swim. Experts explained that a long period without rain was only part of the cause: the river had also been overused for years. Now the town has set limits on water use, and the river is slowly recovering.",
      "בקיץ שעבר הנהר ליד העיר שלנו כמעט התייבש. חקלאים איבדו יבולים, דגים מתו וילדים לא יכלו לשחות. מומחים הסבירו שתקופה ארוכה בלי גשם הייתה רק חלק מהסיבה: הנהר גם נוצל יתר על המידה שנים. כעת העיר קבעה הגבלות על שימוש במים, והנהר מתאושש לאט.",
      [["What happened to the river?", "מה קרה לנהר?", ["It almost dried up", "It flooded", "It froze", "It moved"], ["כמעט התייבש", "הציף", "קפא", "זז"], "נאמר 'almost dried up'."], ["What did the town set?", "מה העיר קבעה?", ["Limits on water use", "A new bridge", "A festival", "A tax"], ["הגבלות על שימוש במים", "גשר חדש", "פסטיבל", "מס"], "נאמר 'limits on water use'."]],
    ),
    L(
      "In today's class, we study how animals survive the winter. Some, like bears, sleep for months in a den. Others, like squirrels, hide food during the fall and eat it slowly. Others, such as many birds, simply leave. Each strategy has risks, which is why mild winters can be as dangerous as harsh ones.",
      "בשיעור היום אנחנו לומדים איך בעלי חיים שורדים את החורף. חלקם, כמו דובים, ישנים חודשים במאורה. אחרים, כמו סנאים, מסתירים אוכל בסתיו ואוכלים אותו לאט. ואחרים, כמו ציפורים רבות, פשוט עוזבים. לכל אסטרטגיה יש סיכונים, ולכן חורפים מתונים יכולים להיות מסוכנים כמו קשים.",
      [["What do bears do in winter?", "מה דובים עושים בחורף?", ["Sleep in a den", "Fly", "Hide food", "Leave"], ["ישנים במאורה", "עפים", "מסתירים אוכל", "עוזבים"], "נאמר 'sleep for months in a den'."], ["What do squirrels do?", "מה סנאים עושים?", ["Hide food", "Sleep", "Swim", "Fly south"], ["מסתירים אוכל", "ישנים", "שוחים", "עפים דרומה"], "נאמר 'hide food'."]],
    ),
    L(
      "I live on a small farm that has been in my family for four generations. The soil is not rich, and the weather is unpredictable, but we have learned to work with it rather than against it. We rotate our crops, keep bees and leave some fields untouched for wild plants. The land repays us with surprising generosity.",
      "אני גר בחווה קטנה שנמצאת במשפחתי כבר ארבעה דורות. האדמה אינה עשירה, ומזג האוויר בלתי צפוי, אבל למדנו לעבוד איתה ולא נגדה. אנחנו מחליפים גידולים, מחזיקים דבורים ומשאירים כמה שדות לא מעובדים לצמחי בר. האדמה משלמת לנו בנדיבות מפתיעה.",
      [["How long has the farm been in the family?", "כמה זמן החווה במשפחה?", ["Four generations", "Ten years", "One generation", "A century exactly"], ["ארבעה דורות", "עשר שנים", "דור אחד", "מאה בדיוק"], "נאמר 'four generations'."], ["What do they leave untouched?", "במה הם לא נוגעים?", ["Some fields for wild plants", "The house", "The river", "The road"], ["שדות לצמחי בר", "הבית", "הנהר", "הכביש"], "נאמר 'untouched for wild plants'."]],
    ),
    L(
      "Our next speaker works to protect sea turtles. Every summer, volunteers patrol the beach at night, marking nests so that the eggs are not disturbed. When the young hatch, the volunteers make sure that lights from nearby buildings do not lead them away from the sea. Thanks to this work, the number of nests has doubled in ten years.",
      "הדובר הבא שלנו פועל להגנה על צבי ים. בכל קיץ מתנדבים מסיירים בחוף בלילה, מסמנים קינים כדי שלא יפגעו בביצים. כשהצבים הצעירים בוקעים, המתנדבים מוודאים שאורות מבניינים סמוכים לא יובילו אותם הרחק מהים. בזכות העבודה הזאת מספר הקינים הוכפל בעשר שנים.",
      [["What do volunteers mark?", "מה מתנדבים מסמנים?", ["Nests", "Boats", "Roads", "Rocks"], ["קינים", "סירות", "כבישים", "סלעים"], "נאמר 'marking nests'."], ["What happened to the number of nests?", "מה קרה למספר הקינים?", ["It doubled", "It halved", "It stayed the same", "It vanished"], ["הוכפל", "ירד בחצי", "נשאר זהה", "נעלם"], "נאמר 'doubled in ten years'."]],
    ),
    L(
      "Climate scientists announced today that last year was among the warmest on record. They noted that the ten warmest years have all occurred in the past decade. Although natural variation plays a role, the main cause is the increase of certain gases in the atmosphere. The report calls for a rapid reduction in emissions.",
      "מדענים שחוקרים אקלים הודיעו היום שהשנה שעברה הייתה בין החמות ביותר שנמדדו. הם ציינו שעשר השנים החמות ביותר כולן התרחשו בעשור האחרון. אף שלשינויים טבעיים יש תפקיד, הסיבה העיקרית היא עלייה בגזים מסוימים באטמוספרה. הדוח קורא להפחתה מהירה של פליטות.",
      [["How was last year?", "איך הייתה השנה שעברה?", ["Among the warmest on record", "The coldest", "Normal", "Rainy"], ["בין החמות ביותר", "הקרה ביותר", "רגילה", "גשומה"], "נאמר 'among the warmest'."], ["What does the report call for?", "למה הדוח קורא?", ["A rapid reduction in emissions", "More cars", "More coal", "Less rain"], ["הפחתה מהירה של פליטות", "יותר מכוניות", "יותר פחם", "פחות גשם"], "נאמר 'reduction in emissions'."]],
    ),
    L(
      "For my science project, I studied the ants in our garden. I discovered that they follow each other along invisible trails of scent and that, when an obstacle appears, the whole line quickly finds a new route. I learned that even tiny creatures can solve problems together, which is something people often forget.",
      "בפרויקט המדע שלי חקרתי את הנמלים בגינה שלנו. גיליתי שהן עוקבות זו אחר זו בשבילים בלתי נראים של ריח, וכשמכשול מופיע, כל השורה מוצאת במהירות מסלול חדש. למדתי שגם יצורים זעירים יכולים לפתור בעיות יחד, דבר שאנשים שוכחים לעיתים קרובות.",
      [["What did she study?", "מה היא חקרה?", ["Ants", "Bees", "Birds", "Plants"], ["נמלים", "דבורים", "ציפורים", "צמחים"], "נאמר 'the ants'."], ["What did she learn?", "מה למדה?", ["Tiny creatures solve problems together", "Ants are slow", "Gardens are big", "Scent is weak"], ["יצורים זעירים פותרים בעיות יחד", "הנמלים איטיות", "הגינות גדולות", "הריח חלש"], "נאמר 'solve problems together'."]],
    ),
    L(
      "Good evening, and welcome to tonight's talk about renewable energy. In the last decade, the cost of solar panels has fallen dramatically, which has made them affordable for ordinary homes. A family that installs panels on its roof can often cut its electricity bill by half. Yet the initial cost remains a barrier for many, so governments offer loans.",
      "ערב טוב, וברוכים הבאים לשיחה הערב על אנרגיה מתחדשת. בעשור האחרון מחיר לוחות סולאריים ירד באופן דרמטי, מה שהפך אותם לנגישים לבתים רגילים. משפחה שמתקינה לוחות על הגג יכולה לעיתים קרובות להפחית את חשבון החשמל בחצי. ובכל זאת העלות הראשונית נשארת מכשול לרבים, ולכן ממשלות מציעות הלוואות.",
      [["What has fallen in cost?", "מה ירד במחיר?", ["Solar panels", "Houses", "Water", "Land"], ["לוחות סולאריים", "בתים", "מים", "אדמה"], "נאמר 'cost of solar panels has fallen'."], ["What do governments offer?", "מה ממשלות מציעות?", ["Loans", "Free houses", "Free cars", "Prizes"], ["הלוואות", "בתים חינם", "מכוניות חינם", "פרסים"], "נאמר 'offer loans'."]],
    ),
    L(
      "As a child, I was frightened of spiders. A school teacher decided to cure the fear by bringing one into the classroom and teaching us about its life. We learned that spiders catch pests, build wonderful webs and rarely harm people. I am not fond of them even now, but I respect them, and that is a great improvement.",
      "כילד פחדתי מעכבישים. מורה בבית הספר החליטה לרפא את הפחד בכך שהביאה אחד לכיתה ולימדה אותנו על חייו. למדנו שעכבישים לוכדים מזיקים, בונים קורים נפלאים ולעיתים נדירות פוגעים באנשים. אני עדיין לא אוהב אותם, אבל אני מכבד אותם, וזה שיפור גדול.",
      [["What was he afraid of?", "ממה פחד?", ["Spiders", "Dogs", "Water", "Heights"], ["עכבישים", "כלבים", "מים", "גבהים"], "נאמר 'frightened of spiders'."], ["What do spiders catch?", "מה עכבישים לוכדים?", ["Pests", "Fish", "Birds", "Leaves"], ["מזיקים", "דגים", "ציפורים", "עלים"], "נאמר 'catch pests'."]],
    ),
    L(
      "To conclude our series on the natural world, I would like to share a simple idea. We often talk about protecting nature as if it were something separate from us. But we are part of it: the air we breathe and the water we drink pass through forests, rivers and oceans. Taking care of them is a way of taking care of ourselves.",
      "לסיום הסדרה שלנו על עולם הטבע, אני רוצה לחלוק רעיון פשוט. אנחנו מדברים לעיתים קרובות על הגנה על הטבע כאילו הוא משהו נפרד מאיתנו. אבל אנחנו חלק ממנו: האוויר שאנחנו נושמים והמים שאנחנו שותים עוברים דרך יערות, נהרות ואוקיינוסים. הטיפול בהם הוא דרך לטפל בעצמנו.",
      [["What do we often forget?", "מה אנחנו שוכחים?", ["We are part of nature", "Nature is big", "Nature is old", "Nature is cold"], ["אנחנו חלק מהטבע", "הטבע גדול", "הטבע ישן", "הטבע קר"], "נאמר 'we are part of it'."], ["What passes through forests and rivers?", "מה עובר דרך יערות ונהרות?", ["The air and water we use", "Money", "Cars", "Cities"], ["האוויר והמים שלנו", "כסף", "מכוניות", "ערים"], "נאמר 'the air we breathe and the water we drink'."]],
    ),
  ],
};
