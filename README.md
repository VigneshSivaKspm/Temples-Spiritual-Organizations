# LEO Spiritual Centre — Temple & Spiritual Organisation Demonstration Website

## 1. Project Overview
**LEO Spiritual Centre** (`LEO ஆன்மிக மையம்`) is a frontend-only, bilingual (English and Tamil) demonstration website designed for Hindu temples, temple trusts, spiritual foundations, meditation centres, devotional organisations, annadhanam initiatives and cultural heritage institutions.

Guided by the creative direction **ANANTHA — Sacred Heritage, Timeless Peace**, the project pairs South Indian temple architectural aesthetics with accessible, modern responsive web design.

> **Demonstration Notice:** This website is strictly a demonstration, portfolio and client presentation project. It does not represent an actual operating temple, accept real bookings, collect personal information, or process donations/payments.

---

## 2. Organisation Identity
- **Organisation Name (English):** LEO Spiritual Centre
- **Organisation Name (Tamil):** LEO ஆன்மிக மையம்
- **Tagline (English):** A Sacred Space. A Peaceful Journey.
- **Tagline (Tamil):** பக்தியின் பாதை. அமைதியின் பயணம்.
- **Mandatory Official Logo URL:** `https://www.legendaryone.in/logo.png` (stored locally in `src/assets/brand/logo.png` and `public/favicon.png`, never modified, recoloured, cropped or replaced)
- **Indexing Policy:** `noindex, nofollow` enabled in `index.html` and `vercel.json`

---

## 3. Technology Stack
- **React 18** (`react`, `react-dom`) — component-based UI architecture
- **Vite 5** (`vite`, `@vitejs/plugin-react`) — development server & production bundler
- **Tailwind CSS 3.4** — utility-first responsive layout system
- **AOS (`aos`)** — subtle, reduced-motion-aware scroll animations
- **Lucide React (`lucide-react`)** — accessible supporting iconography
- **Google Fonts** — `Cormorant Garamond`, `Lato`, `Noto Serif Tamil`, `Noto Sans Tamil`
- **Original SVG Motifs** — Sacred Arch frames, temple spatial layout & shrine architectural reliefs

No backend, database, authentication, payment gateway, booking engine, or third-party tracking script is used.

---

## 4. Installation & Commands
```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Build production bundle (outputs to dist/)
npm run build

# Preview production build locally
npm run preview
```

---

## 5. Project Architecture
```text
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── vercel.json
├── public/
│   ├── favicon.png
│   └── images/og-preview.jpg
└── src/
    ├── assets/
    │   ├── asset-attribution.json
    │   ├── mediaMap.js
    │   └── brand/, hero/, temple-architecture/, pooja/, festivals/, meditation/, ...
    ├── components/
    │   ├── UtilityBar.jsx, Header.jsx, MobileNavigation.jsx, BrandLogo.jsx,
    │   ├── LanguageSelector.jsx, Button.jsx, SectionHeading.jsx, SacredArch.jsx,
    │   ├── OrnamentalDivider.jsx, DarshanSchedule.jsx, PoojaSchedule.jsx,
    │   ├── ShrineCard.jsx, ShrineDetails.jsx, PoojaInformation.jsx,
    │   ├── FestivalCard.jsx, FestivalDetails.jsx, ObservanceExplorer.jsx,
    │   ├── SpiritualProgramme.jsx, DevotionalResource.jsx, HeritageIllustration.jsx,
    │   ├── VisitorGuide.jsx, FacilityInformation.jsx, VolunteerSelector.jsx,
    │   ├── ContributionPreview.jsx, ResourceAllocation.jsx, GalleryLightbox.jsx,
    │   ├── ArticlePreview.jsx, ArticleDetails.jsx, FAQAccordion.jsx,
    │   ├── AccessibleModal.jsx, DemoNotice.jsx, Footer.jsx, DeveloperCredit.jsx
    ├── config/brand.js
    ├── context/LanguageContext.jsx
    ├── data/ (20 structured bilingual static datasets)
    ├── locales/ (en.js, ta.js)
    ├── sections/ (25 distinct website sections)
    └── styles/ (theme.css, typography.css, tamil.css, ornaments.css, animations.css, components.css)
```

