/* CartDrawer.jsx — premium cart + escrow checkout simulation */
(function () {
  const { Icon } = window.chaneeelswapIcons;
  const { banner } = window.chaneeelswapArt;
  const { formatMoney, commission } = window.chaneeelswapUtils;
  const { useEffect, useState } = React;

  window.CS = window.CS || {};

  window.CS.CartDrawer = function CartDrawer(props) {
    const { open, items, onClose, onRemove, onClear, onOrderComplete } = props;
    const [done, setDone] = useState(false);

    useEffect(function () {
      if (open) setDone(false);
    }, [open]);

    if (!open) return null;

    const subtotal = items.reduce((sum, c) => sum + c.price, 0);
    const protection = items.reduce((sum, c) => sum + commission(c.price), 0);

    function checkout() {
      setDone(true);
      onClear();
      onOrderComplete();
    }

    return (
      <>
        <div className="backdrop" onClick={onClose} />
        <aside className="drawer" role="dialog" aria-modal="true" aria-label="Shopping cart">
          <div className="drawer-header">
            <Icon name="cart" size={20} />
            <h2>Your Cart {items.length > 0 && `(${items.length})`}</h2>
            <span className="spacer" />
            <button type="button" className="icon-btn" onClick={onClose} aria-label="Close cart"><Icon name="x" size={19} /></button>
          </div>

          <div className="drawer-body">
            {done ? (
              <div className="checkout-success">
                <div className="success-icon"><Icon name="check" size={32} strokeWidth={2.6} /></div>
                <h3 style={{ marginBottom: 8 }}>Order reserved in escrow</h3>
                <p style={{ color: "var(--foreground-soft)", fontSize: 14, lineHeight: 1.6 }}>
                  Your transfer agent will contact the seller and guide you through the Google Brand Account invitation.
                  Funds are released only after you confirm full ownership.
                </p>
                <button type="button" className="btn btn-primary" style={{ marginTop: 20 }} onClick={() => { setDone(false); onClose(); }}>
                  Continue browsing
                </button>
              </div>
            ) : items.length === 0 ? (
              <div className="empty-state" style={{ padding: "44px 16px" }}>
                <Icon name="cart" size={34} />
                <h3 style={{ marginTop: 12 }}>Your cart is empty</h3>
                <p>Browse verified YouTube channels and add one to get started.</p>
                <button type="button" className="btn btn-primary" onClick={onClose}>Explore channels</button>
              </div>
            ) : (
              <>
                <div className="escrow-banner">
                  <Icon name="shield" size={18} />
                  <div><strong>Built-in escrow protection.</strong> Your money is held until the channel is fully transferred to your Google account.</div>
                </div>

                {items.map((c) => (
                  <div className="cart-item" key={c.id}>
                    <img src={banner(c)} alt={c.name} />
                    <div className="cart-item-info">
                      <div className="cart-item-title">{c.name}</div>
                      <div className="cart-item-meta">
                        {c.niche} · {c.monetized ? "Monetized" : "Non-monetized"} · {c.instant ? "Instant delivery" : "Standard transfer"}
                      </div>
                      <div className="cart-item-price">{formatMoney(c.price)}</div>
                    </div>
                    <button type="button" className="icon-btn" onClick={() => onRemove(c.id)} title="Remove item" aria-label="Remove item">
                      <Icon name="trash" size={16} />
                    </button>
                  </div>
                ))}
              </>
            )}
          </div>

          {!done && items.length > 0 && (
            <div className="drawer-footer">
              <div className="summary-line"><span>Channel subtotal</span><strong>{formatMoney(subtotal)}</strong></div>
              <div className="summary-line"><span>Escrow &amp; buyer protection</span><strong>{formatMoney(protection)}</strong></div>
              <div className="summary-line"><span>Transfer</span><strong style={{ color: "var(--success-ink)" }}>Included</strong></div>
              <div className="summary-line total"><span>Total</span><span>{formatMoney(subtotal + protection)}</span></div>
              <button type="button" className="btn btn-primary btn-lg btn-block" onClick={checkout}>
                <Icon name="shield" size={17} /> Pay securely with Escrow
              </button>
              <p style={{ fontSize: 11.5, color: "var(--foreground-2)", textAlign: "center", marginTop: 10 }}>
                Demo checkout — no real payment is processed.
              </p>
            </div>
          )}
        </aside>
      </>
    );
  };
})();
