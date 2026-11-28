import { useLegacyScripts } from '../hooks/useLegacyScripts';
import EnquiryHeader from '../components/enquiry/EnquiryHeader';
import EnquiryMain from '../components/enquiry/EnquiryMain';
import '../styles/styles.css';
import '../styles/interactions.css';
import '../styles/enquiry.css';

// Same load order as the <script> tags at the bottom of the original enquiry.html
const ENQUIRY_SCRIPTS = ['mascot.js', 'dropdowns.js', 'enquiry-page.js', 'enquiry-form.js'];

export default function Enquiry() {
  useLegacyScripts(ENQUIRY_SCRIPTS);

  return (
    <>
      <EnquiryHeader />
      <EnquiryMain />
    </>
  );
}
