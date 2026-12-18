import { useState } from 'react';
import { Camera } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import galleryItems from '../data/gallery';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import GalleryLightbox from '../components/GalleryLightbox';

export default function Gallery() {
  const { language, t, isTamil } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(null);

  const featured = galleryItems[0];
  const rest = galleryItems.slice(1);

  return (
    <section
      id="gallery"
      className="section-padding temple-stone-texture border-y border-natural-border"
    >
      <div className="site-container">
        <SectionHeading
          eyebrow={t.gallery.eyebrow}
          title={t.gallery.heading}
          subtitle={t.gallery.intro}
        />

        <DemoNotice message={t.gallery.notice} variant="ivory" className="max-w-4xl mx-auto mb-10" />

        {/* Panoramic Featured Photo */}
        <div className="mb-5" data-aos="fade-up">
          <button
            type="button"
            onClick={() => setActiveIndex(0)}
            aria-label={`${t.gallery.openImage}: ${featured.title[language]}`}
            className="group relative w-full rounded-[16px] overflow-hidden border border-antique-copper/45 bg-deep-kumkum shadow-sm text-left cursor-pointer block"
          >
            <div className="aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden">
              <img
                src={featured.src}
                alt={featured.alt[language]}
                loading="lazy"
                className="w-full h-full object-cover temple-image-zoom opacity-95"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-sacred-charcoal/90 via-sacred-charcoal/55 to-transparent p-5 sm:p-7 text-warm-ivory flex items-end justify-between gap-4">
              <div>
                <p
                  className={`font-semibold text-lg sm:text-2xl ${
                    isTamil ? 'font-display-ta' : 'font-display-en'
                  }`}
                >
                  {featured.title[language]}
                </p>
                <p className="text-xs sm:text-sm text-temple-sandstone mt-1">
                  {featured.caption[language]}
                </p>
              </div>
              <span className="shrink-0 w-10 h-10 rounded-full bg-white/15 border border-pale-gold/40 inline-flex items-center justify-center text-pale-gold">
                <Camera className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>
          </button>
        </div>

        {/* Supporting Gallery Grid (13 distinct items -> 14 total) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {rest.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx + 1)}
              aria-label={`${t.gallery.openImage}: ${item.title[language]}`}
              className="group relative rounded-[14px] overflow-hidden border border-antique-copper/35 bg-white shadow-sm text-left cursor-pointer flex flex-col"
              data-aos="fade-up"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-temple-sandstone">
                <img
                  src={item.src}
                  alt={item.alt[language]}
                  loading="lazy"
                  className="w-full h-full object-cover temple-image-zoom"
                />
              </div>
              <div className="p-3.5 flex-1 flex flex-col justify-between">
                <p
                  className={`font-semibold text-sm text-sacred-maroon ${
                    isTamil ? 'font-body-ta' : 'font-body-en'
                  }`}
                >
                  {item.title[language]}
                </p>
                <p className="text-[11px] text-muted-stone mt-1 line-clamp-1">
                  {item.attribution}
                </p>
              </div>
            </button>
          ))}
        </div>

        <GalleryLightbox
          items={galleryItems}
          activeIndex={activeIndex}
          onClose={() => setActiveIndex(null)}
          onNavigate={setActiveIndex}
        />
      </div>
    </section>
  );
}
