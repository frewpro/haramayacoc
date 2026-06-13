// This acts as the SEED data for the first launch.
const INITIAL_EXAM_DATA = {
    portal: {
        welcomeTitle: "Haramaya University COC Exam Hub",
        welcomeMsg: "Select an assessment module below to begin. Note: Access codes are required for entry.",
        hubCode: "SOCIAL_2024"
    },
    exams: [
        {
            id: "coc-soc-1",
            title: "Coc For Social 1",
            timer: 1800,
            passMark: 70,
            allowReview: true,
            codes: ["HVD-9281-XQ22", "HVD-1102-PP90"],
            questions: [
                {
                    q: "My brother, _______ lives in Ethiopia, is a doctor.",
                    options: ["which", "that", "whose", "who"],
                    c: 3,
                    exp: "Relative pronoun 'who' is used for people."
                },
                {
                    q: "She said, \"I have been waiting for you this week.\"",
                    options: [
                        "She said that she has been waiting for you this week.",
                        "She said that she was waiting for me that week.",
                        "She said that I had been waiting for me that week.",
                        "She said that she had been waiting for me that week."
                    ],
                    c: 3,
                    exp: "Tenses shift to past perfect in reported speech."
                },
                {
                    q: "The Titanic _______ (built) in 1992. It was designed in a new way and it was thought to be unsinkable.",
                    options: ["built", "were built", "was built", "is built"],
                    c: 2,
                    exp: "Passive voice 'was built' for singular past event."
                },
                {
                    q: "Yonas: I _______ run fast when I was seven years old. Hani: Are you sure? What is your current status? Do not tell me that you are tired.",
                    options: ["can", "could", "might", "may"],
                    c: 1,
                    exp: "'Could' represents past ability."
                },
                {
                    q: "Haramaya University has recently implemented an innovative educational program where students can interact with virtual 3D models of biological organisms in a biology lab. Students wear headsets that allow them to not only observe but also interact with lifelike virtual animals and plants, manipulating and studying them in a fully immersive environment. In addition, some students are able to view extra information about these organisms overlaid on their real-world surroundings as they move through the physical lab. Which technologies are being used in this educational program at Haramaya University?",
                    options: ["Virtual Reality", "Mixed Reality", "Virtual Learning Environment", "Augmented Reality"],
                    c: 1,
                    exp: "Mixed Reality blends virtual and physical elements with interaction."
                },
                {
                    q: "Which of the following best describes the concept of emerging technologies?",
                    options: [
                        "Emerging technologies are technologies that have been in use for over 20 years and are now considered mainstream.",
                        "Emerging technologies refer to new technologies that are expected to have significant social or economic effects and may be available within the next five to ten years.",
                        "Emerging technologies primarily focus on creating technologies that are not expected to impact society or the economy in the near future.",
                        "Emerging technologies only refer to completely new technologies and do not include the development of existing technologies."
                    ],
                    c: 1,
                    exp: "Emerging tech refers to novel technologies with significant potential impacts."
                },
                {
                    q: "What is the primary role of metadata in big data analysis?",
                    options: [
                        "To provide additional information about a specific set of data",
                        "To visualize data in graphs and charts",
                        "To increase the volume of data stored in databases",
                        "To store the actual content of data sets"
                    ],
                    c: 0,
                    exp: "Metadata is 'data about data'."
                },
                {
                    q: "Which of the following IoT challenges is characterized by the collection of extensive personal data, often in detail, without the active participation or consent of the user?",
                    options: ["Privacy", "Complexity", "Flexibility", "Security"],
                    c: 0,
                    exp: "Data collection without consent is a privacy challenge."
                },
                {
                    q: "Among the modes of losing citizenship, in which ways a government authorities or court take a decision to nullify an individual's citizenship?",
                    options: ["Deprivation", "Renunciation", "Reintegration/Restoration", "Lapse/expiration"],
                    c: 0,
                    exp: "Deprivation is an involuntary loss of citizenship decided by authorities."
                },
                {
                    q: "Which one is incorrect about the meaning of Ethics?",
                    options: [
                        "It is a branch of philosophy that attempts to understand people's moral beliefs and actions",
                        "Ethics is the study of what is morally right and not.",
                        "It is a set of beliefs, values, principles, and proper behavior, which was enforced and created by society",
                        "Ethics explores the meaning of different ethical values."
                    ],
                    c: 2,
                    exp: "Ethics is the philosophical study; societal enforcement often describes 'morality' or 'law'."
                },
                {
                    q: "Which one is incorrect regarding to human rights?",
                    options: [
                        "Human rights are basic to humanity and apply to all people everywhere",
                        "It guarantees people the means necessary to satisfy their basic needs such as, food, housing, and education.",
                        "It protect people against abuse by individuals and groups who are more powerful",
                        "It is called as political rights since it is given by government"
                    ],
                    c: 3,
                    exp: "Human rights are inherent, not 'given' by governments."
                },
                {
                    q: "Which one of the following is odd?",
                    options: ["Deira Cimma", "Jaarsaa Biyyaa", "Dere woga", "Cimuma"],
                    c: 3,
                    exp: "Cimuma refers to a different social status/ritual compared to the council of elders names listed."
                },
                {
                    q: "Which one of the following is hardly true According to Max Weber concept of Ethnic group?",
                    options: [
                        "It is matter whether blood relationship exists or not between the members.",
                        "It entertain the individual belief in their common descent.",
                        "He provided early sociological conceptions of ethnicity and ethnic group.",
                        "It depends of common custom and political solidarity."
                    ],
                    c: 0,
                    exp: "Weber argued ethnicity is based on 'subjective belief' in common descent, not necessarily biological blood relationship."
                },
                {
                    q: "_______ is possess practice and protect total sum of knowledge and skills constitutive of their meaning, belief system that make unique them from other groups.",
                    options: ["Tacit knowledge", "Indigenous peoples", "Challenges of indigenous knowledge", "Indigenous Knowledge system"],
                    c: 3,
                    exp: "Indigenous Knowledge System is the holistic sum of community knowledge."
                },
                {
                    q: "International Political economy (IPE) entails:",
                    options: [
                        "The study of domestic politics and its impact on international trade",
                        "The study of global economic history",
                        "The study of international law and its implications for global trade",
                        "The study of how politics shapes the global economy and vice versa"
                    ],
                    c: 3,
                    exp: "IPE studies the mutual influence of politics and economics."
                },
                {
                    q: "One of the following is an invalid statement about nationalism:",
                    options: [
                        "European international system became for the first time truly inter-national.",
                        "Most people in Europe formed their own nation-states.",
                        "European empires remained strong because of nationalism",
                        "Self-determination was accepted as a legitimate right for diverse European nations"
                    ],
                    c: 2,
                    exp: "Nationalism actually weakened and broke up multi-ethnic European empires."
                },
                {
                    q: "Pick the theory of international relations that argue for the marginalized and the voiceless:",
                    options: ["Realism", "Liberalism", "Critical", "Marxist"],
                    c: 2,
                    exp: "Critical theory explicitly focuses on challenging power structures and emancipation."
                },
                {
                    q: "What is the core idea of liberalism in IPE?",
                    options: [
                        "Economic interdependence leads to peace and cooperation",
                        "Class conflict drives international economic relations",
                        "Ideas and norms shape state behavior",
                        "States are the primary actors in the international system"
                    ],
                    c: 0,
                    exp: "Liberalism emphasizes the benefits of open trade and cooperation."
                },
                {
                    q: "Which one is not important to achieve unity in diversity in a diverse culture valuing?",
                    options: ["Stereotypic attitude", "Respect", "Fairness", "Empowering"],
                    c: 0,
                    exp: "Stereotyping creates barriers to unity."
                },
                {
                    q: "One of the following is regarded as a pre-requisite for planning of resources in an inclusive environment.",
                    options: [
                        "Assigning skilled manpower to manage disability inclusion programs",
                        "Assessment of prevalence and special needs of person with disabilities",
                        "Monitoring and evaluation of inclusive programs",
                        "Allocation of ear marked budget"
                    ],
                    c: 1,
                    exp: "Assessment is necessary before any effective planning can occur."
                },
                {
                    q: "Which one of the following statements is wrong about peoples with disabilities (PWDs)?",
                    options: [
                        "The majority of person with disabilities are poor",
                        "PWDs have limitation to learn and work in a usual manner",
                        "There is single common agreement among scholar on the concept of disability",
                        "Most of person with disabilities live in the developing countries"
                    ],
                    c: 2,
                    exp: "There are multiple models and competing definitions of disability."
                },
                {
                    q: "Which one of the following is not an example of internalizing behavioral disorder?",
                    options: ["Anxiety disorder", "Social withdrawal", "Shyness", "Engaging in cruel activities"],
                    c: 3,
                    exp: "Cruel activities are 'externalizing' behaviors directed at others."
                },
                {
                    q: "Which of the following factors should not be included in PESTLE analysis?",
                    options: [
                        "Government recycling policy.",
                        "Competitor activity.",
                        "Proposed reduction in interest rates.",
                        "Demographic changes."
                    ],
                    c: 1,
                    exp: "Competitor activity is part of SWOT/Porter's Five Forces, not PESTLE (Macro-environment)."
                },
                {
                    q: "Which industrial sector promotes small-scale businesses and Entrepreneurship, and has lower barriers to market entry?",
                    options: ["Service.", "Manufacturing.", "Distribution.", "Agriculture."],
                    c: 0,
                    exp: "The service sector typically has lower initial capital requirements."
                },
                {
                    q: "The Arab traveler al-Ya'qubi in 872 A.D. mentions the kingdom of Baza, which is a self-designation of the:",
                    options: ["Nuer", "Kunama", "Dawuro", "Majang"],
                    c: 1,
                    exp: "Historically, the Kunama were referred to as Baza."
                },
                {
                    q: "Which statement is WRONG about the cultural evolution of Ethiopia and the horn?",
                    options: [
                        "Homo sapiens were started burning there died body",
                        "Homo erectus were known by their invention of fire",
                        "Homo sapiens were used sangoon tools",
                        "Olduan tools or mode I was associate with Homo habilis."
                    ],
                    c: 0,
                    exp: "Early Homo sapiens burials were usually inhumations, not cremations (burning)."
                }
            ]
        },
        {
            id: "coc-soc-2",
            title: "Coc For Social 2",
            timer: 1800,
            passMark: 75,
            allowReview: true,
            codes: ["HVD-4432-KK12", "HVD-8871-ZA44"],
            questions: [
                { q: "Employee A: How are things going on in your department? Employee B: Very nice. I have been given a new role, ______ most.", options: ["which I like", "which I dislike", "that I hate", "whom I like"], c: 0, exp: "The relative pronoun 'which' refers to 'role', and 'like' fits the positive context." },
                { q: "Q: Last year, I had a wonderful time with my dormmates? How was yours? R: Somehow nice. The girls with ______ I shared dormitory were very tolerant but sometimes noisy.", options: ["that", "whom", "whose", "which"], c: 1, exp: "'Whom' is the objective form used as the object of 'with'." },
                { q: "Melat: 'I am sorry I am too late,' Melat said 'My car broke down.' Rahel: Melat ______ and ______.", options: ["claimed for being late/excused herself", "apologized for being late/explained that her car had broken down", "promised for being late/complained that her car has broke", "frightened for being late/has broken her car down"], c: 1, exp: "Correct past reporting of an apology and explanation." },
                { q: "A guest asked a driver: 'How far is it from Mexico to Bulgaria?' 'How long will it take me to get there on foot?' Report this as:", options: ["...how far it is... how long it would be taking...", "...how far it was... how long it would take...", "...wanted to know how far it is... how long it would take...", "...asked how far it was... wanted to know what time it will take..."], c: 1, exp: "Tenses shift correctly to the past in reported speech." },
                { q: "A: That girl is throwing stones. What is wrong with her? B: I don't think she is normal. She ______ insane.", options: ["must be", "may be", "could be", "might be"], c: 0, exp: "'Must be' expresses a strong logical conclusion." },
                { q: "According to the 2020 conceptual framework IoT, which is correct?", options: ["IoT = Services+Data+Cloud+Sensors", "IoT = Services+Data+Networks+Sensors", "IoT = Server+Data+Networks+Sensors", "IoT = Services+Data+Networks+Processor"], c: 1, exp: "IoT integrates services, data, networks, and sensors." },
                { q: "Which is the primary goal of AI?", options: ["Replace workers", "Replicate human intelligence", "Perform tasks without humans", "Create emotional robots"], c: 1, exp: "AI aims to simulate human intelligence processes by machines." },
                { q: "Primary focus of Human-Computer Interaction (HCI)?", options: ["Hardware development", "Study of gestures", "Improving interaction between users and computers", "Cost savings"], c: 2, exp: "HCI focuses on improving interface usability." },
                { q: "Level of AI connecting to other forms of intelligence/nature?", options: ["Singularity and Transcendence", "Artificial General Intelligence", "Artificial Super intelligence", "Rule-Based systems"], c: 0, exp: "Singularity suggests a transcendence beyond current human biological limits." },
                { q: "Which is NOT a basic type of device in digital electronic systems?", options: ["Software", "Memory", "Microprocessor", "Logic"], c: 0, exp: "Software is instructions, not a hardware electronic device." },
                { q: "Which one is not correctly matched?", options: ["ICESCR => 2nd gen => positive", "ICCPR => 1st gen => negative", "Solidarity => 3rd gen => fraternity", "Liberty right => 1st gen => civil/political"], c: 2, exp: "Note: All are technically common matches; however, Solidarity/Fraternity grouping is the most theoretical." },
                { q: "Incorrect about Ethiopian nationality proclamation No 378/2003?", options: ["National substituted nationality", "National voluntarily renounced", "National deprived if committed serious crime", "Nationals hardly deprived"], c: 2, exp: "Ethiopian law prohibits arbitrary deprivation of citizenship." },
                { q: "Principle indicating elected officials are responsible for actions?", options: ["Accountability", "Transparency", "Responsibility", "Legitimacy"], c: 0, exp: "Accountability ensures officials answer to the public." },
                { q: "Regional states can suspend some rights during:", options: ["External invasion", "Natural disaster and Epidemic", "Breakdown of order", "Prevalence of rule of law"], c: 1, exp: "The FDRE constitution allows state of emergency for health/disaster." },
                { q: "False about Anthropology?", options: ["Studies adaptability", "Studies species over time/space", "Studies origin", "Solely studies cultural diversity"], c: 3, exp: "Anthropology is holistic (biological, linguistic, etc.), not just cultural." },
                { q: "False about Polygamy?", options: ["Woman to 2+ men", "Man to 1 woman", "Man to 2+ women", "Man/Woman to 2+ mates"], c: 1, exp: "Man to 1 woman is monogamy." },
                { q: "Not false concerning marginalized occupational groups in Ethiopia?", options: ["Excluded from relationships", "Contribution is less", "Lower culture", "Backward eating habits"], c: 0, exp: "Historically, these groups faced severe social exclusion (endogamy)." },
                { q: "Wrong combination about evolution?", options: ["Selection -> not all survive", "Replication -> descendants", "Variation -> offspring slightly different", "Survival of the fittest -> less capable triumph"], c: 3, exp: "Survival of the fittest means the most adapted succeed, not the 'less capable'." },
                { q: "Incorrect about international relations?", options: ["Existence in splendid isolationism", "Sharing resources", "Interaction crossing boundaries", "Logical necessity"], c: 0, exp: "IR is about interdependence, not isolationism." },
                { q: "Unequal exchange trade relationship idea refers to:", options: ["Structuralism theory", "Idealist theory", "Realism theory", "Critical theory"], c: 0, exp: "Structuralism examines systemic inequalities in the global economy." },
                { q: "Diplomacy 'carrot and stick' approach refers to:", options: ["Win-win solution", "Incentives (trade) vs Threats (military)", "Only positive incentives", "Power determines everything"], c: 1, exp: "Carrot (reward) and Stick (punishment)." },
                { q: "WTO is often blamed for:", options: ["Preserve interest of great powers", "Laid quota system", "Stringent conditions", "Loans for developed nations"], c: 0, exp: "Critics argue WTO rules favor economically powerful nations." },
                { q: "Cognitive processes of psychological factors EXCEPT:", options: ["Coping patterns", "Optimism", "Self-efficacy", "Psychological control"], c: 1, exp: "Optimism is an affective/dispositional trait, not a cognitive process." },
                { q: "False about universal declaration of human rights?", options: ["Education free at every stage", "Basic education compulsory", "Education basic right", "Everyone right to education"], c: 0, exp: "Education is free at the elementary stages, not 'every' stage." },
                { q: "_______ is about equitable opportunities for promotion/mentoring.", options: ["Advancement opportunities", "Universal design", "Training opportunities", "Inclusive Culture"], c: 0, exp: "Advancement refers to professional growth and promotion." },
                { q: "Not considered international legal framework?", options: ["UNESCO Salamanca", "Standard Rules 1993", "1994 Education Policy", "UN Convention 2006"], c: 2, exp: "The 1994 Education Policy is an Ethiopian national document." },
                { q: "Modification on styles of existing shoe styles producer gets:", options: ["Design patent", "Utility and design", "Utility patent", "Copyright"], c: 0, exp: "Design patents protect the visual ornamentation of a product." },
                { q: "Before setting price, company must decide strategy for:", options: ["Environment", "Product", "Distribution", "Promotion"], c: 1, exp: "Price must align with product quality and positioning." },
                { q: "Positive internal factors in SWOT?", options: ["Weakness", "Strength", "Opportunity", "Threats"], c: 1, exp: "Strengths are internal and positive." },
                { q: "Stage of identifying opportunities for a venture:", options: ["Exploitation", "Implementation", "Discovery", "Evaluation"], c: 2, exp: "Discovery is the identification of potential opportunities." }
            ]
        },
        {
            id: "coc-soc-3",
            title: "Coc For Social 3",
            timer: 3600,
            passMark: 60,
            allowReview: false,
            codes: ["HVD-5521-LL09", "HVD-3390-WE21"],
            questions: [
                { q: "In due course of understanding National interest, Operational philosophy criteria undertakes the following styles except:", options: ["Incremental style", "trial and error approach", "Stick and carrot approach", "synoptic style of operation"], c: 2, exp: "Stick and carrot approach is an instrument of foreign policy, not an operational philosophy style." },
                { q: "Foreign policy of the state involves general purpose and priorities of goals as well as specific strategies and instruments. The minimum goal states would like to achieve in its foreign policy is:", options: ["Diplomacy", "Political goal", "Economic diplomacy", "Survival"], c: 3, exp: "Survival is the core and minimum goal of any state's foreign policy." },
                { q: "Which one of the following statements is incorrect regarding Developmental State Paradigm?", options: ["It has been advocated as a proof for the growth of East Asian economy", "It advocates the minimal and lasses-faire approach of economy", "It advocates for the robust role of the state in the process of structural transformation.", "It supports active participation of private sector in economy"], c: 1, exp: "A Developmental State advocates for state intervention rather than a minimal or laissez-faire approach." },
                { q: "In the distribution of political power in international relation where the relations are vulnerable for 'zero-sum game politics' is:", options: ["Multi-polarity", "Uni-polarity", "Bi-polarity", "Sovereignty"], c: 2, exp: "Bi-polarity is often associated with intense competition where one side's gain is seen as the other's loss." },
                { q: "Mr Jack was inaugurated as our new manager.", options: ["introduced", "elected", "nominated", "appointed"], c: 3, exp: "'Inaugurated' in this context means to be formally inducted into a role or office." },
                { q: "Which one of the following punctuated correctly?", options: ["\"I was to come to the airport\" he said.", "\"I was to come to the airport.\" he said.", "\"I was to come to the airport,\" he said.", "\"I was to come to the airport,\" he said"], c: 2, exp: "The comma should be inside the quotation marks followed by 'he said' with a period." },
                { q: "I am working for a construction company _______ head office is in Leeds.", options: ["which", "whose", "that", "whom"], c: 1, exp: "'Whose' is the possessive relative pronoun used to indicate ownership." },
                { q: "There are a lot of black clouds in the sky. It _______ .", options: ["is going to rain", "rains", "must rain", "will rain"], c: 0, exp: "'Is going to' is used for predictions based on clear current evidence." },
                { q: "I haven't seen that dress before. It _______ a new one.", options: ["may be", "might be", "can be", "must be"], c: 3, exp: "'Must be' is used to express a strong logical deduction." },
                { q: "The followings are the central assumption of the primordial model of ethnicity except:", options: ["Ethnic membership of individuals and groups are subjective", "Ethnic boundaries are immutable", "Common ancestry determines ethnicity and ethnic identity", "Ethnicity is birth ascribed identity"], c: 0, exp: "Primordialism views ethnicity as objective and given, not subjective." },
                { q: "Which one of the following is not correct about cultural relativism?", options: ["Appreciating cultural diversity", "Accepting and respecting other cultures", "Trying to understand every culture and its elements in terms of their own context", "Viewing others cultures from our cultures' point of view"], c: 3, exp: "Viewing others from your own culture's perspective is ethnocentrism, the opposite of relativism." },
                { q: "Humanity stands for the human species, a group of life forms with the following characteristics, except:", options: ["Using complex sets of ideas called culture to survive", "Using modern language to communicate ideas", "Relatively small teeth for primates of our size", "Relatively small brains for primates of our size"], c: 3, exp: "Humans are characterized by having relatively large brains compared to body size." },
                { q: "Which one of the following is wrongly matched about the feature of anthropology?", options: ["Its approach -> holistic and relativistic", "Research approach -> qualitative research", "Broad scope -> interested in all human beings", "Comparative perspective -> ethic view"], c: 3, exp: "The comparative perspective typically involves emic and etic views; 'ethic view' is likely a distractor or typo for 'etic'." },
                { q: "Among the following statements, which one is correctly describe Morality and ethics?", options: ["A good person or action has certain desirable qualities.", "Ethical problems are hardly more general and theoretical.", "Morality refers to the philosophical study of values and of what constitute good and bad human conduct.", "Moral problems are hardly specific problems"], c: 2, exp: "Ethics is the philosophical study of morality and human conduct." },
                { q: "Among the following, which one is not true regarding the Ethiopian nationality proclamation law No 378/2003?", options: ["The proclamation asserts that Ethiopian nationals shall be hardly deprived of his/her Ethiopian nationality", "The proclamation asserts that Ethiopian national shall be deemed to have substituted his/her Ethiopian nationality", "The proclamation asserts that Ethiopian national shall be deemed to have voluntarily renounced his/her Ethiopian nationality.", "The proclamation asserts that Ethiopian national shall be deprived of his or her Ethiopian nationality if committed serious crime"], c: 3, exp: "Ethiopian law does not allow deprivation of nationality as a punishment for crimes." },
                { q: "Among the following statements, which one is not the explicit criticism of Communitarian school of thought?", options: ["It doesn't pressurize individuals to surrender their particular identities otherwise.", "It is hostile towards individual rights and autonomy since it melts the self into the society, even that it is authoritarian.", "It pushes people to sacrifice large parts of their individual differences in order to follow shared values.", "Communities are dominated by power elites or that one group within a community will force others to abide by its values."], c: 0, exp: "Option A is a neutral or positive description, not a criticism." },
                { q: "Among the following statements, which one is the drawback of the written constitution?", options: ["It leads to the state of confusion. Controversies often arise over different provisions of the constitution having their place in the usages and customs of the country.", "It is so dynamic and viable to prevent the chances of popular uprisings.", "A written constitution becomes a play thing in the hands of the lawyers and the courts.", "It is easily accessible to citizens that enable them to monitor the behavior of their government thus preventing the emergence of dictatorship"], c: 2, exp: "A common criticism of written constitutions is that they can be over-interpreted by legal professionals." },
                { q: "Which one of the following is odd?", options: ["HTC Vive", "Google Cardboard", "Oculus Rift", "Magic Leap One"], c: 3, exp: "Magic Leap One is Mixed Reality (MR), while others are Virtual Reality (VR)." },
                { q: "Which of the followings cannot be the possible reasons of clustering computer?", options: ["To invest more resource", "For resource pooling", "Individual computers are often inadequate for handling big data", "To increase the computational power of computers"], c: 0, exp: "Clustering is done to pool resources, not simply as a way to 'invest more resource'." },
                { q: "Which one of the following statement is incorrect?", options: ["Deep learning is the computations of multiplayer neural network feasible.", "Artificial intelligence is a techniques which enables machines to mimic human behavior.", "Data science is the extractions of knowledge from data by using different techniques and algorithms.", "Machine learning is a subset of deep learning technique which uses statistical methods to enable machine to improve with experience."], c: 3, exp: "Deep learning is a subset of machine learning, not the other way around." },
                { q: "What level of Artificial Intelligence maturity has been describes as 'What should I always do'?", options: ["Prediction", "Prevention", "Suggestion", "Automation"], c: 3, exp: "Automation refers to the stage where AI acts independently based on rules or models." },
                { q: "Suppose the robbery stolen your Smart mobile phone from your pocket. But your Smart phone have a sensor, which determines the exact place where it is. Finally, you have got back the lost mobile through tracing the exact place where the theft found. So, what types of Sensors your mobile phone have?", options: ["Application Sensor", "Motion Sensors", "Environmental Sensor", "Position Sensor"], c: 3, exp: "GPS and similar location services use position sensors to determine coordinates." }
            ]
        },
        {
            id: "coc-soc-4",
            title: "Coc For Social 4",
            timer: 2400,
            passMark: 80,
            allowReview: true,
            codes: ["HVD-0092-MN88", "HVD-7712-BT33"],
            questions: [
                { q: "Example question for Social 4", options: ["A", "B", "C", "D"], c: 3, exp: "Explanation here." }
            ]
        }
    ]
};