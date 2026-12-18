import { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function GalleryLightbox({ items, activeIndex, onClose, onNavigate }) {
  const { language, t, isTamil } = useLanguage();
  const closeBtnRef = useRef(null);
  const dialogRef = useRef(null);
  const previousFocusRef = useRef(null);

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const activeItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return undefined;

    previousFocusRef.current = document.activeElement;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 20);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onNavigate((activeIndex - 1 + items.length) % items.length);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        onNavigate((activeIndex + 1) % items.length);
      } else if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll('button:not([disabled])');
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
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  if (!isOpen || !activeItem) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-sacred-charcoal/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={activeItem.title[language]}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="relative w-full max-w-4xl rounded-[14px] bg-deep-kumkum border border-temple-brass/40 shadow-2xl overflow-hidden text-warm-ivory"
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-temple-brass/25">
          <div className="min-w-0">
            <p className="text-xs text-pale-gold font-medium">
              {activeIndex + 1} / {items.length} — {t.common.illustrativeLabel}
            </p>
            <h3
              className={`font-semibold text-base sm:text-lg truncate ${
                isTamil ? 'font-display-ta' : 'font-display-en'
              }`}
            >
              {activeItem.title[language]}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={t.gallery.closeLightbox}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-md border border-temple-brass/40 bg-white/10 text-warm-ivory hover:bg-white/20 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative bg-black/40 flex items-center justify-center">
          <img
            src={activeItem.src}
            alt={activeItem.alt[language]}
            className="max-h-[65vh] w-full object-contain"
          />

          <button
            type="button"
            onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
            aria-label={t.gallery.prevImage}
            className="absolute left-3 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] rounded-full bg-deep-kumkum/85 border border-temple-brass/50 text-warm-ivory flex items-center justify-center hover:bg-sacred-maroon cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % items.length)}
            aria-label={t.gallery.nextImage}
            className="absolute right-3 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] rounded-full bg-deep-kumkum/85 border border-temple-brass/50 text-warm-ivory flex items-center justify-center hover:bg-sacred-maroon cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="px-5 py-4 text-sm text-temple-sandstone flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p className={isTamil ? 'font-body-ta' : 'font-body-en'}>
            {activeItem.caption[language]}
          </p>
          <span className="text-xs text-pale-gold/80 shrink-0">
            {activeItem.attribution}
          </span>
        </div>
      </div>
    </div>
  );
}
