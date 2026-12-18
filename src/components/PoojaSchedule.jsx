import { Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import poojaSchedule from '../data/poojaSchedule';

export default function PoojaSchedule() {
  const { language, t, isTamil } = useLanguage();

  const morningPoojas = poojaSchedule.filter((p) => p.period === 'morning');
  const eveningPoojas = poojaSchedule.filter((p) => p.period === 'evening');

  const renderGroup = (label, items, tone) => (
    <div>
      <div
        className={`px-5 sm:px-6 py-2.5 text-xs font-semibold uppercase tracking-wider border-b border-natural-border ${
          tone === 'morning'
            ? 'bg-pale-gold/45 text-accessible-bronze'
            : 'bg-lotus-blush/60 text-sacred-maroon'
        } ${isTamil ? 'font-body-ta tracking-normal text-[13px]' : 'font-body-en'}`}
      >
        {label}
      </div>
      <div className="divide-y divide-natural-border/75">
        {items.map((item) => (
          <div
            key={item.id}
            className="px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-warm-ivory/60 transition-colors"
          >
            <div>
              <p
                className={`font-semibold text-sacred-charcoal text-[15px] sm:text-base ${
                  isTamil ? 'font-body-ta' : 'font-body-en'
                }`}
              >
                {item.category[language]}
              </p>
              <p
                className={`text-sm text-muted-stone mt-0.5 ${
                  isTamil ? 'font-body-ta' : 'font-body-en'
                }`}
              >
                {item.note[language]}
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 text-sacred-maroon font-semibold schedule-text shrink-0">
              <Clock className="w-4 h-4 text-antique-copper" aria-hidden="true" />
              <span>{item.timing[language]}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="rounded-[12px] bg-white border border-antique-copper/40 shadow-sm overflow-hidden">
      <div className="bg-soft-sand/90 px-5 sm:px-6 py-4 border-b border-natural-border flex items-center justify-between gap-2">
        <h3
          className={`${
            isTamil ? 'supporting-heading-ta' : 'supporting-heading-en'
          } text-sacred-maroon`}
        >
          {t.darshan.poojaTitle}
        </h3>
      </div>
      {renderGroup(t.darshan.morningLabel, morningPoojas, 'morning')}
      {renderGroup(t.darshan.eveningLabel, eveningPoojas, 'evening')}
    </div>
  );
}
