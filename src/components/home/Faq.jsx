import { memo } from 'react';

/* Static markup converted 1:1 from the original HTML.
   It never re-renders on purpose: the original vanilla JS (lucide icons, mascot,
   dropdowns, carousel, ...) decorates this DOM after mount. */
function Faq() {
  return (
      <section className="faq-section">
        <div className="container">
          <div className="intro-header-block">
            <span className="section-kicker reveal-scale">
              <i data-lucide="help-circle" className="lucide-xs"></i>
              {" Clear Answers"}
            </span>
            {" "}
            <h2 className="section-headline reveal-text">
              Frequently Asked Questions
            </h2>
            {" "}
            <p className="body-lead reveal-line" style={{margin: "0 auto", overflow: "hidden"}}>
              <span style={{display: "block"}}>
                Everything you need to know about our software setup, pricing, and capabilities.
              </span>
            </p>
          </div>
          {" "}
          <div className="faq-list">
            <div className="faq-item-card open">
              <button className="faq-question-btn">
                <span>
                  Can VELLORETECH software work with my existing thermal printer and scanner?
                </span>
                {" "}
                <i data-lucide="chevron-down" className="faq-chevron lucide-sm"></i>
              </button>
              {" "}
              <div className="faq-answer-wrap">
                <div className="faq-answer-inner">
                  Yes, 100%! Our POS software supports all standard 2-inch and 3-inch thermal receipt printers (TVS, Epson, Posiflex, Citizen), USB/Bluetooth barcode scanners, and serial port electronic weighing scales. No expensive proprietary hardware needed.
                </div>
              </div>
            </div>
            {" "}
            <div className="faq-item-card">
              <button className="faq-question-btn">
                <span>
                  What happens if the internet goes down during peak hours?
                </span>
                {" "}
                <i data-lucide="chevron-down" className="faq-chevron lucide-sm"></i>
              </button>
              {" "}
              <div className="faq-answer-wrap">
                <div className="faq-answer-inner">
                  Our POS systems use an Offline-First architecture. All billing, receipt printing, and barcode searches continue functioning on your local machine even without internet. Data auto-synchronizes with the cloud dashboard when connectivity returns.
                </div>
              </div>
            </div>
            {" "}
            <div className="faq-item-card">
              <button className="faq-question-btn">
                <span>
                  How does the 1-Click WhatsApp Payslip feature work?
                </span>
                {" "}
                <i data-lucide="chevron-down" className="faq-chevron lucide-sm"></i>
              </button>
              {" "}
              <div className="faq-answer-wrap">
                <div className="faq-answer-inner">
                  At month-end, the HRMS computes total days worked from biometric logs, applies PF/ESI/TDS deductions, and generates branded PDF payslips. One click sends each employee their confidential payslip directly on their registered WhatsApp number.
                </div>
              </div>
            </div>
            {" "}
            <div className="faq-item-card">
              <button className="faq-question-btn">
                <span>
                  Do you build custom websites and e-commerce stores?
                </span>
                {" "}
                <i data-lucide="chevron-down" className="faq-chevron lucide-sm"></i>
              </button>
              {" "}
              <div className="faq-answer-wrap">
                <div className="faq-answer-inner">
                  Yes! VELLORETECH has a specialized web engineering wing. We design high-speed corporate websites, custom SaaS portals, and e-commerce stores with payment gateway integrations (Razorpay, PhonePe, Cashfree) tailored to your brand identity.
                </div>
              </div>
            </div>
            {" "}
            <div className="faq-item-card">
              <button className="faq-question-btn">
                <span>
                  Can I get an in-person software demo at my store?
                </span>
                {" "}
                <i data-lucide="chevron-down" className="faq-chevron lucide-sm"></i>
              </button>
              {" "}
              <div className="faq-answer-wrap">
                <div className="faq-answer-inner">
                  Yes, absolutely! We provide free on-site live demonstrations across Vellore, Ranipet, Tirupattur, and surrounding districts. Our deployment engineer will bring complete POS hardware (thermal printer, barcode scanner, weighing scale) directly to your counter, demonstrate billing speed in real time, and answer all your questions with zero obligation.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
  );
}

export default memo(Faq);
