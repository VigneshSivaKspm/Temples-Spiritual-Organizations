import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getMediaAsset } from '../assets/mediaMap';

export default function ArticlePreview({ article, onRead }) {
  const { language, t, isTamil } = useLanguage();
  const media = getMediaAsset(article.imageKey);

  return (
    <article
      className="group bg-white rounded-[12px] border border-natural-border overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
      data-aos="fade-up"
    >
      <div>
        <div className="aspect-[16/10] overflow-hidden bg-temple-sandstone">
          <img
            src={media.src}
            alt={media.alt[language]}
            loading="lazy"
            className="w-full h-full object-cover temple-image-zoom"
          />
        </div>
        <div className="p-5">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-accessible-bronze">
            {article.category[language]}
          </span>
          <h3
            className={`mt-1.5 text-sacred-maroon ${
              isTamil ? 'supporting-heading-ta' : 'supporting-heading-en'
            }`}
          >
            {article.title[language]}
          </h3>
          <p
            className={`mt-2 text-sm text-muted-stone leading-relaxed ${
              isTamil ? 'font-body-ta' : 'font-body-en'
            }`}
          >
            {article.summary[language]}
          </p>
        </div>
      </div>

      <div className="px-5 pb-5 pt-2 border-t border-natural-border/60">
        <button
          type="button"
          onClick={() => onRead(article)}
          className={`w-full min-h-[44px] inline-flex items-center justify-between gap-2 text-sm font-semibold text-sacred-maroon hover:text-deep-kumkum cursor-pointer ${
            isTamil ? 'font-body-ta' : 'font-body-en'
          }`}
        >
          <span>{t.insights.readMore}</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
