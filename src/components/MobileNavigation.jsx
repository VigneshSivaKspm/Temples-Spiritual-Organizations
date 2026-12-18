import { useEffect, useRef } from 'react';
import { X, MapPin, Phone, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import BrandLogo from './BrandLogo';
import LanguageSelector from './LanguageSelector';
import Button from './Button';

export default function MobileNavigation({ isOpen, onClose, restoreFocusRef }) {
  const { language, t, brand, isTamil } = useLanguage();
  const drawerRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 20);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      restoreFocusRef?.current?.focus();
    };
  }, [isOpen, onClose, restoreFocusRef]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-sacred-charcoal/70 backdrop-blur-sm flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={brand.organisationName[language]}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        id="mobile-navigation-drawer"
        ref={drawerRef}
        className="w-full max-w-sm h-full bg-warm-ivory border-l border-antique-copper/45 shadow-2xl flex flex-col justify-between overflow-y-auto p-5 sm:p-6"
      >
        <div>
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-natural-border">
            <BrandLogo variant="mobile-header" />
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label={t.nav.closeMenu}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-md border border-natural-border bg-white text-sacred-charcoal hover:bg-soft-sand cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-5 flex items-center justify-between gap-3 pb-4 border-b border-natural-border/70">
            <span
              className={`text-xs font-semibold uppercase tracking-wider text-muted-stone ${
                isTamil ? 'font-body-ta' : 'font-body-en'
              }`}
            >
              {isTamil ? 'மொழி' : 'Language'}
            </span>
            <LanguageSelector variant="light" />
          </div>

          <nav aria-label="Mobile" className="mt-5 flex flex-col gap-1.5">
            {brand.navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={onClose}
                className={`min-h-[46px] px-3 py-2.5 rounded-lg flex items-center text-base font-medium text-sacred-charcoal hover:bg-soft-sand hover:text-sacred-maroon transition-colors ${
                  isTamil ? 'font-body-ta' : 'font-body-en'
                }`}
              >
                {item[language]}
              </a>
            ))}
          </nav>

          <div className="mt-6">
            <Button
              href={brand.headerCta.target}
              onClick={onClose}
              className="w-full justify-center"
            >
              {brand.headerCta[language]}
            </Button>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-natural-border text-xs text-muted-stone space-y-2.5">
          <p className="font-semibold text-sacred-maroon">{t.utility.demoTag}</p>
          <div className="flex items-start gap-2">
            <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-antique-copper" aria-hidden="true" />
            <span>{brand.contact.address[language]}</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 shrink-0 text-antique-copper" aria-hidden="true" />
            <span>{brand.contact.phone}</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 shrink-0 text-antique-copper" aria-hidden="true" />
            <span>{brand.contact.email}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
