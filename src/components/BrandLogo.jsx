import { useLanguage } from '../context/LanguageContext';

export default function BrandLogo({
  variant = 'header',
  showDescriptor = false,
  lightText = false,
}) {
  const { language, brand } = useLanguage();
  const orgName = brand.organisationName[language] || brand.organisationName.en;
  const descriptor = brand.descriptor[language] || brand.descriptor.en;

  const imgHeightClass =
    variant === 'mobile-header'
      ? 'h-[36px] sm:h-[38px]'
      : variant === 'footer'
      ? 'h-[46px]'
      : 'h-[38px] lg:h-[46px]';

  return (
    <div className="inline-flex items-center gap-3 min-w-0">
      <div
        className={`shrink-0 rounded-md p-1 flex items-center justify-center ${
          lightText
            ? 'bg-warm-ivory/95 border border-temple-brass/40'
            : 'bg-white border border-natural-border/80'
        }`}
      >
        <img
          src={brand.localLogoAsset}
          onError={(e) => {
            if (e.currentTarget.src !== brand.officialLogoUrl) {
              e.currentTarget.src = brand.officialLogoUrl;
            }
          }}
          alt={`${orgName} official logo`}
          className={`${imgHeightClass} w-auto object-contain block`}
          decoding="async"
        />
      </div>
      <div className="min-w-0">
        <span
          className={`block font-semibold tracking-tight leading-tight truncate ${
            language === 'ta'
              ? 'font-display-ta text-[15px] sm:text-[17px]'
              : 'font-display-en text-[18px] sm:text-[21px]'
          } ${lightText ? 'text-warm-ivory' : 'text-sacred-charcoal'}`}
        >
          {orgName}
        </span>
        {showDescriptor && (
          <span
            className={`block text-[11px] sm:text-xs leading-snug truncate ${
              lightText ? 'text-temple-sandstone/85' : 'text-muted-stone'
            } ${language === 'ta' ? 'font-body-ta' : 'font-body-en'}`}
          >
            {descriptor}
          </span>
        )}
      </div>
    </div>
  );
}
