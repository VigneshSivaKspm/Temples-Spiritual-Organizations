import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import visitorGuidelines from '../data/visitorGuidelines';

export default function VisitorGuide() {
  const { language, isTamil } = useLanguage();
  const [openId, setOpenId] = useState(visitorGuidelines[0].id);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {visitorGuidelines.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className="rounded-[12px] bg-white border border-natural-border overflow-hidden shadow-sm"
          >
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="w-full min-h-[56px] px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-soft-sand/50 transition-colors cursor-pointer"
            >
              <span
                className={`font-semibold text-sacred-charcoal text-base ${
                  isTamil ? 'font-body-ta' : 'font-body-en'
                }`}
              >
                {item.title[language]}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-sacred-maroon shrink-0 transition-transform duration-300 ${
                  isOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-5 pt-1 border-t border-natural-border/60 text-sm text-muted-stone leading-relaxed">
                <p className={isTamil ? 'font-body-ta' : 'font-body-en'}>
                  {item.summary[language]}
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
