// SSB Master Prep Module (15 OLQs, PPDT, WAT, SRT, Lecturette)
window.SSBPrepModule = {
  currentTab: "olqs", // "olqs", "ppdt", "wat", "srt", "lecturette"

  // PPDT State
  ppdtState: "idle", // "idle", "observing", "writing", "finished"
  ppdtTimeRemaining: 30,
  ppdtInterval: null,
  activePpdtPrompt: null,

  // WAT State
  watState: "idle", // "idle", "running", "paused", "finished"
  watCurrentWordIndex: 0,
  watTimeRemaining: 15,
  watInterval: null,
  watResponses: {},

  // Lecturette State
  lecturetteSelected: [],
  lecturetteTime: 180, // 3 mins
  lecturetteInterval: null,

  init() {
    this.render();
  },

  setTab(tab) {
    this.currentTab = tab;
    this.render();
  },

  // --- 15 OLQ RATING LOGIC ---
  saveOlqRating(olqName, rating) {
    const ratings = JSON.parse(localStorage.getItem("dph_olq_ratings") || "{}");
    ratings[olqName] = rating;
    localStorage.setItem("dph_olq_ratings", JSON.stringify(ratings));
    this.render();
  },

  // --- PPDT SIMULATION LOGIC ---
  startPpdtSimulation() {
    const prompts = window.SSB_DATA.ppdtPrompts || [];
    this.activePpdtPrompt = prompts[Math.floor(Math.random() * prompts.length)];
    this.ppdtState = "observing";
    this.ppdtTimeRemaining = 30; // 30 seconds observation

    if (this.ppdtInterval) clearInterval(this.ppdtInterval);
    this.render();

    this.ppdtInterval = setInterval(() => {
      this.ppdtTimeRemaining--;
      const timeElem = document.getElementById("ppdt-timer");
      if (timeElem) timeElem.textContent = `${this.ppdtTimeRemaining}s`;

      if (this.ppdtTimeRemaining <= 0) {
        clearInterval(this.ppdtInterval);
        this.startPpdtWriting();
      }
    }, 1000);
  },

  startPpdtWriting() {
    this.ppdtState = "writing";
    this.ppdtTimeRemaining = 240; // 4 minutes writing (240s)

    this.render();

    this.ppdtInterval = setInterval(() => {
      this.ppdtTimeRemaining--;
      const timeElem = document.getElementById("ppdt-timer");
      if (timeElem) {
        const m = Math.floor(this.ppdtTimeRemaining / 60);
        const s = this.ppdtTimeRemaining % 60;
        timeElem.textContent = `${m}:${String(s).padStart(2, '0')}`;
      }

      if (this.ppdtTimeRemaining <= 0) {
        clearInterval(this.ppdtInterval);
        this.ppdtState = "finished";
        this.render();
      }
    }, 1000);
  },

  resetPpdt() {
    if (this.ppdtInterval) clearInterval(this.ppdtInterval);
    this.ppdtState = "idle";
    this.render();
  },

  // --- WAT RAPID TEST LOGIC ---
  startWatTest() {
    this.watState = "running";
    this.watCurrentWordIndex = 0;
    this.watTimeRemaining = 15;
    this.watResponses = {};

    if (this.watInterval) clearInterval(this.watInterval);
    this.render();

    this.watInterval = setInterval(() => {
      this.watTimeRemaining--;
      const timerElem = document.getElementById("wat-word-timer");
      if (timerElem) timerElem.textContent = `${this.watTimeRemaining}s`;

      if (this.watTimeRemaining <= 0) {
        // Save typed response if any
        const inputElem = document.getElementById("wat-input");
        if (inputElem) {
          this.watResponses[this.watCurrentWordIndex] = inputElem.value;
          inputElem.value = "";
        }

        const words = window.SSB_DATA.watWords || [];
        if (this.watCurrentWordIndex < words.length - 1) {
          this.watCurrentWordIndex++;
          this.watTimeRemaining = 15;
          this.renderWatActiveWord();
        } else {
          clearInterval(this.watInterval);
          this.watState = "finished";
          this.render();
        }
      }
    }, 1000);
  },

  renderWatActiveWord() {
    const wordElem = document.getElementById("wat-active-word");
    const countElem = document.getElementById("wat-word-count");
    const words = window.SSB_DATA.watWords || [];
    if (wordElem) wordElem.textContent = words[this.watCurrentWordIndex];
    if (countElem) countElem.textContent = `Word ${this.watCurrentWordIndex + 1} of ${words.length}`;
  },

  stopWatTest() {
    if (this.watInterval) clearInterval(this.watInterval);
    this.watState = "idle";
    this.render();
  },

  // --- LECTURETTE GENERATOR LOGIC ---
  generateLecturette() {
    const categories = window.SSB_DATA.lecturetteTopics || [];
    const chosen = [];
    categories.forEach(cat => {
      const randomTopic = cat.topics[Math.floor(Math.random() * cat.topics.length)];
      chosen.push({ category: cat.category, topic: randomTopic });
    });
    this.lecturetteSelected = chosen;
    this.lecturetteTime = 180; // 3 mins
    if (this.lecturetteInterval) clearInterval(this.lecturetteInterval);
    this.render();
  },

  startLecturetteTimer() {
    if (this.lecturetteInterval) clearInterval(this.lecturetteInterval);
    this.lecturetteInterval = setInterval(() => {
      this.lecturetteTime--;
      const el = document.getElementById("lecturette-timer-digits");
      if (el) {
        const m = Math.floor(this.lecturetteTime / 60);
        const s = this.lecturetteTime % 60;
        el.textContent = `${m}:${String(s).padStart(2, '0')}`;
      }
      if (this.lecturetteTime <= 0) {
        clearInterval(this.lecturetteInterval);
        alert("Time Up! 3-Minute Lecturette speech concluded.");
      }
    }, 1000);
  },

  render() {
    const container = document.getElementById("ssb-view");
    if (!container) return;

    container.innerHTML = `
      <div class="glass-card p-6 mb-6 camo-border-top">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2 mb-1">
              <span class="badge-gold">Services Selection Board</span>
              <span class="badge-olive">Stage 1 & Stage 2 Testing</span>
            </div>
            <h1 class="text-2xl md:text-3xl font-tactical font-bold text-white">
              SSB Board Room & 15 OLQs
            </h1>
            <p class="text-xs text-gray-400">Psychology simulators (PPDT, TAT, WAT, SRT), 15 OLQ self-evaluator, and GTO Lecturette.</p>
          </div>
        </div>

        <!-- Section Navigation Tabs -->
        <div class="flex border-b border-slate-800 mt-6 gap-6 overflow-x-auto">
          <button onclick="SSBPrepModule.setTab('olqs')" class="pb-3 text-sm font-semibold transition-all whitespace-nowrap ${
            this.currentTab === 'olqs' ? 'text-amber-400 border-b-2 border-amber-400' : 'text-gray-400 hover:text-gray-200'
          }">
            🎖️ 15 OLQs & Self-Audit
          </button>
          <button onclick="SSBPrepModule.setTab('ppdt')" class="pb-3 text-sm font-semibold transition-all whitespace-nowrap ${
            this.currentTab === 'ppdt' ? 'text-amber-400 border-b-2 border-amber-400' : 'text-gray-400 hover:text-gray-200'
          }">
            🖼️ PPDT Screening Simulator
          </button>
          <button onclick="SSBPrepModule.setTab('wat')" class="pb-3 text-sm font-semibold transition-all whitespace-nowrap ${
            this.currentTab === 'wat' ? 'text-amber-400 border-b-2 border-amber-400' : 'text-gray-400 hover:text-gray-200'
          }">
            ⚡ WAT 60-Word Rapid Drill
          </button>
          <button onclick="SSBPrepModule.setTab('srt')" class="pb-3 text-sm font-semibold transition-all whitespace-nowrap ${
            this.currentTab === 'srt' ? 'text-amber-400 border-b-2 border-amber-400' : 'text-gray-400 hover:text-gray-200'
          }">
            🚨 SRT Tactical Reactions
          </button>
          <button onclick="SSBPrepModule.setTab('lecturette')" class="pb-3 text-sm font-semibold transition-all whitespace-nowrap ${
            this.currentTab === 'lecturette' ? 'text-amber-400 border-b-2 border-amber-400' : 'text-gray-400 hover:text-gray-200'
          }">
            🎙️ GTO Lecturette Generator
          </button>
        </div>
      </div>

      <!-- Main Content Stage -->
      <div id="ssb-tab-content">
        ${this.renderCurrentTab()}
      </div>
    `;
  },

  renderCurrentTab() {
    if (this.currentTab === "olqs") {
      return this.renderOlqs();
    } else if (this.currentTab === "ppdt") {
      return this.renderPpdt();
    } else if (this.currentTab === "wat") {
      return this.renderWat();
    } else if (this.currentTab === "srt") {
      return this.renderSrt();
    } else {
      return this.renderLecturette();
    }
  },

  renderOlqs() {
    const olqFactors = window.SSB_DATA.olqs || [];
    const ratings = JSON.parse(localStorage.getItem("dph_olq_ratings") || "{}");

    return `
      <div class="space-y-6">
        <div class="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-gray-300 flex items-start gap-3">
          <span class="text-2xl">📋</span>
          <div>
            <h4 class="font-tactical font-bold text-amber-400 text-sm">Understanding Officer Like Qualities (OLQs)</h4>
            <p class="mt-1 leading-relaxed">
              The SSB tests you across 3 independent techniques: The Interviewing Officer (Manasa), the Psychologist (Vacha), and the GTO (Karmana). All 15 qualities below must be manifested consistently across thoughts, words, and deeds. Rate yourself honestly to identify areas requiring conscious development.
            </p>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          ${olqFactors.map(factor => `
            <div class="glass-card p-6">
              <h3 class="text-base font-tactical font-bold text-amber-400 mb-4 pb-2 border-b border-slate-800">
                ${factor.factor}
              </h3>

              <div class="space-y-4">
                ${factor.qualities.map(q => {
                  const currentRating = ratings[q.name] || 0;
                  return `
                    <div class="p-3.5 rounded-lg bg-slate-900/60 border border-slate-800">
                      <div class="flex items-center justify-between mb-1">
                        <span class="text-sm font-semibold text-white">${q.name}</span>
                        <!-- 5 Star Rating Controls -->
                        <div class="flex gap-1">
                          ${[1, 2, 3, 4, 5].map(star => `
                            <button onclick="SSBPrepModule.saveOlqRating('${q.name}', ${star})" class="text-base ${
                              star <= currentRating ? 'text-amber-400' : 'text-gray-600 hover:text-amber-300'
                            }">★</button>
                          `).join("")}
                        </div>
                      </div>
                      <p class="text-xs text-gray-400 leading-relaxed mb-2">${q.desc}</p>
                      <div class="text-[11px] text-emerald-400/90 bg-emerald-950/20 p-2 rounded border border-emerald-900/30">
                        <strong>Daily Habit to Cultivate:</strong> ${q.howToDevelop}
                      </div>
                    </div>
                  `;
                }).join("")}
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  },

  renderPpdt() {
    if (this.ppdtState === "idle") {
      return `
        <div class="glass-card p-8 text-center max-w-xl mx-auto">
          <div class="w-16 h-16 mx-auto mb-4 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-3xl">
            🖼️
          </div>
          <span class="badge-gold mb-2">Stage 1 Screening</span>
          <h2 class="text-2xl font-tactical font-bold text-white mb-2">Picture Perception & Description Test (PPDT)</h2>
          <p class="text-xs text-gray-400 mb-6 leading-relaxed">
            In actual SSB screening, you are shown a hazy picture for exactly 30 seconds. You then have 1 minute to fill the character box (Age, Sex, Mood) and 4 minutes to write an action-oriented story containing Past, Present, and Future.
          </p>

          <button onclick="SSBPrepModule.startPpdtSimulation()" class="btn-tactical px-8 py-3 text-sm">
            ▶ Begin 30-Sec Observation Drill
          </button>
        </div>
      `;
    } else if (this.ppdtState === "observing") {
      return `
        <div class="glass-card p-6 max-w-2xl mx-auto text-center">
          <div class="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
            <span class="badge-red">Observation Mode</span>
            <span id="ppdt-timer" class="text-2xl font-mono font-bold text-amber-400">${this.ppdtTimeRemaining}s</span>
          </div>

          <!-- Ambiguous Tactical Scene Box -->
          <div class="p-8 rounded-xl bg-slate-950 border-2 border-dashed border-amber-500/40 min-h-[260px] flex flex-col justify-center items-center">
            <span class="text-xs font-mono text-amber-400 uppercase tracking-widest block mb-2">[SCENE PROMPT]</span>
            <h3 class="text-xl font-tactical font-bold text-white mb-3">${this.activePpdtPrompt.title}</h3>
            <p class="text-sm text-gray-300 max-w-lg leading-relaxed">${this.activePpdtPrompt.description}</p>
          </div>

          <p class="text-xs text-gray-400 mt-4 italic">Identify: Number of characters, their age, gender, mood, and what led to this situation.</p>
        </div>
      `;
    } else if (this.ppdtState === "writing") {
      return `
        <div class="glass-card p-6 max-w-3xl mx-auto">
          <div class="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
            <div>
              <span class="badge-olive">Writing Phase (4 Minutes)</span>
              <h3 class="text-base font-tactical font-bold text-white mt-1">Write Story: ${this.activePpdtPrompt.title}</h3>
            </div>
            <span id="ppdt-timer" class="text-2xl font-mono font-bold text-amber-400">04:00</span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
            <div>
              <label class="block text-[11px] font-mono uppercase text-gray-400 mb-1">Central Hero & Age</label>
              <input type="text" placeholder="e.g. Ramesh, 22 yrs" class="w-full bg-slate-900 border border-slate-700 rounded p-2 text-xs text-white" />
            </div>
            <div>
              <label class="block text-[11px] font-mono uppercase text-gray-400 mb-1">Sex & Mood</label>
              <input type="text" placeholder="e.g. Male, Positive (+)" class="w-full bg-slate-900 border border-slate-700 rounded p-2 text-xs text-white" />
            </div>
            <div>
              <label class="block text-[11px] font-mono uppercase text-gray-400 mb-1">Action of Story</label>
              <input type="text" placeholder="e.g. Canal breach repair" class="w-full bg-slate-900 border border-slate-700 rounded p-2 text-xs text-white" />
            </div>
          </div>

          <div class="mb-4">
            <label class="block text-[11px] font-mono uppercase text-gray-400 mb-1">Story Narrative (Past -> Present Action -> Logical Resolution)</label>
            <textarea rows="7" placeholder="Write your story here under strict timer..." class="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-xs text-white leading-relaxed"></textarea>
          </div>

          <div class="flex justify-between items-center">
            <button onclick="SSBPrepModule.resetPpdt()" class="text-xs font-mono text-gray-400 hover:text-white">Cancel</button>
            <button onclick="SSBPrepModule.ppdtState = 'finished'; SSBPrepModule.render();" class="btn-tactical text-xs px-5 py-2">
              Finish Early & Review Strategy
            </button>
          </div>
        </div>
      `;
    } else {
      return `
        <div class="glass-card p-6 max-w-2xl mx-auto">
          <div class="text-center mb-6">
            <span class="badge-olive">PPDT Drill Concluded</span>
            <h3 class="text-xl font-tactical font-bold text-white mt-1">Officer Debrief & Golden Rules</h3>
          </div>

          <div class="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-3 text-xs text-gray-300 mb-6">
            <p>• <strong>Realistic Hero:</strong> Ensure your hero is an ordinary civilian/cadet who solves problems through practical effort, not a superhuman with magical solutions.</p>
            <p>• <strong>Positive & Constructive:</strong> Avoid introducing murders, suicides, or accidents unless blatantly depicted.</p>
            <p>• <strong>Narrative Structure:</strong> 15% what led to the situation, 70% current concrete steps taken by the group, 15% positive social outcome.</p>
          </div>

          <div class="text-center">
            <button onclick="SSBPrepModule.resetPpdt()" class="btn-tactical text-xs">
              🔄 Practice Next Picture
            </button>
          </div>
        </div>
      `;
    }
  },

  renderWat() {
    const words = window.SSB_DATA.watWords || [];

    if (this.watState === "idle") {
      return `
        <div class="glass-card p-8 text-center max-w-xl mx-auto">
          <div class="w-16 h-16 mx-auto mb-4 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-3xl">
            ⚡
          </div>
          <span class="badge-gold mb-2">Psychology Test (Stage 2)</span>
          <h2 class="text-2xl font-tactical font-bold text-white mb-2">Word Association Test (WAT)</h2>
          <p class="text-xs text-gray-400 mb-6 leading-relaxed">
            60 words will be projected sequentially on screen. Each word stays for exactly <strong>15 seconds</strong>. Write the first spontaneous thought or meaningful idea that reflects your subconscious personality.
          </p>

          <button onclick="SSBPrepModule.startWatTest()" class="btn-tactical px-8 py-3 text-sm">
            ▶ Launch 60-Word Rapid Drill
          </button>
        </div>
      `;
    } else if (this.watState === "running") {
      const currentWord = words[this.watCurrentWordIndex];
      return `
        <div class="glass-card p-8 max-w-xl mx-auto text-center camo-border-top">
          <div class="flex items-center justify-between pb-3 border-b border-slate-800 mb-6">
            <span id="wat-word-count" class="badge-gold text-xs">Word ${this.watCurrentWordIndex + 1} of ${words.length}</span>
            <span id="wat-word-timer" class="text-2xl font-mono font-bold text-red-400">${this.watTimeRemaining}s</span>
          </div>

          <!-- Active Word Display -->
          <div class="my-8">
            <span class="text-[11px] font-mono text-gray-400 uppercase tracking-widest block mb-2">SSB PSYCH WORD</span>
            <h2 id="wat-active-word" class="text-4xl md:text-5xl font-tactical font-bold text-amber-400 tracking-wider">
              ${currentWord}
            </h2>
          </div>

          <!-- Input field for typing sentence -->
          <div class="mt-6 mb-4">
            <input type="text" id="wat-input" placeholder="Type first officer response before timer hits 0s..." autofocus class="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500" />
          </div>

          <div class="flex justify-between items-center text-xs text-gray-500">
            <span>Word auto-advances every 15s</span>
            <button onclick="SSBPrepModule.stopWatTest()" class="text-red-400 hover:text-red-300">Stop Drill</button>
          </div>
        </div>
      `;
    } else {
      return `
        <div class="glass-card p-6 max-w-2xl mx-auto">
          <div class="text-center mb-6">
            <span class="badge-olive">WAT Drill Completed</span>
            <h3 class="text-xl font-tactical font-bold text-white mt-1">Review Your Responses & Officer Benchmarks</h3>
          </div>

          <div class="space-y-3 max-h-96 overflow-y-auto mb-6 p-1">
            ${words.slice(0, Math.max(1, Object.keys(this.watResponses).length)).map((w, idx) => `
              <div class="p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs">
                <span class="text-amber-400 font-bold uppercase">${idx + 1}. ${w}</span>
                <p class="text-white mt-1">Your Association: <span class="italic text-gray-300">${this.watResponses[idx] || '(Handwritten / blank)'}</span></p>
                ${window.SSB_DATA.sampleWatResponses[w] ? `
                  <p class="text-emerald-400 text-[11px] mt-1">Sample Officer Thought: ${window.SSB_DATA.sampleWatResponses[w]}</p>
                ` : ''}
              </div>
            `).join("")}
          </div>

          <div class="text-center">
            <button onclick="SSBPrepModule.watState = 'idle'; SSBPrepModule.render();" class="btn-tactical text-xs">
              🔄 Take Another WAT Session
            </button>
          </div>
        </div>
      `;
    }
  },

  renderSrt() {
    const srtList = window.SSB_DATA.srtScenarios || [];
    return `
      <div class="space-y-4 max-w-3xl mx-auto">
        <div class="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-gray-300">
          <strong class="text-amber-400">SRT Golden Strategy:</strong> Complete 60 situations in 30 minutes (30 seconds per situation!). Write telegram-style, action-oriented, complete reactions without evading the crisis.
        </div>

        ${srtList.map(s => `
          <div class="glass-card p-5">
            <div class="flex items-center justify-between mb-2">
              <span class="badge-gold text-[10px]">Situation ${s.id}</span>
            </div>
            <p class="text-sm font-medium text-white mb-3 leading-relaxed">${s.situation}</p>

            <details class="cursor-pointer">
              <summary class="text-xs text-amber-400 hover:text-amber-300 font-mono">
                👁️ Reveal Recommended Officer Reaction
              </summary>
              <div class="mt-3 p-3 rounded-lg bg-emerald-950/20 border border-emerald-800/40 text-xs text-emerald-300 leading-relaxed">
                ${s.sampleReaction}
              </div>
            </details>
          </div>
        `).join("")}
      </div>
    `;
  },

  renderLecturette() {
    return `
      <div class="glass-card p-6 max-w-2xl mx-auto text-center">
        <span class="badge-gold mb-2">GTO Technique</span>
        <h2 class="text-xl font-tactical font-bold text-white mb-2">Lecturette Topic Card Generator</h2>
        <p class="text-xs text-gray-400 mb-6">
          In GTO Lecturette, the candidate picks a card with 4 topics, gets 3 minutes to prepare, and must deliver a 3-minute structured speech without notes.
        </p>

        <button onclick="SSBPrepModule.generateLecturette()" class="btn-tactical text-xs px-6 py-2.5 mb-6">
          🎲 Draw 4 Random Lecturette Topics
        </button>

        ${this.lecturetteSelected.length > 0 ? `
          <div class="text-left space-y-3 mb-6">
            ${this.lecturetteSelected.map((item, idx) => `
              <div class="p-3.5 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-between">
                <div>
                  <span class="text-[10px] font-mono text-amber-400 uppercase">${item.category} (Topic ${idx + 1})</span>
                  <h4 class="text-sm font-bold text-white mt-0.5">${item.topic}</h4>
                </div>
                <span class="badge-olive text-[10px]">Select</span>
              </div>
            `).join("")}
          </div>

          <div class="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center">
            <span class="text-xs font-mono text-gray-400 block uppercase mb-1">Speech Delivery Timer</span>
            <div id="lecturette-timer-digits" class="text-4xl font-mono font-bold text-amber-400 mb-3">03:00</div>
            <button onclick="SSBPrepModule.startLecturetteTimer()" class="btn-olive text-xs px-6 py-2">
              ▶ Start 3-Min Speech Timer
            </button>
          </div>
        ` : ''}
      </div>
    `;
  }
};
