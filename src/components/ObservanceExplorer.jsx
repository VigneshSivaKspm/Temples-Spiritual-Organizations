import { useState } from 'react';
import { CalendarDays } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import spiritualObservances from '../data/spiritualObservances';

export default function ObservanceExplorer() {
  const { language, isTamil } = useLanguage();
  const [activeId, setActiveId] = useState(spiritualObservances[0].id);

  const active =
    spiritualObservances.find((item) => item.id === activeId) || spiritualObservances[0];

  return (
    <div className="space-y-6">
      <div
        className="grid grid-cols-2 sm:grid-cols-4 gap-3"
        role="tablist"
        aria-label={isTamil ? 'சிறப்பு விரத வகைகள்' : 'Spiritual observance categories'}
      >
        {spiritualObservances.map((item) => {
          const selected = item.id === active.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveId(item.id)}
              className={`min-h-[54px] px-3.5 py-2.5 rounded-[10px] border text-left transition-all cursor-pointer ${
                selected
                  ? 'bg-sacred-maroon text-white border-sacred-maroon shadow-sm'
                  : 'bg-white text-sacred-charcoal border-natural-border hover:border-antique-copper hover:bg-soft-sand/60'
              }`}
            >
              <span
                className={`block font-semibold text-sm sm:text-[15px] ${
                  isTamil ? 'font-body-ta' : 'font-body-en'
                }`}
              >
                {item[language]}
              </span>
              <span
                className={`block text-[11px] mt-0.5 ${
                  selected ? 'text-pale-gold' : 'text-muted-stone'
                }`}
              >
                {item[language === 'ta' ? 'en' : 'ta']}
              </span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        className="rounded-[12px] bg-white border border-antique-copper/40 p-6 sm:p-8 shadow-sm"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-natural-border">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-accessible-bronze">
              {active.rhythm[language]}
            </p>
            <h3
              className={`mt-1 text-sacred-maroon ${
                isTamil ? 'supporting-heading-ta' : 'supporting-heading-en'
              }`}
            >
              {active[language]} — {active[language === 'ta' ? 'en' : 'ta']}
            </h3>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full bg-soft-sand text-sacred-charcoal border border-natural-border">
            <CalendarDays className="w-3.5 h-3.5 text-sacred-maroon" aria-hidden="true" />
            <span>{isTamil ? 'பண்பாட்டுத் தகவல்' : 'Cultural Overview'}</span>
          </span>
        </div>

        <p
          className={`text-sacred-charcoal ${
            isTamil ? 'body-text-ta' : 'body-text-en'
          }`}
        >
          {active.description[language]}
        </p>
      </div>
    </div>
  );
}
