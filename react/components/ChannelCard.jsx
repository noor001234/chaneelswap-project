/* ChannelCard.jsx — single channel listing card */
(function () {
  const { Icon } = window.chaneeelswapIcons;
  const { banner } = window.chaneeelswapArt;
  const { formatCompact, formatMoney } = window.chaneeelswapUtils;

  window.CS = window.CS || {};

  window.CS.ChannelCard = function ChannelCard(props) {
    const { channel, isFavorite, onToggleFavorite, onAddToCart, onOpenDetail } = props;
    const img = banner(channel);

    return (
      <article className="channel-card">
        <div className="card-media" onClick={() => onOpenDetail(channel)}>
          <img src={img} alt={channel.name + " YouTube channel preview — " + channel.niche + " niche — " + formatCompact(channel.subscribers) + " subscribers"} loading="lazy" />
          {channel.recommended && <span className="card-badge">Recommended</span>}
          {channel.verified && !channel.recommended && <span className="card-badge verified">Verified</span>}
          <button
            type="button"
            className={"card-fav" + (isFavorite ? " active" : "")}
            onClick={(e) => { e.stopPropagation(); onToggleFavorite(channel.id); }}
            title={isFavorite ? "Remove from favorites" : "Save to favorites"}
            aria-label={isFavorite ? "Remove from favorites" : "Save to favorites"}
          >
            <Icon name="heart" size={16} fill={isFavorite ? "currentColor" : "none"} />
          </button>
          <span className="card-play"><Icon name="play" size={18} fill="currentColor" /></span>
        </div>

        <div className="card-body">
          <h3 className="card-title" onClick={() => onOpenDetail(channel)} title={channel.name}>{channel.name}</h3>

          <div className="chips">
            {channel.instant && <span className="chip chip-blue"><Icon name="bolt" size={11} /> Instant</span>}
            <span className="chip">{channel.niche}</span>
            <span className={"chip " + (channel.monetized ? "chip-green" : "")}>
              {channel.monetized ? "Monetized" : "Non-monetized"}
            </span>
          </div>

          <div className="card-stats">
            <div>
              <div className="card-stat-label">Subs</div>
              <div className="card-stat-value">{formatCompact(channel.subscribers)}</div>
            </div>
            <div>
              <div className="card-stat-label">Lang</div>
              <div className="card-stat-value">{channel.language}</div>
            </div>
            <div>
              <div className="card-stat-label">$/mo</div>
              <div className="card-stat-value">{channel.monthlyRevenue || "—"}</div>
            </div>
          </div>

          <div className="card-footer">
            <div className="card-price-row">
              <span className="card-price">{formatMoney(channel.price)}</span>
              <span className="card-escrow"><Icon name="shield" size={12} /> Escrow</span>
            </div>
            <button
              type="button"
              className={"btn btn-block " + (channel.instant ? "btn-primary" : "btn-outline")}
              onClick={() => onAddToCart(channel)}
            >
              {channel.instant ? "Instant Buy" : "Buy"} {formatMoney(channel.price)}
            </button>
          </div>
        </div>
      </article>
    );
  };
})();
