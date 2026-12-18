import { useState } from 'react';
import { HandHeart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { volunteerInterests, volunteerRoles } from '../data/volunteerRoles';

export default function VolunteerSelector() {
  const { language, t, isTamil } = useLanguage();
  const [selectedInterest, setSelectedInterest] = useState('all');

  const visibleRoles =
    selectedInterest === 'all'
      ? volunteerRoles
      : volunteerRoles.filter((role) => role.interest === selectedInterest);

  return (
    <div className="space-y-7">
      <div>
        <p
          className={`text-sm font-semibold text-sacred-charcoal mb-3 ${
            isTamil ? 'font-body-ta' : 'font-body-en'
          }`}
        >
          {t.volunteers.selectorLabel}
        </p>
        <div className="flex flex-wrap gap-2.5">
          {volunteerInterests.map((interest) => {
            const active = selectedInterest === interest.id;
            return (
              <button
                key={interest.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedInterest(interest.id)}
                className={`min-h-[44px] px-4 py-2 rounded-full border text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-temple-green text-white border-temple-green shadow-sm'
                    : 'bg-white text-sacred-charcoal border-natural-border hover:border-temple-green/60 hover:bg-soft-sand/60'
                } ${isTamil ? 'font-body-ta' : 'font-body-en'}`}
              >
                {interest[language]}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {visibleRoles.map((role) => (
          <article
            key={role.id}
            className="rounded-[12px] bg-white border border-natural-border p-5 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="w-9 h-9 rounded-lg bg-temple-green/10 text-temple-green flex items-center justify-center mb-3">
                <HandHeart className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3
                className={`font-semibold text-sacred-charcoal text-base ${
                  isTamil ? 'font-body-ta' : 'font-body-en'
                }`}
              >
                {role.title[language]}
              </h3>
              <p
                className={`mt-2 text-sm text-muted-stone leading-relaxed ${
                  isTamil ? 'font-body-ta' : 'font-body-en'
                }`}
              >
                {role.description[language]}
              </p>
            </div>
            <p className="mt-4 pt-3 border-t border-natural-border/70 text-[11px] font-medium text-accessible-bronze uppercase tracking-wider">
              {t.common.illustrativeLabel}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
