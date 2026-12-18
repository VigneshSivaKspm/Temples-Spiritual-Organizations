import { useLanguage } from '../context/LanguageContext';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import ContributionPreview from '../components/ContributionPreview';

export default function ContributionExperience() {
  const { t } = useLanguage();

  return (
    <section id="contribution" className="section-padding bg-warm-ivory">
      <div className="site-container max-w-5xl">
        <SectionHeading
          eyebrow={t.contribution.eyebrow}
          title={t.contribution.heading}
          subtitle={t.contribution.intro}
        />

        <DemoNotice message={t.contribution.notice} variant="blush" className="mb-8" />

        <div data-aos="fade-up">
          <ContributionPreview />
        </div>
      </div>
    </section>
  );
}
