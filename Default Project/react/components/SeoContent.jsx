/* SeoContent.jsx — long-form informational blocks */
(function () {
  const D = window.chaneeelswapData;

  window.CS = window.CS || {};

  window.CS.SeoContent = function SeoContent() {
    return (
      <section className="section" id="about">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-title">About chaneeelswap</h2>
              <p className="section-subtitle">A simpler, safer way to buy and sell channels — everything you need to know before your first deal.</p>
            </div>
          </div>
          <div className="seo-grid">
            {D.seoBlocks.map((block) => (
              <div className="seo-block" key={block.title}>
                <h3>{block.title}</h3>
                <p>{block.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };
})();
