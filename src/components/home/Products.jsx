import { memo } from 'react';

/* Static markup converted 1:1 from the original HTML.
   It never re-renders on purpose: the original vanilla JS (lucide icons, mascot,
   dropdowns, carousel, ...) decorates this DOM after mount. */
function Products() {
  return (
      <section className="section-products" id="products">
        <div className="container">
          <div className="products-headline-wrapper" id="solutions">
            <span className="section-kicker">
              Software Portfolio
            </span>
            {" "}
            <h2 className="section-headline">
              Powerful Software. Designed for Real Businesses.
            </h2>
            {" "}
            <p className="body-lead" style={{margin: "0 auto"}}>
              {" Engineered with precision. Explore our purpose-built business suites designed to eliminate friction across sales, point-of-sale, payroll, and academic management. "}
            </p>
          </div>
          <article className="product-showcase-item card-tilt-3d" id="product-list">
            <div className="product-grid-layout">
              <div className="product-info-col">
                <span className="product-code-tag">
                  PRODUCT 01
                </span>
                {" "}
                <h3 className="product-item-title">
                  NammaCRM
                </h3>
                {" "}
                <p className="product-item-desc">
                  {" A comprehensive customer relationship management platform designed to help businesses manage customers, sales activities, employees, teams and business operations. "}
                </p>
                {" "}
                <ul className="product-features-checklist">
                  <li>
                    <i data-lucide="check-circle-2" className="lucide-sm"></i>
                    {" Customer Management"}
                  </li>
                  <li>
                    <i data-lucide="check-circle-2" className="lucide-sm"></i>
                    {" Lead Management"}
                  </li>
                  <li>
                    <i data-lucide="check-circle-2" className="lucide-sm"></i>
                    {" Sales Tracking"}
                  </li>
                  <li>
                    <i data-lucide="check-circle-2" className="lucide-sm"></i>
                    {" Employee Management"}
                  </li>
                  <li>
                    <i data-lucide="check-circle-2" className="lucide-sm"></i>
                    {" Team Management"}
                  </li>
                  <li>
                    <i data-lucide="check-circle-2" className="lucide-sm"></i>
                    {" Performance Monitoring"}
                  </li>
                </ul>
                {" "}
                <div style={{display: "flex", gap: "16px", alignItems: "center", flexWrap: "wrap"}}>
                  <a href="#contact" data-service="NammaCRM" className="btn btn-primary btn-sm">
                    <i data-lucide="send" className="lucide-sm" aria-hidden="true"></i>
                    {" Enquire About NammaCRM"}
                  </a>
                  {" "}
                  <a href="#contact" data-service="NammaCRM" className="btn-link is-hidden">
                    <i data-lucide="send" className="lucide-sm" aria-hidden="true"></i>
                    {" Request Live Walkthrough "}
                  </a>
                </div>
              </div>
              <div className="product-mockup-col">
                <div className="mockup-window-frame">
                  <div className="window-chrome-bar">
                    <div className="window-control-dots">
                      <span className="control-dot dot-close"></span>
                      {" "}
                      <span className="control-dot dot-min"></span>
                      {" "}
                      <span className="control-dot dot-max"></span>
                    </div>
                    {" "}
                    <div className="window-title-tab">
                      NammaCRM Enterprise — Pipeline Overview
                    </div>
                    {" "}
                    <div style={{fontSize: "0.75rem", color: "#86868B"}}>
                      Live Sync
                    </div>
                  </div>
                  {" "}
                  <div className="window-content-canvas">
                    <div className="mockup-metrics-grid">
                      <div style={{background: "#FFFFFF", border: "1px solid rgba(0,0,0,0.06)", padding: "14px", borderRadius: "12px"}}>
                        <div style={{fontSize: "0.72rem", color: "#86868B", textTransform: "uppercase"}}>
                          Active Pipeline
                        </div>
                        {" "}
                        <div style={{fontSize: "1.25rem", fontWeight: "800", color: "#1D1D1F", marginTop: "4px"}}>
                          ₹28.4 Lakhs
                        </div>
                      </div>
                      {" "}
                      <div style={{background: "#FFFFFF", border: "1px solid rgba(0,0,0,0.06)", padding: "14px", borderRadius: "12px"}}>
                        <div style={{fontSize: "0.72rem", color: "#86868B", textTransform: "uppercase"}}>
                          Converted Leads
                        </div>
                        {" "}
                        <div style={{fontSize: "1.25rem", fontWeight: "800", color: "#007AFF", marginTop: "4px"}}>
                          184 Deals
                        </div>
                      </div>
                      {" "}
                      <div style={{background: "#FFFFFF", border: "1px solid rgba(0,0,0,0.06)", padding: "14px", borderRadius: "12px"}}>
                        <div style={{fontSize: "0.72rem", color: "#86868B", textTransform: "uppercase"}}>
                          Team Efficiency
                        </div>
                        {" "}
                        <div style={{fontSize: "1.25rem", fontWeight: "800", color: "#34C759", marginTop: "4px"}}>
                          96.8%
                        </div>
                      </div>
                    </div>
                    <div className="mockup-kanban-grid">
                      <div style={{background: "#FFFFFF", border: "1px solid rgba(0,0,0,0.06)", borderRadius: "10px", padding: "12px"}}>
                        <div style={{fontSize: "0.78rem", fontWeight: "700", color: "#1D1D1F", marginBottom: "8px"}}>
                          New Inquiries (12)
                        </div>
                        {" "}
                        <div style={{background: "#F5F5F7", borderRadius: "6px", padding: "8px", marginBottom: "6px", fontSize: "0.75rem"}}>
                          <strong>
                            Apex Global Logistics
                          </strong>
                          {" "}
                          <div style={{color: "#86868B"}}>
                            Value: ₹4.2L • Enterprise ERP
                          </div>
                        </div>
                        {" "}
                        <div style={{background: "#F5F5F7", borderRadius: "6px", padding: "8px", fontSize: "0.75rem"}}>
                          <strong>
                            Skyline Infra Projects
                          </strong>
                          {" "}
                          <div style={{color: "#86868B"}}>
                            Value: ₹1.8L • Billing Suite
                          </div>
                        </div>
                      </div>
                      {" "}
                      <div style={{background: "#FFFFFF", border: "1px solid rgba(0,0,0,0.06)", borderRadius: "10px", padding: "12px"}}>
                        <div style={{fontSize: "0.78rem", fontWeight: "700", color: "#007AFF", marginBottom: "8px"}}>
                          Proposal Sent (7)
                        </div>
                        {" "}
                        <div style={{background: "#F5F5F7", borderRadius: "6px", padding: "8px", marginBottom: "6px", fontSize: "0.75rem"}}>
                          <strong>
                            Metropolis Healthcare
                          </strong>
                          {" "}
                          <div style={{color: "#86868B"}}>
                            Value: ₹6.5L • Multi-branch
                          </div>
                        </div>
                        {" "}
                        <div style={{background: "#F5F5F7", borderRadius: "6px", padding: "8px", fontSize: "0.75rem"}}>
                          <strong>
                            Vellore Silk House
                          </strong>
                          {" "}
                          <div style={{color: "#86868B"}}>
                            Value: ₹2.4L • Textile Matrix
                          </div>
                        </div>
                      </div>
                      {" "}
                      <div style={{background: "#FFFFFF", border: "1px solid rgba(0,0,0,0.06)", borderRadius: "10px", padding: "12px"}}>
                        <div style={{fontSize: "0.78rem", fontWeight: "700", color: "#34C759", marginBottom: "8px"}}>
                          {"Won & Deployed (24)"}
                        </div>
                        {" "}
                        <div style={{background: "#F5F5F7", borderRadius: "6px", padding: "8px", fontSize: "0.75rem"}}>
                          <strong>
                            Cambridge Academy
                          </strong>
                          {" "}
                          <div style={{color: "#34C759", fontWeight: "700"}}>
                            Active Subscription
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>
          <article className="product-showcase-item card-tilt-3d">
            <div className="product-grid-layout product-grid-reverse">
              <div className="product-info-col">
                <span className="product-code-tag">
                  PRODUCT 02
                </span>
                {" "}
                <h3 className="product-item-title">
                  Billing Solutions for Every Business.
                </h3>
                {" "}
                <p className="product-item-desc">
                  {" Smart billing and point-of-sale solutions designed for different business industries. Fast, reliable, and compliant with modern accounting standards. "}
                </p>
                <div className="industry-tab-selector" role="tablist">
                  <button className="industry-tab-chip active" data-industry="textile" role="tab">
                    Textile
                  </button>
                  {" "}
                  <button className="industry-tab-chip" data-industry="restaurant" role="tab">
                    Restaurant
                  </button>
                  {" "}
                  <button className="industry-tab-chip" data-industry="bakery" role="tab">
                    Bakery
                  </button>
                  {" "}
                  <button className="industry-tab-chip" data-industry="retail" role="tab">
                    Retail
                  </button>
                  {" "}
                  <button className="industry-tab-chip" data-industry="supermarket" role="tab">
                    Supermarket
                  </button>
                  {" "}
                  <button className="industry-tab-chip" data-industry="general" role="tab">
                    General Business
                  </button>
                </div>
                {" "}
                <ul className="product-features-checklist">
                  <li>
                    <i data-lucide="check-circle-2" className="lucide-sm"></i>
                    {" Fast Billing"}
                  </li>
                  <li>
                    <i data-lucide="check-circle-2" className="lucide-sm"></i>
                    {" Inventory Management"}
                  </li>
                  <li>
                    <i data-lucide="check-circle-2" className="lucide-sm"></i>
                    {" Product Management"}
                  </li>
                  <li>
                    <i data-lucide="check-circle-2" className="lucide-sm"></i>
                    {" Sales Reports"}
                  </li>
                  <li>
                    <i data-lucide="check-circle-2" className="lucide-sm"></i>
                    {" Customer Management"}
                  </li>
                  <li>
                    <i data-lucide="check-circle-2" className="lucide-sm"></i>
                    {" Invoice Generation"}
                  </li>
                </ul>
                {" "}
                <div style={{display: "flex", gap: "16px", alignItems: "center", flexWrap: "wrap"}}>
                  <a href="#contact" data-service="Billing%20Software" className="btn btn-primary btn-sm">
                    <i data-lucide="send" className="lucide-sm" aria-hidden="true"></i>
                    {" Enquire About Billing POS"}
                  </a>
                  {" "}
                  <a href="#contact" data-service="Billing%20Software" className="btn-link is-hidden">
                    <i data-lucide="send" className="lucide-sm" aria-hidden="true"></i>
                    {" Book Live Demo "}
                  </a>
                </div>
              </div>
              <div className="product-mockup-col">
                <div className="mockup-window-frame">
                  <div className="window-chrome-bar">
                    <div className="window-control-dots">
                      <span className="control-dot dot-close"></span>
                      {" "}
                      <span className="control-dot dot-min"></span>
                      {" "}
                      <span className="control-dot dot-max"></span>
                    </div>
                    {" "}
                    <div className="window-title-tab" id="posBadgeTag">
                      {"TEXTILE & GARMENTS POS"}
                    </div>
                    {" "}
                    <div style={{fontSize: "0.75rem", color: "#34C759", fontWeight: "600", display: "flex", alignItems: "center", gap: "5px"}}>
                      <i data-lucide="circle-dot" className="lucide-xs"></i>
                      {" POS Terminal 01 (Online) "}
                    </div>
                  </div>
                  {" "}
                  <div className="window-content-canvas">
                    <div style={{display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px"}}>
                      <div>
                        <div id="posIndustryTitle" style={{fontSize: "1rem", fontWeight: "800", color: "#1D1D1F"}}>
                          {" Barcode & Multi-Attribute Matrix Sizing "}
                        </div>
                        {" "}
                        <div id="posIndustryDesc" style={{fontSize: "0.8rem", color: "#86868B"}}>
                          {" Engineered for silk showrooms, boutiques and garment distributors. "}
                        </div>
                      </div>
                    </div>
                    <div className="pos-table-scroll-container" style={{background: "#FFFFFF", border: "1px solid rgba(0,0,0,0.06)", borderRadius: "12px", marginBottom: "14px"}}>
                      <table style={{width: "100%", borderCollapse: "collapse", fontSize: "0.82rem"}}>
                        <thead>
                          <tr style={{background: "#F5F5F7", borderBottom: "1px solid rgba(0,0,0,0.06)", color: "#86868B"}}>
                            <th style={{padding: "10px 14px", textAlign: "left"}}>
                              Item Description
                            </th>
                            <th style={{padding: "10px 14px", textAlign: "left"}}>
                              SKU / Code
                            </th>
                            <th style={{padding: "10px 14px", textAlign: "center"}}>
                              Qty
                            </th>
                            <th style={{padding: "10px 14px", textAlign: "right"}}>
                              Amount
                            </th>
                          </tr>
                        </thead>
                        <tbody id="posTableBody"></tbody>
                      </table>
                    </div>
                    <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", background: "#FFFFFF", border: "1px solid rgba(0,0,0,0.06)", borderRadius: "10px"}}>
                      <div style={{fontSize: "0.8rem", color: "#86868B"}}>
                        {" Tax Invoice (100% GST Ready) "}
                      </div>
                      {" "}
                      <div style={{display: "flex", alignItems: "baseline", gap: "8px"}}>
                        <span style={{fontSize: "0.85rem", color: "#86868B"}}>
                          Total:
                        </span>
                        {" "}
                        <span id="posTotalAmount" style={{fontSize: "1.35rem", fontWeight: "800", color: "#1D1D1F"}}>
                          ₹18,450.00
                        </span>
                      </div>
                    </div>
                    <div className="pos-interactive-controls">
                      <button className="btn-demo-action" id="btnSimAddItem">
                        <i data-lucide="scan-barcode" className="lucide-sm" style={{color: "#0071E3"}}></i>
                        {" Click to Scan Item "}
                      </button>
                      {" "}
                      <button className="btn-demo-action" id="btnSimPrint">
                        <i data-lucide="printer" className="lucide-sm"></i>
                        {" Test Print Bill "}
                      </button>
                      {" "}
                      <button className="btn-demo-action" id="btnSimWhatsApp">
                        <i data-lucide="whatsapp" className="lucide-sm" style={{color: "var(--color-text-secondary)"}}></i>
                        {" Test WhatsApp Bill "}
                      </button>
                    </div>
                    <div id="posToastFeedback" style={{display: "none", marginTop: "10px", padding: "8px 12px", borderRadius: "6px", color: "#fff", fontSize: "0.78rem", fontWeight: "600", textAlign: "center"}}></div>
                  </div>
                </div>
              </div>
            </div>
          </article>
          <article className="product-showcase-item card-tilt-3d">
            <div className="product-grid-layout">
              <div className="product-info-col">
                <span className="product-code-tag">
                  PRODUCT 03
                </span>
                {" "}
                <h3 className="product-item-title">
                  Payroll Management Made Simple.
                </h3>
                {" "}
                <p className="product-item-desc">
                  {" Manage employee attendance, salary calculations, payroll records and payslip generation through a streamlined software solution. "}
                </p>
                {" "}
                <ul className="product-features-checklist">
                  <li>
                    <i data-lucide="check-circle-2" className="lucide-sm"></i>
                    {" Employee Records"}
                  </li>
                  <li>
                    <i data-lucide="check-circle-2" className="lucide-sm"></i>
                    {" Attendance Management"}
                  </li>
                  <li>
                    <i data-lucide="check-circle-2" className="lucide-sm"></i>
                    {" Salary Calculation"}
                  </li>
                  <li>
                    <i data-lucide="check-circle-2" className="lucide-sm"></i>
                    {" Advance Management"}
                  </li>
                  <li>
                    <i data-lucide="check-circle-2" className="lucide-sm"></i>
                    {" Payslip Generation"}
                  </li>
                  <li>
                    <i data-lucide="check-circle-2" className="lucide-sm"></i>
                    {" Payroll Reports"}
                  </li>
                </ul>
                {" "}
                <div style={{display: "flex", gap: "16px", alignItems: "center", flexWrap: "wrap"}}>
                  <a href="#contact" data-service="Payroll%20Software" className="btn btn-primary btn-sm">
                    <i data-lucide="send" className="lucide-sm" aria-hidden="true"></i>
                    {" Enquire About Payroll"}
                  </a>
                  {" "}
                  <a href="#contact" data-service="Payroll%20Software" className="btn-link is-hidden">
                    <i data-lucide="send" className="lucide-sm" aria-hidden="true"></i>
                    {" See Sample Payslip "}
                  </a>
                </div>
              </div>
              {" "}
              <div className="product-mockup-col">
                <div className="mockup-window-frame">
                  <div className="window-chrome-bar">
                    <div className="window-control-dots">
                      <span className="control-dot dot-close"></span>
                      {" "}
                      <span className="control-dot dot-min"></span>
                      {" "}
                      <span className="control-dot dot-max"></span>
                    </div>
                    {" "}
                    <div className="window-title-tab">
                      VELLORETECH Payroll Studio — Automated Salary Engine
                    </div>
                    {" "}
                    <div style={{fontSize: "0.75rem", color: "#86868B"}}>
                      Biometric Synced
                    </div>
                  </div>
                  {" "}
                  <div className="window-content-canvas">
                    <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px", background: "#FFFFFF", padding: "14px 18px", borderRadius: "12px", border: "1px solid rgba(0,0,0,0.06)"}}>
                      <div>
                        <div style={{fontSize: "0.95rem", fontWeight: "800", color: "#1D1D1F"}}>
                          Monthly Payroll Run — 148 Employees
                        </div>
                        {" "}
                        <div style={{fontSize: "0.75rem", color: "#86868B"}}>
                          Biometric logs imported • Statuary compliance verified
                        </div>
                      </div>
                      {" "}
                      <span style={{background: "rgba(52, 199, 89, 0.1)", color: "#34C759", fontSize: "0.75rem", fontWeight: "700", padding: "4px 12px", borderRadius: "20px"}}>
                        READY FOR DISPATCH
                      </span>
                    </div>
                    <div className="payroll-slip-card" style={{background: "#FFFFFF", border: "1px solid rgba(0,0,0,0.06)", borderRadius: "12px", padding: "18px"}}>
                      <div style={{display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(0,0,0,0.06)", paddingBottom: "12px", marginBottom: "12px"}}>
                        <div>
                          <div style={{fontSize: "0.85rem", fontWeight: "700", color: "#1D1D1F"}}>
                            Sample Confidential Salary Slip
                          </div>
                          {" "}
                          <div style={{fontSize: "0.75rem", color: "#86868B"}}>
                            Emp ID: VT-1049 • Designation: Senior Systems Analyst
                          </div>
                        </div>
                        {" "}
                        <div style={{fontSize: "0.78rem", fontFamily: "monospace", color: "#007AFF"}}>
                          PAYSLIP #2026-11
                        </div>
                      </div>
                      {" "}
                      <div className="mockup-payroll-grid" style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", fontSize: "0.8rem", marginBottom: "14px"}}>
                        <div>
                          <div style={{color: "#86868B", marginBottom: "4px"}}>
                            Earnings:
                          </div>
                          {" "}
                          <div style={{display: "flex", justifyContent: "space-between", marginBottom: "2px"}}>
                            <span>
                              Basic Pay:
                            </span>
                            {" "}
                            <strong>
                              ₹45,000
                            </strong>
                          </div>
                          {" "}
                          <div style={{display: "flex", justifyContent: "space-between"}}>
                            <span>
                              {"HRA & Special:"}
                            </span>
                            {" "}
                            <strong>
                              ₹22,500
                            </strong>
                          </div>
                        </div>
                        {" "}
                        <div>
                          <div style={{color: "#86868B", marginBottom: "4px"}}>
                            Deductions:
                          </div>
                          {" "}
                          <div style={{display: "flex", justifyContent: "space-between", marginBottom: "2px"}}>
                            <span>
                              Provident Fund (PF):
                            </span>
                            {" "}
                            <strong>
                              ₹5,400
                            </strong>
                          </div>
                          {" "}
                          <div style={{display: "flex", justifyContent: "space-between"}}>
                            <span>
                              ESI / Professional Tax:
                            </span>
                            {" "}
                            <strong>
                              ₹1,100
                            </strong>
                          </div>
                        </div>
                      </div>
                      {" "}
                      <div className="payroll-net-badge" style={{background: "#F5F5F7", borderRadius: "8px", padding: "10px 14px", display: "flex", justifyContent: "space-between", alignItems: "center", transition: "all 0.2s ease"}}>
                        <span style={{fontSize: "0.82rem", fontWeight: "700", color: "#1D1D1F"}}>
                          Net Payable Salary
                        </span>
                        {" "}
                        <span style={{fontSize: "1.2rem", fontWeight: "800", color: "#34C759"}}>
                          ₹61,000.00
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>
          <article className="product-showcase-item card-tilt-3d">
            <div className="product-grid-layout product-grid-reverse">
              <div className="product-info-col">
                <span className="product-code-tag">
                  PRODUCT 04
                </span>
                {" "}
                <h3 className="product-item-title">
                  Smarter Management for Modern Schools.
                </h3>
                {" "}
                <p className="product-item-desc">
                  {" Digital management solutions designed to simplify school administration and academic operations. Seamless coordination between administration, staff, students and parents. "}
                </p>
                {" "}
                <ul className="product-features-checklist">
                  <li>
                    <i data-lucide="check-circle-2" className="lucide-sm"></i>
                    {" Student Management"}
                  </li>
                  <li>
                    <i data-lucide="check-circle-2" className="lucide-sm"></i>
                    {" Teacher Management"}
                  </li>
                  <li>
                    <i data-lucide="check-circle-2" className="lucide-sm"></i>
                    {" Attendance Tracking"}
                  </li>
                  <li>
                    <i data-lucide="check-circle-2" className="lucide-sm"></i>
                    {" Fee Management"}
                  </li>
                  <li>
                    <i data-lucide="check-circle-2" className="lucide-sm"></i>
                    {" Examination Management"}
                  </li>
                  <li>
                    <i data-lucide="check-circle-2" className="lucide-sm"></i>
                    {" Academic Records"}
                  </li>
                </ul>
                {" "}
                <div style={{display: "flex", gap: "16px", alignItems: "center", flexWrap: "wrap"}}>
                  <a href="#contact" data-service="School%20Management%20System" className="btn btn-primary btn-sm">
                    <i data-lucide="send" className="lucide-sm" aria-hidden="true"></i>
                    {" Enquire About School ERP"}
                  </a>
                  {" "}
                  <a href="#contact" data-service="School%20Management%20System" className="btn-link is-hidden">
                    <i data-lucide="send" className="lucide-sm" aria-hidden="true"></i>
                    {" Campus Walkthrough "}
                  </a>
                </div>
              </div>
              {" "}
              <div className="product-mockup-col">
                <div className="mockup-window-frame">
                  <div className="window-chrome-bar">
                    <div className="window-control-dots">
                      <span className="control-dot dot-close"></span>
                      {" "}
                      <span className="control-dot dot-min"></span>
                      {" "}
                      <span className="control-dot dot-max"></span>
                    </div>
                    {" "}
                    <div className="window-title-tab">
                      VELLORETECH Smart Campus Administration Suite
                    </div>
                    {" "}
                    <div style={{fontSize: "0.75rem", color: "#86868B"}}>
                      Term II In Session
                    </div>
                  </div>
                  {" "}
                  <div className="window-content-canvas">
                    <div className="mockup-school-grid" style={{display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px", marginBottom: "16px"}}>
                      <div style={{background: "#FFFFFF", border: "1px solid rgba(0,0,0,0.06)", padding: "14px", borderRadius: "12px"}}>
                        <div style={{fontSize: "0.72rem", color: "#86868B"}}>
                          Total Students
                        </div>
                        {" "}
                        <div style={{fontSize: "1.2rem", fontWeight: "800", color: "#1D1D1F", marginTop: "4px"}}>
                          1,420 Enrolled
                        </div>
                      </div>
                      {" "}
                      <div style={{background: "#FFFFFF", border: "1px solid rgba(0,0,0,0.06)", padding: "14px", borderRadius: "12px"}}>
                        <div style={{fontSize: "0.72rem", color: "#86868B"}}>
                          Today's Attendance
                        </div>
                        {" "}
                        <div style={{fontSize: "1.2rem", fontWeight: "800", color: "#34C759", marginTop: "4px"}}>
                          98.4% Present
                        </div>
                      </div>
                      {" "}
                      <div style={{background: "#FFFFFF", border: "1px solid rgba(0,0,0,0.06)", padding: "14px", borderRadius: "12px"}}>
                        <div style={{fontSize: "0.72rem", color: "#86868B"}}>
                          Fee Realization
                        </div>
                        {" "}
                        <div style={{fontSize: "1.2rem", fontWeight: "800", color: "#007AFF", marginTop: "4px"}}>
                          94.2% Cleared
                        </div>
                      </div>
                    </div>
                    <div className="school-portal-card" style={{background: "#FFFFFF", border: "1px solid rgba(0,0,0,0.06)", borderRadius: "12px", padding: "14px"}}>
                      <div style={{fontSize: "0.82rem", fontWeight: "700", color: "#1D1D1F", marginBottom: "10px"}}>
                        {" Digital Fee Counter & Parent Notifications "}
                      </div>
                      {" "}
                      <div style={{display: "flex", flexDirection: "column", gap: "8px", fontSize: "0.78rem"}}>
                        <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", background: "#F5F5F7", padding: "8px 12px", borderRadius: "6px"}}>
                          <div>
                            <strong>
                              Kavya Dharshini
                            </strong>
                            {" "}
                            <span style={{color: "#86868B"}}>
                              (Grade 10-A)
                            </span>
                          </div>
                          {" "}
                          <div style={{color: "#34C759", fontWeight: "600"}}>
                            Term II Fee Paid • SMS Dispatched
                          </div>
                        </div>
                        {" "}
                        <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", background: "#F5F5F7", padding: "8px 12px", borderRadius: "6px"}}>
                          <div>
                            <strong>
                              Mohamed Imran
                            </strong>
                            {" "}
                            <span style={{color: "#86868B"}}>
                              (Grade 9-B)
                            </span>
                          </div>
                          {" "}
                          <div style={{color: "#34C759", fontWeight: "600"}}>
                            Term II Fee Paid • SMS Dispatched
                          </div>
                        </div>
                        {" "}
                        <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", background: "#F5F5F7", padding: "8px 12px", borderRadius: "6px"}}>
                          <div>
                            <strong>
                              Surya Narayanan
                            </strong>
                            {" "}
                            <span style={{color: "#86868B"}}>
                              (Grade 12-C)
                            </span>
                          </div>
                          {" "}
                          <div style={{color: "#007AFF", fontWeight: "600"}}>
                            Exam Hall Ticket Generated
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>
  );
}

export default memo(Products);
