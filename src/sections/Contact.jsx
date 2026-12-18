import { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import SectionHeading from '../components/SectionHeading';
import BrandLogo from '../components/BrandLogo';
import DemoNotice from '../components/DemoNotice';
import Button from '../components/Button';

export default function Contact() {
  const { language, setLanguage, t, brand, isTamil } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState(t.contact.categories[0]);

  return (
    <section
      id="contact"
      className="section-padding bg-soft-sand border-t border-natural-border"
    >
      <div className="site-container">
        <SectionHeading
          eyebrow={t.contact.eyebrow}
          title={t.contact.heading}
          subtitle={t.contact.intro}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Organisation Information & Architectural Map Placeholder */}
          <div className="lg:col-span-5 space-y-6" data-aos="fade-up">
            <div className="rounded-[12px] bg-white border border-antique-copper/40 p-6 shadow-sm space-y-5">
              <BrandLogo variant="header" showDescriptor />
              <p className="text-xs font-medium text-accessible-bronze">
                {brand.tagline[language]}
              </p>

              <div className="space-y-3 pt-3 border-t border-natural-border text-sm text-sacred-charcoal">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 shrink-0 mt-1 text-sacred-maroon" aria-hidden="true" />
                  <span className={isTamil ? 'font-body-ta' : 'font-body-en'}>
                    {brand.contact.address[language]}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 shrink-0 text-sacred-maroon" aria-hidden="true" />
                  <span>{brand.contact.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 shrink-0 text-sacred-maroon" aria-hidden="true" />
                  <span>{brand.contact.email}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 shrink-0 mt-1 text-sacred-maroon" aria-hidden="true" />
                  <span className={isTamil ? 'font-body-ta' : 'font-body-en'}>
                    {brand.contact.officeHours[language]}
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="#darshan"
                  className="text-sm font-semibold text-sacred-maroon hover:underline underline-offset-4"
                >
                  {t.utility.scheduleLink} →
                </a>
              </div>
            </div>

            {/* Architectural Location Illustration Placeholder (No Google Maps API) */}
            <figure className="rounded-[12px] bg-white border border-natural-border p-5 shadow-sm">
              <svg
                viewBox="0 0 440 210"
                className="w-full h-auto rounded-lg"
                fill="none"
                role="img"
                aria-label={t.contact.mapTitle}
              >
                <rect width="440" height="210" rx="8" fill="#FBF6EA" />
                <path
                  d="M20 170C120 155 240 185 420 160"
                  stroke="#DED1BA"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                <rect
                  x="135"
                  y="45"
                  width="170"
                  height="95"
                  rx="8"
                  fill="#E8D9BC"
                  stroke="#A66C42"
                  strokeWidth="1.5"
                />
                <path d="M220 24L244 45H196L220 24Z" fill="#742D35" />
                <circle cx="220" cy="92" r="16" fill="#431B24" stroke="#C5A35A" strokeWidth="1.5" />
                <circle cx="220" cy="92" r="4" fill="#F7EBC9" />
                <text
                  x="220"
                  y="192"
                  textAnchor="middle"
                  fill="#71665B"
                  fontSize="11"
                  fontFamily="Lato, sans-serif"
                >
                  {brand.contact.address[language]}
                </text>
              </svg>
              <figcaption className="mt-3 text-xs text-muted-stone">
                <strong className="block text-sacred-charcoal">{t.contact.mapTitle}</strong>
                <span>{t.contact.mapSubtitle}</span>
              </figcaption>
            </figure>
          </div>

          {/* Demonstration Visitor Information Form */}
          <div className="lg:col-span-7" data-aos="fade-up" data-aos-delay="80">
            <form
              onSubmit={(e) => e.preventDefault()}
              aria-labelledby="demo-form-heading"
              className="rounded-[12px] bg-white border border-antique-copper/40 p-6 sm:p-8 shadow-sm space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-natural-border">
                <h3
                  id="demo-form-heading"
                  className={`text-sacred-maroon ${
                    isTamil ? 'supporting-heading-ta' : 'supporting-heading-en'
                  }`}
                >
                  {t.contact.formTitle}
                </h3>
                <span className="text-xs font-medium px-2.5 py-1 rounded bg-pale-gold text-deep-kumkum border border-temple-brass/40">
                  {t.common.illustrativeLabel}
                </span>
              </div>

              <DemoNotice message={t.contact.formNotice} variant="blush" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="demo-name"
                    className="block text-xs font-semibold text-muted-stone mb-1.5"
                  >
                    {t.contact.nameLabel}
                  </label>
                  <input
                    id="demo-name"
                    type="text"
                    readOnly
                    disabled
                    value={t.contact.namePlaceholder}
                    className="w-full min-h-[44px] px-3.5 rounded-md border border-natural-border bg-soft-sand/60 text-muted-stone text-sm cursor-not-allowed"
                  />
                </div>

                <div>
                  <label
                    htmlFor="demo-phone"
                    className="block text-xs font-semibold text-muted-stone mb-1.5"
                  >
                    {t.contact.phoneLabel}
                  </label>
                  <input
                    id="demo-phone"
                    type="text"
                    readOnly
                    disabled
                    value={t.contact.phonePlaceholder}
                    className="w-full min-h-[44px] px-3.5 rounded-md border border-natural-border bg-soft-sand/60 text-muted-stone text-sm cursor-not-allowed"
                  />
                </div>

                <div>
                  <label
                    htmlFor="demo-email"
                    className="block text-xs font-semibold text-muted-stone mb-1.5"
                  >
                    {t.contact.emailLabel}
                  </label>
                  <input
                    id="demo-email"
                    type="email"
                    readOnly
                    disabled
                    value={t.contact.emailPlaceholder}
                    className="w-full min-h-[44px] px-3.5 rounded-md border border-natural-border bg-soft-sand/60 text-muted-stone text-sm cursor-not-allowed"
                  />
                </div>

                <div>
                  <label
                    htmlFor="demo-language"
                    className="block text-xs font-semibold text-sacred-charcoal mb-1.5"
                  >
                    {t.contact.languageLabel}
                  </label>
                  <select
                    id="demo-language"
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 rounded-md border border-antique-copper/45 bg-warm-ivory text-sacred-charcoal text-sm"
                  >
                    <option value="en">English</option>
                    <option value="ta">தமிழ் (Tamil)</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="demo-category"
                  className="block text-xs font-semibold text-sacred-charcoal mb-1.5"
                >
                  {t.contact.categoryLabel}
                </label>
                <select
                  id="demo-category"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 rounded-md border border-antique-copper/45 bg-warm-ivory text-sacred-charcoal text-sm"
                >
                  {t.contact.categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="demo-notes"
                  className="block text-xs font-semibold text-muted-stone mb-1.5"
                >
                  {t.contact.notesLabel}
                </label>
                <textarea
                  id="demo-notes"
                  rows={3}
                  readOnly
                  disabled
                  value={t.contact.notesPlaceholder}
                  className="w-full p-3.5 rounded-md border border-natural-border bg-soft-sand/60 text-muted-stone text-sm cursor-not-allowed resize-none"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-muted-stone">
                  {isTamil ? 'தேர்ந்தெடுக்கப்பட்ட தகவல் வகை:' : 'Selected topic:'}{' '}
                  <strong className="text-sacred-maroon">{selectedCategory}</strong>
                </p>
                <Button href="#visit" variant="primary">
                  {t.contact.cta}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
