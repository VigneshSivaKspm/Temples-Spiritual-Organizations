import { useLanguage } from '../context/LanguageContext';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import ResourceAllocation from '../components/ResourceAllocation';

export default function Transparency() {
  const { t } = useLanguage();

  return (
    <section
      id="transparency"
      className="section-padding bg-soft-sand border-y border-natural-border"
    >
      <div className="site-container">
        <SectionHeading
          eyebrow={t.transparency.eyebrow}
          title={t.transparency.heading}
          subtitle={t.transparency.intro}
        />

        <DemoNotice message={t.transparency.notice} variant="ivory" className="max-w-4xl mx-auto mb-10" />

        <div data-aos="fade-up">
          <ResourceAllocation />
        </div>
      </div>
    </section>
  );
}
