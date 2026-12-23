/* ============================================================
   artwork.js — Generates offline-safe SVG channel banners as
   data URIs so cards look polished without external images.
   ============================================================ */

window.chaneeelswapArt = (function () {
  const cache = {};

  function motifMarkup(motif) {
    if (motif === "rings") {
      return `<circle cx="560" cy="40" r="150" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="2"/>
              <circle cx="560" cy="40" r="105" fill="none" stroke="#fff" stroke-opacity=".14" stroke-width="2"/>
              <circle cx="560" cy="40" r="60" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="2"/>`;
    }
    if (motif === "grid") {
      return `<g stroke="#fff" stroke-opacity=".09" stroke-width="1">${[0, 1, 2, 3, 4, 5, 6, 7]
        .map((i) => `<line x1="${i * 90}" y1="0" x2="${i * 90}" y2="360"/>`)
        .join("")}${[0, 1, 2, 3]
        .map((i) => `<line x1="0" y1="${i * 90}" x2="640" y2="${i * 90}"/>`)
        .join("")}</g>`;
    }
    return `<path d="M0 250 Q160 170 320 240 T640 210 L640 360 L0 360 Z" fill="#fff" fill-opacity=".08"/>
            <path d="M0 300 Q160 220 320 290 T640 260 L640 360 L0 360 Z" fill="#fff" fill-opacity=".07"/>`;
  }

  function escapeXml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function banner(channel) {
    if (cache[channel.id]) return cache[channel.id];
    const [c1, c2, c3] = channel.palette || ["#135dfb", "#2952ff", "#0e1a3a"];
    const title = escapeXml(channel.name.slice(0, 26));
    const niche = escapeXml(channel.niche.toUpperCase());
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" width="640" height="360">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="55%" stop-color="${c2}"/>
          <stop offset="100%" stop-color="${c3}"/>
        </linearGradient>
        <radialGradient id="glow" cx="78%" cy="22%" r="60%">
          <stop offset="0%" stop-color="#fff" stop-opacity=".22"/>
          <stop offset="100%" stop-color="#fff" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="640" height="360" fill="url(#g)"/>
      <rect width="640" height="360" fill="url(#glow)"/>
      ${motifMarkup(channel.motif)}
      <rect x="34" y="34" width="128" height="28" rx="14" fill="#fff" fill-opacity=".18"/>
      <text x="98" y="53" text-anchor="middle" font-family="Roboto,Arial,sans-serif" font-size="12" font-weight="700" letter-spacing="1.2" fill="#fff">${niche}</text>
      <circle cx="64" cy="222" r="42" fill="#fff" fill-opacity=".16"/>
      <path d="M53 203 L84 222 L53 241 Z" fill="#fff"/>
      <text x="124" y="212" font-family="Roboto,Arial,sans-serif" font-size="30" font-weight="800" fill="#fff">${title}</text>
      <text x="124" y="240" font-family="Roboto,Arial,sans-serif" font-size="14" font-weight="500" fill="#fff" fill-opacity=".78">${escapeXml(channel.handle || "")}</text>
      <rect y="324" width="640" height="36" fill="#000" fill-opacity=".16"/>
    </svg>`;
    const uri = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    cache[channel.id] = uri;
    return uri;
  }

  return { banner };
})();