---

## 6. Customisation Guides

### Brand Configuration
Edit [`src/config/brand.js`](src/config/brand.js) to update organisation names, descriptors, taglines, contact placeholders, navigation links and the central official logo reference.

### English & Tamil Language Customisation
- Interface copy, headings, notices and metadata are stored in [`src/locales/en.js`](src/locales/en.js) and [`src/locales/ta.js`](src/locales/ta.js).
- Language state and `<html lang="...">` synchronization are managed by [`src/context/LanguageContext.jsx`](src/context/LanguageContext.jsx).

### Deity Image Management & Sacred Visual Asset Rules
- Current shrine showcases in [`src/components/ShrineCard.jsx`](src/components/ShrineCard.jsx) use respectful architectural sanctum motifs and verified symbolism so sacred iconography is never misidentified or distorted.
- When deploying for an actual temple, replace shrine visuals only with verified, authorised photographs supplied by the temple administration, keeping captions and identities exact and never placing logos or CTAs over deity faces.

### Schedules, Poojas, Festivals, Programmes & Visitor Information
Update the centralised bilingual static datasets in `src/data/`:
- **Darshan & Pooja Timings:** `src/data/darshan.js`, `src/data/poojaSchedule.js`
- **Shrines & Worship Categories:** `src/data/deities.js`, `src/data/poojaServices.js`
- **Festivals & Observances:** `src/data/festivals.js`, `src/data/spiritualObservances.js`
- **Programmes & Resources:** `src/data/spiritualProgrammes.js`, `src/data/devotionalResources.js`, `src/data/culturalEducation.js`
- **Visitor Guidelines & Facilities:** `src/data/visitorGuidelines.js`, `src/data/facilities.js`
- **Community Service & Volunteers:** `src/data/communityService.js`, `src/data/volunteerRoles.js`
- **Administration & Insights:** `src/data/resourceAllocation.js`, `src/data/articles.js`, `src/data/faqs.js`

### Contribution Demonstration Limitations
`src/components/ContributionPreview.jsx` and `src/data/contributionExamples.js` exist strictly to demonstrate UI layout. **Do not** add real payment gateways, QR codes, UPI IDs, donor forms or fake receipts unless formally commissioned, registered and verified by an authorised temple trust.

---

## 7. Visual Assets & Attribution
All photography is stored locally under `src/assets/` and mapped through `src/assets/mediaMap.js` with full license and author attribution recorded in [`src/assets/asset-attribution.json`](src/assets/asset-attribution.json). Representative photographs of South Indian temples (e.g., Thanjavur, Darasuram, Madurai, Rameswaram, Mamallapuram, Tiruvannamalai, Mylapore) are accurately identified in captions and explicitly marked as representative imagery rather than a physical LEO Spiritual Centre site.

---

## 8. Responsive Design System
Built mobile-first using CSS `clamp()` typography scaling and Tailwind breakpoints covering `320px` through `1920px+`, with minimum `44px` interactive touch targets, dedicated Tamil line-height rules (`src/styles/tamil.css`), keyboard-navigable modals/drawers and `prefers-reduced-motion` support.

---

## 9. Religious, Cultural & Real-World Deployment Integrity
Before adapting this template for an actual operating temple or spiritual organisation, the client organisation must verify and supply:
1. Official temple name, address, contact details and trust registration records.
2. Authorised deity photographs and verified shrine descriptions.
3. Verified darshan hours, pooja timings, festival dates and priest/administrator profiles.
4. Actual visitor rules, dress codes, photography policies and accessibility infrastructure.
5. Authorised contribution/fundraising channels and audited financial disclosures.

---

## 10. Mandatory Developer Attribution
`src/components/DeveloperCredit.jsx` renders the permanent attribution at the absolute bottom of the footer:
- Exact text: `Crafted By Legendary One` (never translated in Tamil mode)
- Only `Legendary One` links to `https://www.legendaryone.in/`
- Styled using `--legendary-one-gradient` defined in `src/styles/theme.css`
#   T e m p l e s - S p i r i t u a l - O r g a n i z a t i o n s  
 