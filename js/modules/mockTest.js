// CBT Mock Test Simulator Module
window.MockTestModule = {
  questions: [],
  currentIndex: 0,
  userAnswers: {}, // index -> optionIndex
  markedForReview: {}, // index -> boolean
  timeRemaining: 900, // 15 mins (900s) default for mini-mock
  timerInterval: null,
  isTestActive: false,
  isTestCompleted: false,
  selectedSubject: "all",
  markPerCorrect: 2.5,
  penaltyPerWrong: 0.83,

  init() {
    this.render();
  },

  startTest(subject = "all", durationMinutes = 15) {
    let pool = window.DEFENCE_QUESTIONS || [];
    if (subject !== "all") {
      pool = pool.filter(q => q.subject.toLowerCase().includes(subject.toLowerCase()));
    }

    // Shuffle questions
    this.questions = [...pool].sort(() => 0.5 - Math.random());
    if (this.questions.length === 0) {
      alert("No questions available for this subject filter.");
      return;
    }

    this.currentIndex = 0;
    this.userAnswers = {};
    this.markedForReview = {};
    this.timeRemaining = durationMinutes * 60;
    this.isTestActive = true;
    this.isTestCompleted = false;
    this.selectedSubject = subject;

    if (this.timerInterval) clearInterval(this.timerInterval);
    this.timerInterval = setInterval(() => {
      this.timeRemaining--;
      this.updateTimerDisplay();
      if (this.timeRemaining <= 0) {
        clearInterval(this.timerInterval);
        this.submitTest(true);
      }
    }, 1000);

    this.renderTestInterface();
  },

  updateTimerDisplay() {
    const timerElem = document.getElementById("mock-timer-display");
    if (!timerElem) return;

    const m = Math.floor(this.timeRemaining / 60);
    const s = this.timeRemaining % 60;
    const formatted = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    timerElem.textContent = formatted;

    if (this.timeRemaining < 120) {
      timerElem.className = "text-xl font-mono font-bold text-red-500 animate-pulse";
    }
  },

  selectOption(optIndex) {
    this.userAnswers[this.currentIndex] = optIndex;
    this.renderCurrentQuestion();
    this.renderQuestionPalette();
  },

  clearOption() {
    delete this.userAnswers[this.currentIndex];
    this.renderCurrentQuestion();
    this.renderQuestionPalette();
  },

  toggleMarkForReview() {
    this.markedForReview[this.currentIndex] = !this.markedForReview[this.currentIndex];
    this.renderCurrentQuestion();
    this.renderQuestionPalette();
  },

  nextQuestion() {
    if (this.currentIndex < this.questions.length - 1) {
      this.currentIndex++;
      this.renderCurrentQuestion();
      this.renderQuestionPalette();
    }
  },

  prevQuestion() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.renderCurrentQuestion();
      this.renderQuestionPalette();
    }
  },

  jumpToQuestion(index) {
    this.currentIndex = index;
    this.renderCurrentQuestion();
    this.renderQuestionPalette();
  },

  confirmSubmit() {
    const total = this.questions.length;
    const answered = Object.keys(this.userAnswers).length;
    const unanswered = total - answered;

    if (confirm(`Are you ready to submit your exam?\n\n• Answered: ${answered}\n• Unanswered: ${unanswered}\n\nClick OK to finish and view your scorecard.`)) {
      this.submitTest(false);
    }
  },

  submitTest(isAuto = false) {
    if (this.timerInterval) clearInterval(this.timerInterval);
    this.isTestActive = false;
    this.isTestCompleted = true;

    // Calculate score
    let correctCount = 0;
    let incorrectCount = 0;

    this.questions.forEach((q, idx) => {
      const ans = this.userAnswers[idx];
      if (ans !== undefined) {
        if (ans === q.correct) {
          correctCount++;
        } else {
          incorrectCount++;
        }
      }
    });

    const unattemptedCount = this.questions.length - (correctCount + incorrectCount);
    const positiveMarks = correctCount * this.markPerCorrect;
    const negativeMarks = incorrectCount * this.penaltyPerWrong;
    const netScore = Math.max(0, positiveMarks - negativeMarks).toFixed(2);
    const maxMarks = (this.questions.length * this.markPerCorrect).toFixed(2);
    const accuracy = (correctCount + incorrectCount > 0)
      ? Math.round((correctCount / (correctCount + incorrectCount)) * 100)
      : 0;

    // Save to localStorage
    const history = JSON.parse(localStorage.getItem("dph_test_history") || "[]");
    const testResult = {
      id: Date.now(),
      date: new Date().toLocaleDateString('en-GB'),
      subject: this.selectedSubject,
      score: netScore,
      maxMarks,
      accuracy,
      correctCount,
      incorrectCount,
      unattemptedCount
    };
    history.unshift(testResult);
    localStorage.setItem("dph_test_history", JSON.stringify(history));

    this.renderScorecard(testResult);
  },

  renderScorecard(result) {
    const container = document.getElementById("mock-test-view");
    if (!container) return;

    container.innerHTML = `
      <div class="glass-card p-6 mb-6 camo-border-top">
        <div class="text-center max-w-xl mx-auto">
          <div class="w-16 h-16 mx-auto mb-3 rounded-full bg-amber-500/20 border border-amber-500 flex items-center justify-center text-3xl">
            🎖️
          </div>
          <span class="badge-gold">Examination Debrief</span>
          <h2 class="text-2xl md:text-3xl font-tactical font-bold text-white mt-2">
            Performance Scorecard
          </h2>
          <p class="text-xs text-gray-400 mt-1">Detailed analysis of your written simulator accuracy</p>

          <!-- Score Highlight Card -->
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4 my-6">
            <div class="p-4 rounded-xl bg-slate-900 border border-slate-700">
              <span class="text-[10px] font-mono uppercase text-gray-400 block">Net Marks</span>
              <span class="text-2xl font-bold font-mono text-amber-400">${result.score}</span>
              <span class="text-[10px] text-gray-500 block">/ ${result.maxMarks}</span>
            </div>

            <div class="p-4 rounded-xl bg-slate-900 border border-slate-700">
              <span class="text-[10px] font-mono uppercase text-gray-400 block">Accuracy</span>
              <span class="text-2xl font-bold font-mono ${result.accuracy >= 70 ? 'text-emerald-400' : 'text-amber-400'}">${result.accuracy}%</span>
              <span class="text-[10px] text-gray-500 block">Precision Rate</span>
            </div>

            <div class="p-4 rounded-xl bg-slate-900 border border-slate-700">
              <span class="text-[10px] font-mono uppercase text-gray-400 block">Correct</span>
              <span class="text-2xl font-bold font-mono text-emerald-400">${result.correctCount}</span>
              <span class="text-[10px] text-gray-500 block">Answers (+${(result.correctCount * this.markPerCorrect).toFixed(1)})</span>
            </div>

            <div class="p-4 rounded-xl bg-slate-900 border border-slate-700">
              <span class="text-[10px] font-mono uppercase text-gray-400 block">Penalty</span>
              <span class="text-2xl font-bold font-mono text-red-400">-${(result.incorrectCount * this.penaltyPerWrong).toFixed(1)}</span>
              <span class="text-[10px] text-gray-500 block">${result.incorrectCount} Incorrect</span>
            </div>
          </div>

          <!-- Buttons -->
          <div class="flex items-center justify-center gap-4">
            <button onclick="MockTestModule.render()" class="btn-tactical text-xs">
              🔄 Take Another Test
            </button>
            <button onclick="MockTestModule.scrollToExplanations()" class="btn-tactical-outline text-xs">
              📖 Review Answers & Explanations
            </button>
          </div>
        </div>
      </div>

      <!-- Detailed Question-by-Question Review -->
      <div id="explanations-section" class="glass-card p-6">
        <h3 class="text-xl font-tactical font-bold text-white mb-4 flex items-center gap-2">
          <span>📝</span> Comprehensive Solutions & Explanations
        </h3>

        <div class="space-y-6">
          ${this.questions.map((q, idx) => {
            const userAns = this.userAnswers[idx];
            const isCorrect = userAns === q.correct;
            const isUnattempted = userAns === undefined;

            return `
              <div class="p-4 rounded-xl border ${
                isUnattempted ? 'bg-slate-900/50 border-slate-800' :
                isCorrect ? 'bg-emerald-950/20 border-emerald-800/50' : 'bg-red-950/20 border-red-800/50'
              }">
                <div class="flex items-center justify-between mb-2">
                  <span class="text-xs font-mono font-bold ${
                    isCorrect ? 'text-emerald-400' : isUnattempted ? 'text-gray-400' : 'text-red-400'
                  }">
                    Q${idx + 1} • ${isCorrect ? 'CORRECT (+2.5)' : isUnattempted ? 'UNATTEMPTED (0)' : 'INCORRECT (-0.83)'}
                  </span>
                  <span class="badge-gold text-[10px]">${q.subject}</span>
                </div>

                <p class="text-sm font-medium text-white mb-3">${q.question}</p>

                <div class="space-y-2 mb-3">
                  ${q.options.map((opt, oIdx) => `
                    <div class="p-2.5 rounded text-xs border flex items-center justify-between ${
                      oIdx === q.correct ? 'bg-emerald-900/40 border-emerald-500 text-emerald-200 font-semibold' :
                      oIdx === userAns ? 'bg-red-900/40 border-red-500 text-red-200' :
                      'bg-slate-950 border-slate-800 text-gray-400'
                    }">
                      <span>${String.fromCharCode(65 + oIdx)}. ${opt}</span>
                      ${oIdx === q.correct ? '<span class="text-emerald-400 font-bold">✓ Correct Answer</span>' : ''}
                      ${oIdx === userAns && !isCorrect ? '<span class="text-red-400 font-bold">✗ Your Choice</span>' : ''}
                    </div>
                  `).join("")}
                </div>

                <div class="p-3 rounded bg-slate-900/90 border border-slate-800 text-xs text-gray-300">
                  <strong class="text-amber-400 font-mono">Explanation:</strong> ${q.explanation}
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;
  },

  scrollToExplanations() {
    const el = document.getElementById("explanations-section");
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  },

  renderTestInterface() {
    const container = document.getElementById("mock-test-view");
    if (!container) return;

    container.innerHTML = `
      <div class="glass-card p-4 mb-4 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <span class="w-3 h-3 rounded-full bg-red-500 animate-ping"></span>
          <div>
            <h2 class="text-base font-tactical font-bold text-white uppercase">CBT Mini-Mock Simulator</h2>
            <span class="text-[11px] text-gray-400">Total Questions: ${this.questions.length} | Subject: ${this.selectedSubject.toUpperCase()}</span>
          </div>
        </div>

        <div class="flex items-center gap-4">
          <div class="text-right">
            <span class="text-[10px] font-mono text-gray-400 block uppercase">Time Left</span>
            <span id="mock-timer-display" class="text-xl font-mono font-bold text-amber-400">15:00</span>
          </div>

          <button onclick="MockTestModule.confirmSubmit()" class="btn-tactical text-xs px-4 py-2">
            Submit Exam
          </button>
        </div>
      </div>

      <!-- Main Test Body -->
      <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <!-- Question Screen (3 cols) -->
        <div class="lg:col-span-3">
          <div id="mock-question-container">
            <!-- Injected by renderCurrentQuestion -->
          </div>
        </div>

        <!-- Question Palette (1 col) -->
        <div class="glass-card p-4">
          <h3 class="text-xs font-mono uppercase font-bold text-gray-400 mb-3">Question Palette</h3>
          <div id="mock-palette-container" class="grid grid-cols-5 gap-2 max-h-72 overflow-y-auto p-1">
            <!-- Injected by renderQuestionPalette -->
          </div>

          <div class="mt-4 pt-4 border-t border-slate-800 text-[11px] space-y-1.5 text-gray-400">
            <div class="flex items-center gap-2">
              <span class="w-3 h-3 rounded bg-emerald-600"></span> Answered
            </div>
            <div class="flex items-center gap-2">
              <span class="w-3 h-3 rounded bg-amber-500"></span> Marked for Review
            </div>
            <div class="flex items-center gap-2">
              <span class="w-3 h-3 rounded bg-slate-800 border border-slate-700"></span> Unvisited / Skipped
            </div>
          </div>
        </div>
      </div>
    `;

    this.renderCurrentQuestion();
    this.renderQuestionPalette();
  },

  renderCurrentQuestion() {
    const container = document.getElementById("mock-question-container");
    if (!container) return;

    const q = this.questions[this.currentIndex];
    const userAns = this.userAnswers[this.currentIndex];
    const isMarked = !!this.markedForReview[this.currentIndex];

    container.innerHTML = `
      <div class="glass-card p-6">
        <div class="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
          <span class="text-xs font-mono text-amber-400 font-bold uppercase">
            Question ${this.currentIndex + 1} of ${this.questions.length}
          </span>
          <span class="badge-olive text-[11px]">${q.subject}</span>
        </div>

        <!-- Question Text -->
        <h3 class="text-base md:text-lg font-medium text-white mb-6 leading-relaxed">
          ${q.question}
        </h3>

        <!-- Options List -->
        <div class="space-y-3 mb-6">
          ${q.options.map((opt, idx) => {
            const isSelected = userAns === idx;
            return `
              <div onclick="MockTestModule.selectOption(${idx})" class="p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                isSelected ? 'bg-amber-500/20 border-amber-500 text-white font-medium shadow-md' : 'bg-slate-900/60 border-slate-800 text-gray-300 hover:border-slate-700 hover:bg-slate-900'
              }">
                <div class="flex items-center gap-3">
                  <span class="w-6 h-6 rounded-full flex items-center justify-center font-mono text-xs ${
                    isSelected ? 'bg-amber-500 text-slate-900 font-bold' : 'bg-slate-800 text-gray-400'
                  }">
                    ${String.fromCharCode(65 + idx)}
                  </span>
                  <span class="text-sm">${opt}</span>
                </div>
                ${isSelected ? '<span class="text-amber-400 text-xs font-mono font-bold">SELECTED</span>' : ''}
              </div>
            `;
          }).join("")}
        </div>

        <!-- Action Controls -->
        <div class="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
          <div class="flex items-center gap-2">
            <button onclick="MockTestModule.toggleMarkForReview()" class="px-3 py-1.5 rounded-lg text-xs font-mono border ${
              isMarked ? 'bg-amber-500 text-slate-900 font-bold' : 'bg-slate-900 text-amber-400 border-amber-500/50 hover:bg-amber-500/10'
            }">
              🏷️ ${isMarked ? 'Marked for Review' : 'Mark for Review'}
            </button>
            <button onclick="MockTestModule.clearOption()" class="px-3 py-1.5 rounded-lg text-xs font-mono text-gray-400 hover:text-white bg-slate-900 border border-slate-800">
              Clear Response
            </button>
          </div>

          <div class="flex items-center gap-2">
            <button onclick="MockTestModule.prevQuestion()" ${this.currentIndex === 0 ? 'disabled' : ''} class="btn-olive text-xs px-4 py-2 disabled:opacity-40">
              ← Previous
            </button>
            <button onclick="MockTestModule.nextQuestion()" ${this.currentIndex === this.questions.length - 1 ? 'disabled' : ''} class="btn-tactical text-xs px-5 py-2 disabled:opacity-40">
              Next →
            </button>
          </div>
        </div>
      </div>
    `;
  },

  renderQuestionPalette() {
    const container = document.getElementById("mock-palette-container");
    if (!container) return;

    container.innerHTML = this.questions.map((_, idx) => {
      const isAnswered = this.userAnswers[idx] !== undefined;
      const isMarked = !!this.markedForReview[idx];
      const isCurrent = this.currentIndex === idx;

      let btnClass = "bg-slate-900 border-slate-800 text-gray-400";
      if (isMarked) {
        btnClass = "bg-amber-500 text-slate-900 font-bold shadow";
      } else if (isAnswered) {
        btnClass = "bg-emerald-600 text-white font-bold";
      }

      if (isCurrent) {
        btnClass += " ring-2 ring-amber-400 ring-offset-2 ring-offset-slate-900";
      }

      return `
        <button onclick="MockTestModule.jumpToQuestion(${idx})" class="w-8 h-8 rounded text-xs font-mono flex items-center justify-center border transition-all ${btnClass}">
          ${idx + 1}
        </button>
      `;
    }).join("");
  },

  render() {
    const container = document.getElementById("mock-test-view");
    if (!container) return;

    const history = JSON.parse(localStorage.getItem("dph_test_history") || "[]");

    container.innerHTML = `
      <div class="glass-card p-6 mb-6 camo-border-top">
        <div class="flex items-center justify-between">
          <div>
            <span class="badge-gold">Examination Proving Grounds</span>
            <h1 class="text-2xl md:text-3xl font-tactical font-bold text-white mt-1">
              CBT Mock Test Simulator
            </h1>
            <p class="text-xs text-gray-400">Timed battle tests with negative marking deduction conforming to official UPSC/AFCAT rules.</p>
          </div>
        </div>

        <!-- Launch Options -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          <div class="p-5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/50 transition-all flex flex-col justify-between">
            <div>
              <h3 class="text-base font-tactical font-bold text-amber-400 mb-1">🎯 Comprehensive All-Subject Mock</h3>
              <p class="text-xs text-gray-400 mb-4">Mixed battle test covering Mathematics, English, Defence GK, Polity, and Reasoning.</p>
            </div>
            <div>
              <div class="flex items-center justify-between text-xs text-gray-400 mb-3 font-mono">
                <span>Time: 15 Mins</span>
                <span>Negative: -0.83</span>
              </div>
              <button onclick="MockTestModule.startTest('all', 15)" class="btn-tactical text-xs w-full py-2.5">
                Launch Full Mock
              </button>
            </div>
          </div>

          <div class="p-5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/50 transition-all flex flex-col justify-between">
            <div>
              <h3 class="text-base font-tactical font-bold text-amber-400 mb-1">📐 Mathematics & Quantitative Drill</h3>
              <p class="text-xs text-gray-400 mb-4">Focus exclusively on high-speed Calculus, Trigonometry, Matrices, and Arithmetic.</p>
            </div>
            <div>
              <div class="flex items-center justify-between text-xs text-gray-400 mb-3 font-mono">
                <span>Time: 10 Mins</span>
                <span>Paper 1 / CDS Elementary</span>
              </div>
              <button onclick="MockTestModule.startTest('mathematics', 10)" class="btn-olive text-xs w-full py-2.5">
                Start Maths Sprint
              </button>
            </div>
          </div>

          <div class="p-5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/50 transition-all flex flex-col justify-between">
            <div>
              <h3 class="text-base font-tactical font-bold text-amber-400 mb-1">📖 English Verbal & Grammar Drill</h3>
              <p class="text-xs text-gray-400 mb-4">Spotting errors, vocabulary, idioms, antonyms, and sentence structure accuracy.</p>
            </div>
            <div>
              <div class="flex items-center justify-between text-xs text-gray-400 mb-3 font-mono">
                <span>Time: 10 Mins</span>
                <span>Paper 1 / GAT English</span>
              </div>
              <button onclick="MockTestModule.startTest('english', 10)" class="btn-olive text-xs w-full py-2.5">
                Start English Sprint
              </button>
            </div>
          </div>

          <div class="p-5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/50 transition-all flex flex-col justify-between">
            <div>
              <h3 class="text-base font-tactical font-bold text-amber-400 mb-1">🛡️ Defence & General Knowledge Drill</h3>
              <p class="text-xs text-gray-400 mb-4">Rapid-fire questions on Military Missiles, War History, Indian Constitution, and Geography.</p>
            </div>
            <div>
              <div class="flex items-center justify-between text-xs text-gray-400 mb-3 font-mono">
                <span>Time: 10 Mins</span>
                <span>GAT Paper 2 / CDS GK</span>
              </div>
              <button onclick="MockTestModule.startTest('defence', 10)" class="btn-olive text-xs w-full py-2.5">
                Start Defence GK Sprint
              </button>
            </div>
          </div>

          <div class="p-5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/50 transition-all flex flex-col justify-between">
            <div>
              <h3 class="text-base font-tactical font-bold text-amber-400 mb-1">⚡ Military Aptitude & Reasoning Sprint</h3>
              <p class="text-xs text-gray-400 mb-4">OIR pattern completion, series, odd-one-out, and spatial military deduction.</p>
            </div>
            <div>
              <div class="flex items-center justify-between text-xs text-gray-400 mb-3 font-mono">
                <span>Time: 10 Mins</span>
                <span>AFCAT / SSB OIR</span>
              </div>
              <button onclick="MockTestModule.startTest('reasoning', 10)" class="btn-olive text-xs w-full py-2.5">
                Start Reasoning Sprint
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Past Exam History -->
      <div class="glass-card p-6">
        <h3 class="text-lg font-tactical font-bold text-white mb-4 flex items-center gap-2">
          <span>📜</span> Examination Record Book
        </h3>

        ${history.length === 0 ? `
          <div class="text-center py-8 text-gray-500 text-xs">
            No completed simulator exams recorded yet. Launch your first test above!
          </div>
        ` : `
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-slate-900 text-amber-400 font-mono uppercase border-b border-slate-800">
                <tr>
                  <th class="p-3">Date</th>
                  <th class="p-3">Module</th>
                  <th class="p-3">Score</th>
                  <th class="p-3">Accuracy</th>
                  <th class="p-3">Correct / Wrong</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-800">
                ${history.map(h => `
                  <tr class="hover:bg-slate-800/40">
                    <td class="p-3 text-gray-400 font-mono">${h.date || '-'}</td>
                    <td class="p-3 text-white font-semibold uppercase">${h.subject || 'All Subjects'}</td>
                    <td class="p-3 text-amber-400 font-mono font-bold">${h.score !== undefined ? h.score : 0} / ${h.maxMarks !== undefined ? h.maxMarks : 0}</td>
                    <td class="p-3 font-mono ${(h.accuracy || 0) >= 70 ? 'text-emerald-400' : 'text-amber-400'}">${h.accuracy !== undefined ? h.accuracy : 0}%</td>
                    <td class="p-3 font-mono text-gray-300">${h.correctCount || 0} ✓ / ${h.incorrectCount || 0} ✗</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        `}
      </div>
    `;
  }
};
