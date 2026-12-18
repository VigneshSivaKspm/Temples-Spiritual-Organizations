import { useEffect, useRef, useState } from 'react';
import { Menu } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import BrandLogo from './BrandLogo';
import Button from './Button';
import MobileNavigation from './MobileNavigation';

export default function Header() {
  const { language, t, brand, isTamil } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('hero');
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = brand.navigation.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [brand.navigation]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 bg-warm-ivory/95 backdrop-blur-md border-b border-antique-copper/45 transition-shadow duration-300 ${
          scrolled ? 'shadow-md' : 'shadow-none'
        }`}
      >
        <div className="site-wide-container py-2.5 lg:py-3 flex items-center justify-between gap-4">
          <a
            href="#hero"
            aria-label={brand.organisationName[language]}
            className="shrink-0 min-w-0 rounded-md focus-visible:outline-none"
          >
            <span className="hidden lg:inline-flex">
              <BrandLogo variant="header" showDescriptor />
            </span>
            <span className="inline-flex lg:hidden">
              <BrandLogo variant="mobile-header" />
            </span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden xl:flex items-center gap-6"
          >
            {brand.navigation.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  data-active={isActive ? 'true' : 'false'}
                  className={`nav-link-underline py-1.5 font-medium transition-colors whitespace-nowrap ${
                    isTamil
                      ? 'font-body-ta text-[14px]'
                      : 'font-body-en text-[15px]'
                  } ${
                    isActive
                      ? 'text-sacred-maroon font-semibold'
                      : 'text-sacred-charcoal hover:text-sacred-maroon'
                  }`}
                >
                  {item[language]}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <div className="hidden md:block">
              <Button
                href={brand.headerCta.target}
                variant="primary"
                className={isTamil ? 'text-sm px-4' : 'text-sm px-5'}
              >
                {brand.headerCta[language]}
              </Button>
            </div>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={t.nav.openMenu}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              className="xl:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-md border border-natural-border bg-white text-sacred-charcoal hover:bg-soft-sand cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        restoreFocusRef={menuButtonRef}
      />
    </>
  );
}
