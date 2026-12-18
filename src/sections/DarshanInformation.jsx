import { useLanguage } from '../context/LanguageContext';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import DarshanSchedule from '../components/DarshanSchedule';
import PoojaSchedule from '../components/PoojaSchedule';
import Button from '../components/Button';

export default function DarshanInformation() {
  const { t, isTamil } = useLanguage();

  return (
    <section id="darshan" className="section-padding bg-soft-sand border-b border-natural-border">
      <div className="site-container">
        <SectionHeading
          eyebrow={t.darshan.eyebrow}
          title={t.darshan.heading}
          subtitle={t.darshan.intro}
        />

        <DemoNotice message={t.darshan.notice} variant="blush" className="max-w-4xl mx-auto mb-8" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5" data-aos="fade-up">
            <DarshanSchedule />
          </div>
          <div className="lg:col-span-7" data-aos="fade-up" data-aos-delay="100">
            <PoojaSchedule />
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-natural-border">
          <p className={`text-sm text-muted-stone max-w-2xl ${isTamil ? 'font-body-ta' : 'font-body-en'}`}>
            {t.darshan.note}
          </p>
          <Button href="#visit" variant="secondary" className="shrink-0">
            {t.darshan.cta}
          </Button>
        </div>
      </div>
    </section>
  );
}
