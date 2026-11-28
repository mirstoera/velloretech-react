import { memo } from 'react';

/* Static markup converted 1:1 from the original HTML.
   It never re-renders on purpose: the original vanilla JS (lucide icons, mascot,
   dropdowns, carousel, ...) decorates this DOM after mount. */
function EnquiryMain() {
  return (
      <main className="enquiry-page-wrapper">
        <div className="container">
          <div style={{textAlign: "center", maxWidth: "780px", margin: "0 auto 46px"}}>
            <span className="section-kicker">
              Dedicated Solution Consultation
            </span>
            {" "}
            <h1 className="section-headline" style={{fontSize: "clamp(2.3rem, 4.2vw, 3.4rem)", marginBottom: "14px"}}>
              {" Connect With Our Engineering Team. "}
            </h1>
            {" "}
            <p className="body-lead" style={{margin: "0 auto"}}>
              {" Whether you need an on-site store demo across Vellore & Tamil Nadu, tailored enterprise billing, CRM architecture, or payroll automation, we can help you plan a practical roadmap. "}
            </p>
          </div>
          {" "}
          <div className="enquiry-grid">
            <div className="mascot-stage-box card-tilt-3d">
              <div className="mascot-speech-bubble" id="mascotBubble">
                {" \"Hello! I am Velly. Select your software requirements, and our senior engineers will prepare your personalized consultation!\" "}
              </div>
              {" "}
              <div className="mascot-canvas-container">
                <canvas id="enquiryMascotCanvas"></canvas>
              </div>
              {" "}
              <div style={{marginTop: "14px", paddingTop: "16px", borderTop: "1px solid rgba(0,0,0,0.06)", textAlign: "left"}}>
                <div style={{fontSize: "0.95rem", fontWeight: "800", color: "#1D1D1F", marginBottom: "6px"}}>
                  {" VELLORETECH "}
                </div>
                {" "}
                <div style={{fontSize: "0.82rem", color: "#1D1D1F", fontWeight: "600", display: "flex", alignItems: "center", gap: "6px"}}>
                  <i data-lucide="clock" className="lucide-sm" style={{color: "var(--color-text-secondary)"}}></i>
                  {" "}
                  <span>
                    Consultation: Mon – Sat: 9:00 AM – 7:30 PM
                  </span>
                </div>
              </div>
            </div>
            <div className="enquiry-form-card card-tilt-3d">
              <div style={{display: "flex", alignItems: "center", gap: "8px", fontSize: "0.85rem", color: "var(--color-text-secondary)", marginBottom: "20px"}}>
                <i data-lucide="shield-check" className="lucide-xs" style={{color: "#34C759"}}></i>
                {" "}
                <span>
                  Official Enquiry Desk • 100% Confidential with 15-Minute Engineering Response
                </span>
              </div>
              {" "}
              <form id="dedicatedEnquiryForm" noValidate>
                <div style={{marginBottom: "22px"}}>
                  <label className="field-label" style={{marginBottom: "10px", display: "block"}}>
                    1. Select Product / Solution of Interest *
                  </label>
                  {" "}
                  <div className="enquiry-pills-selector" id="servicePillsContainer">
                    <button type="button" className="enquiry-pill-opt active" data-service="Billing Software">
                      <i data-lucide="receipt" className="lucide-sm"></i>
                      {" Billing & POS Software "}
                    </button>
                    {" "}
                    <button type="button" className="enquiry-pill-opt" data-service="NammaCRM">
                      <i data-lucide="users" className="lucide-sm"></i>
                      {" NammaCRM Platform "}
                    </button>
                    {" "}
                    <button type="button" className="enquiry-pill-opt" data-service="Payroll Software">
                      <i data-lucide="file-text" className="lucide-sm"></i>
                      {" Payroll & Payslips "}
                    </button>
                    {" "}
                    <button type="button" className="enquiry-pill-opt" data-service="School Management System">
                      <i data-lucide="graduation-cap" className="lucide-sm"></i>
                      {" School ERP Suite "}
                    </button>
                    {" "}
                    <button type="button" className="enquiry-pill-opt" data-service="Website Development">
                      <i data-lucide="globe" className="lucide-sm"></i>
                      {" Custom Website / Portal "}
                    </button>
                    {" "}
                    <button type="button" className="enquiry-pill-opt" data-service="Complete Enterprise Suite">
                      <i data-lucide="layers" className="lucide-sm"></i>
                      {" Complete Enterprise Suite "}
                    </button>
                  </div>
                  {" "}
                  <input type="hidden" id="selectedServiceInput" name="product" value="Billing Software" />
                </div>
                <div style={{marginBottom: "22px"}}>
                  <label className="field-label" style={{marginBottom: "10px", display: "block"}}>
                    2. How Would You Like to Connect? *
                  </label>
                  {" "}
                  <div className="consultation-mode-grid">
                    <label className="consultation-mode-card active">
                      <input type="radio" name="consultationMode" value="Free On-Site Store Demo" defaultChecked />
                      {" "}
                      <div>
                        <div className="mode-info-title">
                          <i data-lucide="building-2" className="lucide-sm" style={{color: "var(--color-text-secondary)"}}></i>
                          {" Free On-Site Demo"}
                        </div>
                        {" "}
                        <div className="mode-info-desc">
                          Our engineer visits your store or office in Tamil Nadu with live demo hardware.
                        </div>
                      </div>
                    </label>
                    {" "}
                    <label className="consultation-mode-card">
                      <input type="radio" name="consultationMode" value="Instant WhatsApp Chat" />
                      {" "}
                      <div>
                        <div className="mode-info-title">
                          <i data-lucide="whatsapp" className="lucide-sm" style={{color: "var(--color-text-secondary)"}}></i>
                          {" WhatsApp Consultation"}
                        </div>
                        {" "}
                        <div className="mode-info-desc">
                          {"Direct 1-on-1 discussion with solutions architect over WhatsApp chat & PDF brochures."}
                        </div>
                      </div>
                    </label>
                    {" "}
                    <label className="consultation-mode-card">
                      <input type="radio" name="consultationMode" value="Live Google Meet Video Demo" />
                      {" "}
                      <div>
                        <div className="mode-info-title">
                          <i data-lucide="video" className="lucide-sm" style={{color: "var(--color-text-secondary)"}}></i>
                          {" Live Video Walkthrough"}
                        </div>
                        {" "}
                        <div className="mode-info-desc">
                          {"Interactive screen-share walkthrough via Google Meet with custom feature Q&A."}
                        </div>
                      </div>
                    </label>
                    {" "}
                    <label className="consultation-mode-card">
                      <input type="radio" name="consultationMode" value="Direct Phone Callback" />
                      {" "}
                      <div>
                        <div className="mode-info-title">
                          <i data-lucide="phone" className="lucide-sm" style={{color: "var(--color-text-secondary)"}}></i>
                          {" Direct Phone Call"}
                        </div>
                        {" "}
                        <div className="mode-info-desc">
                          Senior technology consultant calls you to discuss requirements and commercial terms.
                        </div>
                      </div>
                    </label>
                  </div>
                </div>
                <div className="form-row-2col" style={{marginBottom: "18px"}}>
                  <div className="form-field-group">
                    <label htmlFor="enqFullName" className="field-label">
                      Full Name *
                    </label>
                    {" "}
                    <input type="text" id="enqFullName" name="name" className="input-control" required />
                    {" "}
                    <div className="field-error-msg"></div>
                  </div>
                  {" "}
                  <div className="form-field-group">
                    <label htmlFor="enqBusinessName" className="field-label">
                      Business / Shop Name *
                    </label>
                    {" "}
                    <input type="text" id="enqBusinessName" name="business" className="input-control" required />
                    {" "}
                    <div className="field-error-msg"></div>
                  </div>
                </div>
                {" "}
                <div className="form-row-2col" style={{marginBottom: "18px"}}>
                  <div className="form-field-group">
                    <label htmlFor="enqPhone" className="field-label">
                      Phone / WhatsApp Number *
                    </label>
                    {" "}
                    <input type="tel" id="enqPhone" name="phone" className="input-control" required />
                    {" "}
                    <div className="field-error-msg"></div>
                  </div>
                  {" "}
                  <div className="form-field-group">
                    <label htmlFor="enqEmail" className="field-label">
                      Email Address *
                    </label>
                    {" "}
                    <input type="email" id="enqEmail" name="email" className="input-control" required />
                    {" "}
                    <div className="field-error-msg"></div>
                  </div>
                </div>
                {" "}
                <div className="form-row-2col" style={{marginBottom: "18px"}}>
                  <div className="form-field-group">
                    <label htmlFor="enqLocation" className="field-label">
                      City / Town in Tamil Nadu *
                    </label>
                    {" "}
                    <input type="text" id="enqLocation" name="city" className="input-control" required />
                    {" "}
                    <div className="field-error-msg"></div>
                  </div>
                  {" "}
                  <div className="form-field-group">
                    <label htmlFor="enqTimeline" className="field-label">
                      Expected Implementation Timeline
                    </label>
                    {" "}
                    <select id="enqTimeline" name="timeline" className="select-control" defaultValue="This Month (Within 30 Days)">
                      <option value="Urgent (Within 7 Days)">
                        Urgent (Within 7 Days)
                      </option>
                      <option value="This Month (Within 30 Days)">
                        This Month (Within 30 Days)
                      </option>
                      <option value="Next Quarter (1-3 Months)">
                        Next Quarter (1-3 Months)
                      </option>
                      <option value="Exploring Feasibility">
                        Exploring Feasibility
                      </option>
                    </select>
                  </div>
                </div>
                {" "}
                <div className="form-field-group" style={{marginBottom: "26px"}}>
                  <label htmlFor="enqMessage" className="field-label">
                    {"Project Scope & Key Business Requirements *"}
                  </label>
                  {" "}
                  <textarea id="enqMessage" name="requirements" rows="4" className="textarea-control" required></textarea>
                  {" "}
                  <div className="field-error-msg"></div>
                </div>
                <div style={{display: "flex", flexDirection: "column", gap: "12px"}}>
                  <button type="submit" className="btn btn-primary" id="btnSubmitEnquiry" style={{width: "100%", padding: "15px 24px", fontSize: "1.05rem", justifyContent: "center"}}>
                    <i data-lucide="send" className="lucide-md"></i>
                    {" Submit Enquiry "}
                  </button>
                </div>
                {" "}
                <div className="form-notification-banner failure" id="enquirySubmissionNotice" role="alert" tabIndex="-1"></div>
              </form>
            </div>
          </div>
        </div>
      </main>
  );
}

export default memo(EnquiryMain);
