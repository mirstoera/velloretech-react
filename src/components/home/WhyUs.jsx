import { memo } from 'react';

/* Static markup converted 1:1 from the original HTML.
   It never re-renders on purpose: the original vanilla JS (lucide icons, mascot,
   dropdowns, carousel, ...) decorates this DOM after mount. */
function WhyUs() {
  return (
      <section className="horizontal-scroll-section section-why" style={{minHeight: "100vh"}}>
        <div className="container" style={{paddingBottom: "30px"}}>
          <div className="intro-header-block" style={{textAlign: "left", marginBottom: "40px"}}>
            <span className="section-kicker reveal-scale">
              Core Principles
            </span>
            {" "}
            <h2 className="section-headline reveal-text">
              Technology Built Around Your Needs.
            </h2>
          </div>
        </div>
        {" "}
        <div className="horizontal-scroll-track">
          <div className="h-scroll-card card-tilt-3d">
            <div className="h-card-icon">
              <i data-lucide="briefcase" className="lucide-lg"></i>
            </div>
            {" "}
            <h3 className="h-card-title">
              Business-Focused Development
            </h3>
            {" "}
            <p className="h-card-desc">
              Every architecture decision aligns with your revenue, workflow efficiency, and commercial growth goals.
            </p>
          </div>
          {" "}
          <div className="h-scroll-card card-tilt-3d">
            <div className="h-card-icon">
              <i data-lucide="cpu" className="lucide-lg"></i>
            </div>
            {" "}
            <h3 className="h-card-title">
              Modern Technology
            </h3>
            {" "}
            <p className="h-card-desc">
              Built with state-of-the-art frameworks, clean APIs, resilient database layers and modern standards.
            </p>
          </div>
          {" "}
          <div className="h-scroll-card card-tilt-3d">
            <div className="h-card-icon">
              <i data-lucide="layout" className="lucide-lg"></i>
            </div>
            {" "}
            <h3 className="h-card-title">
              User-Friendly Design
            </h3>
            {" "}
            <p className="h-card-desc">
              Intuitive, minimal interfaces your team masters instantly with zero training friction.
            </p>
          </div>
          {" "}
          <div className="h-scroll-card card-tilt-3d">
            <div className="h-card-icon">
              <i data-lucide="shield-check" className="lucide-lg"></i>
            </div>
            {" "}
            <h3 className="h-card-title">
              Reliable Solutions
            </h3>
            {" "}
            <p className="h-card-desc">
              Rigorous testing, offline resilience, and fail-safe data storage keep operations protected.
            </p>
          </div>
          {" "}
          <div className="h-scroll-card card-tilt-3d">
            <div className="h-card-icon">
              <i data-lucide="server" className="lucide-lg"></i>
            </div>
            {" "}
            <h3 className="h-card-title">
              Scalable Architecture
            </h3>
            {" "}
            <p className="h-card-desc">
              Seamlessly expand from a single outlet to a hundred distributed enterprise branches.
            </p>
          </div>
          {" "}
          <div className="h-scroll-card card-tilt-3d">
            <div className="h-card-icon">
              <i data-lucide="headphones" className="lucide-lg"></i>
            </div>
            {" "}
            <h3 className="h-card-title">
              Dedicated Support
            </h3>
            {" "}
            <p className="h-card-desc">
              Direct technical assistance from the engineers who designed and deployed your system.
            </p>
          </div>
        </div>
      </section>
  );
}

export default memo(WhyUs);
