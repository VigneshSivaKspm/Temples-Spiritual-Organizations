import { useLanguage } from '../context/LanguageContext';
import { getMediaAsset } from '../assets/mediaMap';
import Button from '../components/Button';
import OrnamentalDivider from '../components/OrnamentalDivider';

export default function Hero() {
  const { language, t, isTamil } = useLanguage();
  const heroMedia = getMediaAsset('hero');

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-deep-kumkum text-warm-ivory"
    >
      {/* Full-width Temple Architecture Background */}
      <div className="absolute inset-0">
        <img
          src={heroMedia.src}
          alt={heroMedia.alt[language]}
          fetchPriority="high"
          className="w-full h-full object-cover object-center animate-hero-image opacity-55 sm:opacity-60"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(67, 27, 36, 0.92) 0%, rgba(67, 27, 36, 0.78) 48%, rgba(48, 38, 32, 0.65) 100%)',
          }}
        />
      </div>

      {/* Restrained Sacred Arch Architectural Linework on Desktop */}
      <div
        className="hidden lg:block absolute inset-y-8 right-10 w-[340px] xl:w-[400px] pointer-events-none animate-hero-ornament"
        aria-hidden="true"
      >
        <svg viewBox="0 0 360 520" className="w-full h-full" fill="none">
          <path
            d="M30 500V180C30 97.157 97.157 30 180 30C262.843 30 330 97.157 330 180V500"
            stroke="#C5A35A"
            strokeOpacity="0.42"
            strokeWidth="1.2"
          />
          <path
            d="M54 500V188C54 118.412 110.412 62 180 62C249.588 62 306 118.412 306 188V500"
            stroke="#F7EBC9"
            strokeOpacity="0.24"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle cx="180" cy="30" r="3" fill="#E3A43D" fillOpacity="0.8" />
        </svg>
      </div>

      <div className="relative z-10 site-wide-container pt-14 pb-12 sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-20">
        <div className="max-w-3xl">
          <p
            className={`text-xs sm:text-sm uppercase tracking-[0.16em] text-pale-gold font-semibold mb-4 animate-hero-ornament ${
              isTamil ? 'font-body-ta tracking-[0.06em]' : 'font-body-en'
            }`}
          >
            {t.hero.eyebrow}
          </p>

          <h1
            className={`${
              isTamil ? 'hero-headline-ta' : 'hero-headline-en'
            } text-warm-ivory animate-hero-title`}
          >
            <span className="block">{t.hero.headlineLine1}</span>
            <span className="block text-pale-gold">{t.hero.headlineLine2}</span>
          </h1>

          <div className="max-w-[240px] my-6 animate-hero-ornament">
            <OrnamentalDivider dark />
          </div>

          <p
            className={`${
              isTamil ? 'body-text-ta' : 'body-text-en'
            } text-temple-sandstone/95 max-w-2xl animate-hero-desc`}
          >
            {t.hero.description}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 animate-hero-cta">
            <Button
              href="#mission"
              variant="pale-gold"
              className={isTamil ? 'text-sm sm:text-base' : 'text-base'}
            >
              {t.hero.primaryCta}
            </Button>
            <Button
              href="#darshan"
              variant="dark-outline"
              className={isTamil ? 'text-sm sm:text-base' : 'text-base'}
            >
              {t.hero.secondaryCta}
            </Button>
          </div>

          {/* Hero Supporting Features */}
          <div className="mt-10 pt-7 border-t border-temple-brass/30 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {t.hero.pillars.map((pillar) => (
              <div
                key={pillar}
                className="rounded-lg bg-deep-kumkum/65 border border-temple-brass/30 px-3.5 py-2.5 text-center sm:text-left"
              >
                <span
                  className={`text-xs sm:text-sm font-medium text-pale-gold ${
                    isTamil ? 'font-body-ta' : 'font-body-en'
                  }`}
                >
                  {pillar}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-5 text-[11px] sm:text-xs text-temple-sandstone/75">
            {t.hero.illustrativeCaption} ({heroMedia.caption[language]})
          </p>
        </div>
      </div>
    </section>
  );
}
