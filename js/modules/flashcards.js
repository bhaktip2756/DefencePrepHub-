// Rapid Revision Flashcards Module
window.FlashcardsModule = {
  currentIndex: 0,
  isFlipped: false,
  activeCategory: "all",
  filteredCards: [],

  init() {
    this.filterCards("all");
    this.render();
  },

  filterCards(category) {
    this.activeCategory = category;
    const all = window.DEFENCE_FLASHCARDS || [];
    if (category === "all") {
      this.filteredCards = [...all];
    } else {
      this.filteredCards = all.filter(c => c.category === category);
    }
    this.currentIndex = 0;
    this.isFlipped = false;
  },

  setCategory(cat) {
    this.filterCards(cat);
    this.render();
  },

  toggleFlip() {
    this.isFlipped = !this.isFlipped;
    this.renderCard();
  },

  nextCard() {
    if (this.currentIndex < this.filteredCards.length - 1) {
      this.currentIndex++;
      this.isFlipped = false;
      this.renderCard();
    }
  },

  prevCard() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.isFlipped = false;
      this.renderCard();
    }
  },

  shuffle() {
    this.filteredCards.sort(() => 0.5 - Math.random());
    this.currentIndex = 0;
    this.isFlipped = false;
    this.render();
  },

  markMastery(cardId, mastered) {
    const saved = JSON.parse(localStorage.getItem("dph_flashcard_mastery") || "{}");
    saved[cardId] = mastered;
    localStorage.setItem("dph_flashcard_mastery", JSON.stringify(saved));
    this.nextCard();
    this.render();
  },

  render() {
    const container = document.getElementById("flashcards-view");
    if (!container) return;

    const allCards = window.DEFENCE_FLASHCARDS || [];
    const categories = ["all", ...new Set(allCards.map(c => c.category))];
    const mastery = JSON.parse(localStorage.getItem("dph_flashcard_mastery") || "{}");
    const masteredCount = Object.values(mastery).filter(v => v === true).length;
    const progressPercent = Math.round((masteredCount / Math.max(1, allCards.length)) * 100);

    container.innerHTML = `
      <div class="glass-card p-6 mb-6 camo-border-top">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span class="badge-gold">Rapid Tactical Recall</span>
            <h1 class="text-2xl md:text-3xl font-tactical font-bold text-white mt-1">
              High-Yield Revision Flashcards
            </h1>
            <p class="text-xs text-gray-400">Master high-frequency concepts, missiles, exercises, and formulas with spaced recall.</p>
          </div>

          <!-- Progress Widget -->
          <div class="bg-slate-900 border border-slate-700 rounded-xl p-3 min-w-[200px]">
            <div class="flex items-center justify-between text-xs mb-1">
              <span class="text-gray-400 font-mono">Mastery:</span>
              <span class="text-amber-400 font-mono font-bold">${masteredCount} / ${allCards.length} (${progressPercent}%)</span>
            </div>
            <div class="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
              <div class="bg-gradient-to-r from-amber-500 to-emerald-400 h-2 rounded-full transition-all duration-300" style="width: ${progressPercent}%"></div>
            </div>
          </div>
        </div>

        <!-- Category Filters -->
        <div class="flex items-center gap-2 overflow-x-auto pb-1 mt-6">
          ${categories.map(cat => `
            <button onclick="FlashcardsModule.setCategory('${cat}')" class="px-3.5 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap transition-all ${
              this.activeCategory === cat ? 'bg-amber-500 text-slate-900 font-bold shadow-md' : 'bg-slate-900 text-gray-400 border border-slate-700 hover:text-white'
            }">
              ${cat === 'all' ? 'All Decks' : cat}
            </button>
          `).join("")}
        </div>
      </div>

      <!-- Flashcard Interactive Stage -->
      <div class="max-w-xl mx-auto mb-6">
        <div id="flashcard-stage-container">
          <!-- Injected by renderCard -->
        </div>

        <!-- Action Controls -->
        <div class="flex items-center justify-between mt-4">
          <button onclick="FlashcardsModule.prevCard()" ${this.currentIndex === 0 ? 'disabled' : ''} class="btn-olive text-xs px-4 py-2 disabled:opacity-30">
            ← Previous
          </button>

          <button onclick="FlashcardsModule.shuffle()" class="px-3 py-2 text-xs font-mono bg-slate-900 border border-slate-700 rounded-lg text-gray-300 hover:text-white">
            🔀 Shuffle Deck
          </button>

          <button onclick="FlashcardsModule.nextCard()" ${this.currentIndex === this.filteredCards.length - 1 ? 'disabled' : ''} class="btn-olive text-xs px-4 py-2 disabled:opacity-30">
            Next →
          </button>
        </div>
      </div>
    `;

    this.renderCard();
  },

  renderCard() {
    const container = document.getElementById("flashcard-stage-container");
    if (!container) return;

    if (this.filteredCards.length === 0) {
      container.innerHTML = `<div class="p-8 text-center text-gray-500 text-sm">No flashcards found in this category.</div>`;
      return;
    }

    const card = this.filteredCards[this.currentIndex];
    const mastery = JSON.parse(localStorage.getItem("dph_flashcard_mastery") || "{}");
    const isMastered = !!mastery[card.id];

    container.innerHTML = `
      <div onclick="FlashcardsModule.toggleFlip()" class="perspective-1000 cursor-pointer min-h-[300px]">
        <div class="glass-card relative p-8 rounded-2xl border-2 ${
          isMastered ? 'border-emerald-500/50' : 'border-slate-700 hover:border-amber-500/60'
        } transition-all duration-300 shadow-2xl flex flex-col justify-between min-h-[300px]">
          
          <!-- Top Card Header -->
          <div class="flex items-center justify-between pb-3 border-b border-slate-800">
            <span class="badge-gold text-[10px]">${card.category}</span>
            <span class="text-xs font-mono text-gray-400">
              Card ${this.currentIndex + 1} of ${this.filteredCards.length}
            </span>
          </div>

          <!-- Card Body (Front vs Back) -->
          <div class="py-6 text-center">
            ${!this.isFlipped ? `
              <span class="text-xs font-mono uppercase tracking-wider text-amber-400/80 block mb-2">PROMPT / CONCEPT</span>
              <h3 class="text-xl md:text-2xl font-tactical font-bold text-white leading-relaxed">
                ${card.front}
              </h3>
              <p class="text-[11px] text-gray-500 mt-4 italic">Click anywhere on card to flip & reveal tactical breakdown ↷</p>
            ` : `
              <span class="text-xs font-mono uppercase tracking-wider text-emerald-400 block mb-2">TACTICAL BREAKDOWN</span>
              <div class="text-left text-sm text-gray-200 leading-relaxed whitespace-pre-line bg-slate-900/80 p-4 rounded-xl border border-slate-800">
                ${card.back}
              </div>
            `}
          </div>

          <!-- Card Bottom Mastery Status -->
          <div class="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
            <span class="text-gray-400 text-[11px]">
              ${isMastered ? '🟢 Mastered' : '⚪ In Progress'}
            </span>
            <span class="text-amber-400 text-[11px] font-mono">
              ${this.isFlipped ? 'Click to Flip Back' : 'Click to Reveal'}
            </span>
          </div>
        </div>
      </div>

      <!-- Quick Response Buttons (Only visible when flipped) -->
      ${this.isFlipped ? `
        <div class="flex items-center justify-center gap-3 mt-4">
          <button onclick="FlashcardsModule.markMastery(${card.id}, false)" class="px-4 py-2 rounded-lg text-xs font-mono bg-red-950/40 border border-red-800/60 text-red-300 hover:bg-red-900/40">
            ❌ Need Practice
          </button>
          <button onclick="FlashcardsModule.markMastery(${card.id}, true)" class="px-4 py-2 rounded-lg text-xs font-mono bg-emerald-950/40 border border-emerald-800/60 text-emerald-300 hover:bg-emerald-900/40">
            ✓ Mastered (Got It)
          </button>
        </div>
      ` : ''}
    `;
  }
};
