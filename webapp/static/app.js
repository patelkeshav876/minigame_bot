(() => {
  const tg = window.Telegram ? window.Telegram.WebApp : null;
  if (tg) {
    tg.ready();
    tg.expand();
  }
  document.body?.classList.toggle("is-tg-miniapp", Boolean(tg?.initData));

  // Universal HTML sanitizer
  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }
  window.escapeHtml = escapeHtml;

  // Classic Staunton tournament SVG chess pieces matching Lichess / Figma design
  function pieceSvg(code) {
    const isWhite = code === code.toUpperCase();
    const fill = isWhite ? "#ffffff" : "#181a1f";
    const stroke = isWhite ? "#1e1e1c" : "#111216";
    const detail = isWhite ? "#1e1e1c" : "#e5e7eb";
    const t = code.toLowerCase();

    if (t === "p") {
      return `<svg viewBox="0 0 45 45" class="chess-staunton-svg"><path d="M 22.5,9 C 19.6,9 17.5,11.1 17.5,13.9 C 17.5,15.6 18.3,17.1 19.4,18 C 16.4,19.7 15.2,23 15.2,26.1 C 15.2,28.1 16.2,29.7 17.4,30.8 C 14.3,32.3 12.2,35.4 12.2,39.5 L 32.8,39.5 C 32.8,35.4 30.7,32.3 27.6,30.8 C 28.8,29.7 29.8,28.1 29.8,26.1 C 29.8,23 28.6,19.7 25.6,18 C 26.7,17.1 27.5,15.6 27.5,13.9 C 27.5,11.1 25.4,9 22.5,9 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M 16.8,30.6 L 28.2,30.6" fill="none" stroke="${detail}" stroke-width="1.3" stroke-linecap="round" opacity="0.85"/></svg>`;
    }
    if (t === "r") {
      return `<svg viewBox="0 0 45 45" class="chess-staunton-svg"><g fill="${fill}" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M 9,39 L 36,39 L 36,36 L 9,36 L 9,39 Z"/><path d="M 12.5,32 L 14,29.5 L 31,29.5 L 32.5,32 L 12.5,32 Z"/><path d="M 12,36 L 12,32 L 33,32 L 33,36 L 12,36 Z"/><path d="M 14,29.5 L 14,16.5 L 31,16.5 L 31,29.5 L 14,29.5 Z"/><path d="M 14,16.5 L 11,14 L 34,14 L 31,16.5 L 14,16.5 Z"/><path d="M 11,14 L 11,9 L 15,9 L 15,11 L 20,11 L 20,9 L 25,9 L 25,11 L 30,11 L 30,9 L 34,9 L 34,14 L 11,14 Z"/></g><g fill="none" stroke="${detail}" stroke-width="1.2" stroke-linecap="round" opacity="0.9"><path d="M 12,35.5 L 33,35.5"/><path d="M 13,31.5 L 32,31.5"/><path d="M 14,29.2 L 31,29.2"/><path d="M 14,16.8 L 31,16.8"/><path d="M 11.5,14 L 33.5,14"/></g></svg>`;
    }
    if (t === "n") {
      return `<svg viewBox="0 0 45 45" class="chess-staunton-svg"><g fill="${fill}" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M 22,10 C 32.5,11 38.5,18 38,39 L 15,39 C 15,30 25,32.5 23,18 Z"/><path d="M 24,18 C 24.38,20.91 18.45,25.37 16,27 C 13,29 13.18,31.34 11,31 C 9.96,30.06 12.41,27.96 11,28 C 10,28 11.19,29.23 10,30 C 9,30 6,31 6,26 C 6,24 12,14 12,14 C 12,14 13.89,12.1 14,10.5 C 13.27,9.51 13.5,8.5 13.5,7.5 C 14.5,6.5 16.5,10 16.5,10 L 18.5,10 C 18.5,10 19.28,8.01 21,7 C 22,7 22,10 22,10 Z"/><path d="M 9.5,25.5 A 0.6,0.6 0 1,1 8.4,25.5 Z" fill="${detail}" stroke="none"/><path d="M 14.9,15.3 A 0.7,1.4 -30 1,1 13.7,16.1 Z" fill="${detail}" stroke="none"/></g><path d="M 24.55,10.4 L 24.1,11.85 L 24.6,12 C 27.75,13 30.25,14.49 32.5,18.75 C 34.75,23.01 35.75,29.06 35.25,39 L 35.2,39.5 L 37.45,39.5 L 37.5,39 C 38,28.94 36.62,22.15 34.25,17.66 C 31.88,13.17 28.46,11.02 25.06,10.5 L 24.55,10.4 Z" fill="${detail}" stroke="none" opacity="0.35"/></svg>`;
    }
    if (t === "b") {
      return `<svg viewBox="0 0 45 45" class="chess-staunton-svg"><g fill="${fill}" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M 9,36 C 12.39,35.03 19.11,36.43 22.5,34 C 25.89,36.43 32.61,35.03 36,36 C 36,36 37.65,36.54 39,38 C 38.32,38.97 37.35,38.99 36,38.5 C 32.61,37.53 25.89,38.96 22.5,37.5 C 19.11,38.96 12.39,37.53 9,38.5 C 7.65,38.99 6.68,38.97 6,38 C 7.35,36.06 9,36 9,36 Z"/><path d="M 15,32 C 17.5,34.5 27.5,34.5 30,32 C 30.5,30.5 30,30 30,30 C 30,27.5 27.5,26 27.5,26 C 33,24.5 33.5,14.5 22.5,10.5 C 11.5,14.5 12,24.5 17.5,26 C 17.5,26 15,27.5 15,30 C 15,30 14.5,30.5 15,32 Z"/><circle cx="22.5" cy="8" r="2.4"/></g><g fill="none" stroke="${detail}" stroke-width="1.35" stroke-linecap="round"><path d="M 17.5,26 L 27.5,26"/><path d="M 15,30 L 30,30"/><path d="M 22.5,15.5 L 22.5,20.5"/><path d="M 20,18 L 25,18"/></g></svg>`;
    }
    if (t === "q") {
      return `<svg viewBox="0 0 45 45" class="chess-staunton-svg"><g fill="${fill}" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="12" r="2.5"/><circle cx="14" cy="9" r="2.5"/><circle cx="22.5" cy="8" r="2.5"/><circle cx="31" cy="9" r="2.5"/><circle cx="39" cy="12" r="2.5"/><path d="M 9,26 C 17.5,24.5 30,24.5 36,26 L 38.5,13.5 L 31,25 L 30.7,10.9 L 25.5,24.5 L 22.5,10 L 19.5,24.5 L 14.3,10.9 L 14,25 L 6.5,13.5 L 9,26 Z"/><path d="M 9,26 C 9,28 10.5,28 11.5,30 C 12.5,31.5 12.5,31 12,33.5 C 10.5,34.5 10.5,36 10.5,36 C 9,37.5 11,38.5 11,38.5 C 17.5,39.5 27.5,39.5 34,38.5 C 34,38.5 35.5,37.5 34,36 C 34,36 34.5,34.5 33,33.5 C 32.5,31 32.5,31.5 33.5,30 C 34.5,28 36,28 36,26 C 27.5,24.5 17.5,24.5 9,26 Z"/></g><g fill="none" stroke="${detail}" stroke-width="1.3" stroke-linecap="round"><path d="M 11.5,30 C 15,29 30,29 33.5,30"/><path d="M 12,33.5 C 18,32.5 27,32.5 33,33.5"/><path d="M 10.5,36 C 15.5,35 29.5,35 34,36"/></g></svg>`;
    }
    if (t === "k") {
      return `<svg viewBox="0 0 45 45" class="chess-staunton-svg"><g fill="none" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M 22.5,11.63 L 22.5,6"/><path d="M 20,8 L 25,8"/><path d="M 22.5,25 C 22.5,25 27,17.5 25.5,14.5 C 25.5,14.5 24.5,12 22.5,12 C 20.5,12 19.5,14.5 19.5,14.5 C 18,17.5 22.5,25 22.5,25 Z" fill="${fill}"/><path d="M 11.5,37 C 17,40.5 27,40.5 32.5,37 L 32.5,30 C 32.5,30 41.5,25.5 38.5,19.5 C 34.5,13 25,16 22.5,23.5 L 22.5,27 L 22.5,23.5 C 19,16 9.5,13 6.5,19.5 C 3.5,25.5 11.5,29.5 11.5,29.5 L 11.5,37 Z" fill="${fill}"/></g><g fill="none" stroke="${detail}" stroke-width="1.3" stroke-linecap="round"><path d="M 11.5,30 C 17,27 27,27 32.5,30"/><path d="M 11.5,33.5 C 17,30.5 27,30.5 32.5,33.5"/><path d="M 11.5,37 C 17,33.5 27,33.5 32.5,37"/></g></svg>`;
    }
    return "";
  }

  let state = {
    userId: "",
    userName: "Player",
    profile: null,
    botUsername: "",
    selectedGame: "chess",
    lbGame: "overall",
    room: null,
    ws: null,
    selectedSquare: null,
    clockTimer: null,
    prevView: "home",
    isAdmin: false,
    isPremier: false,
    authResolved: false,
    currentGameUrl: "",
  };

  const profilePill = document.getElementById("profilePill");
  const navItems = document.querySelectorAll(".nav-item");
  const views = {
    home: document.getElementById("view-home"),
    battle: document.getElementById("view-battle"),
    match: document.getElementById("view-match"),
    ranks: document.getElementById("view-ranks"),
    pricing: document.getElementById("view-pricing"),
    profile: document.getElementById("view-profile"),
    community: document.getElementById("view-community"),
    player: document.getElementById("view-player"),
    addGame: document.getElementById("view-add-game"),
  };

  // --- DAY / NIGHT THEME SWITCH (SCREENSHOT 1) ---
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  function applyTheme(theme) {
    const isLight = (theme === "light");
    document.body.classList.toggle("theme-light", isLight);
    document.documentElement.classList.toggle("theme-light", isLight);
    document.documentElement.setAttribute("data-theme", isLight ? "light" : "dark");
    try { localStorage.setItem("app_theme", isLight ? "light" : "dark"); } catch (_) {}
    ["arenaGameIframe", "customGameIframe"].forEach((id) => {
      try {
        document.getElementById(id)?.contentWindow?.postMessage({ type: "SET_THEME", theme: isLight ? "light" : "dark" }, "*");
      } catch (_) {}
    });
  }

  function getConfiguredGameSpeed() {
    const raw = Number(state.featurePricing?.game_speed_multiplier || 1.0);
    return Number.isFinite(raw) ? Math.min(2.5, Math.max(0.5, raw)) : 1.0;
  }

  function buildGameUrlWithConfig(rawUrl) {
    if (!rawUrl || !rawUrl.includes("/static/games/")) return rawUrl;
    const sep = rawUrl.includes("?") ? "&" : "?";
    const theme = document.body.classList.contains("theme-light") ? "light" : "dark";
    const spd = getConfiguredGameSpeed();
    return `${rawUrl}${sep}theme=${theme}&speed=${spd}&v=20261211_2`;
  }

  // Initial apply
  applyTheme(localStorage.getItem("app_theme") || "dark");

  function triggerThemeBubbleTransition(x, y, newTheme) {
    const vw = window.innerWidth || document.documentElement.clientWidth || 390;
    const vh = window.innerHeight || document.documentElement.clientHeight || 844;
    const maxRadius = Math.hypot(Math.max(x, vw - x), Math.max(y, vh - y));
    const targetScale = Math.max(18, Math.ceil((maxRadius * 2.15) / 24));

    const bubble = document.createElement("div");
    bubble.className = "theme-bubble-wave";
    bubble.style.left = `${x}px`;
    bubble.style.top = `${y}px`;
    bubble.style.setProperty("--target-scale", String(targetScale));
    if (newTheme === "light") {
      bubble.style.background = "radial-gradient(circle, #ffffff 0%, #fef3c7 55%, #e2e8f0 100%)";
    } else {
      bubble.style.background = "radial-gradient(circle, #18181b 0%, #09090b 55%, #000000 100%)";
    }
    document.body.appendChild(bubble);

    // Double rAF guarantees mobile WebViews paint scale(1) before expanding
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        bubble.classList.add("active");
      });
    });

    setTimeout(() => {
      applyTheme(newTheme);
    }, 360);

    setTimeout(() => {
      bubble.classList.add("fade-out");
      setTimeout(() => bubble.remove(), 420);
    }, 700);
  }

  themeToggleBtn?.addEventListener("click", (e) => {
    const rect = themeToggleBtn.getBoundingClientRect();
    const x = (e.clientX && e.clientX > 0) ? e.clientX : (rect.left + rect.width / 2);
    const y = (e.clientY && e.clientY > 0) ? e.clientY : (rect.top + rect.height / 2);
    const isCurrentlyLight = document.body.classList.contains("theme-light");
    const newTheme = isCurrentlyLight ? "dark" : "light";
    triggerThemeBubbleTransition(x, y, newTheme);
    try {
      if (window.Telegram?.WebApp?.HapticFeedback) {
        window.Telegram.WebApp.HapticFeedback.impactOccurred("light");
      }
    } catch (_) {}
  });

  function teardownArenaIframe() {
    views.match?.classList.remove("immersive-arena-fs");
    try { if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {}); } catch (_) {}
    try { window.screen?.orientation?.unlock?.(); } catch (_) {}
    const iframe = document.getElementById("arenaGameIframe");
    if (iframe) {
      try {
        iframe.contentWindow?.postMessage({ action: "destroy", type: "close", cmd: "stop" }, "*");
        iframe.src = "about:blank";
        iframe.remove();
      } catch (_) {}
    }
    const container = document.getElementById("boardContainer");
    if (container) {
      container.innerHTML = "";
    }
  }

  window.addEventListener("pagehide", teardownArenaIframe);
  window.addEventListener("beforeunload", teardownArenaIframe);

  function showView(name) {
    if (name !== "match") {
      teardownArenaIframe();
    }
    if (name !== "addGame" && name !== "player" && name !== "match") {
      state.prevView = name;
    }
    Object.entries(views).forEach(([k, el]) => {
      if (el) el.classList.toggle("active", k === name);
    });
    navItems.forEach((n) => n.classList.toggle("active", n.dataset.view === name));
    document.querySelectorAll(".desktop-pricing-nav-btn").forEach((btn) => {
      btn.classList.toggle("is-active", name === "pricing");
    });
    
    const isFullscreen = name === "match" || name === "player" || name === "addGame";
    document.getElementById("bottomNav")?.classList.toggle("hidden", isFullscreen);
    document.querySelector(".topbar")?.classList.toggle("hidden", isFullscreen);
    document.getElementById("btnToggleSiteBuddy")?.classList.toggle("hidden", isFullscreen);
    document.getElementById("gpMainFooter")?.classList.toggle("hidden", isFullscreen);

    // Expand view to comfortable full viewport with safe headroom (no aggressive requestFullscreen to prevent overlapping top controls)
    try { tg?.expand(); } catch (_) {}

    if (!isFullscreen && typeof maybeTriggerAutoFullscreenAd === "function") {
      setTimeout(() => maybeTriggerAutoFullscreenAd("view_switch"), 650);
    }

    if (name === "home" && typeof refreshLiveRooms === "function") {
      refreshLiveRooms();
    } else if (name === "battle" && typeof loadPublicTournaments === "function") {
      loadPublicTournaments();
    } else if (name === "ranks") {
      if (typeof loadLeaderboard === "function") loadLeaderboard();
      if (typeof refreshProfileAndHistory === "function") refreshProfileAndHistory();
    } else if (name === "profile") {
      if (typeof refreshProfileAndHistory === "function") refreshProfileAndHistory();
      if (typeof loadMembersHoloCards === "function") loadMembersHoloCards();
    }

    if (window.lucide) {
      setTimeout(() => { window.lucide.createIcons(); }, 10);
    }
    setTimeout(initBubbleText, 30);
    window.__siteBuddyCtrl?.updateVisibility?.();
  }

  function haptic(type = "light") {
    try { tg?.HapticFeedback?.impactOccurred(type); } catch (_) {}
  }

  function formatClock(sec) {
    const s = Math.max(0, Math.ceil(sec));
    const m = Math.floor(s / 60);
    return `${m}:${(s % 60).toString().padStart(2, "0")}`;
  }

  function renderProfileSummary(profile) {
    if (!profile) return;
    state.profile = profile;
    const elo = Math.round(profile.elo);
    const total = (profile.wins || 0) + (profile.losses || 0) + (profile.draws || 0);
    const wr = total ? Math.round((profile.wins / total) * 100) : 0;

    const hpName = document.getElementById("homePlayerName");
    if (hpName) hpName.textContent = profile.display_name || "Player";
    const pubIdStr = profile.public_id || `#${String(profile.user_id || "0000").slice(-6)}`;
    const hpUser = document.getElementById("homeUsername");
    if (hpUser) hpUser.textContent = profile.username ? `@${profile.username}` : pubIdStr;

    const pubValEl = document.getElementById("profPublicIdValue");
    if (pubValEl) pubValEl.textContent = pubIdStr;
    const copyBtn = document.getElementById("btnCopyPublicId");
    if (copyBtn && !copyBtn.dataset.wired) {
      copyBtn.dataset.wired = "true";
      copyBtn.addEventListener("click", async () => {
        haptic("light");
        const activeId = state.profile?.public_id || String(state.userId || "");
        try {
          await navigator.clipboard?.writeText(activeId);
        } catch (_) {}
        const lbl = copyBtn.querySelector("span");
        if (lbl) {
          lbl.textContent = "Copied ✓";
          setTimeout(() => { lbl.textContent = "Copy"; }, 1600);
        }
      });
    }

    // Read stored coins or initialize
    const storedCoins = localStorage.getItem("flipster_coins") || "1250";
    const coinValEl = document.getElementById("coinVal");
    if (coinValEl) coinValEl.textContent = Number(storedCoins).toLocaleString();
    const profWalletCoins = document.getElementById("profWalletCoins");
    if (profWalletCoins) profWalletCoins.textContent = `🪙 ${Number(storedCoins).toLocaleString()}`;
    const energyValEl = document.getElementById("energyVal");
    if (energyValEl) energyValEl.textContent = "25";

    const pct = Math.min(100, Math.round(((profile.xp_progress || 0) / (profile.xp_next || 100)) * 100));

    // Profile View Elements
    const pName = document.getElementById("profPlayerName");
    if (pName) pName.textContent = profile.display_name || "Player";
    const pTier = document.getElementById("profTierBadge");
    if (pTier) pTier.textContent = `${profile.tier?.icon || "🥉"} ${profile.tier?.name || "Bronze"}`;
    const pElo = document.getElementById("profGlobalElo");
    if (pElo) pElo.textContent = `${elo} ELO`;
    const pLvl = document.getElementById("profLevelBadge");
    if (pLvl) pLvl.textContent = `LEVEL ${profile.level || 1}`;
    const pXpTxt = document.getElementById("profXpText");
    if (pXpTxt) pXpTxt.textContent = `${profile.xp_progress || 0} / ${profile.xp_next || 100} XP`;
    const pXpFill = document.getElementById("profXpFill");
    if (pXpFill) pXpFill.style.width = `${pct}%`;

    const sMatches = document.getElementById("profStatTotal");
    if (sMatches) sMatches.textContent = total;
    const sWins = document.getElementById("profStatWins");
    if (sWins) sWins.textContent = profile.wins || 0;
    const sWr = document.getElementById("profStatWinRate");
    if (sWr) sWr.textContent = `${wr}%`;
    const sStreak = document.getElementById("profStatStreak");
    if (sStreak) sStreak.textContent = profile.wins > 0 ? `${profile.wins}` : "0";

    // Update Simey 3D Holographic Member Card
    const savedAvatar = localStorage.getItem("minigame_prof_avatar") || "";
    const tgPhoto = tg?.initDataUnsafe?.user?.photo_url || "";
    const avatarUrl = savedAvatar || tgPhoto || "/static/bot_avatar.jpg";
    const holoAvatar = document.getElementById("holoCardAvatar");
    if (holoAvatar) holoAvatar.src = avatarUrl;

    const handleStr = profile.username
      ? `@${profile.username}`
      : `@${(profile.display_name || "player").toLowerCase().replace(/[^a-z0-9_]/g, "") || "player"}`;
    const holoHandle = document.getElementById("holoCardHandle");
    if (holoHandle) holoHandle.textContent = handleStr;

    const holoSub = document.getElementById("holoCardSubline");
    if (holoSub) holoSub.textContent = `LVL ${profile.level || 1} • ${total} Played (${profile.wins || 0}W/${profile.losses || 0}L)`;

    const tierLabel = elo >= 1500 ? "LEGEND" : elo >= 1350 ? "MASTER" : elo >= 1220 ? "PRO" : "VIP";
    const holoTier = document.getElementById("holoCardTier");
    if (holoTier) holoTier.textContent = tierLabel;

    // Back of Card
    const bId = document.getElementById("holoBackId");
    if (bId) bId.textContent = profile.public_id || `#${String(profile.user_id || "0000").slice(-6)}`;
    const bName = document.getElementById("holoBackName");
    if (bName) bName.textContent = profile.display_name || "Player";
    const bTier = document.getElementById("holoBackTier");
    if (bTier) bTier.textContent = `${profile.tier?.icon || "🥉"} ${profile.tier?.name || "Bronze"}`;
    const bMatches = document.getElementById("holoBackMatches");
    if (bMatches) bMatches.textContent = total;
    const bWr = document.getElementById("holoBackWinRate");
    if (bWr) bWr.textContent = `${wr}%`;
    const bCoins = document.getElementById("holoBackCoins");
    if (bCoins) bCoins.textContent = Number(storedCoins).toLocaleString();
    const bSub = document.getElementById("holoBackSub");
    if (bSub && typeof getStickerSubscriptionStatus === "function") {
      bSub.textContent = getStickerSubscriptionStatus().label;
    }
    const bBio = document.getElementById("holoBackBio");
    const savedBio = localStorage.getItem("minigame_prof_bio") || "Ready to dominate the arena!";
    if (bBio) bBio.textContent = `"${savedBio}"`;

    // Apply Saved Card Skin
    applyHoloCardSkin(localStorage.getItem("minigame_card_skin") || "crown");

    // Update Daily Bonus Button State
    updateDailyBonusBtnState();

    // Update Badges Showcase
    renderProfileBadges(profile, total, Number(storedCoins));

    const gr = profile.game_ratings || {};
    ["chess", "othello", "connect4", "tictactoe"].forEach((g) => {
      const span = document.querySelector(`[data-elo="${g}"]`);
      if (span) {
        const gElo = gr[g] ? Math.round(gr[g].elo) : 1200;
        span.textContent = `${gElo} ELO`;
      }
    });
  }

  const HOLO_SKINS = ["crown", "gold", "cyber", "matrix"];
  const HOLO_SKIN_META = {
    crown: { label: "Crown", icon: "crown", anim: "anim-float" },
    gold: { label: "Gold", icon: "flame", anim: "anim-pulse" },
    cyber: { label: "Cyber", icon: "zap", anim: "anim-wiggle" },
    matrix: { label: "Matrix", icon: "gem", anim: "anim-float" },
  };

  function applyHoloCardSkin(skin) {
    const card = document.getElementById("profileHoloCard");
    if (!card) return;
    HOLO_SKINS.forEach((s) => card.classList.remove(`skin-${s}`));
    const valid = HOLO_SKINS.includes(skin) ? skin : "crown";
    card.classList.add(`skin-${valid}`);
    localStorage.setItem("minigame_card_skin", valid);
    const btn = document.getElementById("btnCycleCardSkin");
    if (btn) {
      const meta = HOLO_SKIN_META[valid] || HOLO_SKIN_META.crown;
      btn.innerHTML = `<i data-lucide="${meta.icon}" class="lucide-xs ${meta.anim}"></i> <span>${meta.label}</span>`;
      if (window.lucide) window.lucide.createIcons({ nodes: [btn] });
    }
  }

  function updateDailyBonusBtnState() {
    const btn = document.getElementById("btnClaimDailyBonus");
    if (!btn) return;
    const today = new Date().toISOString().slice(0, 10);
    const lastClaim = localStorage.getItem("minigame_daily_claim_date");
    if (lastClaim === today) {
      btn.innerHTML = '<iconify-icon icon="line-md:confirm-circle-twotone" width="15" height="15"></iconify-icon> <span>Claimed</span>';
      btn.disabled = true;
      btn.style.opacity = "0.65";
    } else {
      btn.innerHTML = '<iconify-icon icon="line-md:star-pulsating-twotone-loop" width="15" height="15"></iconify-icon> <span>Daily +250</span>';
      btn.disabled = false;
      btn.style.opacity = "1";
    }
  }

  function renderProfileBadges(profile, totalMatches, coins) {
    const grid = document.getElementById("profileBadgesGrid");
    if (!grid) return;
    const elo = Math.round(profile.elo || 1200);
    const wins = profile.wins || 0;
    const badges = [
      { icon: "swords", title: "First Blood", desc: "Play 1 Arena match", unlocked: totalMatches >= 1 },
      { icon: "trophy", title: "Victor", desc: "Win 3 Arena matches", unlocked: wins >= 3 },
      { icon: "flame", title: "Gladiator", desc: "Play 10+ total matches", unlocked: totalMatches >= 10 },
      { icon: "crown", title: "Master Tier", desc: "Reach 1300+ ELO", unlocked: elo >= 1300 },
      { icon: "gem", title: "High Roller", desc: "Hold 2,000+ Coins", unlocked: coins >= 2000 },
      { icon: "star", title: "Level 5 Pro", desc: "Reach Player Level 5", unlocked: (profile.level || 1) >= 5 },
    ];
    grid.innerHTML = badges
      .map(
        (b) => `
        <div class="badge-tile ${b.unlocked ? "unlocked" : "locked"}">
          <div class="bt-icon"><i data-lucide="${b.icon}" class="lucide-md ${b.unlocked ? "anim-float" : ""}"></i></div>
          <div class="bt-title">${b.title}</div>
          <div class="bt-desc">${b.desc}</div>
          <div class="bt-status icon-title-row">${b.unlocked ? '<iconify-icon icon="line-md:confirm-circle-twotone" width="12" height="12"></iconify-icon> UNLOCKED' : '<i data-lucide="lock" class="lucide-xs"></i> LOCKED'}</div>
        </div>`
      )
      .join("");
    if (window.lucide) window.lucide.createIcons({ nodes: [grid] });
  }

  function attachHoloTilt(cardEl) {
    if (!cardEl || cardEl.dataset.holoWired === "true") return;
    cardEl.dataset.holoWired = "true";

    const updateTilt = (clientX, clientY) => {
      if (cardEl.classList.contains("is-flipped")) return;
      const rect = cardEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const y = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
      const rx = (0.5 - y) * 24;
      const ry = (x - 0.5) * 24;
      cardEl.classList.add("is-tilting");
      cardEl.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
      cardEl.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
      cardEl.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
      cardEl.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
      cardEl.style.setProperty("--px", `${(x * 100).toFixed(1)}%`);
      cardEl.style.setProperty("--py", `${(y * 100).toFixed(1)}%`);
    };

    const resetTilt = () => {
      cardEl.classList.remove("is-tilting");
      cardEl.style.setProperty("--rx", "0deg");
      cardEl.style.setProperty("--ry", "0deg");
      cardEl.style.setProperty("--mx", "50%");
      cardEl.style.setProperty("--my", "50%");
    };

    cardEl.addEventListener("mousemove", (e) => updateTilt(e.clientX, e.clientY));
    cardEl.addEventListener("mouseleave", resetTilt);
    cardEl.addEventListener(
      "touchmove",
      (e) => {
        if (e.touches && e.touches[0]) {
          updateTilt(e.touches[0].clientX, e.touches[0].clientY);
        }
      },
      { passive: true }
    );
    cardEl.addEventListener("touchend", resetTilt);
  }

  function renderMembersHoloCards(filterQuery = "") {
    const grid = document.getElementById("membersHoloGrid");
    if (!grid) return;
    const all = window.__cachedMembersList || [];
    const q = (filterQuery || "").trim().toLowerCase().replace(/^[@#]/, "");
    const filtered = !q
      ? all
      : all.filter((p) => {
          const hay = `${p.public_id || ""} ${p.user_id || ""} ${p.username || ""} ${p.display_name || ""}`.toLowerCase();
          return hay.includes(q);
        });
    if (!all.length) {
      grid.innerHTML = '<div style="color:var(--muted);font-size:0.85rem;padding:12px;">No members registered yet.</div>';
      return;
    }
    if (!filtered.length) {
      grid.innerHTML = '<div style="color:var(--muted);font-size:0.85rem;padding:12px;">No member matches that ID or name.</div>';
      return;
    }
    const skins = ["skin-crown", "skin-gold", "skin-cyber", "skin-matrix"];
    grid.innerHTML = "";
    filtered.forEach((p, idx) => {
      const elo = Math.round(p.elo || 1200);
      const tierLabel = p.is_premier
        ? "PREMIER"
        : (elo >= 1500 ? "LEGEND" : elo >= 1350 ? "MASTER" : elo >= 1220 ? "PRO" : "MEMBER");
      const handle = p.username
        ? `@${p.username}`
        : `@${(p.display_name || "player").toLowerCase().replace(/[^a-z0-9_]/g, "") || "player"}`;
      const pubId = p.public_id || `#${String(p.user_id || "").slice(-6)}`;
      const skinClass = skins[idx % skins.length];
      const statsMeta = (p.wins || p.losses)
        ? `${elo} ELO • ${p.wins || 0}W`
        : `${elo} ELO • Lv${p.level || 1}`;

      const scene = document.createElement("div");
      scene.className = "member-mini-scene";
      scene.innerHTML = `
        <div class="member-mini-card holo-card ${skinClass}" style="width:100%;height:218px;">
          <div class="holo-foil-layer"></div>
          <div class="holo-glare-layer"></div>
          <div class="mmc-rank-tag">#${idx + 1}</div>
          <img src="/static/bot_avatar.jpg" class="mmc-avatar" alt="${escapeHtml(p.display_name || "Player")}" />
          <div class="mmc-handle">${escapeHtml(handle)}</div>
          <div class="mmc-id-tag" title="Player ID: ${escapeHtml(pubId)}">${escapeHtml(pubId)}</div>
          <div class="mmc-elo">${statsMeta}</div>
          <div class="mmc-pill">${tierLabel}</div>
        </div>
      `;
      const card = scene.querySelector(".member-mini-card");
      attachHoloTilt(card);
      card.addEventListener("click", () => {
        haptic("light");
        try { navigator.clipboard?.writeText(pubId); } catch (_) {}
        triggerMagicalScreenReaction({
          type: "reaction",
          emoji: idx === 0 ? "👑" : "⚡",
          fx: idx === 0 ? "rain" : "float",
          senderName: `${p.display_name || handle} • ${pubId}`,
          isSelf: false,
        });
      });
      grid.appendChild(scene);
    });
  }

  document.getElementById("membersSearchInput")?.addEventListener("input", (e) => {
    renderMembersHoloCards(e.target.value);
  });

  async function loadMembersHoloCards() {
    const grid = document.getElementById("membersHoloGrid");
    if (!grid) return;
    grid.innerHTML = '<div style="color:var(--muted);font-size:0.85rem;padding:12px;">Loading member cards...</div>';
    try {
      let res = await fetch("/api/members?limit=60");
      if (res.status === 404) {
        res = await fetch("/api/leaderboard?game_type=overall");
      }
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data = await res.json();
      window.__cachedMembersList = data.members || data.players || [];
      const searchVal = document.getElementById("membersSearchInput")?.value || "";
      renderMembersHoloCards(searchVal);
    } catch (e) {
      grid.innerHTML = `<div style="color:#ef4444;font-size:0.85rem;padding:12px;display:flex;align-items:center;gap:10px;flex-wrap:wrap;"><span>Could not load members (${escapeHtml(e.message || "storage error")}).</span><button type="button" class="btn small outline" id="btnRetryMembers">Retry</button></div>`;
      document.getElementById("btnRetryMembers")?.addEventListener("click", () => loadMembersHoloCards());
    }
  }

  async function refreshProfileAndHistory() {
    if (!state.userId) return;
    try {
      const res = await fetch(`/api/profile/${encodeURIComponent(state.userId)}`);
      if (!res.ok) return;
      const data = await res.json();
      renderProfileSummary(data.profile);

      const ratingsEl = document.getElementById("profileRatingsGrid");
      const games = ["chess", "othello", "connect4", "tictactoe", "dots_and_boxes", "rps"];
      const gameIcons = {
        chess: "crown",
        othello: "circle-dot",
        connect4: "disc",
        tictactoe: "x",
        dots_and_boxes: "box",
        rps: "scissors"
      };
      const gr = data.profile.game_ratings || {};
      if (ratingsEl) {
        ratingsEl.innerHTML = games
          .map((g) => {
            const item = gr[g] || { elo: 1200, wins: 0, losses: 0, draws: 0, tier: { icon: "", name: "Bronze" } };
            const iconName = gameIcons[g] || "gamepad-2";
            const gName = g.replaceAll("_", " ").toUpperCase();
            const played = (item.wins || 0) + (item.losses || 0) + (item.draws || 0);
            if (g === "chess") {
              return `
                <div class="rating-box">
                  <div class="rb-icon"><i data-lucide="${iconName}" class="lucide-md anim-float"></i></div>
                  <div class="rb-title">${gName}</div>
                  <div class="rb-elo">${Math.round(item.elo)} ELO</div>
                  <div class="rb-record">${played} Played • ${item.wins}W / ${item.losses}L</div>
                </div>`;
            }
            return `
              <div class="rating-box">
                <div class="rb-icon"><i data-lucide="${iconName}" class="lucide-md anim-float"></i></div>
                <div class="rb-title">${gName}</div>
                <div class="rb-elo" style="color:#0284c7;">${played} Played</div>
                <div class="rb-record">${item.wins}W • ${item.losses}L${item.draws ? ` • ${item.draws}D` : ""}</div>
              </div>`;
          })
          .join("");
      }
      if (window.lucide) window.lucide.createIcons();

      const histEl = document.getElementById("matchHistoryList");
      const ranksHistEl = document.getElementById("ranksHistoryList");
      const ranksCard = ranksHistEl?.closest(".ranks-history-card");
      if (ranksCard) ranksCard.classList.toggle("has-history", Boolean(data.history?.length));
      if (!data.history || !data.history.length) {
        const emptyMsg = `<div style="text-align:center;color:var(--muted);padding:14px;font-size:0.85rem;">No ranked PvP matches played yet.<br>Jump into the <strong>Battle</strong> tab to play!</div>`;
        if (histEl) histEl.innerHTML = emptyMsg;
        if (ranksHistEl) ranksHistEl.innerHTML = emptyMsg;
        return;
      }
      const historyHtml = data.history
        .map((m) => {
          const isP1 = m.player1_id === state.userId;
          const opp = isP1 ? m.player2_name : m.player1_name;
          const delta = isP1 ? m.p1_elo_delta : m.p2_elo_delta;
          const isWin = m.winner_id === state.userId;
          const isDraw = !m.winner_id;
          const resTag = isDraw ? "DRAW" : isWin ? "WIN" : "LOSS";
          const resClass = isDraw ? "draw" : isWin ? "win" : "loss";
          const deltaStr = delta >= 0 ? `+${delta}` : `${delta}`;
          return `
            <div class="history-item ${resClass}">
              <div class="hi-left">
                <span class="hi-badge ${resClass}">${resTag}</span>
                <div class="hi-info">
                  <div class="hi-opp">vs ${escapeHtml(opp)}</div>
                  <div class="hi-game">${(m.game_type || "pvp").toUpperCase()}</div>
                </div>
              </div>
              <div class="hi-delta ${delta >= 0 ? 'pos' : 'neg'}">${deltaStr} ELO</div>
            </div>`;
        })
        .join("");
      if (window.lucide) window.lucide.createIcons();
      if (histEl) histEl.innerHTML = historyHtml;
      if (ranksHistEl) ranksHistEl.innerHTML = historyHtml;
    } catch (_) {
      const ranksHistEl = document.getElementById("ranksHistoryList");
      if (ranksHistEl && ranksHistEl.textContent.includes("Loading")) {
        ranksHistEl.innerHTML = `<div style="text-align:center;color:var(--muted);padding:14px;font-size:0.85rem;">No recent match history available yet.</div>`;
      }
    }
  }

  async function refreshLiveRooms() {
    const el = document.getElementById("liveRoomsList");
    const res = await fetch("/api/rooms");
    if (!res.ok) return;
    const data = await res.json();
    if (!data.rooms.length) {
      el.textContent = "No active PvP matches right now. Start one in Battle!";
      return;
    }
    el.innerHTML = data.rooms
      .map(
        (r) => `
      <div class="live-row">
        <span><strong>${r.game_type}</strong>: ${r.players.join(" vs ")} (👁️ ${r.spectators})</span>
        <button class="btn small primary" data-watch="${r.room_id}">Watch</button>
      </div>`
      )
      .join("");
    el.querySelectorAll("[data-watch]").forEach((btn) => {
      btn.addEventListener("click", () => connectRoom(btn.dataset.watch));
    });
  }

  async function initAuth() {
    let guestId = localStorage.getItem("arena_guest_id");
    if (!guestId) {
      guestId = "g_" + Math.random().toString(36).slice(2, 10);
      localStorage.setItem("arena_guest_id", guestId);
    }
    const guestName = localStorage.getItem("arena_guest_name") || "Challenger";

    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        init_data: tg?.initData || "",
        guest_id: guestId,
        guest_name: guestName,
      }),
    });
    const data = await res.json();
    state.userId = data.profile.user_id;
    state.userName = data.profile.display_name;
    state.botUsername = data.bot_username || "";
    state.isAdmin = Boolean(data.is_admin);
    state.isPremier = Boolean(data.is_premier || data.profile?.is_premier);
    state.authResolved = true;

    const adminGameButtons = [
      document.getElementById("btnOpenAddGameModal"),
      document.getElementById("btnNavAddGame"),
      document.getElementById("btnShortcutAddGame"),
    ];
    adminGameButtons.forEach((btn) => {
      if (!btn) return;
      if (state.isAdmin) {
        btn.classList.remove("hidden");
      } else {
        btn.classList.add("hidden");
      }
    });
    document.getElementById("homeAdsAdminBar")?.classList.toggle("hidden", !state.isAdmin);
    if (typeof updatePremierTierUI === "function") updatePremierTierUI();

    renderProfileSummary(data.profile);
    refreshLiveRooms();
    loadCustomGames();
    loadPublicAds();

    const urlParams = new URLSearchParams(window.location.search);
    const startParam = tg?.initDataUnsafe?.start_param || urlParams.get("tgWebAppStartParam") || urlParams.get("startapp") || "";
    const urlRoom = urlParams.get("room") || "";
    if (startParam.startsWith("room_")) {
      setTimeout(() => joinRoom(startParam.replace("room_", "")), 200);
    } else if (urlRoom) {
      setTimeout(() => joinRoom(urlRoom), 200);
    }
  }

  async function startRoomRequest(opts) {
    haptic("medium");
    const res = await fetch("/api/rooms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        game_type: state.selectedGame,
        user_id: state.userId,
        name: state.userName,
        ...opts,
      }),
    });
    const data = await res.json();
    connectRoom(data.room.room_id);
  }

  async function joinRoom(code) {
    const clean = (code || "").trim().toUpperCase();
    if (!clean) return;
    const check = await fetch(`/api/rooms/${clean}`);
    let gameType = state.selectedGame;
    if (check.ok) {
      const existing = await check.json();
      gameType = existing.room.game_type;
    }
    await fetch("/api/rooms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        game_type: gameType,
        user_id: state.userId,
        name: state.userName,
        room_id: clean,
      }),
    });
    connectRoom(clean);
  }

  function connectRoom(roomId) {
    if (state.ws) {
      state.ws.close();
      state.ws = null;
    }
    state.selectedSquare = null;
    const proto = window.location.protocol === "https:" ? "wss:" : "ws:";
    const wsUrl = `${proto}//${window.location.host}/ws/${roomId}?user_id=${encodeURIComponent(
      state.userId
    )}&name=${encodeURIComponent(state.userName)}`;
    const ws = new WebSocket(wsUrl);
    state.ws = ws;

    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.type === "state") {
        state.room = msg.room;
        renderMatch();
        if (msg.room.status === "finished") refreshProfileAndHistory();
      } else if (msg.type === "chat") {
        appendMatchChatMessage(msg);
      } else if (msg.type === "reaction" || msg.type === "sticker") {
        appendMatchChatMessage(msg);
        triggerMagicalScreenReaction({
          type: msg.type,
          emoji: msg.emoji,
          sticker_id: msg.sticker_id,
          fx: msg.fx,
          senderName: msg.sender_name,
          isSelf: msg.sender_id === state.userId,
        });
      } else if (msg.type === "error") {
        alert(msg.message);
        showView("battle");
      }
    };

    showView("match");
    startLocalClockTicker();
  }

  function startLocalClockTicker() {
    if (state.clockTimer) clearInterval(state.clockTimer);
    state.clockTimer = setInterval(() => {
      if (!state.room || state.room.status !== "active") return;
      const active = state.room.players.find((p) => p.role === state.room.turn_role);
      if (active && !active.is_ai && active.clock > 0) {
        active.clock = Math.max(0, active.clock - 1);
        updatePlayerCards();
      }
    }, 1000);
  }

  function sendWs(payload) {
    if (state.ws && state.ws.readyState === WebSocket.OPEN) {
      state.ws.send(JSON.stringify(payload));
    }
  }

  function playMatchResultAudio(type) {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const actx = new AudioCtx();
      const now = actx.currentTime;

      if (type === "win") {
        // Celebratory major ascending fanfare: C5, E5, G5, C6
        const freqs = [523.25, 659.25, 783.99, 1046.50];
        freqs.forEach((f, i) => {
          const osc = actx.createOscillator();
          const gain = actx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(f, now + i * 0.12);
          gain.gain.setValueAtTime(0.22, now + i * 0.12);
          gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.12 + 0.35);
          osc.connect(gain);
          gain.connect(actx.destination);
          osc.start(now + i * 0.12);
          osc.stop(now + i * 0.12 + 0.36);
        });
      } else if (type === "loss") {
        // Minor descending tone: G3, Eb3, C3
        const freqs = [196.0, 155.56, 130.81];
        freqs.forEach((f, i) => {
          const osc = actx.createOscillator();
          const gain = actx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(f, now + i * 0.18);
          gain.gain.setValueAtTime(0.2, now + i * 0.18);
          gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.18 + 0.4);
          osc.connect(gain);
          gain.connect(actx.destination);
          osc.start(now + i * 0.18);
          osc.stop(now + i * 0.18 + 0.42);
        });
      } else {
        // Harmonic draw chime: E4, G4
        [329.63, 392.0].forEach((f, i) => {
          const osc = actx.createOscillator();
          const gain = actx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(f, now + i * 0.14);
          gain.gain.setValueAtTime(0.18, now + i * 0.14);
          gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.14 + 0.35);
          osc.connect(gain);
          gain.connect(actx.destination);
          osc.start(now + i * 0.14);
          osc.stop(now + i * 0.14 + 0.36);
        });
      }
    } catch (_) {}
  }

  // =========================================================
  // SHARED GHOST PLAYS (MINIGAME BOT) MASCOT SVG GENERATOR
  // =========================================================
  function buildGhostMascotSvg({
    uid,
    cls = "",
    ring = false,
    eyeMode = "happy",
    mouthMode = "smile",
    prop = "gamepad",
    hat = "star",
    flipPose = false,
  }) {
    const eyesMap = {
      happy: `<ellipse class="ccs-blink" cx="41.5" cy="40.5" rx="3.8" ry="4.6" fill="#67e8f9"/>
              <circle cx="42.5" cy="39" r="1.3" fill="#e0f2fe"/>
              <ellipse class="ccs-blink" cx="58.5" cy="40.5" rx="3.8" ry="4.6" fill="#67e8f9"/>
              <circle cx="59.5" cy="39" r="1.3" fill="#e0f2fe"/>`,
      wink: `<ellipse class="ccs-blink" cx="41.5" cy="40.5" rx="3.8" ry="4.6" fill="#67e8f9"/>
             <circle cx="42.5" cy="39" r="1.3" fill="#e0f2fe"/>
             <path d="M54.5 41 Q58.5 36.5 62.5 41" stroke="#67e8f9" stroke-width="2.6" stroke-linecap="round" fill="none"/>`,
      love: `<path class="ccs-star-glow" d="M41.5 44 C37 40.5 36.5 36.5 39.2 35.8 C40.8 35.4 41.5 37 41.5 37 C41.5 37 42.2 35.4 43.8 35.8 C46.5 36.5 46 40.5 41.5 44 Z" fill="#f472b6"/>
             <path class="ccs-star-glow" d="M58.5 44 C54 40.5 53.5 36.5 56.2 35.8 C57.8 35.4 58.5 37 58.5 37 C58.5 37 59.2 35.4 60.8 35.8 C63.5 36.5 63 40.5 58.5 44 Z" fill="#f472b6"/>`,
      shock: `<circle cx="41.5" cy="40" r="4.8" fill="none" stroke="#67e8f9" stroke-width="2"/>
              <circle cx="41.5" cy="40" r="1.8" fill="#fde047"/>
              <circle cx="58.5" cy="40" r="4.8" fill="none" stroke="#67e8f9" stroke-width="2"/>
              <circle cx="58.5" cy="40" r="1.8" fill="#fde047"/>`,
      fierce: `<polygon points="37,37 46,41 38,44" fill="#67e8f9"/>
               <polygon points="63,37 54,41 62,44" fill="#67e8f9"/>`,
      shades: `<rect x="33.5" y="35.5" width="14.5" height="9" rx="2.5" fill="#020617" stroke="#38bdf8" stroke-width="1.5"/>
               <rect x="52" y="35.5" width="14.5" height="9" rx="2.5" fill="#020617" stroke="#38bdf8" stroke-width="1.5"/>
               <line x1="48" y1="39.5" x2="52" y2="39.5" stroke="#38bdf8" stroke-width="1.8"/>
               <line x1="36" y1="38.5" x2="41" y2="38.5" stroke="#e0f2fe" stroke-width="1.4" stroke-linecap="round"/>
               <line x1="54.5" y1="38.5" x2="59.5" y2="38.5" stroke="#e0f2fe" stroke-width="1.4" stroke-linecap="round"/>`,
    };

    const mouthsMap = {
      smile: `<path d="M46 46 Q50 51 54 46" stroke="#67e8f9" stroke-width="2.2" stroke-linecap="round" fill="none"/>`,
      open: `<path d="M45 45.5 Q50 52.5 55 45.5 Z" fill="#67e8f9"/>`,
      smirk: `<path d="M46 47.5 Q51.5 49 55 45" stroke="#67e8f9" stroke-width="2.2" stroke-linecap="round" fill="none"/>`,
      jawdrop: `<ellipse cx="50" cy="47.5" rx="2.8" ry="3.4" fill="#67e8f9"/>`,
    };

    const hatOverlay = hat === "crown"
      ? `<path class="ccs-float" d="M37 25 L40.5 13.5 L50 20 L59.5 13.5 L63 25 Z" fill="#fde047" stroke="#f59e0b" stroke-width="1.5" stroke-linejoin="round"/>
         <circle cx="40.5" cy="13.5" r="2" fill="#ef4444"/><circle cx="59.5" cy="13.5" r="2" fill="#38bdf8"/>`
      : hat === "goggles"
        ? `<g class="ccs-float">
             <rect x="32" y="21.5" width="15" height="8.5" rx="4.2" fill="#38bdf8" stroke="#fbbf24" stroke-width="1.8"/>
             <rect x="53" y="21.5" width="15" height="8.5" rx="4.2" fill="#38bdf8" stroke="#fbbf24" stroke-width="1.8"/>
             <line x1="47" y1="25.5" x2="53" y2="25.5" stroke="#fbbf24" stroke-width="2"/>
           </g>`
        : hat === "headband"
          ? `<rect x="26.5" y="26.5" width="47" height="5" rx="2.5" fill="#d95338"/>`
          : "";

    let propsSvg = "";
    if (prop === "gamepad") {
      propsSvg = `
        <circle cx="31" cy="68" r="5" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
        <circle cx="69" cy="68" r="5" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
        <circle cx="33" cy="69" r="4.2" fill="#c4b5fd"/>
        <circle cx="67" cy="69" r="4.2" fill="#c4b5fd"/>
        <g class="ccs-pad-rock">
          <rect x="33" y="65" width="34" height="12" rx="6" fill="#fde047" stroke="#f59e0b" stroke-width="1.4"/>
          <rect x="33" y="65" width="12" height="12" rx="5.5" fill="#67e8f9"/>
          <rect x="55" y="65" width="12" height="12" rx="5.5" fill="#f472b6"/>
          <path d="M39 68 V74 M36 71 H42" stroke="#0f172a" stroke-width="1.7" stroke-linecap="round"/>
          <circle cx="60" cy="69" r="1.5" fill="#fde047"/>
          <circle cx="63" cy="72" r="1.5" fill="#38bdf8"/>
        </g>`;
    } else if (prop === "cube") {
      propsSvg = `
        <circle cx="30" cy="68" r="4.5" fill="#c4b5fd"/>
        <circle cx="71" cy="66" r="4.5" fill="#c4b5fd"/>
        <g class="ccs-wiggle" transform="translate(62 56) rotate(-12)">
          <rect x="0" y="0" width="18" height="18" rx="3.5" fill="#0f172a" stroke="#fff" stroke-width="1.5"/>
          <rect x="2" y="2" width="6" height="6" rx="1" fill="#38bdf8"/>
          <rect x="10" y="2" width="6" height="6" rx="1" fill="#fde047"/>
          <rect x="2" y="10" width="6" height="6" rx="1" fill="#f472b6"/>
          <rect x="10" y="10" width="6" height="6" rx="1" fill="#4ade80"/>
        </g>`;
    } else if (prop === "trophy") {
      propsSvg = `
        <circle cx="30" cy="67" r="4.5" fill="#c4b5fd"/>
        <circle cx="70" cy="65" r="4.5" fill="#c4b5fd"/>
        <g class="ccs-float">
          <path d="M62 51 H78 L75 63 Q70 67 65 63 Z" fill="#fde047" stroke="#f59e0b" stroke-width="1.4"/>
          <rect x="68" y="64" width="4" height="5" fill="#f59e0b"/>
          <rect x="64" y="69" width="12" height="3.5" rx="1.5" fill="#fbbf24"/>
          <circle cx="24" cy="68" r="7" fill="#0f172a" stroke="#e2e8f0" stroke-width="1.4"/>
          <circle cx="24" cy="67" r="3" fill="#ffffff"/>
        </g>`;
    } else if (prop === "cards") {
      propsSvg = `
        <circle cx="30" cy="68" r="4.5" fill="#c4b5fd"/>
        <circle cx="70" cy="66" r="4.5" fill="#c4b5fd"/>
        <g class="ccs-wiggle" transform="translate(64 50) rotate(12)">
          <rect x="0" y="0" width="16" height="22" rx="3" fill="#ffffff" stroke="#c084fc" stroke-width="1.6"/>
          <text x="8" y="15" font-size="11" font-weight="900" fill="#a855f7" text-anchor="middle">♠</text>
        </g>
        <g class="ccs-float" transform="translate(15 56) rotate(-14)">
          <rect x="0" y="0" width="13" height="13" rx="3.5" fill="#93c5fd" stroke="#fff" stroke-width="1.2"/>
          <circle cx="4" cy="4" r="1.3" fill="#fff"/><circle cx="9" cy="9" r="1.3" fill="#fff"/>
        </g>`;
    } else if (prop === "rocket") {
      propsSvg = `
        <circle cx="29" cy="68" r="4.5" fill="#c4b5fd"/>
        <circle cx="71" cy="68" r="4.5" fill="#c4b5fd"/>
        <g class="ccs-float">
          <path d="M44 84 L50 96 L56 84 Z" fill="#f97316"/>
          <path d="M47 84 L50 92 L53 84 Z" fill="#fde047"/>
        </g>`;
    } else if (prop === "sabers") {
      propsSvg = `
        <circle cx="29" cy="65" r="4.5" fill="#c4b5fd"/>
        <circle cx="71" cy="65" r="4.5" fill="#c4b5fd"/>
        <line x1="27" y1="67" x2="15" y2="48" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="73" y1="67" x2="85" y2="48" stroke="#f97316" stroke-width="3.5" stroke-linecap="round"/>`;
    } else {
      propsSvg = `
        <circle class="ccs-wiggle" cx="25" cy="59" r="5" fill="#c4b5fd" stroke="#ffffff" stroke-width="1.2"/>
        <circle cx="71" cy="68" r="4.8" fill="#c4b5fd" stroke="#ffffff" stroke-width="1.2"/>
        <circle class="ccs-float" cx="81" cy="30" r="6" fill="#fde047" stroke="#f59e0b" stroke-width="1.4"/>
        <rect class="ccs-wiggle" x="14" y="25" width="12" height="12" rx="3.5" fill="#93c5fd" stroke="#fff" stroke-width="1.2" transform="rotate(-15 20 31)"/>`;
    }

    const ringMarkup = ring
      ? `<circle cx="50" cy="50" r="46" fill="url(#${uid}_bg)" stroke="#f8eedb" stroke-width="4.5"/>
         <circle cx="50" cy="50" r="42" fill="none" stroke="url(#${uid}_ring)" stroke-width="2"/>
         <circle class="ccs-star-glow" cx="19" cy="24" r="2" fill="#fde047"/>
         <circle class="ccs-star-glow" cx="83" cy="70" r="2.2" fill="#67e8f9"/>`
      : "";

    const bodyGroup = `
      <ellipse cx="42" cy="84" rx="5.5" ry="4" fill="#7ad9bd"/>
      <ellipse cx="58" cy="84" rx="5.5" ry="4" fill="#7ad9bd"/>
      <path d="M21 45 C21 17, 79 17, 79 45" fill="none" stroke="#86e5ca" stroke-width="5.2" stroke-linecap="round"/>
      <line x1="50" y1="13" x2="50" y2="23" stroke="#c4b5fd" stroke-width="3.2" stroke-linecap="round"/>
      <ellipse cx="50" cy="24" rx="7" ry="3.8" fill="#a78bfa"/>
      <polygon class="ccs-star-glow" points="50,4 52.8,10 59.2,10.8 54.5,15.2 55.7,21.5 50,18.4 44.3,21.5 45.5,15.2 40.8,10.8 47.2,10" fill="#fde047" stroke="#fbbf24" stroke-width="1"/>
      <rect x="34" y="59" width="32" height="23" rx="11" fill="#8ee3cb" stroke="#fdba74" stroke-width="1.5"/>
      <path d="M36 72 Q50 76 64 72 L64 76 Q50 83 36 76 Z" fill="#fcd3b1"/>
      <rect x="19" y="37" width="7.5" height="17" rx="3.8" fill="#f7c59f"/>
      <rect x="15" y="39" width="6" height="13" rx="3" fill="#86e5ca"/>
      <rect x="73.5" y="37" width="7.5" height="17" rx="3.8" fill="#f7c59f"/>
      <rect x="79" y="39" width="6" height="13" rx="3" fill="#86e5ca"/>
      <rect x="25" y="25" width="50" height="35" rx="16.5" fill="url(#${uid}_head)" stroke="#e2e8f0" stroke-width="1.5"/>
      ${hatOverlay}
      <rect x="30" y="30" width="40" height="24" rx="10" fill="url(#${uid}_visor)" stroke="#fdba74" stroke-width="2"/>
      <path d="M34 34 Q48 31 61 33.5" stroke="#ffffff" stroke-opacity="0.28" stroke-width="2" stroke-linecap="round" fill="none"/>
      <ellipse cx="36.5" cy="46.5" rx="3.2" ry="1.7" fill="#fb7185" opacity="0.72"/>
      <ellipse cx="63.5" cy="46.5" rx="3.2" ry="1.7" fill="#fb7185" opacity="0.72"/>
      ${eyesMap[eyeMode] || eyesMap.happy}
      ${mouthsMap[mouthMode] || mouthsMap.smile}
      ${propsSvg}
    `;

    const posedContent = flipPose
      ? `<path d="M16 32 Q10 50 18 68" stroke="#67e8f9" stroke-width="2.5" stroke-dasharray="4 3" fill="none" stroke-linecap="round"/>
         <path d="M84 32 Q90 50 82 68" stroke="#fde047" stroke-width="2.5" stroke-dasharray="4 3" fill="none" stroke-linecap="round"/>
         <g transform="translate(50 50) rotate(180) scale(0.9) translate(-50 -50)">${bodyGroup}</g>`
      : bodyGroup;

    return `<svg class="${cls}" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="${uid}_head" cx="40%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="100%" stop-color="#e2e8f0"/>
        </radialGradient>
        <linearGradient id="${uid}_visor" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#1e293b"/>
          <stop offset="100%" stop-color="#090f1d"/>
        </linearGradient>
        <radialGradient id="${uid}_bg" cx="50%" cy="40%" r="65%">
          <stop offset="0%" stop-color="#fdf4ff"/>
          <stop offset="100%" stop-color="#e0f2fe"/>
        </radialGradient>
        <linearGradient id="${uid}_ring" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#86e5ca"/>
          <stop offset="50%" stop-color="#c4b5fd"/>
          <stop offset="100%" stop-color="#fdba74"/>
        </linearGradient>
      </defs>
      ${ringMarkup}
      ${posedContent}
    </svg>`;
  }

  // =========================================================
  // TELEGRAM PREMIUM STICKERS & MAGICAL FULLSCREEN REACTIONS
  // =========================================================
  const MINIGAME_STICKERS = {
    mascot_hello: {
      id: "mascot_hello",
      pack: "mascot",
      title: "WAVE HI!",
      tag: "Chibi 3D",
      emoji: "👋",
      fx: "float",
      svg: `<img src="/static/stickers/chibi_wave.webp?v=20261202_3" alt="Wave Hi!" class="gamebot-sticker-img" loading="lazy" />`,
    },
    mascot_sit: {
      id: "mascot_sit",
      pack: "mascot",
      title: "CHILL SIT",
      tag: "Chibi 3D",
      emoji: "🪑",
      fx: "float",
      svg: `<img src="/static/stickers/chibi_sit.webp?v=20261202_3" alt="Chill Sit" class="gamebot-sticker-img" loading="lazy" />`,
    },
    mascot_kick: {
      id: "mascot_kick",
      pack: "mascot",
      title: "POWER KICK!",
      tag: "Chibi 3D",
      emoji: "⚽",
      fx: "blast",
      svg: `<img src="/static/stickers/chibi_kick.webp?v=20261202_3" alt="Power Kick!" class="gamebot-sticker-img" loading="lazy" />`,
    },
    mascot_gg: {
      id: "mascot_gg",
      pack: "mascot",
      title: "STROLL ON!",
      tag: "Chibi 3D",
      emoji: "🚶",
      fx: "rain",
      svg: `<img src="/static/stickers/chibi_walk.webp?v=20261202_3" alt="Stroll On!" class="gamebot-sticker-img" loading="lazy" />`,
    },
    mascot_stunt: {
      id: "mascot_stunt",
      pack: "mascot",
      title: "HAPPY JUMP!",
      tag: "Chibi 3D",
      emoji: "🚀",
      fx: "rocket",
      svg: `<img src="/static/stickers/chibi_jump.webp?v=20261202_3" alt="Happy Jump!" class="gamebot-sticker-img" loading="lazy" />`,
    },
    mascot_hype: {
      id: "mascot_hype",
      pack: "mascot",
      title: "TOO COOL!",
      tag: "Chibi 3D",
      emoji: "😎",
      fx: "rain",
      svg: `<img src="/static/stickers/chibi_cool.webp?v=20261202_3" alt="Too Cool!" class="gamebot-sticker-img" loading="lazy" />`,
    },
    mascot_love: {
      id: "mascot_love",
      pack: "mascot",
      title: "DANCE LOVE",
      tag: "Chibi 3D",
      emoji: "💖",
      fx: "float",
      premium: true,
      svg: `<img src="/static/stickers/chibi_dance.webp?v=20261202_3" alt="Dance Love" class="gamebot-sticker-img" loading="lazy" />`,
    },
    mascot_shock: {
      id: "mascot_shock",
      pack: "mascot",
      title: "LOL HAHA!",
      tag: "Chibi 3D",
      emoji: "😄",
      fx: "blast",
      premium: true,
      svg: `<img src="/static/stickers/chibi_laugh.webp?v=20261202_3" alt="LOL Haha!" class="gamebot-sticker-img" loading="lazy" />`,
    },
    bot_gg: {
      id: "bot_gg",
      title: "GG EASY",
      tag: "Victory King",
      emoji: "👑",
      fx: "rain",
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="stk_gold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fef08a"/>
            <stop offset="50%" stop-color="#eab308"/>
            <stop offset="100%" stop-color="#ca8a04"/>
          </linearGradient>
          <linearGradient id="stk_cyan" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#67e8f9"/>
            <stop offset="100%" stop-color="#0284c7"/>
          </linearGradient>
        </defs>
        <circle cx="50" cy="54" r="38" fill="rgba(234, 179, 8, 0.15)" stroke="url(#stk_gold)" stroke-width="2.5" stroke-dasharray="6 3"/>
        <rect x="26" y="38" width="48" height="38" rx="14" fill="#0f172a" stroke="url(#stk_cyan)" stroke-width="3"/>
        <rect x="32" y="47" width="36" height="12" rx="6" fill="#0284c7"/>
        <circle cx="41" cy="53" r="3" fill="#ffffff"/>
        <circle cx="59" cy="53" r="3" fill="#ffffff"/>
        <path d="M40 68 Q50 74 60 68" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round" fill="none"/>
        <rect x="19" y="48" width="7" height="16" rx="3.5" fill="url(#stk_gold)"/>
        <rect x="74" y="48" width="7" height="16" rx="3.5" fill="url(#stk_gold)"/>
        <path d="M28 36 L34 18 L50 28 L66 18 L72 36 Z" fill="url(#stk_gold)" stroke="#78350f" stroke-width="1.5" stroke-linejoin="round"/>
        <circle cx="34" cy="18" r="3" fill="#ef4444"/>
        <circle cx="50" cy="27" r="3.5" fill="#38bdf8"/>
        <circle cx="66" cy="18" r="3" fill="#10b981"/>
        <rect x="37" y="78" width="26" height="14" rx="4" fill="url(#stk_gold)"/>
        <text x="50" y="89" font-size="9" font-weight="900" fill="#78350f" text-anchor="middle" font-family="sans-serif">GG</text>
      </svg>`,
    },
    bot_fire: {
      id: "bot_fire",
      title: "ON FIRE",
      tag: "Hyperspeed",
      emoji: "🔥",
      fx: "float",
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="stk_fire" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stop-color="#ef4444"/>
            <stop offset="50%" stop-color="#f97316"/>
            <stop offset="100%" stop-color="#fde047"/>
          </linearGradient>
        </defs>
        <path d="M50 8 Q68 28 64 48 Q76 42 74 64 Q80 84 50 96 Q20 84 26 64 Q24 42 36 48 Q32 28 50 8 Z" fill="url(#stk_fire)" opacity="0.95"/>
        <path d="M50 24 Q60 38 56 52 Q64 48 62 64 Q66 78 50 86 Q34 78 38 64 Q36 48 44 52 Q40 38 50 24 Z" fill="#fef08a"/>
        <rect x="33" y="44" width="34" height="30" rx="9" fill="#0f172a" stroke="#ffffff" stroke-width="2.5"/>
        <path d="M36 52 L48 52 L46 61 L38 61 Z" fill="#1e293b" stroke="#f97316" stroke-width="1.5"/>
        <path d="M52 52 L64 52 L62 61 L54 61 Z" fill="#1e293b" stroke="#f97316" stroke-width="1.5"/>
        <line x1="48" y1="54" x2="52" y2="54" stroke="#f97316" stroke-width="2"/>
        <path d="M38 54 L44 54" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M54 54 L60 54" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M43 68 Q50 72 57 68" stroke="#fde047" stroke-width="2" stroke-linecap="round" fill="none"/>
      </svg>`,
    },
    bot_rocket: {
      id: "bot_rocket",
      title: "TO THE MOON",
      tag: "Moon Shot",
      emoji: "🚀",
      fx: "rocket",
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="stk_rkt" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="50%" stop-color="#38bdf8"/>
            <stop offset="100%" stop-color="#0369a1"/>
          </linearGradient>
        </defs>
        <polygon points="18,22 20,27 25,28 21,32 22,37 18,34 14,37 15,32 11,28 16,27" fill="#fde047"/>
        <polygon points="82,34 83,38 87,39 84,42 85,46 82,44 79,46 80,42 77,39 81,38" fill="#fde047"/>
        <g transform="translate(50,50) rotate(-45) translate(-50,-50)">
          <path d="M42 74 Q50 96 50 98 Q50 96 58 74 Z" fill="#f97316"/>
          <path d="M45 74 Q50 88 50 90 Q50 88 55 74 Z" fill="#fde047"/>
          <path d="M34 58 L24 72 L42 70 Z" fill="#ef4444"/>
          <path d="M66 58 L76 72 L58 70 Z" fill="#ef4444"/>
          <path d="M38 72 L38 42 Q38 18 50 14 Q62 18 62 42 L62 72 Z" fill="url(#stk_rkt)" stroke="#0f172a" stroke-width="2"/>
          <path d="M40 32 Q50 14 50 14 Q50 14 60 32 Z" fill="#ef4444"/>
          <circle cx="50" cy="46" r="9" fill="#0f172a" stroke="#ffffff" stroke-width="2"/>
          <circle cx="47" cy="45" r="2.5" fill="#38bdf8"/>
          <circle cx="53" cy="45" r="2.5" fill="#38bdf8"/>
        </g>
      </svg>`,
    },
    bot_rip: {
      id: "bot_rip",
      title: "WASTED",
      tag: "Matrix Skull",
      emoji: "💀",
      fx: "blast",
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="stk_matrix" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#4ade80"/>
            <stop offset="100%" stop-color="#15803d"/>
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="40" fill="rgba(34, 197, 94, 0.12)" stroke="#22c55e" stroke-width="2" stroke-dasharray="4 4"/>
        <path d="M26 44 C26 26 74 26 74 44 C74 54 68 60 62 64 L62 76 L38 76 L38 64 C32 60 26 54 26 44 Z" fill="#0f172a" stroke="url(#stk_matrix)" stroke-width="3"/>
        <path d="M24 34 L14 22 L28 26 Z" fill="#22c55e"/>
        <path d="M76 34 L86 22 L72 26 Z" fill="#22c55e"/>
        <line x1="36" y1="42" x2="44" y2="50" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/>
        <line x1="44" y1="42" x2="36" y2="50" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/>
        <line x1="56" y1="42" x2="64" y2="50" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/>
        <line x1="64" y1="42" x2="56" y2="50" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/>
        <polygon points="50,56 46,62 54,62" fill="#22c55e"/>
        <rect x="42" y="68" width="4" height="6" fill="#4ade80"/>
        <rect x="48" y="68" width="4" height="6" fill="#4ade80"/>
        <rect x="54" y="68" width="4" height="6" fill="#4ade80"/>
        <rect x="30" y="80" width="40" height="15" rx="4" fill="#15803d" stroke="#4ade80" stroke-width="1.5"/>
        <text x="50" y="91" font-size="9" font-weight="900" fill="#ffffff" text-anchor="middle" font-family="sans-serif">R.I.P</text>
      </svg>`,
    },
    bot_boom: {
      id: "bot_boom",
      title: "KA-POW!",
      tag: "Dynamite",
      emoji: "💣",
      fx: "blast",
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="stk_bomb" cx="40%" cy="40%" r="60%">
            <stop offset="0%" stop-color="#475569"/>
            <stop offset="60%" stop-color="#1e293b"/>
            <stop offset="100%" stop-color="#090d16"/>
          </radialGradient>
        </defs>
        <polygon points="50,4 53,14 62,8 58,18 68,16 61,24 72,25 62,31 72,37 60,39" fill="#fde047"/>
        <circle cx="68" cy="18" r="4" fill="#ef4444"/>
        <path d="M50 34 Q56 22 66 18" stroke="#ca8a04" stroke-width="3" fill="none" stroke-linecap="round"/>
        <rect x="42" y="32" width="16" height="7" rx="2" fill="#94a3b8" stroke="#0f172a" stroke-width="1.5"/>
        <circle cx="50" cy="62" r="30" fill="url(#stk_bomb)" stroke="#ef4444" stroke-width="3"/>
        <rect x="36" y="52" width="10" height="8" rx="2" fill="#f59e0b"/>
        <rect x="54" y="52" width="10" height="8" rx="2" fill="#f59e0b"/>
        <path d="M38 72 Q50 64 62 72" stroke="#ef4444" stroke-width="3" stroke-linecap="round" fill="none"/>
        <ellipse cx="38" cy="48" rx="6" ry="3" fill="rgba(255,255,255,0.4)" transform="rotate(-30 38 48)"/>
      </svg>`,
    },
    bot_cry: {
      id: "bot_cry",
      title: "CRY MORE",
      tag: "Salt Rain",
      emoji: "😭",
      fx: "rain",
      premium: true,
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="38" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
        <path d="M32 38 Q38 33 44 38" stroke="#e2e8f0" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M56 38 Q62 33 68 38" stroke="#e2e8f0" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M34 44 L34 80 M42 44 L42 82" stroke="#38bdf8" stroke-width="5" stroke-linecap="round" opacity="0.85"/>
        <path d="M58 44 L58 82 M66 44 L66 80" stroke="#38bdf8" stroke-width="5" stroke-linecap="round" opacity="0.85"/>
        <ellipse cx="50" cy="64" rx="11" ry="8" fill="#ef4444" stroke="#fff" stroke-width="1.5"/>
      </svg>`,
    },
    bot_clown: {
      id: "bot_clown",
      title: "NICE TRY",
      tag: "Clown Taunt",
      emoji: "🤡",
      fx: "blast",
      premium: true,
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <circle cx="22" cy="42" r="12" fill="#a855f7"/>
        <circle cx="78" cy="42" r="12" fill="#a855f7"/>
        <circle cx="50" cy="52" r="34" fill="#fef9c3" stroke="#f59e0b" stroke-width="3"/>
        <circle cx="38" cy="42" r="5" fill="#0f172a"/>
        <circle cx="62" cy="42" r="5" fill="#0f172a"/>
        <circle cx="50" cy="54" r="9" fill="#ef4444"/>
        <path d="M32 66 Q50 80 68 66" stroke="#ef4444" stroke-width="4" fill="none" stroke-linecap="round"/>
      </svg>`,
    },
    bot_sleep: {
      id: "bot_sleep",
      title: "TOO EASY",
      tag: "Wake Up!",
      emoji: "😴",
      fx: "float",
      premium: false,
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="24" width="60" height="54" rx="18" fill="#1e293b" stroke="#818cf8" stroke-width="3"/>
        <path d="M32 48 Q38 54 44 48" stroke="#94a3b8" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M56 48 Q62 54 68 48" stroke="#94a3b8" stroke-width="3" fill="none" stroke-linecap="round"/>
        <circle cx="50" cy="64" r="5" fill="#818cf8"/>
        <text x="68" y="24" font-size="14" font-weight="900" fill="#38bdf8" font-family="sans-serif">Z</text>
        <text x="78" y="16" font-size="11" font-weight="900" fill="#a855f7" font-family="sans-serif">z</text>
      </svg>`,
    },
    bot_mindblown: {
      id: "bot_mindblown",
      title: "MIND BLOWN",
      tag: "Galaxy Brain",
      emoji: "🤯",
      fx: "blast",
      premium: true,
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <path d="M22 44 Q50 4 78 44 Q72 22 50 28 Q28 22 22 44 Z" fill="#f97316"/>
        <circle cx="30" cy="20" r="5" fill="#fde047"/>
        <circle cx="70" cy="20" r="5" fill="#fde047"/>
        <circle cx="50" cy="12" r="6" fill="#ef4444"/>
        <circle cx="50" cy="60" r="30" fill="#0f172a" stroke="#f59e0b" stroke-width="3"/>
        <circle cx="39" cy="54" r="5" fill="#38bdf8"/>
        <circle cx="61" cy="54" r="5" fill="#38bdf8"/>
        <ellipse cx="50" cy="72" rx="8" ry="6" fill="#ef4444"/>
      </svg>`,
    },
    bot_toxic: {
      id: "bot_toxic",
      title: "EZ CLAP",
      tag: "Smirk Taunt",
      emoji: "😈",
      fx: "float",
      premium: true,
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <path d="M26 30 L18 14 L38 24 Z" fill="#a855f7"/>
        <path d="M74 30 L82 14 L62 24 Z" fill="#a855f7"/>
        <circle cx="50" cy="54" r="34" fill="#3b0764" stroke="#c084fc" stroke-width="3"/>
        <path d="M33 44 L45 48 L35 52 Z" fill="#fde047"/>
        <path d="M67 44 L55 48 L65 52 Z" fill="#fde047"/>
        <path d="M34 65 Q50 77 66 63" stroke="#e879f9" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      </svg>`,
    },
    bot_respect: {
      id: "bot_respect",
      pack: "originals",
      title: "RESPECT",
      tag: "GG Love",
      emoji: "💖",
      fx: "float",
      premium: false,
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <path d="M50 86 C20 66 12 42 26 26 C36 16 48 24 50 32 C52 24 64 16 74 26 C88 42 80 66 50 86 Z" fill="#ec4899" stroke="#fbcfe8" stroke-width="3"/>
        <rect x="34" y="42" width="32" height="18" rx="6" fill="#0f172a"/>
        <circle cx="43" cy="51" r="3" fill="#67e8f9"/>
        <circle cx="57" cy="51" r="3" fill="#67e8f9"/>
      </svg>`,
    },
    bot_shh: {
      id: "bot_shh",
      pack: "taunts",
      title: "SHHH!",
      tag: "Silence!",
      emoji: "🤫",
      fx: "float",
      premium: true,
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="36" fill="#1e293b" stroke="#f59e0b" stroke-width="3"/>
        <circle cx="38" cy="40" r="4.5" fill="#fde047"/>
        <circle cx="62" cy="40" r="4.5" fill="#fde047"/>
        <rect x="46" y="48" width="8" height="28" rx="4" fill="#38bdf8" stroke="#0f172a" stroke-width="1.5"/>
        <path d="M38 62 L62 62" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>
      </svg>`,
    },
    bot_bye: {
      id: "bot_bye",
      pack: "taunts",
      title: "BYE BYE!",
      tag: "Knockout",
      emoji: "👋",
      fx: "rocket",
      premium: false,
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="38" fill="rgba(239, 68, 68, 0.16)" stroke="#ef4444" stroke-width="2.5" stroke-dasharray="5 3"/>
        <path d="M35 66 L30 34 C30 28 38 28 38 34 L40 48 L42 24 C42 18 50 18 50 24 L50 48 L54 24 C54 18 62 18 62 24 L60 48 L66 32 C68 27 75 30 73 35 L64 68 C60 78 40 78 35 66 Z" fill="#fde047" stroke="#78350f" stroke-width="2"/>
      </svg>`,
    },
    bot_checkmate: {
      id: "bot_checkmate",
      pack: "arena",
      title: "CHECKMATE",
      tag: "Royal Win",
      emoji: "♟️",
      fx: "blast",
      premium: true,
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="38" fill="#0f172a" stroke="#fde047" stroke-width="3"/>
        <path d="M46 16 L54 16 L54 24 L62 24 L62 30 L54 30 L54 36 L46 36 L46 30 L38 30 L38 24 L46 24 Z" fill="#fde047"/>
        <path d="M30 42 L38 68 L62 68 L70 42 L58 50 L50 38 L42 50 Z" fill="#38bdf8" stroke="#ffffff" stroke-width="2"/>
        <rect x="30" y="72" width="40" height="10" rx="4" fill="#fde047"/>
      </svg>`,
    },
    bot_bigbrain: {
      id: "bot_bigbrain",
      pack: "arena",
      title: "200 IQ",
      tag: "Big Brain",
      emoji: "🧠",
      fx: "float",
      premium: true,
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="38" fill="#1e1b4b" stroke="#c084fc" stroke-width="3"/>
        <path d="M32 54 C24 54 24 38 34 36 C34 26 48 24 50 32 C52 24 66 26 66 36 C76 38 76 54 68 54 C72 64 58 72 50 66 C42 72 28 64 32 54 Z" fill="#f472b6" stroke="#fbcfe8" stroke-width="2"/>
        <path d="M50 32 L50 66" stroke="#831843" stroke-width="2"/>
        <polygon points="50,10 53,18 61,18 55,22 57,30 50,25 43,30 45,22 39,18 47,18" fill="#fde047"/>
      </svg>`,
    },
    bot_clock: {
      id: "bot_clock",
      pack: "arena",
      title: "HURRY UP!",
      tag: "Time Low",
      emoji: "⏳",
      fx: "blast",
      premium: false,
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="36" fill="#0f172a" stroke="#ef4444" stroke-width="3"/>
        <rect x="32" y="22" width="36" height="6" rx="3" fill="#94a3b8"/>
        <rect x="32" y="72" width="36" height="6" rx="3" fill="#94a3b8"/>
        <path d="M36 28 L64 28 L52 50 L64 72 L36 72 L48 50 Z" fill="#38bdf8" stroke="#e0f2fe" stroke-width="2"/>
        <path d="M40 68 L60 68 L50 54 Z" fill="#fde047"/>
      </svg>`,
    },
    bot_sniper: {
      id: "bot_sniper",
      pack: "arena",
      title: "BULLSEYE",
      tag: "Precision",
      emoji: "🎯",
      fx: "rocket",
      premium: true,
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="36" fill="#ffffff" stroke="#ef4444" stroke-width="6"/>
        <circle cx="50" cy="50" r="22" fill="#ffffff" stroke="#ef4444" stroke-width="6"/>
        <circle cx="50" cy="50" r="9" fill="#ef4444"/>
        <line x1="50" y1="50" x2="82" y2="18" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
        <polygon points="82,18 72,18 82,28" fill="#38bdf8"/>
      </svg>`,
    },
    bot_sweat: {
      id: "bot_sweat",
      pack: "arena",
      title: "CLOSE CALL!",
      tag: "Sweating",
      emoji: "💦",
      fx: "rain",
      premium: false,
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="54" r="32" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
        <circle cx="38" cy="48" r="4" fill="#fff"/>
        <circle cx="62" cy="48" r="4" fill="#fff"/>
        <path d="M36 66 Q50 58 64 66" stroke="#38bdf8" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M74 18 Q84 34 74 42 Q64 34 74 18 Z" fill="#38bdf8"/>
        <path d="M24 26 Q32 38 24 44 Q16 38 24 26 Z" fill="#7dd3fc"/>
      </svg>`,
    },
    bot_jackpot: {
      id: "bot_jackpot",
      pack: "party",
      title: "JACKPOT!",
      tag: "777 Coins",
      emoji: "🎰",
      fx: "rain",
      premium: true,
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="24" width="72" height="52" rx="12" fill="#78350f" stroke="#fde047" stroke-width="3"/>
        <rect x="20" y="34" width="18" height="32" rx="4" fill="#fff"/>
        <rect x="41" y="34" width="18" height="32" rx="4" fill="#fff"/>
        <rect x="62" y="34" width="18" height="32" rx="4" fill="#fff"/>
        <text x="29" y="57" font-size="20" font-weight="900" fill="#ef4444" text-anchor="middle" font-family="sans-serif">7</text>
        <text x="50" y="57" font-size="20" font-weight="900" fill="#ef4444" text-anchor="middle" font-family="sans-serif">7</text>
        <text x="71" y="57" font-size="20" font-weight="900" fill="#ef4444" text-anchor="middle" font-family="sans-serif">7</text>
      </svg>`,
    },
    bot_mvp: {
      id: "bot_mvp",
      pack: "party",
      title: "MVP",
      tag: "Champion",
      emoji: "🏆",
      fx: "rain",
      premium: false,
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <path d="M26 22 L74 22 L66 56 Q50 68 34 56 Z" fill="#eab308" stroke="#fef08a" stroke-width="2.5"/>
        <path d="M26 28 Q14 28 16 42 Q18 50 28 48" fill="none" stroke="#eab308" stroke-width="4"/>
        <path d="M74 28 Q86 28 84 42 Q82 50 72 48" fill="none" stroke="#eab308" stroke-width="4"/>
        <rect x="44" y="60" width="12" height="14" fill="#ca8a04"/>
        <rect x="32" y="74" width="36" height="10" rx="4" fill="#eab308"/>
        <text x="50" y="45" font-size="13" font-weight="900" fill="#78350f" text-anchor="middle" font-family="sans-serif">MVP</text>
      </svg>`,
    },
    bot_party: {
      id: "bot_party",
      pack: "party",
      title: "LET'S GO!",
      tag: "Hype Fiesta",
      emoji: "🎉",
      fx: "rain",
      premium: false,
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <path d="M22 78 L42 28 L72 58 Z" fill="#f59e0b" stroke="#fde047" stroke-width="2.5"/>
        <circle cx="68" cy="24" r="6" fill="#ec4899"/>
        <circle cx="82" cy="40" r="5" fill="#38bdf8"/>
        <circle cx="52" cy="18" r="5" fill="#4ade80"/>
        <path d="M58 34 Q74 20 84 26" stroke="#c084fc" stroke-width="4" fill="none" stroke-linecap="round"/>
      </svg>`,
    },
    bot_thunder: {
      id: "bot_thunder",
      pack: "party",
      title: "SHOCKED!",
      tag: "Thunder",
      emoji: "⚡",
      fx: "blast",
      premium: true,
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="38" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
        <polygon points="56,14 28,54 48,54 42,86 74,44 52,44" fill="#fde047" stroke="#f59e0b" stroke-width="2"/>
      </svg>`,
    },
    bot_cool: {
      id: "bot_cool",
      pack: "party",
      title: "DEAL WITH IT",
      tag: "Cyber Shades",
      emoji: "😎",
      fx: "float",
      premium: false,
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="36" fill="#eab308" stroke="#fef08a" stroke-width="3"/>
        <rect x="22" y="36" width="24" height="14" rx="3" fill="#0f172a"/>
        <rect x="54" y="36" width="24" height="14" rx="3" fill="#0f172a"/>
        <line x1="46" y1="42" x2="54" y2="42" stroke="#0f172a" stroke-width="4"/>
        <line x1="26" y1="40" x2="34" y2="40" stroke="#38bdf8" stroke-width="2"/>
        <line x1="58" y1="40" x2="66" y2="40" stroke="#38bdf8" stroke-width="2"/>
        <path d="M36 66 Q52 74 66 62" stroke="#0f172a" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      </svg>`,
    },
    bot_goat: {
      id: "bot_goat",
      pack: "party",
      title: "G.O.A.T.",
      tag: "Legend",
      emoji: "🐐",
      fx: "rain",
      premium: true,
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="38" fill="#1e293b" stroke="#fde047" stroke-width="3"/>
        <path d="M34 32 Q24 14 18 24" stroke="#cbd5e1" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M66 32 Q76 14 82 24" stroke="#cbd5e1" stroke-width="5" fill="none" stroke-linecap="round"/>
        <rect x="34" y="34" width="32" height="32" rx="10" fill="#f8fafc"/>
        <circle cx="43" cy="46" r="3" fill="#0f172a"/>
        <circle cx="57" cy="46" r="3" fill="#0f172a"/>
        <path d="M46 66 L50 78 L54 66 Z" fill="#94a3b8"/>
        <text x="50" y="92" font-size="9" font-weight="900" fill="#fde047" text-anchor="middle" font-family="sans-serif">GOAT</text>
      </svg>`,
    },
  };

  const STICKER_PACK_MAP = {
    mascot_hello: "mascot",
    mascot_sit: "mascot",
    mascot_kick: "mascot",
    mascot_gg: "mascot",
    mascot_stunt: "mascot",
    mascot_hype: "mascot",
    mascot_love: "mascot",
    mascot_shock: "mascot",
    bot_gg: "originals",
    bot_fire: "originals",
    bot_rocket: "originals",
    bot_rip: "originals",
    bot_boom: "originals",
    bot_respect: "originals",
    bot_cry: "taunts",
    bot_clown: "taunts",
    bot_sleep: "taunts",
    bot_toxic: "taunts",
    bot_mindblown: "arena",
  };

  function getStickerSubscriptionStatus() {
    if (localStorage.getItem("minigame_sticker_premium") === "true") {
      return { active: true, isPremium: true, daysLeft: 999, label: "💎 Premium Active" };
    }
    let start = parseInt(localStorage.getItem("minigame_sticker_trial_start") || "0", 10);
    if (!start) {
      start = Date.now();
      localStorage.setItem("minigame_sticker_trial_start", String(start));
    }
    const elapsedDays = Math.floor((Date.now() - start) / 86400000);
    const daysLeft = Math.max(0, 7 - elapsedDays);
    if (daysLeft > 0) {
      return { active: true, isPremium: false, daysLeft, label: `🎁 ${daysLeft}d Free Trial` };
    }
    return { active: false, isPremium: false, daysLeft: 0, label: "🔒 Trial Ended" };
  }

  async function unlockPremiumStickers() {
    const fp = state.featurePricing || { sticker_premium_stars: 1, sticker_premium_coins: 500 };
    const starCost = fp.sticker_premium_stars || 1;
    const coinCost = fp.sticker_premium_coins ?? 500;

    const useStars = confirm(
      `💎 Unlock All Premium Stickers & VIP Features permanently for just ${starCost} ⭐ Star?\n\n(Click OK to pay ${starCost} ⭐ Star, or Cancel to use ${coinCost} 🪙 Coins)`
    );

    if (useStars) {
      try {
        const res = await fetch("/api/stars/create-invoice", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            pack_id: "pack_sticker_premium",
            init_data: tg?.initData || "",
            guest_id: state.userId || "guest",
          }),
        });
        const data = await res.json();
        if (res.ok && data.invoice_link && tg?.openInvoice && !data.mock) {
          tg.openInvoice(data.invoice_link, (status) => {
            if (status === "paid") {
              activatePremiumStickersLocal({ syncMethod: null });
            }
          });
          return true;
        }
        // Mock/dev or web browser instant 1-star promo unlock
        if (res.ok) {
          activatePremiumStickersLocal({ syncMethod: "mock_stars" });
          return true;
        }
      } catch (_) {}
    }

    const curCoins = parseInt(localStorage.getItem("flipster_coins") || "1250", 10);
    if (curCoins < coinCost) {
      alert(`⚠️ Need ${coinCost} Coins (or ${starCost} ⭐ Star) to unlock Premier & Stickers!`);
      return false;
    }
    if (!confirm(`💎 Unlock Premier Ad-Free & Stickers permanently for ${coinCost} Coins?`)) return false;
    const nextCoins = curCoins - coinCost;
    localStorage.setItem("flipster_coins", String(nextCoins));
    const coinValEl = document.getElementById("coinVal");
    if (coinValEl) coinValEl.textContent = nextCoins.toLocaleString();
    activatePremiumStickersLocal({ syncMethod: "coins" });
    return true;
  }

  function updatePremierTierUI() {
    const isPrem = Boolean(state.isPremier);
    const profBtn = document.getElementById("btnProfGoPremier");
    if (profBtn) {
      profBtn.innerHTML = isPrem
        ? `<i data-lucide="crown" class="lucide-xs anim-float"></i> <span>Premier Active</span>`
        : `<i data-lucide="crown" class="lucide-xs anim-float"></i> <span>Go Premier</span>`;
      profBtn.classList.toggle("primary", isPrem);
      profBtn.classList.toggle("secondary", !isPrem);
      if (window.lucide) window.lucide.createIcons({ nodes: [profBtn] });
    }
    const card = document.getElementById("shopPremierPassCard");
    const sub = document.getElementById("shopPremierSub");
    const buyBtn = document.getElementById("btnBuyPremierPass");
    const vipStars = state.featurePricing?.vip_pass_stars || 1;
    if (card) card.classList.toggle("is-premier", isPrem);
    if (sub) {
      sub.textContent = isPrem
        ? "Full-screen ads stopped permanently on your account!"
        : "Stop automatic fullscreen video ads permanently";
    }
    if (buyBtn) {
      buyBtn.disabled = isPrem;
      buyBtn.textContent = isPrem ? "✅ Premier Active" : `👑 Upgrade ${vipStars} ⭐`;
    }
    if (window.lucide) window.lucide.createIcons();
  }

  async function upgradeToPremierPass() {
    if (state.isPremier) {
      showAdToast?.("👑 Premier Ad-Free Pass is already active!");
      return;
    }
    const vipStars = state.featurePricing?.vip_pass_stars || 1;
    const coinCost = state.featurePricing?.sticker_premium_coins ?? 500;
    const buyBtn = document.getElementById("btnBuyPremierPass");
    if (buyBtn) {
      buyBtn.disabled = true;
      buyBtn.textContent = "⏳ Opening...";
    }
    try {
      const res = await fetch("/api/stars/create-invoice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pack_id: "pack_vip_premier",
          init_data: tg?.initData || "",
          guest_id: state.userId || "guest",
        }),
      });
      const data = await res.json();
      if (res.ok && data.invoice_link && tg?.openInvoice && !data.mock) {
        tg.openInvoice(data.invoice_link, (status) => {
          if (status === "paid") {
            state.isPremier = true;
            updatePremierTierUI();
            if (typeof stopAllForcedAutoAds === "function") stopAllForcedAutoAds();
            triggerConfetti?.();
            alert("👑 Premier Ad-Free Pass activated! Fullscreen ads are now stopped.");
            closeStarsShop?.();
          }
        });
        return;
      }
      if (res.ok && data.mock) {
        const act = await fetch("/api/premier/activate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            init_data: tg?.initData || "",
            guest_id: state.userId || "guest",
            guest_name: state.userName || "Player",
            method: "mock_stars",
          }),
        });
        if (act.ok) {
          state.isPremier = true;
          updatePremierTierUI();
          if (typeof stopAllForcedAutoAds === "function") stopAllForcedAutoAds();
          triggerConfetti?.();
          alert(`👑 Premier Ad-Free Pass activated (${vipStars} ⭐)! Fullscreen ads are now stopped.`);
          closeStarsShop?.();
          return;
        }
      }
      if (confirm(`Upgrade to Premier Ad-Free using ${coinCost} Coins?`)) {
        const act = await fetch("/api/premier/activate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            init_data: tg?.initData || "",
            guest_id: state.userId || "guest",
            guest_name: state.userName || "Player",
            method: "coins",
          }),
        });
        const actData = await act.json().catch(() => ({}));
        if (act.ok) {
          state.isPremier = true;
          if (Number.isFinite(actData.coins)) {
            localStorage.setItem("flipster_coins", String(actData.coins));
            const cv = document.getElementById("coinVal");
            if (cv) cv.textContent = Number(actData.coins).toLocaleString();
          }
          updatePremierTierUI();
          if (typeof stopAllForcedAutoAds === "function") stopAllForcedAutoAds();
          triggerConfetti?.();
          alert("👑 Premier Ad-Free Pass activated!");
          closeStarsShop?.();
        } else {
          alert(actData.detail || "Could not unlock Premier.");
        }
      }
    } catch (err) {
      alert(`Premier upgrade failed: ${err?.message || "Network error"}`);
    } finally {
      updatePremierTierUI();
    }
  }

  document.getElementById("btnBuyPremierPass")?.addEventListener("click", upgradeToPremierPass);
  document.getElementById("btnProfGoPremier")?.addEventListener("click", () => {
    haptic("light");
    if (state.isPremier) {
      showAdToast?.("👑 You already have Premier (Ad-Free)!");
    } else {
      openStarsShop();
    }
  });

  function activatePremiumStickersLocal({ syncMethod = "coins" } = {}) {
    localStorage.setItem("minigame_sticker_premium", "true");
    state.isPremier = true;
    if (typeof updatePremierTierUI === "function") updatePremierTierUI();
    if (syncMethod) {
      fetch("/api/premier/activate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          init_data: tg?.initData || "",
          guest_id: state.userId || "guest",
          guest_name: state.userName || "Player",
          method: syncMethod,
        }),
      }).catch(() => {});
    }
    if (state.profile) renderProfileSummary(state.profile);
    initStickerPicker();
    triggerMagicalScreenReaction({ type: "reaction", emoji: "💎", fx: "rain", senderName: "Premier Unlocked", isSelf: true });
  }

  function triggerMagicalScreenReaction({ type, emoji, sticker_id, fx, senderName, isSelf }) {
    const overlay = document.getElementById("screenReactionOverlay");
    if (!overlay) return;

    const sticker = sticker_id && MINIGAME_STICKERS[sticker_id] ? MINIGAME_STICKERS[sticker_id] : null;
    const resolvedFx = fx || (sticker ? sticker.fx : "float");
    const displayEmoji = emoji || (sticker ? sticker.emoji : "🔥");
    const titleText = sticker ? sticker.title : displayEmoji;

    // 1. Top Reaction Announcement Toast Pill
    const toast = document.getElementById("reactionToastPill");
    if (toast) {
      const fromWho = isSelf ? "You" : (senderName || "Opponent");
      toast.innerHTML = `
        <span class="rtp-icon">${sticker ? sticker.emoji : displayEmoji}</span>
        <span class="rtp-text"><strong>${escapeHtml(fromWho)}</strong> sent ${escapeHtml(titleText)}!</span>
      `;
      toast.classList.remove("hidden");
      toast.classList.add("show");
      if (toast._timer) clearTimeout(toast._timer);
      toast._timer = setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.classList.add("hidden"), 300);
      }, 2200);
    }

    // 2. Telegram Haptics
    try {
      if (resolvedFx === "blast") {
        tg?.HapticFeedback?.impactOccurred("heavy");
      } else {
        tg?.HapticFeedback?.impactOccurred("medium");
      }
    } catch (_) {}

    // 3. Screen-Shake effect if blast
    if (resolvedFx === "blast") {
      const shakeTarget = document.getElementById("view-battle") || document.getElementById("view-player") || document.body;
      shakeTarget.classList.remove("screen-reaction-shaking");
      void shakeTarget.offsetWidth;
      shakeTarget.classList.add("screen-reaction-shaking");
      setTimeout(() => shakeTarget.classList.remove("screen-reaction-shaking"), 400);
    }

    // 4. Viewport size
    const w = window.innerWidth || document.documentElement.clientWidth;
    const h = window.innerHeight || document.documentElement.clientHeight;

    if (resolvedFx === "rocket") {
      spawnRocketCruiseEffect(overlay, sticker, displayEmoji, w, h);
    } else if (resolvedFx === "blast") {
      spawnBlastExplosionEffect(overlay, sticker, displayEmoji, w, h);
    } else if (resolvedFx === "rain") {
      spawnGoldRainEffect(overlay, sticker, displayEmoji, w, h);
    } else {
      spawnFloatSkySurgeEffect(overlay, sticker, displayEmoji, w, h);
    }
  }

  function spawnFloatSkySurgeEffect(overlay, sticker, emoji, w, h) {
    const hero = document.createElement("div");
    hero.className = "magical-particle";
    if (sticker) {
      hero.innerHTML = sticker.svg;
      hero.classList.add("magical-hero-svg");
      hero.style.width = "130px";
      hero.style.height = "130px";
    } else {
      hero.textContent = emoji || "🔥";
      hero.classList.add("magical-hero-emoji");
      hero.style.fontSize = "88px";
    }

    const startX = w * (0.35 + Math.random() * 0.3);
    const startY = h * 0.82;
    hero.style.left = `${startX}px`;
    hero.style.top = `${startY}px`;
    overlay.appendChild(hero);

    const companions = [];
    const compCount = 12;
    const miniPool = [emoji || "🔥", "✨", "✦", "★", "💖", "⚡"];
    for (let i = 0; i < compCount; i++) {
      const comp = document.createElement("div");
      comp.className = "magical-particle";
      comp.textContent = miniPool[i % miniPool.length];
      comp.style.fontSize = `${20 + Math.random() * 26}px`;
      const cx = w * (0.1 + Math.random() * 0.8);
      const cy = h * (0.7 + Math.random() * 0.25);
      comp.style.left = `${cx}px`;
      comp.style.top = `${cy}px`;
      overlay.appendChild(comp);
      companions.push({
        el: comp,
        x: cx,
        y: cy,
        vy: 3 + Math.random() * 5,
        freq: 2 + Math.random() * 3,
        phase: Math.random() * Math.PI * 2,
        amp: 15 + Math.random() * 35,
        rot: 0,
        rotSpeed: (Math.random() - 0.5) * 8,
      });
    }

    const startTime = performance.now();
    const duration = 2400;

    function frame(now) {
      const elapsed = now - startTime;
      const p = elapsed / duration;
      if (p >= 1) {
        hero.remove();
        companions.forEach((c) => c.el.remove());
        return;
      }

      // Hero movement
      const heroY = startY - p * (h * 0.88);
      const heroX = startX + Math.sin(p * 9) * 45;
      const heroScale = p < 0.2 ? (0.2 + (p / 0.2) * 1.1) : (1.3 - (p - 0.2) * 0.4);
      const heroOpacity = p > 0.75 ? Math.max(0, 1 - (p - 0.75) / 0.25) : 1;
      const heroRot = Math.sin(p * 8) * 14;
      hero.style.transform = `translate3d(${heroX - startX}px, ${heroY - startY}px, 0) scale(${heroScale}) rotate(${heroRot}deg)`;
      hero.style.opacity = heroOpacity;

      // Companion particles
      companions.forEach((c) => {
        c.y -= c.vy;
        const curX = c.x + Math.sin(p * 12 + c.phase) * c.amp;
        c.rot += c.rotSpeed;
        const compOpacity = p > 0.7 ? Math.max(0, 1 - (p - 0.7) / 0.3) : 1;
        c.el.style.transform = `translate3d(${curX - c.x}px, ${c.y - (h * 0.7)}px, 0) rotate(${c.rot}deg)`;
        c.el.style.opacity = compOpacity;
      });

      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function spawnRocketCruiseEffect(overlay, sticker, emoji, w, h) {
    const rocket = document.createElement("div");
    rocket.className = "magical-particle";
    if (sticker) {
      rocket.innerHTML = sticker.svg;
      rocket.classList.add("magical-hero-svg");
      rocket.style.width = "120px";
      rocket.style.height = "120px";
    } else {
      rocket.textContent = "🚀";
      rocket.style.fontSize = "82px";
    }

    const startX = -80;
    const startY = h * 0.88;
    const targetX = w + 120;
    const targetY = h * 0.08;
    rocket.style.left = "0px";
    rocket.style.top = "0px";
    overlay.appendChild(rocket);

    const startTime = performance.now();
    const duration = 1600;
    let lastSmokeTime = 0;
    const trailParticles = [];

    function frame(now) {
      const elapsed = now - startTime;
      const p = elapsed / duration;
      if (p >= 1) {
        rocket.remove();
        trailParticles.forEach((t) => t.el.remove());
        return;
      }

      // Supersonic trajectory
      const curX = startX + p * (targetX - startX);
      const curY = startY + p * (targetY - startY) + Math.sin(p * 10) * 18;
      const angle = Math.atan2(targetY - startY, targetX - startX) * (180 / Math.PI) + 90;

      rocket.style.transform = `translate3d(${curX}px, ${curY}px, 0) rotate(${angle}deg) scale(${1 + Math.sin(p * Math.PI) * 0.3})`;
      rocket.style.opacity = p > 0.9 ? (1 - (p - 0.9) / 0.1) : 1;

      // Spawn trailing fiery smoke every 40ms
      if (now - lastSmokeTime > 40 && p < 0.9) {
        lastSmokeTime = now;
        const smoke = document.createElement("div");
        smoke.className = "magical-particle";
        smoke.textContent = Math.random() > 0.4 ? "✨" : "🔥";
        smoke.style.fontSize = `${16 + Math.random() * 20}px`;
        smoke.style.left = `${curX + (Math.random() - 0.5) * 20}px`;
        smoke.style.top = `${curY + (Math.random() - 0.5) * 20}px`;
        overlay.appendChild(smoke);
        trailParticles.push({
          el: smoke,
          birth: now,
          life: 600,
          vx: (Math.random() - 0.5) * 3,
          vy: 2 + Math.random() * 3,
          curX: curX,
          curY: curY,
        });
      }

      // Update trailing particles
      for (let i = trailParticles.length - 1; i >= 0; i--) {
        const tp = trailParticles[i];
        const age = now - tp.birth;
        if (age >= tp.life) {
          tp.el.remove();
          trailParticles.splice(i, 1);
        } else {
          const frac = age / tp.life;
          tp.curX += tp.vx;
          tp.curY += tp.vy;
          tp.el.style.transform = `translate3d(${tp.curX}px, ${tp.curY}px, 0) scale(${1 - frac * 0.5})`;
          tp.el.style.opacity = 1 - frac;
        }
      }

      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function spawnBlastExplosionEffect(overlay, sticker, emoji, w, h) {
    const center = document.createElement("div");
    center.className = "magical-particle";
    if (sticker) {
      center.innerHTML = sticker.svg;
      center.classList.add("magical-hero-svg");
      center.style.width = "140px";
      center.style.height = "140px";
    } else {
      center.textContent = emoji || "💣";
      center.style.fontSize = "94px";
    }
    const cx = w * 0.5;
    const cy = h * 0.46;
    center.style.left = `${cx}px`;
    center.style.top = `${cy}px`;
    overlay.appendChild(center);

    const startTime = performance.now();
    const pulseDuration = 380;
    const shards = [];

    function frame(now) {
      const elapsed = now - startTime;
      if (elapsed < pulseDuration) {
        // Warning Pulse
        const p = elapsed / pulseDuration;
        const scale = 0.3 + p * 1.1;
        center.style.transform = `translate3d(-50%, -50%, 0) scale(${scale})`;
        center.style.opacity = Math.min(1, p * 3);
        requestAnimationFrame(frame);
      } else if (shards.length === 0) {
        // DETONATE!
        center.style.display = "none";
        const shardCount = 28;
        const shardPool = ["🔥", "💥", "⚡", "✨", "💣", "✦", "★"];
        for (let i = 0; i < shardCount; i++) {
          const s = document.createElement("div");
          s.className = "magical-particle";
          s.textContent = shardPool[i % shardPool.length];
          s.style.fontSize = `${20 + Math.random() * 26}px`;
          s.style.left = `${cx}px`;
          s.style.top = `${cy}px`;
          overlay.appendChild(s);
          const rad = (i / shardCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
          const speed = 10 + Math.random() * 18;
          shards.push({
            el: s,
            x: 0,
            y: 0,
            vx: Math.cos(rad) * speed,
            vy: Math.sin(rad) * speed,
            rot: 0,
            rotSpeed: (Math.random() - 0.5) * 20,
          });
        }
        requestAnimationFrame(frame);
      } else {
        // Shards flying outward
        const p = (elapsed - pulseDuration) / 1400;
        if (p >= 1) {
          center.remove();
          shards.forEach((s) => s.el.remove());
          return;
        }

        shards.forEach((s) => {
          s.x += s.vx;
          s.y += s.vy;
          s.vx *= 0.94;
          s.vy = s.vy * 0.94 + 0.3; // gravity
          s.rot += s.rotSpeed;
          s.el.style.transform = `translate3d(calc(-50% + ${s.x}px), calc(-50% + ${s.y}px), 0) scale(${1 - p * 0.4}) rotate(${s.rot}deg)`;
          s.el.style.opacity = Math.max(0, 1 - p * 1.2);
        });

        requestAnimationFrame(frame);
      }
    }
    requestAnimationFrame(frame);
  }

  function spawnGoldRainEffect(overlay, sticker, emoji, w, h) {
    const rainCount = 28;
    const pool = ["👑", "🪙", "🏆", "💎", "🎉", "✨", "★"];
    const drops = [];

    for (let i = 0; i < rainCount; i++) {
      const drop = document.createElement("div");
      drop.className = "magical-particle";
      if (sticker && i === 0) {
        drop.innerHTML = sticker.svg;
        drop.style.width = "90px";
        drop.style.height = "90px";
      } else {
        drop.textContent = pool[i % pool.length];
        drop.style.fontSize = `${24 + Math.random() * 26}px`;
      }
      const x = w * (0.05 + Math.random() * 0.9);
      const y = -60 - Math.random() * 120;
      drop.style.left = `${x}px`;
      drop.style.top = "0px";
      overlay.appendChild(drop);
      drops.push({
        el: drop,
        x: x,
        y: y,
        vy: 4 + Math.random() * 6,
        rot: 0,
        rotSpeed: (Math.random() - 0.5) * 10,
        swayAmp: 10 + Math.random() * 25,
        phase: Math.random() * Math.PI * 2,
      });
    }

    const startTime = performance.now();
    const duration = 2600;

    function frame(now) {
      const elapsed = now - startTime;
      const p = elapsed / duration;
      if (p >= 1) {
        drops.forEach((d) => d.el.remove());
        return;
      }

      drops.forEach((d) => {
        d.y += d.vy;
        d.rot += d.rotSpeed;
        const sway = Math.sin(p * 10 + d.phase) * d.swayAmp;
        const curY = d.y;
        const dropOpacity = curY > h * 0.85 ? Math.max(0, 1 - (curY - h * 0.85) / (h * 0.15)) : 1;
        d.el.style.transform = `translate3d(${sway}px, ${curY}px, 0) rotate(${d.rot}deg)`;
        d.el.style.opacity = dropOpacity;
      });

      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function sendMatchReaction(emoji, fx = "float") {
    triggerMagicalScreenReaction({
      type: "reaction",
      emoji: emoji,
      fx: fx,
      senderName: state.userName || "You",
      isSelf: true,
    });

    if (state.ws && state.ws.readyState === WebSocket.OPEN) {
      sendWs({
        type: "reaction",
        emoji: emoji,
        fx: fx,
      });
    }

    document.getElementById("inGameReactionDock")?.classList.add("hidden");
  }

  function sendMatchSticker(stickerId) {
    const s = MINIGAME_STICKERS[stickerId];
    if (!s) return;

    const sub = getStickerSubscriptionStatus();
    if (s.premium && !sub.active) {
      unlockPremiumStickers();
      return;
    }

    triggerMagicalScreenReaction({
      type: "sticker",
      sticker_id: stickerId,
      fx: s.fx,
      senderName: state.userName || "You",
      isSelf: true,
    });

    if (state.ws && state.ws.readyState === WebSocket.OPEN) {
      sendWs({
        type: "sticker",
        sticker_id: stickerId,
        fx: s.fx,
      });
    }

    toggleStickersTray(false);
    document.getElementById("inGameReactionDock")?.classList.add("hidden");
  }

  let activeStickerPack = "all";

  function initStickerPicker(packFilter) {
    if (packFilter) activeStickerPack = packFilter;

    const banner = document.getElementById("stickerTrialBanner");
    const sub = getStickerSubscriptionStatus();
    if (banner) {
      banner.textContent = sub.isPremium ? "💎 PREMIUM ACTIVE" : sub.active ? `${sub.label} • Upgrade 💎` : "🔒 Unlock Premium (500 🪙)";
      banner.classList.toggle("premium-active", sub.isPremium);
      if (!banner.dataset.wired) {
        banner.dataset.wired = "true";
        banner.addEventListener("click", () => {
          if (!getStickerSubscriptionStatus().isPremium) {
            unlockPremiumStickers();
          }
        });
      }
    }

    const tabsWrap = document.getElementById("stickerPackTabs");
    if (tabsWrap && !tabsWrap.dataset.wired) {
      tabsWrap.dataset.wired = "true";
      tabsWrap.querySelectorAll(".sp-tab-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          haptic("light");
          tabsWrap.querySelectorAll(".sp-tab-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          initStickerPicker(btn.dataset.pack || "all");
        });
      });
    }

    const grid = document.getElementById("stickerCardsGrid");
    if (!grid) return;
    grid.innerHTML = "";

    Object.values(MINIGAME_STICKERS).forEach((s) => {
      const sPack = s.pack || STICKER_PACK_MAP[s.id] || "originals";
      if (activeStickerPack !== "all" && sPack !== activeStickerPack) return;

      const card = document.createElement("div");
      card.className = "sticker-card";
      const premBadge = s.premium ? `<span class="sticker-premium-tag">${sub.active ? "PRO ★" : "🔒 PRO"}</span>` : "";
      card.innerHTML = `
        ${premBadge}
        <div class="sticker-art-wrap">${s.svg}</div>
        <div class="sticker-lbl">${s.title}</div>
        <div class="sticker-tag">${s.tag}</div>
      `;
      card.addEventListener("click", () => {
        sendMatchSticker(s.id);
      });
      grid.appendChild(card);
    });
  }

  let unreadChatCount = 0;
  let isChatOpen = false;

  function appendMatchChatMessage(msg) {
    const list = document.getElementById("chatMessagesList");
    if (!list) return;
    const isSelf = msg.sender_id === state.userId;
    const row = document.createElement("div");
    row.className = `chat-msg-row ${isSelf ? "self" : "opp"}`;
    const name = escapeHtml(msg.sender_name || (isSelf ? "You" : "Opponent"));

    if (msg.type === "sticker" && msg.sticker_id && MINIGAME_STICKERS[msg.sticker_id]) {
      const s = MINIGAME_STICKERS[msg.sticker_id];
      row.innerHTML = `
        <div class="chat-msg-author">${name}</div>
        <div class="chat-sticker-bubble" data-sticker="${s.id}" title="Tap to re-blast!">
          <div class="csb-art">${s.svg}</div>
          <div class="csb-caption">${s.title}</div>
        </div>
      `;
      row.querySelector(".chat-sticker-bubble")?.addEventListener("click", () => {
        triggerMagicalScreenReaction({
          type: "sticker",
          sticker_id: s.id,
          fx: s.fx,
          senderName: isSelf ? "You" : name,
          isSelf: isSelf,
        });
      });
    } else if (msg.type === "reaction" && msg.emoji) {
      row.innerHTML = `
        <div class="chat-msg-author">${name}</div>
        <div class="chat-reaction-bubble" title="Tap to re-blast!">${msg.emoji}</div>
      `;
      row.querySelector(".chat-reaction-bubble")?.addEventListener("click", () => {
        triggerMagicalScreenReaction({
          type: "reaction",
          emoji: msg.emoji,
          fx: msg.fx || "float",
          senderName: isSelf ? "You" : name,
          isSelf: isSelf,
        });
      });
    } else {
      const text = escapeHtml(msg.text || "");
      row.innerHTML = `
        <div class="chat-msg-author">${name}</div>
        <div class="chat-bubble">${text}</div>
      `;
    }

    list.appendChild(row);
    list.scrollTop = list.scrollHeight;

    if (!isChatOpen && !isSelf) {
      unreadChatCount++;
      const badge = document.getElementById("chatBadge");
      if (badge) {
        badge.textContent = unreadChatCount > 9 ? "9+" : unreadChatCount;
        badge.classList.remove("hidden");
      }
      try { tg?.HapticFeedback?.notificationOccurred("warning"); } catch (_) {}
    }
  }

  function toggleMatchChat(open) {
    const modal = document.getElementById("matchChatModal");
    if (!modal) return;
    if (open === undefined) open = modal.classList.contains("hidden");
    isChatOpen = open;
    if (open) {
      modal.classList.remove("hidden");
      unreadChatCount = 0;
      const badge = document.getElementById("chatBadge");
      if (badge) badge.classList.add("hidden");
      initStickerPicker();
      const inp = document.getElementById("chatInputText");
      if (inp) inp.focus();
    } else {
      modal.classList.add("hidden");
      document.getElementById("stickerPickerTray")?.classList.add("hidden");
      document.getElementById("btnToggleStickerTray")?.classList.remove("active");
    }
  }

  function sendMatchChat(text) {
    if (!text || !text.trim()) return;
    sendWs({ type: "chat", text: text.trim() });
  }

  function updatePlayerCards() {
    const room = state.room;
    if (!room) return;
    const selfP = room.players.find((p) => p.user_id === state.userId) || room.players[0];
    const oppP = room.players.find((p) => p.user_id !== selfP?.user_id);

    const selfCard = document.getElementById("selfCard");
    const oppCard = document.getElementById("opponentCard");
    const isChess = room.game_type === "chess";

    const oppAv = document.getElementById("oppAvatarBox");
    const selfAv = document.getElementById("selfAvatarBox");
    const AVATAR_MAP = {
      chess: { opp: "♞", self: "♙" },
      othello: { opp: "●", self: "○" },
      connect4: { opp: "🔴", self: "🟡" },
      tictactoe: { opp: "✕", self: "○" },
    };
    const avSet = AVATAR_MAP[room.game_type] || { opp: "🎮", self: "👤" };
    if (oppAv) oppAv.textContent = avSet.opp;
    if (selfAv) selfAv.textContent = avSet.self;

    if (selfP) {
      let extra = "";
      if (room.game_type === "othello" && room.counts) extra = ` • ${room.counts[selfP.role] ?? 0}`;
      const nameEl = document.getElementById("selfName") || selfCard?.querySelector(".p-name");
      const eloEl = document.getElementById("selfElo") || selfCard?.querySelector(".p-elo");
      const clockEl = document.getElementById("selfClock") || selfCard?.querySelector(".p-clock");
      if (nameEl) nameEl.textContent = `${selfP.name}${extra}`;
      if (eloEl) {
        const formattedElo = Number(selfP.elo || 1200).toLocaleString();
        eloEl.textContent = isChess ? `${formattedElo} ELO · You` : `🏆 ${selfP.wins || 0} Wins · You`;
      }
      if (clockEl) clockEl.textContent = formatClock(selfP.clock);
      selfCard?.classList.toggle("active-turn", room.status === "active" && room.turn_role === selfP.role);
    }

    if (oppP) {
      let extra = "";
      if (room.game_type === "othello" && room.counts) extra = ` • ${room.counts[oppP.role] ?? 0}`;
      const nameEl = document.getElementById("oppName") || oppCard?.querySelector(".p-name");
      const eloEl = document.getElementById("oppElo") || oppCard?.querySelector(".p-elo");
      const clockEl = document.getElementById("oppClock") || oppCard?.querySelector(".p-clock");
      const dotEl = document.getElementById("oppStatusDot");
      const cleanOppName = oppP.is_ai ? String(oppP.name || "Arena AI").replace(/^🤖\s*/, "") : oppP.name;
      if (nameEl) nameEl.textContent = `${cleanOppName}${extra}`;
      const oppRating = oppP.is_ai
        ? "AI opponent · Ready"
        : isChess
        ? `${Number(oppP.elo || 1200).toLocaleString()} ELO · Rival`
        : `🏆 ${oppP.wins || 0} Wins · Rival`;
      if (eloEl) eloEl.textContent = oppRating;
      if (clockEl) clockEl.textContent = oppP.is_ai ? "∞" : formatClock(oppP.clock);
      if (dotEl) dotEl.classList.add("active");
      oppCard?.classList.toggle("active-turn", room.status === "active" && room.turn_role === oppP.role);
    } else {
      const nameEl = document.getElementById("oppName") || oppCard?.querySelector(".p-name");
      const eloEl = document.getElementById("oppElo") || oppCard?.querySelector(".p-elo");
      const clockEl = document.getElementById("oppClock") || oppCard?.querySelector(".p-clock");
      const dotEl = document.getElementById("oppStatusDot");
      if (nameEl) nameEl.textContent = "Waiting for opponent...";
      if (eloEl) eloEl.textContent = isChess ? "Open slot · Invite" : "Open slot · Ready";
      if (clockEl) clockEl.textContent = "--:--";
      if (dotEl) dotEl.classList.remove("active");
      oppCard?.classList.remove("active-turn");
    }
  }

  function parseFenBoard(fen) {
    return fen
      .split(" ")[0]
      .split("/")
      .map((row) => {
        const out = [];
        for (const ch of row) {
          if (/[1-8]/.test(ch)) for (let i = 0; i < Number(ch); i++) out.push("");
          else out.push(ch);
        }
        return out;
      });
  }

  function renderMatch() {
    const room = state.room;
    if (!room) return;

    try {
      const roomBadge = document.getElementById("roomBadge");
      if (roomBadge) roomBadge.textContent = `Room: ${room.room_id}`;
      const specPill = document.getElementById("specPill");
      if (specPill) specPill.textContent = `👁️ ${room.spectators || 0}`;
      updatePlayerCards();
    } catch (err) {
      console.warn("Error updating player cards/header in match:", err);
    }

    const selfP = room.players.find((p) => p.user_id === state.userId);
    const oppP = room.players.find((p) => p.user_id !== selfP?.user_id);
    const isSpectator = !selfP;
    const myTurn = !isSpectator && room.status === "active" && selfP.role === room.turn_role;

    const banner = document.getElementById("statusBanner");
    if (banner) {
      banner.classList.remove("my-turn", "waiting-turn");
      if (room.status === "waiting") {
        banner.textContent = `Share code ${room.room_id} or tap Invite`;
        banner.classList.add("waiting-turn");
      } else if (room.status === "finished") {
        if (room.winner_role === "Draw") banner.textContent = `Draw · ${room.reason || "Draw"}`;
        else {
          const winP = room.players.find((p) => p.role === room.winner_role);
          const cleanWin = winP ? String(winP.name || "").replace(/^🤖\s*/, "") : room.winner_role;
          banner.textContent = `${cleanWin} wins · ${room.reason}`;
        }
        banner.classList.add("waiting-turn");
      } else if (isSpectator) {
        const active = room.players.find((p) => p.role === room.turn_role);
        banner.textContent = `Spectating · ${active ? active.name : room.turn_role}'s turn`;
        banner.classList.add("waiting-turn");
      } else {
        let sideNote = "";
        if (room.game_type === "chess") {
          sideNote = (selfP.role === "w" || selfP.role === "white") ? "Playing white" : "Playing black";
        } else if (room.game_type === "othello") {
          sideNote = selfP.role === "B" ? "Playing dark" : "Playing light";
        } else if (room.game_type === "connect4") {
          sideNote = selfP.role === "R" ? "Playing red" : "Playing yellow";
        } else if (room.game_type === "tictactoe") {
          sideNote = `Playing ${selfP.role}`;
        }
        const checkNote = room.in_check ? " · Check!" : "";
        banner.textContent = (myTurn ? (sideNote ? `Your turn · ${sideNote}` : "Your turn") : "Opponent's turn") + checkNote;
        banner.classList.add(myTurn ? "my-turn" : "waiting-turn");
      }
    }

    // Match Result Celebration Pop-up
    if (room.status === "active") {
      state.resultModalShown = false;
      state.lastArenaGameStats = null;
      document.getElementById("btnReopenMatchResult")?.remove();
      document.getElementById("modalMatchResult")?.classList.add("hidden");
    } else if (room.status === "finished") {
      if (!state.resultModalShown) {
        state.resultModalShown = true;
        const modal = document.getElementById("modalMatchResult");
      if (modal) {
        const isDraw = room.winner_role === "Draw";
        const isWin = !isDraw && selfP && room.winner_role === selfP.role;
        const iconEl = document.getElementById("resultModalIcon");
        const titleEl = document.getElementById("resultModalTitle");
        const subEl = document.getElementById("resultModalSubtitle");
        const statsEl = document.getElementById("resultModalStats");
        const pillEl = document.getElementById("resultGamePill");
        const vsBarEl = document.getElementById("resultVsBar");
        const gameTitle = room.game_type === "chess" ? "Chess" : (room.game_type === "tictactoe" ? "XO Blitz" : String(room.game_type || "Arena").replace("_", " ").toUpperCase());

        if (pillEl) {
          pillEl.textContent = `${gameTitle} • ${room.reason || "Match Over"}`;
        }

        if (isDraw) {
          if (iconEl) iconEl.textContent = "🤝";
          if (titleEl) {
            titleEl.textContent = "DRAW!";
            titleEl.className = "result-title draw";
          }
          if (subEl) subEl.textContent = room.reason || "The match ended in a draw!";
          playMatchResultAudio("draw");
          try { tg?.HapticFeedback?.notificationOccurred("warning"); } catch (_) {}
        } else if (isWin) {
          if (iconEl) iconEl.textContent = "🏆";
          if (titleEl) {
            titleEl.textContent = "VICTORY!";
            titleEl.className = "result-title win";
          }
          if (subEl) subEl.textContent = `You defeated ${oppP ? oppP.name : "opponent"}!`;
          playMatchResultAudio("win");
          try { tg?.HapticFeedback?.notificationOccurred("success"); } catch (_) {}
        } else {
          if (iconEl) iconEl.textContent = "💔";
          if (titleEl) {
            titleEl.textContent = "DEFEAT";
            titleEl.className = "result-title loss";
          }
          if (subEl) subEl.textContent = `${oppP ? oppP.name : "Opponent"} won the round`;
          playMatchResultAudio("loss");
          try { tg?.HapticFeedback?.notificationOccurred("error"); } catch (_) {}
        }

        const gs = state.lastArenaGameStats || {};
        if (vsBarEl) {
          const isP1 = Boolean(selfP && room.players?.[0] && selfP.user_id === room.players[0].user_id);
          const myLiveScore = gs.score !== undefined ? gs.score : (isP1 ? room.state?.p1_score : room.state?.p2_score);
          const oppLiveScore = isP1 ? room.state?.p2_score : room.state?.p1_score;
          if (myLiveScore !== undefined || oppLiveScore !== undefined) {
            vsBarEl.innerHTML = `
              <div class="rvb-side">
                <div class="rvb-name">YOU (${escapeHtml(selfP?.name || "Player")})</div>
                <div class="rvb-score">${escapeHtml(String(myLiveScore ?? 0))}</div>
              </div>
              <div class="rvb-vs">VS</div>
              <div class="rvb-side">
                <div class="rvb-name">${escapeHtml(oppP?.name || "Opponent")}</div>
                <div class="rvb-score">${escapeHtml(String(oppLiveScore ?? 0))}</div>
              </div>
            `;
            vsBarEl.classList.remove("hidden");
          } else {
            vsBarEl.classList.add("hidden");
          }
        }

        if (statsEl) {
          const tiles = [];
          if (gs.score !== undefined) tiles.push(["Final Score", String(gs.score)]);
          if (gs.stage !== undefined) tiles.push(["Stage Reached", `Stage ${gs.stage}`]);
          else if (gs.level !== undefined) tiles.push(["Level Reached", `Lvl ${gs.level}`]);
          if (gs.knives !== undefined) tiles.push(["Knives Thrown", String(gs.knives)]);
          if (gs.apples !== undefined) tiles.push(["Apples Sliced", String(gs.apples)]);
          if (gs.sliced !== undefined) tiles.push(["Fruits Sliced", String(gs.sliced)]);
          if (gs.max_combo !== undefined) tiles.push(["Max Combo", `x${gs.max_combo}`]);
          tiles.push(["Outcome", room.reason || "Completed"]);
          tiles.push(["Mode", room.rated !== false ? "Ranked Match" : "Casual Match"]);
          statsEl.innerHTML = `<div class="result-stat-grid">${tiles.map(([lbl, val]) => `<div class="result-stat-tile"><div class="rst-label">${escapeHtml(lbl)}</div><div class="rst-val">${escapeHtml(val)}</div></div>`).join("")}</div>`;
        }
        modal.classList.remove("hidden");
      }
    }
  }

    document.getElementById("btnResign").classList.toggle("hidden", isSpectator || room.status !== "active");
    document.getElementById("btnRematch").classList.toggle("hidden", isSpectator || room.status !== "finished");

    const ticker = document.getElementById("chessMoveTicker");
    if (ticker) {
      if (room.game_type === "chess") {
        ticker.style.display = "block";
        const lastMove = room.state.last_move || (room.state.history && room.state.history.length ? room.state.history[room.state.history.length - 1] : null);
        if (lastMove) {
          ticker.textContent = typeof lastMove === "string" ? lastMove : `1. ${lastMove}`;
        } else {
          ticker.textContent = "1. Start";
        }
      } else {
        ticker.style.display = "none";
      }
    }
    const modePill = document.getElementById("matchModePill");
    if (modePill) {
      const isRated = room.rated !== false ? "Rated" : "Casual";
      modePill.innerHTML = `<i data-lucide="flame" class="lucide-xs"></i> 3+2 • ${isRated}`;
    }

    const gameDisplay = room.game_type === "chess" ? "Chess" : room.game_type === "othello" ? "Othello" : room.game_type === "connect4" ? "Connect 4" : room.game_type === "tictactoe" ? "XO Blitz" : (room.game_type || "Game").toUpperCase();
    const mTitle = document.getElementById("mobileGameTitle");
    const dTitle = document.getElementById("desktopGameTitle");
    if (mTitle) mTitle.textContent = gameDisplay;
    if (dTitle) dTitle.textContent = gameDisplay;
    const dOpp = document.getElementById("desktopOppName");
    if (dOpp) dOpp.textContent = oppP ? oppP.name : "Arena AI";

    const selfTurnBadge = document.getElementById("selfTurnBadge");
    if (selfTurnBadge) selfTurnBadge.classList.toggle("hidden", !myTurn || room.status !== "active");

    const dTurnTitle = document.getElementById("desktopTurnTitle");
    const dTurnSub = document.getElementById("desktopTurnSub");
    if (dTurnTitle && dTurnSub) {
      if (room.status === "finished") {
        dTurnTitle.textContent = "Match finished";
        dTurnSub.textContent = room.reason || "Game completed.";
      } else if (myTurn) {
        dTurnTitle.textContent = "Your move";
        dTurnSub.textContent = "Select a piece to make your move.";
      } else {
        dTurnTitle.textContent = "Opponent's turn";
        dTurnSub.textContent = `Waiting for ${oppP ? oppP.name : "opponent"}...`;
      }
    }

    const histArr = Array.isArray(room.state?.history) ? room.state.history : [];
    const dMoveCount = document.getElementById("desktopMoveCount");
    const dMoveHist = document.getElementById("desktopMoveHistory");
    if (dMoveCount) dMoveCount.textContent = `${histArr.length} ${histArr.length === 1 ? "move" : "moves"}`;
    if (dMoveHist) {
      dMoveHist.textContent = histArr.length ? histArr.join(" • ") : "The opening is yours.";
    }

    const isArcade = room.game_type === "knife_hit" || room.game_type === "fruit_slice" || room.game_type === "sheep_fight" || room.game_type === "virus_breaker";
    const isImmersiveArena = room.game_type === "virus_breaker" || room.game_type === "fruit_slice";
    views.match.classList.toggle("arena-mode-arcade", isArcade);
    views.match.classList.toggle("immersive-arena-fs", isImmersiveArena);

    const container = document.getElementById("boardContainer");
    if (!container) return;
    if (!isArcade) {
      container.innerHTML = "";
    }

    try {
      if (room.game_type === "chess") {
        renderChessBoard(container, room, selfP, myTurn);
        if (state.boardFlipped) {
          container.querySelector(".chess-board")?.classList.add("flipped");
        }
      }
      else if (room.game_type === "othello") renderOthelloBoard(container, room, myTurn);
      else if (room.game_type === "connect4") renderConnect4Board(container, room, myTurn);
      else if (isArcade) renderArcadeArenaGame(container, room, selfP);
      else renderTicTacToeBoard(container, room, myTurn);
    } catch (err) {
      console.error("Error rendering arena game board:", err);
    }
  }

  function renderArcadeArenaGame(container, room, selfP) {
    const oppP = room.players.find(p => p.user_id !== selfP?.user_id) || { name: "Rival", elo: 1200 };
    const isP1 = selfP?.role === "P1";
    const myScore = isP1 ? (room.state.p1_score || 0) : (room.state.p2_score || 0);
    const oppScore = isP1 ? (room.state.p2_score || 0) : (room.state.p1_score || 0);
    const myLvl = isP1 ? (room.state.p1_level || 1) : (room.state.p2_level || 1);
    const oppLvl = isP1 ? (room.state.p2_level || 1) : (room.state.p1_level || 1);

    const existingIframe = document.getElementById("arenaGameIframe");
    if (existingIframe && existingIframe.dataset.gameType === room.game_type) {
      const myScoreEl = document.getElementById("arenaMyScore");
      const oppScoreEl = document.getElementById("arenaOppScore");
      if (myScoreEl) myScoreEl.textContent = `${myScore} pts (Lvl ${myLvl})`;
      if (oppScoreEl) oppScoreEl.textContent = `${oppScore} pts (Lvl ${oppLvl})`;
      if (existingIframe.contentWindow) {
        existingIframe.contentWindow.postMessage({
          type: "opp_score_update",
          score: oppScore,
          level: oppLvl,
        }, "*");
      }
      return;
    }

    container.innerHTML = "";
    let gamePath = "/static/games/fruit_slice/index.html";
    if (room.game_type === "knife_hit") gamePath = "/static/games/knife_hit/index.html";
    else if (room.game_type === "sheep_fight") gamePath = "/static/games/sheep_fight/index.html";
    else if (room.game_type === "virus_breaker") gamePath = "/static/games/virus_breaker/index.html";

    const iframeSrc = buildGameUrlWithConfig(`${gamePath}?mode=arena&opp=${encodeURIComponent(oppP.name || "Rival")}`);

    const wrap = document.createElement("div");
    wrap.className = "arcade-arena-wrapper";
    wrap.innerHTML = `
      <div class="arcade-arena-header">
        <button id="btnLeaveArcadeMatch" class="btn-leave-arcade" title="Leave Match">✕</button>
        <div class="aah-player my-score">
          <span class="aah-label">YOU (${selfP?.name || "Player"})</span>
          <span class="aah-val" id="arenaMyScore">${myScore} pts (Lvl ${myLvl})</span>
        </div>
        <div class="aah-vs">⚡ 1v1 LIVE ⚡</div>
        <div class="aah-player opp-score">
          <span class="aah-label">${oppP.name || "Rival"}</span>
          <span class="aah-val" id="arenaOppScore">${oppScore} pts (Lvl ${oppLvl})</span>
        </div>
      </div>
      <iframe id="arenaGameIframe" src="${iframeSrc}" data-game-type="${room.game_type}" class="arcade-arena-iframe" allow="autoplay; fullscreen; gamepad"></iframe>
    `;

    container.appendChild(wrap);

    document.getElementById("btnLeaveArcadeMatch")?.addEventListener("click", () => {
      haptic("medium");
      if (confirm("Leave this active match and return to Arena?")) {
        sendWs({ type: "resign" });
        teardownArenaIframe();
        state.room = null;
        showView("battle");
      }
    });
  }

  function renderChessBoard(container, room, selfP, myTurn) {
    const grid = parseFenBoard(room.state.fen);
    const boardEl = document.createElement("div");
    boardEl.className = "chess-board";

    const flip = selfP?.role === "b";
    const legalMoves = room.legal_moves || [];
    const lastSquares = new Set(room.state.last_squares || []);
    const legalTargets = new Set(
      legalMoves
        .filter((uci) => state.selectedSquare && uci.startsWith(state.selectedSquare))
        .map((uci) => uci.slice(2, 4))
    );

    for (let vr = 0; vr < 8; vr++) {
      for (let vc = 0; vc < 8; vc++) {
        const r = flip ? 7 - vr : vr;
        const c = flip ? 7 - vc : vc;
        const sq = `${String.fromCharCode(97 + c)}${8 - r}`;
        const piece = grid[r][c];

        const sqEl = document.createElement("div");
        sqEl.className = `chess-sq ${(r + c) % 2 === 0 ? "light" : "dark"}`;
        if (lastSquares.has(sq)) sqEl.classList.add("last-move");
        if (state.selectedSquare === sq) sqEl.classList.add("selected");
        if (legalTargets.has(sq)) sqEl.classList.add(piece ? "capture" : "legal");

        // King In-Check Highlight
        if (room.in_check && piece) {
          const checkKingPiece = room.turn_role === "w" ? "K" : "k";
          if (piece === checkKingPiece) {
            sqEl.classList.add("in-check");
          }
        }

        // Lichess corner coordinate labels
        let coordHtml = "";
        if (vc === 0) {
          coordHtml += `<span class="coord-rank">${8 - r}</span>`;
        }
        if (vr === 7) {
          coordHtml += `<span class="coord-file">${String.fromCharCode(97 + c)}</span>`;
        }

        sqEl.innerHTML = (piece ? pieceSvg(piece) : "") + coordHtml;

        sqEl.addEventListener("click", () => {
          if (!myTurn) return;
          if (state.selectedSquare && legalTargets.has(sq)) {
            haptic("medium");
            let uciMove = `${state.selectedSquare}${sq}`;
            // Auto queen promotion if legal
            if (legalMoves.includes(`${uciMove}q`)) {
              uciMove += "q";
            }
            sendWs({ type: "move", uci: uciMove });
            state.selectedSquare = null;
            renderMatch();
            return;
          }
          const hasMoves = legalMoves.some((uci) => uci.startsWith(sq));
          if (hasMoves) {
            haptic("light");
            state.selectedSquare = state.selectedSquare === sq ? null : sq;
          } else {
            state.selectedSquare = null;
          }
          renderMatch();
        });

        boardEl.appendChild(sqEl);
      }
    }
    container.appendChild(boardEl);
  }

  function renderOthelloBoard(container, room, myTurn) {
    const boardEl = document.createElement("div");
    boardEl.className = "othello-board";
    const legalSet = new Set((room.legal_moves || []).map(([r, c]) => `${r},${c}`));
    const last = room.state.last_move;

    room.state.board.forEach((row, r) => {
      row.forEach((cell, c) => {
        const el = document.createElement("div");
        el.className = "oth-cell";
        if (last && last[0] === r && last[1] === c) el.classList.add("last");

        if (cell) {
          el.innerHTML = `<div class="oth-disc ${cell}"></div>`;
        } else if (myTurn && legalSet.has(`${r},${c}`)) {
          el.innerHTML = `<div class="oth-hint"></div>`;
        }

        el.addEventListener("click", () => {
          if (!myTurn || !legalSet.has(`${r},${c}`)) return;
          haptic("light");
          sendWs({ type: "move", row: r, col: c });
        });
        boardEl.appendChild(el);
      });
    });
    container.appendChild(boardEl);
  }

  function renderConnect4Board(container, room, myTurn) {
    const boardEl = document.createElement("div");
    boardEl.className = "c4-board connect-board";
    room.state.board.forEach((row) => {
      row.forEach((cell, col) => {
        const cellEl = document.createElement("div");
        cellEl.className = `c4-cell ${cell ? "filled " + cell : "empty"}`;
        if (cell === "R" || cell === "Y") {
          cellEl.innerHTML = `<div class="c4-disc ${cell}"></div>`;
        }
        cellEl.addEventListener("click", () => {
          if (!myTurn) return;
          haptic("light");
          sendWs({ type: "move", col });
        });
        boardEl.appendChild(cellEl);
      });
    });
    container.appendChild(boardEl);
  }

  function get3dTicTacToePiece(type) {
    if (type === "X") {
      return `
        <svg class="ttt-3d-svg ttt-3d-x" viewBox="0 0 72 72">
          <defs>
            <filter id="tttXGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#0284c7" flood-opacity="0.65"/>
            </filter>
            <linearGradient id="tttXGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#38bdf8"/>
              <stop offset="50%" stop-color="#0284c7"/>
              <stop offset="100%" stop-color="#1e3a8a"/>
            </linearGradient>
            <linearGradient id="tttXShine" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#ffffff" stop-opacity="0.9"/>
              <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
            </linearGradient>
          </defs>
          <g transform="translate(0, 4)" opacity="0.6">
            <line x1="18" y1="18" x2="54" y2="54" stroke="#082f49" stroke-width="13" stroke-linecap="round"/>
            <line x1="54" y1="18" x2="18" y2="54" stroke="#082f49" stroke-width="13" stroke-linecap="round"/>
          </g>
          <g filter="url(#tttXGlow)">
            <line x1="18" y1="18" x2="54" y2="54" stroke="url(#tttXGrad)" stroke-width="11" stroke-linecap="round"/>
            <line x1="54" y1="18" x2="18" y2="54" stroke="url(#tttXGrad)" stroke-width="11" stroke-linecap="round"/>
            <line x1="20" y1="19" x2="52" y2="51" stroke="url(#tttXShine)" stroke-width="3" stroke-linecap="round"/>
            <line x1="52" y1="19" x2="20" y2="51" stroke="url(#tttXShine)" stroke-width="3" stroke-linecap="round"/>
          </g>
        </svg>`;
    }
    if (type === "O") {
      return `
        <svg class="ttt-3d-svg ttt-3d-o" viewBox="0 0 72 72">
          <defs>
            <filter id="tttOGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#ec4899" flood-opacity="0.65"/>
            </filter>
            <linearGradient id="tttOGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#fb7185"/>
              <stop offset="50%" stop-color="#ec4899"/>
              <stop offset="100%" stop-color="#9333ea"/>
            </linearGradient>
            <linearGradient id="tttOShine" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#ffffff" stop-opacity="0.9"/>
              <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
            </linearGradient>
          </defs>
          <circle cx="36" cy="40" r="20" fill="none" stroke="#581c87" stroke-width="12" opacity="0.6"/>
          <g filter="url(#tttOGlow)">
            <circle cx="36" cy="36" r="20" fill="none" stroke="url(#tttOGrad)" stroke-width="10.5"/>
            <circle cx="36" cy="34" r="19" fill="none" stroke="url(#tttOShine)" stroke-width="2.5"/>
          </g>
        </svg>`;
    }
    return "";
  }

  function renderTicTacToeBoard(container, room, myTurn) {
    const boardEl = document.createElement("div");
    boardEl.className = "ttt-board";
    room.state.board.forEach((cell, index) => {
      const cellEl = document.createElement("div");
      cellEl.className = "ttt-cell";
      if (cell) {
        cellEl.innerHTML = get3dTicTacToePiece(cell);
      }
      cellEl.addEventListener("click", () => {
        if (!myTurn || cell !== "") return;
        haptic("light");
        sendWs({ type: "move", index });
      });
      boardEl.appendChild(cellEl);
    });
    container.appendChild(boardEl);
  }

  async function loadLeaderboard() {
    const el = document.getElementById("leaderboardList");
    if (!el) return;
    el.innerHTML = '<div style="color:var(--muted);font-size:0.85rem;padding:12px;">Loading rankings...</div>';
    try {
      const res = await fetch(`/api/leaderboard?game_type=${encodeURIComponent(state.lbGame)}`);
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data = await res.json();
      const players = data.players || [];
      if (!players.length) {
        el.innerHTML = '<div style="color:var(--muted);font-size:0.85rem;padding:12px;">No ranked matches completed yet for this category.</div>';
        return;
      }
      el.innerHTML = players
        .map(
          (p, idx) => {
            const rankNum = idx + 1;
            const badgeEl = rankNum <= 6
              ? `<img src="/static/badges/badge_${rankNum}.png" class="lb-badge-icon" alt="#${rankNum}">`
              : `<span style="font-weight:700;color:var(--muted);margin-right:6px;">#${rankNum}</span>`;
            const recordText = (p.wins || p.losses || p.draws)
              ? `${p.wins}W/${p.losses}L`
              : `Lv${p.level || 1} • ${p.xp || 0} XP`;
            return `
      <div class="lb-row">
        <span>${badgeEl} ${p.tier?.icon || "🥉"} <strong>${escapeHtml(p.display_name || "Player")}</strong> (Lv${p.level || 1})</span>
        <span>${Math.round(p.elo || 1200)} ELO • ${recordText}</span>
      </div>`;
          }
        )
        .join("");
    } catch (err) {
      el.innerHTML = `<div style="color:#ef4444;font-size:0.85rem;padding:12px;display:flex;align-items:center;gap:10px;flex-wrap:wrap;"><span>Could not load rankings (${escapeHtml(err.message || "storage error")}).</span><button type="button" class="btn small outline" id="btnRetryLeaderboard">Retry</button></div>`;
      document.getElementById("btnRetryLeaderboard")?.addEventListener("click", () => loadLeaderboard());
    }
  }

  function selectGame(game) {
    state.selectedGame = game;
    document.querySelectorAll(".arena-mode-card, .game-pill").forEach((b) => {
      b.classList.toggle("selected", b.dataset.game === game);
    });
  }

  const arenaGamesMeta = {
    chess: {
      title: "Grandmaster Chess",
      tag: "Ranked 1v1 PvP Duel",
      icon: "♟️",
      thumb: "/static/thumbnails/chess_thumb.png",
      desc: "Full 8x8 tactical chess with piece validation & competitive ELO ratings!",
      timer: "⏱️ 3 MIN CLOCK",
    },
    connect4: {
      title: "Connect 4 Royale",
      tag: "Tactical Disc Drop Duel",
      icon: "🔴",
      thumb: "/static/thumbnails/connect4_thumb.png",
      desc: "Drop glowing discs and line up 4 horizontally, vertically, or diagonally!",
      timer: "⏱️ 30s PER MOVE",
    },
    tictactoe: {
      title: "XO Blitz Arena",
      tag: "Ultra-Fast 3x3 Showdown",
      icon: "❌",
      thumb: "/static/thumbnails/xo_thumb.png",
      desc: "Rapid 3x3 tactical duel with 5-second blitz turns and ranked ELO!",
      timer: "🔥 5s BLITZ",
    },
    othello: {
      title: "Othello Reversi",
      tag: "Tactical Flank & Flip Duel",
      icon: "⚫",
      thumb: "/static/thumbnails/othello_thumb.png",
      desc: "Outflank opposing discs, trap the 4 corners, and dominate the board!",
      timer: "⏱️ 60s PER MOVE",
    },
    knife_hit: {
      title: "Knife Master 3D",
      tag: "MPL Tournament Blitz",
      icon: "🗡️",
      thumb: "/static/thumbnails/knife_thumb.png",
      desc: "3-minute tournament speed run • 15+ escalating levels • avoid clashing blades!",
      timer: "⏱️ 3 MIN CLOCK",
    },
    fruit_slice: {
      title: "Fruit Slice Blade",
      tag: "MPL Tournament Slicer",
      icon: "🍉",
      thumb: "/static/thumbnails/fruit_thumb.png",
      desc: "3-minute blitz frenzy • 3 lives • swipe multi-combos and avoid deadly bombs!",
      timer: "🍉 3 LIVES • 3 MIN",
    },
    sheep_fight: {
      title: "Sheep Fight Royale",
      tag: "Hago 1v1 Battle Arena",
      icon: "🐑",
      thumb: "/static/thumbnails/sheep_thumb.png",
      desc: "Hago-style 5-lane sheep pushing battle! Deploy small, medium, and giant horned rams to push opponent into their barn!",
      timer: "⏱️ 90s MATCH",
    },
    virus_breaker: {
      title: "Virus Breaker",
      tag: "Hago 1v1 Cannon Arena",
      icon: "🦠",
      thumb: "/static/thumbnails/virus_thumb.png",
      desc: "Hago-style cannon shooter! Blast levitating jumping viruses, unlock multi-barrel shooters, and outscore your rival!",
      timer: "⏱️ 3 MIN BATTLE",
    },
  };

  function openArenaGameModal(gameKey) {
    selectGame(gameKey);
    const meta = arenaGamesMeta[gameKey] || arenaGamesMeta["chess"];
    const modal = document.getElementById("modalArenaMatchOptions");
    if (!modal) return;
    document.getElementById("arenaModalTitle").textContent = meta.title;
    document.getElementById("arenaModalTag").textContent = meta.tag;
    document.getElementById("arenaModalIcon").textContent = meta.icon;
    document.getElementById("arenaModalThumb").src = meta.thumb;
    document.getElementById("arenaModalDesc").textContent = meta.desc;
    document.getElementById("arenaModalTimer").textContent = meta.timer;
    const inputCode = document.getElementById("modalRoomCodeInput");
    if (inputCode) inputCode.value = "";
    modal.classList.remove("hidden");
    haptic("medium");
  }

  function closeArenaGameModal() {
    document.getElementById("modalArenaMatchOptions")?.classList.add("hidden");
  }

  // Bind arena mode selection cards to open pop-up options modal
  document.querySelectorAll(".arena-mode-card").forEach((card) => {
    card.addEventListener("click", () => {
      openArenaGameModal(card.dataset.game);
    });
  });

  document.getElementById("btnCloseArenaModal")?.addEventListener("click", closeArenaGameModal);
  document.getElementById("modalArenaMatchOptions")?.addEventListener("click", (e) => {
    if (e.target.id === "modalArenaMatchOptions") closeArenaGameModal();
  });

  document.getElementById("btnModalQuickMatch")?.addEventListener("click", () => {
    closeArenaGameModal();
    startRoomRequest({ quick_match: true });
  });

  document.getElementById("btnModalVsAi")?.addEventListener("click", () => {
    closeArenaGameModal();
    startRoomRequest({ vs_ai: true });
  });

  document.getElementById("btnModalCreateRoom")?.addEventListener("click", () => {
    closeArenaGameModal();
    startRoomRequest({ quick_match: false });
  });

  document.getElementById("btnModalJoinRoom")?.addEventListener("click", () => {
    const code = document.getElementById("modalRoomCodeInput")?.value.trim().toUpperCase();
    if (!code) {
      alert("Please enter a valid room code (e.g. A1B2)!");
      return;
    }
    closeArenaGameModal();
    joinRoom(code);
  });

  document.getElementById("modalRoomCodeInput")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      document.getElementById("btnModalJoinRoom")?.click();
    }
  });

  // Navigation (showView handles view-specific data loading for both desktop & mobile entry points)
  navItems.forEach((item) => {
    item.addEventListener("click", () => {
      const v = item.dataset.view;
      if (v === "shop") return;
      state.prevView = v;
      showView(v);
    });
  });

  document.querySelectorAll(".arena-game-card").forEach((card) => {
    card.addEventListener("click", () => {
      selectGame(card.dataset.game);
      state.prevView = "battle";
      showView("battle");
    });
  });

  document.querySelectorAll(".game-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectGame(btn.dataset.game);
      haptic("light");
    });
  });

  document.querySelectorAll(".filter-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.lbGame = btn.dataset.game;
      loadLeaderboard();
    });
  });

  document.getElementById("btnQuickMatch")?.addEventListener("click", () => startRoomRequest({ quick_match: true }));
  document.getElementById("btnVsAi")?.addEventListener("click", () => startRoomRequest({ vs_ai: true }));
  document.getElementById("btnCreateRoom")?.addEventListener("click", () => startRoomRequest({ quick_match: false }));
  document.getElementById("btnJoinRoom")?.addEventListener("click", () => {
    const inp = document.getElementById("roomCodeInput");
    if (inp) joinRoom(inp.value);
  });

  function confirmLeaveMatchRoom(targetView, skipConfirm = false) {
    if (!skipConfirm && state.room && state.room.status === "active") {
      if (!confirm("Leave this active game? Going back may count as a forfeit.")) {
        return false;
      }
    }
    teardownArenaIframe();
    if (state.ws) state.ws.close();
    if (state.clockTimer) clearInterval(state.clockTimer);
    document.getElementById("btnReopenMatchResult")?.remove();
    showView(targetView || state.prevView || "home");
    if (targetView !== "ranks") refreshLiveRooms();
    return true;
  }

  document.getElementById("btnLeaveRoom")?.addEventListener("click", () => {
    confirmLeaveMatchRoom(state.prevView || "home", false);
  });
  document.getElementById("btnLeaveRoomAlt")?.addEventListener("click", () => {
    confirmLeaveMatchRoom(state.prevView || "home", false);
  });

  document.getElementById("btnCopyInvite")?.addEventListener("click", async () => {
    if (!state.room) return;
    const code = state.room.room_id;
    const gameName = (state.room.game_type || "chess").toUpperCase().replace("_", " ");
    const shareUrl = state.botUsername
      ? `https://t.me/${state.botUsername}?startapp=room_${code}`
      : `${window.location.origin}/?room=${code}`;
    
    // In Telegram WebApp: open native Telegram share sheet to directly invite friends
    if (window.Telegram?.WebApp?.openTelegramLink) {
      window.Telegram.WebApp.openTelegramLink(
        `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(`⚔️ Challenge me in ${gameName}! Tap to join my board directly:`)}`
      );
    } else {
      try {
        await navigator.clipboard.writeText(shareUrl);
        const btn = document.getElementById("btnCopyInvite");
        if (btn) {
          btn.textContent = "✅ Link Copied";
          setTimeout(() => { btn.textContent = "📤 Invite"; }, 1800);
        }
      } catch (_) {
        prompt("Copy this invite link to share:", shareUrl);
      }
    }
  });

  document.getElementById("btnResign")?.addEventListener("click", () => sendWs({ type: "resign" }));
  document.getElementById("btnOfferDraw")?.addEventListener("click", () => {
    sendWs({ type: "chat", text: "Offered a draw" });
    const chatLog = document.getElementById("desktopChatMessages");
    if (chatLog) {
      const div = document.createElement("div");
      div.className = "dm-chat-msg";
      div.innerHTML = `<strong>You:</strong> Offered a draw`;
      chatLog.appendChild(div);
      chatLog.scrollTop = chatLog.scrollHeight;
    }
  });
  document.getElementById("btnFlipBoard")?.addEventListener("click", () => {
    state.boardFlipped = !state.boardFlipped;
    document.querySelector("#boardContainer .chess-board")?.classList.toggle("flipped", Boolean(state.boardFlipped));
  });
  document.getElementById("btnLeaveRoomDesktop")?.addEventListener("click", () => {
    confirmLeaveMatchRoom(state.prevView || "home", false);
  });
  document.getElementById("btnCopyInviteDesktop")?.addEventListener("click", () => {
    document.getElementById("btnCopyInvite")?.click();
  });
  document.getElementById("btnDesktopLb")?.addEventListener("click", () => {
    confirmLeaveMatchRoom("ranks", false);
  });
  document.getElementById("btnDesktopHowTo")?.addEventListener("click", () => {
    alert("Play turn-by-turn on the board, keep an eye on your 3+2 clock, and climb the Ghost Plays Arena leaderboard!");
  });
  function sendDesktopChat(text) {
    const msg = (text || "").trim();
    if (!msg) return;
    sendWs({ type: "chat", text: msg });
    const chatLog = document.getElementById("desktopChatMessages");
    if (chatLog) {
      const div = document.createElement("div");
      div.className = "dm-chat-msg";
      div.innerHTML = `<strong>You:</strong> ${escapeHtml(msg)}`;
      chatLog.appendChild(div);
      chatLog.scrollTop = chatLog.scrollHeight;
    }
  }
  document.getElementById("btnQuickGoodLuck")?.addEventListener("click", () => sendDesktopChat("Good luck!"));
  document.getElementById("btnDesktopChatSend")?.addEventListener("click", () => {
    const inp = document.getElementById("desktopChatInput");
    if (inp) {
      sendDesktopChat(inp.value);
      inp.value = "";
    }
  });
  document.getElementById("desktopChatInput")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      document.getElementById("btnDesktopChatSend")?.click();
    }
  });
  function closeMatchResultModal() {
    haptic("light");
    document.getElementById("modalMatchResult")?.classList.add("hidden");
    if (!document.getElementById("btnReopenMatchResult")) {
      const btn = document.createElement("button");
      btn.id = "btnReopenMatchResult";
      btn.type = "button";
      btn.textContent = "🏆 Show Result";
      btn.style.cssText = "position:fixed;bottom:18px;right:18px;z-index:9990;padding:10px 16px;border-radius:999px;border:1px solid rgba(255,255,255,0.22);background:linear-gradient(135deg,#d95338,#f59e0b);color:#ffffff;font-weight:900;font-size:0.84rem;cursor:pointer;box-shadow:0 8px 22px rgba(0,0,0,0.38);";
      btn.onclick = () => {
        btn.remove();
        document.getElementById("modalMatchResult")?.classList.remove("hidden");
      };
      document.getElementById("view-match")?.appendChild(btn);
    }
  }
  document.getElementById("btnRematch")?.addEventListener("click", () => sendWs({ type: "rematch" }));
  document.getElementById("btnCloseMatchResult")?.addEventListener("click", closeMatchResultModal);
  document.getElementById("btnInspectMatchScreen")?.addEventListener("click", closeMatchResultModal);
  document.getElementById("modalMatchResult")?.addEventListener("click", (e) => {
    if (e.target && e.target.id === "modalMatchResult") closeMatchResultModal();
  });
  document.getElementById("btnResultRematch")?.addEventListener("click", () => {
    document.getElementById("btnReopenMatchResult")?.remove();
    document.getElementById("modalMatchResult")?.classList.add("hidden");
    sendWs({ type: "rematch" });
  });
  document.getElementById("btnResultBack")?.addEventListener("click", () => {
    document.getElementById("modalMatchResult")?.classList.add("hidden");
    confirmLeaveMatchRoom(state.prevView || "home", true);
  });
  document.getElementById("btnRefreshLb")?.addEventListener("click", () => {
    loadLeaderboard();
    refreshProfileAndHistory();
  });
  document.getElementById("btnRefreshLive")?.addEventListener("click", refreshLiveRooms);
  document.getElementById("btnRefreshProfile")?.addEventListener("click", refreshProfileAndHistory);

  // =========================================================
  // INTERACTIVE PROFILE & 3D HOLOGRAPHIC MEMBER CARD WIRING
  // =========================================================
  const profileHoloCard = document.getElementById("profileHoloCard");
  if (profileHoloCard) {
    attachHoloTilt(profileHoloCard);
    profileHoloCard.addEventListener("click", () => {
      haptic("light");
      profileHoloCard.classList.toggle("is-flipped");
    });
  }

  document.getElementById("btnFlipHoloCard")?.addEventListener("click", () => {
    haptic("light");
    profileHoloCard?.classList.toggle("is-flipped");
  });

  document.getElementById("btnCycleCardSkin")?.addEventListener("click", () => {
    haptic("medium");
    const cur = localStorage.getItem("minigame_card_skin") || "crown";
    const nextIdx = (HOLO_SKINS.indexOf(cur) + 1) % HOLO_SKINS.length;
    applyHoloCardSkin(HOLO_SKINS[nextIdx]);
  });

  document.getElementById("btnClaimDailyBonus")?.addEventListener("click", () => {
    const today = new Date().toISOString().slice(0, 10);
    if (localStorage.getItem("minigame_daily_claim_date") === today) return;
    haptic("heavy");
    const curCoins = parseInt(localStorage.getItem("flipster_coins") || "1250", 10);
    const nextCoins = curCoins + 250;
    localStorage.setItem("flipster_coins", String(nextCoins));
    localStorage.setItem("minigame_daily_claim_date", today);

    const coinValEl = document.getElementById("coinVal");
    if (coinValEl) coinValEl.textContent = nextCoins.toLocaleString();
    const profWalletCoins = document.getElementById("profWalletCoins");
    if (profWalletCoins) profWalletCoins.textContent = `🪙 ${nextCoins.toLocaleString()}`;
    const bCoins = document.getElementById("holoBackCoins");
    if (bCoins) bCoins.textContent = nextCoins.toLocaleString();

    updateDailyBonusBtnState();
    triggerMagicalScreenReaction({
      type: "reaction",
      emoji: "🪙",
      fx: "rain",
      senderName: "Daily Bonus (+250)",
      isSelf: true,
    });
  });

  document.getElementById("btnProfOpenShop")?.addEventListener("click", () => {
    haptic("light");
    if (typeof openStarsShop === "function") openStarsShop();
  });

  // Profile Tabs
  document.querySelectorAll(".prof-tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      haptic("light");
      const target = btn.dataset.proftab;
      document.querySelectorAll(".prof-tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      document.querySelectorAll(".prof-tab-pane").forEach((pane) => pane.classList.add("hidden"));
      const activePane = document.getElementById(`profPane-${target}`);
      if (activePane) activePane.classList.remove("hidden");
      if (target === "members") {
        loadMembersHoloCards();
      }
    });
  });

  document.getElementById("btnRefreshMembers")?.addEventListener("click", () => {
    haptic("light");
    loadMembersHoloCards();
  });

  // Share Member Card
  document.getElementById("btnShareMemberCard")?.addEventListener("click", async () => {
    haptic("medium");
    const name = state.profile?.display_name || state.userName || "Player";
    const elo = Math.round(state.profile?.elo || 1200);
    const botUser = state.botUsername || "minigame_bot";
    const shareUrl = `https://t.me/${botUser}?startapp=ref_${state.userId}`;
    const shareText = `⚡ Check out my Ghost Plays Member Card! ${name} • ${elo} ELO. Challenge me in the Arena!`;
    if (navigator.share) {
      try {
        await navigator.share({ title: "Ghost Plays Member Card", text: shareText, url: shareUrl });
        return;
      } catch (_) {}
    }
    try {
      await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
      alert("✅ Member Card & Arena invite link copied!");
    } catch (_) {
      alert(`${shareText}\n${shareUrl}`);
    }
  });

  // Edit Profile Modal
  let selectedPresetAvatar = localStorage.getItem("minigame_prof_avatar") || "/static/bot_avatar.jpg";
  document.getElementById("btnEditProfile")?.addEventListener("click", () => {
    haptic("light");
    const modal = document.getElementById("modalEditProfile");
    if (!modal) return;
    const nameInp = document.getElementById("editProfNameInput");
    const bioInp = document.getElementById("editProfBioInput");
    const skinSel = document.getElementById("editProfSkinSelect");
    if (nameInp) nameInp.value = state.profile?.display_name || state.userName || "Player";
    if (bioInp) bioInp.value = localStorage.getItem("minigame_prof_bio") || "Ready to dominate the arena!";
    if (skinSel) skinSel.value = localStorage.getItem("minigame_card_skin") || "crown";

    document.querySelectorAll(".av-preset-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.av === selectedPresetAvatar);
    });
    modal.classList.remove("hidden");
  });

  document.getElementById("btnCloseEditProfile")?.addEventListener("click", () => {
    document.getElementById("modalEditProfile")?.classList.add("hidden");
  });

  document.querySelectorAll(".av-preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".av-preset-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selectedPresetAvatar = btn.dataset.av || "/static/bot_avatar.jpg";
    });
  });

  document.getElementById("formEditProfile")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const newName = document.getElementById("editProfNameInput")?.value.trim() || "Player";
    const newBio = document.getElementById("editProfBioInput")?.value.trim() || "Ready to dominate the arena!";
    const newSkin = document.getElementById("editProfSkinSelect")?.value || "crown";

    localStorage.setItem("minigame_prof_bio", newBio);
    localStorage.setItem("minigame_prof_avatar", selectedPresetAvatar);
    localStorage.setItem("guest_name", newName);
    applyHoloCardSkin(newSkin);
    state.userName = newName;

    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          init_data: tg?.initData || "",
          guest_id: state.userId,
          guest_name: newName,
        }),
      });
      if (res.ok) {
        const d = await res.json();
        if (d.profile) renderProfileSummary(d.profile);
      } else if (state.profile) {
        state.profile.display_name = newName;
        renderProfileSummary(state.profile);
      }
    } catch (_) {
      if (state.profile) {
        state.profile.display_name = newName;
        renderProfileSummary(state.profile);
      }
    }

    document.getElementById("modalEditProfile")?.classList.add("hidden");
    haptic("medium");
  });

  // Preferences Toggles
  function initPrefToggles() {
    const sfxBtn = document.getElementById("btnPrefSfx");
    const hapBtn = document.getElementById("btnPrefHaptics");
    const sfxOn = localStorage.getItem("minigame_pref_sfx") !== "off";
    const hapOn = localStorage.getItem("minigame_pref_haptics") !== "off";

    if (sfxBtn) {
      sfxBtn.classList.toggle("active", sfxOn);
      sfxBtn.textContent = sfxOn ? "ON" : "OFF";
      sfxBtn.addEventListener("click", () => {
        const next = !sfxBtn.classList.contains("active");
        sfxBtn.classList.toggle("active", next);
        sfxBtn.textContent = next ? "ON" : "OFF";
        localStorage.setItem("minigame_pref_sfx", next ? "on" : "off");
      });
    }
    if (hapBtn) {
      hapBtn.classList.toggle("active", hapOn);
      hapBtn.textContent = hapOn ? "ON" : "OFF";
      hapBtn.addEventListener("click", () => {
        const next = !hapBtn.classList.contains("active");
        hapBtn.classList.toggle("active", next);
        hapBtn.textContent = next ? "ON" : "OFF";
        localStorage.setItem("minigame_pref_haptics", next ? "on" : "off");
      });
    }
  }
  initPrefToggles();

  // In-game Match Chat Wiring
  document.getElementById("btnOpenMatchChat")?.addEventListener("click", () => {
    haptic("light");
    toggleMatchChat(true);
  });
  document.getElementById("btnCloseMatchChat")?.addEventListener("click", () => {
    toggleMatchChat(false);
  });
  document.getElementById("chatBackdrop")?.addEventListener("click", () => {
    toggleMatchChat(false);
  });

  (function initDraggableChatWindow() {
    const handle = document.getElementById("chatDrawerDragHandle");
    const card = document.querySelector("#matchChatModal .chat-drawer-card");
    if (!handle || !card) return;
    let dragging = false, startX = 0, startY = 0, origLeft = 0, origTop = 0;

    handle.addEventListener("pointerdown", (e) => {
      if (e.target && e.target.closest("button, a, input")) return;
      dragging = true;
      const rect = card.getBoundingClientRect();
      startX = e.clientX;
      startY = e.clientY;
      origLeft = rect.left;
      origTop = rect.top;
      card.style.position = "fixed";
      card.style.left = `${origLeft}px`;
      card.style.top = `${origTop}px`;
      card.style.right = "auto";
      card.style.bottom = "auto";
      card.style.transition = "none";
      try { handle.setPointerCapture(e.pointerId); } catch (_) {}
    });

    handle.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const vw = window.innerWidth || document.documentElement.clientWidth || 1024;
      const vh = window.innerHeight || document.documentElement.clientHeight || 768;
      const maxX = Math.max(8, vw - card.offsetWidth - 8);
      const maxY = Math.max(8, vh - card.offsetHeight - 8);
      const nextX = Math.max(8, Math.min(maxX, origLeft + (e.clientX - startX)));
      const nextY = Math.max(8, Math.min(maxY, origTop + (e.clientY - startY)));
      card.style.left = `${nextX}px`;
      card.style.top = `${nextY}px`;
    });

    function endDrag(e) {
      if (!dragging) return;
      dragging = false;
      card.style.transition = "";
      try { handle.releasePointerCapture(e.pointerId); } catch (_) {}
    }
    handle.addEventListener("pointerup", endDrag);
    handle.addEventListener("pointercancel", endDrag);
  })();
  document.getElementById("chatSendForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const inp = document.getElementById("chatInputText");
    if (!inp) return;
    const val = inp.value.trim();
    if (val) {
      haptic("light");
      sendMatchChat(val);
      inp.value = "";
    }
  });
  document.querySelectorAll(".qc-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      const msg = pill.dataset.msg;
      if (msg) {
        haptic("light");
        sendMatchChat(msg);
      }
    });
  });

  // Telegram Premium Stickers & Floating Reactions Wiring
  const btnToggleStickerTray = document.getElementById("btnToggleStickerTray");
  const stickerPickerTray = document.getElementById("stickerPickerTray");
  const btnInputSticker = document.getElementById("btnInputSticker");
  const inGameReactionDock = document.getElementById("inGameReactionDock");

  function toggleStickersTray(force) {
    if (!stickerPickerTray) return;
    const quickPills = document.querySelector(".quick-chat-pills");
    const shouldOpen = force !== undefined ? force : stickerPickerTray.classList.contains("hidden");
    if (shouldOpen) {
      initStickerPicker();
      stickerPickerTray.classList.remove("hidden");
      btnToggleStickerTray?.classList.add("active");
      if (quickPills) quickPills.classList.add("hidden");
    } else {
      stickerPickerTray.classList.add("hidden");
      btnToggleStickerTray?.classList.remove("active");
      if (quickPills) quickPills.classList.remove("hidden");
    }
  }

  btnToggleStickerTray?.addEventListener("click", () => {
    haptic("light");
    toggleStickersTray();
  });
  btnInputSticker?.addEventListener("click", () => {
    haptic("light");
    toggleStickersTray();
  });

  // Reaction buttons inside chat drawer
  document.querySelectorAll(".btn-screen-react").forEach((btn) => {
    btn.addEventListener("click", () => {
      const emoji = btn.dataset.emoji || "🔥";
      const fx = btn.dataset.fx || "float";
      haptic("medium");
      sendMatchReaction(emoji, fx);
    });
  });

  // In-game quick floating reaction dock triggers
  function toggleReactionDock(force) {
    if (!inGameReactionDock) return;
    const isHidden = inGameReactionDock.classList.contains("hidden");
    const open = force !== undefined ? force : isHidden;
    if (open) {
      inGameReactionDock.classList.remove("hidden");
    } else {
      inGameReactionDock.classList.add("hidden");
    }
  }

  document.getElementById("btnQuickReaction")?.addEventListener("click", (e) => {
    e.stopPropagation();
    haptic("light");
    toggleReactionDock();
  });

  document.querySelectorAll(".dock-react-btn:not(.dock-btn-more)").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const emoji = btn.dataset.emoji || "🔥";
      const fx = btn.dataset.fx || "float";
      haptic("medium");
      sendMatchReaction(emoji, fx);
    });
  });

  document.getElementById("btnDockMoreStickers")?.addEventListener("click", (e) => {
    e.stopPropagation();
    haptic("light");
    toggleReactionDock(false);
    toggleMatchChat(true);
    toggleStickersTray(true);
  });

  // Close reaction dock when tapping outside
  document.addEventListener("click", (e) => {
    if (inGameReactionDock && !inGameReactionDock.classList.contains("hidden")) {
      if (!inGameReactionDock.contains(e.target) && !e.target.closest("#btnQuickReaction")) {
        inGameReactionDock.classList.add("hidden");
      }
    }
  });


  // Category & search filtering for 50+ HTML5 games
  function classifyGameCategory(g) {
    const t = `${g.title} ${g.description}`.toLowerCase();
    if (/puzzle|wordle|sudoku|minesweeper|2048|crossword|nonogram|hanoi|flood|matrix|memory|hextris|15 puzzle/.test(t)) return "puzzle";
    if (/sport|billiards|pool|pong|golf|soccer|basketball|hockey|tennis/.test(t)) return "sport";
    if (/arcade|pac-man|pacman|dino|flappy|jump|tower|breakout|invaders|asteroids|snake|pinball|duck|mole|geometry|fruit|knife|slither|paper|helix|plinko|virus|cannon/.test(t)) return "arcade";
    if (/solitaire|card|mahjong|checkers|reversi|othello|backgammon|domino|yahtzee|hearts|spades|rummy|cribbage|freecell/.test(t)) return "cards";
    return "casual";
  }

  function getEffectiveGameImage(g) {
    if (!g) return "";
    const localLogo = localStorage.getItem("game_logo_" + (g.url || "")) || localStorage.getItem("game_logo_" + (g.title || ""));
    if (localLogo && localLogo.trim()) return localLogo;
    return g.image_url || "";
  }

  function makeGameCardHtml(g) {
    const img = getEffectiveGameImage(g);
    return `
      <button class="custom-game-card" data-url="${encodeURI(g.url)}" data-title="${g.title}" data-icon="${g.icon}">
        <div class="cgc-top">
          <div class="cgc-icon">
            ${img ? `<img src="${img}" class="cgc-box-img" alt="${g.title}" onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='inline-block';" /><span class="cgc-fallback-emoji" style="display:none;">${g.icon || "🎮"}</span>` : (g.icon || "🎮")}
          </div>
          <span class="cgc-play-badge">PLAY</span>
        </div>
        <div class="cgc-body">
          <div class="cgc-title">${g.title}</div>
          <div class="cgc-desc">${g.description || "Tap to play instantly"}</div>
        </div>
      </button>`;
  }

  function getGameKey(g) {
    if (!g) return "";
    const u = (g.url || "").trim().toLowerCase().replace(/\/+$/, "");
    const t = (g.title || "").trim().toLowerCase();
    return u || t;
  }

  function getUniqueGamesList() {
    const seen = new Set();
    return (state.allCustomGames || []).filter(g => {
      const k = getGameKey(g);
      if (!k || seen.has(k)) return false;
      seen.add(k);
      return true;
    });
  }

  // Ghost Plays 3D Mascot Animated Mini-Characters for Gaming Sections
  const CUTE_ANIMATED_CHARACTERS = {
    arcade: buildGhostMascotSvg({ uid: "ccs_arc", cls: "cute-char-sticker", eyeMode: "happy", mouthMode: "smile", prop: "gamepad", hat: "star" }),
    puzzle: buildGhostMascotSvg({ uid: "ccs_puz", cls: "cute-char-sticker", eyeMode: "wink", mouthMode: "open", prop: "cube", hat: "goggles" }),
    sport: buildGhostMascotSvg({ uid: "ccs_spt", cls: "cute-char-sticker", eyeMode: "happy", mouthMode: "open", prop: "trophy", hat: "headband" }),
    cards: buildGhostMascotSvg({ uid: "ccs_crd", cls: "cute-char-sticker", eyeMode: "shades", mouthMode: "smirk", prop: "cards", hat: "crown" }),
    rocket: buildGhostMascotSvg({ uid: "ccs_rkt", cls: "cute-char-sticker", eyeMode: "happy", mouthMode: "open", prop: "rocket", hat: "goggles" }),
    knight: buildGhostMascotSvg({ uid: "ccs_knt", cls: "cute-char-sticker", eyeMode: "fierce", mouthMode: "smirk", prop: "sabers", hat: "headband" }),
    gamer: buildGhostMascotSvg({ uid: "ccs_gmr", cls: "cute-char-sticker", ring: true, eyeMode: "happy", mouthMode: "smile", prop: "wave", hat: "star" }),
  };

  function getCuteCharacterSvg(key) {
    return CUTE_ANIMATED_CHARACTERS[key] || CUTE_ANIMATED_CHARACTERS.gamer;
  }

  function initCuteCategoryStickers() {
    document.querySelectorAll(".cute-char-slot").forEach((slot) => {
      const k = slot.dataset.char || "gamer";
      slot.innerHTML = getCuteCharacterSvg(k);
    });
  }
  initCuteCategoryStickers();

  function renderFilteredGames() {
    const el = document.getElementById("customGamesGrid");
    if (!el) return;
    const cat = state.gameFilterCat || "all";
    const q = (state.gameSearchQuery || "").toLowerCase().trim();

    // Toggle instant search focus mode on Home view so results appear right under search box
    const homeView = document.getElementById("view-home");
    if (homeView) {
      homeView.classList.toggle("is-searching", q.length > 0);
    }

    const uniqueGames = getUniqueGamesList();
    const countEl = document.getElementById("totalGamesCount");
    if (countEl) countEl.textContent = `${uniqueGames.length}`;

    // If searching or filtering by a specific category, display standard filtered grid
    if (q || cat !== "all") {
      const filtered = uniqueGames.filter((g) => {
        const gCat = classifyGameCategory(g);
        const matchCat = q ? true : (cat === "all" || gCat === cat);
        const matchQ = !q || g.title.toLowerCase().includes(q) || (g.description && g.description.toLowerCase().includes(q)) || gCat.toLowerCase().includes(q);
        return matchCat && matchQ;
      });

      if (!filtered.length) {
        el.className = "custom-games-grid";
        el.innerHTML = `
          <div class="empty-games-hint">
            No games found matching "${escapeHtml(q)}". Try another search keyword!
          </div>`;
        return;
      }

      el.className = "custom-games-grid";
      el.innerHTML = filtered.map(makeGameCardHtml).join("");
    } else {
      // Categorized sections in Arcade view ("different sections of games instead of one list")
      const sections = [
        {
          char: "rocket",
          theme: "featured",
          title: "Featured & High-Stakes",
          matcher: (g) => /aviator|flipster|space race|sheep fight/i.test(g.title)
        },
        {
          char: "arcade",
          theme: "action",
          title: "Action & Endless Adventures",
          matcher: (g) => /chintu|mario|dino|space invaders|snake/i.test(g.title)
        },
        {
          char: "knight",
          theme: "pvp",
          title: "PvP & Reflex Battles",
          matcher: (g) => /knife|fruit|whack|pong|typer/i.test(g.title)
        },
        {
          char: "sport",
          theme: "tower",
          title: "Tower & Block Physics",
          matcher: (g) => /tower|helix|tetris|breakout|pinball/i.test(g.title)
        },
        {
          char: "puzzle",
          theme: "puzzle",
          title: "Puzzle & Brain Challenge",
          matcher: (g) => /roll the ball|2048|wordle|sudoku|puzzle|flood|memory|simon/i.test(g.title)
        },
        {
          char: "cards",
          theme: "cards",
          title: "Cards & Tabletop Classics",
          matcher: (g) => /uno|connect 4|billiards|checkers|tic-tac-toe|solitaire/i.test(g.title)
        }
      ];

      const assigned = new Set();
      let html = "";

      sections.forEach(sec => {
        // Exclude games already assigned to any prior section to strictly prevent duplicates
        const secGames = uniqueGames.filter(g => {
          const k = getGameKey(g);
          if (assigned.has(k)) return false;
          return sec.matcher(g);
        });
        secGames.forEach(g => assigned.add(getGameKey(g)));
        if (secGames.length > 0) {
          html += `
            <div class="arcade-category-section">
              <div class="arcade-section-header">
                <div class="ash-left">
                  <div class="ash-icon-badge ash-theme-${sec.theme}">
                    <span class="cute-char-slot">${getCuteCharacterSvg(sec.char)}</span>
                  </div>
                  <span class="ash-title">${sec.title}</span>
                </div>
                <span class="ash-badge">${secGames.length} games</span>
              </div>
              <div class="custom-games-grid">
                ${secGames.map(makeGameCardHtml).join("")}
              </div>
            </div>
          `;
        }
      });

      const moreGames = uniqueGames.filter(g => !assigned.has(getGameKey(g)));
      if (moreGames.length > 0) {
        html += `
          <div class="arcade-category-section">
            <div class="arcade-section-header">
              <div class="ash-left">
                <div class="ash-icon-badge ash-theme-arcade">
                  <span class="cute-char-slot">${getCuteCharacterSvg("gamer")}</span>
                </div>
                <span class="ash-title">More Arcade Fun</span>
              </div>
              <span class="ash-badge">${moreGames.length} games</span>
            </div>
            <div class="custom-games-grid">
              ${moreGames.map(makeGameCardHtml).join("")}
            </div>
          </div>
        `;
      }

      el.className = "arcade-sections-container";
      el.innerHTML = html;
    }

    el.querySelectorAll(".custom-game-card").forEach((card) => {
      card.addEventListener("click", () => {
        haptic("medium");
        launchWebGame(card.dataset.title, card.dataset.url, card.dataset.icon);
      });
    });
  }

  const searchInput = document.getElementById("inputGameSearch");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.gameSearchQuery = e.target.value;
      document.getElementById("btnClearSearch")?.classList.toggle("hidden", !e.target.value.trim());
      renderFilteredGames();
    });
  }

  document.querySelectorAll(".cat-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      haptic("light");
      document.querySelectorAll(".cat-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      state.gameFilterCat = pill.dataset.cat || "all";
      renderFilteredGames();
    });
  });

  function renderContinuePlayingCarousel() {
    const row = document.getElementById("continuePlayingRow");
    if (!row) return;
    const games = state.allCustomGames || [];
    if (!games.length) return;

    // Pick top games for the carousel
    const pickTitles = ["Flipster Multiplier", "Retro Tetris", "Fruit Slicer", "Knife Master", "Helix Drop", "Space Invaders", "Neon Snake", "2048 Classic", "8-Ball Billiards"];
    const picks = games.filter(g => pickTitles.some(t => g.title.toLowerCase().includes(t.toLowerCase()))).slice(0, 8);
    const displayList = picks.length >= 4 ? picks : games.slice(0, 8);

    row.innerHTML = displayList.map(g => {
      const img = getEffectiveGameImage(g);
      return `
      <button class="carousel-game-card" data-url="${encodeURI(g.url)}" data-title="${g.title}" data-icon="${g.icon}">
        <div class="cgc-thumb-wrap">
          ${img ? `<img src="${img}" class="cgc-thumb-img" alt="${g.title}" onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='inline-block';" /><span class="cgc-art" style="display:none;">${g.icon || "🎮"}</span>` : `<span class="cgc-art">${g.icon || "🎮"}</span>`}
        </div>
        <div class="cgc-card-title">${g.title}</div>
        <div class="cgc-card-tag">${classifyGameCategory(g).toUpperCase()}</div>
      </button>
    `;
    }).join("");

    row.querySelectorAll(".carousel-game-card").forEach(btn => {
      btn.addEventListener("click", () => {
        haptic("medium");
        launchWebGame(btn.dataset.title, btn.dataset.url, btn.dataset.icon);
      });
    });
  }

  function renderTrendingGamesList() {
    const list = document.getElementById("trendingGamesList");
    if (!list) return;
    const games = state.allCustomGames || [];
    if (!games.length) return;

    // Featured trending picks
    const trendingList = games.slice(1, 6);
    const missions = [
      "Next: Score 320 points",
      "Next: Clear 3 stages",
      "Next: Survive 60 seconds",
      "Next: Win 2 consecutive rounds",
      "Next: Beat personal high score"
    ];

    list.innerHTML = trendingList.map((g, idx) => {
      const img = getEffectiveGameImage(g);
      return `
      <div class="trending-game-card" data-url="${encodeURI(g.url)}" data-title="${g.title}" data-icon="${g.icon}">
        <div class="tgc-left">
          <div class="tgc-thumb">
            ${img ? `<img src="${img}" class="tgc-thumb-img" alt="${g.title}" onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='inline-block';" /><span class="tgc-fallback-emoji" style="display:none;">${g.icon || "🎮"}</span>` : (g.icon || "🎮")}
          </div>
          <div class="tgc-info">
            <div class="tgc-title">${g.title}</div>
            <div class="tgc-mission">${missions[idx % missions.length]}</div>
            <div class="tgc-dots">
              <span class="tdot active"></span>
              <span class="tdot active"></span>
              <span class="tdot"></span>
              <span class="tdot"></span>
            </div>
          </div>
        </div>
        <button class="btn-trending-play">PLAY</button>
      </div>
    `;
    }).join("");

    list.querySelectorAll(".trending-game-card").forEach(card => {
      card.addEventListener("click", () => {
        haptic("medium");
        launchWebGame(card.dataset.title, card.dataset.url, card.dataset.icon);
      });
    });
  }

  // View All buttons navigation & focus
  document.getElementById("linkViewAllQuests")?.addEventListener("click", () => {
    haptic("light");
    const qEl = document.getElementById("activeQuestCard");
    if (qEl) {
      qEl.scrollIntoView({ behavior: "smooth", block: "center" });
      qEl.classList.add("highlight-pulse");
      setTimeout(() => qEl.classList.remove("highlight-pulse"), 1200);
    }
  });

  document.getElementById("linkViewAllContinue")?.addEventListener("click", () => {
    haptic("light");
    document.getElementById("sectionAllGames")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  document.getElementById("linkViewAllTournaments")?.addEventListener("click", () => {
    haptic("light");
    showView("battle");
  });

  document.getElementById("linkViewAllTrending")?.addEventListener("click", () => {
    haptic("light");
    document.getElementById("sectionAllGames")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  document.querySelectorAll(".chunky-cat-card").forEach((card) => {
    card.addEventListener("click", () => {
      haptic("light");
      const cat = card.dataset.cat;
      if (cat) {
        state.gameFilterCat = cat;
        document.querySelectorAll(".cat-filter-btn").forEach((b) => {
          b.classList.toggle("active", b.dataset.cat === cat);
        });
        renderFilteredGames();
        document.getElementById("sectionAllGames")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  const FALLBACK_DEFAULT_GAMES = [
    { title: "Aviator Rocket", url: "/static/games/aviator/index.html", icon: "🚀", description: "High-stakes rocket multiplier curve! Cash out before blast", image_url: "/static/thumbnails/aviator_thumb.png" },
    { title: "Neon Snake 3D", url: "/static/games/snake/index.html", icon: "🐍", description: "3D cyber slither with glowing energy crystals", image_url: "/static/thumbnails/snake_thumb.png" },
    { title: "Brick Breaker", url: "/static/games/breakout/index.html", icon: "🧱", description: "Smash neon bricks with bouncing ball", image_url: "" },
    { title: "Retro Tetris", url: "/static/games/tetris/index.html", icon: "🧩", description: "Falling tetromino block puzzle", image_url: "/static/banners/tetris_promo.png" },
    { title: "T-Rex Cyber Run", url: "/static/games/dino/index.html", icon: "🦖", description: "3D-style endless neon desert runner with energy pickups", image_url: "/static/thumbnails/dino_thumb.png" },
    { title: "Neon Pong", url: "/static/games/pong/index.html", icon: "🏓", description: "Fast table tennis rally against AI", image_url: "" },
    { title: "Galaxy Defender 3D", url: "/static/games/space_invaders/index.html", icon: "🚀", description: "3D space fighter starship blasting alien swarms", image_url: "/static/thumbnails/galaxy_thumb.png" },
    { title: "Fruit Slicer", url: "/static/games/fruit_slice/index.html", icon: "🍉", description: "Slice flying fruits with swipe blades", image_url: "/static/thumbnails/fruit_thumb.png" },
    { title: "Knife Master", url: "/static/games/knife_hit/index.html", icon: "🗡️", description: "Throw knives into rotating target log", image_url: "/static/thumbnails/knife_thumb.png" },
    { title: "Sheep Fight Royale", url: "/static/games/sheep_fight/index.html", icon: "🐑", description: "Hago 1v1 sheep pushing battle arena", image_url: "/static/thumbnails/sheep_thumb.png" },
    { title: "Whack-a-Ghost", url: "/static/games/whack_a_mole/index.html", icon: "🔨", description: "Test reaction time whacking popping ghosts", image_url: "" },
    { title: "Helix Drop", url: "/static/games/helix_jump/index.html", icon: "🌀", description: "Bounce ball through gaps in rotating tower", image_url: "" },
    { title: "Tower Stack", url: "/static/games/tower_stack/index.html", icon: "🏢", description: "Slice and stack tower blocks as high as you can", image_url: "" },
    { title: "Neon Pinball", url: "/static/games/pinball/index.html", icon: "🪩", description: "Arcade pinball with flippers & bumpers", image_url: "" },
    { title: "Space Race", url: "/static/games/space_race/index.html", icon: "🚀", description: "Shoot asteroid obstacles & upgrade spaceship stats", image_url: "/static/thumbnails/space_race_thumb.png" },
    { title: "Chintu's Royal Run", url: "/static/games/indian_mario/index.html", icon: "👳", description: "Indian Mario platformer with spicy chili attacks & laddoos", image_url: "/static/thumbnails/indian_mario_thumb.png" },
    { title: "Plinko Fortune", url: "/static/games/plinko/index.html", icon: "🪙", description: "Lucky drop coin board with 100x center jackpot", image_url: "/static/thumbnails/plinko_thumb.png" },
    { title: "Virus Breaker", url: "/static/games/virus_breaker/index.html", icon: "👾", description: "Modern spaceship blaster popping bouncing virus swarms", image_url: "/static/thumbnails/virus_thumb.png" },
    { title: "Roll the Ball", url: "/static/games/roll_ball/index.html", icon: "🪵", description: "Slide wooden track tiles to roll ball into goal", image_url: "/static/thumbnails/roll_ball_thumb.png" },
    { title: "2048 Classic", url: "/static/games/2048/index.html", icon: "🔢", description: "Slide tiles to merge and reach 2048!", image_url: "/static/banners/puzzle2048_promo.png" },
    { title: "Wordle Guess", url: "/static/games/wordle/index.html", icon: "🟩", description: "Guess secret 5-letter word in 6 attempts", image_url: "" },
    { title: "Sudoku Master", url: "/static/games/sudoku/index.html", icon: "🧩", description: "Classic 9x9 number placement logic grid", image_url: "" },
    { title: "15-Puzzle Slider", url: "/static/games/sliding_puzzle/index.html", icon: "🔟", description: "Classic sliding numbered block puzzle", image_url: "" },
    { title: "Color Flood", url: "/static/games/color_flood/index.html", icon: "🎨", description: "Flood-fill the board with one color", image_url: "" },
    { title: "Emoji Memory", url: "/static/games/memory/index.html", icon: "🧠", description: "Flip and match pairs of hidden cards", image_url: "" },
    { title: "Simon Memory", url: "/static/games/simon/index.html", icon: "🔔", description: "Repeat growing sequence of lights & sounds", image_url: "" },
    { title: "UNO Classic Arena", url: "/static/games/uno/index.html", icon: "🃏", description: "Classic 1v1 UNO card battle against AI with wild cards", image_url: "/static/thumbnails/uno_thumb.png" },
    { title: "8-Ball Billiards", url: "/static/games/billiards/index.html", icon: "🎱", description: "Pocket balls with realistic pool physics", image_url: "" },
    { title: "Connect 4 Arena", url: "/static/games/connect4/index.html", icon: "🔴", description: "Align 4 chips in a row against AI", image_url: "/static/thumbnails/connect4_thumb.png" },
    { title: "Checkers Classic", url: "/static/games/checkers/index.html", icon: "⚪", description: "Jump and capture enemy checkers to king", image_url: "" },
    { title: "Neon Tic-Tac-Toe", url: "/static/games/tictactoe/index.html", icon: "❌", description: "Glowing neon 3x3 XO against unbeatable AI", image_url: "/static/thumbnails/xo_thumb.png" },
    { title: "Klondike Solitaire", url: "/static/games/solitaire/index.html", icon: "🃏", description: "World's most popular single-player card game", image_url: "" },
    { title: "Cyber Speed Typer", url: "/static/games/speed_typer/index.html", icon: "⌨️", description: "Test and improve your words-per-minute typing", image_url: "" },
  ];

  // Try initializing immediately with cached games or all 31 defaults
  try {
    const cached = localStorage.getItem("cached_custom_games");
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed) && parsed.length >= 10) {
        state.allCustomGames = parsed;
      }
    }
  } catch (_) {}
  if (!state.allCustomGames || !state.allCustomGames.length) {
    state.allCustomGames = FALLBACK_DEFAULT_GAMES;
  }

  async function loadCustomGames() {
    const el = document.getElementById("customGamesGrid");
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 12000);
      const res = await fetch("/api/custom-games", { signal: controller.signal });
      clearTimeout(timer);
      const data = await res.json();
      const rawGames = (data.games && data.games.length) ? data.games : (state.allCustomGames || FALLBACK_DEFAULT_GAMES);
      const combined = [...rawGames];
      const existingUrls = new Set(combined.map(g => (g.url || "").trim().toLowerCase()));
      for (const fallback of FALLBACK_DEFAULT_GAMES) {
        const u = (fallback.url || "").trim().toLowerCase();
        if (!existingUrls.has(u)) {
          combined.push(fallback);
          existingUrls.add(u);
        }
      }
      const seenF = new Set();
      state.allCustomGames = combined.filter(g => {
        const k = ((g.url || "") + "::" + (g.title || "")).trim().toLowerCase();
        if (seenF.has(k)) return false;
        seenF.add(k);
        return true;
      });
      try {
        localStorage.setItem("cached_custom_games", JSON.stringify(state.allCustomGames));
      } catch (_) {}
    } catch (_) {
      if (!state.allCustomGames || !state.allCustomGames.length) {
        state.allCustomGames = FALLBACK_DEFAULT_GAMES;
      }
    }

    renderFilteredGames();
    renderContinuePlayingCarousel();
    renderTrendingGamesList();

    if (window.lucide) {
      setTimeout(() => { window.lucide.createIcons(); }, 20);
    }

    // Check if user launched via Telegram bot /aviator or /flipster command
    const urlParams = new URLSearchParams(window.location.search);
    const targetGame = urlParams.get("game");
    if (targetGame === "aviator" || targetGame === "flipster") {
      const aviator = (state.allCustomGames || []).find(g => g.title.toLowerCase().includes("aviator") || g.title.toLowerCase().includes("flipster"));
      if (aviator) {
        launchWebGame(aviator.title, aviator.url, aviator.icon);
      } else {
        launchWebGame("Aviator Rocket", "/static/games/aviator/index.html", "🚀");
      }
    }
  }

  function destroyGameIframe() {
    const oldIframe = document.getElementById("customGameIframe");
    if (oldIframe) {
      try {
        oldIframe.contentWindow?.postMessage({ type: "PAUSE_GAME", action: "destroy" }, "*");
        oldIframe.contentWindow?.postMessage({ type: "PAUSE_GAME", action: "pause" }, "*");
      } catch (_) {}
      oldIframe.src = "about:blank";
      oldIframe.remove();
    }
  }

  function createFreshGameIframe() {
    destroyGameIframe();
    const container = document.getElementById("view-player");
    if (!container) return null;
    const iframe = document.createElement("iframe");
    iframe.id = "customGameIframe";
    iframe.src = "about:blank";
    iframe.allow = "autoplay; fullscreen; gamepad";
    iframe.allowFullscreen = true;
    iframe.style.opacity = "0";
    iframe.style.transition = "opacity 0.22s ease";
    container.appendChild(iframe);
    return iframe;
  }

  function exitGameToHome() {
    destroyGameIframe();
    state.currentGameUrl = "";
    views.player?.classList.remove("immersive-fullscreen", "immersive-landscape");
    document.getElementById("playerPauseOverlay")?.classList.add("hidden");
    document.getElementById("gamePlayerLoader")?.classList.add("hidden");
    try { if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {}); } catch (_) {}
    try { window.screen?.orientation?.unlock?.(); } catch (_) {}
    try { tg?.exitFullscreen?.(); } catch (_) {}
    try { tg?.BackButton?.hide?.(); } catch (_) {}
    showView("home");
  }

  function playStartChime() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const t = ctx.currentTime;
      [523.25, 659.25, 783.99].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, t + idx * 0.08);
        g.gain.setValueAtTime(0.2, t + idx * 0.08);
        g.gain.linearRampToValueAtTime(0.01, t + idx * 0.08 + 0.14);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(t + idx * 0.08);
        osc.stop(t + idx * 0.08 + 0.14);
      });
    } catch (_) {}
  }

  function playGameOverDefeatSound() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const t = ctx.currentTime;
      [349.23, 311.13, 261.63, 196.0].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(freq, t + idx * 0.12);
        g.gain.setValueAtTime(0.3, t + idx * 0.12);
        g.gain.linearRampToValueAtTime(0.01, t + idx * 0.12 + 0.22);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(t + idx * 0.12);
        osc.stop(t + idx * 0.12 + 0.22);
      });
    } catch (_) {}
  }

  function launchWebGame(title, url, icon = "🎮") {
    state.currentGameUrl = url;
    const isImmersiveGame = /virus_breaker|fruit_slice/i.test(`${url} ${title}`);
    const isFruitLandscape = /fruit_slice/i.test(`${url} ${title}`);
    views.player?.classList.toggle("immersive-fullscreen", isImmersiveGame);
    views.player?.classList.toggle("immersive-landscape", isFruitLandscape);

    const titleEl = document.getElementById("gamePlayerTitle");
    if (titleEl) titleEl.textContent = `${title}`;
    const pauseTitle = document.getElementById("pauseGameName");
    if (pauseTitle) pauseTitle.textContent = `${title}`;

    // Hide any lingering pause or loader overlay
    document.getElementById("playerPauseOverlay")?.classList.add("hidden");
    document.getElementById("gamePlayerLoader")?.classList.add("hidden");

    // Completely destroy and recreate iframe so ZERO pixels from the previous game can ever show!
    createFreshGameIframe();

    // Show Pre-Game Start Modal Pop-Up
    const pso = document.getElementById("playerStartOverlay");
    const psoIcon = document.getElementById("psoIcon");
    const psoTitle = document.getElementById("psoTitle");
    const psoSub = document.getElementById("psoSubtitle");
    if (pso) {
      if (psoIcon) psoIcon.textContent = icon || "🎮";
      if (psoTitle) psoTitle.textContent = title;
      if (psoSub) {
        if (title.toLowerCase().includes("fruit")) {
          psoSub.textContent = "🍉 Landscape Fullscreen • Slice Fruits & Combos • AVOID BOMBS!";
        } else if (title.toLowerCase().includes("virus")) {
          psoSub.textContent = "👾 Fullscreen Blaster • Pop Swarms & Upgrade Cannons!";
        } else if (title.toLowerCase().includes("knife")) {
          psoSub.textContent = "🗡️ 3 Lives • Hit rotating target • Don't clash blades • 15+ Levels!";
        } else {
          psoSub.textContent = "Compete for tournament high scores, earn coins & climb global ranks!";
        }
      }
      pso.classList.remove("hidden");
    }

    state.prevView = "home";
    showView("player");
    try {
      tg?.expand?.();
      tg?.requestFullscreen?.();
    } catch (_) {}
    try {
      if (tg?.BackButton) {
        tg.BackButton.show();
        tg.BackButton.onClick(exitGameToHome);
      }
    } catch (_) {}
  }

  // Pre-game Start Button click
  document.getElementById("btnPsoStart")?.addEventListener("click", () => {
    haptic("medium");
    playStartChime();
    const pso = document.getElementById("playerStartOverlay");
    if (pso) pso.classList.add("hidden");

    if (views.player?.classList.contains("immersive-fullscreen")) {
      try {
        if (views.player.requestFullscreen && !document.fullscreenElement) {
          views.player.requestFullscreen().catch(() => {});
        }
        if (views.player.classList.contains("immersive-landscape")) {
          window.screen?.orientation?.lock?.("landscape")?.catch(() => {});
        }
      } catch (_) {}
    }

    let iframe = document.getElementById("customGameIframe");
    if (!iframe) {
      iframe = createFreshGameIframe();
    }

    const loader = document.getElementById("gamePlayerLoader");
    const loaderText = document.getElementById("gplText");
    if (loaderText) loaderText.textContent = "Launching Game...";
    if (loader) loader.classList.remove("hidden");

    if (iframe && state.currentGameUrl) {
      iframe.onload = () => {
        if (loader) loader.classList.add("hidden");
        iframe.style.opacity = "1";
      };
      iframe.src = buildGameUrlWithConfig(state.currentGameUrl);
    }
  });

  // In-Game Pause System
  const btnPauseGame = document.getElementById("btnPauseGamePlayer");
  const pauseOverlay = document.getElementById("playerPauseOverlay");
  const btnResumeGame = document.getElementById("btnResumeGame");
  const btnRestartGameInPlayer = document.getElementById("btnRestartGameInPlayer");
  const btnExitGameFromPause = document.getElementById("btnExitGameFromPause");

  function openPlayerPauseOverlay() {
    haptic("light");
    pauseOverlay?.classList.remove("hidden");
    const iframe = document.getElementById("customGameIframe");
    try {
      iframe?.contentWindow?.postMessage({ type: "PAUSE_GAME", action: "pause" }, "*");
    } catch (_) {}
  }

  btnPauseGame?.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    openPlayerPauseOverlay();
  });

  btnResumeGame?.addEventListener("click", () => {
    haptic("light");
    pauseOverlay?.classList.add("hidden");
    const iframe = document.getElementById("customGameIframe");
    try {
      iframe?.contentWindow?.postMessage({ type: "RESUME_GAME", action: "resume" }, "*");
    } catch (_) {}
  });

  btnRestartGameInPlayer?.addEventListener("click", () => {
    haptic("medium");
    pauseOverlay?.classList.add("hidden");
    const iframe = createFreshGameIframe();
    const loader = document.getElementById("gamePlayerLoader");
    if (loader) loader.classList.remove("hidden");
    if (iframe && state.currentGameUrl) {
      iframe.onload = () => {
        if (loader) loader.classList.add("hidden");
        iframe.style.opacity = "1";
      };
      iframe.src = buildGameUrlWithConfig(state.currentGameUrl);
    }
  });

  btnExitGameFromPause?.addEventListener("click", () => {
    pauseOverlay?.classList.add("hidden");
    exitGameToHome();
  });

  // Hero Sliding Window Carousel Control (Dynamic with Admin Manager)
  let heroCurrentSlide = 0;
  let heroTotalSlides = 4;
  let heroAutoSlideInterval = null;

  function setHeroSlide(idx) {
    if (heroTotalSlides <= 0) return;
    heroCurrentSlide = (idx + heroTotalSlides) % heroTotalSlides;
    const wrapper = document.getElementById("heroSlidesWrapper");
    if (wrapper) {
      wrapper.style.transform = `translateX(-${heroCurrentSlide * 100}%)`;
    }
    document.querySelectorAll(".carousel-dot").forEach((dot, dIdx) => {
      dot.classList.toggle("active", dIdx === heroCurrentSlide);
    });
  }

  // Smooth touch swipe support for mobile & Telegram
  const heroCarouselEl = document.getElementById("heroCarousel");
  if (heroCarouselEl) {
    let startX = 0;
    let endX = 0;
    heroCarouselEl.addEventListener("touchstart", (e) => {
      startX = e.touches[0].clientX;
      if (heroAutoSlideInterval) clearInterval(heroAutoSlideInterval);
    }, { passive: true });

    heroCarouselEl.addEventListener("touchend", (e) => {
      endX = e.changedTouches[0].clientX;
      const diff = endX - startX;
      if (Math.abs(diff) > 35) {
        if (diff < 0) {
          setHeroSlide(heroCurrentSlide + 1);
        } else {
          setHeroSlide(heroCurrentSlide - 1);
        }
      }
      startHeroAutoSlide();
    }, { passive: true });
  }

  window.addEventListener("resize", () => {
    setHeroSlide(heroCurrentSlide);
  });

  function startHeroAutoSlide() {
    if (heroAutoSlideInterval) clearInterval(heroAutoSlideInterval);
    if (heroTotalSlides <= 1) return;
    heroAutoSlideInterval = setInterval(() => {
      setHeroSlide(heroCurrentSlide + 1);
    }, 4500);
  }

  function bindDefaultHeroButtons() {
    document.getElementById("btnPlayAviatorHero")?.addEventListener("click", () => {
      haptic("heavy");
      launchWebGame("Aviator Rocket", "/static/games/aviator/index.html", "🚀");
    });
    document.getElementById("btnPlaySpeedwayHero")?.addEventListener("click", () => {
      haptic("heavy");
      launchWebGame("T-Rex Cyber Run", "/static/games/dino/index.html", "🦖");
    });
    document.getElementById("btnPlayInvadersHero")?.addEventListener("click", () => {
      haptic("heavy");
      launchWebGame("Galaxy Defender 3D", "/static/games/space_invaders/index.html", "🚀");
    });
    document.getElementById("btnPlayTetrisHero")?.addEventListener("click", () => {
      haptic("heavy");
      launchWebGame("Retro Tetris", "/static/games/tetris/index.html", "🧩");
    });

    document.querySelectorAll("#carouselDots .carousel-dot").forEach((dot, idx) => {
      dot.addEventListener("click", () => {
        haptic("light");
        setHeroSlide(idx);
        startHeroAutoSlide();
      });
    });

    // Sync custom logos to default slides if available
    const aviatorLogo = localStorage.getItem("game_logo_/static/games/aviator/index.html") || localStorage.getItem("game_logo_Aviator Rocket");
    const dinoLogo = localStorage.getItem("game_logo_/static/games/dino/index.html") || localStorage.getItem("game_logo_T-Rex Cyber Run");
    const spaceLogo = localStorage.getItem("game_logo_/static/games/space_invaders/index.html") || localStorage.getItem("game_logo_Galaxy Defender 3D");
    const tetrisLogo = localStorage.getItem("game_logo_/static/games/tetris/index.html") || localStorage.getItem("game_logo_Retro Tetris");

    const slides = document.querySelectorAll("#heroSlidesWrapper .hero-slide");
    if (slides[0] && aviatorLogo) slides[0].querySelector("img")?.setAttribute("src", aviatorLogo);
    if (slides[1] && dinoLogo) slides[1].querySelector("img")?.setAttribute("src", dinoLogo);
    if (slides[2] && spaceLogo) slides[2].querySelector("img")?.setAttribute("src", spaceLogo);
    if (slides[3] && tetrisLogo) slides[3].querySelector("img")?.setAttribute("src", tetrisLogo);
  }

  bindDefaultHeroButtons();
  startHeroAutoSlide();

  async function loadHeroCarouselBanners() {
    const wrapper = document.getElementById("heroSlidesWrapper");
    const dotsWrap = document.querySelector(".carousel-nav-dots");
    if (!wrapper) return;

    try {
      const res = await fetch("/api/promo-banners");
      if (!res.ok) return;
      const data = await res.json();
      const DEFAULT_HERO_BANNERS = [
        {
          title: "Aviator Crash",
          description: "Multiply your coin balance before the rocket bursts!",
          badge: "HOT 🔥",
          badge2: "x1000",
          bg_theme: "slide-aviator",
          game_title: "Aviator Rocket",
          game_url: "/static/games/aviator/index.html",
          game_icon: "🚀",
          image_url: "/static/banners/aviator_promo.png"
        },
        {
          title: "T-Rex Cyber Run",
          description: "Infinite cyberpunk hurdle runner with high-speed neon ramps!",
          badge: "FEATURED 🦖",
          badge2: "SPEEDWAY",
          bg_theme: "slide-speedway",
          game_title: "T-Rex Cyber Run",
          game_url: "/static/games/dino/index.html",
          game_icon: "🦖",
          image_url: "/static/banners/dino_promo.png"
        },
        {
          title: "Galaxy Defender",
          description: "Classic neon 3D retro space shooter action with boss fights!",
          badge: "ARCADE 👾",
          badge2: "BOSS RAID",
          bg_theme: "slide-invaders",
          game_title: "Galaxy Defender 3D",
          game_url: "/static/games/space_invaders/index.html",
          game_icon: "👾",
          image_url: "/static/banners/space_promo.png"
        },
        {
          title: "Retro Tetris",
          description: "Classic block-clearing arcade puzzle with glowing neon lines!",
          badge: "PUZZLE 🧩",
          badge2: "CLASSIC",
          bg_theme: "slide-tetris",
          game_title: "Retro Tetris",
          game_url: "/static/games/tetris/index.html",
          game_icon: "🧩",
          image_url: "/static/banners/tetris_promo.png"
        }
      ];

      const banners = (data.banners && data.banners.length) ? data.banners : DEFAULT_HERO_BANNERS;

      heroTotalSlides = banners.length;
      wrapper.innerHTML = "";
      if (dotsWrap) dotsWrap.innerHTML = "";

      banners.forEach((b, idx) => {
        const theme = b.bg_theme || "slide-aviator";
        let glowClass = "red-glow";
        let ctaClass = "red-cta";
        let ctaIcon = "rocket";
        if (theme.includes("speedway") || theme.includes("blue")) { glowClass = "blue-glow"; ctaClass = "blue-cta"; ctaIcon = "gauge"; }
        else if (theme.includes("invaders") || theme.includes("purple")) { glowClass = "purple-glow"; ctaClass = "purple-cta"; ctaIcon = "shield"; }
        else if (theme.includes("tetris") || theme.includes("green")) { glowClass = "green-glow"; ctaClass = "green-cta"; ctaIcon = "boxes"; }
        else if (theme.includes("gold")) { glowClass = "gold-glow"; ctaClass = "gold-cta"; ctaIcon = "trophy"; }
        else if (theme.includes("cyan")) { glowClass = "cyan-glow"; ctaClass = "cyan-cta"; ctaIcon = "zap"; }
        else { ctaIcon = "play"; }

        // Live artwork: use custom local logo if updated, else banner image_url, or fallback to game_current_image
        const localLogo = localStorage.getItem("game_logo_" + (b.game_url || "")) || localStorage.getItem("game_logo_" + (b.game_title || ""));
        const artSrc = (localLogo && localLogo.trim()) || b.image_url || b.game_current_image || "/static/banners/welcome_banner.jpg";

        const slide = document.createElement("div");
        slide.className = `hero-slide ${idx === 0 ? "active" : ""}`;
        slide.dataset.slide = idx;
        slide.innerHTML = `
          <div class="hero-feature-card ${theme}">
            <div class="hero-feature-glow ${glowClass}"></div>
            <div class="hero-feature-body">
              <div class="hero-feature-content">
                <div class="hero-badge-row">
                  ${b.badge ? `<span class="hero-badge featured">${escapeHtml(b.badge)}</span>` : ""}
                  ${b.badge2 ? `<span class="hero-badge live">${escapeHtml(b.badge2)}</span>` : ""}
                </div>
                <div class="hero-feature-title">${escapeHtml(b.title)}</div>
                <div class="hero-feature-desc">${escapeHtml(b.description || "")}</div>
                <div class="hero-feature-cta-row">
                  <button class="btn-hero-play ${ctaClass}" data-url="${escapeHtml(b.game_url)}" data-title="${escapeHtml(b.game_title || b.title)}" data-icon="${escapeHtml(b.game_icon || "🎮")}">
                    <i data-lucide="${ctaIcon}" class="lucide-sm"></i> PLAY NOW
                  </button>
                </div>
              </div>
              <div class="hero-feature-visual">
                <img src="${artSrc}" alt="${escapeHtml(b.title)}" class="hero-slide-art" onerror="this.src='/static/banners/welcome_banner.jpg'" />
              </div>
            </div>
          </div>
        `;

        wrapper.appendChild(slide);

        // Indicator dot
        if (dotsWrap) {
          const dot = document.createElement("div");
          dot.className = `carousel-dot ${idx === 0 ? "active" : ""}`;
          dot.dataset.index = idx;
          dot.addEventListener("click", () => {
            haptic("light");
            setHeroSlide(idx);
            startHeroAutoSlide();
          });
          dotsWrap.appendChild(dot);
        }
      });

      // Attach play click listeners
      wrapper.querySelectorAll(".btn-hero-play").forEach(btn => {
        btn.addEventListener("click", () => {
          haptic("heavy");
          launchWebGame(btn.dataset.title, btn.dataset.url, btn.dataset.icon);
        });
      });

      if (window.lucide) {
        window.lucide.createIcons();
      }
      setTimeout(initBubbleText, 40);

      setHeroSlide(0);
      startHeroAutoSlide();
    } catch (e) {
      console.warn("Failed to load promo banners:", e);
    }
  }

  // Initial load of sliding window banners, pricing & tournaments (loadPublicAds runs cleanly after initAuth resolves isAdmin/isPremier)
  loadHeroCarouselBanners();
  loadShopConfig();
  loadPublicTournaments();
  setTimeout(checkForceSubscribeGate, 700);

  document.getElementById("btnPlayQuest")?.addEventListener("click", () => {
    haptic("medium");
    launchWebGame("Aviator Rocket", "/static/games/aviator/index.html", "🚀");
  });

  document.getElementById("btnJoinTournament")?.addEventListener("click", async () => {
    haptic("heavy");
    if (!window.__publicTournaments?.length) {
      await loadPublicTournaments();
    }
    const first = window.__publicTournaments?.[0];
    if (first) {
      openTournamentModal(first.id);
    } else {
      launchWebGame("Aviator Rocket", "/static/games/aviator/index.html", "🚀");
    }
  });

  // Hub shortcuts navigation
  document.querySelectorAll(".hub-shortcut-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      haptic("light");
      const nav = btn.dataset.nav;
      if (nav) {
        showView(nav);
      }
    });
  });

  // Category filter scroll bar
  document.querySelectorAll(".cat-filter-btn").forEach(btn => {
    if (btn.id === "btnToggleSearch" || btn.id === "btnNavAddGame") return;
    btn.addEventListener("click", () => {
      haptic("light");
      document.querySelectorAll(".cat-filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.gameFilterCat = btn.dataset.cat || "all";
      renderFilteredGames();
      document.getElementById("sectionAllGames")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  // Search toggle and clear
  const btnToggleSearch = document.getElementById("btnToggleSearch");
  const searchDrawer = document.getElementById("searchDrawer");
  const btnClearSearch = document.getElementById("btnClearSearch");
  btnToggleSearch?.addEventListener("click", () => {
    searchDrawer?.classList.toggle("hidden");
    if (!searchDrawer?.classList.contains("hidden")) {
      document.getElementById("inputGameSearch")?.focus();
    }
  });
  btnClearSearch?.addEventListener("click", () => {
    const sInput = document.getElementById("inputGameSearch");
    if (sInput) {
      sInput.value = "";
      state.gameSearchQuery = "";
      btnClearSearch.classList.add("hidden");
      renderFilteredGames();
    }
  });

  // Chunky category cards
  document.querySelectorAll(".chunky-cat-card").forEach(card => {
    card.addEventListener("click", () => {
      haptic("medium");
      const cat = card.dataset.cat;
      state.gameFilterCat = cat;
      document.querySelectorAll(".cat-filter-btn").forEach(b => {
        b.classList.toggle("active", b.dataset.cat === cat);
      });
      renderFilteredGames();
      document.getElementById("sectionAllGames")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  // ============================================================
  // CONFETTI PARTICLE SYSTEM (CELEBRATIONS & PAYMENTS)
  // ============================================================
  function triggerConfetti() {
    const canvas = document.getElementById("confettiCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#facc15", "#f59e0b", "#38bdf8", "#ec4899", "#10b981", "#a855f7"];
    const particles = [];
    const count = 75;

    for (let i = 0; i < count; i++) {
      particles.push({
        x: canvas.width / 2 + (Math.random() - 0.5) * 60,
        y: canvas.height * 0.4 + (Math.random() - 0.5) * 40,
        vx: (Math.random() - 0.5) * 14,
        vy: (Math.random() - 0.9) * 16,
        size: Math.random() * 8 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 12,
        alpha: 1,
        gravity: 0.38,
      });
    }

    let startTime = performance.now();
    function renderConfetti(now) {
      const elapsed = now - startTime;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      let alive = false;
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.rotation += p.rotSpeed;
        p.alpha -= 0.009;

        if (p.alpha > 0 && p.y < canvas.height + 50) {
          alive = true;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
          ctx.restore();
        }
      });

      if (alive && elapsed < 4000) {
        requestAnimationFrame(renderConfetti);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(renderConfetti);
  }

  // ============================================================
  // TELEGRAM STARS COIN SHOP & BOT API 8.0 INVOICES
  // ============================================================
  const modalStarsShop = document.getElementById("modalStarsShop");
  const btnCloseStarsShop = document.getElementById("btnCloseStarsShop");
  const coinPill = document.getElementById("coinPill");

  function canUseTelegramStarsInStore() {
    const twa = window.Telegram?.WebApp;
    const hasInit = Boolean(twa && twa.initData);
    const plat = String(twa?.platform || "").toLowerCase();
    const isDesktopPlat = ["tdesktop", "macos", "linux", "weba", "web", "webk", "webz"].includes(plat);
    const isMobileUa = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || "");
    return hasInit && !isDesktopPlat && isMobileUa;
  }

  function applyStorePlatformMode() {
    const allowStars = canUseTelegramStarsInStore();
    const tabsNav = document.querySelector("#modalStarsShop .store-tabs-nav");
    const starsTab = document.getElementById("tabContentStars");
    const upiTab = document.getElementById("tabContentUpi");
    const cryptoTab = document.getElementById("tabContentCrypto");

    if (!allowStars) {
      if (tabsNav) tabsNav.classList.add("hidden");
      if (starsTab) {
        starsTab.classList.remove("active");
        starsTab.classList.add("hidden");
      }
      if (cryptoTab) {
        cryptoTab.classList.remove("active");
        cryptoTab.classList.add("hidden");
      }
      if (upiTab) {
        upiTab.classList.remove("hidden");
        upiTab.classList.add("active");
      }
    } else {
      if (tabsNav) tabsNav.classList.remove("hidden");
      starsTab?.classList.remove("hidden");
      cryptoTab?.classList.remove("hidden");
      upiTab?.classList.remove("hidden");
    }
  }

  function openStarsShop() {
    haptic("light");
    const storedCoins = localStorage.getItem("flipster_coins") || localStorage.getItem("aviator_coins") || "1000";
    const shopBalEl = document.getElementById("shopUserCoins");
    if (shopBalEl) shopBalEl.textContent = `🪙 ${Number(storedCoins).toLocaleString()} Coins`;
    applyStorePlatformMode();
    modalStarsShop?.classList.remove("hidden");
    updateUpiDisplay();
    loadShopConfig();
    if (window.lucide) window.lucide.createIcons();
  }

  function closeStarsShop() {
    modalStarsShop?.classList.add("hidden");
  }

  coinPill?.addEventListener("click", openStarsShop);
  document.getElementById("navShopBtn")?.addEventListener("click", openStarsShop);
  btnCloseStarsShop?.addEventListener("click", closeStarsShop);
  modalStarsShop?.addEventListener("click", (e) => {
    if (e.target === modalStarsShop) closeStarsShop();
  });

  // Handle Stars Purchase Buttons
  document.querySelectorAll(".btn-buy-stars").forEach((btn) => {
    btn.addEventListener("click", async () => {
      haptic("medium");
      const packId = btn.dataset.pack;
      const stars = parseInt(btn.dataset.stars, 10);
      const coins = parseInt(btn.dataset.coins, 10);

      btn.disabled = true;
      const originalText = btn.innerHTML;
      btn.innerHTML = `<span class="star-sym">⏳</span> Invoicing...`;

      try {
        const res = await fetch("/api/stars/create-invoice", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            pack_id: packId,
            init_data: tg?.initData || "",
            guest_id: state.userId || "guest",
          }),
        });
        const data = await res.json();

        if (data.invoice_link) {
          if (tg && typeof tg.openInvoice === "function" && !data.mock) {
            // Live Telegram Client Native Payment Drawer
            tg.openInvoice(data.invoice_link, (status) => {
              if (status === "paid") {
                triggerConfetti();
                try { tg?.HapticFeedback?.notificationOccurred("success"); } catch (_) {}
                const cur = parseInt(localStorage.getItem("flipster_coins") || "1000", 10);
                const next = cur + coins;
                localStorage.setItem("flipster_coins", next);
                localStorage.setItem("aviator_coins", next);
                document.getElementById("coinVal").textContent = next.toLocaleString();
                document.getElementById("shopUserCoins").textContent = `🪙 ${next.toLocaleString()} Coins`;
                alert(`🎉 Payment Verified!\n\nSuccessfully added +${coins.toLocaleString()} Coins with ${stars} Telegram Stars!`);
                closeStarsShop();
              } else if (status === "cancelled") {
                console.log("Invoice cancelled by user.");
              } else {
                alert("Payment was not completed.");
              }
            });
          } else {
            // Dev / Mock Browser fallback for local testing
            await fetch("/api/stars/dev-credit", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ user_id: state.userId || "guest", coins: coins }),
            });
            triggerConfetti();
            try { tg?.HapticFeedback?.notificationOccurred("success"); } catch (_) {}
            const cur = parseInt(localStorage.getItem("flipster_coins") || "1000", 10);
            const next = cur + coins;
            localStorage.setItem("flipster_coins", next);
            localStorage.setItem("aviator_coins", next);
            document.getElementById("coinVal").textContent = next.toLocaleString();
            document.getElementById("shopUserCoins").textContent = `🪙 ${next.toLocaleString()} Coins`;
            alert(`🎉 [Mock Test Mode]\n\nSuccessfully credited +${coins.toLocaleString()} Coins (${stars} Stars) for testing!`);
            closeStarsShop();
          }
        } else {
          alert(`Could not generate Stars invoice: ${data.detail || "Server error"}`);
        }
      } catch (err) {
        console.error("Payment error:", err);
        alert("Payment connection error. Please try again.");
      } finally {
        btn.disabled = false;
        btn.innerHTML = originalText;
      }
    });
  });

  // Store Tab Switching (Stars, UPI, Crypto)
  document.querySelectorAll(".store-tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      haptic("light");
      document.querySelectorAll(".store-tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const target = btn.dataset.tab;
      document.getElementById("tabContentStars")?.classList.toggle("active", target === "stars");
      document.getElementById("tabContentUpi")?.classList.toggle("active", target === "upi");
      document.getElementById("tabContentCrypto")?.classList.toggle("active", target === "crypto");
    });
  });

  // State for UPI deposit — strictly uses Official Chibi Robot QRs (no random external QR fallback)
  const OFFICIAL_ROBOT_QRS = {
    oksbi: {
      upiId: "keshavpatel3690-1@oksbi",
      upiName: "Keshav Patel",
      src: "/static/qr/keshav_official_qr_2_robot.png?v=20261211_2",
      filename: "keshav_official_robot_qr_gpay.png",
      label: "👑 GPay (OKSBI) Robot QR",
    },
    upi: {
      upiId: "9131201107@upi",
      upiName: "KESHAV PATEL",
      src: "/static/qr/keshav_official_qr_1_robot.png?v=20261211_2",
      filename: "keshav_official_robot_qr_upi.png",
      label: "⚡ Official UPI Robot QR",
    },
  };
  let shopConfig = { upi_id: OFFICIAL_ROBOT_QRS.oksbi.upiId, upi_name: OFFICIAL_ROBOT_QRS.oksbi.upiName };
  let selectedUpiPack = { id: "pack_inr_99", inr: 99, coins: 18000 };
  let selectedUpiMethod = "oksbi";
  let userPickedUpiMethod = false;

  function getActiveUpiDetails() {
    const preset = OFFICIAL_ROBOT_QRS[selectedUpiMethod] || OFFICIAL_ROBOT_QRS.oksbi;
    return {
      upiId: preset.upiId,
      upiName: preset.upiName,
      src: preset.src,
      filename: preset.filename,
      label: preset.label,
    };
  }

  async function loadShopConfig() {
    try {
      const res = await fetch("/api/shop/config");
      const data = await res.json();
      shopConfig = data;
      const serverUpi = String(data?.upi_id || "").trim().toLowerCase();
      if (!userPickedUpiMethod) {
        if (serverUpi === OFFICIAL_ROBOT_QRS.upi.upiId.toLowerCase()) {
          selectedUpiMethod = "upi";
        } else {
          selectedUpiMethod = "oksbi";
        }
      }
      if (data.feature_pricing) {
        state.featurePricing = data.feature_pricing;
      }
      if (Array.isArray(data.star_packs)) {
        let hasOneStar = false;
        data.star_packs.forEach((sp) => {
          if (Number(sp.stars) === 1) hasOneStar = true;
          const btn = document.querySelector(`.btn-buy-stars[data-pack="${sp.id}"]`);
          if (btn) {
            btn.dataset.stars = sp.stars;
            btn.dataset.coins = sp.coins;
            btn.innerHTML = `<span class="star-sym">⭐</span> ${sp.stars} Star${sp.stars > 1 ? "s" : ""}`;
          }
        });
        document.getElementById("shopTrialNoticeBanner")?.classList.toggle("hidden", !hasOneStar);
      }
      if (typeof updatePremierTierUI === "function") updatePremierTierUI();
      if (Array.isArray(data.inr_packs)) {
        data.inr_packs.forEach((ip) => {
          const pill = document.querySelector(`.upi-pack-pill[data-pack="${ip.id}"]`);
          if (pill) {
            pill.dataset.inr = ip.price_inr;
            pill.dataset.coins = ip.coins;
            pill.textContent = `₹${ip.price_inr} • ${(ip.coins / 1000).toFixed(0)}k`;
          }
        });
      }
      if (data.channel_url && data.channel_url !== "https://t.me/ghost_help_and_support_bot") {
        const chBtn = document.getElementById("btnOfficialChannelLink");
        if (chBtn) {
          chBtn.href = data.channel_url;
          chBtn.textContent = "JOIN";
        }
      }
      updateUpiDisplay();
    } catch (_) {}
  }

  function isInsideTelegramWebView() {
    const twa = window.Telegram?.WebApp;
    const hasPlat = Boolean(twa && twa.platform && twa.platform !== "unknown");
    const hasInit = Boolean(twa && twa.initData);
    const uaHasTg = /Telegram/i.test(navigator.userAgent || "");
    return hasInit || hasPlat || uaHasTg;
  }

  function updateUpiDisplay() {
    const active = getActiveUpiDetails();
    const amount = selectedUpiPack.inr;
    const qrSrc = active.src;

    const methodSwitch = document.getElementById("upiQrMethodSwitch");
    if (methodSwitch) {
      methodSwitch.classList.remove("hidden");
      methodSwitch.querySelectorAll(".upi-method-pill").forEach((pill) => {
        pill.classList.toggle("active", pill.dataset.upiMethod === selectedUpiMethod);
      });
    }

    const qrImg = document.getElementById("upiQrImage");
    if (qrImg) {
      qrImg.src = qrSrc;
      qrImg.alt = active.label;
    }
    const saveBtn = document.getElementById("btnSaveUpiQr");
    if (saveBtn) {
      saveBtn.href = qrSrc;
      saveBtn.setAttribute("download", active.filename);
    }
    const upiDisplay = document.getElementById("displayUpiId");
    if (upiDisplay) upiDisplay.textContent = active.upiId;

    const amtBadge = document.getElementById("upiAmountBadge");
    if (amtBadge) amtBadge.textContent = `PAY ₹${amount}`;
  }

  function openUpiQrZoom() {
    haptic("light");
    const active = getActiveUpiDetails();
    const amount = selectedUpiPack.inr;
    openPopupAd({
      title: `${active.label} • ₹${amount}`,
      description: `Scan with GPay, PhonePe, Paytm, or any UPI app • UPI ID: ${active.upiId}`,
      media_url: active.src,
      _mediaKind: "image",
      cta_label: "Close QR",
      target_url: "",
      isPreviewDraft: true,
    });
  }

  document.querySelectorAll("#upiQrMethodSwitch .upi-method-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      haptic("light");
      userPickedUpiMethod = true;
      selectedUpiMethod = pill.dataset.upiMethod === "upi" ? "upi" : "oksbi";
      updateUpiDisplay();
    });
  });

  document.getElementById("upiQrImage")?.addEventListener("click", openUpiQrZoom);
  document.getElementById("btnZoomUpiQr")?.addEventListener("click", openUpiQrZoom);

  // Handle UPI Pack Selection
  document.querySelectorAll(".upi-pack-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      haptic("light");
      document.querySelectorAll(".upi-pack-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      selectedUpiPack = {
        id: pill.dataset.pack,
        inr: parseInt(pill.dataset.inr, 10),
        coins: parseInt(pill.dataset.coins, 10),
      };
      updateUpiDisplay();
    });
  });

  document.getElementById("btnSaveUpiQr")?.addEventListener("click", (e) => {
    if (isInsideTelegramWebView()) {
      e.preventDefault();
      openUpiQrZoom();
      alert("📸 Take a screenshot of this Robot QR to save it, or copy the UPI ID below.");
    }
  });

  document.getElementById("btnPayUpiIntent")?.addEventListener("click", (e) => {
    e.preventDefault();
    haptic("light");
    const active = getActiveUpiDetails();
    const amount = selectedUpiPack.inr;
    const upiUrl = `upi://pay?pa=${encodeURIComponent(active.upiId)}&pn=${encodeURIComponent(active.upiName)}&am=${amount}&cu=INR`;
    const isAndroidMobile = /Android/i.test(navigator.userAgent || "");

    try { navigator.clipboard?.writeText(active.upiId); } catch (_) {}

    if (isAndroidMobile && !isInsideTelegramWebView()) {
      const a = document.createElement("a");
      a.href = upiUrl;
      a.rel = "noopener";
      a.click();
      return;
    }

    openUpiQrZoom();
    alert(
      `📋 Copied UPI ID: ${active.upiId} (Pay ₹${amount})\n\n` +
      `Telegram restricts opening GPay / PhonePe links directly inside its browser.\n` +
      `Scan this Robot QR or paste the copied UPI ID into your UPI app.`
    );
  });

  // Copy UPI ID
  document.getElementById("btnCopyUpiId")?.addEventListener("click", () => {
    haptic("light");
    const upiId = getActiveUpiDetails().upiId;
    navigator.clipboard?.writeText(upiId).then(() => {
      alert(`📋 Copied UPI ID: ${upiId}`);
    });
  });

  applyStorePlatformMode();
  updateUpiDisplay();

  // Submit UTR Reference
  document.getElementById("formSubmitUtr")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const utrInput = document.getElementById("inputUtrRef");
    const utr = utrInput.value.trim();
    if (utr.length < 6) {
      alert("Please enter a valid 12-digit UPI Reference / UTR Number from your payment receipt.");
      return;
    }
    const btn = document.getElementById("btnSubmitUtr");
    btn.disabled = true;
    btn.textContent = "Verifying...";

    try {
      const res = await fetch("/api/shop/submit-upi-deposit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pack_id: selectedUpiPack.id,
          utr_ref: utr,
          init_data: tg?.initData || "",
          guest_id: state.userId || "guest",
          guest_name: state.userName || "Player",
        }),
      });
      const data = await res.json();
      if (res.ok) {
        haptic("heavy");
        alert(
          `✅ Deposit Request Submitted!\n\n` +
          `Pack: ₹${selectedUpiPack.inr} (+${selectedUpiPack.coins.toLocaleString()} Coins)\n` +
          `UTR Ref: ${utr}\n\n` +
          `The admin has been notified and will verify your transaction to credit coins within 2-5 minutes!`
        );
        utrInput.value = "";
        closeStarsShop();
      } else {
        alert(`Error: ${data.detail || "Could not submit deposit."}`);
      }
    } catch (err) {
      alert("Connection error while submitting UTR.");
    } finally {
      btn.disabled = false;
      btn.textContent = "Verify";
    }
  });

  // Listen for iframe child game messages (e.g. from Aviator, Fruit Slice, Knife Hit)
  window.addEventListener("message", (event) => {
    const data = event.data;
    if (!data) return;

    // Close & Pause forwarded from in-game buttons
    if (
      data.type === "closeGame" ||
      data.type === "close" ||
      data.type === "exitGame" ||
      data.type === "back" ||
      data.action === "close" ||
      data.action === "exit"
    ) {
      exitGameToHome();
      return;
    }

    if (
      data.type === "pauseGame" ||
      data.type === "pause" ||
      data.action === "pause"
    ) {
      openPlayerPauseOverlay();
      return;
    }

    if (data.type === "OPEN_STARS_SHOP") {
      openStarsShop();
    }

    // Capture final game stats so #modalMatchResult merges game + arena stats into ONE popup
    if (
      data.type === "fruit_slice_game_over" ||
      data.type === "knife_hit_game_over" ||
      data.type === "sheep_fight_game_over" ||
      data.type === "virus_breaker_game_over" ||
      data.type === "game_over"
    ) {
      state.lastArenaGameStats = {
        score: data.score,
        level: data.level,
        stage: data.stage,
        knives: data.knives,
        apples: data.apples,
        sliced: data.sliced,
        max_combo: data.max_combo,
        reason: data.reason,
      };
      haptic("heavy");
      playGameOverDefeatSound();
    }

    // Multiplayer Arena live score bridging
    if (data.type === "arena_live_score") {
      if (data.score !== undefined || data.level !== undefined || data.stage !== undefined) {
        state.lastArenaGameStats = {
          ...(state.lastArenaGameStats || {}),
          score: data.score,
          level: data.level,
          stage: data.stage,
        };
      }
      if (state.ws && state.ws.readyState === WebSocket.OPEN) {
        state.ws.send(JSON.stringify({
          type: "score_update",
          score: data.score,
          level: data.level || data.stage || 1,
          lives: data.lives,
          status: data.status,
        }));
      }
    }
  });

  // ============================================================
  // BOT API 8.0: ADD TO HOME SCREEN FEATURE
  // ============================================================
  const btnAddToHomeScreen = document.getElementById("btnAddToHomeScreen");
  const homeScreenStatusMsg = document.getElementById("homeScreenStatusMsg");

  if (btnAddToHomeScreen) {
    // Check home screen support if available in Bot API 8.0+
    try {
      if (tg && typeof tg.checkHomeScreenStatus === "function") {
        tg.checkHomeScreenStatus((status) => {
          if (status === "added") {
            btnAddToHomeScreen.innerHTML = `<i data-lucide="check-circle" class="lucide-sm"></i> Installed on Home Screen`;
            btnAddToHomeScreen.disabled = true;
            if (homeScreenStatusMsg) homeScreenStatusMsg.textContent = "✅ Ghost Plays is installed on your device!";
          }
        });
      }
    } catch (_) {}

    btnAddToHomeScreen.addEventListener("click", () => {
      haptic("heavy");
      try {
        if (tg && typeof tg.addToHomeScreen === "function") {
          tg.addToHomeScreen();
        } else {
          alert(
            "📲 Install Ghost Plays on Phone:\n\n" +
            "1. In the Telegram app, open this Mini App.\n" +
            "2. Tap the ⋮ (three dots) menu in the top right.\n" +
            "3. Select 'Add to Home Screen'!"
          );
        }
      } catch (_) {
        alert("Tip: Open Mini App menu (⋮) in Telegram and tap 'Add to Home Screen'.");
      }
    });
  }

  // Direct promo launcher map for one-click Gamee-style play buttons
  const PROMO_LAUNCH_MAP = {
    aviator: { title: "Aviator Rocket", url: "/static/games/aviator/index.html", icon: "🚀" },
    flipster: { title: "Aviator Rocket", url: "/static/games/aviator/index.html", icon: "🚀" },
    dino: { title: "Cyber Dino", url: "/static/games/dino/index.html", icon: "🦖" },
    tetris: { title: "Retro Tetris", url: "/static/games/tetris/index.html", icon: "🧩" },
    space_invaders: { title: "Galaxy Defender", url: "/static/games/space_invaders/index.html", icon: "👾" },
    knife_hit: { title: "Knife Master 3D", url: "/static/games/knife_hit/index.html", icon: "🗡️" },
    knife: { title: "Knife Master 3D", url: "/static/games/knife_hit/index.html", icon: "🗡️" },
    tictactoe: { title: "XO Blitz", url: "/static/games/tictactoe/index.html", icon: "❌" },
    xo: { title: "XO Blitz", url: "/static/games/tictactoe/index.html", icon: "❌" },
    "2048": { title: "2048 Neon", url: "/static/games/2048/index.html", icon: "🔢" },
    space_race: { title: "Space Race", url: "/static/games/space_race/index.html", icon: "🚀" },
    breakout: { title: "Neon Breakout", url: "/static/games/breakout/index.html", icon: "🧱" },
    snake: { title: "Retro Snake", url: "/static/games/snake/index.html", icon: "🐍" },
    helix_jump: { title: "Helix Spiral", url: "/static/games/helix_jump/index.html", icon: "🌀" },
    fruit_slice: { title: "Fruit Ninja", url: "/static/games/fruit_slice/index.html", icon: "🍉" },
    tower_stack: { title: "Tower Stack", url: "/static/games/tower_stack/index.html", icon: "🏗️" },
    roll_ball: { title: "Roll the Ball", url: "/static/games/roll_ball/index.html", icon: "🪵" },
    uno: { title: "UNO Classic Arena", url: "/static/games/uno/index.html", icon: "🃏" },
    speed_typer: { title: "Speed Typer", url: "/static/games/speed_typer/index.html", icon: "⌨️" },
    wordle: { title: "Wordle Guess", url: "/static/games/wordle/index.html", icon: "🔤" },
  };

  // Check URL query parameters and Telegram Mini App start_param for auto-nav
  const urlParams = new URLSearchParams(window.location.search);
  const tgStartParam = urlParams.get("tgWebAppStartParam") || 
                       window.Telegram?.WebApp?.initDataUnsafe?.start_param || 
                       urlParams.get("startapp") || 
                       "";

  let targetGame = urlParams.get("game") || "";
  if (!targetGame && tgStartParam.startsWith("game_")) {
    targetGame = tgStartParam.replace("game_", "");
  }

  if (urlParams.get("tab") === "shop" || tgStartParam === "shop") {
    setTimeout(openStarsShop, 300);
  } else if (targetGame && PROMO_LAUNCH_MAP[targetGame.toLowerCase()]) {
    const g = PROMO_LAUNCH_MAP[targetGame.toLowerCase()];
    setTimeout(() => {
      launchWebGame(g.title, g.url, g.icon);
    }, 400);
  }

  function getAdminSecret(preferredInputId = "") {
    if (preferredInputId) {
      const preferred = document.getElementById(preferredInputId)?.value.trim();
      if (preferred) return preferred;
    }
    const fromTourn = document.getElementById("tournAdminSecret")?.value.trim();
    const fromPlayers = document.getElementById("playersAdminSecret")?.value.trim();
    const fromAds = document.getElementById("adsAdminSecret")?.value.trim();
    const fromPricing = document.getElementById("pricingAdminSecret")?.value.trim();
    const fromBanner = document.getElementById("bannerAdminSecret")?.value.trim();
    const fromGame = document.getElementById("inputAdminSecret")?.value.trim();
    const fromStorage = localStorage.getItem("minigame_admin_secret")?.trim();
    return fromTourn || fromPlayers || fromAds || fromPricing || fromBanner || fromGame || fromStorage || "";
  }

  function syncAdminSecret(val) {
    if (!val) return;
    localStorage.setItem("minigame_admin_secret", val);
    ["tournAdminSecret", "playersAdminSecret", "adsAdminSecret", "pricingAdminSecret", "bannerAdminSecret", "inputAdminSecret"].forEach((id) => {
      const el = document.getElementById(id);
      if (el && el.value !== val) el.value = val;
    });
  }

  function initAdminSecretInputs() {
    const saved = localStorage.getItem("minigame_admin_secret") || "";
    ["tournAdminSecret", "playersAdminSecret", "adsAdminSecret", "pricingAdminSecret", "bannerAdminSecret", "inputAdminSecret"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        if (saved && !el.value) el.value = saved;
        if (!el.dataset.secWired) {
          el.dataset.secWired = "true";
          el.addEventListener("input", () => syncAdminSecret(el.value.trim()));
        }
      }
    });
  }

  async function loadAdminGamesList() {
    initAdminSecretInputs();
    const listEl = document.getElementById("adminGamesList");
    const res = await fetch("/api/custom-games");
    const data = await res.json();
    if (!data.games.length) {
      listEl.innerHTML = `<div style="font-size: 0.8rem; color: var(--muted);">No games added yet.</div>`;
      return;
    }
    const secret = getAdminSecret();
    listEl.innerHTML = data.games
      .map(
        (g) => {
          const logoEl = g.image_url
            ? `<img src="${g.image_url}" style="width:26px;height:26px;border-radius:6px;object-fit:cover;vertical-align:middle;margin-right:6px;" alt="">`
            : `<span style="font-size:1.1rem;margin-right:6px;">${g.icon || "🎮"}</span>`;
          return `
      <div class="admin-game-row" style="display:flex;align-items:center;justify-content:space-between;padding:6px 0;border-bottom:1px solid rgba(255,255,255,0.06);">
        <span style="display:flex;align-items:center;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:200px;">${logoEl} <strong>${g.title}</strong></span>
        <div style="display:flex;gap:6px;">
          <button class="btn small primary" data-edit="${g.id}" title="Edit Game & Logo">✏️</button>
          <button class="btn small danger" data-del="${g.id}" title="Delete Game">🗑️</button>
        </div>
      </div>`;
        }
      )
      .join("");

    listEl.querySelectorAll("[data-edit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.edit;
        const g = (data.games || []).find((item) => String(item.id) === String(id));
        if (!g) return;
        state.editingGameId = g.id;

        document.getElementById("inputGameTitle").value = g.title || "";
        document.getElementById("inputGameUrl").value = g.url || "";
        document.getElementById("inputGameIcon").value = g.icon || "🎮";
        document.getElementById("inputGameDesc").value = g.description || "";
        if (inputGameLogoUrl) inputGameLogoUrl.value = g.image_url || "";
        originalRawLogoSrc = g.image_url || "";
        setLogoFocal(50, 50, 100);
        updateLogoPreview(g.image_url || "");

        const modalTitle = document.getElementById("adminModalTitle");
        if (modalTitle) modalTitle.textContent = `✏️ Edit: ${g.title}`;
        const submitBtn = document.getElementById("btnSubmitAddGame");
        if (submitBtn) submitBtn.textContent = "💾 Update Game Logo & Details";
        document.getElementById("btnCancelEditGame")?.classList.remove("hidden");

        document.querySelector("#modalAddGame .modal-card")?.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    listEl.querySelectorAll("[data-del]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.dataset.del;
        const delRes = await fetch(
          `/api/admin/games/${id}?user_id=${encodeURIComponent(state.userId)}&admin_secret=${encodeURIComponent(secret)}`,
          { method: "DELETE" }
        );
        if (delRes.ok) {
          loadAdminGamesList();
          loadCustomGames();
        } else {
          alert("Could not delete game (check admin permissions).");
        }
      });
    });
  }

  function resetAdminGameForm() {
    state.editingGameId = null;
    document.getElementById("inputGameTitle").value = "";
    document.getElementById("inputGameUrl").value = "";
    document.getElementById("inputGameDesc").value = "";
    if (inputGameLogoUrl) inputGameLogoUrl.value = "";
    if (inputGameLogoFile) inputGameLogoFile.value = "";
    originalRawLogoSrc = "";
    setLogoFocal(50, 50, 100);
    updateLogoPreview("");
    const modalTitle = document.getElementById("adminModalTitle");
    if (modalTitle) modalTitle.textContent = "⚙️ Manage Web Games";
    const submitBtn = document.getElementById("btnSubmitAddGame");
    if (submitBtn) submitBtn.textContent = "🚀 Add Game to Mini App";
    document.getElementById("btnCancelEditGame")?.classList.add("hidden");
  }

  document.getElementById("btnCancelEditGame")?.addEventListener("click", resetAdminGameForm);

  document.getElementById("btnCloseGamePlayer")?.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    exitGameToHome();
  });

  const btnOpenAddGameModal = document.getElementById("btnOpenAddGameModal");
  const btnNavAddGame = document.getElementById("btnNavAddGame");
  const btnShortcutAddGame = document.getElementById("btnShortcutAddGame");

  async function ensureStudioAdminAccess() {
    if (state.isAdmin) return true;
    let secret = getAdminSecret();
    if (!secret) {
      const entered = prompt("Enter Admin Secret Passcode to open Game & Sponsor Video Studio:");
      if (!entered || !entered.trim()) return false;
      secret = entered.trim();
      syncAdminSecret(secret);
    }
    try {
      const res = await fetch(
        `/api/admin/ads?user_id=${encodeURIComponent(state.userId || "")}&admin_secret=${encodeURIComponent(secret)}`
      );
      if (res.ok) {
        state.isAdmin = true;
        document.getElementById("homeAdsAdminBar")?.classList.remove("hidden");
        document.getElementById("btnOpenAddGameModal")?.classList.remove("hidden");
        document.getElementById("btnNavAddGame")?.classList.remove("hidden");
        document.getElementById("btnShortcutAddGame")?.classList.remove("hidden");
        return true;
      }
      alert("Invalid Admin Secret Passcode.");
      return false;
    } catch (_) {
      return false;
    }
  }

  async function openAddGameStudio() {
    if (!(await ensureStudioAdminAccess())) return;
    showView("addGame");
    loadAdminGamesList();
    loadAdminBannersList();
    populateBannerGameSelect();
  }

  async function openStudioAdsTab(defaultType = "auto_fullscreen") {
    if (!(await ensureStudioAdminAccess())) return;
    showView("addGame");
    switchStudioTab("adsTasks");
    const typeSel = document.getElementById("adTypeSelect");
    if (typeSel && defaultType) {
      typeSel.value = defaultType;
      typeSel.dispatchEvent(new Event("change"));
    }
    setTimeout(() => {
      document.getElementById("formAddPromoAd")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
  }

  btnOpenAddGameModal?.addEventListener("click", openAddGameStudio);
  btnNavAddGame?.addEventListener("click", openAddGameStudio);
  btnShortcutAddGame?.addEventListener("click", openAddGameStudio);
  document.getElementById("btnHomeAddSponsorVideo")?.addEventListener("click", (e) => {
    e.stopPropagation();
    openStudioAdsTab("auto_fullscreen");
  });
  document.getElementById("btnHomeManageAds")?.addEventListener("click", (e) => {
    e.stopPropagation();
    openStudioAdsTab("auto_fullscreen");
  });
  document.getElementById("btnProfileOpenAdsStudio")?.addEventListener("click", () => {
    haptic("light");
    openStudioAdsTab("auto_fullscreen");
  });

  document.getElementById("btnBackFromStudio")?.addEventListener("click", () => {
    showView(state.prevView || "home");
  });

  // Studio tabs switching (Add/Manage Games vs Sliding Window Banners vs Pricing vs Ads & Tasks vs Tournaments vs Players & IDs)
  const tabBtnAddGame = document.getElementById("tabBtnAddGame");
  const tabBtnPromoBanners = document.getElementById("tabBtnPromoBanners");
  const tabBtnPricing = document.getElementById("tabBtnPricing");
  const tabBtnAdsTasks = document.getElementById("tabBtnAdsTasks");
  const tabBtnTournaments = document.getElementById("tabBtnTournaments");
  const tabBtnPlayers = document.getElementById("tabBtnPlayers");
  const tabContentAddGame = document.getElementById("tabContentAddGame");
  const tabContentPromoBanners = document.getElementById("tabContentPromoBanners");
  const tabContentPricing = document.getElementById("tabContentPricing");
  const tabContentAdsTasks = document.getElementById("tabContentAdsTasks");
  const tabContentTournaments = document.getElementById("tabContentTournaments");
  const tabContentPlayers = document.getElementById("tabContentPlayers");

  function switchStudioTab(activeTab) {
    [tabBtnAddGame, tabBtnPromoBanners, tabBtnPricing, tabBtnAdsTasks, tabBtnTournaments, tabBtnPlayers].forEach((b) => b?.classList.remove("active"));
    [tabContentAddGame, tabContentPromoBanners, tabContentPricing, tabContentAdsTasks, tabContentTournaments, tabContentPlayers].forEach((c) => c?.classList.add("hidden"));
    if (activeTab === "games") {
      tabBtnAddGame?.classList.add("active");
      tabContentAddGame?.classList.remove("hidden");
    } else if (activeTab === "banners") {
      tabBtnPromoBanners?.classList.add("active");
      tabContentPromoBanners?.classList.remove("hidden");
      loadAdminBannersList();
      populateBannerGameSelect();
    } else if (activeTab === "pricing") {
      tabBtnPricing?.classList.add("active");
      tabContentPricing?.classList.remove("hidden");
      loadAdminPricing();
    } else if (activeTab === "adsTasks") {
      tabBtnAdsTasks?.classList.add("active");
      tabContentAdsTasks?.classList.remove("hidden");
      loadAdminAdsAndTasks();
    } else if (activeTab === "tournaments") {
      tabBtnTournaments?.classList.add("active");
      tabContentTournaments?.classList.remove("hidden");
      loadAdminTournaments();
    } else if (activeTab === "players") {
      tabBtnPlayers?.classList.add("active");
      tabContentPlayers?.classList.remove("hidden");
      loadAdminPlayersDirectory(document.getElementById("adminPlayerSearchInput")?.value || "");
    }
  }

  tabBtnAddGame?.addEventListener("click", () => switchStudioTab("games"));
  tabBtnPromoBanners?.addEventListener("click", () => switchStudioTab("banners"));
  tabBtnPricing?.addEventListener("click", () => switchStudioTab("pricing"));
  tabBtnAdsTasks?.addEventListener("click", () => switchStudioTab("adsTasks"));
  tabBtnTournaments?.addEventListener("click", () => switchStudioTab("tournaments"));
  tabBtnPlayers?.addEventListener("click", () => switchStudioTab("players"));

  async function loadAdminPlayersDirectory(query = "") {
    initAdminSecretInputs();
    const listEl = document.getElementById("adminPlayersResults");
    if (!listEl) return;
    const secret = getAdminSecret("playersAdminSecret");
    if (secret) syncAdminSecret(secret);
    listEl.innerHTML = `<div style="font-size:0.8rem;color:var(--muted);">Searching players...</div>`;
    try {
      const url = `/api/admin/players/search?q=${encodeURIComponent(query)}&limit=50&user_id=${encodeURIComponent(state.userId || "")}&admin_secret=${encodeURIComponent(secret)}`;
      const res = await fetch(url);
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        listEl.innerHTML = `<div style="font-size:0.8rem;color:#ef4444;">${escapeHtml(err.detail || "Enter admin secret to search players.")}</div>`;
        return;
      }
      const data = await res.json();
      const players = data.players || [];
      if (!players.length) {
        listEl.innerHTML = `<div style="font-size:0.8rem;color:var(--muted);">No matching player found for that ID or query.</div>`;
        return;
      }
      listEl.innerHTML = players
        .map((p) => {
          const pubId = p.public_id || `GP-??-${String(p.player_num || 0).padStart(6, "0")}`;
          const uname = p.username ? `@${escapeHtml(p.username)}` : "No username";
          const wins = p.wins || 0;
          const losses = p.losses || 0;
          const isPrem = Boolean(p.is_premier);
          return `
            <div class="admin-player-row" data-uid="${escapeHtml(p.user_id)}" data-pubid="${escapeHtml(pubId)}">
              <div class="apr-main">
                <div class="apr-head">
                  <span class="apr-name">${escapeHtml(p.display_name || "Player")}</span>
                  <code class="gpid-code">${escapeHtml(pubId)}</code>
                  <span class="apr-tier-pill ${isPrem ? "is-prem" : ""}">${isPrem ? "👑 PREMIER" : "🆓 FREE"}</span>
                </div>
                <div class="apr-meta">
                  Storage ID: <code>${escapeHtml(p.user_id)}</code> • ${uname} • ${Math.round(p.elo || 1200)} ELO • Lv${p.level || 1} • 🪙 ${Number(p.coins || 0).toLocaleString()} • ${wins}W/${losses}L
                </div>
              </div>
              <div class="apr-actions">
                <button type="button" class="btn small outline btn-apr-copy" data-copy-id="${escapeHtml(pubId)}">Copy ID</button>
                <button type="button" class="btn small secondary btn-apr-premier" data-target-id="${escapeHtml(pubId)}" data-next-prem="${isPrem ? "0" : "1"}">${isPrem ? "Set Free" : "👑 Premier"}</button>
                <button type="button" class="btn small primary btn-apr-coins" data-target-id="${escapeHtml(pubId)}">+500 🪙</button>
              </div>
            </div>`;
        })
        .join("");

      listEl.querySelectorAll(".btn-apr-copy").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const val = btn.dataset.copyId || "";
          try { await navigator.clipboard?.writeText(val); } catch (_) {}
          btn.textContent = "Copied ✓";
          setTimeout(() => { btn.textContent = "Copy ID"; }, 1400);
        });
      });

      listEl.querySelectorAll(".btn-apr-premier").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const targetId = btn.dataset.targetId || "";
          const nextPrem = btn.dataset.nextPrem === "1";
          const resPrem = await fetch("/api/admin/premier", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              target_user_id: targetId,
              is_premier: nextPrem,
              user_id: state.userId || "",
              admin_secret: getAdminSecret("playersAdminSecret"),
            }),
          });
          if (resPrem.ok) {
            loadAdminPlayersDirectory(document.getElementById("adminPlayerSearchInput")?.value || "");
          }
        });
      });

      listEl.querySelectorAll(".btn-apr-coins").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const targetId = btn.dataset.targetId || "";
          const resCoins = await fetch("/api/admin/players/coins", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              target_user_id: targetId,
              delta: 500,
              user_id: state.userId || "",
              admin_secret: getAdminSecret("playersAdminSecret"),
            }),
          });
          if (resCoins.ok) {
            loadAdminPlayersDirectory(document.getElementById("adminPlayerSearchInput")?.value || "");
          }
        });
      });
    } catch (err) {
      listEl.innerHTML = `<div style="font-size:0.8rem;color:#ef4444;">Error loading players (${escapeHtml(err.message || "network")}).</div>`;
    }
  }

  document.getElementById("formAdminSearchPlayers")?.addEventListener("submit", (e) => {
    e.preventDefault();
    loadAdminPlayersDirectory(document.getElementById("adminPlayerSearchInput")?.value || "");
  });
  document.getElementById("btnAdminPlayersRecent")?.addEventListener("click", () => {
    const inp = document.getElementById("adminPlayerSearchInput");
    if (inp) inp.value = "";
    loadAdminPlayersDirectory("");
  });

  // =========================================================
  // ADMIN ADS & SUBSCRIBE TASKS ENGINE + PUBLIC VIDEO ADS
  // =========================================================
  async function loadAdminAdsAndTasks() {
    initAdminSecretInputs();
    const secret = getAdminSecret();
    const adsList = document.getElementById("adminAdsList");
    const tasksList = document.getElementById("adminTasksList");
    const btnAdsMaster = document.getElementById("btnToggleAdsMaster");
    const btnAutoFsMaster = document.getElementById("btnToggleAutoFullscreenAds");
    const btnSubMaster = document.getElementById("btnToggleForceSubMaster");

    try {
      const [adsRes, tasksRes] = await Promise.all([
        fetch(`/api/admin/ads?user_id=${encodeURIComponent(state.userId)}&admin_secret=${encodeURIComponent(secret)}`),
        fetch(`/api/admin/tasks?user_id=${encodeURIComponent(state.userId)}&admin_secret=${encodeURIComponent(secret)}`),
      ]);

      if (adsRes.ok) {
        const d = await adsRes.json();
        if (btnAdsMaster) {
          btnAdsMaster.classList.toggle("active", Boolean(d.ads_enabled));
          btnAdsMaster.textContent = d.ads_enabled ? "ON" : "OFF";
        }
        if (btnAutoFsMaster) {
          const isAutoOn = d.auto_fullscreen_ads !== false;
          btnAutoFsMaster.classList.toggle("active", isAutoOn);
          btnAutoFsMaster.textContent = isAutoOn ? "ON" : "OFF";
        }
        if (adsList) {
          if (!d.ads.length) {
            adsList.innerHTML = '<div style="color:var(--muted);font-size:0.82rem;">No advertisements created yet.</div>';
          } else {
            adsList.innerHTML = "";
            d.ads.forEach((ad) => {
              const row = document.createElement("div");
              row.className = "admin-banner-card";
              row.innerHTML = `
                <div class="admin-banner-info">
                  <div class="admin-banner-title">${escapeHtml(ad.title)} <span style="font-size:0.7rem;color:#38bdf8;">(${escapeHtml(ad.ad_type)})</span></div>
                  <div class="admin-banner-meta">Reward: +${ad.reward_coins} 🪙 • Skip: ${ad.skip_seconds}s • ${ad.is_active ? "🟢 Active" : "⏸️ Paused"}</div>
                </div>
                <div class="admin-banner-actions">
                  <button type="button" class="btn small toggle-ad-btn">${ad.is_active ? "⏸️" : "▶️"}</button>
                  <button type="button" class="btn small danger del-ad-btn">🗑️</button>
                </div>
              `;
              row.querySelector(".toggle-ad-btn")?.addEventListener("click", async () => {
                await fetch(`/api/admin/ads/${ad.id}`, {
                  method: "PUT",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ ...ad, is_active: ad.is_active ? 0 : 1, user_id: state.userId, admin_secret: getAdminSecret() }),
                });
                loadAdminAdsAndTasks();
                loadPublicAds({ allowAutoLaunch: false });
              });
              row.querySelector(".del-ad-btn")?.addEventListener("click", async () => {
                if (!confirm("Delete this ad?")) return;
                await fetch(`/api/admin/ads/${ad.id}?user_id=${encodeURIComponent(state.userId)}&admin_secret=${encodeURIComponent(getAdminSecret())}`, { method: "DELETE" });
                loadAdminAdsAndTasks();
                loadPublicAds({ allowAutoLaunch: false });
              });
              adsList.appendChild(row);
            });
          }
        }
      } else if (adsList) {
        adsList.innerHTML = '<div style="color:#ef4444;font-size:0.82rem;">Enter Admin Secret to manage ads.</div>';
      }

      if (tasksRes.ok) {
        const td = await tasksRes.json();
        if (btnSubMaster) {
          btnSubMaster.classList.toggle("active", Boolean(td.force_sub_enabled));
          btnSubMaster.textContent = td.force_sub_enabled ? "ON" : "OFF";
        }
        if (tasksList) {
          if (!td.tasks.length) {
            tasksList.innerHTML = '<div style="color:var(--muted);font-size:0.82rem;">No channels/groups configured yet.</div>';
          } else {
            tasksList.innerHTML = "";
            td.tasks.forEach((t) => {
              const row = document.createElement("div");
              row.className = "admin-banner-card";
              row.innerHTML = `
                <div class="admin-banner-info">
                  <div class="admin-banner-title">${t.kind === "group" ? "👥" : "📢"} ${escapeHtml(t.title)}</div>
                  <div class="admin-banner-meta">${escapeHtml(t.chat_id)} • +${t.reward_coins} 🪙 • ${t.is_required ? "🔒 Required" : "🎁 Optional"}</div>
                </div>
                <div class="admin-banner-actions">
                  <button type="button" class="btn small danger del-task-btn">🗑️</button>
                </div>
              `;
              row.querySelector(".del-task-btn")?.addEventListener("click", async () => {
                if (!confirm("Remove this channel/group task?")) return;
                await fetch(`/api/admin/tasks/${t.id}?user_id=${encodeURIComponent(state.userId)}&admin_secret=${encodeURIComponent(getAdminSecret())}`, { method: "DELETE" });
                loadAdminAdsAndTasks();
              });
              tasksList.appendChild(row);
            });
          }
        }
      }
    } catch (e) {
      if (adsList) adsList.innerHTML = `<div style="color:#ef4444;font-size:0.82rem;">Error: ${escapeHtml(e.message)}</div>`;
    }
  }

  document.getElementById("btnToggleAdsMaster")?.addEventListener("click", async () => {
    const btn = document.getElementById("btnToggleAdsMaster");
    const next = !btn?.classList.contains("active");
    const res = await fetch("/api/admin/ads/toggle", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ enabled: next, user_id: state.userId, admin_secret: getAdminSecret() }),
    });
    if (res.ok) {
      loadAdminAdsAndTasks();
      loadPublicAds({ allowAutoLaunch: false });
    } else {
      alert("Admin secret required to toggle Ads.");
    }
  });

  document.getElementById("btnToggleAutoFullscreenAds")?.addEventListener("click", async () => {
    const btn = document.getElementById("btnToggleAutoFullscreenAds");
    const next = !btn?.classList.contains("active");
    const res = await fetch("/api/admin/ads/auto-toggle", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ enabled: next, user_id: state.userId, admin_secret: getAdminSecret() }),
    });
    if (res.ok) {
      loadAdminAdsAndTasks();
      loadPublicAds({ allowAutoLaunch: false });
    } else {
      alert("Admin permissions or secret required to toggle Auto Fullscreen Ads.");
    }
  });

  async function adminUpdateUserPremier(isPrem) {
    const targetId = document.getElementById("adminPremierUserIdInput")?.value.trim() || state.userId || "";
    const statusEl = document.getElementById("adminPremierStatus");
    const res = await fetch("/api/admin/premier", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        target_user_id: targetId,
        is_premier: isPrem,
        user_id: state.userId || "",
        admin_secret: getAdminSecret(),
      }),
    });
    const d = await res.json().catch(() => ({}));
    if (res.ok) {
      if (String(targetId) === String(state.userId)) {
        state.isPremier = Boolean(d.is_premier);
        updatePremierTierUI();
        if (state.isPremier && typeof stopAllForcedAutoAds === "function") stopAllForcedAutoAds();
      }
      if (statusEl) {
        statusEl.textContent = d.is_premier
          ? `👑 User ${targetId} is now PREMIER (fullscreen ads stopped).`
          : `🆓 User ${targetId} set to FREE tier (fullscreen ads enabled).`;
      }
    } else if (statusEl) {
      statusEl.textContent = d.detail || "Admin permission required.";
    }
  }

  document.getElementById("btnAdminGrantPremier")?.addEventListener("click", () => adminUpdateUserPremier(true));
  document.getElementById("btnAdminRevokePremier")?.addEventListener("click", () => adminUpdateUserPremier(false));

  document.getElementById("btnToggleForceSubMaster")?.addEventListener("click", async () => {
    const btn = document.getElementById("btnToggleForceSubMaster");
    const next = !btn?.classList.contains("active");
    const res = await fetch("/api/admin/tasks/toggle", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ enabled: next, user_id: state.userId, admin_secret: getAdminSecret() }),
    });
    if (res.ok) {
      loadAdminAdsAndTasks();
    } else {
      alert("Admin secret required to toggle Force Subscribe.");
    }
  });

  document.getElementById("formAddPromoAd")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const secret = getAdminSecret("adsAdminSecret");
    if (secret) syncAdminSecret(secret);
    const rawSkip = parseInt(document.getElementById("adSkipSecInput")?.value ?? "30", 10);
    const rawReward = parseInt(document.getElementById("adRewardCoinsInput")?.value ?? "100", 10);
    const payload = {
      title: document.getElementById("adTitleInput")?.value.trim() || "Sponsored Offer",
      ad_type: document.getElementById("adTypeSelect")?.value || "auto_fullscreen",
      description: document.getElementById("adDescInput")?.value.trim() || "",
      media_url: document.getElementById("adMediaUrlInput")?.value.trim() || "",
      target_url: document.getElementById("adTargetUrlInput")?.value.trim() || "",
      cta_label: document.getElementById("adCtaInput")?.value.trim() || "Visit Offer",
      skip_seconds: Number.isNaN(rawSkip) ? 30 : Math.max(0, rawSkip),
      reward_coins: Number.isNaN(rawReward) ? 100 : Math.max(0, rawReward),
      is_active: 1,
      user_id: String(state.userId || ""),
      admin_secret: secret,
    };
    try {
      const res = await fetch("/api/admin/ads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        e.target.reset();
        document.getElementById("adSkipSecInput").value = "30";
        document.getElementById("adRewardCoinsInput").value = "100";
        const statusEl = document.getElementById("adUploadStatus");
        if (statusEl) statusEl.textContent = "";
        loadAdminAdsAndTasks();
        loadPublicAds({ allowAutoLaunch: false });
        alert("Advertisement published!");
      } else {
        const err = await res.json().catch(() => ({}));
        const detail = Array.isArray(err.detail)
          ? err.detail.map((d) => d.msg || JSON.stringify(d)).join(", ")
          : err.detail;
        alert(detail || `Failed to publish ad (HTTP ${res.status})`);
      }
    } catch (err) {
      alert(`Network error publishing ad: ${err?.message || "unknown error"}`);
    }
  });

  document.getElementById("formAddSubscribeTask")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const payload = {
      title: document.getElementById("taskTitleInput")?.value.trim() || "Official Channel",
      kind: document.getElementById("taskKindSelect")?.value || "channel",
      chat_id: document.getElementById("taskChatIdInput")?.value.trim() || "",
      invite_url: document.getElementById("taskUrlInput")?.value.trim() || "",
      reward_coins: parseInt(document.getElementById("taskRewardInput")?.value || "200", 10) || 0,
      is_required: parseInt(document.getElementById("taskRequiredSelect")?.value || "1", 10),
      user_id: state.userId,
      admin_secret: getAdminSecret(),
    };
    const res = await fetch("/api/admin/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      e.target.reset();
      document.getElementById("taskRewardInput").value = "200";
      loadAdminAdsAndTasks();
      alert("✅ Channel/Group subscribe task added!");
    } else {
      const err = await res.json().catch(() => ({}));
      alert(err.detail || "Failed to add task");
    }
  });

  // Public Website Ads & Fullscreen / Rewarded Video Engine
  let publicAdsState = { ads_enabled: false, auto_fullscreen_ads: true, ads: [] };
  let activeVideoAdTimer = null;
  let autoAdLaunchTimer = null;
  const AUTO_AD_COOLDOWN_MS = 90000;

  function pickAutoFullscreenAd(adsList) {
    const ads = Array.isArray(adsList) ? adsList : (publicAdsState.ads || []);
    return (
      ads.find((a) => a.ad_type === "auto_fullscreen" && (a.media_url || a.title)) ||
      ads.find((a) => a.ad_type === "fullscreen_popup" && isAdVideoUrl(a.media_url)) ||
      ads.find((a) => a.ad_type === "video_reward" && isAdVideoUrl(a.media_url)) ||
      null
    );
  }

  function stopAllForcedAutoAds() {
    if (autoAdLaunchTimer) {
      clearTimeout(autoAdLaunchTimer);
      autoAdLaunchTimer = null;
    }
    const modal = document.getElementById("modalRewardedVideoAd");
    if (modal && !modal.classList.contains("hidden") && activeRewardSession?.forcedFullscreen) {
      closeRewardedVideoAdModal({ early: false });
    }
  }

  function maybeTriggerAutoFullscreenAd(trigger = "startup") {
    if (!state.authResolved) return;
    if (state.isPremier) return; // Stopped completely for Premier users!
    if (!publicAdsState.ads_enabled || publicAdsState.auto_fullscreen_ads === false) return;
    if (document.getElementById("view-match")?.classList.contains("active")) return;
    if (document.getElementById("view-add-game")?.classList.contains("active")) return;
    if (document.getElementById("view-player")?.classList.contains("active")) return;
    const modal = document.getElementById("modalRewardedVideoAd");
    if (modal && !modal.classList.contains("hidden")) return;

    const autoAd = pickAutoFullscreenAd();
    if (!autoAd) return;

    if (state.isAdmin) {
      if (sessionStorage.getItem("auto_ad_admin_dismissed") === "1") return;
      if (trigger !== "startup") return;
    } else {
      const lastTs = parseInt(sessionStorage.getItem("last_auto_ad_ts") || "0", 10);
      if (lastTs && Date.now() - lastTs < AUTO_AD_COOLDOWN_MS) return;
    }

    if (autoAdLaunchTimer) clearTimeout(autoAdLaunchTimer);
    autoAdLaunchTimer = setTimeout(() => {
      if (state.isPremier) return;
      if (document.getElementById("view-match")?.classList.contains("active")) return;
      if (document.getElementById("view-add-game")?.classList.contains("active")) return;
      if (!state.isAdmin) sessionStorage.setItem("last_auto_ad_ts", String(Date.now()));
      openRewardedVideoAd(autoAd, { forcedFullscreen: true });
    }, trigger === "startup" ? 1300 : 500);
  }

  async function loadPublicAds({ allowAutoLaunch = true } = {}) {
    const section = document.getElementById("homeAdsSection");
    const watchBar = document.getElementById("btnHomeWatchAd");
    const inlineSlot = document.getElementById("homeInlineAdSlot");
    const adminBar = document.getElementById("homeAdsAdminBar");
    try {
      const res = await fetch("/api/ads/config");
      if (!res.ok) return;
      const data = await res.json();
      publicAdsState = data;

      adminBar?.classList.toggle("hidden", !state.isAdmin);
      if (!data.ads_enabled) {
        watchBar?.classList.add("hidden");
        inlineSlot?.classList.add("hidden");
        section?.classList.toggle("hidden", !state.isAdmin);
        return;
      }
      section?.classList.remove("hidden");
      watchBar?.classList.remove("hidden");

      const videoAds = data.ads.filter((a) => a.ad_type === "video_reward" || a.ad_type === "auto_fullscreen");
      if (watchBar) {
        const topReward = videoAds[0]?.reward_coins || 100;
        const rBadge = watchBar.querySelector(".wapb-reward");
        if (rBadge) rBadge.textContent = `+${topReward} 🪙`;
      }

      const inlineAd = data.ads.find((a) => a.ad_type === "banner_inline" || a.ad_type === "banner");
      if (inlineSlot) {
        if (inlineAd) {
          inlineSlot.classList.remove("hidden");
          const iUrl = normalizeAdMediaUrl(inlineAd.media_url || "/static/banners/welcome_banner.jpg");
          const mediaHtml = isAdVideoUrl(iUrl)
            ? `<video src="${escapeHtml(iUrl)}" class="hiad-img" muted autoplay loop playsinline webkit-playsinline preload="metadata"></video>`
            : `<img src="${escapeHtml(iUrl)}" class="hiad-img" alt="Promo" onerror="this.src='/static/banners/welcome_banner.jpg'" />`;
          inlineSlot.innerHTML = `
            <div class="hiad-left">
              ${mediaHtml}
              <div style="min-width:0;">
                <div class="hiad-badge">SPONSORED OFFER</div>
                <div class="hiad-title">${escapeHtml(inlineAd.title)}</div>
                <div class="hiad-desc">${escapeHtml(inlineAd.description || "")}</div>
              </div>
            </div>
            <a href="${escapeHtml(inlineAd.target_url || "#")}" target="_blank" class="btn small primary" style="flex-shrink:0;">${escapeHtml(inlineAd.cta_label || "Open")}</a>
          `;
        } else {
          inlineSlot.classList.add("hidden");
        }
      }

      if (allowAutoLaunch) {
        const autoAd = pickAutoFullscreenAd(data.ads);
        if (autoAd && data.auto_fullscreen_ads !== false) {
          maybeTriggerAutoFullscreenAd("startup");
        } else if (!state.isPremier) {
          const popupAd = data.ads.find((a) => a.ad_type === "fullscreen_popup" || a.ad_type === "popup");
          if (popupAd && !sessionStorage.getItem(`popup_shown_${popupAd.id}`)) {
            sessionStorage.setItem(`popup_shown_${popupAd.id}`, "1");
            setTimeout(() => openPopupAd(popupAd), 1800);
          }
        }
      }
    } catch (_) {}
  }

  function showAdToast(msg, ms = 2600) {
    let el = document.getElementById("adToastPill");
    if (!el) {
      el = document.createElement("div");
      el.id = "adToastPill";
      el.className = "ad-toast-pill";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._hideTimer);
    el._hideTimer = setTimeout(() => el.classList.remove("show"), ms);
  }

  function normalizeAdMediaUrl(url) {
    const clean = String(url || "").trim();
    if (!clean) return "";
    if (/^(https?:|data:|blob:|\/)/i.test(clean)) return clean;
    if (/^(api\/|static\/)/i.test(clean)) return `/${clean}`;
    return clean;
  }

  function isAdVideoUrl(url, hintKind = "") {
    if (hintKind === "video") return true;
    if (hintKind === "image") return false;
    const clean = String(url || "").trim();
    return /\.(mp4|webm|ogg|ogv|mov|m4v|mkv)(\?.*)?$/i.test(clean) || /^data:video\//i.test(clean);
  }

  function stopAdVideoEl(vid) {
    if (!vid) return;
    vid.onerror = null;
    vid.onplaying = null;
    vid.onloadedmetadata = null;
    vid.ontimeupdate = null;
    vid.onended = null;
    vid.pause();
    vid.removeAttribute("src");
    vid.load();
    vid.style.display = "none";
  }

  function renderAdMediaInto({
    url,
    hintKind = "",
    videoEl,
    imgEl,
    fallbackEl,
    playOverlayEl = null,
    muteBtnEl = null,
    controlsOnVideo = false,
    forceNoLoop = false,
    onVideoMetadata = null,
    onVideoTimeUpdate = null,
    onVideoEnded = null,
    onMediaFallback = null,
  }) {
    const mediaUrl = normalizeAdMediaUrl(url);
    playOverlayEl?.classList.add("hidden");

    if (!mediaUrl) {
      stopAdVideoEl(videoEl);
      if (imgEl) {
        imgEl.onerror = null;
        imgEl.style.display = "none";
        imgEl.src = "";
      }
      if (muteBtnEl) muteBtnEl.style.display = "none";
      if (fallbackEl) fallbackEl.style.display = "flex";
      onMediaFallback?.("empty");
      return;
    }

    const startVideo = (allowFallbackToImg) => {
      if (!videoEl) {
        if (allowFallbackToImg && imgEl) startImage(false);
        else {
          if (fallbackEl) fallbackEl.style.display = "flex";
          onMediaFallback?.("no_video_el");
        }
        return;
      }
      if (imgEl) {
        imgEl.onerror = null;
        imgEl.style.display = "none";
        imgEl.src = "";
      }
      if (fallbackEl) fallbackEl.style.display = "none";
      videoEl.style.display = "block";
      if (muteBtnEl) {
        muteBtnEl.style.display = "inline-flex";
        muteBtnEl.textContent = "🔇";
      }
      videoEl.muted = true;
      videoEl.setAttribute("muted", "");
      videoEl.autoplay = true;
      videoEl.loop = !forceNoLoop;
      videoEl.playsInline = true;
      videoEl.controls = forceNoLoop ? false : Boolean(controlsOnVideo);
      videoEl.setAttribute("playsinline", "");
      videoEl.setAttribute("webkit-playsinline", "");
      videoEl.onerror = null;
      videoEl.onplaying = () => playOverlayEl?.classList.add("hidden");
      videoEl.onloadedmetadata = () => onVideoMetadata?.(videoEl);
      videoEl.ontimeupdate = () => onVideoTimeUpdate?.(videoEl);
      videoEl.onended = () => onVideoEnded?.(videoEl);
      videoEl.src = mediaUrl;
      videoEl.load();

      videoEl.onerror = () => {
        stopAdVideoEl(videoEl);
        playOverlayEl?.classList.add("hidden");
        if (muteBtnEl) muteBtnEl.style.display = "none";
        if (allowFallbackToImg && imgEl) {
          startImage(false);
        } else {
          if (fallbackEl) fallbackEl.style.display = "flex";
          onMediaFallback?.("video_error");
        }
      };

      if (playOverlayEl) {
        playOverlayEl.onclick = () => {
          videoEl.muted = false;
          if (muteBtnEl) muteBtnEl.textContent = "🔊";
          videoEl.play().then(() => playOverlayEl.classList.add("hidden")).catch(() => {
            videoEl.muted = true;
            if (muteBtnEl) muteBtnEl.textContent = "🔇";
            videoEl.play().catch(() => {});
          });
        };
      }

      const p = videoEl.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {
          playOverlayEl?.classList.remove("hidden");
        });
      }
    };

    const startImage = (allowFallbackToVideo) => {
      stopAdVideoEl(videoEl);
      if (muteBtnEl) muteBtnEl.style.display = "none";
      if (fallbackEl) fallbackEl.style.display = "none";
      if (!imgEl) {
        if (allowFallbackToVideo && videoEl) startVideo(false);
        else {
          if (fallbackEl) fallbackEl.style.display = "flex";
          onMediaFallback?.("no_img_el");
        }
        return;
      }
      imgEl.style.display = "block";
      imgEl.onload = () => onMediaFallback?.("image");
      imgEl.onerror = () => {
        imgEl.onerror = null;
        imgEl.style.display = "none";
        if (allowFallbackToVideo && videoEl) {
          startVideo(false);
        } else {
          if (fallbackEl) fallbackEl.style.display = "flex";
          onMediaFallback?.("image_error");
        }
      };
      imgEl.src = mediaUrl;
    };

    if (isAdVideoUrl(mediaUrl, hintKind)) {
      startVideo(true);
    } else {
      startImage(true);
    }
  }

  function closePopupAdModal() {
    const modal = document.getElementById("modalPopupAd");
    const vid = document.getElementById("popupAdVideo");
    const img = document.getElementById("popupAdImg");
    stopAdVideoEl(vid);
    if (img) img.onerror = null;
    document.getElementById("btnPopupAdPlayOverlay")?.classList.add("hidden");
    modal?.classList.add("hidden");
  }

  function openPopupAd(ad) {
    if (!ad) return;
    if (state.isPremier && !ad.isPreviewDraft) return;
    const modal = document.getElementById("modalPopupAd");
    if (!modal) return;
    const vid = document.getElementById("popupAdVideo");
    const img = document.getElementById("popupAdImg");
    const fb = document.getElementById("popupAdFallback");
    const fbTitle = document.getElementById("popupAdFallbackTitle");
    const playOverlay = document.getElementById("btnPopupAdPlayOverlay");
    const muteBtn = document.getElementById("btnPopupAdMute");
    const title = document.getElementById("popupAdTitle");
    const desc = document.getElementById("popupAdDesc");
    const cta = document.getElementById("popupAdCta");
    const safeTitle = ad.title || "Special Offer";
    if (title) title.textContent = safeTitle;
    if (fbTitle) fbTitle.textContent = safeTitle;
    if (desc) desc.textContent = ad.description || "Check out this sponsored promotion!";
    if (cta) {
      if (ad.target_url) {
        cta.href = ad.target_url;
        cta.target = "_blank";
        cta.onclick = null;
        cta.textContent = `🚀 ${ad.cta_label || "Visit Offer"}`;
        cta.classList.remove("hidden");
      } else {
        cta.removeAttribute("href");
        cta.removeAttribute("target");
        cta.onclick = (e) => {
          e.preventDefault();
          closePopupAdModal();
        };
        cta.textContent = `✅ ${ad.cta_label || "Got It"}`;
        cta.classList.remove("hidden");
      }
    }
    // Reveal modal BEFORE media.load()/play() so mobile WebViews paint frames
    modal.classList.remove("hidden");
    renderAdMediaInto({
      url: ad.media_url || "/static/banners/welcome_banner.jpg",
      hintKind: ad._mediaKind || "",
      videoEl: vid,
      imgEl: img,
      fallbackEl: fb,
      playOverlayEl: playOverlay,
      muteBtnEl: muteBtn,
    });
  }

  document.getElementById("btnClosePopupAd")?.addEventListener("click", closePopupAdModal);
  document.getElementById("btnPopupAdMute")?.addEventListener("click", () => {
    const vid = document.getElementById("popupAdVideo");
    const btn = document.getElementById("btnPopupAdMute");
    if (vid && btn) {
      vid.muted = !vid.muted;
      btn.textContent = vid.muted ? "🔇" : "🔊";
    }
  });

  let activeRewardSession = null;

  function closeRewardedVideoAdModal({ early = false } = {}) {
    const modal = document.getElementById("modalRewardedVideoAd");
    const vid = document.getElementById("rvcVideoPlayer");
    const imgEl = document.getElementById("rvcImagePreview");
    const session = activeRewardSession;

    if (early && session && session.forcedFullscreen && !session.canCloseEarly && !session.completed) {
      return; // Forced full-length ad: non-admin Free user cannot close early!
    }

    if (activeVideoAdTimer) {
      clearInterval(activeVideoAdTimer);
      activeVideoAdTimer = null;
    }
    stopAdVideoEl(vid);
    if (imgEl) {
      imgEl.onerror = null;
      imgEl.style.display = "none";
      imgEl.src = "";
    }
    document.getElementById("btnRvcPlayOverlay")?.classList.add("hidden");
    modal?.classList.remove("fullscreen-forced");
    modal?.classList.add("hidden");
    document.getElementById("rvcForcedNote")?.classList.add("hidden");

    activeRewardSession = null;
    if (early && session && !session.claimed) {
      if (session.forcedFullscreen && state.isAdmin) {
        sessionStorage.setItem("auto_ad_admin_dismissed", "1");
        showAdToast("Closed by Admin");
        return;
      }
      if (session.isPreview) {
        showAdToast("Ad preview closed");
      } else if (session.remaining > 0) {
        // Explicit early close before timer ends -> NO reward granted
        showAdToast("Closed early — no reward earned (0 🪙)");
        window.__siteBuddyCtrl?.say?.("Closed early — no coins! ⏳", 2400);
      }
    }
  }

  function openRewardedVideoAd(ad, { forcedFullscreen = false } = {}) {
    if (!publicAdsState.ads_enabled && !ad?.isPreviewDraft) return;
    const videoAd =
      ad ||
      publicAdsState.ads.find((a) => a.ad_type === "video_reward" || a.ad_type === "auto_fullscreen") || {
        id: 0,
        title: "Ghost Plays Sponsored Showcase",
        description: "Watch the full sponsor video!",
        media_url: "",
        target_url: "",
        cta_label: "Visit Sponsor",
        skip_seconds: 30,
        reward_coins: 100,
      };

    const modal = document.getElementById("modalRewardedVideoAd");
    const vid = document.getElementById("rvcVideoPlayer");
    const imgEl = document.getElementById("rvcImagePreview");
    const fb = document.getElementById("rvcFallbackShowcase");
    const playOverlay = document.getElementById("btnRvcPlayOverlay");
    const muteBtn = document.getElementById("btnRvcMuteToggle");
    const closeBtn = document.getElementById("btnRvcEarlyClose");
    const forcedNote = document.getElementById("rvcForcedNote");
    const titleEl = document.getElementById("rvcAdTitle");
    const descEl = document.getElementById("rvcAdDesc");
    const pill = document.getElementById("rvcTimerPill");
    const fill = document.getElementById("rvcProgressFill");
    const claimBtn = document.getElementById("btnRvcClaimClose");
    const ctaLink = document.getElementById("rvcCtaLink");
    if (!modal) return;

    const isPreview = Boolean(videoAd.isPreviewDraft);
    const isForcedFullLength = Boolean(forcedFullscreen || videoAd.ad_type === "auto_fullscreen");
    const canCloseEarly = Boolean(state.isAdmin || isPreview || !isForcedFullLength);

    if (closeBtn) {
      closeBtn.classList.toggle("hidden", !canCloseEarly);
      closeBtn.style.display = canCloseEarly ? "inline-flex" : "none";
      if (state.isAdmin && isForcedFullLength) {
        closeBtn.textContent = "✕ Close (Admin)";
        closeBtn.classList.add("admin-close-pill");
      } else {
        closeBtn.textContent = "✕";
        closeBtn.classList.remove("admin-close-pill");
      }
    }

    modal.classList.toggle("fullscreen-forced", isForcedFullLength);
    forcedNote?.classList.toggle("hidden", !isForcedFullLength);

    if (titleEl) titleEl.textContent = videoAd.title || "Sponsored Video";
    if (descEl) descEl.textContent = videoAd.description || "Watch the full video to continue!";
    if (ctaLink) {
      if (videoAd.target_url) {
        ctaLink.href = videoAd.target_url;
        ctaLink.textContent = `🔗 ${videoAd.cta_label || "Visit Offer"}`;
        ctaLink.classList.remove("hidden");
      } else {
        ctaLink.classList.add("hidden");
      }
    }

    const parsedSec = Number.parseInt(videoAd.skip_seconds, 10);
    const totalSec = Number.isFinite(parsedSec) ? Math.max(1, parsedSec) : 30;
    const parsedReward = Number.parseInt(videoAd.reward_coins, 10);
    const reward = Number.isFinite(parsedReward) ? Math.max(0, parsedReward) : 100;

    if (activeVideoAdTimer) {
      clearInterval(activeVideoAdTimer);
      activeVideoAdTimer = null;
    }
    activeRewardSession = {
      remaining: totalSec,
      reward,
      isPreview,
      forcedFullscreen: isForcedFullLength,
      canCloseEarly,
      completed: false,
      claimed: false,
      usingFullVideo: false,
      maxWatched: 0,
    };

    const setWaitButtonLabel = (sec) => {
      if (!claimBtn) return;
      claimBtn.disabled = true;
      claimBtn.textContent = isForcedFullLength
        ? `⏳ Watch Full Video (${sec}s left)`
        : `⏳ Wait ${sec}s to Claim +${reward} 🪙`;
    };

    const unlockCompletion = () => {
      if (!activeRewardSession || activeRewardSession.completed) return;
      activeRewardSession.completed = true;
      activeRewardSession.remaining = 0;
      if (activeVideoAdTimer) {
        clearInterval(activeVideoAdTimer);
        activeVideoAdTimer = null;
      }
      if (fill) fill.style.width = "100%";
      if (pill) pill.textContent = isForcedFullLength ? "✅ Full Ad Completed" : "✅ Reward Ready!";
      if (claimBtn) {
        claimBtn.disabled = false;
        claimBtn.textContent = isPreview
          ? "✅ Finish Preview"
          : reward > 0
          ? `✅ Continue & Claim +${reward} 🪙`
          : "✅ Continue";
        claimBtn.onclick = async () => {
          if (!activeRewardSession || activeRewardSession.claimed) return;
          activeRewardSession.claimed = true;
          closeRewardedVideoAdModal({ early: false });
          if (isPreview) {
            showAdToast("Preview completed!");
            return;
          }
          if (reward > 0) {
            if (videoAd.id) {
              await fetch("/api/ads/claim-reward", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ad_id: videoAd.id, user_id: state.userId, init_data: tg?.initData || "" }),
              }).catch(() => {});
            }
            const curCoins = parseInt(localStorage.getItem("flipster_coins") || "1250", 10);
            const nextCoins = curCoins + reward;
            localStorage.setItem("flipster_coins", String(nextCoins));
            const coinValEl = document.getElementById("coinVal");
            if (coinValEl) coinValEl.textContent = nextCoins.toLocaleString();
            if (state.profile) renderProfileSummary(state.profile);
            triggerMagicalScreenReaction({ type: "reaction", emoji: "🪙", fx: "rain", senderName: `Ad Reward (+${reward})`, isSelf: true });
          }
        };
      }
    };

    const startFallbackCountdown = (secLimit) => {
      if (activeVideoAdTimer) clearInterval(activeVideoAdTimer);
      if (!activeRewardSession) return;
      activeRewardSession.remaining = secLimit;
      if (pill) pill.textContent = `⏳ ${secLimit}s left`;
      setWaitButtonLabel(secLimit);

      activeVideoAdTimer = setInterval(() => {
        if (!activeRewardSession || activeRewardSession.usingFullVideo) {
          clearInterval(activeVideoAdTimer);
          activeVideoAdTimer = null;
          return;
        }
        activeRewardSession.remaining = Math.max(0, activeRewardSession.remaining - 1);
        const rem = activeRewardSession.remaining;
        const pct = Math.min(100, Math.round(((secLimit - rem) / Math.max(1, secLimit)) * 100));
        if (fill) fill.style.width = `${pct}%`;
        if (rem <= 0) {
          unlockCompletion();
        } else {
          if (pill) pill.textContent = `⏳ ${rem}s left`;
          setWaitButtonLabel(rem);
        }
      }, 1000);
    };

    if (claimBtn) claimBtn.onclick = null;
    if (fill) fill.style.width = "0%";
    if (pill) pill.textContent = `⏳ ${totalSec}s left`;
    setWaitButtonLabel(totalSec);

    // Reveal modal BEFORE calling vid.load() / vid.play() so WebViews render video frames
    modal.classList.remove("hidden");

    const expectVideoDuration = isForcedFullLength && isAdVideoUrl(videoAd.media_url, videoAd._mediaKind || "");
    if (!expectVideoDuration) {
      startFallbackCountdown(totalSec);
    }

    renderAdMediaInto({
      url: videoAd.media_url,
      hintKind: videoAd._mediaKind || "",
      videoEl: vid,
      imgEl,
      fallbackEl: fb,
      playOverlayEl: playOverlay,
      muteBtnEl: muteBtn,
      forceNoLoop: isForcedFullLength,
      onVideoMetadata: (v) => {
        if (!activeRewardSession || !isForcedFullLength) return;
        const dur = Number.isFinite(v.duration) && v.duration > 0 ? Math.ceil(v.duration) : 0;
        if (dur > 0) {
          activeRewardSession.usingFullVideo = true;
          activeRewardSession.remaining = dur;
          if (activeVideoAdTimer) {
            clearInterval(activeVideoAdTimer);
            activeVideoAdTimer = null;
          }
          if (pill) pill.textContent = `⏳ Full Video: ${dur}s`;
          setWaitButtonLabel(dur);
        } else {
          startFallbackCountdown(totalSec);
        }
      },
      onVideoTimeUpdate: (v) => {
        if (!activeRewardSession || !isForcedFullLength || !Number.isFinite(v.duration) || v.duration <= 0) return;
        // Prevent skipping/seeking forward during forced full-length video
        if (v.currentTime > activeRewardSession.maxWatched + 1.5) {
          v.currentTime = activeRewardSession.maxWatched;
          return;
        }
        activeRewardSession.maxWatched = Math.max(activeRewardSession.maxWatched, v.currentTime);
        const rem = Math.max(0, Math.ceil(v.duration - v.currentTime));
        activeRewardSession.remaining = rem;
        const pct = Math.min(100, Math.round((v.currentTime / v.duration) * 100));
        if (fill) fill.style.width = `${pct}%`;
        if (pill) pill.textContent = `⏳ Full Video: ${rem}s`;
        setWaitButtonLabel(rem);
      },
      onVideoEnded: () => {
        if (isForcedFullLength) unlockCompletion();
      },
      onMediaFallback: () => {
        if (activeRewardSession && !activeRewardSession.usingFullVideo && !activeVideoAdTimer) {
          startFallbackCountdown(totalSec);
        }
      },
    });
  }

  document.getElementById("btnRvcEarlyClose")?.addEventListener("click", () => {
    closeRewardedVideoAdModal({ early: true });
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && activeRewardSession?.forcedFullscreen && !activeRewardSession.canCloseEarly && !activeRewardSession.completed) {
      e.preventDefault();
      e.stopPropagation();
    }
  });

  function initAdminAdLivePreview() {
    const form = document.getElementById("formAddPromoAd");
    if (!form) return;
    const titleInput = document.getElementById("adTitleInput");
    const typeSelect = document.getElementById("adTypeSelect");
    const descInput = document.getElementById("adDescInput");
    const mediaUrlInput = document.getElementById("adMediaUrlInput");
    const videoFileInput = document.getElementById("adVideoFileInput");
    const imageFileInput = document.getElementById("adImageFileInput");
    const uploadStatus = document.getElementById("adUploadStatus");
    const targetInput = document.getElementById("adTargetUrlInput");
    const ctaInput = document.getElementById("adCtaInput");
    const skipInput = document.getElementById("adSkipSecInput");
    const rewardInput = document.getElementById("adRewardCoinsInput");

    const prevMeta = document.getElementById("adPrevMetaPill");
    const prevVideo = document.getElementById("adPrevVideo");
    const prevImg = document.getElementById("adPrevImg");
    const prevEmpty = document.getElementById("adPrevEmpty");
    const prevTitle = document.getElementById("adPrevTitle");
    const prevDesc = document.getElementById("adPrevDesc");
    const prevCta = document.getElementById("adPrevCta");
    const testBtn = document.getElementById("btnPreviewAdModal");

    let localBlobUrl = "";
    let localMediaKind = "";
    let lastRenderedUrl = "__init__";
    let lastRenderedKind = "";

    const TYPE_LABELS = {
      auto_fullscreen: "🎬 Auto Fullscreen (Free Users)",
      video_reward: "🪙 Rewarded Video",
      fullscreen_popup: "🪄 Fullscreen Popup",
      banner_inline: "🏠 Inline Card",
      popup: "🪄 Fullscreen Popup",
      banner: "🏠 Inline Card",
    };

    const getDraft = () => {
      const typedUrl = String(mediaUrlInput?.value || "").trim();
      const effectiveUrl = typedUrl || localBlobUrl;
      const hintKind = typedUrl ? (localBlobUrl && localMediaKind ? localMediaKind : "") : localMediaKind;
      return {
        id: 0,
        title: String(titleInput?.value || "").trim() || "Special Offer",
        ad_type: typeSelect?.value || "auto_fullscreen",
        description: String(descInput?.value || "").trim() || "Your ad description preview will appear here.",
        media_url: effectiveUrl,
        _mediaKind: hintKind,
        target_url: String(targetInput?.value || "").trim(),
        cta_label: String(ctaInput?.value || "").trim() || "Visit Offer",
        skip_seconds: parseInt(skipInput?.value || "30", 10) || 30,
        reward_coins: parseInt(rewardInput?.value || "100", 10) || 0,
        isPreviewDraft: true,
      };
    };

    const refreshPreview = () => {
      const draft = getDraft();
      const typeLabel = TYPE_LABELS[draft.ad_type] || "Ad";
      if (prevMeta) {
        prevMeta.textContent =
          draft.ad_type === "video_reward" || draft.ad_type === "auto_fullscreen"
            ? `${typeLabel} • +${draft.reward_coins} 🪙`
            : typeLabel;
      }
      if (prevTitle) prevTitle.textContent = draft.title;
      if (prevDesc) prevDesc.textContent = draft.description;
      if (prevCta) prevCta.textContent = `🚀 ${draft.cta_label}`;

      if (draft.media_url !== lastRenderedUrl || draft._mediaKind !== lastRenderedKind) {
        lastRenderedUrl = draft.media_url;
        lastRenderedKind = draft._mediaKind;
        renderAdMediaInto({
          url: draft.media_url,
          hintKind: draft._mediaKind,
          videoEl: prevVideo,
          imgEl: prevImg,
          fallbackEl: prevEmpty,
          controlsOnVideo: true,
        });
      }
    };

    const onFilePicked = (inp, fallbackKind) => {
      const file = inp?.files?.[0];
      if (!file) return;
      if (localBlobUrl) {
        try { URL.revokeObjectURL(localBlobUrl); } catch (_) {}
      }
      localBlobUrl = URL.createObjectURL(file);
      localMediaKind = (file.type || "").startsWith("video/")
        ? "video"
        : (file.type || "").startsWith("image/")
        ? "image"
        : fallbackKind;
      lastRenderedUrl = "__force__";
      refreshPreview();
    };

    videoFileInput?.addEventListener("change", () => onFilePicked(videoFileInput, "video"));
    imageFileInput?.addEventListener("change", () => onFilePicked(imageFileInput, "image"));

    if (uploadStatus) {
      const obs = new MutationObserver(() => refreshPreview());
      obs.observe(uploadStatus, { childList: true, characterData: true, subtree: true });
    }

    [titleInput, typeSelect, descInput, mediaUrlInput, targetInput, ctaInput, skipInput, rewardInput].forEach((el) => {
      el?.addEventListener("input", () => {
        if (el === mediaUrlInput && String(mediaUrlInput.value || "").trim()) {
          localMediaKind = "";
        }
        refreshPreview();
      });
      el?.addEventListener("change", refreshPreview);
    });

    form.addEventListener("reset", () => {
      if (localBlobUrl) {
        try { URL.revokeObjectURL(localBlobUrl); } catch (_) {}
        localBlobUrl = "";
        localMediaKind = "";
      }
      setTimeout(refreshPreview, 0);
    });

    testBtn?.addEventListener("click", () => {
      const draft = getDraft();
      if (draft.ad_type === "auto_fullscreen" || draft.ad_type === "video_reward") {
        openRewardedVideoAd(draft, { forcedFullscreen: draft.ad_type === "auto_fullscreen" });
      } else {
        openPopupAd(draft);
      }
    });

    refreshPreview();
  }

  initAdminAdLivePreview();

  document.getElementById("btnRvcMuteToggle")?.addEventListener("click", () => {
    const vid = document.getElementById("rvcVideoPlayer");
    const btn = document.getElementById("btnRvcMuteToggle");
    if (vid && btn) {
      vid.muted = !vid.muted;
      btn.textContent = vid.muted ? "🔇" : "🔊";
    }
  });

  document.getElementById("btnHomeWatchAd")?.addEventListener("click", async () => {
    haptic("light");
    if (!publicAdsState.ads || !publicAdsState.ads.length) {
      await loadPublicAds({ allowAutoLaunch: false });
    }
    openRewardedVideoAd();
  });

  // Force Subscribe / Follow Verification Gate
  async function checkForceSubscribeGate() {
    if (state.isAdmin) return;
    try {
      const res = await fetch(`/api/tasks/status?user_id=${encodeURIComponent(state.userId || "")}`);
      if (!res.ok) return;
      const data = await res.json();
      if (!data.force_sub_enabled) return;
      const pendingRequired = (data.tasks || []).filter((t) => t.is_required && !t.claimed);
      if (!pendingRequired.length) return;

      const listEl = document.getElementById("forceSubTasksList");
      if (listEl) {
        listEl.innerHTML = pendingRequired
          .map(
            (t) => `
          <div class="force-sub-row">
            <div>
              <div class="fsr-title">${t.kind === "group" ? "👥" : "📢"} ${escapeHtml(t.title)}</div>
              <div class="fsr-meta">${t.reward_coins > 0 ? `+${t.reward_coins} 🪙 Reward` : "Required"}</div>
            </div>
            <a href="${escapeHtml(t.invite_url)}" target="_blank" class="btn small primary">Join</a>
          </div>`
          )
          .join("");
      }
      document.getElementById("modalForceSubscribe")?.classList.remove("hidden");
    } catch (_) {}
  }

  document.getElementById("btnVerifyForceSub")?.addEventListener("click", async () => {
    const btn = document.getElementById("btnVerifyForceSub");
    const msgEl = document.getElementById("forceSubStatusMsg");
    if (btn) {
      btn.disabled = true;
      btn.textContent = "⏳ Checking with Telegram...";
    }
    try {
      const res = await fetch("/api/tasks/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: state.userId || "",
          init_data: tg?.initData || "",
        }),
      });
      const data = await res.json();
      if (!data.verified) {
        if (msgEl) {
          msgEl.textContent = data.message || "❌ Not subscribed yet! Join all channels first — no reward granted.";
          msgEl.classList.remove("hidden");
        }
        haptic("heavy");
      } else {
        document.getElementById("modalForceSubscribe")?.classList.add("hidden");
        if (data.coins_added > 0) {
          const curCoins = parseInt(localStorage.getItem("flipster_coins") || "1250", 10);
          localStorage.setItem("flipster_coins", String(curCoins + data.coins_added));
          if (state.profile) renderProfileSummary(state.profile);
          triggerMagicalScreenReaction({ type: "reaction", emoji: "🪙", fx: "rain", senderName: `Verified (+${data.coins_added})`, isSelf: true });
        } else {
          alert(data.message || "✅ Subscriptions verified!");
        }
      }
    } catch (e) {
      if (msgEl) {
        msgEl.textContent = "Verification error: " + e.message;
        msgEl.classList.remove("hidden");
      }
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = "✅ I've Joined — Verify & Claim";
      }
    }
  });

  let currentAdminPricing = { star_packs: [], inr_packs: [] };

  async function loadAdminPricing() {
    initAdminSecretInputs();
    const starWrap = document.getElementById("adminStarPacksEditor");
    const inrWrap = document.getElementById("adminInrPacksEditor");
    if (!starWrap || !inrWrap) return;

    const secret = getAdminSecret();
    try {
      const res = await fetch(`/api/admin/pricing?user_id=${encodeURIComponent(state.userId)}&admin_secret=${encodeURIComponent(secret)}`);
      if (!res.ok) {
        starWrap.innerHTML = '<div style="color:#ef4444;font-size:0.8rem;">⚠️ Enter Admin Secret below to load/edit pricing.</div>';
        inrWrap.innerHTML = "";
        return;
      }
      const data = await res.json();
      currentAdminPricing = data;
      const fp = data.feature_pricing || {};
      const elS = document.getElementById("priceStickerStars");
      const elC = document.getElementById("priceStickerCoins");
      const elV = document.getElementById("priceVipStars");
      const elU = document.getElementById("priceUpiId");
      const elSpd = document.getElementById("priceGameSpeed");
      if (elS) elS.value = fp.sticker_premium_stars ?? 1;
      if (elC) elC.value = fp.sticker_premium_coins ?? 500;
      if (elV) elV.value = fp.vip_pass_stars ?? 1;
      if (elSpd) elSpd.value = fp.game_speed_multiplier ?? 1.0;
      if (elU) {
        const admUpi = String(data.upi_id || "").trim().toLowerCase();
        elU.value = admUpi === OFFICIAL_ROBOT_QRS.upi.upiId.toLowerCase()
          ? OFFICIAL_ROBOT_QRS.upi.upiId
          : OFFICIAL_ROBOT_QRS.oksbi.upiId;
      }

      starWrap.innerHTML = (data.star_packs || []).map((p, idx) => `
        <div class="admin-pack-edit-row" data-sp-idx="${idx}">
          <div class="aper-head"><span>${p.icon || "🪙"} ${escapeHtml(p.id)}</span><span>${escapeHtml(p.badge || "")}</span></div>
          <div class="aper-grid">
            <div class="aper-field"><label>Title</label><input type="text" class="sp-title" value="${escapeHtml(p.title)}" /></div>
            <div class="aper-field"><label>Stars ⭐</label><input type="number" min="1" class="sp-stars" value="${p.stars}" /></div>
            <div class="aper-field"><label>Coins 🪙</label><input type="number" min="1" class="sp-coins" value="${p.coins}" /></div>
          </div>
        </div>
      `).join("");

      inrWrap.innerHTML = (data.inr_packs || []).map((p, idx) => `
        <div class="admin-pack-edit-row" data-ip-idx="${idx}">
          <div class="aper-head"><span>${p.icon || "🪙"} ${escapeHtml(p.id)}</span><span>${escapeHtml(p.badge || "")}</span></div>
          <div class="aper-grid">
            <div class="aper-field"><label>Title</label><input type="text" class="ip-title" value="${escapeHtml(p.title)}" /></div>
            <div class="aper-field"><label>Price ₹</label><input type="number" min="1" class="ip-inr" value="${p.price_inr}" /></div>
            <div class="aper-field"><label>Coins 🪙</label><input type="number" min="1" class="ip-coins" value="${p.coins}" /></div>
          </div>
        </div>
      `).join("");
    } catch (e) {
      starWrap.innerHTML = `<div style="color:#ef4444;font-size:0.8rem;">Error: ${escapeHtml(e.message)}</div>`;
    }
  }

  document.getElementById("btnSetAllOneStar")?.addEventListener("click", () => {
    const elS = document.getElementById("priceStickerStars");
    const elV = document.getElementById("priceVipStars");
    if (elS) elS.value = "1";
    if (elV) elV.value = "1";
    document.querySelectorAll("#adminStarPacksEditor .sp-stars").forEach((inp) => {
      inp.value = "1";
    });
    haptic("medium");
  });

  document.querySelectorAll(".speed-preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const inp = document.getElementById("priceGameSpeed");
      if (inp) inp.value = btn.dataset.speed || "1.0";
    });
  });

  document.getElementById("formAdminPricing")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    let admin_secret = getAdminSecret();
    if (!admin_secret && !state.isAdmin) {
      const prompted = prompt("🔐 Enter Admin Secret passcode to save pricing:");
      if (prompted && prompted.trim()) {
        admin_secret = prompted.trim();
        syncAdminSecret(admin_secret);
      } else {
        alert("⚠️ Admin Secret passcode is required.");
        return;
      }
    }

    const updatedStars = (currentAdminPricing.star_packs || []).map((p, idx) => {
      const row = document.querySelector(`.admin-pack-edit-row[data-sp-idx="${idx}"]`);
      return {
        ...p,
        title: row?.querySelector(".sp-title")?.value.trim() || p.title,
        stars: parseInt(row?.querySelector(".sp-stars")?.value || p.stars, 10) || 1,
        coins: parseInt(row?.querySelector(".sp-coins")?.value || p.coins, 10) || 1000,
      };
    });

    const updatedInr = (currentAdminPricing.inr_packs || []).map((p, idx) => {
      const row = document.querySelector(`.admin-pack-edit-row[data-ip-idx="${idx}"]`);
      return {
        ...p,
        title: row?.querySelector(".ip-title")?.value.trim() || p.title,
        price_inr: parseInt(row?.querySelector(".ip-inr")?.value || p.price_inr, 10) || 49,
        coins: parseInt(row?.querySelector(".ip-coins")?.value || p.coins, 10) || 5000,
      };
    });

    const payload = {
      star_packs: updatedStars,
      inr_packs: updatedInr,
      sticker_premium_stars: parseInt(document.getElementById("priceStickerStars")?.value || "1", 10) || 1,
      sticker_premium_coins: parseInt(document.getElementById("priceStickerCoins")?.value || "500", 10) || 500,
      vip_pass_stars: parseInt(document.getElementById("priceVipStars")?.value || "1", 10) || 1,
      game_speed_multiplier: parseFloat(document.getElementById("priceGameSpeed")?.value || "1.0") || 1.0,
      upi_id: document.getElementById("priceUpiId")?.value.trim() || "",
      user_id: state.userId,
      admin_secret,
    };

    try {
      const res = await fetch("/api/admin/pricing", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        alert(err.detail || "Failed to save pricing");
        return;
      }
      await loadShopConfig();
      await loadAdminPricing();
      alert("✅ Pricing & 1-Star Promo updated successfully!");
    } catch (err) {
      alert("Error saving pricing: " + err.message);
    }
  });

  const inputGameLogoFile = document.getElementById("inputGameLogoFile");
  const inputGameLogoUrl = document.getElementById("inputGameLogoUrl");
  const previewLogoImg = document.getElementById("previewLogoImg");
  const previewEmoji = document.getElementById("previewEmoji");

  let logoFocal = { x: 50, y: 50, zoom: 100 };
  let originalRawLogoSrc = "";

  const sliderFocalX = document.getElementById("sliderFocalX");
  const sliderFocalY = document.getElementById("sliderFocalY");
  const sliderFocalZoom = document.getElementById("sliderFocalZoom");
  const valFocalX = document.getElementById("valFocalX");
  const valFocalY = document.getElementById("valFocalY");
  const valFocalZoom = document.getElementById("valFocalZoom");
  const lblFocalValue = document.getElementById("lblFocalValue");

  function setLogoFocal(x, y, zoom) {
    logoFocal.x = Math.max(0, Math.min(100, x));
    logoFocal.y = Math.max(0, Math.min(100, y));
    if (zoom !== undefined && zoom !== null) {
      logoFocal.zoom = Math.max(100, Math.min(250, parseInt(zoom, 10) || 100));
    }

    if (sliderFocalX) sliderFocalX.value = logoFocal.x;
    if (sliderFocalY) sliderFocalY.value = logoFocal.y;
    if (sliderFocalZoom) sliderFocalZoom.value = logoFocal.zoom;

    if (valFocalX) valFocalX.textContent = `${logoFocal.x}%`;
    if (valFocalY) valFocalY.textContent = `${logoFocal.y}%`;
    if (valFocalZoom) valFocalZoom.textContent = `${(logoFocal.zoom / 100).toFixed(1)}x`;
    if (lblFocalValue) lblFocalValue.textContent = `${logoFocal.x}% ${logoFocal.y}% (${(logoFocal.zoom / 100).toFixed(1)}x)`;

    if (previewLogoImg) {
      previewLogoImg.style.objectPosition = `${logoFocal.x}% ${logoFocal.y}%`;
      previewLogoImg.style.transform = logoFocal.zoom > 100 ? `scale(${logoFocal.zoom / 100})` : "none";
      previewLogoImg.style.transformOrigin = `${logoFocal.x}% ${logoFocal.y}%`;
    }
    document.querySelectorAll(".btn-lfc").forEach((btn) => {
      const bx = parseInt(btn.dataset.fx, 10);
      const by = parseInt(btn.dataset.fy, 10);
      btn.classList.toggle("active", bx === logoFocal.x && by === logoFocal.y);
    });
  }

  document.querySelectorAll(".btn-lfc").forEach((btn) => {
    btn.addEventListener("click", () => {
      const fx = parseInt(btn.dataset.fx, 10) || 50;
      const fy = parseInt(btn.dataset.fy, 10) || 50;
      setLogoFocal(fx, fy, logoFocal.zoom);
    });
  });

  sliderFocalX?.addEventListener("input", (e) => {
    setLogoFocal(parseInt(e.target.value, 10), logoFocal.y, logoFocal.zoom);
  });
  sliderFocalY?.addEventListener("input", (e) => {
    setLogoFocal(logoFocal.x, parseInt(e.target.value, 10), logoFocal.zoom);
  });
  sliderFocalZoom?.addEventListener("input", (e) => {
    setLogoFocal(logoFocal.x, logoFocal.y, parseInt(e.target.value, 10));
  });

  function cropImageWithFocal(imgSrc, fx, fy, zoomVal = 100) {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        try {
          const canvas = document.createElement("canvas");
          const targetSize = 512;
          canvas.width = targetSize;
          canvas.height = targetSize;
          const ctx = canvas.getContext("2d");

          const srcW = img.naturalWidth || img.width;
          const srcH = img.naturalHeight || img.height;
          const baseSide = Math.min(srcW, srcH);
          const zoomFactor = Math.max(1, (zoomVal || 100) / 100);
          const side = Math.max(20, baseSide / zoomFactor);

          const maxCropX = Math.max(0, srcW - side);
          const maxCropY = Math.max(0, srcH - side);
          const cropX = Math.min(maxCropX, Math.max(0, (maxCropX * fx) / 100));
          const cropY = Math.min(maxCropY, Math.max(0, (maxCropY * fy) / 100));

          ctx.drawImage(img, cropX, cropY, side, side, 0, 0, targetSize, targetSize);
          resolve(canvas.toDataURL("image/png"));
        } catch (e) {
          console.warn("Canvas crop fallback:", e);
          resolve(imgSrc);
        }
      };
      img.onerror = () => resolve(imgSrc);
      img.src = imgSrc;
    });
  }

  function updateLogoPreview(src) {
    if (src) {
      if (previewLogoImg) {
        previewLogoImg.src = src;
        previewLogoImg.style.objectPosition = `${logoFocal.x}% ${logoFocal.y}%`;
        previewLogoImg.classList.remove("hidden");
      }
      if (previewEmoji) previewEmoji.classList.add("hidden");
    } else {
      if (previewLogoImg) {
        previewLogoImg.src = "";
        previewLogoImg.classList.add("hidden");
      }
      if (previewEmoji) previewEmoji.classList.remove("hidden");
    }
  }

  inputGameLogoUrl?.addEventListener("input", (e) => {
    const val = e.target.value.trim();
    originalRawLogoSrc = val;
    updateLogoPreview(val);
  });

  inputGameLogoFile?.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (evt) => {
      const base64Data = evt.target.result;
      originalRawLogoSrc = base64Data;
      updateLogoPreview(base64Data);

      const admin_secret = getAdminSecret();
      try {
        const res = await fetch("/api/admin/upload-logo", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            image_base64: base64Data,
            filename: file.name,
            user_id: state.userId || "",
            admin_secret: admin_secret,
          }),
        });
        if (res.ok) {
          const d = await res.json();
          if (d.image_url) {
            const fullUrl = d.image_url.startsWith("http") ? d.image_url : (window.location.origin + d.image_url);
            if (inputGameLogoUrl) inputGameLogoUrl.value = fullUrl;
          }
        }
      } catch (err) {
        console.warn("Logo auto-upload preview retained:", err);
      }
    };
    reader.readAsDataURL(file);
  });

  document.getElementById("formAddGame")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const title = document.getElementById("inputGameTitle").value.trim();
    const url = document.getElementById("inputGameUrl").value.trim();
    const icon = document.getElementById("inputGameIcon").value.trim() || "🎮";
    const logoUrl = document.getElementById("inputGameLogoUrl")?.value.trim() || "";
    const description = document.getElementById("inputGameDesc").value.trim();
    let admin_secret = getAdminSecret();

    let finalImageUrl = logoUrl;
    const sourceImage = originalRawLogoSrc || (previewLogoImg && previewLogoImg.src ? previewLogoImg.src : "");
    if (sourceImage && (sourceImage.startsWith("data:") || sourceImage.startsWith("blob:") || !finalImageUrl)) {
      try {
        const croppedBase64 = await cropImageWithFocal(sourceImage, logoFocal.x, logoFocal.y, logoFocal.zoom);
        const upRes = await fetch("/api/admin/upload-logo", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            image_base64: croppedBase64,
            filename: "custom_logo.png",
            user_id: state.userId || "",
            admin_secret: admin_secret,
          }),
        });
        if (upRes.ok) {
          const upData = await upRes.json();
          finalImageUrl = upData.image_url || finalImageUrl;
        }
      } catch (err) {
        console.error("Failed to crop/upload logo on submit:", err);
      }
    }

    const isEdit = Boolean(state.editingGameId);
    const endpoint = isEdit ? `/api/admin/games/${state.editingGameId}` : "/api/admin/games";
    const method = isEdit ? "PUT" : "POST";

    const res = await fetch(endpoint, {
      method: method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        url,
        icon,
        image_url: finalImageUrl,
        description,
        user_id: state.userId,
        admin_secret,
      }),
    });
    if (res.ok) {
      if (finalImageUrl) {
        try {
          localStorage.setItem("game_logo_" + url, finalImageUrl);
          localStorage.setItem("game_logo_" + title, finalImageUrl);
        } catch (_) {}
      }
      resetAdminGameForm();
      loadAdminGamesList();
      loadCustomGames();
      loadHeroCarouselBanners();
  loadShopConfig(); // Live update home carousel with updated game logo
      populateBannerGameSelect();
      alert(isEdit ? "✅ Game logo & details successfully updated!" : "✅ Game successfully added to Mini App!");
    } else {
      const err = await res.json();
      alert(`Error: ${err.detail || "Could not save game."}`);
    }
  });

  // --- Sliding Window Banner Studio (Admin) ---
  function populateBannerGameSelect() {
    const sel = document.getElementById("bannerSelectGame");
    if (!sel) return;
    const currentVal = sel.value;
    sel.innerHTML = '<option value="">-- Choose from Arcade Catalog (Auto-fills) --</option>';

    // Collect all games from state.arcadeGames and customGames
    const allGames = [...DEFAULT_ARCADE_GAMES, ...(state.customGames || [])];
    const seen = new Set();
    allGames.forEach((g) => {
      const u = (g.url || "").trim();
      if (!u || seen.has(u)) return;
      seen.add(u);
      const opt = document.createElement("option");
      opt.value = u;
      opt.textContent = `${g.icon || "🎮"} ${g.title}`;
      opt.dataset.title = g.title;
      opt.dataset.icon = g.icon || "🎮";
      opt.dataset.image = g.image_url || "";
      opt.dataset.desc = g.description || "";
      sel.appendChild(opt);
    });
    if (currentVal) sel.value = currentVal;
  }

  const BANNER_SMART_SUGGESTIONS = {
    "aviator": {
      title: "AVIATOR SKY HIGH",
      theme: "slide-aviator",
      badge: "HOT 🔥",
      badge2: "x1000 CRASH",
      desc: "Multiply your coin balance before the rocket bursts into space!",
      cta: "Play Aviator Rocket",
      hooks: [
        "Multiply your coin balance before the rocket bursts into space!",
        "Cash out before the crash! High stakes multiplier thrills!",
        "Ascend to cosmic heights! Will you hold or take profits early?",
        "Daily multiplier leaderboard! Reach 100x and win giant jackpots!"
      ]
    },
    "dino": {
      title: "T-REX CYBER RUN",
      theme: "slide-speedway",
      badge: "FEATURED 🦖",
      badge2: "SPEEDWAY",
      desc: "Infinite cyberpunk hurdle runner with high-speed neon ramps!",
      cta: "Play Cyber Dino",
      hooks: [
        "Infinite cyberpunk hurdle runner with high-speed neon ramps!",
        "Sprint across neon dunes and jump blazing cyber obstacles!",
        "Survive ultra-speed velocity ramps and unlock legendary avatars!",
        "High-velocity reflex dash! How far can you outrun the grid?"
      ]
    },
    "space_invaders": {
      title: "GALAXY DEFENDER 3D",
      theme: "slide-invaders",
      badge: "ARCADE 👾",
      badge2: "BOSS RAID",
      desc: "Blast descending alien swarms and defeat colossal boss battles!",
      cta: "Play Galaxy Defender",
      hooks: [
        "Blast descending alien swarms and defeat colossal boss battles!",
        "Retro arcade 3D space shooter with laser powerups and titan bosses!",
        "Defend the galaxy against alien fleets in pulse-pounding arcade combat!",
        "Upgrade lasers and shield generators to crush the cosmic invaders!"
      ]
    },
    "tetris": {
      title: "RETRO TETRIS",
      theme: "slide-tetris",
      badge: "PUZZLE 🧩",
      badge2: "CLASSIC",
      desc: "Classic block-clearing arcade puzzle with glowing neon lines!",
      cta: "Play Retro Tetris",
      hooks: [
        "Classic block-clearing arcade puzzle with glowing neon lines!",
        "Clear multi-line Tetris combos and climb global puzzle leaderboards!",
        "Pure retro arcade perfection with glowing synthwave blocks!",
        "Fast block-dropping puzzle action to test your speed and foresight!"
      ]
    },
    "chess": {
      title: "GRANDMASTER CHESS",
      theme: "slide-gold",
      badge: "PVP DUEL ♟️",
      badge2: "RANKED ELO",
      desc: "Tactical 8x8 tournament duels with live clocks, chat, and ranked ELO!",
      cta: "Play Ranked Chess",
      hooks: [
        "Tactical 8x8 tournament duels with live clocks, chat, and ranked ELO!",
        "Challenge grandmasters worldwide in real-time rated blitz matches!",
        "Outwit your rival with tactical pins, forks, and checkmates!",
        "Climb the master tier! Prove your board supremacy in 1v1 PvP!"
      ]
    },
    "connect4": {
      title: "CONNECT 4 ROYALE",
      theme: "slide-aviator",
      badge: "4-IN-A-ROW 🔴",
      badge2: "TACTICAL",
      desc: "Drop glowing discs and outsmart your rival with 4-in-a-row connections!",
      cta: "Play Connect 4",
      hooks: [
        "Drop glowing discs and outsmart your rival with 4-in-a-row connections!",
        "Fast-paced tactical gravity duel! Block traps and claim victory!",
        "Form diagonal and horizontal lines before your opponent detects the setup!"
      ]
    },
    "othello": {
      title: "OTHELLO REVERSI",
      theme: "slide-tetris",
      badge: "STRATEGY ⚫",
      badge2: "FLIP DUEL",
      desc: "Outflank opposing discs, trap the four corners, and conquer the board!",
      cta: "Play Othello Reversi",
      hooks: [
        "Outflank opposing discs, trap the four corners, and conquer the board!",
        "A minute to learn, a lifetime to master! Flank and flip all discs!",
        "Strategic reversi showdowns with live timers and ranked ladder points!"
      ]
    },
    "tictactoe": {
      title: "XO BLITZ ARENA",
      theme: "slide-cyan",
      badge: "⚡ 5s BLITZ",
      badge2: "FAST PACED",
      desc: "Ultra-fast 3x3 tactical duels with 5-second blitz timeout forfeits!",
      cta: "Play XO Blitz",
      hooks: [
        "Ultra-fast 3x3 tactical duels with 5-second blitz timeout forfeits!",
        "No time to hesitate! 5-second turns in lightning-quick tic-tac-toe!",
        "Ranked 3x3 lightning duels! Speed and precision decide the champion!"
      ]
    },
    "knife_hit": {
      title: "KNIFE MASTER 3D",
      theme: "slide-aviator",
      badge: "TOURNAMENT 🗡️",
      badge2: "15+ LEVELS",
      desc: "MPL-style speedrun! Slice spinning targets and defeat boss logs!",
      cta: "Play Knife Master",
      hooks: [
        "MPL-style speedrun! Slice spinning targets and defeat boss logs!",
        "Throw sharp daggers into the target wheel without hitting existing blades!",
        "15+ escalating boss stages! Test your surgical timing and reflexes!"
      ]
    },
    "fruit_slice": {
      title: "FRUIT SLICE BLADE",
      theme: "slide-tetris",
      badge: "ARCADE 🍉",
      badge2: "3 LIVES",
      desc: "Swipe juicy multi-fruit combos and dodge explosive bombs in blitz mode!",
      cta: "Play Fruit Slice",
      hooks: [
        "Swipe juicy multi-fruit combos and dodge explosive bombs in blitz mode!",
        "Unleash blade strikes on flying melons, pineapples, and dragonfruits!",
        "3 minutes of slicing frenzy! Rack up multi-combos for huge scores!"
      ]
    },
    "sheep_fight": {
      title: "SHEEP FIGHT ROYALE",
      theme: "slide-cyan",
      badge: "HAGO 🐑",
      badge2: "5 LANES",
      desc: "Hago-style 5-lane sheep pushing battle! Clash horned rams to victory!",
      cta: "Play Sheep Fight",
      hooks: [
        "Hago-style 5-lane sheep pushing battle! Clash horned rams to victory!",
        "Deploy rams across 5 lanes to push your rival off the pasture!",
        "Tactical weight and speed duel! Match heavy rams against light runners!"
      ]
    },
    "virus_breaker": {
      title: "VIRUS BREAKER CANNON",
      theme: "slide-invaders",
      badge: "NEW 🔥",
      badge2: "CANNON BLAST",
      desc: "Hago-style blaster duel! Pop levitating jumping viruses with upgraded cannons!",
      cta: "Play Virus Breaker",
      hooks: [
        "Hago-style blaster duel! Pop levitating jumping viruses with upgraded cannons!",
        "Fire multi-barrel cannons at floating viral swarms before they drop!",
        "Fast-paced levitating bubble pop challenge with escalating firepower!"
      ]
    },
    "helix_jump": {
      title: "HELIX DROP 3D",
      theme: "slide-speedway",
      badge: "ADDICTIVE 🌀",
      badge2: "ENDLESS TOWER",
      desc: "Rotate the spiral helix tower and bounce through colorful sector gaps!",
      cta: "Play Helix Drop",
      hooks: [
        "Rotate the spiral helix tower and bounce through colorful sector gaps!",
        "Freefall through multiple floor stages and activate fiery booster breaks!",
        "Endless spiral tower drop! Test your coordination and fall depth!"
      ]
    },
    "plinko": {
      title: "PLINKO LUCKY DROP",
      theme: "slide-gold",
      badge: "LUCKY 🪙",
      badge2: "x100 MULTIPLIER",
      desc: "Drop lucky coins through the peg pyramid into high multiplier prize gift boxes!",
      cta: "Play Plinko Drop",
      hooks: [
        "Drop lucky coins through the peg pyramid into high multiplier prize gift boxes!",
        "Watch the physics coin bounce between glowing pegs toward the jackpot!",
        "Aim for the high-multiplier corners and collect giant gift rewards!"
      ]
    }
  };

  let currentBannerHooks = [];
  let currentBannerHookIdx = 0;

  function getSmartBannerData(opt) {
    if (!opt) return null;
    const title = opt.dataset.title || "";
    const url = opt.value || "";
    const desc = opt.dataset.desc || "";
    const img = opt.dataset.image || "";

    const key = Object.keys(BANNER_SMART_SUGGESTIONS).find(k => 
      url.toLowerCase().includes(k) || title.toLowerCase().includes(k)
    );
    if (key && BANNER_SMART_SUGGESTIONS[key]) {
      const s = BANNER_SMART_SUGGESTIONS[key];
      currentBannerHooks = s.hooks || [s.desc];
      currentBannerHookIdx = 0;
      return {
        title: s.title,
        theme: s.theme,
        badge: s.badge,
        badge2: s.badge2,
        desc: s.desc,
        cta: s.cta || `Play ${title}`,
        url,
        image: img
      };
    }

    // Dynamic generation for custom games
    const lower = `${title} ${desc}`.toLowerCase();
    let theme = "slide-speedway";
    let badge = "HOT 🔥";
    let badge2 = "FEATURED";
    let hooks = [
      desc || `Play ${title} instantly in the Ghost Plays arcade!`,
      `Experience high-speed action and compete for top ranks in ${title}!`,
      `The hottest new release in the arcade catalog! Play ${title} now!`,
      `Shatter high scores and challenge friends in ${title}!`
    ];

    if (/space|galaxy|alien|shooter|invader|laser|cosmic/.test(lower)) {
      theme = "slide-invaders";
      badge = "SCI-FI 🚀";
      badge2 = "BOSS RAID";
      hooks = [
        `Blast through cosmic space fleets and defeat bosses in ${title}!`,
        `Upgrade your space artillery and conquer the star systems in ${title}!`,
        desc || `Retro space arcade action with colossal boss encounters!`
      ];
    } else if (/race|speed|run|dino|dash|car|moto/.test(lower)) {
      theme = "slide-speedway";
      badge = "SPEED ⚡";
      badge2 = "TURBO RAMP";
      hooks = [
        `High-speed velocity reflexes! Outrun the obstacles in ${title}!`,
        `Hit maximum velocity and shatter leaderboard records in ${title}!`,
        desc || `Endless speedway hurdles and neon obstacle dodging!`
      ];
    } else if (/puzzle|2048|tetris|word|sudoku|mine|match/.test(lower)) {
      theme = "slide-tetris";
      badge = "PUZZLE 🧩";
      badge2 = "BRAIN TEST";
      hooks = [
        `Test your logic and clear tricky combos in ${title}!`,
        `Brain-teasing puzzle action with satisfying neon clears in ${title}!`,
        desc || `Classic mind-bending puzzle fun for all skill levels!`
      ];
    } else if (/pvp|battle|fight|arena|versus|duel/.test(lower)) {
      theme = "slide-cyan";
      badge = "1v1 DUEL ⚔️";
      badge2 = "RANKED ELO";
      hooks = [
        `Challenge live rivals in intense 1v1 multiplayer showdowns!`,
        `Climb global arena rankings and prove your skills in ${title}!`,
        desc || `Real-time competitive battle arena with ranked ELO!`
      ];
    } else if (/jackpot|gold|coin|luck|bet|money|casino|aviator/.test(lower)) {
      theme = "slide-gold";
      badge = "JACKPOT 🏆";
      badge2 = "BIG WIN";
      hooks = [
        `High multiplier jackpot action! Multiply your coin balance!`,
        `Stake your tokens and aim for legendary top multipliers in ${title}!`,
        desc || `High-stakes multiplier thrills and rewards!`
      ];
    }

    currentBannerHooks = hooks;
    currentBannerHookIdx = 0;
    return {
      title: `${title.toUpperCase()}`,
      theme,
      badge,
      badge2,
      desc: hooks[0],
      cta: `Play ${title}`,
      url,
      image: img
    };
  }

  function applyBannerAutoSuggestions(data) {
    if (!data) return;
    const bTitle = document.getElementById("bannerTitle");
    if (bTitle) bTitle.value = data.title || "";

    const bTheme = document.getElementById("bannerTheme");
    if (bTheme && data.theme) bTheme.value = data.theme;

    const bBadge = document.getElementById("bannerBadge");
    if (bBadge) bBadge.value = data.badge || "";

    const bBadge2 = document.getElementById("bannerBadge2");
    if (bBadge2) bBadge2.value = data.badge2 || "";

    const bDesc = document.getElementById("bannerDesc");
    if (bDesc) bDesc.value = data.desc || "";

    const gUrl = document.getElementById("bannerGameUrl");
    if (gUrl) gUrl.value = data.url || "";

    const gTitle = document.getElementById("bannerGameTitle");
    if (gTitle) gTitle.value = data.cta || "";

    if (data.image) {
      const inputImg = document.getElementById("inputBannerImageUrl");
      if (inputImg) inputImg.value = data.image;
      const preview = document.getElementById("bannerImgPreview");
      if (preview) preview.src = data.image;
    }
  }

  document.getElementById("bannerSelectGame")?.addEventListener("change", (e) => {
    const sel = e.target;
    const opt = sel.options[sel.selectedIndex];
    if (!opt || !opt.value) return;
    const data = getSmartBannerData(opt);
    applyBannerAutoSuggestions(data);
    haptic("light");
  });

  document.getElementById("btnAutoSuggestBanner")?.addEventListener("click", () => {
    const sel = document.getElementById("bannerSelectGame");
    if (!sel || !sel.selectedIndex || !sel.value) {
      // Pick first game if none selected
      if (sel && sel.options.length > 1) {
        sel.selectedIndex = 1;
      } else {
        alert("Please select a game first or add one to the catalog!");
        return;
      }
    }
    const opt = sel.options[sel.selectedIndex];
    const data = getSmartBannerData(opt);
    applyBannerAutoSuggestions(data);
    haptic("medium");
  });

  document.getElementById("btnRandomizeHook")?.addEventListener("click", () => {
    if (!currentBannerHooks || !currentBannerHooks.length) {
      const sel = document.getElementById("bannerSelectGame");
      const opt = sel?.options[sel?.selectedIndex];
      if (opt && opt.value) getSmartBannerData(opt);
    }
    if (currentBannerHooks && currentBannerHooks.length > 1) {
      currentBannerHookIdx = (currentBannerHookIdx + 1) % currentBannerHooks.length;
      const hook = currentBannerHooks[currentBannerHookIdx];
      const bDesc = document.getElementById("bannerDesc");
      if (bDesc) bDesc.value = hook;
      haptic("light");
    }
  });

  document.querySelectorAll(".btn-preset-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      const style = pill.dataset.style;
      const bTheme = document.getElementById("bannerTheme");
      const bBadge = document.getElementById("bannerBadge");
      const bBadge2 = document.getElementById("bannerBadge2");
      const bDesc = document.getElementById("bannerDesc");
      const gTitle = document.getElementById("bannerGameTitle")?.value || "this game";

      haptic("light");
      if (style === "hot") {
        if (bTheme) bTheme.value = "slide-aviator";
        if (bBadge) bBadge.value = "HOT 🔥";
        if (bBadge2) bBadge2.value = "HIGH STAKES";
        if (bDesc) bDesc.value = `Intense high-stakes multiplier frenzy! Cash out before the crash in ${gTitle}!`;
      } else if (style === "speed") {
        if (bTheme) bTheme.value = "slide-speedway";
        if (bBadge) bBadge.value = "SPEED ⚡";
        if (bBadge2) bBadge2.value = "CYBERPUNK";
        if (bDesc) bDesc.value = `High-velocity reflex hurdles across glowing neon tracks! Play ${gTitle} now!`;
      } else if (style === "arcade") {
        if (bTheme) bTheme.value = "slide-invaders";
        if (bBadge) bBadge.value = "ARCADE 👾";
        if (bBadge2) bBadge2.value = "BOSS RAID";
        if (bDesc) bDesc.value = `Retro synthwave combat, giant boss battles, and high-energy laser warfare!`;
      } else if (style === "pvp") {
        if (bTheme) bTheme.value = "slide-cyan";
        if (bBadge) bBadge.value = "PVP ⚔️";
        if (bBadge2) bBadge2.value = "1v1 ARENA";
        if (bDesc) bDesc.value = `Real-time 1v1 multiplayer duel with rated ELO rankings and live clock pressure!`;
      } else if (style === "gold") {
        if (bTheme) bTheme.value = "slide-gold";
        if (bBadge) bBadge.value = "JACKPOT 🏆";
        if (bBadge2) bBadge2.value = "BIG WIN";
        if (bDesc) bDesc.value = `Exclusive tournament rewards and massive multiplier prizes waiting to be won!`;
      }
    });
  });

  const inputBannerFile = document.getElementById("inputBannerFile");
  const inputBannerImageUrl = document.getElementById("inputBannerImageUrl");
  const bannerImgPreview = document.getElementById("bannerImgPreview");

  inputBannerFile?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const b64 = ev.target.result;
      if (inputBannerImageUrl) inputBannerImageUrl.value = b64;
      if (bannerImgPreview) bannerImgPreview.src = b64;
    };
    reader.readAsDataURL(file);
  });

  inputBannerImageUrl?.addEventListener("input", (e) => {
    const val = e.target.value.trim();
    if (bannerImgPreview) {
      bannerImgPreview.src = val || "/static/banners/welcome_banner.jpg";
    }
  });

  function resetBannerForm() {
    const editId = document.getElementById("editBannerId");
    if (editId) editId.value = "";
    const bTitle = document.getElementById("bannerTitle");
    if (bTitle) bTitle.value = "";
    const bBadge = document.getElementById("bannerBadge");
    if (bBadge) bBadge.value = "";
    const bBadge2 = document.getElementById("bannerBadge2");
    if (bBadge2) bBadge2.value = "";
    const bDesc = document.getElementById("bannerDesc");
    if (bDesc) bDesc.value = "";
    if (inputBannerImageUrl) inputBannerImageUrl.value = "";
    const bGUrl = document.getElementById("bannerGameUrl");
    if (bGUrl) bGUrl.value = "";
    const bGTitle = document.getElementById("bannerGameTitle");
    if (bGTitle) bGTitle.value = "";
    const bTheme = document.getElementById("bannerTheme");
    if (bTheme) bTheme.value = "slide-aviator";
    const bOrder = document.getElementById("bannerOrderIdx");
    if (bOrder) bOrder.value = "0";
    if (inputBannerFile) inputBannerFile.value = "";
    if (bannerImgPreview) bannerImgPreview.src = "/static/banners/welcome_banner.jpg";
    const bannerSelectGame = document.getElementById("bannerSelectGame");
    if (bannerSelectGame) bannerSelectGame.value = "";
    const titleEl = document.getElementById("bannerFormTitle");
    if (titleEl) titleEl.textContent = "Customize Sliding Window Banner";
    const submitBtn = document.getElementById("btnSubmitBanner");
    if (submitBtn) submitBtn.textContent = "💾 Save Sliding Window Banner";
    document.getElementById("btnCancelEditBanner")?.classList.add("hidden");
  }

  function editBanner(b) {
    const editId = document.getElementById("editBannerId");
    if (editId) editId.value = b.id;
    const bTitle = document.getElementById("bannerTitle");
    if (bTitle) bTitle.value = b.title || "";
    const bBadge = document.getElementById("bannerBadge");
    if (bBadge) bBadge.value = b.badge || "";
    const bBadge2 = document.getElementById("bannerBadge2");
    if (bBadge2) bBadge2.value = b.badge2 || "";
    const bDesc = document.getElementById("bannerDesc");
    if (bDesc) bDesc.value = b.description || "";
    if (inputBannerImageUrl) inputBannerImageUrl.value = b.image_url || "";
    const bGUrl = document.getElementById("bannerGameUrl");
    if (bGUrl) bGUrl.value = b.game_url || "";
    const bGTitle = document.getElementById("bannerGameTitle");
    if (bGTitle) bGTitle.value = b.game_title || "";
    const bTheme = document.getElementById("bannerTheme");
    if (bTheme) bTheme.value = b.bg_theme || "slide-aviator";
    const bOrder = document.getElementById("bannerOrderIdx");
    if (bOrder) bOrder.value = b.order_idx ?? 0;
    if (bannerImgPreview) {
      bannerImgPreview.src = b.image_url || b.game_current_image || "/static/banners/welcome_banner.jpg";
    }

    const titleEl = document.getElementById("bannerFormTitle");
    if (titleEl) titleEl.textContent = `✏️ Edit Banner: ${b.title}`;
    const submitBtn = document.getElementById("btnSubmitBanner");
    if (submitBtn) submitBtn.textContent = "💾 Update Sliding Banner";
    document.getElementById("btnCancelEditBanner")?.classList.remove("hidden");

    // Scroll smoothly to banner form
    document.getElementById("tabContentPromoBanners")?.scrollIntoView({ behavior: "smooth" });
  }

  async function deleteBanner(id) {
    if (!confirm("Are you sure you want to remove this slide from the home carousel?")) return;
    const secret = getAdminSecret();
    try {
      const res = await fetch(`/api/admin/promo-banners/${id}?user_id=${encodeURIComponent(state.userId)}&admin_secret=${encodeURIComponent(secret)}`, {
        method: "DELETE",
      });
      if (res.ok) {
        loadAdminBannersList();
        loadHeroCarouselBanners();
  loadShopConfig();
        if (typeof showToast === "function") showToast("Banner deleted from sliding window");
      } else {
        const err = await res.json().catch(() => ({}));
        alert(err.detail || "Failed to delete banner. Check admin permissions.");
      }
    } catch (e) {
      alert("Error deleting banner: " + e.message);
    }
  }

  document.getElementById("btnNewBanner")?.addEventListener("click", resetBannerForm);
  document.getElementById("btnCancelEditBanner")?.addEventListener("click", resetBannerForm);

  async function loadAdminBannersList() {
    initAdminSecretInputs();
    const listEl = document.getElementById("adminBannersList");
    if (!listEl) return;
    listEl.innerHTML = '<div style="color:var(--text-muted);font-size:0.85rem;padding:12px;">Loading sliding banners...</div>';

    const secret = getAdminSecret();
    try {
      const res = await fetch(`/api/admin/promo-banners?user_id=${encodeURIComponent(state.userId)}&admin_secret=${encodeURIComponent(secret)}`);
      if (!res.ok) {
        listEl.innerHTML = '<div style="color:#ef4444;font-size:0.85rem;padding:12px;">⚠️ Admin permissions required to load banners. Enter Admin Secret passcode above.</div>';
        return;
      }
      const data = await res.json();
      const banners = data.banners || [];
      if (!banners.length) {
        listEl.innerHTML = '<div style="color:var(--text-muted);font-size:0.85rem;padding:12px;">No sliding banners created yet.</div>';
        return;
      }

      listEl.innerHTML = "";
      banners.forEach((b) => {
        const row = document.createElement("div");
        row.className = "admin-banner-card";
        const art = b.image_url || b.game_current_image || "/static/banners/welcome_banner.jpg";
        row.innerHTML = `
          <img src="${art}" class="admin-banner-art" alt="${escapeHtml(b.title)}" onerror="this.src='/static/banners/welcome_banner.jpg'" />
          <div class="admin-banner-info">
            <div class="admin-banner-title">${escapeHtml(b.title)}</div>
            <div class="admin-banner-meta">
              <span>${b.badge ? escapeHtml(b.badge) : "Banner"}</span> • <span>${escapeHtml(b.game_title || b.game_url)}</span>
            </div>
          </div>
          <div class="admin-banner-actions">
            <button type="button" class="btn small edit-banner-btn" style="padding:4px 8px;">✏️</button>
            <button type="button" class="btn small danger delete-banner-btn" style="padding:4px 8px;">🗑️</button>
          </div>
        `;

        row.querySelector(".edit-banner-btn")?.addEventListener("click", () => editBanner(b));
        row.querySelector(".delete-banner-btn")?.addEventListener("click", () => deleteBanner(b.id));

        listEl.appendChild(row);
      });
    } catch (e) {
      listEl.innerHTML = `<div style="color:#ef4444;font-size:0.85rem;padding:12px;">Error: ${escapeHtml(e.message)}</div>`;
    }
  }

  document.getElementById("formPromoBanner")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const bannerId = document.getElementById("editBannerId").value;
    const isEdit = Boolean(bannerId);
    const title = document.getElementById("bannerTitle").value.trim();
    const bg_theme = document.getElementById("bannerTheme").value;
    const badge = document.getElementById("bannerBadge").value.trim();
    const badge2 = document.getElementById("bannerBadge2").value.trim();
    const description = document.getElementById("bannerDesc").value.trim();
    let image_url = document.getElementById("inputBannerImageUrl").value.trim();
    const game_url = document.getElementById("bannerGameUrl").value.trim();
    const game_title = document.getElementById("bannerGameTitle").value.trim();
    let admin_secret = getAdminSecret();

    if (!admin_secret && !state.isAdmin) {
      const prompted = prompt("🔐 Enter Admin Secret passcode to save sliding banners:");
      if (prompted && prompted.trim()) {
        admin_secret = prompted.trim();
        syncAdminSecret(admin_secret);
      } else {
        alert("⚠️ Admin Secret passcode is required to save sliding banners.");
        return;
      }
    }

    // Upload base64 image if present
    if (image_url.startsWith("data:image/")) {
      try {
        const upRes = await fetch("/api/admin/upload-logo", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            image_base64: image_url,
            filename: `banner_${Date.now()}.png`,
            user_id: state.userId,
            admin_secret: admin_secret,
          }),
        });
        if (upRes.ok) {
          const upData = await upRes.json();
          image_url = upData.image_url;
        }
      } catch (_) {}
    }

    const payload = {
      title,
      badge,
      badge2,
      description,
      image_url,
      game_url,
      game_title,
      bg_theme,
      order_idx: parseInt(document.getElementById("bannerOrderIdx")?.value, 10) || 0,
      user_id: state.userId,
      admin_secret,
    };

    const endpoint = isEdit ? `/api/admin/promo-banners/${bannerId}` : "/api/admin/promo-banners";
    const method = isEdit ? "PUT" : "POST";

    try {
      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        let msg = err.detail || "Failed to save banner";
        if (res.status === 403) {
          msg = "⚠️ " + msg + ". Please check your Admin Secret passcode.";
        }
        alert(msg);
        return;
      }

      resetBannerForm();
      loadAdminBannersList();
      loadHeroCarouselBanners();
  loadShopConfig();
      alert(isEdit ? "✅ Sliding banner updated successfully!" : "✅ New promo banner added to home slider!");
    } catch (err) {
      alert("Error saving banner: " + err.message);
    }
  });

  // =========================================================
  // ACETERNITY UI 3D CARD ENGINE
  // =========================================================
  function initAceternity3DCards() {
    let activeTiltingCard = null;

    function find3DCard(target) {
      if (!target || !target.closest) return null;
      return target.closest(
        ".custom-game-card, .arena-mode-card, .carousel-game-card, .trending-game-card, .category-card"
      );
    }

    function apply3DTilt(card, clientX, clientY) {
      const rect = card.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      card.classList.add("is-tilting");
      card.style.transform = "translateY(-4px) scale(1.02)";
      card.style.setProperty("--mouse-x", `${((x / rect.width) * 100).toFixed(1)}%`);
      card.style.setProperty("--mouse-y", `${((y / rect.height) * 100).toFixed(1)}%`);
    }

    function reset3DTilt(card) {
      if (!card) return;
      card.classList.remove("is-tilting");
      card.style.transform = "";
    }

    // High performance global event delegation
    document.addEventListener("pointermove", (e) => {
      // Allow touch scrolling without locking cards
      if (e.pointerType === "touch" && e.buttons === 0) return;
      const card = find3DCard(e.target);
      if (card) {
        if (activeTiltingCard && activeTiltingCard !== card) {
          reset3DTilt(activeTiltingCard);
        }
        activeTiltingCard = card;
        apply3DTilt(card, e.clientX, e.clientY);
      } else if (activeTiltingCard) {
        reset3DTilt(activeTiltingCard);
        activeTiltingCard = null;
      }
    }, { passive: true });

    document.addEventListener("pointerleave", () => {
      if (activeTiltingCard) {
        reset3DTilt(activeTiltingCard);
        activeTiltingCard = null;
      }
    });

    // Touch feedback for mobile & Telegram Mini App
    document.addEventListener("touchstart", (e) => {
      const touch = e.touches[0];
      if (!touch) return;
      const card = find3DCard(e.target);
      if (card) {
        apply3DTilt(card, touch.clientX, touch.clientY);
      }
    }, { passive: true });

    document.addEventListener("touchend", (e) => {
      const card = find3DCard(e.target);
      if (card) {
        setTimeout(() => reset3DTilt(card), 180);
      }
      if (activeTiltingCard) {
        reset3DTilt(activeTiltingCard);
        activeTiltingCard = null;
      }
    }, { passive: true });
  }

  // =========================================================
  // BUBBLE TEXT EFFECT (Hover.dev / Aceternity Wave)
  // =========================================================
  function initBubbleText() {
    const bubbleTargets = document.querySelectorAll(
      ".bubble-text, .hub-section-title, .comm-badge, .studio-section-title, .hero-feature-title"
    );

    bubbleTargets.forEach((container) => {
      if (container.dataset.bubbleInit === "true") return;
      if (container.querySelector("button, input, select, form, svg, i, .bubble-char, .mobile-only-inline, .desktop-only-inline")) return;

      const rawText = container.textContent.trim();
      if (!rawText || rawText.length < 2) return;

      container.dataset.bubbleInit = "true";
      const chars = Array.from(rawText);
      container.innerHTML = "";

      const charSpans = chars.map((ch) => {
        const span = document.createElement("span");
        span.className = "bubble-char";
        span.textContent = ch === " " ? "\u00A0" : ch;
        container.appendChild(span);
        return span;
      });

      charSpans.forEach((span, idx) => {
        span.addEventListener("mouseenter", () => {
          span.classList.add("bubble-active");
          if (charSpans[idx - 1]) charSpans[idx - 1].classList.add("bubble-near");
          if (charSpans[idx + 1]) charSpans[idx + 1].classList.add("bubble-near");
          if (charSpans[idx - 2]) charSpans[idx - 2].classList.add("bubble-far");
          if (charSpans[idx + 2]) charSpans[idx + 2].classList.add("bubble-far");
        });

        span.addEventListener("mouseleave", () => {
          span.classList.remove("bubble-active");
          if (charSpans[idx - 1]) charSpans[idx - 1].classList.remove("bubble-near");
          if (charSpans[idx + 1]) charSpans[idx + 1].classList.remove("bubble-near");
          if (charSpans[idx - 2]) charSpans[idx - 2].classList.remove("bubble-far");
          if (charSpans[idx + 2]) charSpans[idx + 2].classList.remove("bubble-far");
        });
      });

      // Mobile Touch Drag support for Bubble Text
      container.addEventListener("touchmove", (e) => {
        const touch = e.touches[0];
        if (!touch) return;
        const target = document.elementFromPoint(touch.clientX, touch.clientY);
        if (target && target.classList.contains("bubble-char") && container.contains(target)) {
          charSpans.forEach(s => s.classList.remove("bubble-active", "bubble-near", "bubble-far"));
          const curIdx = charSpans.indexOf(target);
          if (curIdx !== -1) {
            target.classList.add("bubble-active");
            if (charSpans[curIdx - 1]) charSpans[curIdx - 1].classList.add("bubble-near");
            if (charSpans[curIdx + 1]) charSpans[curIdx + 1].classList.add("bubble-near");
          }
        }
      }, { passive: true });

      container.addEventListener("touchend", () => {
        charSpans.forEach(s => s.classList.remove("bubble-active", "bubble-near", "bubble-far"));
      }, { passive: true });
    });
  }

  // =========================================================
  // TOURNAMENTS ENGINE (DETAILS, ENTRY FEE, TOP 3 REWARDS, RANKS & ADMIN)
  // =========================================================
  const TOURN_GAME_LAUNCH = {
    aviator: { title: "Aviator Rocket", url: "/static/games/aviator/index.html", icon: "🚀" },
    knife: { title: "Knife Master", url: "/static/games/knife/index.html", icon: "🗡️" },
    virus: { title: "Virus Breaker", url: "/static/games/virus/index.html", icon: "🦠" },
    ludo: { title: "Ludo King", url: "/static/games/ludo/index.html", icon: "🎲" },
    flappy: { title: "Flappy Bird", url: "/static/games/flappy/index.html", icon: "🐤" },
    "2048": { title: "2048 Classic", url: "/static/games/2048/index.html", icon: "🔢" },
    snake: { title: "Neon Snake", url: "/static/games/snake/index.html", icon: "🐍" },
    uno: { title: "UNO Classic", url: "/static/games/uno/index.html", icon: "🃏" },
    plinko: { title: "Plinko Fortune", url: "/static/games/plinko/index.html", icon: "🎯" },
  };

  function launchTournamentGame(t) {
    const gKey = (t.game_key || "").toLowerCase();
    const mapped = TOURN_GAME_LAUNCH[gKey];
    if (mapped) {
      launchWebGame(mapped.title, mapped.url, mapped.icon);
      return;
    }
    const arenaCard = document.querySelector(`.arena-mode-card[data-game="${gKey}"]`);
    if (arenaCard) {
      arenaCard.click();
      return;
    }
    launchWebGame(t.game_title || t.title, "/static/games/aviator/index.html", t.icon || "🏆");
  }

  function getTournamentLucideIcon(gameKey) {
    const map = {
      aviator: "rocket",
      chess: "crown",
      knife: "swords",
      virus: "bug",
      ludo: "dices",
      flappy: "bird",
      "2048": "grid-2x2",
      snake: "zap",
      uno: "layers",
      plinko: "target",
    };
    return map[(gameKey || "").toLowerCase()] || "trophy";
  }

  async function loadPublicTournaments() {
    const listEl = document.getElementById("arenaTournamentsList");
    try {
      const res = await fetch("/api/tournaments");
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data = await res.json();
      const tournaments = data.tournaments || [];
      window.__publicTournaments = tournaments;
      if (!listEl) return;
      if (!tournaments.length) {
        listEl.innerHTML = `<div style="text-align:center;padding:14px;color:var(--muted);font-size:0.8rem;">No active tournaments right now. Check back soon!</div>`;
        return;
      }
      listEl.innerHTML = tournaments
        .map((t) => {
          const pool = (t.reward_1st || 0) + (t.reward_2nd || 0) + (t.reward_3rd || 0);
          const feeLabel = t.entry_fee > 0 ? `${t.entry_fee} Coins Entry` : "Free Entry";
          const iconName = getTournamentLucideIcon(t.game_key);
          return `
            <div class="arena-tourn-row">
              <div class="atr-left">
                <div class="atr-icon"><i data-lucide="${iconName}" class="lucide-sm"></i></div>
                <div>
                  <div class="atr-title">${escapeHtml(t.title)}</div>
                  <div class="atr-meta">Prize Pool: ${pool.toLocaleString()} Coins • ${feeLabel} • ${t.entries_count || 0} Joined</div>
                </div>
              </div>
              <button type="button" class="btn small primary btn-open-tourn" data-tid="${t.id}">JOIN</button>
            </div>
          `;
        })
        .join("");

      listEl.querySelectorAll(".btn-open-tourn").forEach((btn) => {
        btn.addEventListener("click", () => {
          haptic("medium");
          openTournamentModal(btn.dataset.tid);
        });
      });
      if (window.lucide) window.lucide.createIcons();
    } catch (err) {
      if (listEl) {
        listEl.innerHTML = `<div style="text-align:center;padding:12px;color:#f87171;font-size:0.8rem;display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;"><span>Could not load tournaments (${escapeHtml(err?.message || "storage error")}).</span><button type="button" class="btn small outline" id="btnRetryTournaments">Retry</button></div>`;
        document.getElementById("btnRetryTournaments")?.addEventListener("click", () => loadPublicTournaments());
      }
    }
  }

  function renderTournamentModal(t) {
    window.__activeTournament = t;
    const pool = (t.reward_1st || 0) + (t.reward_2nd || 0) + (t.reward_3rd || 0);
    const feeText = t.entry_fee > 0 ? `${t.entry_fee.toLocaleString()} Coins` : "FREE";
    const iconName = getTournamentLucideIcon(t.game_key);

    document.getElementById("tdIcon").innerHTML = `<i data-lucide="${iconName}" class="lucide-md"></i>`;
    document.getElementById("tdBadge").textContent = t.badge || "LIVE";
    document.getElementById("tdGameName").textContent = t.game_title || t.game_key;
    document.getElementById("tdTitle").textContent = t.title;
    document.getElementById("tdDesc").textContent = t.description || "Compete for top ranks and coin prizes!";
    document.getElementById("tdEntryFee").textContent = feeText;
    document.getElementById("tdPrizePool").textContent = `${pool.toLocaleString()} Coins`;
    document.getElementById("tdPlayersCount").textContent = String(t.entries_count || 0);

    document.getElementById("tdR1").textContent = `${(t.reward_1st || 0).toLocaleString()} Coins`;
    document.getElementById("tdR2").textContent = `${(t.reward_2nd || 0).toLocaleString()} Coins`;
    document.getElementById("tdR3").textContent = `${(t.reward_3rd || 0).toLocaleString()} Coins`;

    const entries = t.entries || [];
    const listEl = document.getElementById("tournContestantsList");
    const myEntry = entries.find((e) => String(e.user_id) === String(state.userId));

    if (!entries.length) {
      listEl.innerHTML = `<div class="td-empty">No contestants yet — be the first to join!</div>`;
    } else {
      listEl.innerHTML = entries
        .map((e) => {
          const isMe = String(e.user_id) === String(state.userId);
          const rankHtml =
            e.rank === 1
              ? `<i data-lucide="crown" class="lucide-xs"></i> #1`
              : e.rank === 2
              ? `<i data-lucide="medal" class="lucide-xs"></i> #2`
              : e.rank === 3
              ? `<i data-lucide="award" class="lucide-xs"></i> #3`
              : `#${e.rank}`;
          return `
            <div class="tourn-contestant-row ${isMe ? "me" : ""}">
              <div class="tcr-left">
                <span class="tcr-rank icon-title-row">${rankHtml}</span>
                <span class="tcr-name">${escapeHtml(e.display_name)}${isMe ? " (You)" : ""}</span>
              </div>
              <span class="tcr-score">${(e.best_score || 0).toLocaleString()} pts</span>
            </div>
          `;
        })
        .join("");
    }

    const actionBtn = document.getElementById("btnJoinOrPlayTournament");
    if (myEntry) {
      actionBtn.innerHTML = `<i data-lucide="gamepad-2" class="lucide-xs"></i> PLAY TOURNAMENT NOW`;
    } else {
      actionBtn.innerHTML =
        t.entry_fee > 0
          ? `<i data-lucide="rocket" class="lucide-xs"></i> JOIN (${t.entry_fee} Coins)`
          : `<i data-lucide="rocket" class="lucide-xs"></i> JOIN FOR FREE`;
    }
    if (window.lucide) window.lucide.createIcons();
  }

  async function openTournamentModal(tournamentId) {
    const modal = document.getElementById("modalTournamentDetails");
    if (!modal) return;
    modal.classList.remove("hidden");
    try {
      const res = await fetch(`/api/tournaments/${tournamentId}`);
      if (!res.ok) throw new Error("Not found");
      const data = await res.json();
      renderTournamentModal(data.tournament);
    } catch {
      alert("Could not load tournament details.");
      modal.classList.add("hidden");
    }
  }

  document.getElementById("btnCloseTournamentModal")?.addEventListener("click", () => {
    document.getElementById("modalTournamentDetails")?.classList.add("hidden");
  });

  document.getElementById("btnJoinOrPlayTournament")?.addEventListener("click", async () => {
    const t = window.__activeTournament;
    if (!t) return;
    haptic("heavy");
    const entries = t.entries || [];
    const already = entries.some((e) => String(e.user_id) === String(state.userId));
    if (already) {
      document.getElementById("modalTournamentDetails")?.classList.add("hidden");
      launchTournamentGame(t);
      return;
    }
    const btn = document.getElementById("btnJoinOrPlayTournament");
    const prevText = btn.textContent;
    btn.disabled = true;
    btn.textContent = "⏳ Joining...";
    try {
      const res = await fetch(`/api/tournaments/${t.id}/join`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: state.userId, display_name: state.name || "Player" }),
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.detail || "Could not join tournament");
        return;
      }
      if (typeof data.coins === "number") {
        localStorage.setItem("flipster_coins", String(data.coins));
        const coinValEl = document.getElementById("coinVal");
        if (coinValEl) coinValEl.textContent = data.coins.toLocaleString();
      }
      renderTournamentModal(data.tournament);
      loadPublicTournaments();
      triggerMagicalScreenReaction({ type: "reaction", emoji: "🏆", fx: "confetti", senderName: "Joined Tournament!", isSelf: true });
    } catch (err) {
      alert("Network error: " + err.message);
    } finally {
      btn.disabled = false;
      if (btn.textContent === "⏳ Joining...") btn.textContent = prevText;
    }
  });

  async function loadAdminTournaments() {
    initAdminSecretInputs();
    const listEl = document.getElementById("adminTournamentsList");
    if (!listEl) return;
    const secret = getAdminSecret();
    try {
      const res = await fetch(`/api/admin/tournaments?user_id=${encodeURIComponent(state.userId)}&admin_secret=${encodeURIComponent(secret)}`);
      if (!res.ok) {
        listEl.innerHTML = `<div style="font-size:0.8rem;color:var(--muted);">Enter admin secret to manage tournaments.</div>`;
        return;
      }
      const data = await res.json();
      const tournaments = data.tournaments || [];
      if (!tournaments.length) {
        listEl.innerHTML = `<div style="font-size:0.8rem;color:var(--muted);">No tournaments created yet.</div>`;
        return;
      }
      listEl.innerHTML = tournaments
        .map((t) => {
          const pool = (t.reward_1st || 0) + (t.reward_2nd || 0) + (t.reward_3rd || 0);
          const iconName = getTournamentLucideIcon(t.game_key);
          return `
            <div class="admin-banner-row">
              <div>
                <div class="admin-banner-title icon-title-row"><i data-lucide="${iconName}" class="lucide-xs"></i> ${escapeHtml(t.title)}</div>
                <div class="admin-banner-meta">${escapeHtml(t.game_title || t.game_key)} • Entry: ${t.entry_fee} Coins • Pool: ${pool} Coins • ${t.entries_count || 0} Players</div>
              </div>
              <button type="button" class="btn small danger btn-del-tourn" data-id="${t.id}" aria-label="Delete"><i data-lucide="trash-2" class="lucide-xs"></i></button>
            </div>
          `;
        })
        .join("");
      if (window.lucide) window.lucide.createIcons();
      listEl.querySelectorAll(".btn-del-tourn").forEach((btn) => {
        btn.addEventListener("click", async () => {
          if (!confirm("Delete this tournament?")) return;
          const sec = getAdminSecret();
          const delRes = await fetch(`/api/admin/tournaments/${btn.dataset.id}?user_id=${encodeURIComponent(state.userId)}&admin_secret=${encodeURIComponent(sec)}`, {
            method: "DELETE",
          });
          if (delRes.ok) {
            loadAdminTournaments();
            loadPublicTournaments();
          } else {
            alert("Failed to delete tournament.");
          }
        });
      });
    } catch {
      listEl.innerHTML = `<div style="font-size:0.8rem;color:#f87171;">Error loading tournaments.</div>`;
    }
  }

  document.getElementById("formAddTournament")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const secret = getAdminSecret();
    syncAdminSecret(secret);
    const sel = document.getElementById("tournGameSelect");
    const gameKey = sel.value;
    const optText = sel.options[sel.selectedIndex]?.text || gameKey;
    const icon = getTournamentLucideIcon(gameKey);
    const gameTitle = optText.trim();

    const payload = {
      user_id: state.userId,
      admin_secret: secret,
      title: document.getElementById("tournTitleInput").value.trim(),
      game_key: gameKey,
      game_title: gameTitle,
      icon,
      badge: document.getElementById("tournBadgeInput").value.trim() || "LIVE",
      entry_fee: parseInt(document.getElementById("tournEntryFeeInput").value || "0", 10),
      duration_hours: parseInt(document.getElementById("tournDurationInput").value || "48", 10),
      reward_1st: parseInt(document.getElementById("tournR1Input").value || "0", 10),
      reward_2nd: parseInt(document.getElementById("tournR2Input").value || "0", 10),
      reward_3rd: parseInt(document.getElementById("tournR3Input").value || "0", 10),
      description: document.getElementById("tournDescInput").value.trim(),
    };

    const res = await fetch("/api/admin/tournaments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      alert(err.detail || "Failed to publish tournament (check Admin Secret).");
      return;
    }
    e.target.reset();
    loadAdminTournaments();
    loadPublicTournaments();
    alert("🏆 Tournament published!");
  });

  async function handleAdMediaUploadChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const statusEl = document.getElementById("adUploadStatus");
    const urlInput = document.getElementById("adMediaUrlInput");
    let secret = getAdminSecret("adsAdminSecret");
    if (!secret && !state.isAdmin) {
      const prompted = prompt("Enter Admin Secret Passcode to upload media:");
      if (prompted && prompted.trim()) {
        secret = prompted.trim();
        syncAdminSecret(secret);
      }
    }
    if (!secret && !state.isAdmin) {
      if (statusEl) statusEl.textContent = "Please enter Admin Secret first.";
      e.target.value = "";
      return;
    }
    if (secret) syncAdminSecret(secret);
    if (statusEl) statusEl.textContent = `⏳ Uploading ${file.name}...`;
    const fd = new FormData();
    fd.append("file", file);
    fd.append("user_id", state.userId || "");
    fd.append("admin_secret", secret || "");
    try {
      const res = await fetch("/api/admin/upload-media", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        if (statusEl) statusEl.textContent = data.detail || "Upload failed.";
        return;
      }
      if (urlInput) {
        urlInput.value = data.url;
        urlInput.dispatchEvent(new Event("input"));
      }
      if (statusEl) statusEl.textContent = `✅ Uploaded: ${file.name}`;
    } catch {
      if (statusEl) statusEl.textContent = "Network error during upload.";
    } finally {
      e.target.value = "";
    }
  }

  document.getElementById("adVideoFileInput")?.addEventListener("change", handleAdMediaUploadChange);
  document.getElementById("adImageFileInput")?.addEventListener("change", handleAdMediaUploadChange);

  // =========================================================
  // 3D RIGGED STARRY GAMEBOT PLAYGROUND (PROFILE + SITE BUDDY)
  // =========================================================
  function initProfileMascotStage() {
    const canvas = document.getElementById("profileGamebotCanvas");
    const fallbackEl = document.getElementById("profileGamebotFallback");
    const emptyNoticeEl = document.getElementById("mascotBotDisabledNotice");
    const actionLbl = document.getElementById("mascotActionLabel");
    const emotionLbl = document.getElementById("mascotEmotionLabel");
    const bubble = document.getElementById("mascotStatusBubble");
    const particles = document.getElementById("mascotParticles");
    const toggleChibiBtn = document.getElementById("toggleChibiBot");
    const toggleTallBtn = document.getElementById("toggleTallBot");
    const ctrlWrap = document.getElementById("mascotStuntControls");
    const emoWrap = document.getElementById("mascotEmotionControls");

    const actionMeta = {
      idle: { label: "IDLE", line: "Chilling calmly • Acts every few seconds!" },
      walk: { label: "WALKING", line: "Strolling calmly • Drag to Orbit 3D!" },
      sit: { label: "SITTING", line: "Sitting comfortably and swinging feet!" },
      kick: { label: "KICKING", line: "POW! Kicking the Glowing Star Orb!" },
      jump: { label: "JUMPING", line: "Boing! Happy Jump!" },
      dance: { label: "DANCING", line: "Victory Dance Groove Mode!" },
      wave: { label: "WAVING", line: "Hey Player! Let's play a game!" },
    };

    const particleColors = ["#fde047", "#67e8f9", "#a7eed9", "#f472b6", "#c4b5fd"];
    let profileStageCtrl = null;
    let botToggles = {
      chibi: localStorage.getItem("gamebot_enable_chibi") !== "false",
      tall: localStorage.getItem("gamebot_enable_tall") === "true",
    };

    function spawnMascotSparkles(count = 7) {
      if (!particles) return;
      for (let i = 0; i < count; i++) {
        const dot = document.createElement("span");
        dot.className = "mascot-particle-star";
        const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.4 - 0.2);
        const dist = 42 + Math.random() * 44;
        dot.style.setProperty("--tx", `${Math.round(Math.cos(angle) * dist)}px`);
        dot.style.setProperty("--ty", `${Math.round(Math.sin(angle) * dist - 14)}px`);
        dot.style.color = particleColors[i % particleColors.length];
        dot.textContent = i % 2 === 0 ? "★" : "✦";
        particles.appendChild(dot);
        setTimeout(() => dot.remove(), 950);
      }
    }

    function updateActionUi(mode) {
      const meta = actionMeta[mode] || actionMeta.idle;
      if (actionLbl) actionLbl.textContent = meta.label;
      if (bubble) bubble.textContent = meta.line;
      ctrlWrap?.querySelectorAll(".mascot-stunt-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.stunt === mode);
      });
    }

    function updateEmotionUi(emotion) {
      if (emotionLbl) emotionLbl.textContent = String(emotion || "happy").toUpperCase();
      emoWrap?.querySelectorAll(".mascot-emo-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.emotion === emotion);
      });
    }

    function syncHomeViewerForToggles(t) {
      const hv = document.getElementById("homeMascotViewer");
      const wrap = document.getElementById("homeMascotLogoWrap");
      if (!hv || !wrap) return;
      if (!t.chibi && !t.tall) {
        wrap.classList.add("hidden");
        return;
      }
      wrap.classList.remove("hidden");
      const desiredSrc = t.chibi
        ? "/static/chibi_rigged.glb?v=20261202_3"
        : "/static/gamebot_rigged.glb?v=20261202_3";
      if (!hv.getAttribute("src")?.includes(t.chibi ? "chibi_rigged" : "gamebot_rigged")) {
        hv.setAttribute("src", desiredSrc);
        hv.setAttribute("poster", t.chibi ? "/static/chibi_poster.png" : "/static/gamebot_poster.png");
      }
    }

    function updateTogglesUi(nextToggles) {
      if (nextToggles) botToggles = { ...nextToggles };
      const applyBtn = (btn, on) => {
        if (!btn) return;
        btn.classList.toggle("is-on", on);
        btn.setAttribute("aria-pressed", String(on));
        const st = btn.querySelector(".mascot-toggle-state");
        if (st) st.textContent = on ? "ON" : "OFF";
      };
      applyBtn(toggleChibiBtn, botToggles.chibi);
      applyBtn(toggleTallBtn, botToggles.tall);
      syncHomeViewerForToggles(botToggles);
    }

    function boot3DEngines() {
      if (!window.Gamebot3D) return;
      if (canvas && !profileStageCtrl) {
        window.Gamebot3D.initProfileStage({
          canvas,
          fallbackEl,
          emptyNoticeEl,
          onActionChange: updateActionUi,
          onEmotionChange: updateEmotionUi,
          onTogglesChange: updateTogglesUi,
          onSparkle: spawnMascotSparkles,
        }).then((ctrl) => {
          if (ctrl) profileStageCtrl = ctrl;
        });
      }
      const overlayEl = document.getElementById("siteMascotCompanion");
      const wrapEl = document.getElementById("siteMascotWrap");
      const buddyCanvas = document.getElementById("siteMascotCanvas");
      const bubbleEl = document.getElementById("siteMascotBubble");
      const toggleBtn = document.getElementById("btnToggleSiteBuddy");
      if (overlayEl && buddyCanvas && !window.__siteBuddyCtrl) {
        window.Gamebot3D.initSiteCompanion({
          overlayEl,
          wrapEl,
          canvas: buddyCanvas,
          bubbleEl,
          toggleBtn,
        }).then((ctrl) => {
          if (ctrl) {
            window.__siteBuddyCtrl = ctrl;
            ctrl.updateVisibility();
          }
        });
      }
    }

    updateTogglesUi(botToggles);
    if (window.Gamebot3D) {
      boot3DEngines();
    } else {
      window.addEventListener("gamebot3d:ready", boot3DEngines, { once: true });
    }

    function handleToggleChange(which) {
      haptic("light");
      const next = { ...botToggles, [which]: !botToggles[which] };
      updateTogglesUi(next);
      profileStageCtrl?.setBotToggles(next);
      window.__siteBuddyCtrl?.setBotToggles?.(next);
      if (next[which]) spawnMascotSparkles(5);
    }

    toggleChibiBtn?.addEventListener("click", () => handleToggleChange("chibi"));
    toggleTallBtn?.addEventListener("click", () => handleToggleChange("tall"));

    ctrlWrap?.querySelectorAll(".mascot-stunt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.stunt || "idle";
        haptic("medium");
        updateActionUi(mode);
        profileStageCtrl?.setMode(mode, { manual: true });
      });
    });

    emoWrap?.querySelectorAll(".mascot-emo-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const emo = btn.dataset.emotion || "happy";
        haptic("light");
        updateEmotionUi(emo);
        profileStageCtrl?.setEmotion(emo, { pin: true });
        spawnMascotSparkles(4);
      });
    });

    // Wire Home 3D Logo Bar -> Profile Stunt Showcase
    document.getElementById("btnHomeOpenMascot")?.addEventListener("click", () => {
      haptic("medium");
      showView("profile");
      setTimeout(() => profileStageCtrl?.setMode("wave", { manual: true, autoReturnMs: 3200 }), 220);
    });

    const homeLogoWrap = document.getElementById("homeMascotLogoWrap");
    if (homeLogoWrap) {
      let hpDown = null;
      homeLogoWrap.addEventListener("pointerdown", (e) => {
        hpDown = { x: e.clientX, y: e.clientY };
      });
      homeLogoWrap.addEventListener("pointerup", (e) => {
        if (!hpDown) return;
        const dist = Math.hypot(e.clientX - hpDown.x, e.clientY - hpDown.y);
        hpDown = null;
        if (dist < 7) {
          const hv = document.getElementById("homeMascotViewer");
          if (hv) {
            haptic("light");
            hv.setAttribute("animation-name", "Wave");
            hv.setAttribute("rotation-per-second", "120deg");
            setTimeout(() => {
              hv.setAttribute("animation-name", "Idle");
              hv.setAttribute("rotation-per-second", "18deg");
            }, 1800);
          }
        }
      });
    }

    window.triggerMascotProfileStunt = (name = "jump") => {
      profileStageCtrl?.setMode(name, { manual: false });
      window.__siteBuddyCtrl?.react?.("love", name === "kick" ? "Kick" : "Dance", "Awesome!!");
    };

    document.getElementById("btnRanksFindMatch")?.addEventListener("click", () => {
      haptic("medium");
      showView("battle");
    });
  }

  function initBackgroundCubesGrid() {
    const canvas = document.getElementById("bgCubesGrid");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let W = 0, H = 0;
    let pointerX = -9999, pointerY = -9999, pointerBoost = 0;
    const ripples = [];

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = window.innerWidth || 390;
      H = window.innerHeight || 844;
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    window.addEventListener("pointermove", (e) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      pointerBoost = 1.0;
    }, { passive: true });

    window.addEventListener("pointerdown", (e) => {
      ripples.push({ x: e.clientX, y: e.clientY, r: 10, alpha: 1.0 });
      if (ripples.length > 5) ripples.shift();
    }, { passive: true });

    function drawCube(cx, cy, r, lift, highlight, isLight) {
      const topY = cy - lift;
      const dx = r * 0.866;
      const dy = r * 0.5;

      // Top face
      ctx.beginPath();
      ctx.moveTo(cx, topY - r);
      ctx.lineTo(cx + dx, topY - dy);
      ctx.lineTo(cx, topY);
      ctx.lineTo(cx - dx, topY - dy);
      ctx.closePath();

      if (isLight) {
        ctx.fillStyle = highlight > 0.08
          ? `rgba(254, 243, 199, ${0.42 + highlight * 0.48})`
          : `rgba(255, 252, 245, 0.55)`;
      } else {
        ctx.fillStyle = highlight > 0.08
          ? `rgba(56, 189, 248, ${0.08 + highlight * 0.22})`
          : `rgba(22, 22, 26, 0.65)`;
      }
      ctx.fill();

      // Left face
      ctx.beginPath();
      ctx.moveTo(cx - dx, topY - dy);
      ctx.lineTo(cx, topY);
      ctx.lineTo(cx, topY + r);
      ctx.lineTo(cx - dx, topY + dy);
      ctx.closePath();
      ctx.fillStyle = isLight
        ? (highlight > 0.08 ? `rgba(253, 230, 138, ${0.28 + highlight * 0.35})` : `rgba(241, 235, 223, 0.45)`)
        : (highlight > 0.08 ? `rgba(28, 28, 36, ${0.65 + highlight * 0.28})` : `rgba(14, 14, 18, 0.72)`);
      ctx.fill();

      // Right face
      ctx.beginPath();
      ctx.moveTo(cx + dx, topY - dy);
      ctx.lineTo(cx, topY);
      ctx.lineTo(cx, topY + r);
      ctx.lineTo(cx + dx, topY + dy);
      ctx.closePath();
      ctx.fillStyle = isLight
        ? (highlight > 0.08 ? `rgba(217, 83, 56, ${0.14 + highlight * 0.24})` : `rgba(232, 224, 209, 0.42)`)
        : (highlight > 0.08 ? `rgba(18, 18, 24, ${0.72 + highlight * 0.22})` : `rgba(8, 8, 11, 0.78)`);
      ctx.fill();

      // Subtle wireframe edge
      ctx.strokeStyle = isLight
        ? `rgba(28, 27, 24, ${0.045 + highlight * 0.12})`
        : `rgba(255, 255, 255, ${0.035 + highlight * 0.16})`;
      ctx.lineWidth = 0.85;
      ctx.stroke();
    }

    let t = 0;
    function frame() {
      requestAnimationFrame(frame);
      // Pause animation cleanly while fullscreen game is active to keep 60fps in games
      const playerView = document.getElementById("view-player");
      if (playerView && playerView.classList.contains("active")) return;

      t += reduceMotion ? 0 : 0.018;
      pointerBoost = Math.max(0, pointerBoost - 0.015);
      for (let i = ripples.length - 1; i >= 0; i--) {
        ripples[i].r += 6.5;
        ripples[i].alpha -= 0.025;
        if (ripples[i].alpha <= 0) ripples.splice(i, 1);
      }

      ctx.clearRect(0, 0, W, H);
      const isLight = document.body.classList.contains("theme-light");
      const size = W < 640 ? 34 : 42;
      const colStep = size * 1.732;
      const rowStep = size * 1.5;
      const cols = Math.ceil(W / colStep) + 2;
      const rows = Math.ceil(H / rowStep) + 2;

      for (let row = -1; row < rows; row++) {
        for (let col = -1; col < cols; col++) {
          const cx = col * colStep + (row % 2 ? colStep * 0.5 : 0);
          const cy = row * rowStep;
          const wave = reduceMotion ? 0 : (Math.sin(t + col * 0.55 + row * 0.45) * 0.5 + 0.5);
          let hl = wave * 0.12;

          if (pointerBoost > 0.01) {
            const d = Math.hypot(cx - pointerX, cy - pointerY);
            if (d < 170) hl += (1 - d / 170) * 0.68 * pointerBoost;
          }
          for (let k = 0; k < ripples.length; k++) {
            const rp = ripples[k];
            const distR = Math.abs(Math.hypot(cx - rp.x, cy - rp.y) - rp.r);
            if (distR < 68) hl += (1 - distR / 68) * rp.alpha * 0.75;
          }

          hl = Math.min(1, hl);
          const lift = hl * (W < 640 ? 6 : 9);
          drawCube(cx, cy, size * 0.88, lift, hl, isLight);
        }
      }
    }

    frame();
  }

  function initHomeSparklesBeam() {
    const canvas = document.getElementById("homeSparklesCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let W = 0, H = 0;
    const particles = [];

    function seedParticles() {
      particles.length = 0;
      const count = W < 640 ? 28 : 48;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * Math.max(W, 300),
          y: Math.random() * Math.max(H, 32),
          r: 0.65 + Math.random() * 1.15,
          vx: (Math.random() - 0.5) * 0.14,
          vy: 0.08 + Math.random() * 0.2,
          phase: Math.random() * Math.PI * 2,
          speed: 0.02 + Math.random() * 0.03,
        });
      }
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      W = Math.max(rect.width || canvas.parentElement?.clientWidth || 320, 1);
      H = Math.max(rect.height || 36, 1);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!particles.length) seedParticles();
    }

    resize();
    window.addEventListener("resize", resize);

    function drawFrame() {
      ctx.clearRect(0, 0, W, H);
      const isLight = document.body.classList.contains("theme-light");
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reduceMotion) {
          p.x += p.vx;
          p.y += p.vy;
          p.phase += p.speed;
          if (p.y > H + 4) {
            p.y = -2;
            p.x = Math.random() * W;
          }
          if (p.x < -4) p.x = W + 2;
          if (p.x > W + 4) p.x = -2;
        }
        const alpha = 0.25 + (Math.sin(p.phase) * 0.5 + 0.5) * 0.68;
        ctx.fillStyle = isLight
          ? (i % 3 === 0 ? `rgba(217, 83, 56, ${alpha * 0.72})` : `rgba(180, 83, 9, ${alpha * 0.78})`)
          : (i % 3 === 0 ? `rgba(255, 255, 255, ${alpha * 0.85})` : `rgba(125, 211, 252, ${alpha * 0.85})`);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (reduceMotion) {
      drawFrame();
      return;
    }

    let timer = null;
    function tick() {
      const homeView = document.getElementById("view-home");
      const inPlayer = document.getElementById("view-player")?.classList.contains("active");
      const inMatch = document.getElementById("view-match")?.classList.contains("active");
      if (document.hidden || inPlayer || inMatch || !homeView?.classList.contains("active")) {
        timer = setTimeout(() => requestAnimationFrame(tick), 350);
        return;
      }
      const bw = canvas.parentElement?.clientWidth || 0;
      if (bw > 0 && Math.abs(bw - W) > 8) resize();
      drawFrame();
      timer = requestAnimationFrame(tick);
    }
    tick();
  }

  function initHeroAndFooterActions() {
    document.addEventListener("click", (e) => {
      const jumpBtn = e.target.closest("[data-jump-view]");
      if (jumpBtn) {
        const target = jumpBtn.dataset.jumpView;
        if (target && views[target]) {
          haptic("light");
          showView(target);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
        return;
      }
      const scrollBtn = e.target.closest("[data-jump-scroll]");
      if (scrollBtn) {
        const sel = scrollBtn.dataset.jumpScroll;
        const el = sel ? document.querySelector(sel) : null;
        if (el) {
          haptic("light");
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });

    ["btnFooterOpenShop", "btnFooterSocialShop"].forEach((id) => {
      document.getElementById(id)?.addEventListener("click", () => {
        haptic("light");
        if (typeof openStarsShop === "function") openStarsShop();
      });
    });
  }

  function initPricingPage() {
    const view = document.getElementById("view-pricing");
    if (!view) return;

    let billingMode = "monthly";
    const toggleWrap = view.querySelector(".pricing-toggle-wrap");
    const billingBtns = view.querySelectorAll(".pricing-billing-btn[data-billing]");
    const premierVal = document.getElementById("pricePremierVal");
    const premierPeriod = document.getElementById("pricePremierPeriod");
    const premierNote = document.getElementById("pricePremierNote");
    const vipVal = document.getElementById("priceVipVal");
    const vipPeriod = document.getElementById("priceVipPeriod");
    const vipNote = document.getElementById("priceVipNote");
    const vipCoinsLine = document.getElementById("priceVipCoinsLine");
    const saveBadge = document.getElementById("pricingSaveBadge");

    function renderBilling(mode) {
      billingMode = mode === "annual" ? "annual" : "monthly";
      const isAnnual = billingMode === "annual";
      toggleWrap?.classList.toggle("is-annual", isAnnual);
      billingBtns.forEach((btn) => {
        const active = btn.dataset.billing === billingMode;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });

      if (isAnnual) {
        if (premierVal) premierVal.textContent = "₹69";
        if (premierPeriod) premierPeriod.textContent = "/month";
        if (premierNote) premierNote.textContent = "Annual rate (Save 30%) • Opens ₹99 Premier pack";
        if (vipVal) vipVal.textContent = "₹199";
        if (vipPeriod) vipPeriod.textContent = "/month";
        if (vipNote) vipNote.textContent = "Annual High Roller • Opens 200,000 Coins Mega Pack (₹599)";
        if (vipCoinsLine) vipCoinsLine.textContent = "200,000 Vault Coins Mega Bundle";
        if (saveBadge) saveBadge.textContent = "30% Saved!";
      } else {
        if (premierVal) premierVal.textContent = "₹99";
        if (premierPeriod) premierPeriod.textContent = "/month";
        if (premierNote) premierNote.textContent = "Or 1 ⭐ Telegram Star trial inside mobile app";
        if (vipVal) vipVal.textContent = "₹299";
        if (vipPeriod) vipPeriod.textContent = "/pack";
        if (vipNote) vipNote.textContent = "Best value vault bundle — save up to 33%";
        if (vipCoinsLine) vipCoinsLine.textContent = "75,000 Vault Coins Instant Credit";
        if (saveBadge) saveBadge.textContent = "Save 30%";
      }
    }

    billingBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        haptic("light");
        renderBilling(btn.dataset.billing);
      });
    });

    function openStoreWithPack(packId, preferUpiTab) {
      haptic("light");
      if (typeof openStarsShop === "function") {
        openStarsShop();
      }
      if (preferUpiTab) {
        document.querySelector('.store-tab-btn[data-store-tab="upi"]')?.click();
      }
      if (packId) {
        setTimeout(() => {
          document.querySelector(`.upi-pack-pill[data-pack="${packId}"]`)?.click();
        }, 40);
      }
    }

    document.getElementById("btnPlanPremier")?.addEventListener("click", () => {
      const canUseStars = typeof canUseTelegramStarsInStore === "function" && canUseTelegramStarsInStore();
      openStoreWithPack("pack_inr_99", !canUseStars);
    });

    document.getElementById("btnPlanVip")?.addEventListener("click", () => {
      openStoreWithPack(billingMode === "annual" ? "pack_inr_599" : "pack_inr_299", true);
    });

    document.getElementById("btnPricingOpenStore")?.addEventListener("click", () => {
      openStoreWithPack("", false);
    });

    document.getElementById("btnOpenPricingFromStore")?.addEventListener("click", () => {
      haptic("light");
      if (typeof closeStarsShop === "function") closeStarsShop();
      showView("pricing");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    renderBilling("monthly");
  }

  initBackgroundCubesGrid();
  initHomeSparklesBeam();
  initHeroAndFooterActions();
  initPricingPage();
  initAceternity3DCards();
  initBubbleText();
  initProfileMascotStage();
  loadCustomGames();
  initAuth();

  if (window.lucide) {
    window.lucide.createIcons();
  }
})();
