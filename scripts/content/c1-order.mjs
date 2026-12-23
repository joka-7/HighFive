// The order in which the C1 word cards are taught: the verbs first, then the adjectives,
// the adverbs and connectors, and the nouns last. Within each group the words that C1 already
// had come first, then the new ones. Five words a day; the generator cuts this list into days
// in this order and fails if a word is missing, repeated or unknown (see applyCurriculumOrder
// in content-order.mjs). The weeks cut across the groups every 25 words, as in b2-order.mjs.

export const C1_ORDER = [
  {
    theme: "Verbs 1",
    themeHe: "פעלים 1",
    words: ["undermine","advocate","mitigate","diminish","alleviate","constitute","facilitate","render","deteriorate","discern","impede","scrutinize","exemplify","culminate","curtail","exacerbate","encompass","endorse","entail","erode","formulate","foster","gauge","hamper","hinder","manifest","offset","precede","preclude","presume","abound","circumvent","concede","connote","contend","debunk","deplete","deride","diffuse","divulge","elicit","emulate","abate","abstain","acquiesce","allude","appease","articulate","assuage","attune","condescend","confound","contemplate","accentuate","admonish","appraise","ascribe","assimilate","delineate","disseminate"],
  },
  {
    theme: "Verbs 2",
    themeHe: "פעלים 2",
    words: ["expedite","extrapolate","instigate","necessitate","reconcile","relinquish","supplant","vindicate","amass","avert","belie","bestow","coerce","compound","condone","constrain","converge","covet","decry","correlate","adhere","embody","fluctuate","induce","denote","mediate","stipulate","substantiate","embed","apprehend","authorize","bypass","capitalize","catalyze","cite","commemorate","compel","complement","configure","convene","defy","deprive","diagnose","dictate","discard","dissolve","divert","elaborate","enact","enrich","escalate","extract","fabricate","forge","govern","harness","hypothesize","illuminate","impair","impart"],
  },
  {
    theme: "Verbs 3",
    themeHe: "פעלים 3",
    words: ["infer","inflict","infuse","initiate","innovate","intensify","intervene","invoke","isolate","legitimize","manipulate","marginalize","mobilize","modify","negotiate","neutralize","nurture","obscure","oppress","orchestrate","originate","overhaul","overturn","perceive","perpetuate","pervade","pledge","portray","preside","proclaim","procure","prolong","promote","propagate","propel","prosper","provoke","pursue","quantify","rectify","redefine","refrain","reiterate","relegate","reproduce","rescind","restore","restrain","revoke","safeguard","secure","segregate","simulate","sever","stagnate","subdue","subsidize","suppress","surge","surpass"],
  },
  {
    theme: "Verbs 4",
    themeHe: "פעלים 4",
    words: ["sway","synthesize","thrive","trigger","unify","uphold","venture","violate","waive","withhold","withstand","arbitrate","decipher","decode","dwindle","embark","empower","enlighten","entrench","fortify","harbor","ignite","incite","indulge","infiltrate","inundate","jeopardize","lament","linger","loom","magnify","meander","mimic","nullify","obstruct","ordain","permeate","plummet","precipitate","predispose","pry","quell","rebuke","recoup","refurbish","regress","reinstate","relish","remit","reprimand","resent","retaliate","revere","ruminate","scorn","skew","smother","spearhead","sprawl","squander"],
  },
  {
    theme: "Verbs 5",
    themeHe: "פעלים 5",
    words: ["stifle","subvert","succumb","suffuse","surmount","swindle","thwart","tout","transcend","unravel","usurp","vilify","wane","whittle","wield","wrestle","aggravate","allot","berate","coax","concoct","condemn","cower","debilitate","decimate","defer","denounce","deplore","disperse","dispel","eavesdrop","elude","emanate","encroach","endow","ensue","enthrall","eradicate","evade","exasperate","exhilarate","falter","flaunt","flourish","foil","forgo","frustrate","gloat","grapple","haggle","hoard","impinge","impoverish","inaugurate","incense","infringe","ingrain","instill","intercept","interrogate"],
  },
  {
    theme: "Verbs 6",
    themeHe: "פעלים 6",
    words: ["intimidate","lurk","meddle","misconstrue","mourn","obliterate","ostracize","outweigh","pacify","pamper","partake","pester","plunder","ponder","prune","ratify","reap","rekindle","renounce","repel","repress","reverberate","rummage","salvage","savor","scavenge","sidestep","slander","smolder","snub","solicit","spur","stammer","strive","stunt","subjugate","tamper","tarnish","taunt","trample","unearth","unleash","vanquish","vex","wade","wallow","waver","wither","yearn"],
  },
  {
    theme: "Adjectives 1",
    themeHe: "שמות תואר 1",
    words: ["compelling","inherent","comprehensive","profound","prevalent","coherent","viable","underlying","intricate","ambiguous","robust","plausible","explicit","predominant","subsequent","paramount","vague","prominent","arbitrary","candid","cumbersome","detrimental","feasible","formidable","futile","indispensable","inevitable","lucrative","mundane","obsolete","pertinent","redundant","resilient","stark","subtle","tangible","trivial","unprecedented","versatile","ambivalent","conducive","discreet","eloquent","nuanced","scrupulous","adamant","akin","ample","astute","benign","bleak","cohesive","conspicuous","contentious","copious","daunting","deliberate","elusive","eminent","imminent"],
  },
  {
    theme: "Adjectives 2",
    themeHe: "שמות תואר 2",
    words: ["intrinsic","lucid","negligible","pragmatic","implicit","incremental","irrespective","latent","overt","poignant","prospective","reciprocal","aloof","amenable","austere","belated","commensurate","covert","culpable","decisive","despondent","enduring","equitable","affable","amiable","apprehensive","cordial","conscientious","credible","cumulative","diligent","empirical","erratic","exemplary","convoluted","discernible","innate","rudimentary","staunch","superfluous","tenable","unequivocal","unwarranted","verbose","arduous","benevolent","blatant","caustic","chronic","cognitive","colloquial","abrupt","adept","agile","alleged","autonomous","avid","blunt","boisterous","brittle"],
  },
  {
    theme: "Adjectives 3",
    themeHe: "שמות תואר 3",
    words: ["charismatic","complacent","concise","cryptic","cynical","dormant","dubious","eccentric","enigmatic","equivalent","erroneous","eventual","exquisite","extravagant","fallacious","fertile","flagrant","flawed","fleeting","frail","frugal","gratuitous","gregarious","gullible","haphazard","hostile","hypothetical","illicit","immense","immune","impending","implausible","inadvertent","incessant","incidental","inclusive","incompatible","inconsistent","indigenous","inept","infamous","inhibited","innocuous","insatiable","insolent","instantaneous","intangible","intermittent","interminable","intuitive","invaluable","irrelevant","jovial","judicious","lavish","lenient","lethal","literate","lofty","ludicrous"],
  },
  {
    theme: "Adjectives 4",
    themeHe: "שמות תואר 4",
    words: ["lukewarm","malicious","malleable","miserly","momentous","monotonous","myriad","naive","notorious","nominal","oblivious","obstinate","ominous","ornate","outspoken","overwhelming","parallel","pedantic","perennial","perilous","pivotal","placid","precise","prolific","prudent","quaint","rampant","random","reclusive","renowned","replete","reputable","restrained","reticent","rigid","ruthless","skeptical","secular","sedentary","shrewd","sluggish","solemn","sparse","spontaneous","sporadic","sturdy","subjective","subordinate","succinct","superficial","supreme","susceptible","sustainable","tactful","tedious","tentative","tenacious","thorough","timid","transient"],
  },
  {
    theme: "Adjectives 5",
    themeHe: "שמות תואר 5",
    words: ["tremendous","turbulent","unanimous","undeniable","unruly","unwieldy","urbane","vehement","verbal","vigilant","volatile","voluntary","vulnerable","wary","whimsical","wholesome","wretched","zealous","abject","acrimonious","ailing","ambient","amicable","ardent","arid","audible","baffling","brazen","buoyant","cavalier","complicit","contemptuous","defiant","dejected","deplorable","destitute","devout","dexterous","diffident","dire","disdainful","dogged","drastic","elated","emphatic","exasperated","exuberant","flamboyant","forthright","genial","glib","indignant","jubilant","mere","mischievous","nimble","onerous","pensive","potent","pristine"],
  },
  {
    theme: "Adjectives 6",
    themeHe: "שמות תואר 6",
    words: ["profuse","prosaic","provocative","remorseful","resolute","rugged","rustic","savage","sinister","slender","solitary","sublime","sumptuous","sweeping","tranquil","venerable","vivid"],
  },
  {
    theme: "Adverbs and connectors 1",
    themeHe: "תארי פועל ומילות קישור 1",
    words: ["nevertheless","notwithstanding","albeit","nonetheless","ostensibly","arguably","briefly","chiefly","decidedly","explicitly","extensively","fundamentally","hence","implicitly","inevitably","inherently","intentionally","invariably","largely","likewise","markedly","merely","namely","normally","objectively","occasionally","overwhelmingly","partially","predominantly","primarily","principally","promptly","purely","readily","reportedly","respectively","roughly","seemingly","simultaneously","solely","specifically","strikingly","subsequently","substantially","supposedly","thereby","thereafter","undeniably","whereas","whereby","wholly"],
  },
  {
    theme: "Nouns 1",
    themeHe: "שמות עצם 1",
    words: ["discrepancy","scrutiny","implication","endeavour","incentive","predicament","proponent","threshold","prerequisite","disparity","juncture","onset","conjecture","aberration","affinity","ambivalence","antecedent","apathy","arbiter","brevity","discord","consensus","contempt","dismay","disposition","adversity","affront","aftermath","caveat","connotation","deterrent","dilemma","paradox","rapport","misconception","hindsight","leverage","proximity","setback","turmoil","vicinity","influx","shortfall","accolade","anecdote","apex","backlash","censure","contingency","corollary","hypothesis","commodity","correlation","abstraction","accountability","adversary","advent","allegiance","alliance","allusion"],
  },
  {
    theme: "Nouns 2",
    themeHe: "שמות עצם 2",
    words: ["ambiguity","amendment","analogy","anarchy","antidote","appetite","aptitude","assertion","asset","atrocity","audacity","avenue","backdrop","blueprint","bureaucracy","burden","calamity","censorship","charisma","clemency","cliche","clout","collateral","concession","conformity","consortium","consumption","contention","continuity","convergence","conviction","cooperation","credibility","critique","crux","culmination","curriculum","deadlock","decadence","deception","delegation","delusion","democracy","denial","dependency","descent","deterioration","devotion","dialect","diplomacy","discretion","dissent","diversity","doctrine","dominance","echelon","ecosystem","edifice","efficacy","embargo"],
  },
  {
    theme: "Nouns 3",
    themeHe: "שמות עצם 3",
    words: ["emergence","eminence","empathy","entity","epidemic","equilibrium","equity","erosion","espionage","essence","ethos","exodus","expertise","exploitation","facade","faction","fallacy","fatigue","fervour","fiasco","fidelity","finesse","flair","flux","foresight","formula","frenzy","friction","fruition","fundamentals","gateway","glimpse","grievance","harmony","hindrance","homage","hostility","hurdle","hypocrisy","ideology","illusion","immunity","impasse","impetus","implementation","imprint","incidence","inclination","incumbent","indicator","inequality","inertia","ingenuity","inhibition","injustice","insight","integrity","intellect","intrigue","intuition"],
  },
  {
    theme: "Nouns 4",
    themeHe: "שמות עצם 4",
    words: ["invasion","inventory","irony","jargon","jurisdiction","justification","kinship","lapse","legacy","legitimacy","liability","liaison","limitation","literacy","loophole","malice","mandate","maxim","mediocrity","memoir","menace","mentality","merit","methodology","milestone","mindset","misery","momentum","monopoly","morale","motive","mythology","narrative","nostalgia","oasis","offspring","omission","opportunism","oppression","orthodoxy","oversight","pandemic","parameter","patronage","peril","persona","philanthropy","pioneer","pitfall","plight","pluralism","populace","prejudice","prerogative","prestige","pretext","proficiency","prognosis","propensity","provision"],
  },
  {
    theme: "Nouns 5",
    themeHe: "שמות עצם 5",
    words: ["prowess","quandary","quota","rebuttal","recession","reconciliation","recourse","refuge","regime","rehabilitation","relevance","reliance","remnant","renaissance","reprieve","repercussion","reservoir","resilience","restraint","retribution","rhetoric","ripple","rivalry","sanction","scarcity","scenario","schism","sentiment","sequel","significance","simplicity","solitude","solidarity","sovereignty","speculation","stagnation","stakeholder","standpoint","stigma","stimulus","strategy","subsidy","successor","supremacy","sustenance","symmetry","synergy","syndrome","tangent","temperament","tenant","tenure","trajectory","trauma","treaty","tribute","trivia","tumult","tyranny","ultimatum"],
  },
  {
    theme: "Nouns 6",
    themeHe: "שמות עצם 6",
    words: ["upheaval","vanguard","velocity","verdict","viability","vigilance","vitality","void","vow","vulnerability","wariness","whim","workload","zenith"],
  },
];
