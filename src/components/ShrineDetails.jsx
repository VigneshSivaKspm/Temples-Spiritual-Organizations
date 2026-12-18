import { CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import AccessibleModal from './AccessibleModal';
import DemoNotice from './DemoNotice';

export default function ShrineDetails({ shrine, onClose }) {
  const { language, t, isTamil } = useLanguage();

  return (
    <AccessibleModal
      isOpen={Boolean(shrine)}
      onClose={onClose}
      title={shrine ? `${shrine.subtitle[language]} — ${shrine.name[language]}` : ''}
    >
      {shrine && (
        <div className="space-y-5">
          <DemoNotice message={t.deities.notice} variant="blush" />

          <p
            className={`text-sacred-charcoal ${
              isTamil ? 'body-text-ta' : 'body-text-en'
            }`}
          >
            {shrine.description[language]}
          </p>

          <div className="rounded-[10px] bg-soft-sand/70 border border-natural-border p-4 sm:p-5">
            <h4
              className={`text-sm font-semibold uppercase tracking-wider text-accessible-bronze mb-3 ${
                isTamil ? 'font-body-ta tracking-normal' : 'font-body-en'
              }`}
            >
              {t.deities.worshipHeading}
            </h4>
            <ul className="space-y-2">
              {shrine.worshipCategories[language].map((cat) => (
                <li
                  key={cat}
                  className={`flex items-start gap-2.5 text-sm sm:text-base text-sacred-charcoal ${
                    isTamil ? 'font-body-ta' : 'font-body-en'
                  }`}
                >
                  <CheckCircle2
                    className="w-4 h-4 text-temple-green shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{cat}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-xs text-muted-stone">{t.deities.shrineDisclaimer}</p>
        </div>
      )}
    </AccessibleModal>
  );
}
