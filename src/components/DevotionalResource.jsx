import { BookOpen, Music, Compass, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getMediaAsset } from '../assets/mediaMap';

export default function DevotionalResource({ resource }) {
  const { language, isTamil } = useLanguage();
  const media = getMediaAsset(resource.imageKey);

  const Icon =
    resource.category === 'music'
      ? Music
      : resource.category === 'heritage'
      ? Compass
      : resource.category === 'reflection'
      ? Sparkles
      : BookOpen;

  return (
    <article
      className="bg-white rounded-[12px] border border-natural-border overflow-hidden shadow-sm flex flex-col sm:flex-row"
      data-aos="fade-up"
    >
      <div className="sm:w-44 md:w-48 shrink-0 aspect-[16/10] sm:aspect-auto bg-temple-sandstone overflow-hidden">
        <img
          src={media.src}
          alt={media.alt[language]}
          loading="lazy"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accessible-bronze">
              <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{resource.categoryLabel[language]}</span>
            </span>
            <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-soft-sand text-sacred-charcoal border border-natural-border">
              {resource.format[language]}
            </span>
          </div>

          <h3
            className={`text-sacred-maroon ${
              isTamil ? 'supporting-heading-ta' : 'supporting-heading-en'
            }`}
          >
            {resource.title[language]}
          </h3>
          <p
            className={`mt-2 text-sm text-muted-stone leading-relaxed ${
              isTamil ? 'font-body-ta' : 'font-body-en'
            }`}
          >
            {resource.summary[language]}
          </p>
        </div>
      </div>
    </article>
  );
}
