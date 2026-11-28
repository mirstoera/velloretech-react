import { memo } from 'react';

/* Static markup converted 1:1 from the original HTML.
   It never re-renders on purpose: the original vanilla JS (lucide icons, mascot,
   dropdowns, carousel, ...) decorates this DOM after mount. */
function Cta() {
  return (
      <section className="section-cta">
        <div className="container">
          <div className="cta-box-card">
            <h2 className="cta-box-headline">
              Let's Build Something Great Together.
            </h2>
            {" "}
            <p className="cta-box-sub">
              {" Have a business challenge or a technology idea? Let's turn it into a practical digital solution. "}
            </p>
            {" "}
            <div className="cta-box-actions">
              <a href="#contact" className="btn btn-white">
                <i data-lucide="send" className="lucide-sm" aria-hidden="true"></i>
                {" Start Your Project Enquiry "}
              </a>
            </div>
          </div>
        </div>
      </section>
  );
}

export default memo(Cta);
