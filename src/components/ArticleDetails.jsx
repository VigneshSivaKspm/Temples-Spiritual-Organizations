import { useLanguage } from '../context/LanguageContext';
import AccessibleModal from './AccessibleModal';
import { getMediaAsset } from '../assets/mediaMap';

export default function ArticleDetails({ article, onClose }) {
  const { language, t, isTamil } = useLanguage();
  const media = article ? getMediaAsset(article.imageKey) : null;

  return (
    <AccessibleModal
      isOpen={Boolean(article)}
      onClose={onClose}
      title={article ? article.title[language] : ''}
      maxWidthClass="max-w-3xl"
    >
      {article && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-accessible-bronze">
              {article.category[language]}
            </span>
            <span className="text-xs font-medium px-2.5 py-1 rounded bg-soft-sand text-sacred-charcoal border border-natural-border">
              {t.common.illustrativeLabel}
            </span>
          </div>

          {media && (
            <div className="rounded-[12px] overflow-hidden border border-natural-border aspect-[16/9]">
              <img
                src={media.src}
                alt={media.alt[language]}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="space-y-4">
            {article.body[language].map((para, idx) => (
              <p
                key={idx}
                className={`text-sacred-charcoal ${
                  isTamil ? 'body-text-ta' : 'body-text-en'
                }`}
              >
                {para}
              </p>
            ))}
          </div>
        </div>
      )}
    </AccessibleModal>
  );
}
