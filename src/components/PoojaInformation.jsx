import { useLanguage } from '../context/LanguageContext';
import AccessibleModal from './AccessibleModal';
import DemoNotice from './DemoNotice';
import { getMediaAsset } from '../assets/mediaMap';

export default function PoojaInformation({ pooja, onClose }) {
  const { language, t, isTamil } = useLanguage();
  const media = pooja ? getMediaAsset(pooja.imageKey) : null;

  return (
    <AccessibleModal
      isOpen={Boolean(pooja)}
      onClose={onClose}
      title={pooja ? pooja.title[language] : ''}
    >
      {pooja && (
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
            {pooja.description[language]}
          </p>

          <div className="rounded-[10px] bg-pale-gold/55 border border-temple-brass/45 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-accessible-bronze mb-1">
              {t.pooja.practiceLabel}
            </p>
            <p
              className={`text-sm text-sacred-charcoal ${
                isTamil ? 'font-body-ta' : 'font-body-en'
              }`}
            >
              {pooja.practiceNotice[language]}
            </p>
          </div>

          <DemoNotice message={t.pooja.notice} variant="blush" />
        </div>
      )}
    </AccessibleModal>
  );
}
