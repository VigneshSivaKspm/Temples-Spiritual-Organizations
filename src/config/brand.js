import localLogo from '../assets/brand/logo.png';

export const BRAND_CONFIG = {
  organisationName: {
    en: 'LEO Spiritual Centre',
    ta: 'LEO ஆன்மிக மையம்',
  },
  descriptor: {
    en: 'Temple & Spiritual Organisation',
    ta: 'கோயில் மற்றும் ஆன்மிக அமைப்பு',
  },
  tagline: {
    en: 'A Sacred Space. A Peaceful Journey.',
    ta: 'பக்தியின் பாதை. அமைதியின் பயணம்.',
  },
  utilityMotto: {
    en: 'Devotion • Heritage • Spiritual Learning • Service',
    ta: 'பக்தி • பாரம்பரியம் • ஆன்மிகம் • சேவை',
  },
  officialLogoUrl: 'https://www.legendaryone.in/logo.png',
  localLogoAsset: localLogo,
  defaultLanguage: 'en',
  isDemonstration: true,
  contact: {
    locationShort: {
      en: 'Tamil Nadu, India',
      ta: 'தமிழ்நாடு, இந்தியா',
    },
    address: {
      en: 'Your Temple Location, Tamil Nadu, India',
      ta: 'உங்கள் கோயில் அமைவிடம், தமிழ்நாடு, இந்தியா',
    },
    phone: '+91 XXXXX XXXXX',
    email: 'spiritual@example.org',
    officeHours: {
      en: 'Illustrative Office Hours: 8:30 AM – 12:30 PM & 4:30 PM – 8:00 PM',
      ta: 'மாதிரி அலுவலக நேரம்: காலை 8:30 – மதியம் 12:30 & மாலை 4:30 – இரவு 8:00',
    },
  },
  navigation: [
    { id: 'hero', en: 'Home', ta: 'முகப்பு' },
    { id: 'deities', en: 'Deities', ta: 'தெய்வங்கள்' },
    { id: 'darshan', en: 'Darshan & Pooja', ta: 'தரிசனம் & பூஜை' },
    { id: 'festivals', en: 'Festivals', ta: 'திருவிழாக்கள்' },
    { id: 'spiritual-programmes', en: 'Spiritual Programmes', ta: 'ஆன்மிக நிகழ்ச்சிகள்' },
    { id: 'about', en: 'About', ta: 'எங்களை பற்றி' },
  ],
  headerCta: {
    en: 'Plan Your Visit',
    ta: 'தரிசனப் பயணத் தகவல்',
    target: '#visit',
  },
  colors: {
    sacredMaroon: '#742D35',
    deepKumkum: '#431B24',
    templeSandstone: '#E8D9BC',
    warmIvory: '#FBF6EA',
    pureWhite: '#FFFFFF',
    antiqueCopper: '#A66C42',
    templeBrass: '#C5A35A',
    saffronAmber: '#E3A43D',
    accessibleBronze: '#81532A',
    sacredCharcoal: '#302620',
    mutedStone: '#71665B',
    lotusBlush: '#F3E1DC',
    softSand: '#F0E7D5',
    naturalBorder: '#DED1BA',
    templeGreen: '#485B43',
    paleGold: '#F7EBC9',
  },
  developerAttribution: {
    prefix: 'Crafted By',
    brandName: 'Legendary One',
    url: 'https://www.legendaryone.in/',
  },
};

export default BRAND_CONFIG;
