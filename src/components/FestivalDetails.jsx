import { CalendarDays } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import AccessibleModal from './AccessibleModal';
import DemoNotice from './DemoNotice';
import { getMediaAsset } from '../assets/mediaMap';

export default function FestivalDetails({ festival, onClose }) {
  const { language, t, isTamil } = useLanguage();
  const media = festival ? getMediaAsset(festival.imageKey) : null;

  return (
    <AccessibleModal
      isOpen={Boolean(festival)}
      onClose={onClose}
      title={festival ? festival.name[language] : ''}
    >
      {festival && (
        <div className="space-y-5">
          {media && (
            <div className="rounded-[12px] overflow-hidden border border-natural-border aspect-[16/9]">
              <img
                src={media.src}
                alt={media.alt[language]}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <p
            className={`text-sacred-charcoal ${
              isTamil ? 'body-text-ta' : 'body-text-en'
            }`}
          >
            {festival.description[language]}
          </p>

          <div className="rounded-[10px] bg-soft-sand/75 border border-natural-border p-4 sm:p-5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-accessible-bronze mb-3 flex items-center gap-2">
              <CalendarDays className="w-4 h-4" aria-hidden="true" />
              <span>{t.festivals.activitiesLabel}</span>
            </h4>
            <ul className="space-y-2">
              {festival.activities[language].map((act) => (
                <li
                  key={act}
                  className={`text-sm sm:text-base text-sacred-charcoal flex items-start gap-2 ${
                    isTamil ? 'font-body-ta' : 'font-body-en'
                  }`}
                >
                  <span className="text-sacred-maroon font-bold" aria-hidden="true">
                    •
                  </span>
                  <span>{act}</span>
                </li>
              ))}
            </ul>
          </div>

          <DemoNotice message={`${t.festivals.notice} ${t.festivals.dateNote}`} variant="blush" />
        </div>
      )}
    </AccessibleModal>
  );
}
