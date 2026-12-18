import { useLanguage } from '../context/LanguageContext';

export default function LanguageSelector({ variant = 'light', compact = false }) {
  const { language, setLanguage, t } = useLanguage();

  const isDark = variant === 'dark';

  return (
    <div
      role="group"
      aria-label={t.nav.languageLabel}
      className={`inline-flex items-center rounded-md border text-xs sm:text-sm font-medium overflow-hidden shrink-0 ${
        isDark
          ? 'border-temple-brass/50 bg-deep-kumkum/60 text-warm-ivory'
          : 'border-natural-border bg-white text-sacred-charcoal'
      }`}
    >
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        lang="en"
        className={`px-2.5 ${
          compact ? 'py-1.5 min-h-[36px]' : 'py-2 min-h-[40px]'
        } transition-colors cursor-pointer ${
          language === 'en'
            ? isDark
              ? 'bg-pale-gold text-deep-kumkum font-bold'
              : 'bg-sacred-maroon text-white font-semibold'
            : isDark
            ? 'text-warm-ivory/90 hover:bg-white/10'
            : 'text-sacred-charcoal hover:bg-soft-sand'
        }`}
      >
        English
      </button>
      <span
        aria-hidden="true"
        className={`w-px h-4 ${isDark ? 'bg-temple-brass/40' : 'bg-natural-border'}`}
      />
      <button
        type="button"
        onClick={() => setLanguage('ta')}
        aria-pressed={language === 'ta'}
        lang="ta"
        className={`px-2.5 font-body-ta ${
          compact ? 'py-1.5 min-h-[36px]' : 'py-2 min-h-[40px]'
        } transition-colors cursor-pointer ${
          language === 'ta'
            ? isDark
              ? 'bg-pale-gold text-deep-kumkum font-bold'
              : 'bg-sacred-maroon text-white font-semibold'
            : isDark
            ? 'text-warm-ivory/90 hover:bg-white/10'
            : 'text-sacred-charcoal hover:bg-soft-sand'
        }`}
      >
        தமிழ்
      </button>
    </div>
  );
}
