import { memo } from 'react';
import { openLegal } from '../../data/legalStore';

/* Static markup converted 1:1 from the original HTML.
   It never re-renders on purpose: the original vanilla JS (lucide icons, mascot,
   dropdowns, carousel, ...) decorates this DOM after mount. */
function Footer() {
  return (
      <footer className="footer-wrapper">
        <div className="container">
          <div className="footer-top-grid">
            <div className="footer-brand-column">
              <div className="footer-brand-title">
                VELLORETECH
              </div>
              {" "}
              <div className="footer-tagline">
                {" Technology That Moves Your Business Forward. "}
              </div>
              {" "}
              <div style={{fontSize: "0.85rem", color: "#86868B", lineHeight: "1.6"}}>
                {" Engineering practical, intelligent software solutions and digital platforms for modern commerce. "}
              </div>
            </div>
            {" "}
            <div className="footer-nav-column">
              <div className="footer-column-heading">
                Navigation
              </div>
              {" "}
              <ul className="footer-nav-list">
                <li>
                  <a href="#hero">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about">
                    About
                  </a>
                </li>
                <li>
                  <a href="#solutions">
                    Solutions
                  </a>
                </li>
                <li>
                  <a href="#products">
                    Products
                  </a>
                </li>
              </ul>
            </div>
            {" "}
            <div className="footer-nav-column">
              <div className="footer-column-heading">
                Solutions
              </div>
              {" "}
              <ul className="footer-nav-list">
                <li>
                  <a href="#products">
                    CRM Software
                  </a>
                </li>
                <li>
                  <a href="#products">
                    Billing Software
                  </a>
                </li>
                <li>
                  <a href="#products">
                    Payroll Software
                  </a>
                </li>
                <li>
                  <a href="#products">
                    School Management System
                  </a>
                </li>
                <li>
                  <a href="#webdev">
                    Website Development
                  </a>
                </li>
              </ul>
            </div>
            {" "}
            <div className="footer-nav-column">
              <div className="footer-column-heading">
                Get Started
              </div>
              {" "}
              <ul className="footer-nav-list">
                <li>
                  <a href="#contact">
                    <i data-lucide="send" className="lucide-sm" aria-hidden="true"></i>
                    {" Enquiry & Consultation"}
                  </a>
                </li>
              </ul>
            </div>
          </div>
          {" "}
          <div className="footer-sub-bar" style={{display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "14px"}}>
            <div>
              {" © 2026 VELLORETECH. All rights reserved. "}
            </div>
            {" "}
            <div className="footer-legal-links" style={{display: "flex", gap: "18px", fontSize: "0.82rem", flexWrap: "wrap"}}>
              <a href="#legalModal" onClick={(e) => { e.preventDefault(); openLegal('privacy'); }} style={{color: "#86868B"}}>
                Privacy Policy
              </a>
              {" "}
              <a href="#legalModal" onClick={(e) => { e.preventDefault(); openLegal('terms'); }} style={{color: "#86868B"}}>
                Terms of Service
              </a>
              {" "}
              <a href="#legalModal" onClick={(e) => { e.preventDefault(); openLegal('security'); }} style={{color: "#86868B"}}>
                Security Standards
              </a>
            </div>
          </div>
        </div>
      </footer>
  );
}

export default memo(Footer);
