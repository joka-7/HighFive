// The order in which the B2 word cards are taught: the everyday verbs first, then
// the words for feelings and describing things, then the academic verbs and adjectives,
// then the nouns by area (work and money, people, places, ideas, health). Five words a
// day, so a week of five learning days walks 25 words; the generator cuts this list into
// days in this order and fails if a word is missing, repeated or unknown (see
// applyCurriculumOrder in content-order.mjs). Themes are a guide for the reader: the
// weeks cut across them every 25 words, as in a1-order.mjs.

export const B2_ORDER = [
  {
    theme: "Verbs of the body and movement",
    themeHe: "פעלים של גוף ותנועה",
    words: ["blink","chew","clap","crawl","descend","flee","flip","grip","hover","kneel","lean","load","peel","skip","slam","smash","sneak","soak","soar","spin","stain","widen","yawn","drain","shatter","shrug","sigh","sob","roar","yell","mumble","erupt","collapse"],
  },
  {
    theme: "Verbs of feelings and people",
    themeHe: "פעלים של רגשות ואנשים",
    words: ["adore","amuse","astonish","betray","bully","cheat","deceive","despise","dread","grieve","gossip","humiliate","insult","plead","quarrel","tease","threaten","tolerate","discriminate","distract","interfere","justify","misunderstand","overhear","overlook","underestimate"],
  },
  {
    theme: "Verbs of society and work",
    themeHe: "פעלים של חברה ועבודה",
    words: ["abolish","ban","broadcast","commute","demolish","disguise","dismiss","donate","edit","equip","evacuate","evolve","exclaim","exclude","exhibit","export","import","infect","inherit","inhabit","inspect","instruct","lack","leak","manufacture","merge","obey","poison","prescribe","prohibit","protest","queue","quote","recruit","regulate","relieve","resign","resume","retreat","retrieve","revive","submit","supply","surrender","trade","treat","vanish","weaken","withdraw","await","boost","browse","navigate","sketch","imply","starve","tackle"],
  },
  {
    theme: "Academic verbs 1",
    themeHe: "פעלים אקדמיים 1",
    words: ["establish","demonstrate","obtain","emphasize","acquire","implement","anticipate","assess","conduct","ensure","occur","maintain","indicate","release","appeal","respond","analyze","evaluate","interpret","illustrate","highlight","summarize","determine","reveal","identify","examine","investigate","contribute","participate","generate","enhance","expand","decline","emerge","persist","allocate","undergo"],
  },
  {
    theme: "Academic verbs 2",
    themeHe: "פעלים אקדמיים 2",
    words: ["comprise","accumulate","acknowledge","alter","assume","attribute","confine","convey","deduce","exceed","facilitate","integrate","restrict","retain","reverse","signify","specify","stimulate","supplement","suspend","sustain","terminate","transmit","utilize","validate","verify","comprehend","accommodate","amend","ascertain","assert","augment","categorize","cease","confer","consolidate","counteract","deem","depict","devise","differentiate","disregard","dominate","foresee","incur"],
  },
  {
    theme: "Academic verbs 3",
    themeHe: "פעלים אקדמיים 3",
    words: ["affirm","align","allege","amplify","aspire","attain","bolster","concur","conform","deviate","prevail","accelerate","accomplish","clarify","compensate","comply","conceive","contradict","designate","detect","deter","disclose","dispose","distort","diverge","compile","enforce","entitle","evoke","exert","exploit","impose","incorporate","inhibit","yield","undertake","oversee","reinforce","correspond","coincide","negate","postulate","refute","supersede","warrant","underpin","delegate","optimize","streamline","pinpoint","collaborate","commence","conceal","condense","cultivate","curb","deploy","derive","disrupt","envisage","equate","immerse","iterate","explode"],
  },
  {
    theme: "Adverbs and linking words",
    themeHe: "תארי פועל ומילות קישור",
    words: ["abruptly","additionally","admittedly","alternatively","amazingly","brilliantly","calmly","considerably","deliberately","desperately","dramatically","eagerly","essentially","evidently","exceptionally","exclusively","frankly","gently","genuinely","ideally","instantly","ironically","literally","narrowly","necessarily","originally","overly","patiently","potentially","precisely","presumably","previously","privately","reasonably","remarkably","scarcely","seldom","significantly","somewhat","strictly","technically","temporarily","thoroughly","ultimately","undoubtedly","virtually","regardless","via","notably","accordingly","consequently","conversely"],
  },
  {
    theme: "Feelings and character",
    themeHe: "רגשות ואופי",
    words: ["affectionate","arrogant","astonished","astonishing","carefree","caring","childish","clumsy","compassionate","content","convinced","cooperative","determined","devoted","dissatisfied","distressing","dreamy","furious","gloomy","grim","heartbreaking","humiliating","ignorant","impolite","impressed","impulsive","indifferent","irritated","irritating","keen","modest","motivated","naughty","noble","obedient","optimistic","passionate","persistent","pessimistic","puzzled","rebellious","relieved","sensible","serene","sincere","sociable","stern","sympathetic","tender","thoughtful","thrilled","thrilling","tolerant","truthful","unaware","unwilling","weary","willing","witty","youthful","reluctant"],
  },
  {
    theme: "Describing things 1",
    themeHe: "תיאור דברים 1",
    words: ["absurd","actual","affordable","anonymous","approximate","attentive","balanced","barren","bizarre","breathtaking","bustling","catastrophic","chaotic","charming","concrete","conventional","corrupt","costly","criminal","dense","desirable","detailed","domestic","economical","educated","eligible","entertaining","ethnic","evil","exceptional","excessive","exhausting","exotic","extensive","fabulous","fascinated","fatal","fictional","fierce","fixed","flawless","functional","fundamental","grand","harmless","hazardous","hilarious","hollow","hospitable","identical","idle","immoral","impractical"],
  },
  {
    theme: "Describing things 2",
    themeHe: "תיאור דברים 2",
    words: ["improbable","inadequate","incurable","ineffective","inexperienced","infectious","informal","initial","injured","insufficient","intellectual","interactive","intimate","invisible","irrational","irresistible","irresponsible","legendary","legitimate","lengthy","long-term","luxurious","manual","mediocre","mighty","miniature","misleading","moral","moving","muddy","multiple","odd","optional","outrageous","petty","picturesque","pointless","predictable","preferable","preliminary","prestigious","priceless","profitable","proven","punctual","reflective","respected","revolutionary","risky","rocky","rural","rusty","satisfactory"],
  },
  {
    theme: "Describing things 3",
    themeHe: "תיאור דברים 3",
    words: ["seasonal","shabby","simultaneous","skilled","standard","stiff","straightforward","striking","superb","suspicious","technical","terrifying","timeless","tough","toxic","transparent","tricky","troublesome","ultimate","unacceptable","unavailable","unbearable","unconscious","uneven","unfamiliar","unhelpful","unlimited","unnatural","unofficial","unpopular","unrealistic","unreasonable","unsafe","unsuccessful","unsuitable","urban","vacant","valid","varied","vigorous","waterproof","wealthy","worldwide","worrying","worthless","addicted","adventurous","competent","compulsory","dependable","doubtful"],
  },
  {
    theme: "Academic adjectives",
    themeHe: "תארים אקדמיים",
    words: ["significant","appropriate","substantial","evident","distinct","crucial","minor","previous","diverse","adequate","apparent","considerable","consistent","contemporary","controversial","sufficient","widespread","compatible","dynamic","external","internal","prior","adjacent","integral","abstract","acute","adverse","analogous","apt","brisk","consecutive","contingent","discrete","accountable","beneficial","dominant","influential","innovative","optimal","sophisticated","vital","rigorous","conclusive","exhaustive","impartial","probable","boiling","dreadful","neat"],
  },
  {
    theme: "Work, money and business",
    themeHe: "עבודה, כסף ועסקים",
    words: ["applicant","banker","billion","campaign","candidate","client","commerce","commission","compensation","consultant","corporation","database","deputy","earnings","economist","electrician","enterprise","entrepreneur","finance","flaw","fleet","fraud","inflation","investment","label","loan","merchandise","mortgage","output","panel","partnership","payment","pension","percentage","personnel","priority","programmer","qualification","revenue","sector","shipping","supervisor","supplier","trader","trainee","trainer","utility","wage","workshop","spreadsheet","headquarters","engagement"],
  },
  {
    theme: "People and society",
    themeHe: "אנשים וחברה",
    words: ["ambassador","analyst","assembly","ballot","chief","coalition","collector","correspondent","coward","crew","cyclist","dictator","diplomat","embassy","explorer","gang","gardener","genius","immigrant","individual","inspector","interpreter","inventor","investigator","lecturer","minister","narrator","observer","offender","operator","opponent","parliament","participation","patron","pedestrian","pharmacist","physician","pirate","plumber","refugee","resident","rival","roommate","servant","therapist","translator","tribe","troop","tutor","undergraduate","veteran","viewer","villager","voter","widow","elite","welfare","unrest","reform","rally","revolution","jury","scandal"],
  },
  {
    theme: "Places and things",
    themeHe: "מקומות וחפצים",
    words: ["accommodation","anchor","arena","badge","barn","beam","blade","blossom","booklet","brochure","browser","cable","cardboard","cathedral","cemetery","chimney","circuit","corridor","costume","cottage","cube","desktop","dormitory","fabric","facilities","fireplace","flame","formation","frontier","gear","hardware","hedge","helicopter","herb","icon","laptop","laser","lawn","leaflet","lobby","mansion","microphone","microscope","pad","parade","patch","pavement","peak","province","route","salon","scar","shed","shield","soil","stool","suburb","surroundings","tablecloth","telescope","thread","tray","trophy","tunnel","venue","zip","outskirts","interior","outing","excursion","expedition","deck","wheat"],
  },
  {
    theme: "Ideas and abstract nouns 1",
    themeHe: "רעיונות ומושגים 1",
    words: ["approach","consequence","tendency","perspective","framework","factor","potential","concept","majority","phenomenon","variable","component","procedure","outcome","trend","aspect","context","notion","domain","bias","capacity","consent","criteria","transition","ratio","theme","interval","emphasis","outset","autonomy","constraint","deficit","rationale","premise","surplus","spectrum","hierarchy","mechanism","initiative","infrastructure","magnitude","objective","discourse","criterion","aspiration","benchmark","breach","catalyst","counterpart","deficiency","fragment","inception","assessment"],
  },
  {
    theme: "Ideas and abstract nouns 2",
    themeHe: "רעיונות ומושגים 2",
    words: ["assumption","addiction","adjustment","capability","clause","closure","coincidence","compassion","complexity","confession","conscience","controversy","convention","destiny","dignity","dimension","disorder","dispute","drought","endurance","equation","evaluation","evolution","exception","expansion","expectation","fame","fate","feedback","generosity","grief","hesitation","hint","hospitality","ignorance","impulse","innovation","input","instinct","institution","interpretation","interruption","legend","legislation","lifetime","loneliness","means","mentor","mercy","metaphor","migration","mixture","mobility"],
  },
  {
    theme: "Ideas and abstract nouns 3",
    themeHe: "רעיונות ומושגים 3",
    words: ["motion","necessity","neglect","nightmare","nomination","novelty","nuisance","obligation","obsession","optimism","originality","outbreak","outline","outlook","perception","perseverance","persuasion","phase","plague","planning","plot","popularity","portion","privilege","prospect","psychology","pursuit","reaction","recognition","recommendation","recreation","reference","rejection","relaxation","relief","reminder","replacement","resistance","resolution","restriction","retirement","revenge","ritual","scheme","segment","slang","species","spectacle","stability","statistics","stereotype","stroke","substance"],
  },
  {
    theme: "Ideas and abstract nouns 4",
    themeHe: "רעיונות ומושגים 4",
    words: ["temptation","territory","testimony","thirst","thrill","tide","timing","toll","trait","transmission","trial","variation","version","vibration","virtue","worship","wreck","gambling","gaze","grain","grin","guideline","handicraft","haste","heritage","hygiene","identification","illustration","journalism","knot","margin","masterpiece","melody","memorial","publication","quotation","racism","rehearsal","rental","residence","riddle","scent","seminar","soundtrack","subtitle","surveillance","tattoo","thesis","translation","upbringing","user","vaccine"],
  },
  {
    theme: "Health and science",
    themeHe: "בריאות ומדע",
    words: ["acid","bruise","dose","injection","medication","therapy","glow"],
  },
  {
    theme: "Events, media and daily life",
    themeHe: "אירועים, תקשורת וחיי יומיום",
    words: ["kangaroo","landslide","lawsuit","marathon","nursery","outfit","recipe","stack","trailer","certificate","verse","divorce","rub out","athletics","audition","backup","bestseller","blast","blend","burglary","carnival","clothing","conference","decade","decoration","diploma","donation","faith","genre","hunting","lyrics","messenger","navigation","penalty","polish","profile","squad","vinegar","vitamin","width","wilderness","yacht"],
  },
  {
    theme: "Grammar lesson words",
    themeHe: "מילים משיעורי הדקדוק",
    words: ["pass","earlier","children","film","shall","project","ought","smoke","respect","profit","million","formal","equal","term","humor","instance","certainty","spite","infinitive","adverb"],
  },
];
