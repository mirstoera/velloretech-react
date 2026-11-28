import { memo } from 'react';

/* Static markup converted 1:1 from the original HTML.
   It never re-renders on purpose: the original vanilla JS (lucide icons, mascot,
   dropdowns, carousel, ...) decorates this DOM after mount. */
function Ticker() {
  return (
      <div className="ticker-strip">
        <div className="ticker-content">
          <span className="ticker-item">
            <i data-lucide="zap" className="lucide-sm"></i>
            {" Ultra-Fast 3-Second Billing"}
          </span>
          {" "}
          <span className="ticker-item">
            <i data-lucide="receipt" className="lucide-sm"></i>
            {" 100% GST & E-Invoicing Compliant"}
          </span>
          {" "}
          <span className="ticker-item">
            <i data-lucide="wifi-off" className="lucide-sm"></i>
            {" Works Seamlessly Offline"}
          </span>
          {" "}
          <span className="ticker-item">
            <i data-lucide="whatsapp" className="lucide-sm"></i>
            {" WhatsApp PDF Invoices"}
          </span>
          {" "}
          <span className="ticker-item">
            <i data-lucide="fingerprint" className="lucide-sm"></i>
            {" Biometric Hardware Integrated"}
          </span>
          {" "}
          <span className="ticker-item">
            <i data-lucide="shield-check" className="lucide-sm"></i>
            {" Bank-Grade Security"}
          </span>
          {" "}
          <span className="ticker-item">
            <i data-lucide="smartphone" className="lucide-sm"></i>
            {" Live Owner Mobile Dashboard"}
          </span>
          {" "}
          <span className="ticker-item">
            <i data-lucide="plug" className="lucide-sm"></i>
            {" Works with All Printers & Scanners"}
          </span>
          <span className="ticker-item">
            <i data-lucide="zap" className="lucide-sm"></i>
            {" Ultra-Fast 3-Second Billing"}
          </span>
          {" "}
          <span className="ticker-item">
            <i data-lucide="receipt" className="lucide-sm"></i>
            {" 100% GST & E-Invoicing Compliant"}
          </span>
          {" "}
          <span className="ticker-item">
            <i data-lucide="wifi-off" className="lucide-sm"></i>
            {" Works Seamlessly Offline"}
          </span>
          {" "}
          <span className="ticker-item">
            <i data-lucide="whatsapp" className="lucide-sm"></i>
            {" WhatsApp PDF Invoices"}
          </span>
          {" "}
          <span className="ticker-item">
            <i data-lucide="fingerprint" className="lucide-sm"></i>
            {" Biometric Hardware Integrated"}
          </span>
          {" "}
          <span className="ticker-item">
            <i data-lucide="shield-check" className="lucide-sm"></i>
            {" Bank-Grade Security"}
          </span>
          {" "}
          <span className="ticker-item">
            <i data-lucide="smartphone" className="lucide-sm"></i>
            {" Live Owner Mobile Dashboard"}
          </span>
          {" "}
          <span className="ticker-item">
            <i data-lucide="plug" className="lucide-sm"></i>
            {" Works with All Printers & Scanners"}
          </span>
        </div>
      </div>
  );
}

export default memo(Ticker);
