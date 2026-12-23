/* HowItWorks.jsx — blue callout banner + 3-step transfer timeline */
(function () {
  const { Icon } = window.chaneeelswapIcons;
  const D = window.chaneeelswapData;

  window.CS = window.CS || {};

  window.CS.HowItWorks = function HowItWorks(props) {
    const { onExplore } = props;

    return (
      <section className="section" id="how-it-works">
        <div className="container">
          <div className="section-head" style={{ justifyContent: "center", textAlign: "center", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <h2 className="section-title">How to Buy a YouTube Channel?</h2>
            <p className="section-subtitle">Buy a YouTube channel in 3 simple steps — with escrow protection and full support</p>
          </div>

          <div className="steps-layout">
            <div className="steps-banner">
              <h3>Your channel, fully transferred</h3>
              <p>
                Every deal is guided by a real transfer agent. Your payment is held in escrow until
                the channel is moved to your own Google Brand Account and you confirm ownership.
              </p>
              <button type="button" className="btn" onClick={onExplore}>
                Browse channels <Icon name="arrowRight" size={16} />
              </button>
            </div>

            <div className="steps-timeline">
              {D.steps.map((step, i) => (
                <div className="step-item" key={i}>
                  <span className="step-dot" />
                  <span className="step-icon"><Icon name={step.icon} size={28} /></span>
                  <p className="step-text">
                    {step.title} <strong>{step.highlight}</strong>{step.tail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  };
})();
