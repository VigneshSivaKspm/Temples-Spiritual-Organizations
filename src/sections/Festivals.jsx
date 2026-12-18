import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import festivals from '../data/festivals';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import FestivalCard from '../components/FestivalCard';
import FestivalDetails from '../components/FestivalDetails';

const TRADITION_FILTERS = [
  { id: 'all', en: 'All Traditions', ta: 'அனைத்து மரபுகளும்' },
  { id: 'shiva', en: 'Shiva & Light', ta: 'சிவ & தீப மரபுகள்' },
  { id: 'murugan', en: 'Murugan & Tamil', ta: 'முருகன் & தமிழ் மரபுகள்' },
  { id: 'amman', en: 'Amman & Navaratri', ta: 'அம்மன் & நவராத்திரி' },
  { id: 'vishnu', en: 'Vishnu & Ganesha', ta: 'விஷ்ணு & விநாயகர்' },
];

export default function Festivals() {
  const { language, t, isTamil } = useLanguage();
  const [filter, setFilter] = useState('all');
  const [selectedFestival, setSelectedFestival] = useState(null);

  const visibleFestivals = festivals.filter((fest) => {
    if (filter === 'all') return true;
    if (filter === 'shiva') return fest.tradition === 'shiva' || fest.tradition === 'lights';
    if (filter === 'murugan') return fest.tradition === 'murugan' || fest.tradition === 'tamil';
    if (filter === 'amman') return fest.tradition === 'amman';
    if (filter === 'vishnu') return fest.tradition === 'vishnu' || fest.tradition === 'ganesha';
    return true;
  });

  return (
    <section id="festivals" className="section-padding bg-warm-ivory">
      <div className="site-container">
        <SectionHeading
          eyebrow={t.festivals.eyebrow}
          title={t.festivals.heading}
          subtitle={t.festivals.intro}
        />

        <DemoNotice
          message={`${t.festivals.notice} ${t.festivals.dateNote}`}
          variant="blush"
          className="max-w-4xl mx-auto mb-8"
        />

        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
          {TRADITION_FILTERS.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(item.id)}
                className={`min-h-[44px] px-4 py-2 rounded-full border text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-sacred-maroon text-white border-sacred-maroon'
                    : 'bg-white text-sacred-charcoal border-natural-border hover:border-antique-copper'
                } ${isTamil ? 'font-body-ta' : 'font-body-en'}`}
              >
                {item[language]}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleFestivals.map((fest) => (
            <FestivalCard
              key={fest.id}
              festival={fest}
              onSelect={setSelectedFestival}
            />
          ))}
        </div>

        <FestivalDetails
          festival={selectedFestival}
          onClose={() => setSelectedFestival(null)}
        />
      </div>
    </section>
  );
}
