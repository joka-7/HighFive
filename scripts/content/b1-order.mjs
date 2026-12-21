// The order in which the B1 word cards are taught: the big everyday verbs and the
// words for feelings and describing first, then the concrete themes (home, food,
// the body, people, places, nature), and the broader ideas last. Five words a day,
// so a week of five learning days walks 25 words; the generator cuts this list
// into days in this order and fails if a word is missing, repeated or unknown
// (see applyCurriculumOrder in content-order.mjs). Themes are a guide for the
// reader: the weeks cut across them every 25 words, as in a1-order.mjs.

export const B1_ORDER = [
  {
    theme: "Verbs for work and plans 1",
    themeHe: "פעלים לעבודה ולתכנון 1",
    words: ["achieve","recommend","suggest","improve","develop","increase","depend","consider","require","provide","affect","reduce","prepare","explain","manage","avoid","allow","prevent","encourage","decrease","complain","apologize","accept","admit","arrange","attend","attract","blame","claim","compare","complete","connect","contain","continue","convince","create","deliver","deny","discuss","doubt","challenge","realize","depart"],
  },
  {
    theme: "Verbs for work and plans 2",
    themeHe: "פעלים לעבודה ולתכנון 2",
    words: ["employ","involve","purchase","discover","explore","express","focus","gain","handle","ignore","imagine","include","influence","measure","mention","notice","offer","perform","protect","recognize","reflect","refuse","remain","replace","represent","survive","predict","admire","announce","apply","approve","argue","assist","belong","cause","celebrate","combine","compete","deserve","earn","enable","expect","gather","guarantee","advertise"],
  },
  {
    theme: "Verbs for feelings and relations",
    themeHe: "פעלים של רגשות ויחסים",
    words: ["insist","inspire","intend","limit","organize","persuade","pretend","accompany","adapt","adopt","advance","afford","aim","appreciate","attach","attempt","balance","bother","commit","confront","consume","contact","cope","debate","delay","demand","devote","embrace","estimate","behave","chase","cheer","collect","cure","decorate","defend","educate","elect","escape","exchange"],
  },
  {
    theme: "Verbs of help and change",
    themeHe: "פעלים של עזרה ושינוי",
    words: ["feed","float","forgive","freeze","greet","heal","hire","impress","absorb","accuse","amaze","arrest","assemble","assign","assure","boast","broaden","calculate","classify","compose","conclude","confess","consult","convert","declare","define","adjust","overcome","interrupt","react","reject","remove","rescue","struggle","suffer","support","surround","warn","wonder","postpone","eliminate","distinguish","cooperate","criticize","concentrate","invest","propose"],
  },
  {
    theme: "Actions with the body",
    themeHe: "פעולות עם הגוף",
    words: ["bang","bathe","beat","bounce","cycle","dial","drown","dump","fetch","flow","grab","hunt","iron","jog","leap","mend","pause","rise","scare","scatter","shift","shiver","soothe","spoil","stare","stretch","strike","stumble","swell","switch","tire","toss","twist","rub","squeeze","quit","pump"],
  },
  {
    theme: "Actions with others",
    themeHe: "פעולות עם אחרים",
    words: ["abandon","applaud","bet","bleed","bore","capture","choke","congratulate","construct","defeat","delete","disappoint","distribute","embarrass","engage","entertain","exit","expose","extend","fascinate","fool","fund","grant","imitate","inform","launch","lead","link","monitor","motivate","murder","observe","permit","preserve","prove","punish","qualify","recover","regard","rely","remark","repay","resolve","revise","score","settle","suppose","tempt","transfer","translate","tremble","unite","update","volunteer","witness"],
  },
  {
    theme: "Adverbs 1",
    themeHe: "תארי פועל 1",
    words: ["absolutely","accidentally","afterwards","aloud","anxiously","approximately","barely","beautifully","bravely","closely","completely","constantly","currently","definitely","entirely","formally","frequently","honestly","hopefully","immediately","indoors","initially","lately","legally","meanwhile","moreover","nowhere","obviously","officially","outdoors","particularly","personally","publicly","rarely","relatively","repeatedly","secretly","shortly","slightly","somehow","surely","surprisingly","thus","typically","unexpectedly","warmly","whenever","lightly"],
  },
  {
    theme: "Linking words and phrases",
    themeHe: "מילות קישור וביטויים",
    words: ["however","although","eventually","unfortunately","in that case","on the other hand","strangely enough","take into account","give away","situated","up-to-date"],
  },
  {
    theme: "Phrasal verbs",
    themeHe: "פעלים מורכבים",
    words: ["blow up","burst into tears","check out","don't ask","get away with","hang out","mix up","on board","see off","shake your head","show you around","split up","stay up","take a risk","take out","expecting a baby"],
  },
  {
    theme: "Feelings 1",
    themeHe: "רגשות 1",
    words: ["amazed","amusing","ashamed","delighted","depressed","embarrassed","frustrated","jealous","miserable","scared","shocked","terrified","thankful","tense","anxious","confident","curious","eager","exhausted","tired of","foolish","desperate","guilty","emotional"],
  },
  {
    theme: "Feelings 2 and mood",
    themeHe: "רגשות 2 ומצב רוח",
    words: ["amazing","enjoyable","enthusiastic","encouraging","hopeful","horrible","relaxing","scary","shocking","stressful","tiring","terrific","unbelievable","awful","dramatic","impressive","memorable","mysterious","magnificent","painless"],
  },
  {
    theme: "Character and behaviour",
    themeHe: "אופי והתנהגות",
    words: ["careless","competitive","talkative","talented","ambitious","aggressive","selfish","dishonest","humble","mature","bold","cautious","conscious","cruel","fluent","genuine","capable","casual","decent","delicate","elegant","generous","independent","reasonable","reliable","sensitive","strict"],
  },
  {
    theme: "Describing things 1",
    themeHe: "תיאור דברים 1",
    words: ["round","narrow","broad","sharp","shiny","sticky","rough","damp","dusty","bare","bent","bald","blind","curly","deaf","faint","frozen","freezing","pale","pure","ripe","rotten","shallow","sore","steep","stuck","tiny","huge","smooth","crisp","salty","tasty"],
  },
  {
    theme: "Describing things 2",
    themeHe: "תיאור דברים 2",
    words: ["academic","accidental","active","artistic","athletic","central","challenging","confusing","continuous","countless","critical","cultural","current","dependent","disabled","dull","electrical","entire","environmental","experienced","extraordinary","fashionable","financial","fond","forbidden","fortunate","general","global","gorgeous","delightful","endless","stupid"],
  },
  {
    theme: "Describing things 3",
    themeHe: "תיאור דברים 3",
    words: ["hidden","historic","homeless","humid","immediate","improper","incorrect","industrial","insane","legal","liquid","male","mass","medium","mental","mild","naked","nasty","nearby","neutral","numerous","offensive","ordinary","outstanding","painful","passive","poisonous","positive","pregnant","prepared","primitive","qualified","rational","religious","remarkable","scenic","stable","stormy","temporary","unemployed","unexpected","unfortunate","unique","unlikely","unlucky","untidy","unwanted","upper","useless","valuable","vegetarian","virtual","weird","worthwhile"],
  },
  {
    theme: "Describing situations",
    themeHe: "תיאור מצבים",
    words: ["average","brief","complex","constant","efficient","essential","obvious","rare","ancient","annual","artificial","authentic","bitter","brilliant","gradual","intense","complicated","effective","flexible","frequent","massive","permanent","rapid","relevant","severe","typical","urgent","accurate","alternative","convenient","visible","extreme","incredible","accessible","organic","learned","particular","successful","common","responsible","social","recent","aware","similar","tragic","deadly"],
  },
  {
    theme: "Home and furniture",
    themeHe: "בית וריהוט",
    words: ["basin","bin","blog","carpet","cushion","dishwasher","duvet","freezer","heater","hut","kettle","ladder","mailbox","wardrobe","greenhouse","household","cabin","ceiling","brick","hammer","log","bubble","bunch","bow","arrow","antique","tank","whistle","access"],
  },
  {
    theme: "Food and drink",
    themeHe: "אוכל ושתייה",
    words: ["alcohol","bacon","broccoli","cabbage","cucumber","lettuce","mustard","peanut","pineapple","pork","salmon","shrimp","spice","spinach","strawberry","tuna","popcorn","takeaway","loaf","bakery","baker","jam","steam","straw"],
  },
  {
    theme: "The body and health",
    themeHe: "הגוף והבריאות",
    words: ["ache","aspirin","beard","blush","elbow","forehead","muscle","nail","skin","thumb","tongue","vein","cancer","flu","disease","illness","infection","injury","sickness","sneeze","tablet","treatment","surgery","surgeon","clinic","chemist","remedy","prescription","hearing","disability","pregnancy"],
  },
  {
    theme: "Clothes and things we carry",
    themeHe: "בגדים וחפצים",
    words: ["backpack","baggage","bracelet","collar","necklace","pullover","sandal","sleeve","sweatshirt","purse","helmet","parachute","parcel","plug","pipe","ink"],
  },
  {
    theme: "People and jobs",
    themeHe: "אנשים ועבודות",
    words: ["accountant","actress","babysitter","builder","burglar","champion","detective","diver","entertainer","hairdresser","journalist","landlord","librarian","lifeguard","magician","mayor","mechanic","nephew","niece","poet","politician","postman","professor","pupil","referee","researcher","robot","suspect","teammate"],
  },
  {
    theme: "Places and travel",
    themeHe: "מקומות ונסיעות",
    words: ["airline","arrival","border","campsite","canal","cliff","crossing","departure","jungle","lorry","motorcycle","railway","reception","sidewalk","submarine","summit","tent","van","transport"],
  },
  {
    theme: "Nature and animals",
    themeHe: "טבע ובעלי חיים",
    words: ["ant","bark","bull","camel","cattle","cave","climate","coal","cotton","crop","dolphin","fur","giraffe","herd","kitten","lamb","mosquito","mud","ocean","parrot","pond","puppy","rainforest","spider","turtle","volcano","waterfall","whale","wildlife","frost","lightning","thunder","tornado","sunrise","sunset","tropical"],
  },
  {
    theme: "School, study and ideas",
    themeHe: "לימודים ורעיונות",
    words: ["accent","agenda","biology","calculator","chemistry","composition","geography","graduation","laboratory","mathematics","phrase","scholarship","spelling","theory","edition","document","documentary"],
  },
  {
    theme: "Arts, media and entertainment",
    themeHe: "אמנות ותקשורת",
    words: ["applause","artist","circus","comedy","flute","jazz","keyboard","trumpet","puzzle","snowboard","gymnastics","tournament","league","goalkeeper","firework","celebrity","channel","comment","attraction","postcard","greeting","compliment","praise","pub"],
  },
  {
    theme: "Society and money",
    themeHe: "חברה וכסף",
    words: ["agriculture","allowance","amount","approval","charity","crisis","currency","deposit","income","lottery","pound","prison","property","reward","tax","union","vacancy","violence","virus","agreement","application","booking","battle","bullet","copyright","duty","emperor","politics","marriage","funeral"],
  },
  {
    theme: "Feelings and states (nouns)",
    themeHe: "רגשות ומצבים",
    words: ["anger","anxiety","boredom","charm","delight","depression","disappointment","excitement","honesty","hunger","laughter","luxury","passion","patience","sympathy","tension","stress","guilt","darkness","emotion","enjoyment","encounter"],
  },
  {
    theme: "Everyday ideas 1",
    themeHe: "רעיונות יומיומיים 1",
    words: ["belief","chaos","conclusion","confusion","construction","development","device","disagreement","disaster","era","existence","experiment","exploration","facility","farming","feast","filter","fitness","forecast","foundation","gap","gardening","gesture","goods","growth","handshake","handwriting","height","horizon","immigration","improvement","instruction","instructor","invitation","journal","justice","membership","mess","minority","mission","monster","motto","nap","network","nutrition","object","obstacle","opening"],
  },
  {
    theme: "Everyday ideas 2",
    themeHe: "רעיונות יומיומיים 2",
    words: ["option","origin","password","penny","preference","president","principle","privacy","prize","protection","proverb","quantity","queue","recycling","reduction","registration","religion","rubbish","safety","season","selection","session","signature","skyscraper","slope","smoker","sponsor","stall","sticker","storage","surface","teamwork","temper","tin","toothpaste","tourism","tragedy","warning","wire","workplace","yoga","cell","comparison","designer","electricity","possibility","volume"],
  },
  {
    theme: "Big ideas 1",
    themeHe: "רעיונות גדולים 1",
    words: ["purpose","opportunity","advantage","society","environment","behaviour","attitude","result","situation","benefit","method","reason","goal","skill","knowledge","success","failure","decision","solution","opinion","advice","progress","effort","confidence","pressure","relationship","communication","culture","tradition","generation","career","salary","customer","product","service","quality","achievement","responsibility","ability","experience","concern"],
  },
  {
    theme: "Big ideas 2",
    themeHe: "רעיונות גדולים 2",
    words: ["disadvantage","apology","argument","arrangement","assistance","atmosphere","audience","authority","background","barrier","boundary","ceremony","circumstance","committee","competition","conflict","contribution","criticism","curiosity","definition","consequence","evidence","pollution","resource","economy","ambition","appearance","bargain","category","commitment","community","compromise","consumer","contract","contrast","destination","discipline","efficiency","enthusiasm","equipment"],
  },
  {
    theme: "Big ideas 3 and words from newspapers",
    themeHe: "רעיונות גדולים 3 ושפת עיתונות",
    words: ["colleague","employee","employer","government","effect","impact","issue","policy","process","research","source","technology","variety","advertising","destruction","feature","structure","contest","element","living","position","retire","fortune","signal","spirit","victim","alarm","explosion","insurance","jogging","robber","terrorism","bank","branch","range","shade","track","gentleman","horror","orchestra","passage","republic","weapon"],
  },
];
