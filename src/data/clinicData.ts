export const CLINIC_INFO = {
  name: 'Jivantika Diagnostic Clinic',
  shortWordmark: 'JIVANTIKA',
  bengaliName: 'জীবন্তিকা ডায়াগনস্টিক ক্লিনিক',
  doctorName: 'Dr. Swagatika Panda Pal',
  medicalCategory: 'Obstetrician-Gynecologist',
  tagline: "Women's Healthcare & Diagnostic Services",
  rating: 4.8,
  reviewCount: 95,
  addressFull:
    'Ground Floor, 23A, Purbalok Main Rd, Purbalok, Mukundapur, Kolkata, West Bengal 700099, India',
  addressShort:
    'Ground Floor, 23A, Purbalok Main Rd, Purbalok, Mukundapur, Kolkata, West Bengal 700099',
  phoneDisplay: '072058 66267',
  phoneHref: 'tel:+917205866267',
  plusCode: 'FCW2+M2 Kolkata, West Bengal',
  openingInfo: 'Open until 8:30 PM',
  openingDisclaimer:
    'Supplied listing information only — not a guarantee of consultation availability. Please contact the clinic to confirm current opening hours and appointment availability.',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Jivantika%20Diagnostic%20Clinic,%2023A%20Purbalok%20Main%20Rd,%20Mukundapur,%20Kolkata%20700099&t=&z=15&ie=UTF8&iwloc=&output=embed',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=23A%20Purbalok%20Main%20Rd,%20Purbalok,%20Mukundapur,%20Kolkata,%20West%20Bengal%20700099,%20India',
  // Configurable Google Reviews URL placeholder until the verified direct link is supplied
  googleReviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=Jivantika+Diagnostic+Clinic+Purbalok+Mukundapur+Kolkata',
  attributes: ['Women-owned', 'LGBTQ+ friendly', 'Online booking option listed'],
} as const;

export const PROMO_OFFER = {
  enabled: true,
  announcedDate: '2026-12-12',
  // Inclusive expiry date in YYYY-MM-DD (local clinic date check)
  validUntilIso: '2026-12-31',
  validUntilDisplay: '31 December 2026',
  heading: "Special Women's Health Diagnostic Offer",
  discountLabel: '25% OFF',
  services: ['TVS (Transvaginal Sonography)', 'Pap Smear'],
  note: 'Please contact the clinic to confirm offer eligibility and availability.',
} as const;

export function isOfferActive(now: Date = new Date()): boolean {
  if (!PROMO_OFFER.enabled) return false;
  const expiryEnd = new Date(`${PROMO_OFFER.validUntilIso}T23:59:59+05:30`);
  return now.getTime() <= expiryEnd.getTime();
}

export function getOfferDaysRemaining(now: Date = new Date()): number | null {
  if (!isOfferActive(now)) return null;
  const expiryEnd = new Date(`${PROMO_OFFER.validUntilIso}T23:59:59+05:30`);
  const diffMs = expiryEnd.getTime() - now.getTime();
  return Math.max(1, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
}

export const IMAGES = {
  heroSlide1: '/src/assets/images/hero_care_slide1_1798340702881.jpg',
  heroSlide2: '/src/assets/images/hero_consultation_slide2_1798340704146.jpg',
  heroSlide3: '/src/assets/images/hero_diagnostics_slide3_1798340702165.jpg',
  tvsDiagnostic: '/src/assets/images/service_ultrasound_tvs_1798340703977.jpg',
  papSmearWellness: '/src/assets/images/service_pap_wellness_1798340704738.jpg',
  doctorOffice: '/src/assets/images/doctor_office_editorial_1798340706131.jpg',
} as const;

export interface HeroSlide {
  id: string;
  eyebrow: string;
  headline: string;
  description: string;
  image: string;
  imageAlt: string;
  imageNote?: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'care',
    eyebrow: 'Care That Understands Every Woman',
    headline: 'Every Woman Deserves Thoughtful Care.',
    description:
      'Discover a welcoming healthcare experience at Jivantika Diagnostic Clinic, with attentive consultation and patient comfort in Mukundapur, Kolkata.',
    image: IMAGES.heroSlide1,
    imageAlt: 'Representative bright and calm clinic waiting lounge',
    imageNote: 'Representative clinic ambiance photograph',
  },
  {
    id: 'compassion',
    eyebrow: 'Associated Doctor · Dr. Swagatika Panda Pal',
    headline: "Women's Health. Compassionate Attention.",
    description:
      'Connect with Dr. Swagatika Panda Pal for gynaecology-related consultation enquiries in a supportive, patient-first environment.',
    image: IMAGES.heroSlide2,
    imageAlt: 'Representative consultation photograph of a physician speaking with a patient',
    imageNote: 'Illustrative consultation imagery',
  },
  {
    id: 'confidence',
    eyebrow: 'Purbalok, Mukundapur · Kolkata',
    headline: 'Care, Convenience & Confidence.',
    description:
      "Explore women's healthcare and diagnostic services at Jivantika Diagnostic Clinic, Mukundapur.",
    image: IMAGES.heroSlide3,
    imageAlt: 'Representative modern diagnostic clinic reception and consultation corridor',
    imageNote: 'Representative diagnostic interior imagery',
  },
];

