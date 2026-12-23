/* Header.jsx — top announcement, navigation, theme toggle, cart trigger */
(function () {
  const { Icon } = window.chaneeelswapIcons;
  const { useState } = React;

  window.CS = window.CS || {};

  const NAV = [
    { label: "Buy Channels", href: "#catalog" },
    { label: "Start Selling", href: "#how-it-works" },
    { label: "Buy Services", href: "#categories" },
    { label: "Chats & Deals", href: "#faq" },
    { label: "Tools", href: "#about" },
    { label: "MCN", href: "#about" }
  ];

  window.CS.Header = function Header(props) {
    const { cartCount, onOpenCart, onOpenAuth } = props;
    const [mobileOpen, setMobileOpen] = useState(false);
    const [theme, setTheme] = useState(window.chaneeelswapTheme.get());

    function handleTheme() {
      setTheme(window.chaneeelswapTheme.toggle());
    }

    return (
      <>
        <div className="announcement">
          <Icon name="shield" size={14} />
          <span>Escrow-protected channel transfers · <strong>10,000+ deals closed since 2021</strong></span>
        </div>

        <header className="site-header">
          <div className="container header-inner">
            <a href="#top" className="brand" aria-label="chaneeelswap home">
              <span className="brand-mark"><window.CS.BrandLogo /></span>
              <span className="brand-text">
                <span className="brand-name">Chaneel<span className="text-accent">swap</span></span>
                <span className="brand-tag">Channel Marketplace</span>
              </span>
            </a>

            <nav className="main-nav" aria-label="Main navigation">
              {NAV.map((item) => (
                <a key={item.label} href={item.href} className="nav-link">{item.label}</a>
              ))}
            </nav>

            <div className="header-actions">
              <button type="button" className="lang-pill icon-btn" title="Language: English">
                <Icon name="globe" size={16} /> EN
              </button>
              <button type="button" className="icon-btn" onClick={handleTheme} title="Toggle light / dark theme" aria-label="Toggle theme">
                <Icon name={theme === "dark" ? "sun" : "moon"} size={18} />
              </button>
              <button type="button" className="icon-btn cart-trigger" onClick={onOpenCart} title="Open cart" aria-label="Open cart">
                <Icon name="cart" size={19} />
                {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => onOpenAuth("login")}>Log In</button>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => onOpenAuth("signup")}>Sign Up</button>
              <button type="button" className="icon-btn mobile-menu-btn" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
                <Icon name={mobileOpen ? "x" : "menu"} size={20} />
              </button>
            </div>
          </div>

          {mobileOpen && (
            <nav className="mobile-nav" aria-label="Mobile navigation">
              {NAV.map((item) => (
                <a key={item.label} href={item.href} className="nav-link" onClick={() => setMobileOpen(false)}>{item.label}</a>
              ))}
              <div className="row" style={{ marginTop: 8 }}>
                <button type="button" className="btn btn-outline btn-sm" style={{ flex: 1 }} onClick={() => { setMobileOpen(false); onOpenAuth("login"); }}>Log In</button>
                <button type="button" className="btn btn-primary btn-sm" style={{ flex: 1 }} onClick={() => { setMobileOpen(false); onOpenAuth("signup"); }}>Sign Up</button>
              </div>
            </nav>
          )}
        </header>
      </>
    );
  };
})();
