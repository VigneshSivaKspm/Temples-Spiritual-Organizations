export const festivals = [
  {
    id: 'vinayagar-chaturthi',
    number: '01',
    tradition: 'ganesha',
    name: { en: 'Vinayagar Chaturthi', ta: 'விநாயகர் சதுர்த்தி' },
    description: {
      en: 'A widely celebrated devotional festival honouring Lord Ganesha, associated with wisdom, auspicious beginnings and community prayers.',
      ta: 'ஞானம், மங்களகரமான தொடக்கங்கள் மற்றும் கூட்டுப் பிரார்த்தனைகளுடன் தொடர்புடைய விநாயகப் பெருமானைப் போற்றும் திருவிழா.',
    },
    activities: {
      en: ['Traditional Ganesha prayers', 'Floral & leaf offerings', 'Community devotional gatherings'],
      ta: ['பாரம்பரிய விநாயகர் வழிபாடு', 'மலர் மற்றும் அறுகம்புல் அர்ப்பணிப்பு', 'சமூக பக்திச் சங்கமம்'],
    },
    imageKey: 'flowers',
  },
  {
    id: 'maha-shivaratri',
    number: '02',
    tradition: 'shiva',
    name: { en: 'Maha Shivaratri', ta: 'மகா சிவராத்திரி' },
    description: {
      en: 'An important night-long devotional observance dedicated to Lord Shiva, characterised by quiet reflection, lamp worship and devotional hymns.',
      ta: 'சிவபெருமானுக்கு அர்ப்பணிக்கப்பட்ட இரவு நேர பக்தி வழிபாட்டுத் திருவிழா; அமைதியான சிந்தனை, தீப வழிபாடு மற்றும் திருமுறை பாராயணத்துடன் நடைபெறுகிறது.',
    },
    activities: {
      en: ['Evening & night lamp lighting', 'Traditional Shiva devotional chanting', 'Quiet meditation vigils'],
      ta: ['மாலை மற்றும் இரவு தீப வழிபாடு', 'பாரம்பரிய திருமுறை பாராயணம்', 'அமைதியான தியான வழிபாடு'],
    },
    imageKey: 'lamp',
  },
  {
    id: 'thaipusam',
    number: '03',
    tradition: 'murugan',
    name: { en: 'Thaipusam', ta: 'தைப்பூசம்' },
    description: {
      en: 'A major Tamil devotional festival associated with Lord Murugan, emphasising faith, discipline, community service and devotional music.',
      ta: 'முருகப்பெருமானுடன் தொடர்புடைய முக்கியத் தமிழ் பக்தித் திருவிழா; நம்பிக்கை, ஒழுக்கம், அன்னதான சேவை மற்றும் பக்தி இசையை வெளிப்படுத்துகிறது.',
    },
    activities: {
      en: ['Murugan devotional prayers', 'Community annadhanam sharing', 'Traditional temple music'],
      ta: ['முருகன் பக்திப் பிரார்த்தனை', 'சமூக அன்னதானப் பகிர்வு', 'பாரம்பரியத் திருக்கோயில் இசை'],
    },
    imageKey: 'procession',
  },
  {
    id: 'panguni-uthiram',
    number: '04',
    tradition: 'tamil',
    name: { en: 'Panguni Uthiram', ta: 'பங்குனி உத்திரம்' },
    description: {
      en: 'An important observance within several Tamil Hindu temple traditions celebrating harmony, sacred vows and community worship.',
      ta: 'நல்லிணக்கம், புனித வழிபாடு மற்றும் கூட்டுப் பக்தியைப் போற்றும் பல தமிழ் இந்துக் கோயில் மரபுகளில் இடம்பெறும் முக்கியத் திருவிழா.',
    },
    activities: {
      en: ['Special temple floral decor', 'Traditional festival prayers', 'Cultural community gathering'],
      ta: ['சிறப்பு மலர் அலங்காரங்கள்', 'பாரம்பரியத் திருவிழா வழிபாடு', 'பண்பாட்டுச் சமூகக் கூடல்'],
    },
    imageKey: 'mandapam',
  },
  {
    id: 'navaratri',
    number: '05',
    tradition: 'amman',
    name: { en: 'Navaratri', ta: 'நவராத்திரி' },
    description: {
      en: 'Nine evenings celebrating Goddess Amman traditions, devotional music, traditional Kolu displays and community cultural sharing.',
      ta: 'அம்மன் வழிபாட்டு மரபுகள், பக்தி இசை, பாரம்பரியக் கொலு காட்சி மற்றும் சமூகப் பண்பாட்டுப் பகிர்வைப் போற்றும் ஒன்பது இரவுத் திருவிழா.',
    },
    activities: {
      en: ['Traditional Kolu heritage display', 'Classical devotional music recitals', 'Evening Amman prayers'],
      ta: ['பாரம்பரியக் கொலு அலங்காரம்', 'செவ்வியல் பக்தி இசை நிகழ்ச்சிகள்', 'மாலை அம்மன் வழிபாடு'],
    },
    imageKey: 'kolam',
  },
  {
    id: 'deepavali',
    number: '06',
    tradition: 'lights',
    name: { en: 'Deepavali', ta: 'தீபாவளி' },
    description: {
      en: 'The festival of lights celebrating inner clarity, goodwill, family fellowship and the triumph of knowledge over ignorance.',
      ta: 'அக ஒளி, நல்லெண்ணம், குடும்ப ஒற்றுமை மற்றும் அறியாமை நீங்கி அறிவு ஒளிர்வதைப் போற்றும் தீப ஒளித் திருநாள்.',
    },
    activities: {
      en: ['Lighting traditional clay & brass lamps', 'Morning prayer & family greetings', 'Sharing sweets & kindness'],
      ta: ['மண் மற்றும் பித்தளை விளக்குகள் ஏற்றுதல்', 'காலை வழிபாடும் வாழ்த்துப் பகிர்வும்', 'இனிப்பும் அன்பும் பகிர்தல்'],
    },
    imageKey: 'diwali',
  },
  {
    id: 'karthigai-deepam',
    number: '07',
    tradition: 'lights',
    name: { en: 'Karthigai Deepam', ta: 'கார்த்திகை தீபம்' },
    description: {
      en: 'An ancient Tamil festival of lamps symbolising spiritual light, gratitude and serenity across homes and temple courtyards.',
      ta: 'இல்லங்களிலும் கோயில் திருச்சுற்றுகளிலும் ஆன்மிக ஒளி, நன்றி உணர்வு மற்றும் அமைதியைக் குறிக்கும் தொன்மையான தமிழ் தீபத் திருவிழா.',
    },
    activities: {
      en: ['Rows of earthen oil lamps', 'Evening courtyard lighting', 'Tamil devotional hymns'],
      ta: ['வரிசை வரிசையாக அகல் விளக்குகள்', 'மாலைத் திருச்சுற்று தீப அலங்காரம்', 'தமிழ் பக்திப் பாடல்கள்'],
    },
    imageKey: 'deepam',
  },
  {
    id: 'vaikunta-ekadashi',
    number: '08',
    tradition: 'vishnu',
    name: { en: 'Vaikunta Ekadashi', ta: 'வைகுண்ட ஏகாதசி' },
    description: {
      en: 'A serene Vaishnavite devotional observance focused on prayer, Divya Prabandham recitation and spiritual contemplation.',
      ta: 'பெருமாள் வழிபாடு, நாலாயிர திவ்ய பிரபந்தப் பாராயணம் மற்றும் ஆன்மிகச் சிந்தனையில் கவனம் செலுத்தும் அமைதியான வைணவ விரதத் திருநாள்.',
    },
    activities: {
      en: ['Devotional literature recitation', 'Early morning temple prayers', 'Quiet spiritual reflection'],
      ta: ['பக்தி இலக்கியப் பாராயணம்', 'அதிகாலைக் கோயில் வழிபாடு', 'அமைதியான ஆன்மிகச் சிந்தனை'],
    },
    imageKey: 'hero',
  },
  {
    id: 'skanda-sashti',
    number: '09',
    tradition: 'murugan',
    name: { en: 'Skanda Sashti', ta: 'கந்த சஷ்டி' },
    description: {
      en: 'A six-day devotional observance associated with Lord Murugan traditions, marked by hymns, simplicity and inner discipline.',
      ta: 'திருப்புகழ் பாராயணம், எளிமை மற்றும் அக ஒழுக்கத்துடன் முருகப்பெருமான் மரபில் கடைப்பிடிக்கப்படும் ஆறு நாள் பக்தி விரதம்.',
    },
    activities: {
      en: ['Devotional hymn recitations', 'Mindful fasting & prayer traditions', 'Community bhajan gatherings'],
      ta: ['பக்திப் பாடல் பாராயணம்', 'விரதமும் பிரார்த்தனை மரபுகளும்', 'கூட்டு பஜனை நிகழ்வுகள்'],
    },
    imageKey: 'pillars',
  },
  {
    id: 'tamil-new-year',
    number: '10',
    tradition: 'tamil',
    name: { en: 'Tamil New Year', ta: 'தமிழ்ப் புத்தாண்டு' },
    description: {
      en: 'Cultural and devotional traditions welcoming the Tamil New Year with gratitude, temple visits, floral decor and family harmony.',
      ta: 'நன்றி உணர்வு, கோயில் தரிசனம், மலர் அலங்காரம் மற்றும் குடும்ப நல்லிணக்கத்துடன் தமிழ்ப் புத்தாண்டை வரவேற்கும் பண்பாட்டு மற்றும் பக்தி மரபுகள்.',
    },
    activities: {
      en: ['Morning temple darshan tradition', 'Traditional cultural greetings', 'Community hospitality'],
      ta: ['காலைக் கோயில் தரிசன மரபு', 'பாரம்பரியப் பண்பாட்டு வாழ்த்துகள்', 'சமூக விருந்தோம்பல்'],
    },
    imageKey: 'courtyard',
  },
];

export default festivals;
