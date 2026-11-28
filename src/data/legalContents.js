// Moved verbatim from the inline <script> in index.html
const legalContents = {
  privacy: {
    title: 'Privacy Policy',
    html: '<p><strong>Effective Date:</strong> January 2026</p><p>VELLORETECH ("we", "our") respects your privacy. We process customer business information, contact details, and software configuration scopes strictly to deliver, configure, and maintain our POS, CRM, and ERP installations.</p><p><strong>Data Confidentiality:</strong> Your store sales data, customer databases, payroll records, and student registries reside exclusively on your designated local hardware or private dedicated cloud database. We never sell, rent, or monetize your commercial data.</p><p><strong>Support & Access:</strong> Remote support is only initiated upon explicit client request via verified WhatsApp or telephone support sessions.</p>'
  },
  terms: {
    title: 'Terms of Service',
    html: '<p><strong>General Agreement:</strong> By commissioning software, hardware setup, or web development services from VELLORETECH, you agree to our standard service scope, deployment timelines, and software licensing terms.</p><p><strong>Warranty & Hardware Support:</strong> All POS hardware kits (thermal printers, 2D barcode scanners, electronic weighing scales) include manufacturer warranty with on-site replacement assistance in Vellore, Ranipet, and Tirupattur districts.</p><p><strong>Updates & Continuity:</strong> Our Offline-First architecture guarantees uninterrupted retail billing regardless of internet availability.</p>'
  },
  security: {
    title: 'Security Standards',
    html: '<p><strong>Bank-Grade Architecture:</strong> VELLORETECH platforms employ AES-256 encryption at rest and TLS 1.3 encryption in transit for all cloud sync and API requests.</p><p><strong>Role-Based Access Control (RBAC):</strong> Granular permissions prevent unauthorized counter staff from deleting invoices, modifying historical discounts, or altering inventory without manager PIN approval.</p><p><strong>Automatic Daily Backups:</strong> Automated local and encrypted off-site cloud backups protect your business operations from hardware failure.</p>'
  }
};

export default legalContents;
