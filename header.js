window.initHeader = function initHeader() {
  const hdr = document.querySelector(".office-hdr");
  if (!hdr || hdr.dataset.initialized) return;
  hdr.dataset.initialized = "1";

  const items = hdr.querySelectorAll(".office-tab, .office-icon-btn[data-view]");
  items.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (typeof window.showView === "function" && btn.dataset.view) {
        window.showView(btn.dataset.view);
      } else {
        items.forEach((b) => b.classList.toggle("active", b === btn));
      }
    });
  });

  const fsBtn = hdr.querySelector(".office-fs-btn");
  if (fsBtn) {
    const updateFsLabel = () => {
      fsBtn.textContent = document.fullscreenElement ? "✕ Exit Full" : "⛶ Full Screen";
    };
    fsBtn.addEventListener("click", () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.().catch(() => {
          if (typeof window.toast === "function") {
            window.toast("Press F11 to toggle full screen in Chrome.");
          }
        });
      } else {
        document.exitFullscreen?.();
      }
    });
    document.addEventListener("fullscreenchange", updateFsLabel);
  }
};

document.addEventListener("DOMContentLoaded", () => {
  if (document.querySelector(".office-hdr")) {
    window.initHeader();
  }
});
