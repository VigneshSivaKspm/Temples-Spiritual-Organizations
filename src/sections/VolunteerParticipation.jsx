import { useLanguage } from '../context/LanguageContext';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import VolunteerSelector from '../components/VolunteerSelector';
import Button from '../components/Button';

export default function VolunteerParticipation() {
  const { t } = useLanguage();

  return (
    <section id="volunteers" className="section-padding bg-warm-ivory">
      <div className="site-container">
        <SectionHeading
          eyebrow={t.volunteers.eyebrow}
          title={t.volunteers.heading}
          subtitle={t.volunteers.intro}
        />

        <DemoNotice message={t.volunteers.notice} variant="blush" className="max-w-4xl mx-auto mb-10" />

        <div data-aos="fade-up">
          <VolunteerSelector />
        </div>

        <div className="mt-10 text-center">
          <Button href="#contact" variant="secondary">
            {t.volunteers.cta}
          </Button>
        </div>
      </div>
    </section>
  );
}
