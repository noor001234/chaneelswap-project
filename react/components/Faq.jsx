/* Faq.jsx — accessible accordion */
(function () {
  const { Icon } = window.chaneeelswapIcons;
  const { useState } = React;
  const D = window.chaneeelswapData;

  window.CS = window.CS || {};

  window.CS.Faq = function Faq() {
    const [openIndex, setOpenIndex] = useState(0);

    return (
      <section className="section band-muted" id="faq">
        <div className="container">
          <div className="section-head" style={{ justifyContent: "center", textAlign: "center", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-subtitle">Stuck on something? We're here to help with all questions in one place.</p>
          </div>

          <div className="faq-list">
            {D.faqs.map((item, idx) => {
              const open = openIndex === idx;
              return (
                <div className={"faq-item" + (open ? " open" : "")} key={idx}>
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={open}
                    onClick={() => setOpenIndex(open ? -1 : idx)}
                  >
                    <span className="faq-num">{idx + 1}.</span>
                    <span>{item.q}</span>
                    <Icon name="chevronDown" size={18} className="faq-chevron" />
                  </button>
                  {open && <div className="faq-answer">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  };
})();
