import { useLanguage } from '../context/LanguageContext';
import devoteeFeedback from '../data/devoteeFeedback';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';

export default function DevoteeFeedback() {
  const { language, t, isTamil } = useLanguage();

  return (
    <section
      id="feedback"
      className="section-padding bg-lotus-blush/40 border-y border-natural-border"
    >
      <div className="site-container">
        <SectionHeading
          eyebrow={t.feedback.eyebrow}
          title={t.feedback.heading}
          subtitle={t.feedback.intro}
        />

        <DemoNotice message={t.feedback.notice} variant="ivory" className="max-w-3xl mx-auto mb-10" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {devoteeFeedback.map((item) => (
            <blockquote
              key={item.id}
              className="rounded-[12px] bg-white border border-natural-border p-6 shadow-sm flex flex-col justify-between gap-4"
              data-aos="fade-up"
            >
              <p
                className={`text-sacred-charcoal text-base sm:text-lg leading-relaxed ${
                  isTamil ? 'font-body-ta' : 'font-display-en text-xl italic'
                }`}
              >
                {item.quote[language]}
              </p>
              <footer className="text-xs font-semibold uppercase tracking-wider text-accessible-bronze">
                — {item.author[language]}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
