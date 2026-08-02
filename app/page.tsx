import Navigation from '@/components/Navigation';
import StackedHero from '@/components/StackedHero';
import StackPanel from '@/components/ui/StackPanel';
import CurvedSheet from '@/components/ui/CurvedSheet';
import About from '@/components/About';
import CoreExpertise from '@/components/CoreExpertise';
import Journey from '@/components/Journey';
import ProofStrip from '@/components/ProofStrip';
import TechMarquee from '@/components/TechMarquee';
import Work from '@/components/Work';
import Services from '@/components/Services';
import HowIWork from '@/components/HowIWork';
import Highlights from '@/components/Highlights';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <>
      <Navigation />
      <main id="main" className="relative">
        {/* Stacked pages: each pins and recedes as the next rises over it. */}
        <StackedHero />
        <StackPanel z={10}>
          <About />
        </StackPanel>
        <StackPanel z={20}>
          <CoreExpertise />
        </StackPanel>

        {/* The remaining sections rise over Core Expertise as one rounded sheet. */}
        <CurvedSheet z={30}>
          <Journey />
          <ProofStrip />
          <TechMarquee />
          <Work />
          <Services />
          <HowIWork />
          <Highlights />
          <Contact />
          <Footer />
        </CurvedSheet>
      </main>
    </>
  );
}
