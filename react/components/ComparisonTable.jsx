/* ComparisonTable.jsx — "chaneeelswap vs Others" feature matrix */
(function () {
  const { Icon } = window.chaneeelswapIcons;
  const D = window.chaneeelswapData;

  window.CS = window.CS || {};

  function Mark({ yes, label }) {
    return (
      <span className="table-cell">
        <span className={"table-mark " + (yes ? "yes" : "no")}>
          <Icon name={yes ? "check" : "minus"} size={13} strokeWidth={2.6} />
        </span>
        {label}
      </span>
    );
  }

  window.CS.ComparisonTable = function ComparisonTable() {
    return (
      <section className="section band-muted">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-title">chaneeelswap vs Others</h2>
              <p className="section-subtitle">Here's what makes chaneeelswap different for YouTube channel and account transactions specifically.</p>
            </div>
          </div>

          <div className="table-wrap">
            <table className="compare-table">
              <thead>
                <tr>
                  <th>Feature</th>
                  <th className="brand-col">chaneeelswap</th>
                  <th>Other marketplaces</th>
                </tr>
              </thead>
              <tbody>
                {D.comparison.map((row) => (
                  <tr key={row.feature}>
                    <td>{row.feature}</td>
                    <td><Mark yes={row.oursCheck} label={row.ours} /></td>
                    <td><Mark yes={row.theirsCheck} label={row.theirs} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: 16, fontSize: 13.5, color: "var(--foreground-soft)" }}>
            General-purpose marketplaces cover every kind of asset — chaneeelswap is built exclusively for YouTube channel and account transactions, with escrow protection on every deal.
          </p>
        </div>
      </section>
    );
  };
})();
