import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import faqs from '../data/faqs';

export default function FAQAccordion() {
  const { language, isTamil } = useLanguage();
  const [openId, setOpenId] = useState(faqs[0].id);

  return (
    <div className="max-w-4xl mx-auto space-y-3">
      {faqs.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <div
            key={faq.id}
            className="rounded-[12px] bg-white border border-natural-border shadow-sm overflow-hidden"
          >
            <h3>
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                aria-expanded={isOpen}
                aria-controls={`${faq.id}-panel`}
                id={`${faq.id}-btn`}
                className="w-full min-h-[58px] px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-soft-sand/50 transition-colors cursor-pointer"
              >
                <span
                  className={`font-semibold text-sacred-charcoal text-base sm:text-[17px] ${
                    isTamil ? 'font-body-ta' : 'font-body-en'
                  }`}
                >
                  {faq.question[language]}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-sacred-maroon shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            {isOpen && (
              <div
                id={`${faq.id}-panel`}
                role="region"
                aria-labelledby={`${faq.id}-btn`}
                className="px-5 sm:px-6 pb-5 pt-2 border-t border-natural-border/60 text-muted-stone leading-relaxed"
              >
                <p className={isTamil ? 'body-text-ta' : 'body-text-en'}>
                  {faq.answer[language]}
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
