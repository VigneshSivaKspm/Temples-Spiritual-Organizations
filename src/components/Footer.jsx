import { MapPin, Phone, Mail, Clock, ArrowUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import BrandLogo from './BrandLogo';
import LanguageSelector from './LanguageSelector';
import OrnamentalDivider from './OrnamentalDivider';
import DeveloperCredit from './DeveloperCredit';

export default function Footer() {
  const { language, t, brand, isTamil } = useLanguage();

  const renderLinksColumn = (heading, links) => (
    <div>
      <h3
        className={`text-sm font-semibold uppercase tracking-wider text-pale-gold mb-4 ${
          isTamil ? 'font-body-ta tracking-normal text-[15px]' : 'font-body-en'
        }`}
      >
        {heading}
      </h3>
      <ul className="space-y-2.5 text-sm text-temple-sandstone/90">
        {links.map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              className={`hover:text-white transition-colors inline-block py-0.5 ${
                isTamil ? 'font-body-ta' : 'font-body-en'
              }`}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <footer className="bg-deep-kumkum text-warm-ivory border-t border-temple-brass/40">
      <div className="site-wide-container pt-14 pb-10">
        {/* Devotional Footer Statement */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p
            className={`${
              isTamil ? 'editorial-quote-ta' : 'editorial-quote-en'
            } text-pale-gold`}
          >
            <span className="block">{t.footer.statementLine1}</span>
            <span className="block">{t.footer.statementLine2}</span>
          </p>
          <div className="max-w-[200px] mx-auto mt-5">
            <OrnamentalDivider dark />
          </div>
        </div>

        {/* 5-Column Footer Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6 pb-10 border-b border-temple-brass/25">
          {/* Column 1 — Organisation Identity */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo variant="footer" lightText />
            <p className="text-xs font-medium text-pale-gold">
              {brand.tagline[language]}
            </p>
            <p
              className={`text-sm text-temple-sandstone/90 leading-relaxed max-w-sm ${
                isTamil ? 'font-body-ta' : 'font-body-en'
              }`}
            >
              {t.footer.description}
            </p>
          </div>

          {/* Column 2 — Temple Information */}
          <div className="lg:col-span-2">
            {renderLinksColumn(t.footer.colTemple, t.footer.linksTemple)}
          </div>

          {/* Column 3 — Spiritual Programmes */}
          <div className="lg:col-span-2">
            {renderLinksColumn(t.footer.colProgrammes, t.footer.linksProgrammes)}
          </div>

          {/* Column 4 — Community Service */}
          <div className="lg:col-span-2">
            {renderLinksColumn(t.footer.colCommunity, t.footer.linksCommunity)}
          </div>

          {/* Column 5 — Contact & Language */}
          <div className="lg:col-span-2 space-y-3 text-sm text-temple-sandstone/90">
            <h3
              className={`text-sm font-semibold uppercase tracking-wider text-pale-gold mb-4 ${
                isTamil ? 'font-body-ta tracking-normal text-[15px]' : 'font-body-en'
              }`}
            >
              {t.footer.colContact}
            </h3>

            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-saffron-amber" aria-hidden="true" />
              <span className={isTamil ? 'font-body-ta' : 'font-body-en'}>
                {brand.contact.address[language]}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 shrink-0 text-saffron-amber" aria-hidden="true" />
              <span>{brand.contact.phone}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 shrink-0 text-saffron-amber" aria-hidden="true" />
              <span className="break-all">{brand.contact.email}</span>
            </div>
            <div className="flex items-start gap-2 text-xs text-temple-sandstone/80">
              <Clock className="w-4 h-4 shrink-0 mt-0.5 text-temple-brass" aria-hidden="true" />
              <span className={isTamil ? 'font-body-ta' : 'font-body-en'}>
                {brand.contact.officeHours[language]}
              </span>
            </div>

            <div className="pt-2">
              <LanguageSelector variant="dark" compact />
            </div>

            <div className="pt-2">
              <p className="text-[11px] text-temple-sandstone/75 mb-2">
                {t.footer.socialNotice}
              </p>
              <div className="flex items-center gap-2" aria-label={t.footer.socialNotice}>
                {['YT', 'IG', 'FB'].map((label) => (
                  <span
                    key={label}
                    aria-disabled="true"
                    title={t.footer.socialNotice}
                    className="w-8 h-8 rounded border border-temple-brass/35 bg-white/5 text-[11px] font-semibold text-temple-sandstone/80 inline-flex items-center justify-center select-none"
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Demonstration Disclaimer */}
        <div className="pt-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-temple-sandstone/85">
            <p className={isTamil ? 'font-body-ta' : 'font-body-en'}>
              {t.footer.copyright}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a href="#contact" className="hover:text-white underline underline-offset-4">
                {t.footer.privacy}
              </a>
              <a href="#contact" className="hover:text-white underline underline-offset-4">
                {t.footer.terms}
              </a>
              <a
                href="#top"
                className="inline-flex items-center gap-1 text-pale-gold hover:text-white font-medium"
              >
                <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.common.backToTop}</span>
              </a>
            </div>
          </div>

          <p
            className={`text-xs text-temple-sandstone/80 leading-relaxed max-w-4xl ${
              isTamil ? 'font-body-ta' : 'font-body-en'
            }`}
          >
            {t.footer.demoDisclaimer}
          </p>
        </div>

        {/* Mandatory Legendary One Developer Attribution — Absolute Bottom Element */}
        <DeveloperCredit />
      </div>
    </footer>
  );
}
