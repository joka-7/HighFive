// The order in which the A2 word cards are taught: everyday verbs and describing
// words first, then time, feelings and the home, then the wider themes (work,
// travel, nature, technology) and the connecting words last. Five words a day,
// so a week of five learning days walks 25 words; the generator cuts this list
// into days in this order and fails if a word is missing, repeated or unknown
// (see applyCurriculumOrder in content-order.mjs). Themes are a guide for the
// reader: the weeks cut across them every 25 words, as in a1-order.mjs.

export const A2_ORDER = [
  {
    theme: "Everyday verbs 1",
    themeHe: "פעלים יומיומיים 1",
    words: ["remember","learn","help","start","hope","become","change","return","fix","wait","arrive","repair","enjoy","hurry","finish","forget","break","believe","close","cross","dream","drive","enter","fall","follow","grow","join","listen","move","answer","ask","count","confuse","need"],
  },
  {
    theme: "Everyday verbs 2",
    themeHe: "פעלים יומיומיים 2",
    words: ["rest","share","wake","add","bite","hide","nod","ring","book","compare","improve","achieve","notice","realize","complain","apologize","act","appear","consist","disappear","disturb","divide","exist","fit","forbid","receive","recycle","relax","reach","seem","send","check","steal","trust","try","understand","shut","mind"],
  },
  {
    theme: "Describing words 1",
    themeHe: "מילות תיאור 1",
    words: ["different","enough","busy","afraid","careful","ready","able","sure","real","true","possible","impossible","free","full","empty","dirty","local","lucky","favourite","funny","terrible","perfect","special","several","various","certain","alone","comfortable","uncomfortable","acceptable","basic","clear"],
  },
  {
    theme: "Describing words 2",
    themeHe: "מילות תיאור 2",
    words: ["enormous","extra","final","illegal","missing","necessary","negative","peaceful","pleasant","powerful","private","proper","public","simple","suitable","unknown","unnecessary","unpleasant","unusual","useful","whole","worse","worst","third","underwater","available","romantic","secret","together","because","direct","separate","latest","likely","kindly","junior","senior","remote","human","soft","surprising"],
  },
  {
    theme: "Time & how often",
    themeHe: "זמן ותדירות",
    words: ["always","daily","weekly","weekday","weekend","usual","normal","regular","regularly","recently","nowadays","century","midnight","noon","early","ago","ever","twice","someday","forever","anymore","finally","suddenly","sudden","gradually","daylight","sunlight","holiday","event","episode"],
  },
  {
    theme: "Where & which way",
    themeHe: "היכן ובאיזה כיוון",
    words: ["abroad","across","ahead","apart","around","elsewhere","forward","inside","indoor","outdoor","opposite","somewhere","anywhere","east","west","north","south","direction","distance","edge","far","further","low","deep","wide","main","centimeter","meter","kilometer","gram","kilogram","degree"],
  },
  {
    theme: "Feelings",
    themeHe: "הרגשות",
    words: ["angry","angrily","annoy","annoying","amused","bored","boring","calm","cheerful","crazy","disappointed","disappointing","embarrassing","excited","exciting","frightened","frightening","frighten","grateful","happiness","happily","hate","joy","nervous","panic","proud","relaxed","sadly","sleepy","surprised","upset","unhappy","worried","worry","shock","fear","scream","shout","whisper","laugh","regret","pity","dislike","terrify","confused","pleased"],
  },
  {
    theme: "Character",
    themeHe: "אופי",
    words: ["brave","clever","creative","creativity","courage","friendly","gentle","helpful","honest","impatient","intelligent","intelligence","lively","polite","rude","serious","seriously","shy","silly","wise","wisdom","kind","personality","pride","greedy","fair","unfair","familiar","famous","well-known","popular","mood","sense","logical","imagination","inspiration","talent"],
  },
  {
    theme: "Rooms & furniture",
    themeHe: "חדרים ורהיטים",
    words: ["apartment","basement","balcony","armchair","bookcase","bookshelf","cupboard","curtain","drawer","furniture","garage","upstairs","downstairs","fence","gate","corner","elevator","escalator","stove","oven","refrigerator","pillow","bulb","heating","pot","pan","mug","napkin","dust","rent","clean","cleaner","tidy","messy","washing machine","alarm clock","tap","stair","screw","pile"],
  },
  {
    theme: "Cooking",
    themeHe: "בישול",
    words: ["bake","boil","fry","roast","cook","tablespoon","slice","sauce","oil","flour","garlic","pepper","steak","sausage","omelet","spaghetti","pasta","toast","cereal","pea","melon","pear","mushroom","dessert","supper","cream","lemonade","container","fill","heat","taste","sour","spicy","sweet","fresh","seafood","diet","delicious","fast food"],
  },
  {
    theme: "Eating out & the shop",
    themeHe: "אוכלים בחוץ וקונים",
    words: ["menu","chef","order","serve","reservation","reserve","bill","restaurant","cafeteria","lunchtime","hungry","thirsty","grocery store","department store","mall","discount","refund","receipt","cash","cheap","expensive","inexpensive","cost","budget","coin","poor","rich","value","worth","brand","bonus","account","delivery","wallet","sell","boiled","fried","grilled","raw","soft drink","main course","mineral water","olive oil","soda","chili","curry","jelly","kilo","liter"],
  },
  {
    theme: "The body",
    themeHe: "הגוף",
    words: ["ankle","belly","blood","cheek","chest","chin","toe","feather","breathe","cough","dizzy","fever","headache","stomachache","toothache","toothbrush","shampoo","comb","perfume","make-up","barber","blonde","slim","weight","weigh","overweight","heavy","weak","strong","strongly","strength","energetic","physical"],
  },
  {
    theme: "Health & doctors",
    themeHe: "בריאות ורופאים",
    words: ["ill","sick","patient","medicine","pharmacy","bandage","injure","healthy","unhealthy","health","medical","ambulance","allergy","emergency","dentist","wheelchair","harmful","disgusting","sleepless","asleep","alive","safe","danger","dangerous","damage","destroy","ruin","attack","crash","accident","pill","swallow","sweat"],
  },
  {
    theme: "Clothes & looks",
    themeHe: "בגדים ומראה",
    words: ["boot","swimsuit","sunglasses","raincoat","handbag","uniform","tie","suit","suitcase","luggage","leather","wool","silver","golden","diamond","fashion","fancy","loose","good-looking","attractive","beauty","style","sew","scissors","metal","wooden","plastic","material","shape","square","double","single","earring"],
  },
  {
    theme: "Moving things",
    themeHe: "תנועה והזזת דברים",
    words: ["carry","drop","hold","pull","push","throw","catch","lift","pick","hang","bend","fold","wrap","pack","unpack","pour","mix","press","shake","touch","knock","kick","hit","jump","climb","dig","cut","slide","slip","stick","sink","spread","tear","melt","burn","bury","blow","rope","chain","string","tape","lock","spill","splash","wander","land","pollute","harm","rush"],
  },
  {
    theme: "School & study",
    themeHe: "בית ספר ולימודים",
    words: ["adjective","noun","verb","plural","singular","comparative","superlative","pronounce","pronunciation","punctuation","capital letter","spell","vocabulary","textbook","schoolwork","semester","university","campus","high school","education","educational","essay","exam","quiz","chapter","title","text","summary","task","blackboard","brainstorm","graduate","correct","correctly","explain","explanation","repeat","reply","describe","description"],
  },
  {
    theme: "Planning the day",
    themeHe: "תכנון היום",
    words: ["calendar","diary","timetable","schedule","deadline","appointment","plan","decide","choice","chance","permission","request","promise","agree","disagree","suggest","recommend","advise","prefer","confirm","cancel","remind","announcement","text message","chat","communicate","expression","voice","silence","silent","silently","loud","loudly","quiet","quietly","noisy","married","retired","dressed"],
  },
  {
    theme: "People & relationships",
    themeHe: "אנשים ומערכות יחסים",
    words: ["adult","teenager","teenage","elderly","female","citizen","couple","member","neighbour","neighbourhood","passenger","stranger","tourist","traveler","visitor","winner","learner","speaker","dancer","queen","enemy","friendship","childhood","grandchild","granddaughter","grandson","marry","wedding","anniversary","reunion","kiss","hug","invite","introduce","surname","first name","native","nation","national","crowd","crowded","host","bride","orphan","granny","granddad","psychologist","schoolchild","pal","youth"],
  },
  {
    theme: "Jobs",
    themeHe: "מקצועות",
    words: ["assistant","astronaut","athlete","author","boss","businessman","businesswoman","captain","clerk","clown","coach","composer","director","editor","expert","fisherman","guard","hero","hunter","lawyer","manager","painter","pilot","photographer","receptionist","runner","secretary","soldier","thief","professional","company","factory","association","army","crime","law","court","police officer","principal","staff"],
  },
  {
    theme: "Transport",
    themeHe: "תחבורה",
    words: ["airport","flight","platform","station","bus station","tram","ferry","highway","traffic","traffic light","driver's license","ride","sailing","cruise","speed","quick","engine","electric","brake","automatic","automatically","path","bridge","aisle","entrance","entry","passport","ticket","bus stop","lane","zone","gas","fare","cab"],
  },
  {
    theme: "Travel & holidays",
    themeHe: "טיולים וחופשות",
    words: ["journey","tour","tour guide","sightseeing","guidebook","souvenir","travel","view","scenery","landscape","continent","capital","country","foreign","international","overseas","hike","hiking","digital camera","photograph","photography","adventure","treasure","castle","statue","gallery","exhibition","downtown","seaside","beach"],
  },
  {
    theme: "Nature & landscape",
    themeHe: "טבע ונוף",
    words: ["bay","coast","desert","forest","mountain","river","valley","shore","sand","sandy","countryside","earth","planet","globe","bush","plant","sunflower","insect","creature","chimpanzee","dinosaur","natural","nature","wild","endangered","harvest","dam","kingdom","royal","crown","space","spaceship","atom","chemical","scientific","wave","seed","root","shell","rock","oak","bug"],
  },
  {
    theme: "Weather",
    themeHe: "מזג אוויר",
    words: ["breeze","fog","flood","thunderstorm","windy","temperature","earthquake","shine","shadow","light","weather"],
  },
  {
    theme: "Sports",
    themeHe: "ספורט",
    words: ["badminton","golf","hockey","table tennis","skate","skating","skateboarding","ski","skiing","snowboarding","surfing","cycling","racket","race","championship","medal","stadium","gym","sports center","playground","exercise","dive","dance","lose","lost","fail","succeed","magic","rugby"],
  },
  {
    theme: "Hobbies & games",
    themeHe: "תחביבים ומשחקים",
    words: ["chess","board game","video game","hobby","comic","novel","fiction","mystery","entertainment","amusement","joke","leisure","balloon","candle","celebrate","barbecue","custom","traditional","lifestyle","drawing","singing","writing","training","cooking","camping","climbing","walking"],
  },
  {
    theme: "Music, art & shows",
    themeHe: "מוזיקה, אמנות והצגות",
    words: ["concert","instrument","violin","musical","classical music","performance","portrait","paint","scene","symbol","image","display","publish","print","printer","record","original","classic","modern","colorful","fantastic","marvelous","wonderful","fascinating","unforgettable"],
  },
  {
    theme: "Technology",
    themeHe: "טכנולוגיה",
    words: ["battery","click","download","upload","online","website","web page","software","screen","control","charge","headphone","system","invent","invention","search","post office","envelope","stamp","web"],
  },
  {
    theme: "Money, work & business",
    themeHe: "כסף, עבודה ועסקים",
    words: ["money","produce","production","lend","borrow","save","waste","raise","case","condition","fault","error","mistake","trouble","problem","fee","tip"],
  },
  {
    theme: "Adverbs & linking words",
    themeHe: "תארי פועל ומילות קישור",
    words: ["actually","apparently","basically","besides","certainly","easily","especially","fortunately","luckily","hardly","mainly","mostly","nearly","perhaps","possibly","probably","therefore","anyway","even","instead","rather","quite","simply","extremely","fairly","exactly","clearly","perfectly","fully","partly","total","badly","deeply","differently","slowly","smoothly","softly","successfully"],
  },
  {
    theme: "Ideas & information",
    themeHe: "רעיונות ומידע",
    words: ["place","difference","art","chore","comfort","addition","additional","advertisement","air","architecture","area","attention","award","beginner","center","chart","clue","column","complaint","detail","difficulty","discussion","fact","favor","folder","frame","freedom","importance","independence","interest","level","model","part","plenty","population","prediction","report","sound","stuff","superstar","truth","bench","mosque","police station","beginning","ending","meaning","unit"],
  },
  {
    theme: "Phrases & phrasal verbs",
    themeHe: "ביטויים ופעלים מורכבים",
    words: ["by accident","on purpose","supposed to","willing to","break down","look after","look forward to","make a difference","in charge of","used to","carry on","carry out","deal with","depend on","fill in","get rid of","quite a while","can't stand","play a trick on"],
  },
];
