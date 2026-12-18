import { Info } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function DemoNotice({ message, variant = 'ivory', className = '' }) {
  const { isTamil } = useLanguage();

  const styles =
    variant === 'dark'
      ? 'bg-deep-kumkum/80 border-temple-brass/45 text-pale-gold'
      : variant === 'blush'
      ? 'bg-lotus-blush/80 border-sacred-maroon/25 text-sacred-charcoal'
      : 'bg-soft-sand border-antique-copper/35 text-sacred-charcoal';

  return (
    <div
      role="note"
      className={`flex items-start gap-2.5 rounded-[10px] border px-4 py-3 text-sm ${styles} ${
        isTamil ? 'font-body-ta leading-relaxed' : 'font-body-en leading-relaxed'
      } ${className}`}
    >
      <Info
        className={`w-4 h-4 shrink-0 mt-0.5 ${
          variant === 'dark' ? 'text-saffron-amber' : 'text-sacred-maroon'
        }`}
        aria-hidden="true"
      />
      <span>{message}</span>
    </div>
  );
}
