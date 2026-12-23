/* Filters.jsx — search, faceted filters, tabs and save-search action */
(function () {
  const { Icon } = window.chaneeelswapIcons;
  const D = window.chaneeelswapData;

  window.CS = window.CS || {};

  const TABS = [
    { id: "featured", label: "Featured", icon: "star" },
    { id: "instant", label: "Instant buy", icon: "bolt" },
    { id: "verified", label: "Verified", icon: "shield" },
    { id: "sellers", label: "Top sellers", icon: "award" }
  ];

  window.CS.Filters = function Filters(props) {
    const { filters, onChange, onReset, onSaveSearch, activeTab, onTab, resultCount } = props;

    function field(key, value) {
      onChange(Object.assign({}, filters, { [key]: value }));
    }

    return (
      <div id="catalog">
        <div className="container">
          <div className="filter-panel">
            <div className="filter-top">
              <div className="search-box">
                <Icon name="search" size={18} />
                <input
                  className="input"
                  type="search"
                  placeholder="Search by channel name, niche or handle..."
                  value={filters.query}
                  onChange={(e) => field("query", e.target.value)}
                  aria-label="Search channels"
                />
              </div>
              <button type="button" className="btn btn-secondary" onClick={onSaveSearch}>
                <Icon name="bookmark" size={16} /> Save Search
              </button>
            </div>

            <div className="filter-row">
              <label className="field">
                <span className="field-label">Price</span>
                <select className="select" value={filters.price} onChange={(e) => field("price", e.target.value)}>
                  <option value="All">Any price</option>
                  <option value="0-200">Under $200</option>
                  <option value="200-500">$200 – $500</option>
                  <option value="500-1000">$500 – $1,000</option>
                  <option value="1000+">$1,000+</option>
                </select>
              </label>

              <label className="field">
                <span className="field-label">Niche</span>
                <select className="select" value={filters.niche} onChange={(e) => field("niche", e.target.value)}>
                  {D.niches.map((n) => <option key={n} value={n}>{n === "All" ? "All niches" : n}</option>)}
                </select>
              </label>

              <label className="field">
                <span className="field-label">Language</span>
                <select className="select" value={filters.language} onChange={(e) => field("language", e.target.value)}>
                  {D.languages.map((l) => <option key={l} value={l}>{l === "All" ? "All languages" : l}</option>)}
                </select>
              </label>

              <label className="field">
                <span className="field-label">Country</span>
                <select className="select" value={filters.country} onChange={(e) => field("country", e.target.value)}>
                  {D.countries.map((c) => <option key={c} value={c}>{c === "All" ? "All countries" : c}</option>)}
                </select>
              </label>

              <label className="field">
                <span className="field-label">Monetization</span>
                <select className="select" value={filters.monetization} onChange={(e) => field("monetization", e.target.value)}>
                  {D.monetizations.map((m) => <option key={m} value={m}>{m === "All" ? "All statuses" : m}</option>)}
                </select>
              </label>
            </div>

            <div className="filter-footer">
              <div className="filter-footer-left">
                <span className="result-count"><strong>{resultCount}</strong> channels found</span>
                <button type="button" className="btn btn-ghost btn-sm" onClick={onReset}>
                  <Icon name="x" size={14} /> Reset Filters
                </button>
              </div>
              <div className="row" style={{ gap: 8 }}>
                <span className="field-label">Sort by</span>
                <select className="select" style={{ width: "auto", minHeight: 34, padding: "5px 10px" }} value={filters.sort} onChange={(e) => field("sort", e.target.value)}>
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: low to high</option>
                  <option value="price-desc">Price: high to low</option>
                  <option value="subs-desc">Subscribers: high to low</option>
                  <option value="age-desc">Oldest channel</option>
                </select>
              </div>
            </div>
          </div>

          <div className="tabs" role="tablist" aria-label="Channel collections">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={activeTab === t.id}
                className={"tab" + (activeTab === t.id ? " active" : "")}
                onClick={() => onTab(t.id)}
              >
                <Icon name={t.icon} size={15} /> {t.label}
              </button>
            ))}
          </div>

          <div className="section-head" style={{ marginBottom: 18 }}>
            <div>
              <h2 className="section-title">Featured YouTube channels</h2>
              <p className="section-subtitle">
                <strong style={{ color: "var(--primary-ink)" }}>Instant buy</strong> — get channel access within 5 minutes &nbsp;·&nbsp;
                <strong style={{ color: "var(--primary-ink)" }}>Verified</strong> — channels with a due diligence report by a chaneeelswap expert
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  };
})();
