/* Hero.jsx — headline, trust strip and live stat cards */
(function () {
  const { Icon } = window.chaneeelswapIcons;
  const { useEffect, useState } = React;
  const { formatCompact } = window.chaneeelswapUtils;

  window.CS = window.CS || {};

  function useCountUp(target, duration) {
    const [value, setValue] = useState(0);
    useEffect(function () {
      let frame;
      const start = performance.now();
      function tick(now) {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        setValue(Math.round(target * eased));
        if (p < 1) frame = requestAnimationFrame(tick);
      }
      frame = requestAnimationFrame(tick);
      return function () { cancelAnimationFrame(frame); };
    }, [target, duration]);
    return value;
  }

  window.CS.Hero = function Hero() {
    const channels = useCountUp(2300, 1400);
    const deals = useCountUp(10000, 1600);

    return (
      <section className="hero" id="top">
        <div className="container hero-grid">
          <div>
            <h1>
              <span>Buy a YouTube channel or account</span>
              <span>Start uploading in <em className="text-accent" style={{ fontStyle: "normal" }}>two hours</em></span>
            </h1>
            <p className="hero-subtitle">YouTube Channels and Accounts for Sale</p>
            <div className="hero-trust">
              <span><Icon name="check" size={15} /> Identity-verified sellers</span>
              <span><Icon name="check" size={15} /> Fixed prices, no auctions</span>
              <span><Icon name="check" size={15} /> Brand Account transfer</span>
            </div>
          </div>

          <div className="hero-stats">
            <div className="stat-card">
              <div className="stat-icon"><Icon name="bolt" size={19} /></div>
              <div>
                <div className="stat-value">{formatCompact(channels)}<span className="live-dot" /></div>
                <div className="stat-label">LIVE verified listed channels</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon"><Icon name="award" size={19} /></div>
              <div>
                <div className="stat-value">{formatCompact(deals)}+</div>
                <div className="stat-label">deals closed since 2021 by our team</div>
              </div>
            </div>
            <div className="stat-card wide">
              <div className="stat-icon small"><Icon name="shield" size={16} /></div>
              <div className="stat-label">Built-in escrow saves your money until full ownership</div>
            </div>
          </div>
        </div>
      </section>
    );
  };
})();
