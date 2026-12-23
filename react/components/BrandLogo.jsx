/* BrandLogo.jsx — custom Chaneelswap mark: bold capital "C" + play triangle */
(function () {
  window.CS = window.CS || {};

  window.CS.BrandLogo = function BrandLogo() {
    const id = React.useId().replace(/:/g, "");

    return (
      <svg width="36" height="36" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Chaneelswap logo">
        <defs>
          <linearGradient id={"bg" + id} x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38D9FF" />
            <stop offset="52%" stopColor="#135DFB" />
            <stop offset="100%" stopColor="#1733B8" />
          </linearGradient>
          <linearGradient id={"shine" + id} x1="8" y1="4" x2="36" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Rounded app tile */}
        <rect x="1" y="1" width="46" height="46" rx="14" fill={"url(#bg" + id + ")"} />
        <rect x="1" y="1" width="46" height="46" rx="14" fill={"url(#shine" + id + ")"} />
        <rect x="1.75" y="1.75" width="44.5" height="44.5" rx="13.25" stroke="#fff" strokeOpacity="0.28" strokeWidth="1.5" />

        {/* Bold capital C */}
        <path
          d="M32.2 15.9A11.5 11.5 0 1 0 32.2 32.1"
          stroke="#fff"
          strokeWidth="5.6"
          strokeLinecap="round"
        />

        {/* Play triangle inside the C */}
        <path d="M23.2 19.2L31.2 24L23.2 28.8V19.2Z" fill="#fff" />
      </svg>
    );
  };
})();
