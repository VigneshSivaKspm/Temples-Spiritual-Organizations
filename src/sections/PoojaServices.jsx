import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getMediaAsset } from '../assets/mediaMap';
import poojaServices from '../data/poojaServices';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import PoojaInformation from '../components/PoojaInformation';

export default function PoojaServices() {
  const { language, t, isTamil } = useLanguage();
  const [selectedPooja, setSelectedPooja] = useState(null);

  return (
    <section id="pooja" className="section-padding bg-warm-ivory">
      <div className="site-container">
        <SectionHeading
          eyebrow={t.pooja.eyebrow}
          title={t.pooja.heading}
          subtitle={t.pooja.intro}
        />

        <DemoNotice message={t.pooja.notice} variant="blush" className="max-w-4xl mx-auto mb-10" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {poojaServices.map((item, idx) => {
            const media = getMediaAsset(item.imageKey);
            return (
              <article
                key={item.id}
                className="group bg-white rounded-[12px] border border-natural-border overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row"
                data-aos="fade-up"
                data-aos-delay={(idx % 4) * 50}
              >
                <div className="sm:w-44 md:w-48 shrink-0 aspect-[16/10] sm:aspect-auto bg-temple-sandstone overflow-hidden">
                  <img
                    src={media.src}
                    alt={media.alt[language]}
                    loading="lazy"
                    className="w-full h-full object-cover temple-image-zoom"
                  />
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold text-accessible-bronze">
                      <span>{item.number}</span>
                      <span>{item.title[language === 'ta' ? 'en' : 'ta']}</span>
                    </div>
                    <h3
                      className={`mt-1 text-sacred-maroon ${
                        isTamil ? 'supporting-heading-ta' : 'supporting-heading-en'
                      }`}
                    >
                      {item.title[language]}
                    </h3>
                    <p
                      className={`mt-2 text-sm text-muted-stone leading-relaxed ${
                        isTamil ? 'font-body-ta' : 'font-body-en'
                      }`}
                    >
                      {item.description[language]}
                    </p>
                    <p className="mt-2 text-xs text-accessible-bronze">
                      {item.practiceNotice[language]}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-natural-border/60">
                    <button
                      type="button"
                      onClick={() => setSelectedPooja(item)}
                      className={`min-h-[40px] inline-flex items-center gap-2 text-sm font-semibold text-sacred-maroon hover:text-deep-kumkum cursor-pointer ${
                        isTamil ? 'font-body-ta' : 'font-body-en'
                      }`}
                    >
                      <span>{t.pooja.cta}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <PoojaInformation
          pooja={selectedPooja}
          onClose={() => setSelectedPooja(null)}
        />
      </div>
    </section>
  );
}
