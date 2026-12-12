import Navbar from '../components/Navbar';
import StickyBookCta from '../components/StickyBookCta';
import Footer from '../components/Footer';
import Hero from '../sections/Hero';
import Events from '../sections/Events';
import Experience from '../sections/Experience';
import Features from '../sections/Features';
import Gallery from '../sections/Gallery';
import PrivacySection from '../sections/PrivacySection';
import SafetySection from '../sections/SafetySection';
import Why from '../sections/Why';
import InstagramSection from '../sections/InstagramSection';
import Faq from '../sections/Faq';
import FinalCta from '../sections/FinalCta';

export default function HomePage() {
  return (
    <>
      <Navbar />
      {/* Mobile bottom padding so the sticky CTA never covers footer content */}
      <main className="pb-16 lg:pb-0">
        <Hero />
        <Events />
        <Experience />
        <Features />
        <Gallery />
        <PrivacySection />
        <SafetySection />
        <Why />
        <InstagramSection />
        <Faq />
        <FinalCta />
      </main>
      <StickyBookCta />
      <Footer />
    </>
  );
}
