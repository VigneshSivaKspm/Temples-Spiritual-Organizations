import { useEffect } from 'react';
import AOS from 'aos';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import UtilityBar from './components/UtilityBar';
import Header from './components/Header';
import Footer from './components/Footer';

import Hero from './sections/Hero';
import DarshanInformation from './sections/DarshanInformation';
import SpiritualPurpose from './sections/SpiritualPurpose';
import Deities from './sections/Deities';
import PoojaServices from './sections/PoojaServices';
import TempleHeritage from './sections/TempleHeritage';
import Festivals from './sections/Festivals';
import SpiritualObservances from './sections/SpiritualObservances';
import SpiritualProgrammes from './sections/SpiritualProgrammes';
import DevotionalResources from './sections/DevotionalResources';
import VisitPreparation from './sections/VisitPreparation';
import VisitorFacilities from './sections/VisitorFacilities';
import Annadhanam from './sections/Annadhanam';
import CulturalEducation from './sections/CulturalEducation';
import VolunteerParticipation from './sections/VolunteerParticipation';
import Gallery from './sections/Gallery';
import ContributionExperience from './sections/ContributionExperience';
import Transparency from './sections/Transparency';
import About from './sections/About';
import Team from './sections/Team';
import Insights from './sections/Insights';
import DevoteeFeedback from './sections/DevoteeFeedback';
import FAQ from './sections/FAQ';
import DevotionalBanner from './sections/DevotionalBanner';
import Contact from './sections/Contact';

function AppShell() {
  const { t, language } = useLanguage();

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    AOS.init({
      duration: 900,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
      mirror: false,
      disable: prefersReducedMotion,
    });
  }, []);

  useEffect(() => {
    AOS.refresh();
  }, [language]);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-warm-ivory text-sacred-charcoal">
      <a href="#main-content" className="skip-to-content">
        {t.nav.skipToContent}
      </a>

      <UtilityBar />
      <Header />

      <main id="main-content" className="flex-1">
        <Hero />
        <DarshanInformation />
        <SpiritualPurpose />
        <Deities />
        <PoojaServices />
        <TempleHeritage />
        <Festivals />
        <SpiritualObservances />
        <SpiritualProgrammes />
        <DevotionalResources />
        <VisitPreparation />
        <VisitorFacilities />
        <Annadhanam />
        <CulturalEducation />
        <VolunteerParticipation />
        <Gallery />
        <ContributionExperience />
        <Transparency />
        <About />
        <Team />
        <Insights />
        <DevoteeFeedback />
        <FAQ />
        <DevotionalBanner />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  );
}
