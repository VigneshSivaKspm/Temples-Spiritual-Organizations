export default function OrnamentalDivider({ dark = false, className = '' }) {
  const stroke = dark ? '#E3A43D' : '#A66C42';

  return (
    <div className={`ornamental-rule ${className}`} aria-hidden="true">
      <svg
        width="36"
        height="14"
        viewBox="0 0 36 14"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <path
          d="M2 7H11M25 7H34M18 2L22 7L18 12L14 7L18 2Z"
          stroke={stroke}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <circle cx="18" cy="7" r="1.4" fill={stroke} />
      </svg>
    </div>
  );
}
