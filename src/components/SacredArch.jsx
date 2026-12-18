/**
 * Signature ANANTHA Sacred Arch ornamental frame inspired by South Indian temple archways.
 */
export default function SacredArch({
  children,
  className = '',
  accent = 'copper',
  showFinial = true,
}) {
  const strokeColor = accent === 'gold' ? '#C5A35A' : '#A66C42';

  return (
    <div className={`relative ${className}`}>
      {showFinial && (
        <div className="flex justify-center -mb-2 relative z-10 pointer-events-none" aria-hidden="true">
          <svg
            width="64"
            height="20"
            viewBox="0 0 64 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4 18C18 18 25 10 32 3C39 10 46 18 60 18"
              stroke={strokeColor}
              strokeWidth="1.25"
              strokeLinecap="round"
            />
            <circle cx="32" cy="11" r="2.2" fill={strokeColor} />
          </svg>
        </div>
      )}
      <div className="sacred-arch-frame bg-warm-ivory">{children}</div>
    </div>
  );
}
