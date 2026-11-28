import { memo } from 'react';

/* Static markup converted 1:1 from the original HTML.
   It never re-renders on purpose: the original vanilla JS (lucide icons, mascot,
   dropdowns, carousel, ...) decorates this DOM after mount. */
function Hero() {
  return (
      <section className="hero-section" id="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="hero-badge-pill">
              <span className="badge-dot"></span>
              {" "}
              <span>
                {"Next-Gen Enterprise Business OS & Engineering"}
              </span>
            </div>
            {" "}
            <h1 className="hero-title reveal-text">
              {" Technology That Moves Your Business Forward. "}
            </h1>
            {" "}
            <p className="body-lead reveal-line" style={{overflow: "hidden"}}>
              <span style={{display: "block"}}>
                We build intelligent software solutions that simplify operations, empower businesses and create opportunities for growth.
              </span>
            </p>
            {" "}
            <div className="hero-ctas reveal-scale">
              <a href="#solutions" className="btn btn-primary btn-magnetic" id="btnHeroSolutions">
                <i data-lucide="layers" className="lucide-sm"></i>
                {" Explore Our Solutions "}
              </a>
              {" "}
              <a href="#contact" className="btn btn-secondary btn-magnetic is-hidden" id="btnHeroDemo">
                <i data-lucide="send" className="lucide-sm" aria-hidden="true"></i>
                {" Request Free On-Site Demo "}
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <canvas id="threeHeroCanvas"></canvas>
            <div className="floating-pill-badge badge-invoice">
              <span className="badge-indicator-dot"></span>
              {" "}
              <span>
                Invoice generated
              </span>
            </div>
            {" "}
            <div className="floating-pill-badge badge-payslips">
              <span className="badge-indicator-dot"></span>
              {" "}
              <span>
                Payslips ready
              </span>
            </div>
            {" "}
            <div className="floating-pill-badge badge-leads">
              <span className="badge-indicator-dot"></span>
              {" "}
              <span>
                New lead assigned
              </span>
            </div>
          </div>
        </div>
      </section>
  );
}

export default memo(Hero);
