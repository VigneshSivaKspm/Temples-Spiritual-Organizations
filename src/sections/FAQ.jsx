import { useLanguage } from '../context/LanguageContext';
import SectionHeading from '../components/SectionHeading';
import FAQAccordion from '../components/FAQAccordion';

export default function FAQ() {
  const { t } = useLanguage();

  return (
    <section id="faq" className="section-padding bg-warm-ivory">
      <div className="site-container">
        <SectionHeading
          eyebrow={t.faq.eyebrow}
          title={t.faq.heading}
          subtitle={t.faq.intro}
        />

        <div data-aos="fade-up">
          <FAQAccordion />
        </div>
      </div>
    </section>
  );
}
