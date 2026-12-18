import { useLanguage } from '../context/LanguageContext';
import OrnamentalDivider from './OrnamentalDivider';

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  dark = false,
  showDivider = true,
}) {
  const { isTamil } = useLanguage();
  const isCentered = align === 'center';

  return (
    <div
      className={`max-w-3xl ${isCentered ? 'mx-auto text-center' : 'text-left'} mb-10 lg:mb-14`}
      data-aos="fade-up"
    >
      {eyebrow && (
        <p
          className={`uppercase tracking-[0.14em] text-xs sm:text-sm font-semibold mb-3 ${
            dark ? 'text-pale-gold' : 'text-accessible-bronze'
          } ${isTamil ? 'font-body-ta tracking-[0.06em]' : 'font-body-en'}`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`${
          isTamil ? 'section-heading-ta' : 'section-heading-en'
        } ${dark ? 'text-warm-ivory' : 'text-sacred-charcoal'}`}
      >
        {title}
      </h2>
      {showDivider && (
        <div className={`mt-4 mb-5 ${isCentered ? 'max-w-[220px] mx-auto' : 'max-w-[180px]'}`}>
          <OrnamentalDivider dark={dark} />
        </div>
      )}
      {subtitle && (
        <p
          className={`${
            isTamil ? 'body-text-ta' : 'body-text-en'
          } ${dark ? 'text-temple-sandstone/90' : 'text-muted-stone'}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
