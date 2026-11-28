import { useLegacyScripts } from '../hooks/useLegacyScripts';
import Intro from '../components/home/Intro';
import Chrome from '../components/home/Chrome';
import Navbar from '../components/home/Navbar';
import MobileDrawer from '../components/home/MobileDrawer';
import Footer from '../components/home/Footer';
import LegalModal from '../components/home/LegalModal';
import Hero from '../components/home/Hero';
import About from '../components/home/About';
import Products from '../components/home/Products';
import Catalog from '../components/home/Catalog';
import WebDev from '../components/home/WebDev';
import Process from '../components/home/Process';
import Cta from '../components/home/Cta';
import Contact from '../components/home/Contact';
import Ticker from '../components/home/Ticker';
import WhyUs from '../components/home/WhyUs';
import Divider from '../components/home/Divider';
import Faq from '../components/home/Faq';

import '../styles/styles.css';
import '../styles/interactions.css';

// Same load order as the <script> tags at the bottom of the original index.html
const HOME_SCRIPTS = [
  'mascot.js',
  'dropdowns.js',
  'script.js',
  'product-carousel.js',
  'enquiry-form.js',
  'home-form.js',
];

export default function Home() {
  useLegacyScripts(HOME_SCRIPTS);

  return (
    <>
      <Intro />
      <Chrome />
      <Navbar />
      <MobileDrawer />

      <main>
        <Hero />
        <About />
        <Products />
        <Catalog />
        <WebDev />
        <Process />
        <Cta />
        <Contact />
        <Ticker />
        <WhyUs />
        <Divider />
        <Faq />
      </main>

      <Footer />
      <LegalModal />
    </>
  );
}
