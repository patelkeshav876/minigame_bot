/* Ghost Plays Unified Modern Arcade Shell JS */
(function () {
  const params = new URLSearchParams(window.location.search);

  function applyTheme(t) {
    const isLight = t === "light";
    if (document.documentElement) {
      document.documentElement.classList.toggle("theme-light", isLight);
      document.documentElement.setAttribute("data-theme", isLight ? "light" : "dark");
    }
    if (document.body) {
      document.body.classList.toggle("theme-light", isLight);
    }
  }

  let initialTheme = params.get("theme");
  if (!initialTheme) {
    try { initialTheme = localStorage.getItem("app_theme"); } catch (_) {}
  }
  applyTheme(initialTheme || "dark");

  window.addEventListener("DOMContentLoaded", () => {
    applyTheme(initialTheme || "dark");
    maybeInjectRestartPill();
  });

  window.addEventListener("message", (e) => {
    const d = e.data;
    if (!d) return;
    if ((d.type === "SET_THEME" || d.type === "GAME_CONFIG") && d.theme) {
      applyTheme(d.theme);
    }
  });

  function triggerReset() {
    const knownBtn = document.querySelector(
      '#btnRestart, #btnRestartGame, button[onclick*="init("], button[onclick*="restart"], #face'
    );
    if (knownBtn) {
      knownBtn.click();
      return;
    }
    if (typeof window.init === "function") {
      try { window.init(); return; } catch (_) {}
    }
    window.location.reload();
  }

  function showModernModal(msg) {
    const old = document.getElementById("gpShellModal");
    if (old) old.remove();

    const text = String(msg || "Round Complete");
    const isWin = /won|win|victory|splendid|congrat|solved/i.test(text);
    const isLoss = /over|boom|lost|fail/i.test(text);

    const wrap = document.createElement("div");
    wrap.id = "gpShellModal";
    wrap.className = "gp-shell-modal";
    wrap.innerHTML = `
      <div class="gp-shell-card" role="dialog" aria-modal="true">
        <button type="button" class="gp-shell-close" aria-label="Close">✕</button>
        <div class="gp-shell-badge">${isWin ? "🏆" : (isLoss ? "💥" : "✨")}</div>
        <div class="gp-shell-title">${isWin ? "Stage Complete!" : (isLoss ? "Round Finished" : "Notice")}</div>
        <div class="gp-shell-msg"></div>
        <div class="gp-shell-actions">
          <button type="button" class="gp-shell-btn secondary" id="gpModalDismiss">View Board</button>
          <button type="button" class="gp-shell-btn primary" id="gpModalReplay">↻ Play Again</button>
        </div>
      </div>
    `;
    wrap.querySelector(".gp-shell-msg").textContent = text;
    document.body.appendChild(wrap);

    const dismiss = () => wrap.remove();
    wrap.querySelector(".gp-shell-close").onclick = dismiss;
    wrap.querySelector("#gpModalDismiss").onclick = dismiss;
    wrap.addEventListener("click", (ev) => {
      if (ev.target === wrap) dismiss();
    });
    wrap.querySelector("#gpModalReplay").onclick = () => {
      dismiss();
      triggerReset();
    };
  }

  window.alert = function (msg) {
    if (document.body) {
      showModernModal(msg);
    }
  };

  function maybeInjectRestartPill() {
    if (!document.body) return;
    if (document.getElementById("gpShellRestartPill")) return;
    // Skip if embedded restart/new-game button already exists
    const hasReset = !!document.querySelector(
      'button[onclick*="init"], button[onclick*="restart"], #btnRestart, #btnRestartGame, #face'
    );
    if (hasReset) return;
    // Also skip on fullscreen arcade canvas engines that have their own HUD
    if (document.getElementById("gameContainer")) return;

    const btn = document.createElement("button");
    btn.id = "gpShellRestartPill";
    btn.type = "button";
    btn.className = "gp-shell-restart-pill";
    btn.textContent = "↻ New";
    btn.title = "Restart Game";
    btn.onclick = () => {
      try { navigator.vibrate?.(12); } catch (_) {}
      triggerReset();
    };
    document.body.appendChild(btn);
  }
})();
