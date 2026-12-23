/* ChannelModal.jsx — detailed channel preview with due-diligence checklist */
(function () {
  const { Icon } = window.chaneeelswapIcons;
  const { banner } = window.chaneeelswapArt;
  const { formatCompact, formatMoney } = window.chaneeelswapUtils;

  window.CS = window.CS || {};

  window.CS.ChannelModal = function ChannelModal(props) {
    const { channel, onClose, onAddToCart } = props;
    if (!channel) return null;

    const checks = [
      "Seller identity & ownership verified",
      "Analytics and traffic sources reviewed",
      "Copyright strikes & reused content checked",
      "Monetization status confirmed"
    ];

    return (
      <>
        <div className="backdrop" onClick={onClose} />
        <div className="modal" role="dialog" aria-modal="true" aria-label={channel.name + " details"}>
          <div className="modal-header">
            <h2>{channel.name}</h2>
            <span className="spacer" />
            <button type="button" className="icon-btn" onClick={onClose} aria-label="Close details"><Icon name="x" size={19} /></button>
          </div>
          <div className="modal-body">
            <img className="modal-cover" src={banner(channel)} alt={channel.name} />
            <div className="chips" style={{ marginBottom: 14 }}>
              {channel.instant && <span className="chip chip-blue"><Icon name="bolt" size={11} /> Instant buy</span>}
              <span className="chip">{channel.niche}</span>
              <span className={"chip " + (channel.monetized ? "chip-green" : "")}>{channel.monetized ? "Monetized" : "Non-monetized"}</span>
              <span className="chip">{channel.language} · {channel.country}</span>
              <span className="chip">{channel.ageYears} years old</span>
            </div>

            <div className="detail-grid">
              <div className="detail-stat"><span>Subscribers</span><strong>{formatCompact(channel.subscribers)}</strong></div>
              <div className="detail-stat"><span>Total views</span><strong>{formatCompact(channel.views)}</strong></div>
              <div className="detail-stat"><span>Videos</span><strong>{channel.videos}</strong></div>
              <div className="detail-stat"><span>Monthly revenue</span><strong>{channel.monthlyRevenue ? formatMoney(channel.monthlyRevenue) : "—"}</strong></div>
            </div>

            <h3 style={{ fontSize: 16, marginBottom: 10 }}>Due diligence report</h3>
            <ul style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 20 }}>
              {checks.map((text) => (
                <li key={text} className="row" style={{ fontSize: 13.5, color: "var(--foreground-soft)" }}>
                  <span className="table-mark yes"><Icon name="check" size={13} strokeWidth={2.6} /></span>
                  {text}
                </li>
              ))}
            </ul>

            <div className="row" style={{ justifyContent: "space-between", flexWrap: "wrap", gap: 12, paddingTop: 16, borderTop: "1px solid var(--border)" }}>
              <div>
                <div style={{ fontSize: 12, color: "var(--foreground-2)" }}>Fixed price · escrow protected</div>
                <div style={{ fontSize: 26, fontWeight: 800, color: "var(--foreground-strong)" }}>{formatMoney(channel.price)}</div>
              </div>
              <button type="button" className="btn btn-primary btn-lg" onClick={() => { onAddToCart(channel); onClose(); }}>
                <Icon name="cart" size={17} /> {channel.instant ? "Instant Buy" : "Buy"} {formatMoney(channel.price)}
              </button>
            </div>
          </div>
        </div>
      </>
    );
  };
})();
