import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import SacredArch from './SacredArch';

function ShrineArchitecturalMotif({ emblem }) {
  // Respectful architectural & cultural sanctum symbolism — never misidentifying consecrated idols
  return (
    <svg
      viewBox="0 0 220 240"
      className="w-full h-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="220" height="240" fill="#E8D9BC" />
      <rect
        x="16"
        y="16"
        width="188"
        height="208"
        rx="94"
        fill="#FBF6EA"
        stroke="#A66C42"
        strokeWidth="1.2"
      />
      <path
        d="M36 208V108C36 67.131 69.131 34 110 34C150.869 34 184 67.131 184 108V208"
        stroke="#C5A35A"
        strokeWidth="1.2"
        strokeDasharray="3 4"
      />
      {/* Traditional temple pillar outlines */}
      <line x1="48" y1="106" x2="48" y2="208" stroke="#A66C42" strokeWidth="1.5" />
      <line x1="172" y1="106" x2="172" y2="208" stroke="#A66C42" strokeWidth="1.5" />
      <rect x="42" y="204" width="136" height="8" rx="2" fill="#DED1BA" />

      {/* Central sanctum lamp & symbolic arch emblem */}
      <g transform="translate(110, 126)">
        <circle cx="0" cy="-14" r="34" fill="#F7EBC9" stroke="#C5A35A" strokeWidth="1" />
        {emblem === 'lotus-arch' && (
          <path
            d="M0 -34C8 -22 10 -10 0 2C-10 -10 -8 -22 0 -34ZM-20 -18C-8 -16 -2 -8 -2 2C-12 -1 -18 -8 -20 -18ZM20 -18C8 -16 2 -8 2 2C12 -1 18 -8 20 -18Z"
            fill="#742D35"
            fillOpacity="0.88"
          />
        )}
        {emblem === 'bilva-arch' && (
          <g fill="#485B43" fillOpacity="0.9">
            <ellipse cx="0" cy="-24" rx="7" ry="12" />
            <ellipse cx="-13" cy="-10" rx="10" ry="6" transform="rotate(-25 -13 -10)" />
            <ellipse cx="13" cy="-10" rx="10" ry="6" transform="rotate(25 13 -10)" />
          </g>
        )}
        {emblem === 'lamp-arch' && (
          <g>
            <path d="M0 -32C5 -24 5 -18 0 -14C-5 -18 -5 -24 0 -32Z" fill="#E3A43D" />
            <path d="M-16 -10H16L10 2H-10L-16 -10Z" fill="#742D35" />
            <rect x="-4" y="2" width="8" height="12" fill="#A66C42" />
            <rect x="-12" y="14" width="24" height="4" rx="2" fill="#742D35" />
          </g>
        )}
        {emblem === 'vel-arch' && (
          <g stroke="#742D35" strokeWidth="2.2" strokeLinecap="round">
            <path d="M0 -34L8 -14L0 -6L-8 -14L0 -34Z" fill="#742D35" />
            <line x1="0" y1="-6" x2="0" y2="20" />
            <path d="M-12 6C-6 12 6 12 12 6" fill="none" stroke="#C5A35A" />
          </g>
        )}
        {emblem === 'tulsi-arch' && (
          <g>
            <path
              d="M0 -32C12 -22 14 -6 0 10C-14 -6 -12 -22 0 -32Z"
              fill="#485B43"
              fillOpacity="0.88"
            />
            <line x1="0" y1="-24" x2="0" y2="16" stroke="#FBF6EA" strokeWidth="1.4" />
          </g>
        )}
        {emblem === 'bell-arch' && (
          <g>
            <path
              d="M0 -30C-10 -30 -14 -20 -14 -8L-18 4H18L14 -8C14 -20 10 -30 0 -30Z"
              fill="#81532A"
            />
            <circle cx="0" cy="8" r="3.5" fill="#742D35" />
          </g>
        )}
        {emblem === 'mandala-arch' && (
          <g stroke="#742D35" strokeWidth="1.4">
            <circle cx="0" cy="-14" r="18" fill="none" />
            <polygon points="0,-30 14,-6 -14,-6" fill="none" />
            <polygon points="0,2 14,-22 -14,-22" fill="none" />
            <circle cx="0" cy="-14" r="3" fill="#E3A43D" stroke="none" />
          </g>
        )}
        <line x1="-26" y1="36" x2="26" y2="36" stroke="#A66C42" strokeWidth="1.4" />
      </g>
    </svg>
  );
}

export default function ShrineCard({ shrine, onSelect }) {
  const { language, t, isTamil } = useLanguage();

  return (
    <article
      className="group flex flex-col justify-between bg-white rounded-[12px] border border-natural-border p-4 sm:p-5 shadow-sm hover:shadow-md transition-shadow"
      data-aos="fade-up"
    >
      <div>
        <SacredArch accent="copper">
          <div className="aspect-[11/12] w-full bg-temple-sandstone overflow-hidden">
            <ShrineArchitecturalMotif emblem={shrine.emblem} />
          </div>
        </SacredArch>

        <div className="mt-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-accessible-bronze">
            {shrine.subtitle[language]}
          </p>
          <h3
            className={`mt-1 text-sacred-maroon ${
              isTamil ? 'supporting-heading-ta' : 'supporting-heading-en'
            }`}
          >
            {shrine.name[language]}
          </h3>
          <p
            className={`mt-2 text-sm text-muted-stone leading-relaxed ${
              isTamil ? 'font-body-ta' : 'font-body-en'
            }`}
          >
            {shrine.description[language]}
          </p>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-natural-border/75">
        <button
          type="button"
          onClick={() => onSelect(shrine)}
          className={`w-full min-h-[44px] inline-flex items-center justify-between gap-2 text-sm font-semibold text-sacred-maroon hover:text-deep-kumkum cursor-pointer ${
            isTamil ? 'font-body-ta' : 'font-body-en'
          }`}
        >
          <span>{t.deities.viewDetails}</span>
          <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
