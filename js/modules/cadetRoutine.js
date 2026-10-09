// Armed Forces Cadet Routine & Focus Timer Module
window.CadetRoutineModule = {
  // Cadet Daily Schedule Patterned on NDA / IMA
  cadetSchedule: [
    { time: "05:00", title: "Reveille (Brahma Muhurta)", desc: "Wake up instantly without snooze. Hydrate, make your bed with military tautness.", icon: "⏰" },
    { time: "05:30 - 06:45", title: "Morning PT & Tactical Endurance Drill", desc: "1.6km / 5km run, 30 push-ups, chin-ups, and full body stretching.", icon: "🏃" },
    { time: "07:00 - 08:00", title: "Shower, Nutritious Breakfast & News Capsule", desc: "Read The Hindu / Indian Express editorials & Defence updates.", icon: "📰" },
    { time: "08:30 - 11:30", title: "Deep Study Block 1: Core Mathematics / Theory", desc: "High-focus problem solving for Paper 1. No phone interruptions.", icon: "📐" },
    { time: "11:45 - 13:00", title: "General Ability / Science Revision", desc: "Physics, Chemistry, and Biology fundamentals from NCERT.", icon: "🔬" },
    { time: "13:00 - 14:00", title: "Mid-day Lunch & Mental Reset", desc: "Clean meal and 20-min power nap for cognitive replenishment.", icon: "🍱" },
    { time: "14:15 - 16:30", title: "Deep Study Block 2: English & Polity / History", desc: "Spotting errors, vocabulary building, Indian Constitution revision.", icon: "📚" },
    { time: "17:00 - 18:30", title: "Evening Conditioning & Sports", desc: "Football, basketball, calisthenics, core planks, or obstacle jumps.", icon: "⚽" },
    { time: "19:00 - 20:15", title: "SSB Psych & OIR Drills", desc: "Practice 10 WAT words, 1 PPDT story, and 1 Lecturette topic delivery.", icon: "🎖️" },
    { time: "20:30 - 21:15", title: "Dinner & Family Time", desc: "Nutritious light dinner and healthy unwinding.", icon: "🍲" },
    { time: "21:30 - 22:15", title: "Night Revision & Daily Debrief", desc: "Review mistakes from mock tests, flashcards review, and plan tomorrow's missions.", icon: "📝" },
    { time: "22:30", title: "Lights Out (Academy Discipline)", desc: "Deep sleep of 6.5 to 7 hours to rebuild muscle and consolidate memory.", icon: "🌙" }
  ],

  // Pomodoro Timer State
  pomoMode: "study", // "study" (25m), "break" (5m)
  pomoTime: 25 * 60,
  pomoInterval: null,
  isPomoRunning: false,

  init() {
    this.render();
  },

  startPomo() {
    if (this.isPomoRunning) return;
    this.isPomoRunning = true;
    if (window.PhysicalTrackerModule) window.PhysicalTrackerModule.playBeep(1200, 0.15);

    this.pomoInterval = setInterval(() => {
      this.pomoTime--;
      this.updatePomoDisplay();
      if (this.pomoTime <= 0) {
        clearInterval(this.pomoInterval);
        this.isPomoRunning = false;
        if (window.PhysicalTrackerModule) window.PhysicalTrackerModule.playBeep(880, 0.3);
        if (this.pomoMode === "study") {
          alert("Tactical Study Block Complete! Take a 5-minute breather.");
          this.setPomoMode("break");
        } else {
          alert("Break Over! Resume your study station.");
          this.setPomoMode("study");
        }
      }
    }, 1000);
    this.renderPomoControls();
  },

  pausePomo() {
    if (!this.isPomoRunning) return;
    clearInterval(this.pomoInterval);
    this.isPomoRunning = false;
    this.renderPomoControls();
  },

  resetPomo() {
    clearInterval(this.pomoInterval);
    this.isPomoRunning = false;
    this.pomoTime = this.pomoMode === "study" ? 25 * 60 : 5 * 60;
    this.updatePomoDisplay();
    this.renderPomoControls();
  },

  setPomoMode(mode) {
    clearInterval(this.pomoInterval);
    this.isPomoRunning = false;
    this.pomoMode = mode;
    this.pomoTime = mode === "study" ? 25 * 60 : 5 * 60;
    this.renderPomoControls();
    this.updatePomoDisplay();
  },

  updatePomoDisplay() {
    const el = document.getElementById("pomo-digits");
    if (!el) return;
    const m = Math.floor(this.pomoTime / 60);
    const s = this.pomoTime % 60;
    el.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  },

  renderPomoControls() {
    const el = document.getElementById("pomo-controls");
    if (!el) return;

    if (!this.isPomoRunning) {
      el.innerHTML = `
        <button onclick="CadetRoutineModule.startPomo()" class="btn-tactical px-6 py-2.5 text-xs">
          ▶ Start ${this.pomoMode === 'study' ? 'Study Drill' : 'Break'}
        </button>
        <button onclick="CadetRoutineModule.resetPomo()" class="btn-tactical-outline px-4 py-2 text-xs">
          ↺ Reset
        </button>
      `;
    } else {
      el.innerHTML = `
        <button onclick="CadetRoutineModule.pausePomo()" class="px-6 py-2.5 rounded-lg bg-amber-600 text-slate-900 font-bold font-mono text-xs">
          ⏸️ Pause
        </button>
      `;
    }
  },

  render() {
    const container = document.getElementById("routine-view");
    if (!container) return;

    container.innerHTML = `
      <div class="glass-card p-6 mb-6 camo-border-top">
        <div class="flex items-center justify-between">
          <div>
            <span class="badge-gold">Academy Regimen</span>
            <h1 class="text-2xl md:text-3xl font-tactical font-bold text-white mt-1">
              Cadet Daily Routine & Focus Station
            </h1>
            <p class="text-xs text-gray-400">Modelled on the rigid discipline of NDA Khadakwasla & IMA Dehradun gentleman cadets.</p>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Cadet Schedule (2 cols) -->
        <div class="lg:col-span-2 glass-card p-6">
          <h3 class="text-lg font-tactical font-bold text-white mb-4 flex items-center gap-2">
            <span>⚔️</span> The 24-Hour Officer Regimen
          </h3>

          <div class="space-y-3">
            ${this.cadetSchedule.map(slot => `
              <div class="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 flex items-start gap-3 hover:border-slate-700 transition-all">
                <span class="text-2xl mt-0.5">${slot.icon}</span>
                <div class="flex-1">
                  <div class="flex items-center justify-between">
                    <h4 class="text-sm font-bold text-white">${slot.title}</h4>
                    <span class="text-xs font-mono text-amber-400 font-semibold">${slot.time}</span>
                  </div>
                  <p class="text-xs text-gray-400 mt-1 leading-relaxed">${slot.desc}</p>
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- Tactical Focus Pomodoro Station (1 col) -->
        <div class="space-y-6">
          <div class="glass-card p-6 text-center camo-border-top">
            <span class="badge-gold text-[10px] mb-2 inline-block">Tactical Focus Engine</span>
            <h3 class="text-lg font-tactical font-bold text-white mb-4">Study Drill Timer</h3>

            <div class="flex justify-center gap-2 mb-4">
              <button onclick="CadetRoutineModule.setPomoMode('study')" class="px-3 py-1 rounded text-xs font-mono font-bold ${
                this.pomoMode === 'study' ? 'bg-amber-500 text-slate-900' : 'bg-slate-900 text-gray-400 border border-slate-800'
              }">
                25m Deep Work
              </button>
              <button onclick="CadetRoutineModule.setPomoMode('break')" class="px-3 py-1 rounded text-xs font-mono font-bold ${
                this.pomoMode === 'break' ? 'bg-emerald-500 text-slate-900' : 'bg-slate-900 text-gray-400 border border-slate-800'
              }">
                5m Tactical Rest
              </button>
            </div>

            <!-- Big Digits -->
            <div id="pomo-digits" class="timer-display text-5xl font-mono font-bold text-amber-400 my-6">
              25:00
            </div>

            <div id="pomo-controls" class="flex justify-center gap-3">
              <!-- Injected by renderPomoControls -->
            </div>

            <p class="text-[11px] text-gray-500 mt-6 italic">
              "Discipline is doing what needs to be done, even if you don't want to do it."
            </p>
          </div>

          <!-- Academy Oath Card -->
          <div class="glass-card p-6 border-l-4 border-amber-500 text-xs text-gray-300 space-y-2">
            <h4 class="text-sm font-tactical font-bold text-amber-400">The Chetwode Credo</h4>
            <p class="italic">"The safety, honour and welfare of your country come first, always and every time."</p>
            <p class="italic">"The honour, welfare and comfort of the men you command come next."</p>
            <p class="italic">"Your own ease, comfort and safety come last, always and every time."</p>
          </div>
        </div>
      </div>
    `;

    this.updatePomoDisplay();
    this.renderPomoControls();
  }
};
