import { memo } from 'react';

/* Static markup converted 1:1 from the original HTML.
   It never re-renders on purpose: the original vanilla JS (lucide icons, mascot,
   dropdowns, carousel, ...) decorates this DOM after mount. */
function Navbar() {
  return (
      <header className="navbar" id="topNav">
        <div className="container nav-container">
          <a href="#hero" className="brand-logo" aria-label="VELLORETECH Home">
            <img src="/logo.png" alt="Velloretech logo" className="logo-img" />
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
          <nav aria-label="Primary Navigation">
            <ul className="nav-menu">
              <li>
                <a href="#hero" className="nav-menu-link">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="nav-menu-link">
                  About
                </a>
              </li>
              <li>
                <a href="#solutions" className="nav-menu-link">
                  Solutions
                </a>
              </li>
              <li>
                <a href="#product-list" className="nav-menu-link">
                  Products
                </a>
              </li>
              <li>
                <a href="#contact" className="nav-menu-link" style={{display: "inline-flex", alignItems: "center", gap: "6px"}}>
                  <i data-lucide="send" className="lucide-sm" aria-hidden="true"></i>
                  {" Enquiry"}
                </a>
              </li>
            </ul>
          </nav>
          {" "}
          <div className="nav-cta">
            <button className="mobile-toggle" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobileNavDrawer">
              <i data-lucide="menu" className="lucide-base"></i>
            </button>
          </div>
        </div>
      </header>
  );
}

export default memo(Navbar);
