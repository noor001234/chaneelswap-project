/* ChannelGrid.jsx — responsive grid with empty state */
(function () {
  window.CS = window.CS || {};

  window.CS.ChannelGrid = function ChannelGrid(props) {
    const { channels, favorites, onToggleFavorite, onAddToCart, onOpenDetail, onReset } = props;

    if (!channels.length) {
      return (
        <section className="container" style={{ paddingBottom: 40 }}>
          <div className="empty-state">
            <h3>No channels match your filters</h3>
            <p>Try widening your price range, niche, or subscriber criteria.</p>
            <button type="button" className="btn btn-primary" onClick={onReset}>Reset all filters</button>
          </div>
        </section>
      );
    }

    return (
      <section className="container" style={{ paddingBottom: 44 }}>
        <div className="channel-grid">
          {channels.map((channel) => (
            <window.CS.ChannelCard
              key={channel.id}
              channel={channel}
              isFavorite={favorites.includes(channel.id)}
              onToggleFavorite={onToggleFavorite}
              onAddToCart={onAddToCart}
              onOpenDetail={onOpenDetail}
            />
          ))}
        </div>
      </section>
    );
  };
})();
