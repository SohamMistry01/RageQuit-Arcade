/**
 * Shared RageQuit Arcade account & cross-device high-score sync module.
 * Works identically on the hub (/index.html) and inside game subfolders.
 * Gracefully degrades to localStorage-only when offline or opened via file://.
 */
(() => {
  "use strict";

  const GAME_STORAGE_KEYS = {
    flappy_bird: "flappy_bird_high_score_v1",
    cricket_sapiens: "cricket_sapiens_high_score_v1",
    mindstorm_math: "mindstorm_math_best_streak_v1",
    zombiescape: "zombiescape_best_score_v1",
    sharkwake: "sharkwake_max_unlocked_v1",
  };

  let currentUser = null;
  let currentScores = {};
  let syncPromise = null;

  function canUseApi() {
    return window.location.protocol === "http:" || window.location.protocol === "https:";
  }

  function safeReadInt(key) {
    try {
      const val = parseInt(window.localStorage.getItem(key) || "0", 10);
      return Number.isFinite(val) && val > 0 ? val : 0;
    } catch {
      return 0;
    }
  }

  function safeWriteInt(key, val) {
    try {
      window.localStorage.setItem(key, String(val));
    } catch {
      // Ignore blocked storage
    }
  }

  function safeRemove(key) {
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Ignore blocked storage
    }
  }

  function getLocalScores() {
    const out = {};
    for (const [gameId, storageKey] of Object.entries(GAME_STORAGE_KEYS)) {
      out[gameId] = safeReadInt(storageKey);
    }
    return out;
  }

  function applyRemoteScores(scores, replaceLocal = false) {
    if (!scores || typeof scores !== "object") return getLocalScores();
    for (const [gameId, storageKey] of Object.entries(GAME_STORAGE_KEYS)) {
      const remote = Math.max(0, parseInt(scores[gameId] || "0", 10) || 0);
      const local = safeReadInt(storageKey);
      const merged = replaceLocal ? remote : Math.max(local, remote);
      safeWriteInt(storageKey, merged);
    }
    return getLocalScores();
  }

  function emitChange() {
    window.dispatchEvent(
      new CustomEvent("rq-auth-change", {
        detail: { user: currentUser, scores: currentScores },
      })
    );
  }

  async function apiRequest(path, options = {}) {
    const res = await fetch(path, {
      credentials: "same-origin",
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
      ...options,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = new Error(data.error || `Request failed (${res.status})`);
      err.status = res.status;
      throw err;
    }
    return data;
  }

  async function submitScore(gameId, rawScore) {
    const score = Math.max(0, Math.floor(Number(rawScore) || 0));
    const key = GAME_STORAGE_KEYS[gameId];
    if (!key || score <= 0 || !canUseApi()) return null;

    if (!currentUser) {
      // Don't hit API while guest; localStorage already holds the score
      return null;
    }

    try {
      const data = await apiRequest("/api/scores", {
        method: "POST",
        body: JSON.stringify({ gameId, score }),
      });
      if (data && data.scores) {
        currentScores = data.scores;
        applyRemoteScores(data.scores, false);
        emitChange();
      }
      return data;
    } catch (err) {
      if (err.status === 401) {
        currentUser = null;
        emitChange();
      }
      return null;
    }
  }

  async function syncSession() {
    if (!canUseApi()) {
      return { user: null, scores: getLocalScores() };
    }
    if (syncPromise) return syncPromise;

    syncPromise = (async () => {
      try {
        const data = await apiRequest("/api/me", { method: "GET" });
        currentUser = data.user || null;
        if (currentUser) {
          currentScores = data.scores || {};
          // If the device has a higher local score than the server (e.g. offline play), push it up
          const local = getLocalScores();
          for (const [gameId, localBest] of Object.entries(local)) {
            const remoteBest = Number(currentScores[gameId] || 0);
            if (localBest > remoteBest) {
              await submitScore(gameId, localBest);
            }
          }
          applyRemoteScores(currentScores, false);
        }
        emitChange();
        return { user: currentUser, scores: getLocalScores() };
      } catch {
        // Offline / local static server without API routes
        return { user: currentUser, scores: getLocalScores() };
      } finally {
        syncPromise = null;
      }
    })();

    return syncPromise;
  }

  async function signup({ username, password, email }) {
    const localScores = getLocalScores();
    const data = await apiRequest("/api/signup", {
      method: "POST",
      body: JSON.stringify({ username, password, email, localScores }),
    });
    currentUser = data.user;
    currentScores = data.scores || {};
    applyRemoteScores(currentScores, true);
    emitChange();
    return data;
  }

  async function login({ username, password }) {
    const localScores = getLocalScores();
    const data = await apiRequest("/api/login", {
      method: "POST",
      body: JSON.stringify({ username, password, localScores }),
    });
    currentUser = data.user;
    currentScores = data.scores || {};
    applyRemoteScores(currentScores, true);
    emitChange();
    return data;
  }

  async function logout() {
    if (canUseApi()) {
      await apiRequest("/api/logout", { method: "POST" }).catch(() => {});
    }
    currentUser = null;
    currentScores = {};
    // Clear cached high scores on explicit logout so another player on this device won't merge them
    for (const storageKey of Object.values(GAME_STORAGE_KEYS)) {
      safeRemove(storageKey);
    }
    emitChange();
  }

  window.RageQuitArcade = {
    GAME_STORAGE_KEYS,
    getUser: () => currentUser,
    getScores: () => getLocalScores(),
    syncSession,
    signup,
    login,
    logout,
    submitScore,
  };
})();
