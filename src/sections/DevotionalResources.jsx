import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import devotionalResources from '../data/devotionalResources';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import DevotionalResource from '../components/DevotionalResource';

const RESOURCE_TABS = [
  { id: 'all', en: 'All Resources', ta: 'அனைத்து வளங்களும்' },
  { id: 'literature', en: 'Literature', ta: 'இலக்கியம்' },
  { id: 'music', en: 'Music & Instruments', ta: 'இசை & கருவிகள்' },
  { id: 'heritage', en: 'Heritage & Festivals', ta: 'பாரம்பரியம் & திருவிழா' },
  { id: 'reflection', en: 'Reflection', ta: 'அமைதிச் சிந்தனை' },
];

export default function DevotionalResources() {
  const { language, t, isTamil } = useLanguage();
  const [activeTab, setActiveTab] = useState('all');

  const visibleResources =
    activeTab === 'all'
      ? devotionalResources
      : devotionalResources.filter((item) => item.category === activeTab);

  return (
    <section
      id="resources"
      className="section-padding bg-soft-sand border-y border-natural-border"
    >
      <div className="site-container">
        <SectionHeading
          eyebrow={t.resources.eyebrow}
          title={t.resources.heading}
          subtitle={t.resources.intro}
        />

        <DemoNotice message={t.resources.notice} variant="ivory" className="max-w-4xl mx-auto mb-8" />

        <div
          className="flex flex-wrap items-center justify-center gap-2.5 mb-10"
          role="tablist"
          aria-label={t.resources.eyebrow}
        >
          {RESOURCE_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[44px] px-4 py-2 rounded-full border text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-sacred-maroon text-white border-sacred-maroon'
                    : 'bg-white text-sacred-charcoal border-natural-border hover:border-antique-copper'
                } ${isTamil ? 'font-body-ta' : 'font-body-en'}`}
              >
                {tab[language]}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {visibleResources.map((res) => (
            <DevotionalResource key={res.id} resource={res} />
          ))}
        </div>
      </div>
    </section>
  );
}
