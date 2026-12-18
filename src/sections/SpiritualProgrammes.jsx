import { useState } from 'react';
import { Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getMediaAsset } from '../assets/mediaMap';
import spiritualProgrammes from '../data/spiritualProgrammes';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import SpiritualProgramme from '../components/SpiritualProgramme';
import AccessibleModal from '../components/AccessibleModal';

export default function SpiritualProgrammes() {
  const { language, t, isTamil } = useLanguage();
  const [selected, setSelected] = useState(null);
  const selectedMedia = selected ? getMediaAsset(selected.imageKey) : null;

  return (
    <section id="spiritual-programmes" className="section-padding bg-warm-ivory">
      <div className="site-container">
        <SectionHeading
          eyebrow={t.programmes.eyebrow}
          title={t.programmes.heading}
          subtitle={t.programmes.intro}
        />

        <DemoNotice message={t.programmes.notice} variant="blush" className="max-w-4xl mx-auto mb-10" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {spiritualProgrammes.map((prog) => (
            <SpiritualProgramme
              key={prog.id}
              programme={prog}
              onSelect={setSelected}
            />
          ))}
        </div>

        <AccessibleModal
          isOpen={Boolean(selected)}
          onClose={() => setSelected(null)}
          title={selected ? selected.title[language] : ''}
        >
          {selected && (
            <div className="space-y-5">
              {selectedMedia && (
                <div className="rounded-[12px] overflow-hidden border border-natural-border aspect-[16/9]">
                  <img
                    src={selectedMedia.src}
                    alt={selectedMedia.alt[language]}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-md bg-soft-sand text-accessible-bronze border border-natural-border">
                <Clock className="w-4 h-4" aria-hidden="true" />
                <span>
                  {t.programmes.durationLabel}: {selected.duration[language]}
                </span>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-accessible-bronze mb-1.5">
                  {t.programmes.purposeLabel}
                </h4>
                <p className={`text-sacred-charcoal ${isTamil ? 'body-text-ta' : 'body-text-en'}`}>
                  {selected.purpose[language]}
                </p>
              </div>

              <DemoNotice message={t.programmes.notice} variant="blush" />
            </div>
          )}
        </AccessibleModal>
      </div>
    </section>
  );
}
