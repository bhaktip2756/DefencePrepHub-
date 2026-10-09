// Defence Exams Master Data: NDA, CDS, AFCAT, INET
window.DEFENCE_EXAMS = {
  nda: {
    id: "nda",
    title: "NDA (National Defence Academy)",
    conductingBody: "UPSC (Union Public Service Commission)",
    frequency: "Twice a year (NDA-I & NDA-II)",
    eligibility: "12th Pass / Appearing (16.5 to 19.5 years)",
    wings: ["Army (Any 10+2 stream)", "Navy & Air Force (Physics & Maths in 10+2)"],
    trainingAcademy: "National Defence Academy, Khadakwasla, Pune",
    writtenMarks: 900,
    ssbMarks: 900,
    totalMarks: 1800,
    negativeMarking: "-0.33 of question weightage (Maths: -0.83, GAT: -1.33)",
    papers: [
      {
        name: "Paper 1: Mathematics",
        duration: "2.5 Hours (150 mins)",
        questions: 120,
        marks: 300,
        markPerQuestion: 2.5,
        penalty: 0.83,
        qualifyingCutoff: "25% minimum per paper (75 marks)",
        topics: [
          { name: "Algebra", weight: "25-30 Qs", desc: "Sets, Venn diagrams, Relations, Complex numbers, Quadratic equations, Progressions (AP, GP, HP), Permutations & Combinations, Binomial theorem, Logarithms." },
          { name: "Matrices & Determinants", weight: "8-12 Qs", desc: "Types of matrices, Determinants, Adjoint, Inverse, System of linear equations, Cramer's rule." },
          { name: "Trigonometry", weight: "15-20 Qs", desc: "Angles, Ratios, Trigonometric identities, Inverse trig functions, Heights & distances, Properties of triangles." },
          { name: "Analytical Geometry (2D & 3D)", weight: "18-22 Qs", desc: "Straight lines, Circles, Parabola, Ellipse, Hyperbola, Direction cosines/ratios in 3D, Planes, Sphere." },
          { name: "Differential Calculus", weight: "12-16 Qs", desc: "Functions, Limits, Continuity, Differentiability, Derivatives, Tangents & normals, Maxima & minima." },
          { name: "Integral Calculus & Differential Equations", weight: "12-16 Qs", desc: "Standard integrals, Definite integrals, Area bounded by curves, Order & degree, Solution of 1st order DEs." },
          { name: "Vector Algebra", weight: "8-10 Qs", desc: "2D and 3D vectors, Dot product, Cross product, Scalar triple product." },
          { name: "Statistics & Probability", weight: "12-15 Qs", desc: "Measures of central tendency, Dispersion, Probability definitions, Bayes' theorem, Binomial distribution." }
        ]
      },
      {
        name: "Paper 2: General Ability Test (GAT)",
        duration: "2.5 Hours (150 mins)",
        questions: 150,
        marks: 600,
        markPerQuestion: 4.0,
        penalty: 1.33,
        qualifyingCutoff: "25% minimum per paper (150 marks)",
        sections: [
          {
            part: "Part A: English (200 Marks / 50 Questions)",
            topics: ["Spotting the Errors (10 Qs)", "Antonyms & Synonyms (20 Qs)", "Idioms & Phrases (5-10 Qs)", "Ordering of Sentences / Words (10 Qs)", "Cloze Test / Reading Comprehension (5-10 Qs)"]
          },
          {
            part: "Part B: General Knowledge (400 Marks / 100 Questions)",
            topics: [
              "Physics (approx. 25 Qs / 100 marks) - Mechanics, Optics, Electricity, Magnetism, Thermodynamics",
              "Chemistry (approx. 15 Qs / 60 marks) - Acids/Bases, Periodic Table, Oxidation, Carbon compounds, Common materials",
              "General Science / Biology (approx. 10 Qs / 40 marks) - Cell structure, Human physiology, Diseases, Ecology",
              "History & Indian National Movement (approx. 20 Qs / 80 marks) - Freedom struggle, Ancient/Medieval highlights, World history basics",
              "Geography (approx. 20 Qs / 80 marks) - Physical geography, Indian rivers/mountains, Climate, Minerals, Agriculture",
              "Current Affairs & Defence Updates (approx. 10 Qs / 40 marks) - Military exercises, International summits, Sports, Honours"
            ]
          }
        ]
      }
    ],
    cutoffTrends: [
      { exam: "NDA I 2024", writtenCutoff: 301, finalCutoff: 664 },
      { exam: "NDA II 2023", writtenCutoff: 306, finalCutoff: 678 },
      { exam: "NDA I 2023", writtenCutoff: 301, finalCutoff: 656 },
      { exam: "NDA II 2022", writtenCutoff: 316, finalCutoff: 678 },
      { exam: "NDA I 2022", writtenCutoff: 360, finalCutoff: 720 }
    ],
    examTip: "Master Paper 1 Maths NCERT 11th & 12th fundamentals first. Even if you score 400 in GAT, you will NOT qualify if you fail to score 25% (75 marks) in Mathematics!"
  },
  cds: {
    id: "cds",
    title: "CDS (Combined Defence Services)",
    conductingBody: "UPSC (Union Public Service Commission)",
    frequency: "Twice a year (CDS-I & CDS-II)",
    eligibility: "Graduates / Final Year (19 to 24 years)",
    wings: ["IMA (Any Degree)", "INA (Engineering Degree)", "AFA (Degree with Physics & Maths in 10+2 / B.E.)", "OTA (Any Degree, Men & Women)"],
    trainingAcademy: "IMA Dehradun / INA Ezhimala / AFA Dundigal / OTA Chennai",
    writtenMarks: "300 (IMA/INA/AFA) | 200 (OTA)",
    ssbMarks: "300 (IMA/INA/AFA) | 200 (OTA)",
    negativeMarking: "-0.33 marks per wrong question",
    papers: [
      {
        name: "Paper 1: English",
        applicableTo: "IMA, INA, AFA, OTA",
        duration: "2 Hours",
        questions: 120,
        marks: 100,
        markPerQuestion: 0.83,
        penalty: 0.27,
        qualifyingCutoff: "20% minimum sectional cutoff (20 marks)",
        topics: [
          { name: "Reading Comprehension", weight: "15-20 Qs", desc: "Passages covering defence, history, science, philosophy; focus on tone, main idea, and inference." },
          { name: "Spotting the Errors", weight: "15-20 Qs", desc: "Subject-verb agreement, tenses, conditional sentences, prepositions, modifiers, and parallel structure." },
          { name: "Ordering of Words in a Sentence", weight: "10-15 Qs", desc: "Jumbled segments (P, Q, R, S) to form coherent sentences; identify connectives and pronouns." },
          { name: "Ordering of Sentences (Para Jumbles)", weight: "10-15 Qs", desc: "S1 to S6 chronological and logical ordering of paragraphs." },
          { name: "Synonyms & Antonyms", weight: "20 Qs", desc: "Advanced contextual vocabulary testing root words, prefixes, and subtle nuances." },
          { name: "Fill in the Blanks & Cloze Test", weight: "10-15 Qs", desc: "Appropriate prepositions, phrasal verbs, collocations, and contextual vocabulary." },
          { name: "Idioms & Phrases", weight: "10 Qs", desc: "Common military and classic English idioms and expressions in daily use." },
          { name: "Parts of Speech Identification", weight: "10 Qs", desc: "Underlined words identified as noun, adjective, adverb, gerund, participle, conjunction." }
        ]
      },
      {
        name: "Paper 2: General Knowledge",
        applicableTo: "IMA, INA, AFA, OTA",
        duration: "2 Hours",
        questions: 120,
        marks: 100,
        markPerQuestion: 0.83,
        penalty: 0.27,
        qualifyingCutoff: "20% minimum sectional cutoff (20 marks)",
        topics: [
          { name: "Defence News & Military Capabilities", weight: "12-15 Qs", desc: "Joint military exercises, DRDO tests, INS warships, IAF fighters, theater commands, war history." },
          { name: "Indian Polity & Constitution", weight: "18-22 Qs", desc: "Preamble, Fundamental Rights & Duties, President, Parliament, Judiciary, Emergency provisions, Amendments." },
          { name: "Modern Indian History & Freedom Struggle", weight: "15-18 Qs", desc: "Revolt of 1857, Socio-religious reforms, Gandhian era, INA & Netaji, Partition & Independence." },
          { name: "Physical & Indian Geography", weight: "18-22 Qs", desc: "Himalayan ranges, river drainage systems, monsoon climate, soils, strategic passes & straits." },
          { name: "General Science (Physics, Chemistry, Biology)", weight: "25-30 Qs", desc: "Optics, electricity, laws of motion, acids/bases, chemical reactions, cell biology, human organ systems." },
          { name: "Current Events & International Treaties", weight: "15-20 Qs", desc: "Bilateral summits, UN bodies, sports events, honours & national awards, economic indices." }
        ]
      },
      {
        name: "Paper 3: Elementary Mathematics",
        applicableTo: "IMA, INA, AFA only (Exempt for OTA)",
        duration: "2 Hours",
        questions: 100,
        marks: 100,
        markPerQuestion: 1.0,
        penalty: 0.33,
        qualifyingCutoff: "20% minimum sectional cutoff (20 marks)",
        topics: [
          { name: "Arithmetic & Number System", weight: "20-25 Qs", desc: "Divisibility rules, HCF & LCM, Prime numbers, Remainders, Unit digits, Fractions, Decimal representations." },
          { name: "Percentages, Profit & Loss, SI/CI", weight: "10-12 Qs", desc: "Successive percentage, discounts, compound interest formulas, cost/selling price relations." },
          { name: "Time, Work, Speed & Distance", weight: "10-12 Qs", desc: "Pipes and cisterns, relative speed, trains, boats and streams, circular tracks." },
          { name: "Elementary Algebra", weight: "15-18 Qs", desc: "Algebraic identities, Linear equations, Quadratic equations, Remainder theorem, Roots relations." },
          { name: "Trigonometry & Heights and Distances", weight: "12-15 Qs", desc: "Trigonometric identities, values of angles, angle of elevation & depression, simple height problems." },
          { name: "Geometry (Lines, Angles, Triangles, Circles)", weight: "18-22 Qs", desc: "Congruence, similarity, Pythagoras theorem, chords, tangents, cyclic quadrilaterals." },
          { name: "Mensuration (2D & 3D)", weight: "12-15 Qs", desc: "Areas of polygons/circles, Surface area & volumes of cylinders, cones, spheres, prisms." },
          { name: "Statistics & Data Interpretation", weight: "8-10 Qs", desc: "Mean, Median, Mode, Histograms, Pie charts, Frequency polygons." }
        ]
      }
    ],
    cutoffTrends: [
      { exam: "CDS I 2024 (Expected)", ima: 135, ina: 124, afa: 146, ota: 102 },
      { exam: "CDS II 2023", ima: 130, ina: 121, afa: 142, ota: 98 },
      { exam: "CDS I 2023", ima: 132, ina: 122, afa: 145, ota: 101 },
      { exam: "CDS II 2022", ima: 126, ina: 118, afa: 136, ota: 98 }
    ],
    examTip: "For OTA aspirants, English is your primary rank booster! Aim for 70+ in English and 40+ in GK to comfortably clear the OTA cutoff."
  },
  afcat: {
    id: "afcat",
    title: "AFCAT (Air Force Common Admission Test)",
    conductingBody: "Indian Air Force (IAF)",
    frequency: "Twice a year (AFCAT 1 & AFCAT 2)",
    eligibility: "Graduates with min 60% (Flying: 20-24 yrs, Ground Duty: 20-26 yrs)",
    trainingAcademy: "Air Force Academy (AFA), Dundigal, Hyderabad",
    writtenMarks: 300,
    questions: 100,
    duration: "2 Hours (120 mins)",
    markPerQuestion: 3.0,
    negativeMarking: "-1 mark per incorrect answer",
    sections: [
      { name: "General Awareness (20 Qs / 60 Marks)", topics: ["History, Geography, Sports, Defence Tech & IAF Heritage, Art & Culture, Basic Science, National Affairs, International Summits"] },
      { name: "Verbal Ability in English (30 Qs / 90 Marks)", topics: ["Comprehension, Error Detection, Sentence Completion, Synonyms/Antonyms, Idioms & Phrases, Analogy"] },
      { name: "Numerical Ability (20 Qs / 60 Marks)", topics: ["Decimals, Fractions, Time & Work, Average, Profit & Loss, Percentage, Ratio & Proportion, Simple Interest, Time & Distance, Trains & Boats"] },
      { name: "Reasoning & Military Aptitude (30 Qs / 90 Marks)", topics: ["Odd One Out, Analogy, Series Completion, Pattern Completion, Figure Matrix, Embedded Figures, Venn Diagrams, Spatial Ability"] }
    ],
    cutoffTrends: [
      { exam: "AFCAT 02/2024", cutoff: 145 },
      { exam: "AFCAT 01/2024", cutoff: 137 },
      { exam: "AFCAT 02/2023", cutoff: 151 },
      { exam: "AFCAT 01/2023", cutoff: 155 },
      { exam: "AFCAT 02/2022", cutoff: 157 }
    ],
    examTip: "Reasoning and English account for 60 questions (180 out of 300 marks)! Securing high accuracy here guarantees clearing the cutoff."
  },
  inet: {
    id: "inet",
    title: "INET / Navy Executive & Technical Entries",
    conductingBody: "Indian Navy",
    frequency: "Twice a year / Direct SSB via CDS/NDA/INET",
    eligibility: "B.E. / B.Tech / Science Graduates (19.5 to 25 yrs)",
    trainingAcademy: "Indian Naval Academy (INA), Ezhimala, Kerala",
    writtenMarks: 400,
    questions: 100,
    duration: "2 Hours",
    sections: [
      { name: "English (25 Qs / 100 Marks)", topics: ["Grammar, Vocabulary, Sentence Correction, Synonyms, Antonyms, Comprehension"] },
      { name: "Reasoning & Numerical Ability (25 Qs / 100 Marks)", topics: ["Number series, Coding-Decoding, Blood Relations, Direction Sense, Arithmetic basics"] },
      { name: "General Science (25 Qs / 100 Marks)", topics: ["Physics, Chemistry, Basic Electronics, Thermodynamics, Computer Basics"] },
      { name: "General Knowledge (25 Qs / 100 Marks)", topics: ["Indian Navy History, Maritime Heritage, Naval Ships & Submarines, Current Affairs, World Geography"] }
    ],
    examTip: "Indian Navy tests fundamental applied physics and electronics thoroughly. Focus on core concepts of mechanics, electricity, and naval warfare terminology."
  }
};
