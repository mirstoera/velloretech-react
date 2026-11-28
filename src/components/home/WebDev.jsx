import { memo } from 'react';

/* Static markup converted 1:1 from the original HTML.
   It never re-renders on purpose: the original vanilla JS (lucide icons, mascot,
   dropdowns, carousel, ...) decorates this DOM after mount. */
function WebDev() {
  return (
      <section className="section-webdev" id="webdev">
        <div className="container webdev-grid">
          <div className="webdev-info-col">
            <span className="section-kicker">
              Web Engineering
            </span>
            {" "}
            <h2 className="section-headline">
              Your Business Deserves a Powerful Digital Presence.
            </h2>
            {" "}
            <p className="body-lead">
              {" We design and develop modern, responsive and professional websites that help businesses establish their online presence. "}
            </p>
            {" "}
            <div className="webdev-card-types">
              <div className="webdev-type-box card-tilt-3d">
                <div className="webdev-type-title">
                  Business Websites
                </div>
                {" "}
                <div className="webdev-type-desc">
                  High-impact company websites built to present your services with authority.
                </div>
              </div>
              {" "}
              <div className="webdev-type-box card-tilt-3d">
                <div className="webdev-type-title">
                  Corporate Websites
                </div>
                {" "}
                <div className="webdev-type-desc">
                  Sophisticated digital infrastructure for large enterprises and institutions.
                </div>
              </div>
              {" "}
              <div className="webdev-type-box card-tilt-3d">
                <div className="webdev-type-title">
                  E-commerce Websites
                </div>
                {" "}
                <div className="webdev-type-desc">
                  Fast, secure online stores with integrated payment gateways and inventory.
                </div>
              </div>
              {" "}
              <div className="webdev-type-box card-tilt-3d">
                <div className="webdev-type-title">
                  Custom Websites
                </div>
                {" "}
                <div className="webdev-type-desc">
                  Tailored web platforms with custom interactive workflows and API integrations.
                </div>
              </div>
            </div>
            {" "}
            <a href="#contact" data-service="Website%20Development" className="btn btn-primary">
              <i data-lucide="send" className="lucide-sm" aria-hidden="true"></i>
              {" Enquire For Custom Web Platform"}
            </a>
          </div>
        </div>
      </section>
  );
}

export default memo(WebDev);
