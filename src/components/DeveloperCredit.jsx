import { BRAND_CONFIG } from '../config/brand';

export default function DeveloperCredit() {
  const { prefix, brandName, url } = BRAND_CONFIG.developerAttribution;

  return (
    <div className="border-t border-temple-brass/25 pt-5 mt-6 text-center">
      <p className="font-sans text-xs sm:text-sm text-temple-sandstone/90 whitespace-nowrap inline-flex items-center justify-center gap-1.5">
        <span>{prefix}</span>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="legendary-one-link font-semibold whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-temple-brass focus-visible:outline-offset-2 rounded-sm"
        >
          {brandName}
        </a>
      </p>
    </div>
  );
}
