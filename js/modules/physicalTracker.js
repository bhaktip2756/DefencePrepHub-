// Physical Fitness & PET Assessment Tracker Module
window.PhysicalTrackerModule = {
  // Stopwatch state
  timerState: 'stopped', // 'running', 'paused', 'stopped'
  startTime: 0,
  elapsedTime: 0,
  timerInterval: null,
  laps: [],

  // Active view tab
  currentTab: 'stopwatch', // 'stopwatch', 'standards', 'calculator', 'logs'

  init() {
    this.render();
  },

  setTab(tab) {
    this.currentTab = tab;
    this.render();
  },

  // --- AUDIO BEEP GENERATOR (Web Audio API) ---
  playBeep(freq = 880, duration = 0.15) {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {}
  },

  // --- STOPWATCH LOGIC ---
  startStopwatch() {
    if (this.timerState === 'running') return;
    this.startTime = Date.now() - this.elapsedTime;
    this.timerState = 'running';
    this.playBeep(1200, 0.1);

    this.timerInterval = setInterval(() => {
      this.elapsedTime = Date.now() - this.startTime;
      this.updateStopwatchDisplay();
    }, 30);
    this.renderStopwatchControls();
  },

  pauseStopwatch() {
    if (this.timerState !== 'running') return;
    clearInterval(this.timerInterval);
    this.timerState = 'paused';
    this.playBeep(600, 0.1);
    this.renderStopwatchControls();
  },

  resetStopwatch() {
    clearInterval(this.timerInterval);
    this.timerState = 'stopped';
    this.elapsedTime = 0;
    this.laps = [];
    this.updateStopwatchDisplay();
    this.renderStopwatchControls();
    this.renderLapsList();
  },

  recordLap() {
    if (this.timerState !== 'running') return;
    this.playBeep(1000, 0.1);
    const lapTime = this.elapsedTime;
    const prevLapTotal = this.laps.reduce((acc, curr) => acc + curr.split, 0);
    const split = lapTime - prevLapTotal;
    this.laps.unshift({ lapNumber: this.laps.length + 1, total: lapTime, split });
    this.renderLapsList();
  },

  formatTime(ms) {
    const totalSec = Math.floor(ms / 1000);
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    const millis = Math.floor((ms % 1000) / 10);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(millis).padStart(2, '0')}`;
  },

  updateStopwatchDisplay() {
    const el = document.getElementById("stopwatch-digits");
    if (el) el.textContent = this.formatTime(this.elapsedTime);
  },

  renderStopwatchControls() {
    const container = document.getElementById("stopwatch-controls");
    if (!container) return;

    if (this.timerState === 'stopped') {
      container.innerHTML = `
        <button onclick="PhysicalTrackerModule.startStopwatch()" class="btn-tactical px-8 py-3 text-sm">
          ▶ Start Drill
        </button>
      `;
    } else if (this.timerState === 'running') {
      container.innerHTML = `
        <button onclick="PhysicalTrackerModule.recordLap()" class="btn-olive px-6 py-3 text-sm">
          ⏱️ Record 400m Lap
        </button>
        <button onclick="PhysicalTrackerModule.pauseStopwatch()" class="px-6 py-3 rounded-lg bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold font-mono text-sm">
          ⏸️ Pause
        </button>
      `;
    } else {
      container.innerHTML = `
        <button onclick="PhysicalTrackerModule.startStopwatch()" class="btn-tactical px-6 py-3 text-sm">
          ▶ Resume
        </button>
        <button onclick="PhysicalTrackerModule.resetStopwatch()" class="px-6 py-3 rounded-lg bg-red-950/40 border border-red-800 text-red-400 font-mono text-sm hover:bg-red-900/40">
          ↺ Reset
        </button>
      `;
    }
  },

  renderLapsList() {
    const container = document.getElementById("stopwatch-laps-list");
    if (!container) return;

    if (this.laps.length === 0) {
      container.innerHTML = `<p class="text-xs text-gray-500 italic text-center py-2">No 400m track laps recorded yet.</p>`;
      return;
    }

    container.innerHTML = this.laps.map(l => `
      <div class="flex items-center justify-between p-2 rounded bg-slate-900 border border-slate-800 text-xs font-mono">
        <span class="text-amber-400">Lap ${l.lapNumber} (Split: ${this.formatTime(l.split)})</span>
        <span class="text-white">${this.formatTime(l.total)}</span>
      </div>
    `).join("");
  },

  // --- WORKOUT LOGS ---
  saveWorkout(event) {
    event.preventDefault();
    const date = document.getElementById("log-date").value || new Date().toISOString().split("T")[0];
    const distanceKm = parseFloat(document.getElementById("log-dist").value) || 0;
    const runMinutes = parseInt(document.getElementById("log-run-min").value) || 0;
    const runSeconds = parseInt(document.getElementById("log-run-sec").value) || 0;
    const pushups = parseInt(document.getElementById("log-pushups").value) || 0;
    const pullups = parseInt(document.getElementById("log-pullups").value) || 0;
    const situps = parseInt(document.getElementById("log-situps").value) || 0;
    const notes = document.getElementById("log-notes").value.trim();

    const workouts = JSON.parse(localStorage.getItem("dph_workouts") || "[]");
    workouts.unshift({
      id: Date.now(),
      date,
      distanceKm,
      runTime: `${String(runMinutes).padStart(2, '0')}:${String(runSeconds).padStart(2, '0')}`,
      pushups,
      pullups,
      situps,
      notes
    });

    localStorage.setItem("dph_workouts", JSON.stringify(workouts));
    alert("Tactical drill entry logged successfully!");
    this.setTab("logs");
  },

  deleteWorkout(id) {
    let workouts = JSON.parse(localStorage.getItem("dph_workouts") || "[]");
    workouts = workouts.filter(w => w.id !== id);
    localStorage.setItem("dph_workouts", JSON.stringify(workouts));
    this.render();
  },

  // --- PET CALCULATOR ---
  calculatePetScore(event) {
    event.preventDefault();
    const runMinutes = parseFloat(document.getElementById("pet-run-min").value) || 0;
    const runSeconds = parseFloat(document.getElementById("pet-run-sec").value) || 0;
    const pushups = parseInt(document.getElementById("pet-pushups").value) || 0;
    const pullups = parseInt(document.getElementById("pet-pullups").value) || 0;
    const situps = parseInt(document.getElementById("pet-situps").value) || 0;

    const totalSeconds = (runMinutes * 60) + runSeconds;

    // 1.6 km Run Points (Max 40 points)
    let runPoints = 0;
    if (totalSeconds <= 330) runPoints = 40; // <= 5:30
    else if (totalSeconds <= 360) runPoints = 35; // <= 6:00
    else if (totalSeconds <= 420) runPoints = 28; // <= 7:00
    else if (totalSeconds <= 480) runPoints = 20; // <= 8:00
    else runPoints = 10;

    // Pull-ups Points (Max 30 points)
    let pullupPoints = Math.min(30, pullups * 3);

    // Push-ups Points (Max 15 points)
    let pushupPoints = Math.min(15, Math.floor(pushups * 0.5));

    // Sit-ups Points (Max 15 points)
    let situpPoints = Math.min(15, Math.floor(situps * 0.5));

    const totalScore = runPoints + pullupPoints + pushupPoints + situpPoints;

    let tier = "Drill Conditioning Needed (Tier 3)";
    let badgeClass = "badge-red";
    let recommendation = "Focus on interval running drills to drop your 1600m run below 6:00 minutes and build upper-body chin-up volume.";

    if (totalScore >= 85) {
      tier = "Commando Tier / Commission Ready (Tier 1)";
      badgeClass = "badge-gold";
      recommendation = "Outstanding physical endurance! Maintain volume and avoid overuse injuries leading up to reporting.";
    } else if (totalScore >= 65) {
      tier = "Satisfactory Cadet Level (Tier 2)";
      badgeClass = "badge-olive";
      recommendation = "You satisfy the qualifying benchmark. Push for 10 dead-hang pullups and shave 30 seconds off your 1.6km pace.";
    }

    const resultContainer = document.getElementById("pet-result-card");
    if (resultContainer) {
      resultContainer.classList.remove("hidden");
      resultContainer.innerHTML = `
        <div class="p-6 rounded-xl bg-slate-900 border border-slate-700">
          <div class="flex items-center justify-between mb-4">
            <span class="${badgeClass}">${tier}</span>
            <span class="text-3xl font-tactical font-bold text-amber-400">${totalScore} / 100</span>
          </div>

          <div class="grid grid-cols-4 gap-2 mb-4 text-center">
            <div class="p-2 rounded bg-slate-950 border border-slate-800">
              <span class="text-[10px] text-gray-400 block">Run (40)</span>
              <span class="text-sm font-mono font-bold text-white">${runPoints}</span>
            </div>
            <div class="p-2 rounded bg-slate-950 border border-slate-800">
              <span class="text-[10px] text-gray-400 block">Pullups (30)</span>
              <span class="text-sm font-mono font-bold text-white">${pullupPoints}</span>
            </div>
            <div class="p-2 rounded bg-slate-950 border border-slate-800">
              <span class="text-[10px] text-gray-400 block">Pushups (15)</span>
              <span class="text-sm font-mono font-bold text-white">${pushupPoints}</span>
            </div>
            <div class="p-2 rounded bg-slate-950 border border-slate-800">
              <span class="text-[10px] text-gray-400 block">Situps (15)</span>
              <span class="text-sm font-mono font-bold text-white">${situpPoints}</span>
            </div>
          </div>

          <p class="text-xs text-gray-300 leading-relaxed"><strong class="text-amber-400">Drill Master Recommendation:</strong> ${recommendation}</p>
        </div>
      `;
    }
  },

  // --- HEIGHT-WEIGHT-CHEST MEDICAL CHECKER ---
  checkMedicalFit(event) {
    event.preventDefault();
    const height = parseInt(document.getElementById("med-height").value);
    const weight = parseFloat(document.getElementById("med-weight").value);
    const chestUnexpanded = parseFloat(document.getElementById("med-chest-unexp").value);
    const chestExpanded = parseFloat(document.getElementById("med-chest-exp").value);
    const ageGroup = document.getElementById("med-age").value;

    const table = window.PHYSICAL_STANDARDS.heightWeightTable;
    // Find closest height entry
    const matching = table.find(r => r.heightCm >= height && r.ageGroup === ageGroup) || table[table.length - 1];

    const isWeightOk = weight >= matching.minWeight && weight <= matching.maxWeight;
    const expansion = chestExpanded - chestUnexpanded;
    const isChestOk = expansion >= 5.0 && chestUnexpanded >= 77;

    const res = document.getElementById("med-result-card");
    if (res) {
      res.classList.remove("hidden");
      res.innerHTML = `
        <div class="p-5 rounded-xl bg-slate-900 border border-slate-700 space-y-3">
          <div class="flex items-center justify-between">
            <h4 class="text-sm font-tactical font-bold text-white">Medical Standard Evaluation</h4>
            <span class="${isWeightOk && isChestOk ? 'badge-olive' : 'badge-gold'}">
              ${isWeightOk && isChestOk ? 'Fully Compliant' : 'Adjustment Required'}
            </span>
          </div>

          <div class="text-xs space-y-2 text-gray-300">
            <p>• <strong>Weight Status:</strong> Permissible weight range for ${height} cm (${ageGroup} yrs) is <span class="text-amber-400 font-bold">${matching.minWeight} - ${matching.maxWeight} kg</span>. Your weight is <span class="${isWeightOk ? 'text-emerald-400' : 'text-red-400'} font-bold">${weight} kg</span>.</p>
            <p>• <strong>Chest Expansion:</strong> ${expansion.toFixed(1)} cm expansion achieved (Minimum required: 5.0 cm). <span class="${expansion >= 5 ? 'text-emerald-400' : 'text-red-400'} font-bold">${expansion >= 5 ? 'PASSED ✓' : 'FAILED - Need Breathing Exercises ✗'}</span></p>
            <p class="text-[11px] text-gray-500 pt-1">Reference: Indian Armed Forces Official Medical Directorate Standards.</p>
          </div>
        </div>
      `;
    }
  },

  render() {
    const container = document.getElementById("physical-view");
    if (!container) return;

    const workouts = JSON.parse(localStorage.getItem("dph_workouts") || "[]");
    const totalDist = workouts.reduce((acc, w) => acc + (w.distanceKm || 0), 0).toFixed(1);
    const maxPushups = workouts.reduce((max, w) => Math.max(max, w.pushups || 0), 0);

    container.innerHTML = `
      <div class="glass-card p-6 mb-6 camo-border-top">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2 mb-1">
              <span class="badge-gold">Physical Efficiency Test (PET)</span>
              <span class="badge-olive">Standards & Readiness</span>
            </div>
            <h1 class="text-2xl md:text-3xl font-tactical font-bold text-white">
              Physical Drill Ground
            </h1>
            <p class="text-xs text-gray-400">1.6km track stopwatch, daily workout log, medical height-weight audit, and PET scoring.</p>
          </div>

          <!-- Quick Physical Stats -->
          <div class="flex items-center gap-3">
            <div class="bg-slate-900 border border-slate-700 rounded-xl p-3 text-center min-w-[100px]">
              <span class="text-[10px] font-mono text-gray-400 block uppercase">Total Distance</span>
              <span class="text-xl font-bold font-mono text-emerald-400">${totalDist} km</span>
            </div>
            <div class="bg-slate-900 border border-slate-700 rounded-xl p-3 text-center min-w-[100px]">
              <span class="text-[10px] font-mono text-gray-400 block uppercase">Max Push-ups</span>
              <span class="text-xl font-bold font-mono text-amber-400">${maxPushups} reps</span>
            </div>
          </div>
        </div>

        <!-- Section Navigation Tabs -->
        <div class="flex border-b border-slate-800 mt-6 gap-6 overflow-x-auto">
          <button onclick="PhysicalTrackerModule.setTab('stopwatch')" class="pb-3 text-sm font-semibold transition-all whitespace-nowrap ${
            this.currentTab === 'stopwatch' ? 'text-amber-400 border-b-2 border-amber-400' : 'text-gray-400 hover:text-gray-200'
          }">
            ⏱️ 1.6km Tactical Stopwatch
          </button>
          <button onclick="PhysicalTrackerModule.setTab('standards')" class="pb-3 text-sm font-semibold transition-all whitespace-nowrap ${
            this.currentTab === 'standards' ? 'text-amber-400 border-b-2 border-amber-400' : 'text-gray-400 hover:text-gray-200'
          }">
            📋 Official Physical Standards
          </button>
          <button onclick="PhysicalTrackerModule.setTab('calculator')" class="pb-3 text-sm font-semibold transition-all whitespace-nowrap ${
            this.currentTab === 'calculator' ? 'text-amber-400 border-b-2 border-amber-400' : 'text-gray-400 hover:text-gray-200'
          }">
            🧮 PET Score & Medical Auditor
          </button>
          <button onclick="PhysicalTrackerModule.setTab('logs')" class="pb-3 text-sm font-semibold transition-all whitespace-nowrap ${
            this.currentTab === 'logs' ? 'text-amber-400 border-b-2 border-amber-400' : 'text-gray-400 hover:text-gray-200'
          }">
            🏋️ Daily Workout Log Book
          </button>
        </div>
      </div>

      <!-- Tab Content Render -->
      <div id="physical-tab-content">
        ${this.renderCurrentTab(workouts)}
      </div>
    `;

    if (this.currentTab === 'stopwatch') {
      this.updateStopwatchDisplay();
      this.renderStopwatchControls();
      this.renderLapsList();
    }
  },

  renderCurrentTab(workouts) {
    if (this.currentTab === 'stopwatch') {
      return this.renderStopwatchView();
    } else if (this.currentTab === 'standards') {
      return this.renderStandardsView();
    } else if (this.currentTab === 'calculator') {
      return this.renderCalculatorView();
    } else {
      return this.renderLogsView(workouts);
    }
  },

  renderStopwatchView() {
    return `
      <div class="max-w-2xl mx-auto">
        <div class="glass-card p-8 text-center camo-border-top">
          <span class="badge-gold text-[10px] mb-3 inline-block">1600m / 2400m Drill Clock</span>

          <!-- Digital Digits -->
          <div id="stopwatch-digits" class="timer-display text-5xl md:text-7xl font-bold text-amber-400 my-6">
            00:00.00
          </div>

          <!-- Target Pace Helper -->
          <div class="grid grid-cols-2 gap-3 max-w-md mx-auto mb-8 text-xs font-mono">
            <div class="p-2.5 rounded bg-slate-900 border border-slate-800">
              <span class="text-gray-400 block">Army 1.6km (Group 1):</span>
              <span class="text-emerald-400 font-bold">≤ 05:30 (60 Mks)</span>
            </div>
            <div class="p-2.5 rounded bg-slate-900 border border-slate-800">
              <span class="text-gray-400 block">NDA / IMA 2.4km:</span>
              <span class="text-amber-400 font-bold">≤ 10:00 (Pass)</span>
            </div>
          </div>

          <!-- Controls -->
          <div id="stopwatch-controls" class="flex items-center justify-center gap-4">
            <!-- Injected by renderStopwatchControls -->
          </div>

          <!-- Laps Container -->
          <div class="mt-8 pt-6 border-t border-slate-800 text-left">
            <h4 class="text-xs font-mono uppercase font-bold text-gray-400 mb-2">Track Laps (400m Splits):</h4>
            <div id="stopwatch-laps-list" class="space-y-1.5 max-h-48 overflow-y-auto">
              <!-- Injected by renderLapsList -->
            </div>
          </div>
        </div>
      </div>
    `;
  },

  renderStandardsView() {
    const entries = window.PHYSICAL_STANDARDS.entries;
    return `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        ${Object.values(entries).map(e => `
          <div class="glass-card p-6 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
                <h3 class="text-base font-tactical font-bold text-white">${e.name}</h3>
                <span class="badge-gold text-[10px]">${e.academy}</span>
              </div>

              <div class="space-y-2 text-xs">
                <div class="flex justify-between p-2 rounded bg-slate-900">
                  <span class="text-gray-400">Run Distance:</span>
                  <span class="text-amber-400 font-mono font-bold">${e.runDistance}</span>
                </div>
                <div class="flex justify-between p-2 rounded bg-slate-900">
                  <span class="text-gray-400">Target Benchmark:</span>
                  <span class="text-emerald-400 font-mono font-semibold">${e.targetRunTime}</span>
                </div>
                <div class="flex justify-between p-2 rounded bg-slate-900">
                  <span class="text-gray-400">Push-ups:</span>
                  <span class="text-white font-mono">${e.pushups}</span>
                </div>
                <div class="flex justify-between p-2 rounded bg-slate-900">
                  <span class="text-gray-400">Sit-ups:</span>
                  <span class="text-white font-mono">${e.situps}</span>
                </div>
                <div class="flex justify-between p-2 rounded bg-slate-900">
                  <span class="text-gray-400">Pull-ups / Chin-ups:</span>
                  <span class="text-white font-mono">${e.chinups}</span>
                </div>
              </div>
            </div>

            <div class="mt-4 pt-3 border-t border-slate-800 text-[11px] text-gray-400 italic">
              💡 ${e.advice}
            </div>
          </div>
        `).join("")}
      </div>
    `;
  },

  renderCalculatorView() {
    return `
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- 1. Physical Readiness Score (PET) Calculator -->
        <div class="glass-card p-6">
          <h3 class="text-lg font-tactical font-bold text-white mb-2 flex items-center gap-2">
            <span>🎖️</span> PET Readiness Score Calculator
          </h3>
          <p class="text-xs text-gray-400 mb-4">Input your current physical outputs to compute your Armed Forces PET Score out of 100.</p>

          <form onsubmit="PhysicalTrackerModule.calculatePetScore(event)" class="space-y-4">
            <div>
              <label class="block text-xs font-mono uppercase text-gray-400 mb-1">1.6 km (1600m) Run Time</label>
              <div class="grid grid-cols-2 gap-2">
                <input type="number" id="pet-run-min" placeholder="Minutes (e.g. 5)" min="0" max="30" required class="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500" />
                <input type="number" id="pet-run-sec" placeholder="Seconds (e.g. 40)" min="0" max="59" required class="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500" />
              </div>
            </div>

            <div class="grid grid-cols-3 gap-3">
              <div>
                <label class="block text-xs font-mono uppercase text-gray-400 mb-1">Push-ups</label>
                <input type="number" id="pet-pushups" placeholder="Reps" min="0" max="150" required class="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500" />
              </div>
              <div>
                <label class="block text-xs font-mono uppercase text-gray-400 mb-1">Pull-ups</label>
                <input type="number" id="pet-pullups" placeholder="Reps" min="0" max="50" required class="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500" />
              </div>
              <div>
                <label class="block text-xs font-mono uppercase text-gray-400 mb-1">Sit-ups</label>
                <input type="number" id="pet-situps" placeholder="Reps" min="0" max="150" required class="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500" />
              </div>
            </div>

            <button type="submit" class="btn-tactical text-xs w-full py-2.5">
              Calculate PET Readiness Score
            </button>
          </form>

          <div id="pet-result-card" class="mt-4 hidden"></div>
        </div>

        <!-- 2. Height, Weight, Chest Medical Standard Auditor -->
        <div class="glass-card p-6">
          <h3 class="text-lg font-tactical font-bold text-white mb-2 flex items-center gap-2">
            <span>🩺</span> Height-Weight & Chest Medical Auditor
          </h3>
          <p class="text-xs text-gray-400 mb-4">Check whether your physical measurements satisfy the official Indian Armed Forces medical recruitment chart.</p>

          <form onsubmit="PhysicalTrackerModule.checkMedicalFit(event)" class="space-y-4">
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-mono uppercase text-gray-400 mb-1">Height (cm)</label>
                <input type="number" id="med-height" placeholder="e.g. 172" min="140" max="210" required class="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500" />
              </div>
              <div>
                <label class="block text-xs font-mono uppercase text-gray-400 mb-1">Weight (kg)</label>
                <input type="number" step="0.5" id="med-weight" placeholder="e.g. 64" min="30" max="140" required class="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500" />
              </div>
            </div>

            <div>
              <label class="block text-xs font-mono uppercase text-gray-400 mb-1">Age Bracket</label>
              <select id="med-age" class="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500">
                <option value="17-20">17 to 20 Years (NDA / Agniveer / 10+2 TES)</option>
                <option value="21-24">21 to 24 Years (CDS / AFCAT / INET)</option>
              </select>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-mono uppercase text-gray-400 mb-1">Chest Unexpanded (cm)</label>
                <input type="number" step="0.5" id="med-chest-unexp" placeholder="Min 77 cm" required class="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500" />
              </div>
              <div>
                <label class="block text-xs font-mono uppercase text-gray-400 mb-1">Chest Fully Expanded (cm)</label>
                <input type="number" step="0.5" id="med-chest-exp" placeholder="+5 cm expansion" required class="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500" />
              </div>
            </div>

            <button type="submit" class="btn-olive text-xs w-full py-2.5">
              Verify Medical Standard Compliance
            </button>
          </form>

          <div id="med-result-card" class="mt-4 hidden"></div>
        </div>
      </div>
    `;
  },

  renderLogsView(workouts) {
    return `
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- New Drill Entry Form (1 col) -->
        <div class="glass-card p-6">
          <h3 class="text-base font-tactical font-bold text-white mb-2">Log Daily PT Drill</h3>
          <p class="text-xs text-gray-400 mb-4">Record your morning or evening physical session.</p>

          <form onsubmit="PhysicalTrackerModule.saveWorkout(event)" class="space-y-3">
            <div>
              <label class="block text-xs font-mono uppercase text-gray-400 mb-1">Date</label>
              <input type="date" id="log-date" value="${new Date().toISOString().split("T")[0]}" required class="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white" />
            </div>

            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block text-xs font-mono uppercase text-gray-400 mb-1">Distance (km)</label>
                <input type="number" step="0.1" id="log-dist" placeholder="e.g. 5.0" class="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white" />
              </div>
              <div>
                <label class="block text-xs font-mono uppercase text-gray-400 mb-1">Run Time (m : s)</label>
                <div class="flex gap-1">
                  <input type="number" id="log-run-min" placeholder="Min" class="w-1/2 bg-slate-900 border border-slate-700 rounded-lg px-2 py-2 text-xs text-white" />
                  <input type="number" id="log-run-sec" placeholder="Sec" class="w-1/2 bg-slate-900 border border-slate-700 rounded-lg px-2 py-2 text-xs text-white" />
                </div>
              </div>
            </div>

            <div class="grid grid-cols-3 gap-2">
              <div>
                <label class="block text-xs font-mono uppercase text-gray-400 mb-1">Push-ups</label>
                <input type="number" id="log-pushups" placeholder="Reps" class="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white" />
              </div>
              <div>
                <label class="block text-xs font-mono uppercase text-gray-400 mb-1">Pull-ups</label>
                <input type="number" id="log-pullups" placeholder="Reps" class="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white" />
              </div>
              <div>
                <label class="block text-xs font-mono uppercase text-gray-400 mb-1">Sit-ups</label>
                <input type="number" id="log-situps" placeholder="Reps" class="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white" />
              </div>
            </div>

            <div>
              <label class="block text-xs font-mono uppercase text-gray-400 mb-1">Notes / Drill Fatigue</label>
              <textarea id="log-notes" rows="2" placeholder="e.g. Hill sprints, feeling strong cadence..." class="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"></textarea>
            </div>

            <button type="submit" class="btn-tactical text-xs w-full py-2.5">
              Save Drill to Log Book
            </button>
          </form>
        </div>

        <!-- History Records (2 cols) -->
        <div class="lg:col-span-2 glass-card p-6">
          <h3 class="text-base font-tactical font-bold text-white mb-4">Cadet Drill Log Records</h3>

          ${workouts.length === 0 ? `
            <div class="text-center py-12 text-gray-500 text-xs">
              No physical drills recorded yet. Log your first workout on the left!
            </div>
          ` : `
            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs">
                <thead class="bg-slate-900 text-amber-400 font-mono uppercase border-b border-slate-800">
                  <tr>
                    <th class="p-3">Date</th>
                    <th class="p-3">Run</th>
                    <th class="p-3">Push / Pull / Sit</th>
                    <th class="p-3">Notes</th>
                    <th class="p-3">Action</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-800">
                  ${workouts.map(w => `
                    <tr class="hover:bg-slate-800/40">
                      <td class="p-3 text-gray-400 font-mono">${w.date}</td>
                      <td class="p-3 text-emerald-400 font-mono font-bold">${w.distanceKm ? `${w.distanceKm} km (${w.runTime})` : '-'}</td>
                      <td class="p-3 text-white font-mono">${w.pushups || 0} / ${w.pullups || 0} / ${w.situps || 0}</td>
                      <td class="p-3 text-gray-400 max-w-xs truncate">${w.notes || '-'}</td>
                      <td class="p-3">
                        <button onclick="PhysicalTrackerModule.deleteWorkout(${w.id})" class="text-red-400 hover:text-red-300">✕</button>
                      </td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          `}
        </div>
      </div>
    `;
  }
};
