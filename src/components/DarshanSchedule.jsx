import { Sun, Moon } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import darshanSessions from '../data/darshan';

export default function DarshanSchedule() {
  const { language, t, isTamil } = useLanguage();

  return (
    <div className="rounded-[12px] bg-white border border-antique-copper/40 shadow-sm overflow-hidden">
      <div className="bg-soft-sand/90 px-5 sm:px-6 py-4 border-b border-natural-border flex items-center justify-between gap-2">
        <h3
          className={`${
            isTamil ? 'supporting-heading-ta' : 'supporting-heading-en'
          } text-sacred-maroon`}
        >
          {t.darshan.darshanTitle}
        </h3>
        <span className="text-xs font-medium px-2.5 py-1 rounded bg-pale-gold text-deep-kumkum border border-temple-brass/40">
          {t.common.illustrativeLabel}
        </span>
      </div>

      <div className="divide-y divide-natural-border/80">
        {darshanSessions.map((item) => {
          const isMorning = item.period === 'morning';
          return (
            <div key={item.id} className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3.5">
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border ${
                    isMorning
                      ? 'bg-pale-gold/70 border-temple-brass/45 text-accessible-bronze'
                      : 'bg-lotus-blush border-sacred-maroon/25 text-sacred-maroon'
                  }`}
                >
                  {isMorning ? (
                    <Sun className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <Moon className="w-5 h-5" aria-hidden="true" />
                  )}
                </div>
                <div>
                  <p
                    className={`font-semibold text-sacred-charcoal text-base sm:text-lg ${
                      isTamil ? 'font-body-ta' : 'font-body-en'
                    }`}
                  >
                    {item.session[language]}
                  </p>
                  <p
                    className={`text-sm text-muted-stone mt-0.5 ${
                      isTamil ? 'font-body-ta' : 'font-body-en'
                    }`}
                  >
                    {item.description[language]}
                  </p>
                </div>
              </div>

              <div className="sm:text-right shrink-0 pl-[54px] sm:pl-0">
                <span className="inline-block px-3.5 py-1.5 rounded-md bg-warm-ivory border border-antique-copper/35 text-sacred-maroon font-semibold schedule-text">
                  {item.timing[language]}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
