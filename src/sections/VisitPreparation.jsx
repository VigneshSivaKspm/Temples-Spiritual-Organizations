import { useLanguage } from '../context/LanguageContext';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import VisitorGuide from '../components/VisitorGuide';

export default function VisitPreparation() {
  const { t } = useLanguage();

  return (
    <section id="visit" className="section-padding bg-warm-ivory">
      <div className="site-container">
        <SectionHeading
          eyebrow={t.visit.eyebrow}
          title={t.visit.heading}
          subtitle={t.visit.intro}
        />

        <DemoNotice message={t.visit.notice} variant="blush" className="max-w-4xl mx-auto mb-10" />

        <div data-aos="fade-up">
          <VisitorGuide />
        </div>
      </div>
    </section>
  );
}
