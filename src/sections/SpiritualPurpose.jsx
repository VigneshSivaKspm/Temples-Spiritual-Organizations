import { HeartHandshake, Landmark, BookOpen, HandHeart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getMediaAsset } from '../assets/mediaMap';
import SectionHeading from '../components/SectionHeading';
import SacredArch from '../components/SacredArch';

const PILLAR_ICONS = [HeartHandshake, Landmark, BookOpen, HandHeart];

export default function SpiritualPurpose() {
  const { language, t, isTamil } = useLanguage();
  const courtyard = getMediaAsset('courtyard');
  const lamp = getMediaAsset('lamp');
  const flowers = getMediaAsset('flowers');

  return (
    <section id="mission" className="section-padding bg-warm-ivory">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Storytelling */}
          <div className="lg:col-span-6 space-y-5">
            <SectionHeading
              eyebrow={t.purpose.eyebrow}
              title={t.purpose.heading}
              align="left"
            />

            <div className="space-y-4">
              {t.purpose.paragraphs.map((para, index) => (
                <p
                  key={index}
                  className={`text-sacred-charcoal ${
                    isTamil ? 'body-text-ta' : 'body-text-en'
                  }`}
                >
                  {para}
                </p>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {t.purpose.pillars.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                return (
                  <div
                    key={pillar.title}
                    className="rounded-[10px] bg-white border border-natural-border p-4 shadow-sm"
                    data-aos="fade-up"
                    data-aos-delay={idx * 60}
                  >
                    <div className="flex items-center gap-2.5 mb-2">
                      <Icon className="w-4 h-4 text-sacred-maroon shrink-0" aria-hidden="true" />
                      <h3
                        className={`font-semibold text-sacred-maroon text-base ${
                          isTamil ? 'font-body-ta' : 'font-body-en'
                        }`}
                      >
                        {pillar.title}
                      </h3>
                    </div>
                    <p
                      className={`text-sm text-muted-stone leading-relaxed ${
                        isTamil ? 'font-body-ta' : 'font-body-en'
                      }`}
                    >
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Asymmetric Devotional & Architectural Visual Composition */}
          <div className="lg:col-span-6" data-aos="fade-up">
            <div className="grid grid-cols-12 gap-4 items-end">
              <div className="col-span-7">
                <SacredArch accent="copper">
                  <div className="aspect-[4/5] bg-temple-sandstone">
                    <img
                      src={courtyard.src}
                      alt={courtyard.alt[language]}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </SacredArch>
              </div>
              <div className="col-span-5 space-y-4">
                <div className="rounded-[14px] overflow-hidden border border-antique-copper/35 aspect-[4/3] shadow-sm bg-temple-sandstone">
                  <img
                    src={lamp.src}
                    alt={lamp.alt[language]}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-[14px] overflow-hidden border border-antique-copper/35 aspect-[4/4] shadow-sm bg-temple-sandstone">
                  <img
                    src={flowers.src}
                    alt={flowers.alt[language]}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
