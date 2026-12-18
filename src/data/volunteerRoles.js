export const volunteerInterests = [
  { id: 'all', en: 'General Volunteering', ta: 'பொதுவான தன்னார்வ சேவை' },
  { id: 'community', en: 'Community Service', ta: 'சமூக சேவை' },
  { id: 'information', en: 'Temple Information', ta: 'கோயில் தகவல்கள்' },
  { id: 'cultural', en: 'Cultural Programmes', ta: 'பண்பாட்டு நிகழ்ச்சிகள்' },
  { id: 'education', en: 'Educational Activities', ta: 'கல்விச் செயல்பாடுகள்' },
  { id: 'environment', en: 'Environmental Care', ta: 'சுற்றுச்சூழல் பராமரிப்பு' },
  { id: 'creative', en: 'Creative Support', ta: 'படைப்பாக்க ஆதரவு' },
];

export const volunteerRoles = [
  {
    id: 'info-support',
    interest: 'information',
    title: { en: 'Temple Information Support', ta: 'பக்தர் தகவல் வழிகாட்டல்' },
    description: {
      en: 'Illustrative visitor guidance, directional clarity and polite bilingual communication at visitor desks.',
      ta: 'தகவல் மையங்களில் பக்தர்களுக்குப் பணிவான இருமொழி வழிகாட்டல் மற்றும் தெளிவான தகவல்கள் வழங்குதல்.',
    },
  },
  {
    id: 'festival-support',
    interest: 'cultural',
    title: { en: 'Festival Coordination Support', ta: 'திருவிழா ஒருங்கிணைப்பு ஆதரவு' },
    description: {
      en: 'Showcase supervised event queue assistance, floral arrangement logistics and welcoming hospitality.',
      ta: 'வழிகாட்டப்பட்ட வரிசை உதவி, மலர் அலங்கார ஏற்பாடுகள் மற்றும் அன்பான விருந்தோம்பல் பணிகள்.',
    },
  },
  {
    id: 'annadhanam-support',
    interest: 'community',
    title: { en: 'Annadhanam Support', ta: 'அன்னதான சேவை ஆதரவு' },
    description: {
      en: 'Illustrative community dining preparation, seating coordination for elders and hygienic serving support.',
      ta: 'சமூக உணவுத் தயாரிப்பு உதவி, முதியோருக்கான இருக்கை ஒருங்கிணைப்பு மற்றும் தூய்மையான பரிமாறல் ஆதரவு.',
    },
  },
  {
    id: 'environmental-care',
    interest: 'environment',
    title: { en: 'Temple Environmental Care', ta: 'ஆலயச் சுற்றுச்சூழல் பராமரிப்பு' },
    description: {
      en: 'Organised cleanliness of public courtyards, water conservation awareness and garden upkeep.',
      ta: 'பொது முற்றத் தூய்மை, நீர் சேமிப்பு விழிப்புணர்வு மற்றும் நந்தவனப் பராமரிப்பு.',
    },
  },
  {
    id: 'learning-support',
    interest: 'education',
    title: { en: 'Spiritual Learning Support', ta: 'ஆன்மிகக் கல்வி ஆதரவு' },
    description: {
      en: 'Organising bilingual reading materials, study hall seating and welcoming families to cultural sessions.',
      ta: 'இருமொழி வாசிப்புப் பொருட்கள் தயாரிப்பு, கல்வி அரங்க அமைப்பு மற்றும் குடும்பங்களை வரவேற்றல்.',
    },
  },
  {
    id: 'cultural-support',
    interest: 'cultural',
    title: { en: 'Cultural Programme Support', ta: 'பண்பாட்டு நிகழ்ச்சி ஆதரவு' },
    description: {
      en: 'General coordination for traditional music recitals, heritage talks and festival stage hospitality.',
      ta: 'பாரம்பரிய இசை நிகழ்ச்சிகள், பாரம்பரிய உரைகள் மற்றும் மேடை விருந்தோம்பலுக்கான ஒருங்கிணைப்பு.',
    },
  },
  {
    id: 'digital-creative',
    interest: 'creative',
    title: { en: 'Digital and Creative Support', ta: 'டிஜிட்டல் மற்றும் படைப்பாக்க ஆதரவு' },
    description: {
      en: 'Website information updates, educational bilingual layout design and respectful devotional photography.',
      ta: 'இணையதளத் தகவல் மேம்பாடு, இருமொழிக் கல்வி வடிவமைப்பு மற்றும் மரியாதையான புகைப்படப் பதிவு.',
    },
  },
  {
    id: 'accessibility-awareness',
    interest: 'community',
    title: { en: 'Accessibility Awareness', ta: 'அணுகல்தன்மை விழிப்புணர்வு' },
    description: {
      en: 'Exploring inclusive visitor flow concepts, clear large-print signage and compassionate elderly support.',
      ta: 'அனைவருக்குமான எளிய வழித்தடக் கருத்தாக்கங்கள், தெளிவான பெரிய எழுத்துப் பலகைகள் மற்றும் முதியோர் ஆதரவு.',
    },
  },
];

export default { volunteerInterests, volunteerRoles };
