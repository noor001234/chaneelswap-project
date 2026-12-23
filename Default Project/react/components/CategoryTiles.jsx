/* CategoryTiles.jsx — browse by subscriber tier / monetization / age */
(function () {
  const { Icon } = window.chaneeelswapIcons;
  const D = window.chaneeelswapData;

  window.CS = window.CS || {};

  window.CS.CategoryTiles = function CategoryTiles(props) {
    const { onSelectCategory } = props;

    return (
      <section className="section band-muted" id="categories">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-title">Browse YouTube Channels for Sale by Category</h2>
              <p className="section-subtitle">Pick a starting point — every listing is fixed-price and escrow-protected.</p>
            </div>
          </div>

          <div className="category-grid">
            {D.categories.map((cat) => (
              <button key={cat.label} type="button" className="category-tile" onClick={() => onSelectCategory(cat)}>
                <span className="category-icon"><Icon name={cat.icon} size={22} /></span>
                <span>
                  <span className="category-title" style={{ display: "block" }}>{cat.label}</span>
                  <span className="category-desc" style={{ display: "block" }}>{cat.desc}</span>
                </span>
                <Icon name="arrowRight" size={18} className="category-arrow" />
              </button>
            ))}
          </div>
        </div>
      </section>
    );
  };
})();
