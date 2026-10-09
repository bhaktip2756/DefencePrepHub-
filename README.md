# ⚔️ DefencePrepHub - All-in-One Defence Aspirant Station

> **"Service Before Self" • "Touch the Sky with Glory" • "Sham No Varunah"**

**DefencePrepHub** is a comprehensive, modern Progressive Web Application (PWA) tailored specifically for defence aspirants targeting officer entries in the Indian Armed Forces (**NDA, CDS, AFCAT, INET**) and other defence wings.

The app bridges the critical gap in defence preparation by providing a unified platform for **Written Examination Mastery**, **Physical Efficiency & PET Assessment**, and **SSB (Services Selection Board) Interview Readiness**.

---

## 🎯 Key Modules & Features

### 1. 🎯 Command Center (Dashboard)
- **D-Day Exam Countdown**: Live dynamic countdown to target exam dates.
- **Aspirant Customizer**: Configure Call Sign, Target Exam (NDA / CDS / AFCAT / INET), and Dream Academy (NDA Khadakwasla, IMA Dehradun, INA Ezhimala, AFA Dundigal, OTA Chennai).
- **Daily Cadet Missions**: 5 non-negotiable daily tasks across physical drills, written mocks, and SSB psychology.
- **Chetwode & War Cry Quotations**: Daily rotating inspiration from Param Vir Chakra legends and Field Marshal Sam Manekshaw.

### 2. 📚 Study War Room (Written Exam Portal)
- **Exam Blueprints & Topic Breakdown**:
  - **NDA**: Paper 1 Mathematics (Algebra, Calculus, Trigonometry, Vectors) & Paper 2 GAT (English, Physics, Chemistry, History, Geography, Current Affairs).
  - **CDS**: Paper 1 English, Paper 2 General Knowledge, Paper 3 Elementary Mathematics (IMA/INA/AFA vs OTA differences).
  - **AFCAT**: Verbal Ability, Numerical Ability, Reasoning & Military Aptitude, General Awareness.
  - **INET**: Executive & Technical Navy syllabus.
- **Cutoff Trends Archive**: Historical UPSC and IAF cutoff marks to set realistic target goals.
- **Defence Current Affairs Capsule**: Dedicated military updates (Mission Divyastra, twin-carrier battle drills, Tejas Mk-1A, Theaterisation, international military exercises like Malabar and Tarang Shakti) with expected exam questions.

### 3. ⏱️ CBT Mock Test Simulator
- **Real Exam Simulation**: Timed mini-mocks and subject drills.
- **Negative Marking Calculation**: Official penalty scoring (-0.83 for NDA Maths, -1.33 for GAT, -0.33 for CDS, -1.0 for AFCAT).
- **Interactive Question Palette**: Tracks Answered, Marked for Review, and Unvisited questions.
- **Scorecard & Solutions**: Instant net score, precision accuracy %, and detailed step-by-step explanations.
- **Exam History**: Persists past test results in `localStorage`.

### 4. ⚡ High-Yield Revision Flashcards
- **Interactive 3D Flip Deck**: Flip cards to reveal formulas, missile specifications, and military trivia.
- **Categories**: Missiles & Air Defence, Joint Military Exercises, War Heroes & Gallantry, Indian Constitution Articles, and High-Yield Math Shortcuts.
- **Spaced Recall Tracking**: Filter by "Mastered" vs "Need Practice" with visual progress bar.

### 5. 🏃 Physical Drill Ground (PET & Medical Standards)
- **1.6 km / 2.4 km Tactical Stopwatch**: High-precision stopwatch with lap splits for 400m track training and target pace indicators.
- **Audio Cues**: Web Audio API beeps for lap marks and drill start/stops without needing external audio files.
- **Official Physical Standards Matrix**: Benchmarks for NDA, IMA, OTA, AFA, and Agniveer (Running times, Pull-ups/Chin-ups, Push-ups, 9ft ditch clearance).
- **Armed Forces PET Readiness Calculator**: Calculates a 100-point physical readiness score based on run pace and calisthenics output.
- **Height-Weight-Chest Medical Auditor**: Verifies candidate measurements against official Indian Armed Forces medical recruitment tables and enforces the mandatory 5 cm chest expansion test.
- **Daily Workout Log Book**: Records daily run distance, times, push-ups, pull-ups, and notes.

### 6. 🎖️ SSB Board Room & 15 OLQs
- **15 Officer Like Qualities (OLQ) Matrix**: Factor I (Planning), Factor II (Social Adjustment), Factor III (Social Effectiveness), Factor IV (Dynamic) with self-audit rating.
- **PPDT Screening Simulator**: Automated 30-second observation timer on hazy tactical prompts followed by a 4-minute story writing timer.
- **WAT 60-Word Rapid Test**: Exact SSB psychological timing with words auto-advancing every 15 seconds.
- **Situation Reaction Test (SRT)**: 20 realistic crisis scenarios with sample officer reactions.
- **GTO Lecturette Generator**: Draws 4 random topics across Defence, Science, and Social issues with a 3-minute speech timer.

### 7. ⏰ Cadet Daily Regimen & Focus Station
- **24-Hour Officer Schedule**: Patterned on gentleman cadets at NDA Khadakwasla and IMA Dehradun (05:00 Reveille to 22:30 Lights Out).
- **Tactical Pomodoro Focus Timer**: 25m Deep Work / 5m Tactical Rest with audio alarms.

---

## 🚀 How to Run

### Method 1: One-Click Windows Launcher
Double-click `run.bat` in the project root folder. It starts the local server and automatically opens DefencePrepHub in your default browser.

### Method 2: Python HTTP Server
Run the following in your terminal or PowerShell:
```powershell
python serve.py
```
Or:
```powershell
python -m http.server 8080
```
Then navigate to `http://localhost:8080` in your browser.

### Method 3: Direct Browser Launch
You can also open `index.html` directly in any modern browser (Chrome, Edge, Firefox, Safari) by double-clicking it.

---

## 📱 Mobile PWA Installation (Android & iOS)
1. Open the app URL in your mobile browser (Chrome on Android or Safari on iOS).
2. Tap the browser menu or share icon and select **"Add to Home Screen"** or **"Install App"**.
3. The app installs as a standalone application that operates smoothly offline!
