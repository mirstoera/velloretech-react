import { memo } from 'react';

/* Static markup converted 1:1 from the original HTML.
   It never re-renders on purpose: the original vanilla JS (lucide icons, mascot,
   dropdowns, carousel, ...) decorates this DOM after mount. */
function Contact() {
  return (
      <section className="section-contact" id="contact">
        <div className="container contact-layout-grid">
          <div className="contact-info-col">
            <span className="section-kicker">
              Get In Touch
            </span>
            {" "}
            <h3 className="section-headline">
              Let's Talk About Your Next Project.
            </h3>
            {" "}
            <p>
              {" Whether you need a specialized POS system, enterprise CRM, automated payroll engine, school ERP or a professional modern website, our engineering team is ready to consult. "}
            </p>
            {" "}
            <div className="contact-direct-points">
              <div className="direct-point-row">
                <i data-lucide="check-circle-2" className="lucide-sm"></i>
                {" "}
                <span>
                  Consultation with Senior Solutions Architect
                </span>
              </div>
              {" "}
              <div className="direct-point-row">
                <i data-lucide="check-circle-2" className="lucide-sm"></i>
                {" "}
                <span>
                  {"Comprehensive Requirement & Scope Analysis"}
                </span>
              </div>
              {" "}
              <div className="direct-point-row">
                <i data-lucide="check-circle-2" className="lucide-sm"></i>
                {" "}
                <span>
                  {"Detailed Project Blueprint & Fixed Quotation"}
                </span>
              </div>
            </div>
          </div>
          <div className="contact-form-sheet card-tilt-3d">
            <div className="form-notification-banner success" id="formSuccessBanner" role="alert"></div>
            {" "}
            <div className="form-notification-banner failure" id="formFailureBanner" role="alert"></div>
            {" "}
            <div style={{display: "flex", alignItems: "center", gap: "8px", fontSize: "0.85rem", color: "var(--color-text-secondary)", marginBottom: "20px"}}>
              <i data-lucide="shield-check" className="lucide-xs" style={{color: "#34C759"}}></i>
              {" "}
              <span>
                Priority Consultation Desk • 15-Minute Guaranteed Response Time
              </span>
            </div>
            {" "}
            <form id="projectEnquiryForm" noValidate>
              <div className="form-row-2col">
                <div className="form-field-group">
                  <label htmlFor="fullName" className="field-label">
                    Full Name *
                  </label>
                  {" "}
                  <input type="text" id="fullName" className="input-control" required />
                  {" "}
                  <div className="field-error-msg"></div>
                </div>
                {" "}
                <div className="form-field-group">
                  <label htmlFor="businessName" className="field-label">
                    Business Name *
                  </label>
                  {" "}
                  <input type="text" id="businessName" className="input-control" required />
                  {" "}
                  <div className="field-error-msg"></div>
                </div>
              </div>
              {" "}
              <div className="form-row-2col">
                <div className="form-field-group">
                  <label htmlFor="emailAddress" className="field-label">
                    Email Address *
                  </label>
                  {" "}
                  <input type="email" id="emailAddress" className="input-control" required />
                  {" "}
                  <div className="field-error-msg"></div>
                </div>
                {" "}
                <div className="form-field-group">
                  <label htmlFor="phoneNumber" className="field-label">
                    Phone Number *
                  </label>
                  {" "}
                  <input type="tel" id="phoneNumber" className="input-control" required />
                  {" "}
                  <div className="field-error-msg"></div>
                </div>
              </div>
              {" "}
              <div className="form-field-group">
                <label htmlFor="serviceInterested" className="field-label">
                  Service Interested In *
                </label>
                {" "}
                <select id="serviceInterested" className="select-control" required>
                  <option value="">
                    Select a service or product
                  </option>
                  <option value="NammaCRM">
                    NammaCRM
                  </option>
                  <option value="Billing Software">
                    Billing Software
                  </option>
                  <option value="Payroll Software">
                    Payroll Software
                  </option>
                  <option value="School Management System">
                    School Management System
                  </option>
                  <option value="Website Development">
                    Website Development
                  </option>
                  <option value="VelloreTech Interactive Flat Panel (IFP)">
                    VelloreTech Interactive Flat Panel (IFP)
                  </option>
                  <option value="VelloreTech AI">
                    VelloreTech AI
                  </option>
                  <option value="VelloreTech AI Classroom">
                    VelloreTech AI Classroom
                  </option>
                  <option value="VelloreTech K-12 Digital Content">
                    VelloreTech K-12 Digital Content
                  </option>
                  <option value="VelloreTech Digital Library">
                    VelloreTech Digital Library
                  </option>
                  <option value="VelloreTech AI Course">
                    VelloreTech AI Course
                  </option>
                  <option value="Other">
                    Other
                  </option>
                </select>
                {" "}
                <div className="field-error-msg"></div>
              </div>
              {" "}
              <div className="form-field-group">
                <label htmlFor="homeTimeline" className="field-label">
                  Expected Implementation Timeline
                </label>
                {" "}
                <select id="homeTimeline" className="select-control" defaultValue="This Month (Within 30 Days)">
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
              {" "}
              <div className="form-field-group">
                <label htmlFor="projectDescription" className="field-label">
                  Project Description *
                </label>
                {" "}
                <textarea id="projectDescription" rows="4" className="textarea-control" required></textarea>
                {" "}
                <div className="field-error-msg"></div>
              </div>
              {" "}
              <button type="submit" className="btn btn-primary" style={{width: "100%"}}>
                <i data-lucide="send" className="lucide-sm" aria-hidden="true"></i>
                {" Submit Enquiry "}
              </button>
            </form>
          </div>
        </div>
      </section>
  );
}

export default memo(Contact);
