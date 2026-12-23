/* Reviews.jsx — Trustpilot-style rating bar and review cards */
(function () {
  const { Icon } = window.chaneeelswapIcons;
  const D = window.chaneeelswapData;
  const { initials } = window.chaneeelswapUtils;

  window.CS = window.CS || {};

  window.CS.Reviews = function Reviews() {
    return (
      <section className="section">
        <div className="container">
          <div className="section-head" style={{ justifyContent: "center", textAlign: "center", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <h2 className="section-title">Hundreds of entrepreneurs already bought channels at chaneeelswap</h2>
            <p className="section-subtitle">Thanks for trust! Here are some of their reviews.</p>
          </div>

          <div className="trustpilot-bar">
            <span className="trustpilot-name">Trustpilot</span>
            <span className="stars" aria-label="5 out of 5 stars">
              {[0, 1, 2, 3, 4].map((i) => <Icon key={i} name="star" size={22} fill="currentColor" strokeWidth={0} />)}
            </span>
            <span style={{ fontSize: 13, color: "var(--caption-ink)" }}><strong>4.8 / 5</strong> based on verified deals</span>
          </div>

          <div className="review-grid">
            {D.reviews.map((r, i) => (
              <article className="review-card" key={i}>
                <div className="review-head">
                  <span className="review-avatar">{initials(r.name)}</span>
                  <div>
                    <div className="review-author">{r.name}</div>
                    <div className="review-meta">{r.meta}</div>
                  </div>
                  <span className="stars" style={{ marginLeft: "auto" }}>
                    {[0, 1, 2, 3, 4].map((s) => <Icon key={s} name="star" size={13} fill="currentColor" strokeWidth={0} />)}
                  </span>
                </div>
                <p className="review-text">“{r.text}”</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  };
})();
