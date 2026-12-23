/* ============================================================
   utils.js — Formatting, storage and small shared helpers
   ============================================================ */

window.chaneeelswapUtils = (function () {
  function formatCompact(n) {
    if (n >= 1000000) return (n / 1000000).toFixed(n % 1000000 === 0 ? 0 : 2).replace(/\.00$/, "") + "M";
    if (n >= 1000) return (n / 1000).toFixed(n % 1000 === 0 ? 0 : 2).replace(/\.00$/, "") + "k";
    return String(n);
  }

  function formatMoney(n) {
    return "$" + Number(n || 0).toLocaleString("en-US");
  }

  function safeRead(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function safeWrite(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  function initials(name) {
    return String(name || "?")
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0] || "")
      .join("")
      .toUpperCase();
  }

  function commission(price) {
    const rate = price >= 1000 ? 0.035 : 0.07;
    return Math.round(price * rate);
  }

  return { formatCompact, formatMoney, safeRead, safeWrite, initials, commission };
})();
