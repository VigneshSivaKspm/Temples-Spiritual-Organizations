import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getMediaAsset } from '../assets/mediaMap';
import culturalEducationTopics from '../data/culturalEducation';
import SectionHeading from '../components/SectionHeading';

export default function CulturalEducation() {
  const { language, t, isTamil } = useLanguage();
  const [activeId, setActiveId] = useState(culturalEducationTopics[0].id);

  const active =
    culturalEducationTopics.find((topic) => topic.id === activeId) ||
    culturalEducationTopics[0];
  const media = getMediaAsset(active.imageKey);

  return (
    <section
      id="education"
      className="section-padding bg-soft-sand border-y border-natural-border"
    >
      <div className="site-container">
        <SectionHeading
          eyebrow={t.education.eyebrow}
          title={t.education.heading}
          subtitle={t.education.intro}
        />

        <div
          className="flex flex-wrap items-center justify-center gap-2.5 mb-8"
          role="tablist"
          aria-label={t.education.eyebrow}
        >
          {culturalEducationTopics.map((topic) => {
            const selected = topic.id === active.id;
            return (
              <button
                key={topic.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(topic.id)}
                className={`min-h-[44px] px-4 py-2 rounded-full border text-sm font-medium transition-colors cursor-pointer ${
                  selected
                    ? 'bg-sacred-maroon text-white border-sacred-maroon'
                    : 'bg-white text-sacred-charcoal border-natural-border hover:border-antique-copper'
                } ${isTamil ? 'font-body-ta' : 'font-body-en'}`}
              >
                {topic.tabLabel[language]}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          className="rounded-[14px] bg-white border border-antique-copper/40 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          data-aos="fade-up"
        >
          <div className="lg:col-span-5 aspect-[16/10] lg:aspect-auto bg-temple-sandstone overflow-hidden">
            <img
              src={media.src}
              alt={media.alt[language]}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-accessible-bronze">
              {active.tabLabel[language]}
            </span>
            <h3
              className={`text-sacred-maroon ${
                isTamil ? 'supporting-heading-ta' : 'supporting-heading-en'
              }`}
            >
              {active.title[language]}
            </h3>
            <p
              className={`text-sacred-charcoal ${
                isTamil ? 'body-text-ta' : 'body-text-en'
              }`}
            >
              {active.excerpt[language]}
            </p>
            <ul className="space-y-2 pt-2">
              {active.highlights[language].map((pt) => (
                <li
                  key={pt}
                  className={`flex items-start gap-2.5 text-sm text-muted-stone ${
                    isTamil ? 'font-body-ta' : 'font-body-en'
                  }`}
                >
                  <CheckCircle2
                    className="w-4 h-4 text-temple-green shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
