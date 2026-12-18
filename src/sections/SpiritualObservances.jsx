import { useLanguage } from '../context/LanguageContext';
import SectionHeading from '../components/SectionHeading';
import ObservanceExplorer from '../components/ObservanceExplorer';
import Button from '../components/Button';

export default function SpiritualObservances() {
  const { t, isTamil } = useLanguage();

  return (
    <section
      id="observances"
      className="section-padding temple-stone-texture border-y border-natural-border"
    >
      <div className="site-container">
        <SectionHeading
          eyebrow={t.observances.eyebrow}
          title={t.observances.heading}
          subtitle={t.observances.intro}
        />

        <div data-aos="fade-up">
          <ObservanceExplorer />
        </div>

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-natural-border">
          <p className={`text-sm text-muted-stone max-w-2xl ${isTamil ? 'font-body-ta' : 'font-body-en'}`}>
            {t.observances.note}
          </p>
          <Button href="#spiritual-programmes" variant="secondary" className="shrink-0">
            {t.observances.cta}
          </Button>
        </div>
      </div>
    </section>
  );
}
