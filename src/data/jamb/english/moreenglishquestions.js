// extra_english_pool_batch1.js
// 160 questions covering: Antonyms, Cloze Test, Completion, Comprehension,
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

// Reading passages for the Comprehension section
const passageA =
  "<b>Passage A:</b> Every year, thousands of young people leave villages for the cities in search of work. Although some find jobs, many end up in crowded settlements with little access to clean water. Meanwhile, farms in the villages lack hands to tend them, and food production declines.<br><br>";
const passageB =
  "<b>Passage B:</b> Reading is not merely a pastime; it sharpens the mind. A person who reads widely meets new ideas, learns new words, and develops the ability to think critically. However, reading without reflection is like eating without digesting.<br><br>";
const passageC =
  "<b>Passage C:</b> Kofi found a wallet containing a large sum of money on his way to school. Though his family was poor, he handed it to the headmaster, who traced the owner. The owner, a grateful trader, offered to pay Kofi's school fees for a year.<br><br>";

const batch1Questions = [
  // ==========================================
  // ANTONYMS (20 Questions)
  // ==========================================
  antonyms("Choose the option opposite in meaning: The speaker was <i>verbose</i>.", ["wordy", "succinct", "garrulous", "eloquent"], "succinct", "succinct means brief and to the point, which is opposite to verbose"),
  antonyms("Choose the option opposite in meaning: The old system was completely <i>archaic</i>.", ["ancient", "obsolete", "modern", "outdated"], "modern", "modern is the direct opposite of archaic"),
  antonyms("Choose the option opposite in meaning: His actions were highly <i>commendable</i>.", ["praiseworthy", "reprehensible", "admirable", "acceptable"], "reprehensible", "reprehensible means deserving condemnation, opposite to commendable"),
  antonyms("Choose the option opposite in meaning: She was an <i>introverted</i> child.", ["reserved", "shy", "extroverted", "quiet"], "extroverted", "extroverted is the opposite of introverted"),
  antonyms("Choose the option opposite in meaning: The liquid was entirely <i>opaque</i>.", ["transparent", "cloudy", "dark", "thick"], "transparent", "transparent means clear, which is the opposite of opaque"),
  antonyms("Choose the option opposite in meaning: The agreement was reached <i>voluntarily</i>.", ["willingly", "coercively", "freely", "cheerfully"], "coercively", "coercively means by force, which is the opposite of voluntarily"),
  antonyms("Choose the option opposite in meaning: The local soil is remarkably <i>fertile</i>.", ["barren", "productive", "rich", "loamy"], "barren", "barren means unproductive, opposite to fertile"),
  antonyms("Choose the option opposite in meaning: He was <i>scrupulous</i> in his financial transactions.", ["honest", "dishonest", "careful", "exact"], "dishonest", "dishonest is the opposite of scrupulous (meaning honourable or meticulous)"),
  antonyms("Choose the option opposite in meaning: The meeting was <i>protracted</i> due to arguments.", ["prolonged", "extended", "shortened", "delayed"], "shortened", "shortened is the opposite of protracted"),
  antonyms("Choose the option opposite in meaning: Her argument was quite <i>ambiguous</i>.", ["unclear", "vague", "explicit", "confusing"], "explicit", "explicit means stated clearly, opposite to ambiguous"),
  antonyms("Choose the option opposite in meaning: The community experienced an era of <i>prosperity</i>.", ["wealth", "poverty", "affluence", "growth"], "poverty", "poverty is the opposite of prosperity"),
  antonyms("Choose the option opposite in meaning: The boundary line is <i>variable</i>.", ["shifting", "constant", "unstable", "fluid"], "constant", "constant means unchanging, opposite to variable"),
  antonyms("Choose the option opposite in meaning: The criminal acted with <i>malice</i>.", ["hatred", "goodwill", "spite", "animosity"], "goodwill", "goodwill is the opposite of malice"),
  antonyms("Choose the option opposite in meaning: The general launched an <i>offensive</i> strike.", ["defensive", "aggressive", "violent", "forward"], "defensive", "defensive is the opposite of offensive"),
  antonyms("Choose the option opposite in meaning: He is known to be a very <i>miserly</i> landlord.", ["stingy", "generous", "greedy", "frugal"], "generous", "generous is the opposite of miserly"),
  antonyms("Choose the option opposite in meaning: The solution provided was <i>transient</i>.", ["temporary", "permanent", "fleeting", "brief"], "permanent", "permanent is the opposite of transient"),
  antonyms("Choose the option opposite in meaning: The student was <i>exonerated</i> from the theft case.", ["cleared", "blamed", "absolved", "released"], "blamed", "blamed (or convicted) is the opposite of exonerated"),
  antonyms("Choose the option opposite in meaning: She was completely <i>indifferent</i> to the news.", ["unconcerned", "passionate", "apathetic", "neutral"], "passionate", "passionate (or concerned) is the opposite of indifferent"),
  antonyms("Choose the option opposite in meaning: The texture of the surface was <i>coarse</i>.", ["rough", "smooth", "harsh", "rigid"], "smooth", "smooth is the opposite of coarse"),
  antonyms("Choose the option opposite in meaning: His testimony was <i>corroborated</i> by witnesses.", ["supported", "contradicted", "affirmed", "verified"], "contradicted", "contradicted is the opposite of corroborated"),

  // ==========================================
  // CLOZE TEST (20 Questions)
  // ==========================================
  cloze("The judicial panel was set up to ___ allegations of official misconduct.", ["investigate", "ignore", "instigate", "indict"], "investigate", "investigate fits the context of a judicial panel looking into allegations"),
  cloze("The government introduced tax reliefs to ___ small businesses affected by the recession.", ["burden", "subsidize", "cripple", "tax"], "subsidize", "subsidize means to financially support, fitting the context of relief"),
  cloze("Poor waste management remains a major ___ to urban development in the region.", ["boost", "hindrance", "catalyst", "incentive"], "hindrance", "hindrance means an obstacle, which fits poor waste management"),
  cloze("The continuous ___ of the local currency has drastically increased inflation.", ["appreciation", "devaluation", "stabilization", "growth"], "devaluation", "devaluation of currency leads to higher import costs and inflation"),
  cloze("Medical experts advise that regular exercise is crucial to ___ cardiovascular health.", ["endanger", "enhance", "reduce", "stagnate"], "enhance", "enhance means to improve, which fits health recommendations"),
  cloze("Due to lack of funding, the construction project was temporarily ___.", ["completed", "suspended", "accelerated", "promoted"], "suspended", "suspended fits a project paused due to financial issues"),
  cloze("The dramatic increase in school enrollment has ___ existing classroom facilities.", ["underutilized", "overstretched", "emptied", "improved"], "overstretched", "higher numbers of students overstretch or strain resources"),
  cloze("The regulatory body has threatened to ___ the operating license of non-compliant firms.", ["renew", "revoke", "approve", "extend"], "revoke", "revoke means to cancel, which aligns with punitive action for non-compliance"),
  cloze("The widespread use of smartphones has completely ___ modern communication.", ["stagnated", "revolutionized", "hindered", "isolated"], "revolutionized", "smartphones drastically and fundamentally changed communication"),
  cloze("Industrial emissions are primarily ___ for the deteriorating air quality in the city.", ["blameless", "responsible", "unrelated", "exempt"], "responsible", "emissions cause, and are therefore responsible for, bad air quality"),
  cloze("The company decided to ___ its workforce to minimize production costs.", ["expand", "downsize", "increase", "augment"], "downsize", "downsizing reduces employee numbers to lower operational expenses"),
  cloze("Civic education helps citizens fully understand their constitutional ___.", ["obligations", "limitations", "exemptions", "preferences"], "obligations", "obligations refer to civic duties mandated by the constitution"),
  cloze("The transition from fossil fuels to renewable energy requires heavy capital ___.", ["divestment", "investment", "shortage", "reduction"], "investment", "transitions to clean energy require financial infrastructure funding"),
  cloze("The local court issued an ___ restraining the developer from clearing the swamp.", ["injunction", "approval", "invitation", "indictment"], "injunction", "an injunction is a judicial order restraining a specified act"),
  cloze("Adolescence is a critical developmental ___ marked by rapid physiological shifts.", ["epoch", "phase", "fraction", "interval"], "phase", "phase refers to a distinctive stage of growth or development"),
  cloze("The sudden outbreak of the disease forced authorities to declare a state of ___.", ["emergency", "peace", "calm", "festivity"], "emergency", "disease outbreaks lead to emergencies to mobilize resources"),
  cloze("To prevent data theft, organizations must employ sophisticated ___ systems.", ["encryption", "exposure", "distribution", "deletion"], "encryption", "encryption encodes data to protect it from unauthorized access"),
  cloze("The witness provided an ___ account that cleared the suspect of all charges.", ["ambiguous", "incontrovertible", "unreliable", "erratic"], "incontrovertible", "incontrovertible evidence cannot be denied, leading to exoneration"),
  cloze("Prolonged droughts can lead to severe food insecurity and widespread ___.", ["affluence", "famine", "surplus", "prosperity"], "famine", "drought directly undermines agricultural yields, causing famine"),
  cloze("The primary objective of the summit is to ___ international trade partnerships.", ["sever", "foster", "isolate", "neglect"], "foster", "foster means to promote the development of a relationship or system"),

  // ==========================================
  // COMPLETION (20 Questions)
  // ==========================================
  completion("Every one of the boys ___ given a new textbook.", ["were", "was", "are", "have been"], "was", "the indefinite pronoun 'Every one' is singular"),
  completion("The jury ___ yet to agree on a final verdict.", ["are", "is", "were", "have"], "is", "collective nouns act as singular units unless the individuals act independently"),
  completion("He prefers playing football ___ watching television.", ["than", "more than", "to", "instead"], "to", "the verb 'prefer' takes the preposition 'to' when linking options"),
  completion("I would have assisted you if you ___ asked me.", ["had", "have", "would", "did"], "had", "conditional type 3 structures use the past perfect in the if-clause"),
  completion("The car keys are either on the table ___ in my pocket.", ["nor", "and", "or", "but"], "or", "the correlative conjunction 'either' pairs with 'or'"),
  completion("Neither Chidi nor his brothers ___ present at the venue.", ["was", "were", "is", "has been"], "were", "with 'neither/nor', the verb agrees with the closer subject ('brothers')"),
  completion("She behaves as if she ___ the owner of the house.", ["is", "was", "were", "has been"], "were", "hypothetical comparisons use the subjunctive form 'were'"),
  completion("He has been working here ___ five years.", ["since", "for", "during", "across"], "for", "'for' indicates duration, whereas 'since' marks a specific point in time"),
  completion("The heavy rain prevented us ___ attending the match.", ["from", "to", "against", "for"], "from", "the verb 'prevent' idiomatically takes 'from'"),
  completion("No sooner had he left the building ___ it started raining.", ["when", "then", "than", "while"], "than", "'No sooner' correlates with the comparative particle 'than'"),
  completion("The luggage ___ too heavy for the young girl to carry.", ["were", "is", "are", "have been"], "is", "the noun 'luggage' is uncountable and takes a singular verb"),
  completion("The principal congratulated the students ___ their excellent performance.", ["for", "on", "about", "with"], "on", "you congratulate someone 'on' an achievement"),
  completion("You had better ___ the instructions carefully before filling the form.", ["read", "to read", "reading", "reads"], "read", "'had better' functions as a modal verb and takes a bare infinitive"),
  completion("He is one of those people who ___ always complaining.", ["is", "are", "was", "has been"], "are", "the relative pronoun 'who' refers back to the plural antecedent 'people'"),
  completion("The house, including all its furniture, ___ destroyed by the fire.", ["were", "was", "are", "have been"], "was", "phrases introduced by 'including' do not change a singular subject"),
  completion("Hardly had she entered the room ___ the light went out.", ["than", "then", "when", "while"], "when", "'Hardly' pairs with 'when' in inverted time adverbials"),
  completion("The historical documents were safely hidden ___ the old mattress.", ["beneath", "between", "among", "along"], "beneath", "beneath means directly under or underneath"),
  completion("He worked incredibly hard so that his children ___ have a better life.", ["might", "should", "ought", "must"], "might", "clauses of purpose introduced by 'so that' frequently employ 'might' or 'may'"),
  completion("She is ___ intelligent than her elder sister.", ["much", "more", "most", "very"], "more", "the comparative degree comparing two people uses 'more'"),
  completion("The economic committee ___ currently reviewing the new tax proposal.", ["are", "is", "were", "have been"], "is", "the committee is acting here as a single collective body"),

  // ==========================================
  // COMPREHENSION (20 Questions)
  // ==========================================
  comp("In a textual argument, the primary aim of a topic sentence is to", ["introduce secondary plots", "summarize the main point of the paragraph", "provide a full list of citations", "conclude the essay"], "summarize the main point of the paragraph", "a topic sentence states the main idea around which the paragraph develops"),
  comp("When an author adopts an objective tone, it implies that they are", ["emotional", "unbiased and factual", "prejudiced", "indifferent"], "unbiased and factual", "objectivity relies on facts and logic rather than personal feelings"),
  comp("A narrative text written in the first-person perspective uses pronouns like", ["he/she", "they/them", "I/we", "it"], "I/we", "first-person narration relies on direct accounts using 'I' or 'we'"),
  comp("The term 'flashback' in a literary passage denotes a shift to", ["future events", "earlier past events", "parallel universe settings", "the climax"], "earlier past events", "flashbacks interrupt chronological sequence to show past occurrences"),
  comp("An inference drawn from a reading passage must always be based on", ["personal opinions", "implied facts within the text", "external research files", "unrelated definitions"], "implied facts within the text", "inferences deduce logical meanings using hints from the text itself"),

  // Passage A
  comp(passageA + "According to the passage, why do young people leave the villages?", ["To attend school", "To look for work", "To escape famine", "To visit relatives"], "To look for work", "the passage states they leave 'in search of work'"),
  comp(passageA + "Which hardship do many migrants face in the cities?", ["Lack of friends", "Crowded settlements with little clean water", "High taxes", "Too many jobs"], "Crowded settlements with little clean water", "the passage says many end up in crowded settlements with little access to clean water"),
  comp(passageA + "What is the effect of migration on the villages?", ["Food production declines", "Farms expand", "Wages rise", "Cities shrink"], "Food production declines", "farms lack hands to tend them, so food production falls"),
  comp(passageA + "The word 'tend' as used in the passage means", ["ignore", "care for", "sell", "destroy"], "care for", "to tend a farm is to look after and work on it"),
  comp(passageA + "It can be inferred from the passage that", ["rural areas suffer when young people migrate", "city life is always better", "villages have too many farmers", "migration is illegal"], "rural areas suffer when young people migrate", "the passage links migration to a lack of farm labour and falling food production"),

  // Passage B
  comp(passageB + "The writer's main view is that reading", ["wastes time", "sharpens the mind", "is only for students", "should be avoided"], "sharpens the mind", "the second clause of the opening sentence states this directly"),
  comp(passageB + "'Reading without reflection is like eating without digesting' is an example of a", ["simile", "metaphor", "hyperbole", "pun"], "simile", "it compares two things using the word 'like'"),
  comp(passageB + "Which benefit of reading is NOT mentioned in the passage?", ["Learning new words", "Meeting new ideas", "Improved physical strength", "Thinking critically"], "Improved physical strength", "the passage never mentions physical strength"),
  comp(passageB + "The word 'pastime' as used in the passage means", ["a hobby", "a punishment", "a duty", "a career"], "a hobby", "a pastime is an activity done for enjoyment in one's spare time"),
  comp(passageB + "The tone of the passage is best described as", ["instructive", "hostile", "sorrowful", "humorous"], "instructive", "the writer is advising readers on how to benefit from reading"),

  // Passage C
  comp(passageC + "Which quality does Kofi display?", ["Honesty", "Greed", "Laziness", "Pride"], "Honesty", "he returned a wallet full of money despite being poor"),
  comp(passageC + "Who traced the owner of the wallet?", ["Kofi", "The headmaster", "A policeman", "The trader's wife"], "The headmaster", "the passage says Kofi gave it to the headmaster, who traced the owner"),
  comp(passageC + "Why did the owner offer to pay Kofi's school fees?", ["Out of gratitude", "Out of fear", "To bribe him", "To avoid the police"], "Out of gratitude", "the owner is described as grateful"),
  comp(passageC + "'Though his family was poor' suggests that Kofi", ["was tempted to keep the money but did not", "was unaware of the money", "was rich", "wanted a reward"], "was tempted to keep the money but did not", "poverty would make keeping the money tempting, yet he returned it"),
  comp(passageC + "The most suitable title for the passage is", ["The Reward of Honesty", "A Poor Family", "The Lost Trader", "School Fees"], "The Reward of Honesty", "the passage shows Kofi's honesty being rewarded"),

  // ==========================================
  // CONSONANT SOUNDS (20 Questions)
  // ==========================================
  consonants("Choose the option with the same consonant sound as the underlined letters: <u>ph</u>antom", ["paper", "fame", "bark", "vane"], "fame", "the digraph 'ph' makes an /f/ sound, matching 'fame'"),
  consonants("Choose the option with the same consonant sound: <u>ch</u>emist", ["church", "cheap", "character", "chef"], "character", "both 'chemist' and 'character' use the hard /k/ sound"),
  consonants("Choose the option with the same consonant sound: <u>th</u>ink", ["this", "father", "theater", "them"], "theater", "both words use the voiceless dental fricative /θ/"),
  consonants("Choose the option with the same consonant sound: <u>s</u>ugar", ["sun", "ocean", "seat", "pass"], "ocean", "both 'sugar' and 'ocean' begin with the /ʃ/ sound (the 'c' in ocean is pronounced /ʃ/)"),
  consonants("Choose the option with the same consonant sound: lau<u>gh</u>", ["ghost", "rough", "plough", "dough"], "rough", "the 'gh' in laugh and rough produces the /f/ sound"),
  consonants("Choose the option with the same consonant sound at the beginning: <u>kn</u>ot", ["keep", "not", "king", "dock"], "not", "the 'k' in knot is silent, so the initial sound is /n/, matching 'not'"),
  consonants("Choose the option with the same consonant sound at the beginning: <u>wr</u>ite", ["wrong", "rate", "wait", "kite"], "rate", "the 'w' in write is silent, so the initial sound is /r/, matching 'rate'"),
  consonants("Choose the option with the same consonant sound at the beginning: <u>ps</u>ychology", ["past", "sigh", "pack", "rice"], "sigh", "the initial 'p' is silent, so the word begins with /s/"),
  consonants("Choose the option with the same consonant sound: vi<u>s</u>ion", ["leisure", "passion", "session", "zero"], "leisure", "both words contain the voiced palato-alveolar fricative /ʒ/"),
  consonants("Choose the option with the same consonant sound: <u>g</u>em", ["get", "judge", "give", "bag"], "judge", "the 'g' in gem is a soft /dʒ/, matching 'judge'"),
  consonants("Choose the option with the same consonant sound at the beginning: <u>h</u>onest", ["house", "hill", "hour", "home"], "hour", "the 'h' is silent in both 'honest' and 'hour'"),
  consonants("Choose the option with the same consonant sound: e<u>x</u>am", ["exist", "exercise", "excellent", "extra"], "exist", "the 'x' in exam and exist is pronounced /gz/"),
  consonants("Choose the option with the same consonant sound at the beginning: <u>g</u>host", ["gem", "giraffe", "gate", "jam"], "gate", "the 'g' in ghost is the hard /g/, matching 'gate'"),
  consonants("Choose the option with the same consonant sound: bu<u>dg</u>et", ["bag", "badge", "game", "dog"], "badge", "the 'dg' cluster makes the /dʒ/ sound in both budget and badge"),
  consonants("Choose the option with the same consonant sound: <u>ch</u>ef", ["chair", "machine", "chore", "cord"], "machine", "the 'ch' in chef is pronounced /ʃ/, matching 'machine'"),
  consonants("Choose the option containing a silent consonant like the final 'b' in <u>bomb</u>:", ["rob", "lamb", "tub", "crab"], "lamb", "the final 'b' in lamb is silent, as in bomb"),
  consonants("Choose the option with the same consonant sound at the beginning: <u>pn</u>eumonia", ["new", "pin", "ring", "mouth"], "new", "the 'p' in pneumonia is silent, leaving an initial /n/ sound like 'new'"),
  consonants("Choose the option with the same consonant sound: <u>f</u>at", ["of", "photograph", "van", "wet"], "photograph", "the 'ph' in photograph represents the /f/ sound, matching 'fat'"),
  consonants("Choose the option with the same consonant sound: <u>ch</u>eese", ["chef", "chaos", "chair", "school"], "chair", "the 'ch' in both cheese and chair is the affricate /tʃ/"),
  consonants("Choose the option with the same consonant sound: <u>v</u>ine", ["fine", "of", "wet", "pine"], "of", "the letter 'f' in 'of' is pronounced as a voiced /v/"),

  // ==========================================
  // EMPHATIC STRESS (20 Questions)
  // ==========================================
  emphatic("Choose the option that relates to the sentence: CHIDI bought a blue car yesterday.", ["Did Tunde buy a blue car yesterday?", "Did Chidi sell a blue car yesterday?", "Did Chidi buy a red car yesterday?", "When did Chidi buy a blue car?"], "Did Tunde buy a blue car yesterday?", "stress on CHIDI contrasts the person who bought the car"),
  emphatic("Choose the option that relates to the sentence: Chidi BOUGHT a blue car yesterday.", ["Did Chidi rent a blue car yesterday?", "Who bought a blue car yesterday?", "Did Chidi buy a red car yesterday?", "When did Chidi buy a blue car?"], "Did Chidi rent a blue car yesterday?", "stress on BOUGHT contrasts the action performed"),
  emphatic("Choose the option that relates to the sentence: Chidi bought a BLUE car yesterday.", ["Did Chidi buy a red car yesterday?", "Who bought a blue car yesterday?", "Did Chidi rent a blue car yesterday?", "When did Chidi buy a blue car?"], "Did Chidi buy a red car yesterday?", "stress on BLUE contrasts the colour of the car"),
  emphatic("Choose the option that relates to the sentence: Chidi bought a blue CAR yesterday.", ["Did Chidi buy a blue truck yesterday?", "Who bought a blue car yesterday?", "Did Chidi sell a blue car yesterday?", "When did Chidi buy a blue car?"], "Did Chidi buy a blue truck yesterday?", "stress on CAR contrasts the type of vehicle purchased"),
  emphatic("Choose the option that relates to the sentence: Chidi bought a blue car YESTERDAY.", ["Did Chidi buy a blue car last week?", "Who bought a blue car yesterday?", "Did Chidi buy a red car yesterday?", "Did Tunde buy a blue car yesterday?"], "Did Chidi buy a blue car last week?", "stress on YESTERDAY contrasts the time of the event"),

  emphatic("Choose the option that relates to the sentence: Amina cooked RICE for dinner.", ["Did Amina cook beans for dinner?", "Who cooked rice for dinner?", "Did Amina cook rice for lunch?", "Did Hauwa cook rice for dinner?"], "Did Amina cook beans for dinner?", "stress on RICE contrasts the food that was cooked"),
  emphatic("Choose the option that relates to the sentence: AMINA cooked rice for dinner.", ["Did Hauwa cook rice for dinner?", "Did Amina cook beans for dinner?", "Did Amina cook rice for lunch?", "Did Amina buy rice for dinner?"], "Did Hauwa cook rice for dinner?", "stress on AMINA contrasts the person who cooked"),
  emphatic("Choose the option that relates to the sentence: Amina cooked rice for DINNER.", ["Did Amina cook rice for lunch?", "Did Hauwa cook rice for dinner?", "Did Amina cook beans for dinner?", "Did Amina burn the rice?"], "Did Amina cook rice for lunch?", "stress on DINNER contrasts the meal"),
  emphatic("Choose the option that relates to the sentence: The teacher MARKED the scripts on Friday.", ["Did the teacher only collect the scripts on Friday?", "Did the principal mark the scripts on Friday?", "Did the teacher mark the scripts on Monday?", "Did the teacher mark the notebooks on Friday?"], "Did the teacher only collect the scripts on Friday?", "stress on MARKED contrasts the action done to the scripts"),
  emphatic("Choose the option that relates to the sentence: The TEACHER marked the scripts on Friday.", ["Did the principal mark the scripts on Friday?", "Did the teacher mark the scripts on Monday?", "Did the teacher mark the notebooks on Friday?", "Did the teacher collect the scripts on Friday?"], "Did the principal mark the scripts on Friday?", "stress on TEACHER contrasts who marked the scripts"),
  emphatic("Choose the option that relates to the sentence: The teacher marked the scripts on FRIDAY.", ["Did the teacher mark the scripts on Monday?", "Did the principal mark the scripts on Friday?", "Did the teacher mark the notebooks on Friday?", "Did the teacher collect the scripts on Friday?"], "Did the teacher mark the scripts on Monday?", "stress on FRIDAY contrasts the day"),
  emphatic("Choose the option that relates to the sentence: My brother travelled to LAGOS last week.", ["Did your brother travel to Abuja last week?", "Did your sister travel to Lagos last week?", "Did your brother travel to Lagos next month?", "Did your brother drive to Lagos last week?"], "Did your brother travel to Abuja last week?", "stress on LAGOS contrasts the destination"),
  emphatic("Choose the option that relates to the sentence: My BROTHER travelled to Lagos last week.", ["Did your sister travel to Lagos last week?", "Did your brother travel to Abuja last week?", "Did your brother travel to Lagos next month?", "Did your brother return from Lagos last week?"], "Did your sister travel to Lagos last week?", "stress on BROTHER contrasts who travelled"),
  emphatic("Choose the option that relates to the sentence: Emeka did NOT break the window.", ["Is it true that Emeka broke the window?", "Who broke the window?", "Did Emeka break the door?", "When did Emeka break the window?"], "Is it true that Emeka broke the window?", "stress on NOT emphasises denial of a claim that Emeka broke it"),
  emphatic("Choose the option that relates to the sentence: The BIG dog chased the cat.", ["Did the small dog chase the cat?", "Did the big dog chase the goat?", "Did the big dog befriend the cat?", "Did the big cat chase the dog?"], "Did the small dog chase the cat?", "stress on BIG contrasts the size of the dog"),
  emphatic("Choose the option that relates to the sentence: The big dog CHASED the cat.", ["Did the big dog befriend the cat?", "Did the small dog chase the cat?", "Did the big dog chase the goat?", "Who chased the cat?"], "Did the big dog befriend the cat?", "stress on CHASED contrasts the action done to the cat"),
  emphatic("Choose the option that relates to the sentence: The big dog chased the CAT.", ["Did the big dog chase the goat?", "Did the small dog chase the cat?", "Did the big dog befriend the cat?", "Did the big dog chase the cat yesterday?"], "Did the big dog chase the goat?", "stress on CAT contrasts the animal that was chased"),
  emphatic("Choose the option that relates to the sentence: Ngozi wore a RED dress to the party.", ["Did Ngozi wear a green dress to the party?", "Did Ngozi wear a red dress to church?", "Did Bisi wear a red dress to the party?", "Did Ngozi wear a red skirt to the party?"], "Did Ngozi wear a green dress to the party?", "stress on RED contrasts the colour of the dress"),
  emphatic("Choose the option that relates to the sentence: Ngozi wore a red dress to the PARTY.", ["Did Ngozi wear a red dress to church?", "Did Ngozi wear a green dress to the party?", "Did Bisi wear a red dress to the party?", "Did Ngozi wear a red skirt to the party?"], "Did Ngozi wear a red dress to church?", "stress on PARTY contrasts the occasion"),
  emphatic("Choose the option that relates to the sentence: NGOZI wore a red dress to the party.", ["Did Bisi wear a red dress to the party?", "Did Ngozi wear a green dress to the party?", "Did Ngozi wear a red dress to church?", "Did Ngozi wear a red skirt to the party?"], "Did Bisi wear a red dress to the party?", "stress on NGOZI contrasts who wore the dress"),

  // ==========================================
  // LEXIS & STRUCTURE (20 Questions)
  // ==========================================
  lexs("Identify the figure of speech: The classroom was a zoo during the break.", ["Simile", "Metaphor", "Personification", "Oxymoron"], "Metaphor", "it makes a direct comparison without using 'like' or 'as'"),
  lexs("What is the meaning of the idiom: 'He decided to clear the air.'", ["To clean the room", "To remove doubt or tension", "To start breathing heavily", "To cancel the event"], "To remove doubt or tension", "clearing the air means resolving unexpressed suspicions or bad feelings"),
  lexs("Identify the part of speech of the underlined word: She sang <u>beautifully</u>.", ["Adjective", "Adverb", "Noun", "Verb"], "Adverb", "beautifully modifies the verb 'sang' by describing how it was done"),
  lexs("What grammatical name is given to the phrase: 'who came here yesterday' in 'The man who came here yesterday is my uncle'?", ["Noun phrase", "Adjectival (relative) clause", "Adverbial clause", "Prepositional phrase"], "Adjectival (relative) clause", "it is a relative clause modifying the noun 'man'"),
  lexs("Choose the option that corrects the sentence error: Each of the girls have a bag.", ["Each of the girls has a bag", "All of the girl has a bag", "Each of the girl have bags", "Every girls have a bag"], "Each of the girls has a bag", "the pronoun 'Each' requires a singular verb"),

  lexs("Choose the correct plural of 'criterion'.", ["criterions", "criteria", "criterias", "criterium"], "criteria", "'criteria' is the standard plural of 'criterion'"),
  lexs("The prefix in the word 'unhappy' is", ["un-", "-py", "hap-", "-happy"], "un-", "'un-' is added at the beginning of the word to give it the opposite meaning"),
  lexs("What does the expression 'a man of few words' mean?", ["A man who says little", "A man who cannot read", "A man who talks too much", "A man who writes poetry"], "A man who says little", "the idiom describes someone who speaks briefly and rarely"),
  lexs("'A stitch in time saves nine' means", ["sewing is useful", "dealing with a problem early prevents bigger ones", "time is money", "nine people can work faster"], "dealing with a problem early prevents bigger ones", "the proverb advises timely action to avoid greater trouble later"),
  lexs("Identify the figure of speech: The wind whispered through the trees.", ["Simile", "Personification", "Hyperbole", "Irony"], "Personification", "the wind is given the human action of whispering"),
  lexs("Identify the figure of speech: He is as brave as a lion.", ["Metaphor", "Simile", "Euphemism", "Pun"], "Simile", "it compares two things using 'as ... as'"),
  lexs("Choose the correct sentence.", ["She is senior than me.", "She is senior to me.", "She is more senior than me.", "She is senior from me."], "She is senior to me.", "'senior' is followed by 'to', not 'than'"),
  lexs("'Although it rained, we went out.' This sentence is", ["simple", "compound", "complex", "minor"], "complex", "it contains one main clause and one subordinate clause"),
  lexs("The word 'but' in 'He tried but failed' is a", ["noun", "conjunction", "preposition", "pronoun"], "conjunction", "'but' joins the two verbs 'tried' and 'failed'"),
  lexs("Which of the following is the correct spelling?", ["acommodation", "accomodation", "accommodation", "acomodation"], "accommodation", "'accommodation' has a double 'c' and a double 'm'"),
  lexs("Choose the correct sentence.", ["Neither of the answers are correct.", "Neither of the answers is correct.", "Neither of the answer is correct.", "Neither of the answers were correct."], "Neither of the answers is correct.", "'Neither' takes a singular verb"),
  lexs("'Deafening silence' is an example of", ["oxymoron", "simile", "alliteration", "metaphor"], "oxymoron", "it combines two contradictory ideas"),
  lexs("Choose the word closest in meaning to 'benevolent'.", ["cruel", "kind", "lazy", "proud"], "kind", "benevolent means well-meaning and kindly"),
  lexs("The tense of the sentence 'She has been reading since morning' is", ["present perfect continuous", "past continuous", "simple present", "future perfect"], "present perfect continuous", "it uses 'has been' plus the -ing form to show an action continuing up to now"),
  lexs("'Break a leg!' is used to wish someone", ["bad luck", "good luck", "a long life", "good health"], "good luck", "it is an idiomatic way of wishing a performer success"),

  // ==========================================
  // LITERATURE (20 Questions)
  // ==========================================
  lit("A speech delivered by a character alone on stage to reveal their thoughts is a", ["dialogue", "soliloquy", "prologue", "epilogue"], "soliloquy", "a soliloquy is an individual character's inner monologue on stage"),
  lit("The primary conflict in a tragedy usually leads to the protagonist's", ["marriage", "downfall", "wealth", "promotion"], "downfall", "classical tragedies depict the reversal of fortune and downfall of the hero"),
  lit("A poem consisting of exactly fourteen lines is classified as a/an", ["ode", "sonnet", "elegy", "ballad"], "sonnet", "sonnets follow a 14-line structure"),
  lit("An exaggeration used for emphasis or rhetorical effect is a/an", ["litotes", "hyperbole", "irony", "metaphor"], "hyperbole", "hyperbole is deliberate overstatement or exaggeration"),
  lit("The resolution or untying of the complexities of a dramatic plot is called the", ["climax", "denouement", "exposition", "conflict"], "denouement", "denouement marks the final outcome or unravelling of a plot"),

  lit("Giving human qualities to non-human things is called", ["personification", "apostrophe", "satire", "irony"], "personification", "personification attributes human traits to objects, animals or ideas"),
  lit("The repetition of the same consonant sound at the beginning of neighbouring words is", ["assonance", "alliteration", "rhyme", "refrain"], "alliteration", "alliteration repeats initial consonant sounds"),
  lit("A word that imitates the sound it describes is an example of", ["onomatopoeia", "paradox", "synecdoche", "pathos"], "onomatopoeia", "words like 'buzz' and 'hiss' imitate real sounds"),
  lit("A play that is light-hearted and usually ends happily is a", ["tragedy", "comedy", "epic", "elegy"], "comedy", "comedies are humorous and typically have happy endings"),
  lit("A poem written to mourn the dead is called an", ["ode", "elegy", "limerick", "epic"], "elegy", "an elegy is a lament for someone who has died"),
  lit("The main character in a literary work is the", ["antagonist", "protagonist", "narrator", "chorus"], "protagonist", "the protagonist is the central character around whom the plot revolves"),
  lit("The 'setting' of a literary work refers to", ["its moral lesson", "its time and place", "its main character", "its rhyme scheme"], "its time and place", "setting is when and where the action happens"),
  lit("A group of lines forming a unit in a poem is called a", ["stanza", "chapter", "scene", "act"], "stanza", "a stanza is a grouped set of lines in a poem"),
  lit("A story in which characters and events symbolise deeper moral or political meanings is an", ["allegory", "anecdote", "autobiography", "epigram"], "allegory", "an allegory conveys hidden meaning through symbolic characters and events"),
  lit("The central idea or message of a literary work is its", ["theme", "plot", "setting", "tone"], "theme", "theme is the underlying message the writer conveys"),
  lit("Hints in a story about events that will happen later are called", ["flashback", "foreshadowing", "soliloquy", "climax"], "foreshadowing", "foreshadowing prepares the reader for later developments"),
  lit("Dramatic irony occurs when", ["the audience knows something the characters do not", "the characters speak in rhyme", "the play ends happily", "the narrator is the hero"], "the audience knows something the characters do not", "dramatic irony arises from the gap between audience knowledge and character knowledge"),
  lit("An object used to represent an abstract idea, such as a dove for peace, is a", ["symbol", "pun", "refrain", "stanza"], "symbol", "symbolism uses concrete objects to stand for abstract ideas"),
  lit("A narrator who knows the thoughts of all the characters is described as", ["first-person", "omniscient", "limited", "unreliable"], "omniscient", "an omniscient narrator has complete knowledge of all characters and events"),
  lit("Two successive rhyming lines in a poem form a", ["couplet", "quatrain", "sestet", "refrain"], "couplet", "a couplet is a pair of rhyming lines"),
];

export default batch1Questions;