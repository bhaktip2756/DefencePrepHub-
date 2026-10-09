// Armed Forces Physical Fitness & PET Standards (NDA, CDS/IMA, OTA, AFA, INA, Agniveer)
window.PHYSICAL_STANDARDS = {
  entries: {
    nda: {
      name: "NDA (National Defence Academy)",
      academy: "Khadakwasla, Pune",
      runDistance: "2.4 km",
      targetRunTime: "10 mins (Excellent) | 12 mins (Satisfactory)",
      pushups: "20 reps continuous",
      situps: "25 reps continuous",
      chinups: "Minimum 4-6 pull-ups (Target 10+)",
      ropeClimbing: "Vertical rope 3 to 4 meters",
      swimming: "50m swim mandatory for commission (taught at academy)",
      advice: "Cadets at NDA undergo intensive PT immediately upon reporting. Building stamina for 5km cross-country and front-roll drills before joining is vital."
    },
    ima: {
      name: "IMA (Indian Military Academy - CDS Entry)",
      academy: "Dehradun, Uttarakhand",
      runDistance: "2.4 km & 5 km",
      targetRunTime: "2.4 km in 9m 30s | 5 km in 22 mins",
      pushups: "30+ reps",
      situps: "35+ reps",
      chinups: "8-10 proper dead-hang pull-ups",
      ditchJump: "9-feet ditch clearance",
      advice: "IMA expects gentleman cadets to be in peak aerobic conditioning. Focus on cadence, quad endurance, and upper-body pull strength."
    },
    ota: {
      name: "OTA (Officers Training Academy - CDS Entry)",
      academy: "Chennai, Tamil Nadu",
      runDistance: "2.4 km",
      targetRunTime: "Men: under 10m 30s | Women: under 13m 30s",
      pushups: "Men: 25 reps | Women: 15 push-ups",
      situps: "25 reps",
      chinups: "Men: 6-8 pull-ups | Women: flexed arm hang / horizontal pull-ups",
      advice: "Rigorous 11-month training curriculum. Both Men and Women undergo intense tactical route marches with full battle load (15-20 kg)."
    },
    afa: {
      name: "Air Force Academy (AFCAT & CDS AFA)",
      academy: "Dundigal, Hyderabad",
      runDistance: "1.6 km & 2.4 km",
      targetRunTime: "1.6 km in under 6m 30s | 2.4 km in under 11 mins",
      pushups: "25 reps",
      situps: "25 reps",
      chinups: "6+ pull-ups",
      advice: "Fighter cockpit conditioning requires strong neck, core, and cardiovascular endurance to sustain high +Gz forces during flight training."
    },
    agniveer: {
      name: "Agniveer (Indian Army Rally PET)",
      academy: "Regimental Regimental Training Centres",
      runDistance: "1.6 km (1600m)",
      targetRunTime: "Group I: Up to 5m 30s (60 Marks) | Group II: 5m 31s - 5m 45s (48 Marks)",
      pushups: "Not scored separately in rally, but 20+ expected",
      situps: "Not scored separately, 25+ expected",
      chinups: "10 Pull-ups (40 Marks) | 9 (33 Marks) | 8 (27 Marks) | 7 (21 Marks) | 6 (16 Marks) | <6 Fail",
      ditchJump: "9 Feet Ditch (Qualifying)",
      zigZagBalance: "Zig-Zag Balance Beam (Qualifying)",
      advice: "Army Rally PET has strict timed grading! Scoring Group I in 1600m run (60 marks) and 10 pull-ups (40 marks) gives maximum 100/100 physical marks."
    }
  },

  // Army/Air Force/Navy Height-Weight-Age Matrix Guidelines
  heightWeightTable: [
    { heightCm: 157, minWeight: 45, maxWeight: 55, ageGroup: "17-20" },
    { heightCm: 160, minWeight: 47, maxWeight: 57, ageGroup: "17-20" },
    { heightCm: 165, minWeight: 50, maxWeight: 61, ageGroup: "17-20" },
    { heightCm: 170, minWeight: 53, maxWeight: 65, ageGroup: "17-20" },
    { heightCm: 175, minWeight: 56, maxWeight: 69, ageGroup: "17-20" },
    { heightCm: 180, minWeight: 60, maxWeight: 74, ageGroup: "17-20" },
    { heightCm: 185, minWeight: 64, maxWeight: 78, ageGroup: "17-20" },
    
    { heightCm: 157, minWeight: 47, maxWeight: 58, ageGroup: "21-24" },
    { heightCm: 160, minWeight: 49, maxWeight: 60, ageGroup: "21-24" },
    { heightCm: 165, minWeight: 52, maxWeight: 64, ageGroup: "21-24" },
    { heightCm: 170, minWeight: 55, maxWeight: 68, ageGroup: "21-24" },
    { heightCm: 175, minWeight: 59, maxWeight: 72, ageGroup: "21-24" },
    { heightCm: 180, minWeight: 63, maxWeight: 77, ageGroup: "21-24" },
    { heightCm: 185, minWeight: 67, maxWeight: 82, ageGroup: "21-24" }
  ],

  // Chest expansion requirement
  chestRule: "Minimum unexpanded chest for male candidates is generally 77 cm (Army) with a mandatory minimum 5 cm expansion upon deep inhalation."
};
