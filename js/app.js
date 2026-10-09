// DefencePrepHub Main Application Controller & Router
window.App = {
  currentView: "dashboard",

  init() {
    // Check URL hash for direct routing
    const hash = window.location.hash.replace("#", "");
    if (hash && ["dashboard", "written", "mock-test", "flashcards", "physical", "ssb", "routine"].includes(hash)) {
      this.currentView = hash;
    }

    // Bind hash change listener
    window.addEventListener("hashchange", () => {
      const newHash = window.location.hash.replace("#", "");
      if (newHash && newHash !== this.currentView) {
        this.navigate(newHash, false);
      }
    });

    // Initialize Active View
    this.navigate(this.currentView, false);

    // Register Service Worker for PWA Offline functionality if supported
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("sw.js").then(reg => {
        console.log("Service Worker registered successfully:", reg.scope);
      }).catch(err => {
        console.log("Service Worker registration skipped/failed:", err);
      });
    }
  },

  navigate(viewId, updateHash = true) {
    this.currentView = viewId;
    if (updateHash) {
      window.location.hash = viewId;
    }

    // Hide all view containers
    const views = document.querySelectorAll(".app-view");
    views.forEach(v => v.classList.add("hidden"));

    // Show target view container
    const target = document.getElementById(`${viewId}-view`);
    if (target) {
      target.classList.remove("hidden");
    }

    // Update navigation active states
    this.updateNavHighlight(viewId);

    // Initialize or trigger module render
    if (viewId === "dashboard" && window.DashboardModule) {
      window.DashboardModule.init();
    } else if (viewId === "written" && window.WrittenPrepModule) {
      window.WrittenPrepModule.init();
    } else if (viewId === "mock-test" && window.MockTestModule) {
      window.MockTestModule.init();
    } else if (viewId === "flashcards" && window.FlashcardsModule) {
      window.FlashcardsModule.init();
    } else if (viewId === "physical" && window.PhysicalTrackerModule) {
      window.PhysicalTrackerModule.init();
    } else if (viewId === "ssb" && window.SSBPrepModule) {
      window.SSBPrepModule.init();
    } else if (viewId === "routine" && window.CadetRoutineModule) {
      window.CadetRoutineModule.init();
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: "smooth" });
  },

  updateNavHighlight(viewId) {
    // Desktop sidebar buttons
    const navButtons = document.querySelectorAll(".nav-link");
    navButtons.forEach(btn => {
      const target = btn.getAttribute("data-target");
      if (target === viewId) {
        btn.classList.add("bg-amber-500/15", "text-amber-400", "border-amber-500/50");
        btn.classList.remove("text-gray-400", "border-transparent");
      } else {
        btn.classList.remove("bg-amber-500/15", "text-amber-400", "border-amber-500/50");
        btn.classList.add("text-gray-400", "border-transparent");
      }
    });

    // Mobile bottom bar buttons
    const mobileButtons = document.querySelectorAll(".mobile-nav-link");
    mobileButtons.forEach(btn => {
      const target = btn.getAttribute("data-target");
      if (target === viewId) {
        btn.classList.add("text-amber-400");
        btn.classList.remove("text-gray-500");
      } else {
        btn.classList.remove("text-amber-400");
        btn.classList.add("text-gray-500");
      }
    });
  }
};

// Start app on DOM ready
document.addEventListener("DOMContentLoaded", () => {
  window.App.init();
});
