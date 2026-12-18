import { useLanguage } from '../context/LanguageContext';

/**
 * Original illustrative architectural diagram representing South Indian temple spatial layout.
 * Strictly educational and representative — not a specific temple blueprint or live map.
 */
export default function HeritageIllustration() {
  const { isTamil } = useLanguage();

  return (
    <figure className="rounded-[14px] bg-warm-ivory border border-antique-copper/45 p-5 sm:p-6 shadow-sm">
      <svg
        viewBox="0 0 640 300"
        className="w-full h-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={
          isTamil
            ? 'மாதிரி தென்னிந்தியக் கோயில் இட அமைப்பு வரைபடம்'
            : 'Illustrative South Indian temple architectural layout diagram'
        }
      >
        <rect width="640" height="300" rx="10" fill="#FBF6EA" />
        {/* Outer Prakaram Boundary */}
        <rect
          x="26"
          y="24"
          width="588"
          height="252"
          rx="8"
          fill="#F0E7D5"
          stroke="#A66C42"
          strokeWidth="1.5"
        />
        {/* Prakaram Passage */}
        <rect
          x="64"
          y="54"
          width="512"
          height="192"
          rx="6"
          fill="#FBF6EA"
          stroke="#C5A35A"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />

        {/* Gopuram Entrance (Left) */}
        <g transform="translate(26, 110)">
          <rect x="-8" y="0" width="28" height="80" rx="3" fill="#742D35" />
          <polygon points="-4,16 6,6 16,16" fill="#C5A35A" />
          <line x1="6" y1="22" x2="6" y2="66" stroke="#FBF6EA" strokeWidth="1.5" />
        </g>

        {/* Pillared Mandapam */}
        <rect
          x="110"
          y="86"
          width="190"
          height="128"
          rx="6"
          fill="#E8D9BC"
          stroke="#A66C42"
          strokeWidth="1.2"
        />
        {[140, 180, 220, 260].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="112" r="5" fill="#742D35" fillOpacity="0.78" />
            <circle cx={cx} cy="150" r="5" fill="#742D35" fillOpacity="0.78" />
            <circle cx={cx} cy="188" r="5" fill="#742D35" fillOpacity="0.78" />
          </g>
        ))}

        {/* Inner Sanctum (Garbhagriha) */}
        <rect
          x="360"
          y="96"
          width="140"
          height="108"
          rx="6"
          fill="#431B24"
          stroke="#C5A35A"
          strokeWidth="1.6"
        />
        <circle cx="430" cy="150" r="22" fill="#E3A43D" fillOpacity="0.22" stroke="#E3A43D" strokeWidth="1.4" />
        <circle cx="430" cy="150" r="6" fill="#F7EBC9" />

        {/* Labels */}
        <text x="64" y="42" fill="#81532A" fontSize="12" fontWeight="700" fontFamily="Lato, sans-serif">
          {isTamil ? 'பிரகாரம் (Prakaram)' : 'PRAKARAM (Circumambulatory Enclosure)'}
        </text>
        <text x="124" y="76" fill="#302620" fontSize="12" fontWeight="700" fontFamily="Lato, sans-serif">
          {isTamil ? 'மண்டபம் (Mandapam)' : 'MANDAPAM'}
        </text>
        <text x="366" y="86" fill="#742D35" fontSize="12" fontWeight="700" fontFamily="Lato, sans-serif">
          {isTamil ? 'கருவறை (Garbhagriha)' : 'GARBHAGRIHA'}
        </text>
        <text x="58" y="264" fill="#71665B" fontSize="11" fontFamily="Lato, sans-serif">
          {isTamil ? 'கோபுரம் நுழைவாயில் →' : 'Gopuram Threshold →'}
        </text>
      </svg>
      <figcaption
        className={`mt-3 text-xs text-muted-stone text-center ${
          isTamil ? 'font-body-ta' : 'font-body-en'
        }`}
      >
        {isTamil
          ? 'கல்வி நோக்கத்திற்கான மாதிரி ஆலய இட அமைப்பு — குறிப்பிட்ட உண்மையான கோயில் வரைபடம் அல்ல.'
          : 'Illustrative educational temple spatial layout — not an architectural map of an operating temple.'}
      </figcaption>
    </figure>
  );
}
