import { useLanguage } from '../context/LanguageContext';
import { getMediaAsset } from '../assets/mediaMap';
import Button from '../components/Button';
import OrnamentalDivider from '../components/OrnamentalDivider';

export default function DevotionalBanner() {
  const { language, t, isTamil } = useLanguage();
  const sunsetMedia = getMediaAsset('courtyard');

  return (
    <section className="relative overflow-hidden bg-deep-kumkum text-warm-ivory py-20 sm:py-24 lg:py-28">
      <div className="absolute inset-0">
        <img
          src={sunsetMedia.src}
          alt={sunsetMedia.alt[language]}
          loading="lazy"
          className="w-full h-full object-cover opacity-40"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(67, 27, 36, 0.88) 0%, rgba(67, 27, 36, 0.82) 50%, rgba(67, 27, 36, 0.94) 100%)',
          }}
        />
      </div>

      {/* Subtle Sacred Arch Frame Outline */}
      <div
        className="hidden md:block absolute inset-6 border border-temple-brass/30 rounded-t-[260px] rounded-b-[12px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 site-container text-center max-w-3xl mx-auto" data-aos="fade-up">
        <div className="max-w-[180px] mx-auto mb-6">
          <OrnamentalDivider dark />
        </div>

        <h2
          className={`${
            isTamil ? 'section-heading-ta' : 'section-heading-en'
          } text-warm-ivory`}
        >
          <span className="block">{t.banner.headlineLine1}</span>
          <span className="block text-pale-gold mt-1">{t.banner.headlineLine2}</span>
        </h2>

        <p
          className={`mt-5 text-temple-sandstone/95 max-w-2xl mx-auto ${
            isTamil ? 'body-text-ta' : 'body-text-en'
          }`}
        >
          {t.banner.description}
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button href="#spiritual-programmes" variant="pale-gold">
            {t.banner.primaryCta}
          </Button>
          <Button href="#darshan" variant="dark-outline">
            {t.banner.secondaryCta}
          </Button>
        </div>
      </div>
    </section>
  );
}
