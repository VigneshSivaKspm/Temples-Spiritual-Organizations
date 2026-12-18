import { MapPin, Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import LanguageSelector from './LanguageSelector';

export default function UtilityBar() {
  const { t, isTamil } = useLanguage();

  return (
    <div className="bg-deep-kumkum text-warm-ivory border-b border-temple-brass/25">
      <div className="site-wide-container py-2 flex items-center justify-between gap-3 text-xs sm:text-[13px]">
        <p
          className={`hidden md:block text-temple-sandstone/95 tracking-wide ${
            isTamil ? 'font-body-ta' : 'font-body-en'
          }`}
        >
          {t.utility.motto}
        </p>

        <div className="flex items-center justify-between md:justify-end gap-3 sm:gap-5 w-full md:w-auto">
          <a
            href="#darshan"
            className="inline-flex items-center gap-1.5 text-pale-gold hover:text-white transition-colors py-1"
          >
            <Clock className="w-3.5 h-3.5 shrink-0 text-saffron-amber" aria-hidden="true" />
            <span className={isTamil ? 'font-body-ta' : 'font-body-en'}>
              {t.utility.scheduleLink}
            </span>
          </a>

          <span
            className="hidden lg:inline-flex items-center px-2 py-0.5 rounded bg-white/10 text-[11px] text-temple-sandstone border border-temple-brass/30"
          >
            {t.utility.demoTag}
          </span>

          <span className="hidden sm:inline-flex items-center gap-1 text-temple-sandstone/90">
            <MapPin className="w-3.5 h-3.5 shrink-0 text-temple-brass" aria-hidden="true" />
            <span className={isTamil ? 'font-body-ta' : 'font-body-en'}>
              {t.utility.location}
            </span>
          </span>

          <LanguageSelector variant="dark" compact />
        </div>
      </div>
    </div>
  );
}
