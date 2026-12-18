import { MEDIA_ASSETS } from '../assets/mediaMap';

const GALLERY_KEYS = [
  {
    id: 'gal-1',
    key: 'hero',
    featured: true,
    title: { en: 'South Indian Temple Gopuram', ta: 'தென்னிந்தியக் கோயில் கோபுரம்' },
  },
  {
    id: 'gal-2',
    key: 'mandapam',
    title: { en: 'Carved Pillared Mandapam', ta: 'செதுக்கப்பட்ட கற்றூண் மண்டபம்' },
  },
  {
    id: 'gal-3',
    key: 'pillars',
    title: { en: 'Thousand-Pillared Stonework', ta: 'ஆயிரம் கால் மண்டபச் சிற்பங்கள்' },
  },
  {
    id: 'gal-4',
    key: 'lamp',
    title: { en: 'Traditional Brass Oil Lamp', ta: 'பாரம்பரியப் பித்தளை குத்துவிளக்கு' },
  },
  {
    id: 'gal-5',
    key: 'flowers',
    title: { en: 'Flower Offering Preparations', ta: 'மலர் அர்ப்பணிப்புத் தயாரிப்புகள்' },
  },
  {
    id: 'gal-6',
    key: 'prakaram',
    title: { en: 'Peaceful Temple Corridor', ta: 'அமைதியான கோயில் பிரகாரம்' },
  },
  {
    id: 'gal-7',
    key: 'courtyard',
    title: { en: 'Coastal Stone Architecture', ta: 'கடற்கரைக் கற்கோயில் கட்டிடக்கலை' },
  },
  {
    id: 'gal-8',
    key: 'kolam',
    title: { en: 'Navaratri Festival Display', ta: 'நவராத்திரி திருவிழா கொலு' },
  },
  {
    id: 'gal-9',
    key: 'procession',
    title: { en: 'Traditional Temple Chariot Heritage', ta: 'பாரம்பரியத் திருக்கோயில் தேர் மரபு' },
  },
  {
    id: 'gal-10',
    key: 'mridangam',
    title: { en: 'Devotional Musical Instruments', ta: 'பக்தி இசைக் கருவிகள்' },
  },
  {
    id: 'gal-11',
    key: 'sculpture',
    title: { en: 'Cultural Stone Relief Heritage', ta: 'பண்பாட்டுக் கல் சிற்பப் பாரம்பரியம்' },
  },
  {
    id: 'gal-12',
    key: 'annadhanam',
    title: { en: 'Community Annadhanam Arrangement', ta: 'சமூக அன்னதான உணவுப் பரிமாறல்' },
  },
  {
    id: 'gal-13',
    key: 'deepam',
    title: { en: 'Sacred Temple Complex Horizon', ta: 'ஆலய வளாகக் கோபுரத் தோற்றம்' },
  },
  {
    id: 'gal-14',
    key: 'diwali',
    title: { en: 'Evening Oil Lamp Reflection', ta: 'மாலை நேர அகல் விளக்கொளி' },
  },
];

export const galleryItems = GALLERY_KEYS.map((item) => {
  const asset = MEDIA_ASSETS[item.key];
  return {
    ...item,
    src: asset.src,
    alt: asset.alt,
    caption: asset.caption,
    attribution: asset.attribution,
  };
});

export default galleryItems;