export interface CareBlock {
  number: string;
  title: string;
  description: string;
  consultationType: string;
}

export const GYNAECOLOGY_BLOCKS: CareBlock[] = [
  {
    number: '01',
    title: 'Gynaecological Consultation',
    description:
      'Connect with the clinic for gynaecology-related consultation and healthcare enquiries.',
    consultationType: 'Gynaecology Consultation',
  },
  {
    number: '02',
    title: 'Pregnancy Care',
    description:
      'Explore pregnancy-related consultation and healthcare guidance.',
    consultationType: 'Pregnancy-related Consultation',
  },
  {
    number: '03',
    title: "Women's Health",
    description:
      'A welcoming healthcare environment for women seeking medical consultation.',
    consultationType: "Women's Health Enquiry",
  },
  {
    number: '04',
    title: "Preventive Women's Health",
    description:
      "Explore available women's health screening and diagnostic enquiries.",
    consultationType: 'Diagnostic Enquiry',
  },
];

export interface Testimonial {
  id: string;
  reviewer: string;
  rating: number;
  quote: string;
  source: string;
}

// Verbatim excerpts supplied from Google Reviews — do not alter or invent sentences
export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'jk-kr',
    reviewer: 'Jk Kr',
    rating: 5,
    quote:
      'Excellent experience at Jivantika Diagnostics. I have known Dr. Swagatika Panda Ma\'am for the last 4 years. Recently she treated my mother and performed her operation successfully.',
    source: 'Google Review',
  },
  {
    id: 'indradeo-das',
    reviewer: 'Indradeo Das',
    rating: 5,
    quote:
      "Had a great experience with Dr. Swagatika Panda Pal at Jivantika Diagnostic Clinic. Got an appointment the very next day, and the doctor listened carefully and explained the issue very well. All tests were done in the same place without wasting any time. Very convenient and reliable for ladies' health problems.",
    source: 'Google Review',
  },
  {
    id: 'priyanka-halder',
    reviewer: 'Priyanka Halder',
    rating: 5,
    quote:
      'My heartfelt thanks to the entire team at Jivantika clinic for taking such wonderful care of me throughout my pregnancy. Also Dr. Swagatika always guided me with the right medications and advice, keeping both my baby and me healthy and safe.',
    source: 'Google Review',
  },
];

export const CONSULTATION_TYPES = [
  'Gynaecology Consultation',
  'Pregnancy-related Consultation',
  "Women's Health Enquiry",
  'Diagnostic Enquiry',
  'Other',
] as const;

export const NAV_LINKS = [
  { id: 'home', label: 'HOME', href: '#home' },
  { id: 'about', label: 'ABOUT', href: '#about' },
  { id: 'gynaecology', label: 'GYNAECOLOGY', href: '#gynaecology' },
  { id: 'diagnostics', label: 'DIAGNOSTICS', href: '#diagnostics' },
  { id: 'reviews', label: 'REVIEWS', href: '#reviews' },
  { id: 'contact', label: 'CONTACT', href: '#contact' },
] as const;
