import { Clock, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getMediaAsset } from '../assets/mediaMap';

export default function SpiritualProgramme({ programme, onSelect }) {
  const { language, t, isTamil } = useLanguage();
  const media = getMediaAsset(programme.imageKey);

  return (
    <article
      className="group bg-white rounded-[12px] border border-natural-border overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
      data-aos="fade-up"
    >
      <div>
        <div className="aspect-[16/10] overflow-hidden bg-temple-sandstone">
          <img
            src={media.src}
            alt={media.alt[language]}
            loading="lazy"
            className="w-full h-full object-cover temple-image-zoom"
          />
        </div>
        <div className="p-5">
          <div className="flex items-center gap-1.5 text-xs font-medium text-accessible-bronze mb-2">
            <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{programme.duration[language]}</span>
          </div>
          <h3
            className={`text-sacred-maroon ${
              isTamil ? 'supporting-heading-ta' : 'supporting-heading-en'
            }`}
          >
            {programme.title[language]}
          </h3>
          <p className="text-xs text-muted-stone mt-0.5">
            {programme.title[language === 'ta' ? 'en' : 'ta']}
          </p>
          <p
            className={`mt-2.5 text-sm text-muted-stone leading-relaxed ${
              isTamil ? 'font-body-ta' : 'font-body-en'
            }`}
          >
            {programme.purpose[language]}
          </p>
        </div>
      </div>

      <div className="px-5 pb-5 pt-2 border-t border-natural-border/60">
        <button
          type="button"
          onClick={() => onSelect(programme)}
          className={`w-full min-h-[44px] inline-flex items-center justify-between gap-2 text-sm font-semibold text-sacred-maroon hover:text-deep-kumkum cursor-pointer ${
            isTamil ? 'font-body-ta' : 'font-body-en'
          }`}
        >
          <span>{t.programmes.cta}</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
