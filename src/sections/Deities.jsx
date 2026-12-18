import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import deities from '../data/deities';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import ShrineCard from '../components/ShrineCard';
import ShrineDetails from '../components/ShrineDetails';

export default function Deities() {
  const { t } = useLanguage();
  const [selectedShrine, setSelectedShrine] = useState(null);

  return (
    <section
      id="deities"
      className="section-padding temple-stone-texture border-y border-natural-border"
    >
      <div className="site-container">
        <SectionHeading
          eyebrow={t.deities.eyebrow}
          title={t.deities.heading}
          subtitle={t.deities.intro}
        />

        <DemoNotice message={t.deities.notice} variant="ivory" className="max-w-4xl mx-auto mb-10" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {deities.map((shrine) => (
            <ShrineCard
              key={shrine.id}
              shrine={shrine}
              onSelect={setSelectedShrine}
            />
          ))}
        </div>

        <ShrineDetails
          shrine={selectedShrine}
          onClose={() => setSelectedShrine(null)}
        />
      </div>
    </section>
  );
}
