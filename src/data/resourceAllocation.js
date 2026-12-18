export const administrationCategories = [
  { en: 'Worship information coordination', ta: 'வழிபாட்டுத் தகவல் ஒருங்கிணைப்பு' },
  { en: 'Temple maintenance planning', ta: 'ஆலயப் பராமரிப்புத் திட்டமிடல்' },
  { en: 'Festival organisation', ta: 'திருவிழா ஒருங்கிணைப்பு' },
  { en: 'Spiritual learning activities', ta: 'ஆன்மிகக் கல்விச் செயல்பாடுகள்' },
  { en: 'Community service coordination', ta: 'சமூக சேவை ஒருங்கிணைப்பு' },
  { en: 'Visitor information', ta: 'பக்தர் தகவல் சேவை' },
  { en: 'Volunteer coordination', ta: 'தன்னார்வலர் ஒருங்கிணைப்பு' },
  { en: 'Financial documentation', ta: 'நிதி ஆவணப்படுத்தல்' },
  { en: 'Cultural heritage awareness', ta: 'பண்பாட்டுப் பாரம்பரிய விழிப்புணர்வு' },
  { en: 'Community communication', ta: 'சமூகத் தொடர்பு' },
];

export const resourceAllocationExample = [
  {
    id: 'maintenance',
    category: { en: 'Temple Maintenance', ta: 'ஆலயப் பராமரிப்பு' },
    amount: '₹2,50,000',
    share: 25,
  },
  {
    id: 'worship-festivals',
    category: { en: 'Worship and Festival Resources', ta: 'வழிபாடு மற்றும் திருவிழா வளங்கள்' },
    amount: '₹2,00,000',
    share: 20,
  },
  {
    id: 'annadhanam-community',
    category: { en: 'Annadhanam and Community Service', ta: 'அன்னதானம் மற்றும் சமூக சேவை' },
    amount: '₹2,00,000',
    share: 20,
  },
  {
    id: 'education',
    category: { en: 'Spiritual and Cultural Education', ta: 'ஆன்மிக மற்றும் பண்பாட்டுக் கல்வி' },
    amount: '₹1,50,000',
    share: 15,
  },
  {
    id: 'visitor-facilities',
    category: { en: 'Visitor Facilities', ta: 'பக்தர் வசதிகள்' },
    amount: '₹1,00,000',
    share: 10,
  },
  {
    id: 'administration',
    category: { en: 'Administration and Coordination', ta: 'நிர்வாகம் மற்றும் ஒருங்கிணைப்பு' },
    amount: '₹1,00,000',
    share: 10,
  },
];

export const resourceAllocationTotal = {
  amount: '₹10,00,000',
  share: 100,
};

export default {
  administrationCategories,
  resourceAllocationExample,
  resourceAllocationTotal,
};
