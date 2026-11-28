import { memo } from 'react';

/* Static markup converted 1:1 from the original HTML.
   It never re-renders on purpose: the original vanilla JS (lucide icons, mascot,
   dropdowns, carousel, ...) decorates this DOM after mount. */
function EnquiryHeader() {
  return (
      <header className="navbar scrolled">
        <div className="container nav-container">
          <a href="/" className="brand-logo" aria-label="VelloreTech Home">
            <img src="/logo.png" alt="" className="logo-img" />
            {" "}
            <span className="brand-text">
              <span className="brand-dark">
                Vellore
              </span>
              <span className="brand-blue">
                Tech
              </span>
            </span>
          </a>
          {" "}
          <div className="secondary-nav-actions" style={{display: "flex", alignItems: "center", gap: "12px"}}>
            <a href="/" className="btn-link" aria-label="Homepage" style={{fontSize: "0.88rem", display: "inline-flex", alignItems: "center", gap: "6px"}}>
              <i data-lucide="arrow-left" className="lucide-sm"></i>
              {" "}
              <span>
                Homepage
              </span>
            </a>
          </div>
        </div>
      </header>
  );
}

export default memo(EnquiryHeader);
