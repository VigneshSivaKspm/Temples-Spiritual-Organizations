import { useLanguage } from '../context/LanguageContext';
import { getMediaAsset } from '../assets/mediaMap';
import SectionHeading from '../components/SectionHeading';
import SacredArch from '../components/SacredArch';
import OrnamentalDivider from '../components/OrnamentalDivider';

export default function About() {
  const { language, t, isTamil } = useLanguage();
  const pillarsMedia = getMediaAsset('pillars');
  const lampMedia = getMediaAsset('lamp');

  return (
    <section id="about" className="section-padding bg-warm-ivory">
      <div className="site-container">
        <SectionHeading
          eyebrow={t.about.eyebrow}
          title={t.about.heading}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14">
          <div className="lg:col-span-6 space-y-4" data-aos="fade-up">
            {t.about.paragraphs.map((para, idx) => (
              <p
                key={idx}
                className={`text-sacred-charcoal ${
                  isTamil ? 'body-text-ta' : 'body-text-en'
                }`}
              >
                {para}
              </p>
            ))}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="rounded-[12px] bg-soft-sand/85 border border-antique-copper/35 p-5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-accessible-bronze mb-2">
                  {t.about.missionTitle}
                </h3>
                <p className={`text-sm text-sacred-charcoal leading-relaxed ${isTamil ? 'font-body-ta' : 'font-body-en'}`}>
                  {t.about.missionText}
                </p>
              </div>
              <div className="rounded-[12px] bg-soft-sand/85 border border-antique-copper/35 p-5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-accessible-bronze mb-2">
                  {t.about.visionTitle}
                </h3>
                <p className={`text-sm text-sacred-charcoal leading-relaxed ${isTamil ? 'font-body-ta' : 'font-body-en'}`}>
                  {t.about.visionText}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-end" data-aos="fade-up">
            <div className="col-span-8">
              <SacredArch accent="copper">
                <div className="aspect-[4/5] bg-temple-sandstone">
                  <img
                    src={pillarsMedia.src}
                    alt={pillarsMedia.alt[language]}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </SacredArch>
            </div>
            <div className="col-span-4">
              <div className="rounded-[14px] overflow-hidden border border-antique-copper/40 aspect-[3/4] shadow-sm bg-temple-sandstone">
                <img
                  src={lampMedia.src}
                  alt={lampMedia.alt[language]}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="rounded-[14px] temple-stone-texture border border-natural-border p-6 sm:p-8 mb-12" data-aos="fade-up">
          <h3
            className={`text-center text-sacred-maroon mb-5 ${
              isTamil ? 'supporting-heading-ta' : 'supporting-heading-en'
            }`}
          >
            {t.about.valuesTitle}
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {t.about.values.map((val) => (
              <div
                key={val}
                className="rounded-lg bg-warm-ivory border border-antique-copper/30 px-4 py-3 text-center text-sm font-semibold text-sacred-charcoal"
              >
                <span className={isTamil ? 'font-body-ta' : 'font-body-en'}>{val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Spiritual Philosophy Editorial Typographic Composition */}
        <div className="max-w-4xl mx-auto text-center py-6" data-aos="fade-up">
          <div className="max-w-[180px] mx-auto mb-5">
            <OrnamentalDivider />
          </div>
          <p
            className={`${
              isTamil ? 'editorial-quote-ta' : 'editorial-quote-en'
            } text-sacred-maroon`}
          >
            {t.about.philosophy}
          </p>
          <div className="max-w-[180px] mx-auto mt-5">
            <OrnamentalDivider />
          </div>
        </div>
      </div>
    </section>
  );
}
