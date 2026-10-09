// Written Exam Prep & War Room Module
window.WrittenPrepModule = {
  currentExam: "nda",
  currentTab: "syllabus", // "syllabus", "cutoffs", "currentAffairs"

  init() {
    this.render();
  },

  setExam(examId) {
    this.currentExam = examId;
    this.render();
  },

  setTab(tabName) {
    this.currentTab = tabName;
    this.render();
  },

  toggleTopicCompleted(topicKey) {
    const saved = JSON.parse(localStorage.getItem("dph_topics_completed") || "{}");
    saved[topicKey] = !saved[topicKey];
    localStorage.setItem("dph_topics_completed", JSON.stringify(saved));
    this.render();
  },

  render() {
    const container = document.getElementById("written-view");
    if (!container) return;

    const exam = window.DEFENCE_EXAMS[this.currentExam] || window.DEFENCE_EXAMS.nda;
    const completedTopics = JSON.parse(localStorage.getItem("dph_topics_completed") || "{}");

    container.innerHTML = `
      <div class="glass-card p-6 mb-6 camo-border-top">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2 mb-1">
              <span class="badge-gold">Academic Warfare</span>
              <span class="badge-olive">${exam.conductingBody}</span>
            </div>
            <h1 class="text-2xl md:text-3xl font-tactical font-bold text-white">
              Written Exam War Room
            </h1>
            <p class="text-xs text-gray-400">Complete syllabus blueprints, subject weightage, previous cutoffs, and defence news.</p>
          </div>

          <!-- Exam Selection Tabs -->
          <div class="flex items-center gap-2 overflow-x-auto pb-1">
            <button onclick="WrittenPrepModule.setExam('nda')" class="px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold uppercase transition-all ${
              this.currentExam === 'nda' ? 'bg-amber-500 text-slate-900 shadow-md' : 'bg-slate-900 text-gray-400 border border-slate-700 hover:text-white'
            }">NDA</button>
            <button onclick="WrittenPrepModule.setExam('cds')" class="px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold uppercase transition-all ${
              this.currentExam === 'cds' ? 'bg-amber-500 text-slate-900 shadow-md' : 'bg-slate-900 text-gray-400 border border-slate-700 hover:text-white'
            }">CDS</button>
            <button onclick="WrittenPrepModule.setExam('afcat')" class="px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold uppercase transition-all ${
              this.currentExam === 'afcat' ? 'bg-amber-500 text-slate-900 shadow-md' : 'bg-slate-900 text-gray-400 border border-slate-700 hover:text-white'
            }">AFCAT</button>
            <button onclick="WrittenPrepModule.setExam('inet')" class="px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold uppercase transition-all ${
              this.currentExam === 'inet' ? 'bg-amber-500 text-slate-900 shadow-md' : 'bg-slate-900 text-gray-400 border border-slate-700 hover:text-white'
            }">INET / NAVY</button>
          </div>
        </div>

        <!-- Section Navigation Tabs -->
        <div class="flex border-b border-slate-800 mt-6 gap-6">
          <button onclick="WrittenPrepModule.setTab('syllabus')" class="pb-3 text-sm font-semibold transition-all relative ${
            this.currentTab === 'syllabus' ? 'text-amber-400 border-b-2 border-amber-400' : 'text-gray-400 hover:text-gray-200'
          }">
            📑 Syllabus & Topics Breakdown
          </button>
          <button onclick="WrittenPrepModule.setTab('cutoffs')" class="pb-3 text-sm font-semibold transition-all relative ${
            this.currentTab === 'cutoffs' ? 'text-amber-400 border-b-2 border-amber-400' : 'text-gray-400 hover:text-gray-200'
          }">
            📊 Cutoff Trends & Blueprint
          </button>
          <button onclick="WrittenPrepModule.setTab('currentAffairs')" class="pb-3 text-sm font-semibold transition-all relative ${
            this.currentTab === 'currentAffairs' ? 'text-amber-400 border-b-2 border-amber-400' : 'text-gray-400 hover:text-gray-200'
          }">
            📰 Defence Current Affairs Capsule
          </button>
        </div>
      </div>

      <!-- Tab Content Area -->
      <div id="written-tab-content">
        ${this.renderTabContent(exam, completedTopics)}
      </div>
    `;
  },

  renderTabContent(exam, completedTopics) {
    if (this.currentTab === "syllabus") {
      return this.renderSyllabus(exam, completedTopics);
    } else if (this.currentTab === "cutoffs") {
      return this.renderCutoffs(exam);
    } else {
      return this.renderCurrentAffairs();
    }
  },

  renderSyllabus(exam, completedTopics) {
    let papersHtml = "";

    if (exam.papers) {
      papersHtml = exam.papers.map(paper => `
        <div class="glass-card p-6 mb-6">
          <div class="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-slate-800 gap-2">
            <div>
              <h3 class="text-xl font-tactical font-bold text-white">${paper.name}</h3>
              <p class="text-xs text-amber-400 font-mono mt-0.5">
                Duration: ${paper.duration} | Marks: ${paper.marks} | Questions: ${paper.questions}
              </p>
            </div>
            <div class="text-xs text-gray-400 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800">
              Min Qualifying: <span class="text-emerald-400 font-semibold">${paper.qualifyingCutoff || 'Sectional Criteria Applies'}</span>
            </div>
          </div>

          <!-- Topics or Sections -->
          <div class="mt-4 space-y-3">
            ${paper.topics ? paper.topics.map(t => {
              const isObj = typeof t === 'object' && t !== null;
              const topicName = isObj ? (t.name || 'Core Topic') : t;
              const topicDesc = isObj ? (t.desc || 'High-frequency exam topic with regular question weightage.') : 'Fundamental syllabus topic with high scoring potential in written exam.';
              const topicWeight = isObj ? (t.weight || 'High Yield') : 'Core Syllabus';
              const topicKey = `${exam.id}_${paper.name}_${topicName}`;
              const isDone = !!completedTopics[topicKey];
              return `
                <div class="p-3.5 rounded-lg border transition-all ${isDone ? 'bg-emerald-950/20 border-emerald-800/40' : 'bg-slate-900/60 border-slate-800'}">
                  <div class="flex items-start justify-between gap-3">
                    <div class="flex items-start gap-3">
                      <input type="checkbox" ${isDone ? 'checked' : ''} onchange="WrittenPrepModule.toggleTopicCompleted('${topicKey}')" class="mt-1 w-4 h-4 rounded text-amber-500 focus:ring-0 bg-slate-800 border-slate-600 cursor-pointer" />
                      <div>
                        <span class="text-sm font-semibold text-white ${isDone ? 'line-through text-gray-400' : ''}">${topicName}</span>
                        <p class="text-xs text-gray-400 mt-1 leading-relaxed">${topicDesc}</p>
                      </div>
                    </div>
                    <span class="badge-gold whitespace-nowrap text-[11px]">${topicWeight}</span>
                  </div>
                </div>
              `;
            }).join("") : ""}

            ${paper.sections ? paper.sections.map(sec => `
              <div class="mt-4 p-4 rounded-lg bg-slate-900/80 border border-slate-800">
                <h4 class="text-sm font-tactical font-bold text-amber-300 mb-2">${sec.part}</h4>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
                  ${sec.topics.map(sub => `
                    <div class="text-xs text-gray-300 bg-slate-950/60 p-2.5 rounded border border-slate-800 flex items-center gap-2">
                      <span class="text-amber-500">▸</span>
                      <span>${sub}</span>
                    </div>
                  `).join("")}
                </div>
              </div>
            `).join("") : ""}
          </div>
        </div>
      `).join("");
    } else if (exam.sections) {
      papersHtml = `
        <div class="glass-card p-6 mb-6">
          <div class="pb-4 border-b border-slate-800">
            <h3 class="text-xl font-tactical font-bold text-white">${exam.title} Structure</h3>
            <p class="text-xs text-amber-400 font-mono mt-0.5">
              Duration: ${exam.duration} | Marks: ${exam.writtenMarks} | Questions: ${exam.questions}
            </p>
          </div>
          <div class="mt-4 space-y-4">
            ${exam.sections.map(sec => `
              <div class="p-4 rounded-lg bg-slate-900/80 border border-slate-800">
                <div class="flex items-center justify-between mb-2">
                  <h4 class="text-sm font-tactical font-bold text-amber-300">${sec.name}</h4>
                </div>
                <div class="flex flex-wrap gap-2">
                  ${sec.topics.map(t => `
                    <span class="text-xs bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800 text-gray-300">${t}</span>
                  `).join("")}
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }

    return `
      <div class="space-y-6">
        <!-- Strategic Exam Tip -->
        <div class="p-4 rounded-xl bg-gradient-to-r from-amber-950/30 to-slate-900 border border-amber-500/40 flex items-start gap-3">
          <span class="text-2xl">💡</span>
          <div>
            <h4 class="text-sm font-tactical font-bold text-amber-400 uppercase">Commanding Officer's Exam Tip</h4>
            <p class="text-xs text-gray-300 mt-1 leading-relaxed">${exam.examTip}</p>
          </div>
        </div>

        ${papersHtml}
      </div>
    `;
  },

  renderCutoffs(exam) {
    return `
      <div class="glass-card p-6">
        <h3 class="text-xl font-tactical font-bold text-white mb-2">Historical Cutoff Trends (${exam.title.split("(")[0].trim()})</h3>
        <p class="text-xs text-gray-400 mb-6">Previous year official cutoff benchmarks to gauge safe target score.</p>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm">
            <thead class="bg-slate-900/90 text-xs font-mono uppercase text-amber-400 border-b border-slate-700">
              <tr>
                <th class="p-3">Examination Cycle</th>
                ${exam.id === 'cds' ? `
                  <th class="p-3">IMA Cutoff</th>
                  <th class="p-3">INA Cutoff</th>
                  <th class="p-3">AFA Cutoff</th>
                  <th class="p-3">OTA Cutoff</th>
                ` : exam.id === 'nda' ? `
                  <th class="p-3">Written Cutoff (Out of 900)</th>
                  <th class="p-3">Final Cutoff (Out of 1800)</th>
                  <th class="p-3">Minimum Qualifying %</th>
                ` : `
                  <th class="p-3">Cutoff Marks (Out of 300)</th>
                  <th class="p-3">Recommended Safe Score</th>
                `}
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-800">
              ${exam.cutoffTrends.map(row => `
                <tr class="hover:bg-slate-800/40 transition-colors">
                  <td class="p-3 font-semibold text-white">${row.exam}</td>
                  ${exam.id === 'cds' ? `
                    <td class="p-3 font-mono text-emerald-400">${row.ima}</td>
                    <td class="p-3 font-mono text-blue-400">${row.ina}</td>
                    <td class="p-3 font-mono text-amber-400">${row.afa}</td>
                    <td class="p-3 font-mono text-purple-400">${row.ota}</td>
                  ` : exam.id === 'nda' ? `
                    <td class="p-3 font-mono text-amber-400 font-bold">${row.writtenCutoff}</td>
                    <td class="p-3 font-mono text-emerald-400 font-bold">${row.finalCutoff}</td>
                    <td class="p-3 text-xs text-gray-400">25% in each paper</td>
                  ` : `
                    <td class="p-3 font-mono text-amber-400 font-bold">${row.cutoff}</td>
                    <td class="p-3 font-mono text-emerald-400 font-semibold">170+ Marks</td>
                  `}
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>

        <div class="mt-6 p-4 rounded-lg bg-slate-900 border border-slate-800 text-xs text-gray-400 space-y-2">
          <p><strong class="text-amber-400">Tactical Strategy:</strong> Always aim for at least 25-30 marks above the expected cutoff to ensure a high merit list standing after the SSB interview.</p>
          <p><strong class="text-amber-400">Negative Marking Rule:</strong> ${exam.negativeMarking}</p>
        </div>
      </div>
    `;
  },

  renderCurrentAffairs() {
    const news = window.DEFENCE_NEWS || [];
    return `
      <div class="space-y-4">
        ${news.map(item => `
          <div class="glass-card p-6">
            <div class="flex items-center justify-between mb-2">
              <span class="badge-gold">${item.tag}</span>
              <span class="text-xs font-mono text-gray-500">${item.date}</span>
            </div>
            <h3 class="text-lg font-bold text-white mb-2">${item.title}</h3>
            <p class="text-sm text-gray-300 leading-relaxed mb-4">${item.summary}</p>

            <div class="bg-slate-900/80 p-4 rounded-lg border border-slate-800 mb-4">
              <span class="text-xs font-mono uppercase text-amber-400 font-bold block mb-2">Key Exam Takeaways:</span>
              <ul class="space-y-1.5 text-xs text-gray-300 list-disc list-inside">
                ${item.keyTakeaways.map(t => `<li>${t}</li>`).join("")}
              </ul>
            </div>

            <div class="p-3 rounded-lg bg-emerald-950/20 border border-emerald-800/50 text-xs text-emerald-300">
              <strong class="text-emerald-400">🎯 Expected Exam Question:</strong> ${item.expectedQuestion}
            </div>
          </div>
        `).join("")}
      </div>
    `;
  }
};
