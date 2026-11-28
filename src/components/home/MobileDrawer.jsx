import { memo } from 'react';

/* Static markup converted 1:1 from the original HTML.
   It never re-renders on purpose: the original vanilla JS (lucide icons, mascot,
   dropdowns, carousel, ...) decorates this DOM after mount. */
function MobileDrawer() {
  return (
      <>
      <button className="mobile-nav-backdrop" type="button" aria-label="Close navigation menu" hidden></button>
      <nav className="mobile-nav-drawer" id="mobileNavDrawer" aria-label="Mobile navigation" aria-hidden="true" inert="">
        <a href="#hero" className="nav-menu-link">
          Home
        </a>
        {" "}
        <a href="#about" className="nav-menu-link">
          About
        </a>
        {" "}
        <a href="#solutions" className="nav-menu-link">
          Solutions
        </a>
        {" "}
        <a href="#product-list" className="nav-menu-link">
          Products
        </a>
        {" "}
        <a href="#contact" className="nav-menu-link" style={{display: "inline-flex", alignItems: "center", gap: "6px"}}>
          <i data-lucide="send" className="lucide-sm" aria-hidden="true"></i>
          {" Enquiry"}
        </a>
      </nav>
      </>
  );
}

export default memo(MobileDrawer);
