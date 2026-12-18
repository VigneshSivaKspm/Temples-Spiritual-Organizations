import { useLanguage } from '../context/LanguageContext';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import FacilityInformation from '../components/FacilityInformation';
import Button from '../components/Button';

export default function VisitorFacilities() {
  const { t } = useLanguage();

  return (
    <section
      id="facilities"
      className="section-padding bg-lotus-blush/45 border-y border-natural-border"
    >
      <div className="site-container">
        <SectionHeading
          eyebrow={t.facilities.eyebrow}
          title={t.facilities.heading}
          subtitle={t.facilities.intro}
        />

        <DemoNotice message={t.facilities.notice} variant="ivory" className="max-w-4xl mx-auto mb-10" />

        <FacilityInformation />

        <div className="mt-10 text-center">
          <Button href="#contact" variant="secondary">
            {t.facilities.cta}
          </Button>
        </div>
      </div>
    </section>
  );
}
