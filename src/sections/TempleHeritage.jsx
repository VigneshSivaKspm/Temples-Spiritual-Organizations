import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { getMediaAsset } from '../assets/mediaMap';
import templeHeritageElements from '../data/templeHeritage';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import HeritageIllustration from '../components/HeritageIllustration';

export default function TempleHeritage() {
  const { language, t, isTamil } = useLanguage();
  const [activeId, setActiveId] = useState(templeHeritageElements[0].id);

  const active =
    templeHeritageElements.find((el) => el.id === activeId) || templeHeritageElements[0];
  const media = getMediaAsset(active.imageKey);

  return (
    <section
      id="heritage"
      className="section-padding bg-soft-sand border-y border-natural-border"
    >
      <div className="site-container">
        <SectionHeading
          eyebrow={t.heritage.eyebrow}
          title={t.heritage.heading}
          subtitle={t.heritage.intro}
        />

        <DemoNotice message={t.heritage.notice} variant="ivory" className="max-w-4xl mx-auto mb-10" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Architectural Annotations */}
          <div className="lg:col-span-5 space-y-3">
            <p
              className={`text-sm font-semibold text-sacred-charcoal mb-2 ${
                isTamil ? 'font-body-ta' : 'font-body-en'
              }`}
            >
              {t.heritage.explorePrompt}
            </p>
            {templeHeritageElements.map((item) => {
              const isSelected = item.id === active.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-expanded={isSelected}
                  onClick={() => setActiveId(item.id)}
                  className={`w-full rounded-[11px] border p-4 text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-white border-sacred-maroon shadow-sm'
                      : 'bg-warm-ivory/75 border-natural-border hover:border-antique-copper'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-semibold text-base ${
                        isSelected ? 'text-sacred-maroon' : 'text-sacred-charcoal'
                      } ${isTamil ? 'font-display-ta' : 'font-display-en text-lg'}`}
                    >
                      {item.title[language]}
                    </span>
                    <span className="text-xs text-accessible-bronze font-medium">
                      {item.title[language === 'ta' ? 'en' : 'ta']}
                    </span>
                  </div>
                  {isSelected && (
                    <div className="mt-2.5 space-y-2 text-sm text-muted-stone leading-relaxed">
                      <p className={isTamil ? 'font-body-ta' : 'font-body-en'}>
                        {item.description[language]}
                      </p>
                      <p className="text-xs text-accessible-bronze">
                        {item.architecturalNotes[language]}
                      </p>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Large Architectural Photography + Illustrative Diagram */}
          <div className="lg:col-span-7 space-y-6" data-aos="fade-up">
            <figure className="rounded-[16px] overflow-hidden border border-antique-copper/45 bg-white shadow-sm">
              <div className="aspect-[16/10] bg-temple-sandstone overflow-hidden">
                <img
                  src={media.src}
                  alt={media.alt[language]}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="p-4 text-xs sm:text-sm text-muted-stone flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-natural-border">
                <span className={isTamil ? 'font-body-ta' : 'font-body-en'}>
                  {media.caption[language]}
                </span>
                <span className="text-xs text-accessible-bronze shrink-0">
                  {media.attribution}
                </span>
              </figcaption>
            </figure>

            <HeritageIllustration />
          </div>
        </div>
      </div>
    </section>
  );
}
