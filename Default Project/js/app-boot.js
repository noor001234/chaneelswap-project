/* ============================================================
   app-boot.js — Applies saved theme and mounts the React app
   after all JSX component scripts have been compiled by Babel.
   ============================================================ */

(function () {
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
  }

  const saved = window.chaneeelswapUtils.safeRead("cs_theme", null);
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(saved || (prefersDark ? "dark" : "light"));

  window.chaneeelswapTheme = {
    get: function () {
      return document.documentElement.getAttribute("data-theme") || "light";
    },
    toggle: function () {
      const next = window.chaneeelswapTheme.get() === "dark" ? "light" : "dark";
      applyTheme(next);
      window.chaneeelswapUtils.safeWrite("cs_theme", next);
      return next;
    }
  };

  // Babel standalone compiles external .jsx files asynchronously after
  // DOMContentLoaded, so index.html calls chaneeelswapApp.mount once ready.
})();
