// Dashboard & Mission Control Module
window.DashboardModule = {
  quotes: [
    { quote: "Service Before Self.", author: "National Defence Academy Motto" },
    { quote: "Veerta Aur Vivek (Valour and Wisdom).", author: "Indian Military Academy Motto" },
    { quote: "Nabha Sparsham Deeptam (Touch the Sky with Glory).", author: "Indian Air Force Motto" },
    { quote: "Sham No Varunah (May the Lord of the Oceans be Auspicious unto Us).", author: "Indian Navy Motto" },
    { quote: "If a man says he is not afraid of dying, he is either lying or is a Gorkha.", author: "Field Marshal Sam Manekshaw, MC" },
    { quote: "You have never lived until you have almost died, and for those who were not there, none of this can be understood.", author: "Capt. Vikram Batra, PVC" },
    { quote: "Some goals are so worthy, it's glorious even to fail.", author: "Capt. Manoj Kumar Pandey, PVC" },
    { quote: "The safety, honour and welfare of your country come first, always and every time.", author: "Chetwode Motto, IMA Dehradun" }
  ],

  defaultMissions: [
    { id: "m1", text: "Morning 2.4 km / 5 km Aerobic Run or Sprint Drills", category: "Physical" },
    { id: "m2", text: "30 Strict Push-ups & 10 Dead-hang Pull-ups", category: "Physical" },
    { id: "m3", text: "Solve 25 Mathematics / Numerical Aptitude PYQs", category: "Written" },
    { id: "m4", text: "Read Daily Defence News & Current Affairs Capsule", category: "Written" },
    { id: "m5", text: "Practice 10 WAT Words & 1 PPDT / Lecturette Topic", category: "SSB" }
  ],

  init() {
    this.render();
  },

  getProfile() {
    const saved = localStorage.getItem("dph_profile");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return {
      callSign: "Cadet",
      targetExam: "nda",
      targetAcademy: "National Defence Academy, Khadakwasla",
      examDate: "2027-04-18" // Target NDA I
    };
  },

  saveProfile(profile) {
    localStorage.setItem("dph_profile", JSON.stringify(profile));
    this.render();
  },

  getMissions() {
    const today = new Date().toISOString().split("T")[0];
    const saved = localStorage.getItem(`dph_missions_${today}`);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return this.defaultMissions.map(m => ({ ...m, completed: false }));
  },

  toggleMission(missionId) {
    const today = new Date().toISOString().split("T")[0];
    let missions = this.getMissions();
    missions = missions.map(m => m.id === missionId ? { ...m, completed: !m.completed } : m);
    localStorage.setItem(`dph_missions_${today}`, JSON.stringify(missions));
    this.renderMissionsList(missions);
    this.updateReadinessGauge();
  },

  getRandomQuote() {
    const dayOfYear = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);
    return this.quotes[dayOfYear % this.quotes.length];
  },

  getDaysRemaining(targetDateStr) {
    const target = new Date(targetDateStr);
    const today = new Date();
    const diffTime = target - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  },

  render() {
    const container = document.getElementById("dashboard-view");
    if (!container) return;

    const profile = this.getProfile();
    const quote = this.getRandomQuote();
    const daysLeft = this.getDaysRemaining(profile.examDate);
    const examInfo = window.DEFENCE_EXAMS[profile.targetExam] || window.DEFENCE_EXAMS.nda;

    // Check saved workouts & mock tests count
    const workouts = JSON.parse(localStorage.getItem("dph_workouts") || "[]");
    const testHistory = JSON.parse(localStorage.getItem("dph_test_history") || "[]");
    const flashcardMastery = JSON.parse(localStorage.getItem("dph_flashcard_mastery") || "{}");
    const masteredCount = Object.values(flashcardMastery).filter(v => v === true).length;

    container.innerHTML = `
      <!-- Top Banner / Profile Bar -->
      <div class="glass-card p-6 mb-6 camo-border-top">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div class="flex items-center gap-4">
            <div class="w-16 h-16 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-slate-900 font-bold text-2xl shadow-lg border border-amber-400">
              ⚔️
            </div>
            <div>
              <div class="flex items-center gap-2">
                <span class="badge-gold">Call Sign: ${profile.callSign}</span>
                <span class="badge-olive">${examInfo.title.split("(")[0].trim()}</span>
              </div>
              <h1 class="text-2xl md:text-3xl font-tactical font-bold text-white mt-1">
                Command Center
              </h1>
              <p class="text-xs text-gray-400">Target Academy: <span class="text-amber-400 font-medium">${profile.targetAcademy}</span></p>
            </div>
          </div>

          <div class="flex items-center gap-4">
            <!-- Exam Countdown Card -->
            <div class="bg-slate-900/90 border border-slate-700 rounded-xl p-3 text-center min-w-[140px] shadow-inner">
              <span class="text-[10px] font-mono tracking-wider uppercase text-amber-400 block">D-DAY COUNTDOWN</span>
              <span class="text-3xl font-tactical font-bold text-white">${daysLeft}</span>
              <span class="text-[10px] text-gray-400 block">Days to ${profile.targetExam.toUpperCase()} Exam</span>
            </div>

            <!-- Profile Edit Trigger -->
            <button onclick="DashboardModule.openProfileModal()" class="btn-tactical-outline text-xs px-3 py-2">
              ⚙️ Edit Target
            </button>
          </div>
        </div>

        <!-- Chetwode / War Cry Quote Banner -->
        <div class="mt-5 p-3.5 bg-slate-900/60 border-l-4 border-amber-500 rounded-r-lg text-sm text-gray-300 italic flex items-start gap-3">
          <span class="text-amber-500 text-lg">“</span>
          <div>
            <p>${quote.quote}</p>
            <span class="text-xs text-amber-400 not-italic font-semibold">— ${quote.author}</span>
          </div>
        </div>
      </div>

      <!-- Quick Metrics Grid -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div class="glass-card p-4 flex flex-col justify-between">
          <span class="text-xs font-mono uppercase text-gray-400">Drills Logged</span>
          <div class="flex items-baseline justify-between mt-2">
            <span class="text-2xl font-bold font-mono text-emerald-400">${workouts.length}</span>
            <span class="text-xs text-gray-400">Workouts</span>
          </div>
          <div class="mt-2 text-[10px] text-gray-500">Physical Conditioning</div>
        </div>

        <div class="glass-card p-4 flex flex-col justify-between">
          <span class="text-xs font-mono uppercase text-gray-400">Mock Tests</span>
          <div class="flex items-baseline justify-between mt-2">
            <span class="text-2xl font-bold font-mono text-amber-400">${testHistory.length}</span>
            <span class="text-xs text-gray-400">Completed</span>
          </div>
          <div class="mt-2 text-[10px] text-gray-500">Written Exam Accuracy</div>
        </div>

        <div class="glass-card p-4 flex flex-col justify-between">
          <span class="text-xs font-mono uppercase text-gray-400">Flashcards Mastered</span>
          <div class="flex items-baseline justify-between mt-2">
            <span class="text-2xl font-bold font-mono text-blue-400">${masteredCount}</span>
            <span class="text-xs text-gray-400">Concepts</span>
          </div>
          <div class="mt-2 text-[10px] text-gray-500">High-Yield Revision</div>
        </div>

        <div class="glass-card p-4 flex flex-col justify-between">
          <span class="text-xs font-mono uppercase text-gray-400">Target Entry</span>
          <div class="flex items-baseline justify-between mt-2">
            <span class="text-lg font-bold font-tactical text-amber-300 truncate">${profile.targetExam.toUpperCase()}</span>
            <span class="text-xs text-gray-400">UPSC / IAF</span>
          </div>
          <div class="mt-2 text-[10px] text-gray-500">Armed Forces Officer</div>
        </div>
      </div>

      <!-- Main Operational Dashboard: Missions & Quick Action Hub -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Daily Non-Negotiable Missions (2 Cols) -->
        <div class="lg:col-span-2 glass-card p-6">
          <div class="flex items-center justify-between mb-4">
            <div>
              <h2 class="text-lg font-tactical font-bold text-white flex items-center gap-2">
                <span>🎯</span> Daily Cadet Missions
              </h2>
              <p class="text-xs text-gray-400">Disciplined daily non-negotiables for written, physical, and SSB</p>
            </div>
            <div id="mission-progress-badge" class="badge-gold">
              0 / 5 Done
            </div>
          </div>

          <div id="missions-container" class="space-y-3">
            <!-- Injected by renderMissionsList -->
          </div>
        </div>

        <!-- Quick Deploy Action Launchpad (1 Col) -->
        <div class="glass-card p-6 flex flex-col justify-between">
          <div>
            <h2 class="text-lg font-tactical font-bold text-white flex items-center gap-2 mb-1">
              <span>⚡</span> Tactical Quick Deploy
            </h2>
            <p class="text-xs text-gray-400 mb-4">Direct shortcuts to high-impact prep modules</p>

            <div class="space-y-3">
              <button onclick="App.navigate('written')" class="w-full text-left p-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-amber-500/50 transition-all flex items-center justify-between group">
                <div class="flex items-center gap-3">
                  <span class="text-xl">📚</span>
                  <div>
                    <span class="text-sm font-semibold text-white group-hover:text-amber-400 block">Syllabus & PYQ War Room</span>
                    <span class="text-[11px] text-gray-400">Curated notes, subject syllabus & cutoffs</span>
                  </div>
                </div>
                <span class="text-gray-500 group-hover:text-amber-400">→</span>
              </button>

              <button onclick="App.navigate('mock-test')" class="w-full text-left p-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-amber-500/50 transition-all flex items-center justify-between group">
                <div class="flex items-center gap-3">
                  <span class="text-xl">⏱️</span>
                  <div>
                    <span class="text-sm font-semibold text-white group-hover:text-amber-400 block">CBT Mock Test Simulator</span>
                    <span class="text-[11px] text-gray-400">Timed exam with negative marking</span>
                  </div>
                </div>
                <span class="text-gray-500 group-hover:text-amber-400">→</span>
              </button>

              <button onclick="App.navigate('physical')" class="w-full text-left p-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-amber-500/50 transition-all flex items-center justify-between group">
                <div class="flex items-center gap-3">
                  <span class="text-xl">🏃</span>
                  <div>
                    <span class="text-sm font-semibold text-white group-hover:text-amber-400 block">Physical Drill Ground</span>
                    <span class="text-[11px] text-gray-400">1.6km stopwatch & PET standards score</span>
                  </div>
                </div>
                <span class="text-gray-500 group-hover:text-amber-400">→</span>
              </button>

              <button onclick="App.navigate('ssb')" class="w-full text-left p-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-amber-500/50 transition-all flex items-center justify-between group">
                <div class="flex items-center gap-3">
                  <span class="text-xl">🎖️</span>
                  <div>
                    <span class="text-sm font-semibold text-white group-hover:text-amber-400 block">SSB Board Room & 15 OLQs</span>
                    <span class="text-[11px] text-gray-400">PPDT, WAT timer, SRTs & interview prep</span>
                  </div>
                </div>
                <span class="text-gray-500 group-hover:text-amber-400">→</span>
              </button>
            </div>
          </div>

          <!-- Academy Quote Footer -->
          <div class="mt-6 pt-4 border-t border-slate-800 text-center">
            <span class="text-[11px] font-mono text-amber-400/80 uppercase">
              "The more you sweat in peace, the less you bleed in war."
            </span>
          </div>
        </div>
      </div>
    `;

    this.renderMissionsList(this.getMissions());
  },

  renderMissionsList(missions) {
    const container = document.getElementById("missions-container");
    const badge = document.getElementById("mission-progress-badge");
    if (!container) return;

    const completedCount = missions.filter(m => m.completed).length;
    if (badge) {
      badge.textContent = `${completedCount} / ${missions.length} Completed`;
      badge.className = completedCount === missions.length ? "badge-olive" : "badge-gold";
    }

    container.innerHTML = missions.map(m => `
      <div onclick="DashboardModule.toggleMission('${m.id}')" class="p-3.5 rounded-lg border transition-all cursor-pointer flex items-center justify-between ${
        m.completed ? 'bg-emerald-950/20 border-emerald-800/60' : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
      }">
        <div class="flex items-center gap-3">
          <input type="checkbox" ${m.completed ? 'checked' : ''} class="w-4 h-4 rounded text-amber-500 focus:ring-0 bg-slate-800 border-slate-600 pointer-events-none" />
          <span class="text-sm ${m.completed ? 'line-through text-gray-500' : 'text-gray-200'}">
            ${m.text}
          </span>
        </div>
        <span class="text-[10px] font-mono px-2 py-0.5 rounded ${
          m.category === 'Physical' ? 'bg-emerald-900/40 text-emerald-300' :
          m.category === 'Written' ? 'bg-amber-900/40 text-amber-300' :
          'bg-indigo-900/40 text-indigo-300'
        }">${m.category}</span>
      </div>
    `).join("");
  },

  updateReadinessGauge() {
    // Dynamic refresh
  },

  openProfileModal() {
    const profile = this.getProfile();
    const modalHtml = `
      <div id="profile-modal" class="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="glass-card max-w-md w-full p-6 camo-border-top">
          <h3 class="text-lg font-tactical font-bold text-white mb-2">Configure Aspirant Profile</h3>
          <p class="text-xs text-gray-400 mb-4">Set your call sign and target defence commission path.</p>

          <form id="profile-form" onsubmit="event.preventDefault(); DashboardModule.submitProfileForm();" class="space-y-4">
            <div>
              <label class="block text-xs font-mono uppercase text-gray-400 mb-1">Call Sign / Cadet Name</label>
              <input type="text" id="prof-callsign" value="${profile.callSign}" required class="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500" />
            </div>

            <div>
              <label class="block text-xs font-mono uppercase text-gray-400 mb-1">Target Defence Exam</label>
              <select id="prof-exam" class="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500">
                <option value="nda" ${profile.targetExam === 'nda' ? 'selected' : ''}>NDA (National Defence Academy)</option>
                <option value="cds" ${profile.targetExam === 'cds' ? 'selected' : ''}>CDS (IMA / INA / AFA / OTA)</option>
                <option value="afcat" ${profile.targetExam === 'afcat' ? 'selected' : ''}>AFCAT (Air Force Academy)</option>
                <option value="inet" ${profile.targetExam === 'inet' ? 'selected' : ''}>INET / Naval Executive Entry</option>
              </select>
            </div>

            <div>
              <label class="block text-xs font-mono uppercase text-gray-400 mb-1">Dream Academy</label>
              <input type="text" id="prof-academy" value="${profile.targetAcademy}" required class="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500" />
            </div>

            <div>
              <label class="block text-xs font-mono uppercase text-gray-400 mb-1">Target D-Day Exam Date</label>
              <input type="date" id="prof-date" value="${profile.examDate}" required class="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500" />
            </div>

            <div class="flex items-center justify-end gap-3 pt-3">
              <button type="button" onclick="document.getElementById('profile-modal').remove()" class="px-4 py-2 text-xs font-mono text-gray-400 hover:text-white">Cancel</button>
              <button type="submit" class="btn-tactical text-xs">Save Configuration</button>
            </div>
          </form>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML("beforeend", modalHtml);
  },

  submitProfileForm() {
    const callSign = document.getElementById("prof-callsign").value.trim() || "Cadet";
    const targetExam = document.getElementById("prof-exam").value;
    const targetAcademy = document.getElementById("prof-academy").value.trim() || "National Defence Academy";
    const examDate = document.getElementById("prof-date").value || "2027-04-18";

    this.saveProfile({ callSign, targetExam, targetAcademy, examDate });
    const modal = document.getElementById("profile-modal");
    if (modal) modal.remove();
  }
};
