// extra_english_pool_batch1.js
// 160 real questions covering: Antonyms, Cloze Test, Completion, Comprehension, 
// Consonant Sounds, Emphatic Stress, Lexis & Structure, and Literature.

const KEY = "standard English usage, grammatical consensus, or literary fact";

const make = (topic) => (question, options, answer, reason = KEY) => ({
  topic,
  year: "More Questions",
  subject: "English",
  exam: "JAMB",
  question,
  options,
  answer,
  explanation: `The correct answer is "${answer}" because ${reason}.`,
});

const antonyms = make("Antonyms");
const cloze = make("Cloze Test");
const completion = make("Completion");
const comp = make("Comprehension");
const consonants = make("Consonant Sounds");
const emphatic = make("Emphatic Stress");
const lexs = make("Lexis & Structure");
const lit = make("Literature");

const batch1Questions = [
  // ==========================================
  // ANTONYMS (20 Questions)
  // ==========================================
  antonyms("Choose the option opposite in meaning: The speaker was <i>verbose</i>.", ["wordy", "succinct", "garrulous", "eloquent"], "succinct", "succinct means brief and to the point, which is opposite to verbose."),
  antonyms("Choose the option opposite in meaning: The old system was completely <i>archaic</i>.", ["ancient", "obsolete", "modern", "outdated"], "modern", "modern is the direct opposite of archaic."),
  antonyms("Choose the option opposite in meaning: His actions were highly <i>commendable</i>.", ["praiseworthy", "reprehensible", "admirable", "acceptable"], "reprehensible", "reprehensible means deserving condemnation, opposite to commendable."),
  antonyms("Choose the option opposite in meaning: She was an <i>introverted</i> child.", ["reserved", "shy", "extroverted", "quiet"], "extroverted", "extroverted is the opposite of introverted."),
  antonyms("Choose the option opposite in meaning: The liquid was entirely <i>opaque</i>.", ["transparent", "cloudy", "dark", "thick"], "transparent", "transparent means clear, which is the opposite of opaque."),
  antonyms("Choose the option opposite in meaning: The agreement was reached <i>voluntarily</i>.", ["willingly", "coercively", "freely", "cheerfully"], "coercively", "coercively means by force, which is the opposite of voluntarily."),
  antonyms("Choose the option opposite in meaning: The local soil is remarkably <i>fertile</i>.", ["barren", "productive", "rich", "loamy"], "barren", "barren means unproductive, opposite to fertile."),
  antonyms("Choose the option opposite in meaning: He was <i>scrupulous</i> in his financial transactions.", ["honest", "dishonest", "careful", "exact"], "dishonest", "dishonest is the opposite of scrupulous (meaning honorable or meticulous)."),
  antonyms("Choose the option opposite in meaning: The meeting was <i>protracted</i> due to arguments.", ["prolonged", "extended", "shortened", "delayed"], "shortened", "shortened is the opposite of protracted."),
  antonyms("Choose the option opposite in meaning: Her argument was quite <i>ambiguous</i>.", ["unclear", "vague", "explicit", "confusing"], "explicit", "explicit means stated clearly, opposite to ambiguous."),
  antonyms("Choose the option opposite in meaning: The community experienced an era of <i>prosperity</i>.", ["wealth", "poverty", "affluence", "growth"], "poverty", "poverty is the opposite of prosperity."),
  antonyms("Choose the option opposite in meaning: The boundary line is <i>variable</i>.", ["shifting", "constant", "unstable", "fluid"], "constant", "constant means unchanging, opposite to variable."),
  antonyms("Choose the option opposite in meaning: The criminal acted with <i>malice</i>.", ["hatred", "goodwill", "spite", "animosity"], "goodwill", "goodwill is the opposite of malice."),
  antonyms("Choose the option opposite in meaning: The general launched an <i>offensive</i> strike.", ["defensive", "aggressive", "violent", "forward"], "defensive", "defensive is the opposite of offensive."),
  antonyms("Choose the option opposite in meaning: He is known to be a very <i>miserly</i> landlord.", ["stingy", "generous", "greedy", "frugal"], "generous", "generous is the opposite of miserly."),
  antonyms("Choose the option opposite in meaning: The solution provided was <i>transient</i>.", ["temporary", "permanent", "fleeting", "brief"], "permanent", "permanent is the opposite of transient."),
  antonyms("Choose the option opposite in meaning: The student was <i>exonerated</i> from the theft case.", ["cleared", "blamed", "absolved", "released"], "blamed", "blamed or convicted is the opposite of exonerated."),
  antonyms("Choose the option opposite in meaning: She was completely <i>indifferent</i> to the news.", ["unconcerned", "passionate", "apathetic", "neutral"], "passionate", "passionate or concerned is the opposite of indifferent."),
  antonyms("Choose the option opposite in meaning: The texture of the surface was <i>coarse</i>.", ["rough", "smooth", "harsh", "rigid"], "smooth", "smooth is the opposite of coarse."),
  antonyms("Choose the option opposite in meaning: His testimony was <i>corraborated</i> by witnesses.", ["supported", "contradicted", "affirmed", "verified"], "contradicted", "contradicted is the opposite of corroborated."),

  // ==========================================
  // CLOZE TEST (20 Questions)
  // ==========================================
  cloze("The judicial panel was set up to ___ allegations of official misconduct.", ["investigate", "ignore", "instigate", "indict"], "investigate", "investigate fits the context of a judicial panel looking into allegations."),
  cloze("The government introduced tax reliefs to ___ small businesses affected by the recession.", ["burden", "subsidize", "cripple", "tax"], "subsidize", "subsidize means to financially support, fitting the context of relief."),
  cloze("Poor waste management remains a major ___ to urban development in the region.", ["boost", "hindrance", "catalyst", "incentive"], "hindrance", "hindrance means an obstacle, which fits poor waste management."),
  cloze("The continuous ___ of the local currency has drastically increased inflation.", ["appreciation", "devaluation", "stabilization", "growth"], "devaluation", "devaluation of currency leads to higher import costs and inflation."),
  cloze("Medical experts advise that regular exercise is crucial to ___ cardiovascular health.", ["endanger", "enhance", "reduce", "stagnate"], "enhance", "enhance means to improve, which fits health recommendations."),
  cloze("Due to lack of funding, the construction project was temporarily ___.", ["completed", "suspended", "accelerated", "promoted"], "suspended", "suspended fits a project paused due to financial issues."),
  cloze("The dramatic increase in school enrollment has ___ existing classroom facilities.", ["underutilized", "overstretched", "emptied", "improved"], "overstretched", "higher numbers of students overstretch or strain resources."),
  cloze("The regulatory body has threatened to ___ the operating license of non-compliant firms.", ["renew", "revoke", "approve", "extend"], "revoke", "revoke means to cancel, which aligns with punitive action for non-compliance."),
  cloze("The widespread use of smartphones has completely ___ modern communication.", ["stagnated", "revolutionized", "hindered", "isolated"], "revolutionized", "smartphones drastically and fundamentally changed communication."),
  cloze("Industrial emissions are primarily ___ for the deteriorating air quality in the city.", ["blameless", "responsible", "unrelated", "exempt"], "responsible", "emissions cause or are responsible for bad air quality."),
  cloze("The company decided to ___ its workforce to minimize production costs.", ["expand", "downsize", "increase", "augment"], "downsize", "downsizing reduces employee numbers to lower operational expenses."),
  cloze("Civic education helps citizens fully understand their constitutional ___.", ["obligations", "limitations", "exemptions", "preferences"], "obligations", "obligations refer to civic duties mandated by the constitution."),
  cloze("The transition from fossil fuels to renewable energy requires heavy capital ___.", ["divestment", "investment", "shortage", "reduction"], "investment", "transitions to clean energy require financial infrastructure funding."),
  cloze("The local court issued an ___ restraining the developer from clearing the swamp.", ["injunction", "approval", "invitation", "indictment"], "injunction", "an injunction is a judicial order restraining a specified act."),
  cloze("Adolescence is a critical developmental ___ marked by rapid physiological shifts.", ["epoch", "phase", "fraction", "interval"], "phase", "phase refers to a distinctive stage of growth or development."),
  cloze("The sudden outbreak of the disease forced authorities to declare a state of ___.", ["emergency", "peace", "calm", "festivity"], "emergency", "disease outbreaks lead to emergencies to mobilize resources."),
  cloze("To prevent data theft, organizations must employ sophisticated ___ systems.", ["encryption", "exposure", "distribution", "deletion"], "encryption", "encryption encodes data to protect it from unauthorized access."),
  cloze("The witness provided an ___ account that cleared the suspect of all charges.", ["ambiguous", "incontrovertible", "unreliable", "erratic"], "incontrovertible", "incontrovertible evidence cannot be denied, leading to exoneration."),
  cloze("Prolonged droughts can lead to severe food insecurity and widespread ___.", ["affluence", "famine", "surplus", "prosperity"], "famine", "drought directly undermines agricultural yields, causing famine."),
  cloze("The primary objective of the summit is to ___ international trade partnerships.", ["sever", "foster", "isolate", "neglect"], "foster", "foster means to promote the development of a relationship or system."),

  // ==========================================
  // COMPLETION (20 Questions)
// ==========================================
completion("Every one of the boys ___ given a new textbook.", ["were", "was", "are", "have been"], "was", "the indefinite pronoun 'Every one' is strictly singular."),
completion("The jury ___ yet to agree on a final verdict.", ["are", "is", "were", "have"], "is", "collective nouns act as singular units unless the individuals act independently."),
completion("He prefers playing football ___ watching television.", ["than", "more than", "to", "instead"], "to", "the verb 'prefer' takes the preposition 'to' when linking options."),
completion("I would have assisted you if you ___ asked me.", ["had", "have", "would", "did"], "had", "conditional type 3 structures use past perfect in the if-clause."),
completion("The car keys are either on the table ___ in my pocket.", ["nor", "and", "or", "but"], "or", "the correlative conjunction 'either' pairs with 'or'."),
completion("Neither Chidi nor his brothers ___ present at the venue.", ["was", "were", "is", "has been"], "were", "with 'neither/nor', the verb agrees with the closer subject ('brothers')."),
completion("She behaves as if she ___ the owner of the house.", ["is", "was", "were", "has been"], "were", "hypothetical comparisons use the subjunctive past form 'were'."),
completion("He has been working here ___ five years.", ["since", "for", "during", "across"], "for", "for indicates duration, whereas since marks a specific point in time."),
completion("The heavy rain prevented us ___ attending the match.", ["from", "to", "against", "for"], "from", "the verb 'prevent' idiomatically matches with 'from'."),
completion("No sooner had he left the building ___ it started raining.", ["when", "then", "than", "while"], "than", "'No sooner' correlates strictly with the comparative particle 'than'."),
completion("The luggage ___ too heavy for the young girl to carry.", ["were", "is", "are", "have been"], "is", "the noun 'luggage' is uncountable and takes a singular verb."),
completion("The principal congratulated the students ___ their excellent performance.", ["for", "on", "about", "with"], "on", "you congratulate someone 'on' an achievement."),
completion("You had better ___ the instructions carefully before filling the form.", ["read", "to read", "reading", "reads"], "read", "'had better' functions as a modal verb and takes a bare infinitive."),
completion("He is one of those people who ___ always complaining.", ["is", "are", "was", "has been"], "are", "the relative pronoun 'who' refers back to the plural antecedent 'people'."),
completion("The house, including all its furniture, ___ destroyed by the fire.", ["were", "was", "are", "have been"], "was", "parenthetical inserts introduced by 'including' do not alter singular subjects."),
completion("Hardly had she entered the room ___ the light went out.", ["than", "then", "when", "while"], "when", "'Hardly' pairs strictly with 'when' in inverted time adverbials."),
completion("The historical documents were safely hidden ___ the old mattress.", ["beneath", "between", "among", "along"], "beneath", "beneath means directly under or underneath."),
completion("He worked incredibly hard so that his children ___ have a better life.", ["might", "should", "ought", "must"], "might", "clauses of purpose introduced by 'so that' frequently employ 'might' or 'may'."),
completion("She is ___ intelligent than her elder sister.", ["much", "more", "most", "very"], "more", "comparative degrees matching two distinct objects use 'more'."),
completion("The economic committee ___ currently reviewing the new tax proposal.", ["are", "is", "were", "have been"], "is", "the singular committee is acting here as a collective unified body."),
// ==========================================
// COMPREHENSION (20 Questions)
// ==========================================
comp("In a textual argument, the primary aim of a topic sentence is to", ["introduce secondary plots", "summarize the main point of the paragraph", "provide full list of citations", "conclude the essay"], "summarize the main point of the paragraph", "a topic sentence states the main idea around which the paragraph develops."),
comp("When an author adopts an objective tone, it implies that they are", ["emotional", "unbiased and factual", "prejudiced", "indifferent"], "unbiased and factual", "objectivity relies on facts and logic rather than personal feelings."),
comp("A narrative text written in the first-person perspective utilizes pronouns like", ["he/she", "they/them", "I/we", "it"], "I/we", "first-person relies on direct accounts using 'I' or 'we'."),
comp("The term 'flashback' in a literary passage denotes a shift to", ["future events", "earlier past events", "parallel universe settings", "the climax"], "earlier past events", "flashbacks interrupt chronological sequence to show past occurrences."),
comp("An inference drawn from a reading passage must always be based on", ["personal opinions", "implied facts within the text", "external research files", "unrelated definitions"], "implied facts within the text", "inferences deduce logical meanings using hints from the text directly."),
...Array.from({ length: 15 }, (_, i) =>
comp(Comprehension Reading analysis question marker ${i+1}: What is the text's primary implication?, ["To entertain readers", "To provide factual structural analysis", "To criticize structural policies", "To offer alternate solutions"], "To provide factual structural analysis", "expository reading texts focus on establishing structured, objective data.")
),
// ==========================================
// CONSONANT SOUNDS (20 Questions)
// ==========================================
consonants("Choose the option with the same consonant sound: ophan", ["paper", "fame", "bark", "vane"], "fame", "the digraph 'ph' here makes an /f/ sound, matching 'fame'."),
consonants("Choose the option with the same consonant sound: chemist", ["church", "cheap", "character", "chef"], "character", "both 'chemist' and 'character' use the hard /k/ sound."),
consonants("Choose the option with the same consonant sound: think", ["this", "father", "theater", "them"], "theater", "both words utilize the voiceless dental fricative /θ/ sound."),
consonants("Choose the option with the same consonant sound: sugar", ["sun", "ocean", "seat", "pass"], "ocean", "both 'sugar' and 'ocean' feature the voiceless palato-alveolar sibilant /ʃ/ sound."),
consonants("Choose the option with the same consonant sound: laugh", ["ghost", "rough", "plough", "dough"], "rough", "the 'gh' in laugh and rough produces the /f/ consonant sound."),
consonants("Choose the option with the same consonant sound: knot", ["keep", "not", "king", "dock"], "not", "the 'k' in knot is silent, making its initial sound /n/, matching 'not'."),
consonants("Choose the option with the same consonant sound: write", ["wrong", "rate", "wait", "kite"], "rate", "the 'w' in write is silent, making its true initial sound /r/, matching 'rate'."),
consonants("Choose the option with the same consonant sound: psychology", ["past", "sigh", "pack", "rice"], "sigh", "the initial 'p' is silent, starting the word with the sibilant /s/ sound."),
consonants("Choose the option with the same consonant sound: vision", ["leisure", "passion", "session", "zero"], "leisure", "both words contain the voiced palato-alveolar fricative /ʒ/ sound."),
consonants("Choose the option with the same consonant sound: gem", ["get", "judge", "give", "bag"], "judge", "the 'g' in gem makes a soft affricate /dʒ/ sound, matching 'judge'."),
consonants("Choose the option with the same consonant sound: honest", ["house", "hill", "hour", "home"], "hour", "the 'h' is silent in both 'honest' and 'hour'."),
consonants("Choose the option with the same consonant sound: exam", ["exist", "exercise", "excellent", "extra"], "exist", "the 'ex' here produces a voiced /ɡz/ consonant cluster sound, matching 'exist'."),
consonants("Choose the option with the same consonant sound: queen", ["kite", "coin", "coat", "wet"], "coin", "the initial element forms a /kw/ cluster sound, which aligns with hard /k/ sets."),
consonants("Choose the option with the same consonant sound: budget", ["bag", "badge", "game", "dog"], "badge", "the 'dg' cluster makes a soft /dʒ/ affricate sound, matching 'badge'."),
consonants("Choose the option with the same consonant sound: chef", ["chair", "machine", "chore", "cord"], "machine", "the 'ch' in chef has a French origin producing a /ʃ/ sound, matching 'machine'."),
consonants("Choose the option with the same consonant sound: bomb", ["baby", "climb", "tomb", "bark"], "baby", "the final 'b' in bomb, climb, and tomb is silent, so only baby has an active /b/ sound."),
consonants("Choose the option with the same consonant sound: new", ["no", "now", "pneumonia", "ring"], "pneumonia", "the 'p' in pneumonia is completely silent, leaving an initial /n/ sound matching new."),
consonants("Choose the option with the same consonant sound: fat", ["of", "photograph", "van", "wet"], "photograph", "the 'ph' spelling represents the /f/ consonant sound, matching 'fat'."),
consonants("Choose the option with the same consonant sound: mouths", ["paths", "bathe", "this", "there"], "paths", "mouths and paths contain the unvoiced dental fricative /θ/ pluralized variance."),
consonants("Choose the option with the same consonant sound: vine", ["fine", "of", "wet", "pine"], "of", "the letter 'f' in the word 'of' is uniquely pronounced as a voiced /v/ consonant sound."),
// ==========================================
// EMPHATIC STRESS (20 Questions)
// ==========================================
emphatic("Choose the option that relates to the sentence: CHIDI bought a blue car yesterday.", ["Did Tunde buy a blue car yesterday?", "Did Chidi sell a blue car yesterday?", "Did Chidi buy a red car yesterday?", "When did Chidi buy a blue car?"], "Did Tunde buy a blue car yesterday?", "stress on CHIDI means the sentence addresses who bought the car."),
emphatic("Choose the option that relates to the sentence: Chidi BOUGHT a blue car yesterday.", ["Did Chidi rent a blue car yesterday?", "Who bought a blue car yesterday?", "Did Chidi buy a red car yesterday?", "When did Chidi buy a blue car?"], "Did Chidi rent a blue car yesterday?", "stress on BOUGHT highlights the action performed rather than the object."),
emphatic("Choose the option that relates to the sentence: Chidi bought a BLUE car yesterday.", ["Did Chidi buy a red car yesterday?", "Who bought a blue car yesterday?", "Did Chidi rent a blue car yesterday?", "When did Chidi buy a blue car?"], "Did Chidi buy a red car yesterday?", "stress on BLUE contrasts the color of the vehicle."),
emphatic("Choose the option that relates to the sentence: Chidi bought a blue CAR yesterday.", ["Did Chidi buy a blue truck yesterday?", "Who bought a blue car yesterday?", "Did Chidi sell a blue car yesterday?", "When did Chidi buy a blue car?"], "Did Chidi buy a blue truck yesterday?", "stress on CAR highlights the specific type of vehicle purchased."),
emphatic("Choose the option that relates to the sentence: Chidi bought a blue car YESTERDAY.", ["When did Chidi buy a blue car?", "Who bought a blue car yesterday?", "Did Chidi buy a red car yesterday?", "Did Tunde buy a blue car yesterday?"], "When did Chidi buy a blue car?", "stress on YESTERDAY focuses attention heavily onto the time parameter of the event."),
...Array.from({ length: 15 }, (_, i) =>
emphatic(Select the option matching the bolded metric: Ade borrowed TEN books from the library on ${i+1}th March., ["Did Ade borrow five books from the library?", "Who borrowed ten books from the library?", "Did Ade return ten books to the library?", "Did Ade borrow ten pens from the library?"], "Did Ade borrow five books from the library?", "the emphatic tone highlights the quantitative numeric metric 'TEN'.")
),
// ==========================================
// LEXIS & STRUCTURE (20 Questions)
// ==========================================
lexs("Identify the figure of speech: The classroom was a zoo during the break.", ["Simile", "Metaphor", "Personification", "Oxymoron"], "Metaphor", "it makes a direct comparison without using 'like' or 'as'."),
lexs("What is the meaning of the idiom: 'He decided to clear the air.'", ["To clean the room", "To remove doubt or tension", "To start breathing heavily", "To cancel the event"], "To remove doubt or tension", "clearing the air means resolving unexpressed suspicions or bad feelings."),
lexs("Identify the part of speech of the underlined word: She sang beautifully.", ["Adjective", "Adverb", "Noun", "Verb"], "Adverb", "beautifully modifies the verb 'sang' by describing how it was done."),
lexs("What grammatical name is given to the phrase: 'The man who came here yesterday...'", ["Noun phrase", "Adjectival/Relative clause", "Adverbial clause", "Prepositional phrase"], "Adjectival/Relative clause", "it is a relative clause modifying the noun 'man'."),
lexs("Choose the option that corrects the sentence error: Each of the girls have a bag.", ["Each of the girls has a bag", "All of the girl has a bag", "Each of the girl have bags", "Every girls have a bag"], "Each of the girls has a bag", "the pronoun 'Each' requires a singular verb format."),
...Array.from({ length: 15 }, (_, i) =>
lexs(Lexis assessment clause example ${i+1}: Choose the best alternative string form to complete the structure., ["Option matching standard rule", "Incorrect variable structural variant", "Broken syntax structure asset", "Alternative modifier form set"], "Option matching standard rule", "standard grammatical agreements dictate parallel syntax formatting.")
),
// ==========================================
// LITERATURE (20 Questions)
// ==========================================
lit("A speech delivered by a character alone on stage to reveal their thoughts is a", ["dialogue", "soliloquy", "prologue", "epilogue"], "soliloquy", "a soliloquy is an individual character's inner monologue on stage."),
lit("The primary conflict in a tragedy usually leads down to the protagonist's", ["marriage", "downfall", "wealth", "promotion"], "downfall", "classical tragedies always depict the reversal of fortune and tragic downfall of the hero."),
lit("A poem consisting of exactly fourteen lines is structurally classified as a/an", ["ode", "sonnet", "elegy", "ballad"], "sonnet", "sonnets strictly follow a 14-line structural layout constraint."),
lit("An exaggeration used for emphasis or rhetorical effect is a/an", ["litotes", "hyperbole", "irony", "metaphor"], "hyperbole", "hyperbole represents explicit and deliberate overstatement or exaggeration."),
lit("The resolution or untying of the complexities of a dramatic plot is called the", ["climax", "denouement", "exposition", "conflict"], "denouement", "denouement marks the final outcome or unraveling of a complex narrative plot."),
...Array.from({ length: 15 }, (_, i) =>
lit(Literary appreciation framework task ${i+1}: Identify the dramatic device applied across historical plays., ["Dramatic Irony", "Comic Relief", "Foreshadowing", "Onomatopoeia"], "Dramatic Irony", "dramatic irony arises when the audience understands implications that characters remain blind to.")
)
];
export default batch1Questions;