import { Utensils, BookOpen, HeartHandshake, Users, Leaf, HandHeart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getMediaAsset } from '../assets/mediaMap';
import {
  communityServiceCategories,
  communityServiceOutputs,
} from '../data/communityService';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import Button from '../components/Button';

const ICON_MAP = {
  Utensils,
  BookOpen,
  HeartHandshake,
  Users,
  Leaf,
  HandHeart,
};

export default function Annadhanam() {
  const { language, t, isTamil } = useLanguage();
  const mealMedia = getMediaAsset('annadhanam');

  return (
    <section id="annadhanam" className="section-padding bg-warm-ivory">
      <div className="site-container">
        <SectionHeading
          eyebrow={t.annadhanam.eyebrow}
          title={t.annadhanam.heading}
          subtitle={t.annadhanam.intro}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
          <div className="lg:col-span-6" data-aos="fade-up">
            <figure className="rounded-[16px] overflow-hidden border border-temple-green/35 bg-white shadow-sm">
              <div className="aspect-[16/10] bg-temple-sandstone overflow-hidden">
                <img
                  src={mealMedia.src}
                  alt={mealMedia.alt[language]}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="p-4 border-t border-natural-border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-muted-stone">
                <span className="font-semibold text-temple-green">
                  {t.annadhanam.programmeName}
                </span>
                <span>{mealMedia.attribution}</span>
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-6 space-y-5" data-aos="fade-up">
            <DemoNotice message={t.annadhanam.notice} variant="blush" />

            <div className="grid grid-cols-2 gap-4">
              {communityServiceOutputs.map((item) => (
                <div
                  key={item.id}
                  className="rounded-[11px] bg-white border border-natural-border p-4 sm:p-5 shadow-sm"
                >
                  <p className="text-2xl sm:text-3xl font-semibold font-display-en text-temple-green">
                    {item.sampleFigure}
                  </p>
                  <p
                    className={`mt-1 font-semibold text-sm text-sacred-charcoal ${
                      isTamil ? 'font-body-ta' : 'font-body-en'
                    }`}
                  >
                    {item.label[language]}
                  </p>
                  <p className="mt-0.5 text-[11px] text-muted-stone">
                    {item.note[language]}
                  </p>
                </div>
              ))}
            </div>

            <Button href="#volunteers" variant="primary">
              {t.annadhanam.cta}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {communityServiceCategories.map((cat) => {
            const Icon = ICON_MAP[cat.icon] || Utensils;
            return (
              <article
                key={cat.id}
                className="rounded-[12px] bg-white border border-natural-border p-5 shadow-sm"
                data-aos="fade-up"
              >
                <div className="w-10 h-10 rounded-lg bg-temple-green/10 text-temple-green flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3
                  className={`font-semibold text-sacred-charcoal text-base sm:text-lg ${
                    isTamil ? 'font-body-ta' : 'font-body-en'
                  }`}
                >
                  {cat.title[language]}
                </h3>
                <p
                  className={`mt-2 text-sm text-muted-stone leading-relaxed ${
                    isTamil ? 'font-body-ta' : 'font-body-en'
                  }`}
                >
                  {cat.description[language]}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
