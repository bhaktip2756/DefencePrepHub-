// Comprehensive Defence Prep Question Bank (NDA / CDS / AFCAT / INET)
window.DEFENCE_QUESTIONS = [
  // --- DEFENCE & MILITARY AFFAIRS ---
  {
    id: 1,
    subject: "Defence & Military GK",
    exam: ["nda", "cds", "afcat", "inet"],
    question: "What is the official motto of the National Defence Academy (NDA) at Khadakwasla, Pune?",
    options: [
      "Service Before Self (Seva Parmo Dharmah)",
      "Valour and Wisdom (Veerta Aur Vivek)",
      "Touch the Sky with Glory (Nabha Sparsham Deeptam)",
      "May the Lord of the Oceans be Auspicious unto Us (Sham No Varunah)"
    ],
    correct: 0,
    explanation: "'Service Before Self' (Seva Parmo Dharmah) is the sacred motto of the National Defence Academy. 'Veerta Aur Vivek' is the motto of the Indian Military Academy (IMA), while 'Nabha Sparsham Deeptam' belongs to the Indian Air Force."
  },
  {
    id: 2,
    subject: "Defence & Military GK",
    exam: ["nda", "cds", "afcat", "inet"],
    question: "Which of the following is India's first indigenously designed and built aircraft carrier, commissioned in September 2022?",
    options: [
      "INS Vikramaditya",
      "INS Vikrant (IAC-1)",
      "INS Vishal",
      "INS Viraat"
    ],
    correct: 1,
    explanation: "INS Vikrant (IAC-1) was built by Cochin Shipyard Limited and commissioned at Kochi on 2 September 2022. It boasts 76% indigenous content and accommodates MiG-29K, Kamov-31, and MH-60R helicopters."
  },
  {
    id: 3,
    subject: "Defence & Military GK",
    exam: ["nda", "cds", "afcat"],
    question: "The BrahMos supersonic cruise missile is a joint venture between India and which foreign nation?",
    options: [
      "France",
      "Israel",
      "Russia",
      "United States"
    ],
    correct: 2,
    explanation: "BrahMos is named after the Brahmaputra River of India and the Moskva River of Russia. It was developed by BrahMos Aerospace, a joint venture between India's DRDO and Russia's NPO Mashinostroyeniya."
  },
  {
    id: 4,
    subject: "Defence & Military GK",
    exam: ["nda", "cds", "afcat"],
    question: "Which military decoration is the highest peacetime gallantry award in the Republic of India?",
    options: [
      "Param Vir Chakra",
      "Ashoka Chakra",
      "Kirti Chakra",
      "Maha Vir Chakra"
    ],
    correct: 1,
    explanation: "The Ashoka Chakra is India's highest peacetime gallantry award, equivalent to the wartime Param Vir Chakra. It is awarded for valour, courageous action, or self-sacrifice away from the battlefield."
  },
  {
    id: 5,
    subject: "Defence & Military GK",
    exam: ["nda", "cds", "afcat"],
    question: "Where is the Indian Air Force Academy (AFA) located?",
    options: [
      "Dundigal, Hyderabad",
      "Yelahanka, Bengaluru",
      "Tambaram, Chennai",
      "Bidar, Karnataka"
    ],
    correct: 0,
    explanation: "The Indian Air Force Academy (AFA) is situated at Dundigal, about 25 km from Hyderabad, Telangana. It conducts pre-commissioning training for all IAF flying and ground-duty flight cadets."
  },

  // --- MATHEMATICS (NDA / CDS / AFCAT) ---
  {
    id: 6,
    subject: "Mathematics",
    exam: ["nda", "cds"],
    question: "If A is a square matrix of order 3 such that det(A) = 4, then what is the value of det(2A)?",
    options: [
      "8",
      "16",
      "32",
      "64"
    ],
    correct: 2,
    explanation: "For any square matrix of order n and scalar k, det(kA) = k^n * det(A). Here n = 3, k = 2, and det(A) = 4. Therefore, det(2A) = 2^3 * 4 = 8 * 4 = 32."
  },
  {
    id: 7,
    subject: "Mathematics",
    exam: ["nda"],
    question: "What is the value of the limit lim (x -> 0) [sin(5x) / tan(2x)]?",
    options: [
      "1",
      "5/2",
      "2/5",
      "0"
    ],
    correct: 1,
    explanation: "lim (x -> 0) [sin(5x) / tan(2x)] = lim (x -> 0) [(sin(5x)/(5x)) * 5x] / [(tan(2x)/(2x)) * 2x] = (1 * 5) / (1 * 2) = 5/2 = 2.5."
  },
  {
    id: 8,
    subject: "Mathematics",
    exam: ["nda", "cds"],
    question: "If sin(θ) + cos(θ) = √2 cos(θ), then what is the value of cos(θ) - sin(θ)?",
    options: [
      "√2 sin(θ)",
      "√2 cos(θ)",
      "sin(θ)",
      "-√2 sin(θ)"
    ],
    correct: 0,
    explanation: "sin θ = (√2 - 1) cos θ. Multiply both sides by (√2 + 1): (√2 + 1) sin θ = ((√2 - 1)(√2 + 1)) cos θ = (2 - 1) cos θ = cos θ. Hence, cos θ - sin θ = √2 sin θ."
  },
  {
    id: 9,
    subject: "Mathematics",
    exam: ["cds", "afcat"],
    question: "A train running at 72 km/h crosses a 200 m long platform in 22 seconds. What is the length of the train?",
    options: [
      "240 m",
      "220 m",
      "200 m",
      "260 m"
    ],
    correct: 0,
    explanation: "Speed = 72 * (5/18) = 20 m/s. Total distance = Speed * Time = 20 * 22 = 440 m. Total distance = Train Length + Platform Length. Train Length = 440 - 200 = 240 m."
  },
  {
    id: 10,
    subject: "Mathematics",
    exam: ["nda"],
    question: "If the roots of the quadratic equation x² - px + q = 0 differ by 1, which of the following relations is correct?",
    options: [
      "p² = 4q + 1",
      "p² = 4q - 1",
      "q² = 4p + 1",
      "p² + 4q = 1"
    ],
    correct: 0,
    explanation: "Let roots be α and β. α + β = p and αβ = q. Given |α - β| = 1. (α - β)² = 1. Using identity (α + β)² - 4αβ = 1 => p² - 4q = 1 => p² = 4q + 1."
  },

  // --- GENERAL ENGLISH ---
  {
    id: 11,
    subject: "English",
    exam: ["nda", "cds", "afcat", "inet"],
    question: "Identify the antonym of the underlined word: 'The Commanding Officer gave an **EXPLICIT** briefing before the tactical assault.'",
    options: [
      "Ambiguous",
      "Precise",
      "Lucid",
      "Direct"
    ],
    correct: 0,
    explanation: "'Explicit' means fully and clearly expressed, leaving nothing implied or ambiguous. The exact antonym is 'Ambiguous' (vague, open to multiple interpretations)."
  },
  {
    id: 12,
    subject: "English",
    exam: ["nda", "cds", "afcat", "inet"],
    question: "Choose the correct meaning of the idiom: 'To throw down the gauntlet'.",
    options: [
      "To accept defeat in battle",
      "To issue a challenge or dare",
      "To surrender weapons",
      "To seek medical aid"
    ],
    correct: 1,
    explanation: "In medieval Europe, throwing one's heavy armored glove (gauntlet) onto the ground was the traditional gesture signifying a challenge to combat. Hence, it means 'to issue a challenge'."
  },
  {
    id: 13,
    subject: "English",
    exam: ["nda", "cds", "afcat"],
    question: "Spot the error in the sentence: 'Neither the Platoon Commander (A) nor the jawans (B) was prepared for the sudden ambush (C) No error (D)'",
    options: [
      "Neither the Platoon Commander",
      "nor the jawans",
      "was prepared for the sudden ambush",
      "No error"
    ],
    correct: 2,
    explanation: "When two subjects are joined by 'Neither... nor', the verb agrees with the closer subject. Here the closer subject is 'the jawans' (plural), so the verb must be 'were prepared', not 'was prepared'."
  },
  {
    id: 14,
    subject: "English",
    exam: ["nda", "cds", "afcat"],
    question: "Select the synonym of **TENACIOUS**:",
    options: [
      "Resolute / Persistent",
      "Timid",
      "Fleeting",
      "Fragile"
    ],
    correct: 0,
    explanation: "'Tenacious' refers to holding firmly to a purpose, action, or principle; stubbornly resolute. Synonyms include persistent, persevering, and resolute."
  },

  // --- POLITY & CONSTITUTION ---
  {
    id: 15,
    subject: "Indian Polity",
    exam: ["nda", "cds"],
    question: "Who is designated as the Supreme Commander of the Indian Armed Forces according to Article 53(2) of the Indian Constitution?",
    options: [
      "Chief of Defence Staff (CDS)",
      "Prime Minister of India",
      "President of India",
      "Minister of Defence"
    ],
    correct: 2,
    explanation: "Under Article 53(2) of the Constitution of India, the supreme command of the Defence Forces of the Union is vested in the President of India and the exercise thereof is regulated by law."
  },
  {
    id: 16,
    subject: "Indian Polity",
    exam: ["nda", "cds"],
    question: "Which Constitutional Amendment Act added the Fundamental Duties under Part IVA (Article 51A) of the Indian Constitution?",
    options: [
      "42nd Constitutional Amendment Act, 1976",
      "44th Constitutional Amendment Act, 1978",
      "86th Constitutional Amendment Act, 2002",
      "73rd Constitutional Amendment Act, 1992"
    ],
    correct: 0,
    explanation: "Fundamental Duties were added upon the recommendation of the Swaran Singh Committee via the 42nd Constitutional Amendment Act in 1976. The 11th duty was added later by the 86th Amendment in 2002."
  },

  // --- GEOGRAPHY & STRATEGY ---
  {
    id: 17,
    subject: "Geography",
    exam: ["nda", "cds"],
    question: "The strategic 'Siachen Glacier' is situated in which of the following mountain ranges?",
    options: [
      "Pir Panjal Range",
      "Zanskar Range",
      "Eastern Karakoram Range",
      "Shiwalik Range"
    ],
    correct: 2,
    explanation: "Siachen Glacier is situated in the Eastern Karakoram range in the Himalayas, just northeast of Point NJ9842. It is the world's highest active battlefield, secured by the Indian Army under Operation Meghdoot in 1984."
  },
  {
    id: 18,
    subject: "Geography",
    exam: ["nda", "cds", "afcat"],
    question: "Which water body separates the Andaman Islands from the Nicobar Islands?",
    options: [
      "8 Degree Channel",
      "9 Degree Channel",
      "10 Degree Channel",
      "Duncan Passage"
    ],
    correct: 2,
    explanation: "The 10 Degree Channel separates the Andaman Islands from the Nicobar Islands in the Bay of Bengal. The 9 Degree Channel separates Minicoy from Lakshadweep, and 8 Degree Channel separates Minicoy from Maldives."
  },

  // --- REASONING & MILITARY APTITUDE (AFCAT / OIR) ---
  {
    id: 19,
    subject: "Military Aptitude & Reasoning",
    exam: ["afcat", "inet", "nda"],
    question: "Complete the series: 4, 9, 25, 49, 121, ?",
    options: [
      "144",
      "169",
      "196",
      "225"
    ],
    correct: 1,
    explanation: "This is a series of squares of prime numbers: 2² = 4, 3² = 9, 5² = 25, 7² = 49, 11² = 121. The next prime number is 13, so 13² = 169."
  },
  {
    id: 20,
    subject: "Military Aptitude & Reasoning",
    exam: ["afcat", "inet"],
    question: "Find the odd one out from the following military aircraft:",
    options: [
      "Rafale",
      "Su-30 MKI",
      "Tejas LCA",
      "C-17 Globemaster III"
    ],
    correct: 3,
    explanation: "Rafale, Su-30 MKI, and HAL Tejas are all multi-role frontline fighter/combat jets. In contrast, the Boeing C-17 Globemaster III is a heavy strategic transport/airlift aircraft."
  },

  // --- ADDITIONAL MATHEMATICS DRILLS ---
  {
    id: 21,
    subject: "Mathematics",
    exam: ["nda", "cds"],
    question: "What is the exact value of tan(15°)?",
    options: [
      "√3 - 1",
      "2 - √3",
      "2 + √3",
      "(√3 + 1) / (2√2)"
    ],
    correct: 1,
    explanation: "tan(15°) = tan(45° - 30°) = (tan 45° - tan 30°) / (1 + tan 45° tan 30°) = (1 - 1/√3) / (1 + 1/√3) = (√3 - 1) / (√3 + 1). Rationalising gives (√3 - 1)² / 2 = (4 - 2√3) / 2 = 2 - √3."
  },
  {
    id: 22,
    subject: "Mathematics",
    exam: ["nda"],
    question: "If vectors a = 2i + 3j - k and b = i - 2j + λk are perpendicular to each other, what is the value of λ?",
    options: [
      "-4",
      "4",
      "-2",
      "2"
    ],
    correct: 0,
    explanation: "Two non-zero vectors are perpendicular if and only if their dot product equals 0. a • b = (2)(1) + (3)(-2) + (-1)(λ) = 2 - 6 - λ = -4 - λ = 0 => λ = -4."
  },
  {
    id: 23,
    subject: "Mathematics",
    exam: ["cds", "afcat"],
    question: "A can complete a field fortification task in 12 days, while B completes it in 18 days. If they work together with C, they finish it in 4 days. In how many days can C alone complete the task?",
    options: [
      "8 days",
      "9 days",
      "10 days",
      "12 days"
    ],
    correct: 1,
    explanation: "Daily rate: 1/12 + 1/18 + 1/C = 1/4 => (3 + 2)/36 + 1/C = 9/36 => 5/36 + 1/C = 9/36 => 1/C = 4/36 = 1/9. Therefore, C alone completes the task in 9 days."
  },
  {
    id: 24,
    subject: "Mathematics",
    exam: ["nda"],
    question: "What is the derivative of y = sin²(3x) with respect to x?",
    options: [
      "6 sin(3x) cos(3x)",
      "3 sin(6x)",
      "6 cos(3x)",
      "Both A and B are correct"
    ],
    correct: 3,
    explanation: "dy/dx = 2 sin(3x) * cos(3x) * 3 = 6 sin(3x) cos(3x). Using 2 sin(θ) cos(θ) = sin(2θ), this equals 3 sin(6x). Thus both (A) and (B) represent the same correct derivative."
  },
  {
    id: 25,
    subject: "Mathematics",
    exam: ["cds", "afcat"],
    question: "If the radius of a spherical radar dome is increased by 20%, by what percentage does its surface area increase?",
    options: [
      "20%",
      "40%",
      "44%",
      "48%"
    ],
    correct: 2,
    explanation: "Surface area of sphere S = 4πr². If r becomes 1.2r, new surface area becomes 4π(1.2r)² = 1.44 * (4πr²), which represents a net increase of 44%."
  },

  // --- ADDITIONAL ENGLISH DRILLS ---
  {
    id: 26,
    subject: "English",
    exam: ["nda", "cds", "afcat", "inet"],
    question: "Fill in the blank with the appropriate preposition: 'He was commissioned as a Flying Officer and was senior _____ all his peers in the squadron.'",
    options: [
      "than",
      "to",
      "from",
      "over"
    ],
    correct: 1,
    explanation: "Latin comparative adjectives ending in '-ior' (senior, junior, superior, inferior, prior) are followed by the preposition 'to', never 'than'."
  },
  {
    id: 27,
    subject: "English",
    exam: ["nda", "cds", "afcat"],
    question: "Select the correct synonym of METICULOUS:",
    options: [
      "Careless",
      "Painstaking / Thorough",
      "Hasty",
      "Indifferent"
    ],
    correct: 1,
    explanation: "'Meticulous' means taking or showing extreme care about minute details; painstaking; thorough."
  },
  {
    id: 28,
    subject: "English",
    exam: ["nda", "cds", "afcat"],
    question: "Choose the exact meaning of the idiom: 'At one's wit's end':",
    options: [
      "Overwhelmed with joy",
      "Completely perplexed / at a loss what to do next",
      "Extremely vigilant",
      "Having superior knowledge"
    ],
    correct: 1,
    explanation: "'At one's wit's end' means so worried, confused, or annoyed that you do not know what to do next."
  },
  {
    id: 29,
    subject: "English",
    exam: ["nda", "cds", "afcat"],
    question: "Spot the error in the sentence: 'One of the fighter pilots (A) who was trained in France (B) has received the gallantry medal (C) No error (D)'",
    options: [
      "One of the fighter pilots",
      "who was trained in France",
      "has received the gallantry medal",
      "No error"
    ],
    correct: 1,
    explanation: "In 'One of the [plural noun] who...', the relative pronoun 'who' refers to the plural antecedent 'fighter pilots', so the relative clause verb must be plural: 'who WERE trained in France'."
  },
  {
    id: 30,
    subject: "English",
    exam: ["nda", "cds", "afcat"],
    question: "Select the antonym of INDOLENT:",
    options: [
      "Sluggish",
      "Diligent / Industrious",
      "Lethargic",
      "Timid"
    ],
    correct: 1,
    explanation: "'Indolent' means wanting to avoid activity or exertion; lazy. The exact antonym is 'Diligent' or 'Industrious'."
  }
];
