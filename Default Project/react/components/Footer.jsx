/* Footer.jsx — company info, links and legal row */
(function () {
  const { Icon } = window.chaneeelswapIcons;

  window.CS = window.CS || {};

  const COLS = [
    { title: "Marketplace", links: [["Channels", "#catalog"], ["Sell", "#how-it-works"], ["Services", "#categories"], ["Chats", "#faq"]] },
    { title: "Resources", links: [["How to buy", "#how-it-works"], ["FAQ", "#faq"], ["Reviews", "#reviews"], ["Compare", "#about"]] },
    { title: "Trust & Legal", links: [["Escrow", "#how-it-works"], ["Terms and conditions", "#about"], ["Privacy Policy", "#about"], ["Refund Policy", "#about"]] }
  ];

  window.CS.Footer = function Footer(props) {
    const { onOpenCart } = props;
    return (
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <a href="#top" className="brand">
                <span className="brand-mark"><window.CS.BrandLogo /></span>
                <span className="brand-text">
                  <span className="brand-name">Chaneel<span className="text-accent">swap</span></span>
                  <span className="brand-tag">Channel Marketplace</span>
                </span>
              </a>
              <div className="footer-company">
                <strong>Support &amp; Contact</strong><br />
                Questions about a channel, escrow transfer, or selling your own channel?<br />
                <a href="mailto:support@chaneelswap.com" style={{ color: "var(--primary-ink)", fontWeight: 600 }}>support@chaneelswap.com</a>
              </div>
              <button type="button" className="btn btn-outline btn-sm" style={{ marginTop: 14 }} onClick={onOpenCart}>
                <Icon name="cart" size={15} /> View Cart
              </button>
            </div>

            {COLS.map((col) => (
              <div className="footer-col" key={col.title}>
                <h4>{col.title}</h4>
                <ul>
                  {col.links.map(([label, href]) => (
                    <li key={label}><a href={href}>{label}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="footer-bottom">
            <span>Copyright © 2026 chaneeelswap.io. All Rights Reserved.</span>
            <div className="footer-legal" style={{ marginLeft: "auto" }}>
              <a href="#about">Terms and conditions</a>
              <a href="#about">Privacy Policy</a>
              <a href="#about">Refund Policy</a>
              <a href="#about">Cookie Settings</a>
            </div>
          </div>
        </div>
      </footer>
    );
  };
})();
