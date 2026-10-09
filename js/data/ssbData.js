// SSB (Services Selection Board) Master Data: 15 OLQs, PPDT, TAT, WAT, SRT, GTO, PI
window.SSB_DATA = {
  olqs: [
    {
      factor: "Factor I: Planning and Organizing",
      qualities: [
        { name: "1. Effective Intelligence", desc: "The practical intelligence to resolve operational problems and see through complex situations logically.", howToDevelop: "Solve practical real-world problems yourself without relying immediately on others. Learn basic repairs, navigation, and budgeting." },
        { name: "2. Reasoning Ability", desc: "Ability to grasp the essentials of a situation and arrive at logical conclusions through sound deduction.", howToDevelop: "Ask 'why' and 'how' behind everyday occurrences. Read editorials, debate respectfully, analyze pros and cons before taking decisions." },
        { name: "3. Organizing Ability", desc: "Capacity to arrange and mobilize available men, materials, and resources systematically towards a defined goal.", howToDevelop: "Take responsibility for organizing college events, family trips, sports meets, or group projects." },
        { name: "4. Power of Expression", desc: "Ability to convey your ideas clearly, concisely, and persuasively in speech and writing.", howToDevelop: "Practice mirror speaking for 5 minutes daily. Speak clearly in English without excessive fillers (um, ah). Join debate clubs." }
      ]
    },
    {
      factor: "Factor II: Social Adjustment",
      qualities: [
        { name: "5. Social Adaptability", desc: "Ability to adapt happily and constructively to diverse people, environments, cultures, and living conditions.", howToDevelop: "Step outside your comfort zone. Interact warmly with people of all ages, backgrounds, and professions. Avoid rigid prejudices." },
        { name: "6. Cooperation", desc: "Willingness to work harmoniously towards common group objectives and put group welfare above ego.", howToDevelop: "Participate in team sports (football, basketball, hockey). Be the person who assists teammates rather than demanding personal spotlight." },
        { name: "7. Sense of Responsibility", desc: "Faithfulness in duty, self-discipline, and accepting accountability for personal actions and team outcomes.", howToDevelop: "Keep promises. Never make excuses. When you make a mistake, acknowledge it frankly and take corrective action immediately." }
      ]
    },
    {
      factor: "Factor III: Social Effectiveness",
      qualities: [
        { name: "8. Initiative", desc: "The drive to originate action with enthusiasm, without waiting for orders or someone else to start.", howToDevelop: "Be the first to step up when a volunteer is needed. Don't be a passive spectator in discussions or emergencies." },
        { name: "9. Self Confidence", desc: "Faith in one's own capability to tackle difficult, unfamiliar, and stressful situations successfully.", howToDevelop: "Prepare thoroughly in physical fitness and knowledge. Physical strength and wide reading naturally breed unshakable confidence." },
        { name: "10. Speed of Decision", desc: "Ability to make timely and sound decisions without paralysis by analysis under pressure.", howToDevelop: "Don't procrastinate on small decisions. Set strict timeframes to decide your daily tasks and stick firmly to your choices." },
        { name: "11. Ability to Influence the Group", desc: "Capacity to persuade others willingly to pursue the goal or adopt your constructive plan.", howToDevelop: "Listen actively to others before proposing your points. Present solutions with calm logic and positive enthusiasm." },
        { name: "12. Liveliness", desc: "Capacity to keep one's spirits cheerful and high even in the face of acute fatigue, danger, or setbacks.", howToDevelop: "Maintain a sense of humor. Don't sulk when things go wrong. Smile through tough physical workouts and inspire others." }
      ]
    },
    {
      factor: "Factor IV: Dynamic",
      qualities: [
        { name: "13. Determination", desc: "Sustained perseverance to pursue the objective despite severe obstacles, friction, and fatigue.", howToDevelop: "Finish what you start. Complete your 5km runs or study sessions even when tired. Refuse to quit halfway." },
        { name: "14. Courage", desc: "Moral and physical bravery; readiness to face calculated physical risk and uphold moral principles.", howToDevelop: "Speak the truth even when uncomfortable. Challenge yourself with outdoor adventures (trekking, swimming in open water)." },
        { name: "15. Stamina", desc: "Physical endurance and mental capacity to withstand prolonged exertion and stress without flagging.", howToDevelop: "Run long distances, practice interval sprints, calisthenics, and maintain clean nutrition with adequate sleep." }
      ]
    }
  ],

  // PPDT & TAT Picture Prompts
  ppdtPrompts: [
    {
      id: 1,
      title: "Village Embankment / Flood Scene",
      description: "A group of young men in rough terrain examining a cracked canal embankment while water is overflowing into agricultural fields.",
      sampleHero: "Rohan, a 22-year-old engineering graduate and youth club volunteer",
      theme: "Immediate disaster mitigation, mobilizing sandbags, alerting village elders, and reinforcing the canal breach systematically."
    },
    {
      id: 2,
      title: "Classroom / Laboratory Discussion",
      description: "Two young individuals standing over an unfinished mechanical setup with blueprints spread out, looking thoughtful.",
      sampleHero: "Amit, an innovator participating in a state renewable energy hackathon",
      theme: "Overcoming a circuit calibration failure through team troubleshooting and successfully testing a solar water filtration unit."
    },
    {
      id: 3,
      title: "Train Station Medical Emergency",
      description: "A young person on a railway platform kneeling beside an elderly commuter who has suddenly collapsed.",
      sampleHero: "Karan, an NCC cadet traveling for annual camp",
      theme: "Immediate first aid (checking pulse/clearing airway), seeking station master assistance, calling ambulance, and reuniting family."
    },
    {
      id: 4,
      title: "Night-time Village Gathering",
      description: "A youth addressing a circle of village elders and youth under a street lamp with a notebook in hand.",
      sampleHero: "Vikas, a village resident visiting during semester break",
      theme: "Organizing a community-driven literacy and career coaching program for village youth preparing for defence forces."
    }
  ],

  // 60 Word Association Test (WAT) Words
  watWords: [
    "Courage", "Duty", "Difficult", "Failure", "Weapon", "Order", "Team", "Fear", "Alert", "Enemy",
    "Responsibility", "Victory", "Risk", "Defeat", "Action", "Help", "Tired", "Obey", "Leader", "Problem",
    "Calm", "Blood", "Initiative", "Sacrifice", "Rules", "Delay", "Danger", "Confidence", "Honor", "Fight",
    "Resolve", "Mistake", "Peace", "Discipline", "Stress", "Plan", "Quick", "Struggle", "Tough", "Win",
    "Trust", "Hurry", "Attack", "Protect", "Loss", "Guide", "Patience", "Strong", "Dark", "Success",
    "Effort", "Death", "Smart", "Challenge", "Goal", "Hesitate", "United", "Command", "Crisis", "Flag"
  ],

  // Sample WAT Associations
  sampleWatResponses: {
    "Courage": "Courage overcomes every calculated obstacle.",
    "Duty": "Duty towards the motherland precedes personal comfort.",
    "Difficult": "Difficult situations test an officer's composure.",
    "Failure": "Failure is a stepping stone to resilient victory.",
    "Fear": "Preparedness dissolves irrational fear.",
    "Team": "Synergy of a united team accomplishes impossible missions.",
    "Risk": "Calculated risks yield decisive tactical breakthroughs."
  },

  // 20 Situation Reaction Test (SRT) Scenarios
  srtScenarios: [
    {
      id: 1,
      situation: "He was on a midnight train to Delhi when he heard a commotion and discovered fire breaking out in the adjoining compartment. He...",
      sampleReaction: "Immediately pulled the emergency chain, alerted co-passengers, grabbed fire extinguishers from the coach, safely evacuated children and elderly, and coordinated with the railway guard."
    },
    {
      id: 2,
      situation: "During an NCC camp trek in rugged hills, his team captain slipped into a steep gorge and fractured his leg. Communication network was down. He...",
      sampleReaction: "Administered immediate first-aid, splinted the leg using trek poles and bandages, positioned one scout at higher ground with signal mirror/whistle, and led two cadets safely to base camp to bring stretcher party."
    },
    {
      id: 3,
      situation: "His father met with an accident just two days before his crucial CDS written exam. He...",
      sampleReaction: "Arranged hospital admission, ensured family support was by father's side, revised high-yield notes during hospital waiting hours, wrote the exam with calm focus, and returned to look after father."
    },
    {
      id: 4,
      situation: "In the Group Obstacle Race (Snake Race), his teammate twisted an ankle and the team was falling behind. He...",
      sampleReaction: "Assisted the injured mate with shoulder support, redistributed snake weight among fitter members, motivated the team with war cries, and cleared all obstacles safely in sequence."
    },
    {
      id: 5,
      situation: "He noticed that his college hostel mess contractor was supplying adulterated and stale food, causing stomach infections among students. He...",
      sampleReaction: "Documented evidence with photos and medical bills, formed a student mess committee, submitted a polite representation to the Warden, and got quality checks instituted."
    }
  ],

  // Lecturette Topics Bank
  lecturetteTopics: [
    { category: "Defence & Geopolitics", topics: ["India-China Border Dynamics & LAC", "Aatmanirbharta in Defence Production", "Strategic Importance of Andaman & Nicobar", "QUAD and Indo-Pacific Security", "Significance of Agnipath Scheme"] },
    { category: "Science & Technology", topics: ["Artificial Intelligence in Modern Warfare", "Cyber Warfare and Critical Infrastructure", "India's Space Exploration (ISRO Milestones)", "Drones & Swarm Technology in Combat", "Renewable Energy Transition"] },
    { category: "Social & National Issues", topics: ["Women in Combat Roles in Indian Armed Forces", "Uniform Civil Code (UCC)", "Youth Participation in Nation Building", "Sports Culture & Olympic Infrastructure in India", "Climate Change & Himalayan Disasters"] }
  ]
};
