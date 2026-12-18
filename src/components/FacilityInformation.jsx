import {
  Info,
  ShieldCheck,
  Droplets,
  Landmark,
  Accessibility,
  HandHeart,
  Users,
  Compass,
  MapPin,
  Utensils,
  BookOpen,
  Flower2,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import facilities from '../data/facilities';

const ICON_MAP = {
  Info,
  ShieldCheck,
  Droplets,
  Landmark,
  Accessibility,
  HandHeart,
  Users,
  Compass,
  MapPin,
  Utensils,
  BookOpen,
  Flower2,
};

export default function FacilityInformation() {
  const { language, isTamil } = useLanguage();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {facilities.map((fac) => {
        const Icon = ICON_MAP[fac.icon] || Info;
        return (
          <div
            key={fac.id}
            className="rounded-[11px] bg-white border border-natural-border p-5 shadow-sm flex items-start gap-3.5"
            data-aos="fade-up"
          >
            <div className="w-10 h-10 rounded-lg bg-soft-sand border border-antique-copper/30 flex items-center justify-center text-sacred-maroon shrink-0">
              <Icon className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3
                className={`font-semibold text-sacred-charcoal text-base ${
                  isTamil ? 'font-body-ta' : 'font-body-en'
                }`}
              >
                {fac.name[language]}
              </h3>
              <p
                className={`mt-1 text-sm text-muted-stone leading-relaxed ${
                  isTamil ? 'font-body-ta' : 'font-body-en'
                }`}
              >
                {fac.description[language]}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
