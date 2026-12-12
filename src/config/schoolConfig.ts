export interface ProgramItem {
  id: string;
  name: string;
  ageRange: string;
  description: string;
  image: string;
  imageAlt: string;
  accentColor: string;
  badgeColor: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: string;
  span?: 'tall' | 'wide' | 'normal';
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const PHONE_NUMBER = '+91XXXXXXXXXX';
export const WHATSAPP_NUMBER = '91XXXXXXXXXX';
export const EMAIL_ADDRESS = 'ADD_OFFICIAL_EMAIL_HERE';

export const schoolConfig = {
  schoolName: 'Nistal Pre School',
  tagline: 'Learning with Love. Growing with Values',
  heroHeadline: 'Give Your Child a Beautiful Beginning!',
  shortDescription:
    'Run by the Missionaries of Our Lady of Perpetual Help Sisters (MPS), Nistal Pre School is a private Catholic co-educational preschool in MeghanaPalya, Chellikere, Bengaluru.',
  address: 'MeghanaPalya, Chellikere, Kalyan Nagar, Bengaluru, Karnataka 560043, India.',
  localityBadge: 'MeghanaPalya, Chellikere, Bengaluru – 560043',
  established: '2021',
  management: 'Missionaries of Our Lady of Perpetual Help Sisters (MPS)',
  principal: 'Sr. Darshan Sangeetha Clara. I, MPS',
  affiliation: 'State Board of Karnataka',
  gender: 'Co-educational (Play Group to UKG)',
  admissionsYear: 'Academic Year 2027–2028',
  admissionsStatus: 'ADMISSION OPEN!',
  institutionalObjective:
    'To offer students a comprehensive education, through the systematic and critical assimilation of our own culture and identity as Indian, supported above all by human and Christian values.',
  mission:
    'Our schools are a Catholic educational institution that provides comprehensive, quality education at the preschool, with a project that harmonizes Faith, Culture, and Life from the Redemptive dimension. It supports the formation provided at home by the family, strengthening human-spiritual values, so that upon reaching maturity, they may live in freedom and with responsibility, building a just, fraternal, and solidary society.',
  vision:
    'To be a Catholic institution recognized for its excellent way of harmonizing faith, culture, and life from the Redemptive dimension, offering our male and female students a comprehensive formation beyond the mere acquisition of academic knowledge. We foster their growth as persons through the development of their capacities and a high social and solidary sense, especially toward those most in need.',
  phoneNumber: PHONE_NUMBER,
  whatsappNumber: WHATSAPP_NUMBER,
  emailAddress: EMAIL_ADDRESS,
  facebookUrl: 'https://www.facebook.com/p/Nistal-Pre-School-61595684670765/',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Nistal+Pre+School+Chellikere+Bengaluru',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Nistal%20Pre%20School%2C%20Chellikere%2C%20Kalyan%20Nagar%2C%20Bengaluru%2C%20Karnataka%20560043&t=&z=16&ie=UTF8&iwloc=&output=embed',
  openingHours: {
    note: 'To be confirmed by the school',
    weekdays: 'Monday – Friday: 9:00 AM – 1:00 PM (Placeholder)',
    saturday: 'Saturday: By Appointment (Placeholder)',
    sunday: 'Sunday: Closed (Placeholder)',
  },
  programs: [
    {
      id: 'play-group',
      name: 'Play Group',
      ageRange: 'Early Years',
      description:
        'Gentle introduction to a joyful classroom through sensory play, songs, movement, and early social bonding.',
      image: '/images/school/image3.jpeg',
      imageAlt: 'Play Group children enjoying joyful classroom activities at Nistal Pre School',
      accentColor: '#FFF7E8',
      badgeColor: '#FFE58A',
    },
    {
      id: 'nursery',
      name: 'Nursery',
      ageRange: 'Foundation',
      description:
        'Curiosity-led learning with storytelling, rhymes, art exploration, and foundational motor skill activities.',
      image: '/images/school/image5.jpeg',
      imageAlt: 'Nursery students engaged in creative hands-on learning at Nistal Pre School',
      accentColor: '#EEF9FD',
      badgeColor: '#BDE7F5',
    },
    {
      id: 'lkg',
      name: 'LKG',
      ageRange: 'Lower Kindergarten',
      description:
        'Building early language, number sense, creative expression, and collaborative play in a supportive setting.',
      image: '/images/school/image6.jpeg',
      imageAlt: 'LKG children participating in interactive classroom learning at Nistal Pre School',
      accentColor: '#EFFAF3',
      badgeColor: '#C9EBD6',
    },
    {
      id: 'ukg',
      name: 'UKG',
      ageRange: 'Upper Kindergarten',
      description:
        'Encouraging independent thinking, confident communication, and joyful readiness for primary school.',
      image: '/images/school/image7.jpeg',
      imageAlt: 'UKG students working on classroom projects at Nistal Pre School',
      accentColor: '#FFF2EE',
      badgeColor: '#FFB9A8',
    },
  ] as ProgramItem[],
  galleryImages: [
    {
      id: 'gal-1',
      src: '/images/school/image8.jpeg',
      alt: 'Classroom learning at Nistal Pre School',
      caption: 'Classroom Learning',
      category: 'Classroom Learning',
      span: 'wide',
    },
    {
      id: 'gal-2',
      src: '/images/school/image9.jpeg',
      alt: 'Art and craft activities at Nistal Pre School',
      caption: 'Art and Craft',
      category: 'Art and Craft',
      span: 'normal',
    },
    {
      id: 'gal-3',
      src: '/images/school/image10.jpeg',
      alt: 'Festival celebrations at Nistal Pre School',
      caption: 'Festival Celebrations',
      category: 'Festival Celebrations',
      span: 'normal',
    },
    {
      id: 'gal-4',
      src: '/images/school/image11.jpeg',
      alt: 'Sports and physical activities at Nistal Pre School',
      caption: 'Sports and Physical Activities',
      category: 'Sports & Activities',
      span: 'normal',
    },
    {
      id: 'gal-5',
      src: '/images/school/image12.jpeg',
      alt: 'Educational trips and outings at Nistal Pre School',
      caption: 'Educational Trips',
      category: 'Educational Trips',
      span: 'normal',
    },
    {
      id: 'gal-6',
      src: '/images/school/image13.jpeg',
      alt: 'Annual Day celebrations at Nistal Pre School',
      caption: 'Annual Day',
      category: 'Annual Day',
      span: 'wide',
    },
    {
      id: 'gal-7',
      src: '/images/school/image14.jpeg',
      alt: 'Graduation Day at Nistal Pre School',
      caption: 'Graduation Day',
      category: 'Graduation Day',
      span: 'normal',
    },
    {
      id: 'gal-8',
      src: '/images/school/image16.jpeg',
      alt: 'Special events and achievements at Nistal Pre School',
      caption: 'Special Events & Achievements',
      category: 'Special Events',
      span: 'normal',
    },
  ] as GalleryImage[],
  faqs: [
    {
      question: 'Which classes are available at Nistal Pre School?',
      answer:
        'Nistal Pre School offers co-educational classes for Play Group, Nursery, LKG, and UKG. Please contact the school office to confirm current class availability.',
    },
    {
      question: 'How do I apply for admission?',
      answer:
        'Contact the school office to check eligibility, seat availability, required documents, and the admission process for the 2027–2028 academic year.',
    },
    {
      question: 'How do children learn at Nistal Pre School?',
      answer:
        'Children learn through age-appropriate activities, stories, songs, play, creative expression, guided classroom learning, and social interaction.',
    },
    {
      question: 'How can parents communicate with teachers?',
      answer:
        'Parents can contact the school office and participate in scheduled Parent–Teacher Meetings.',
    },
    {
      question: 'Does the school organise celebrations and educational trips?',
      answer:
        'Yes, the school organises festival celebrations, Annual Day, Graduation Day, sports activities, and educational outings as part of its learning programme.',
    },
    {
      question: 'Where is the school located?',
      answer:
        'Nistal Pre School is located in MeghanaPalya, Chellikere, Bengaluru, Karnataka – 560043.',
    },
    {
      question: 'How can I know the fee structure?',
      answer:
        'Please contact the school office for the current fee schedule and payment instructions.',
    },
  ] as FAQItem[],
  socialLinks: {
    facebook: 'https://www.facebook.com/p/Nistal-Pre-School-61595684670765/',
  },
};

export function isPhoneConfigured(): boolean {
  return Boolean(
    schoolConfig.phoneNumber &&
      !schoolConfig.phoneNumber.includes('X') &&
      schoolConfig.phoneNumber.trim().length > 4
  );
}

export function isWhatsAppConfigured(): boolean {
  return Boolean(
    schoolConfig.whatsappNumber &&
      !schoolConfig.whatsappNumber.includes('X') &&
      schoolConfig.whatsappNumber.trim().length > 4
  );
}

export function isEmailConfigured(): boolean {
  return Boolean(
    schoolConfig.emailAddress &&
      !schoolConfig.emailAddress.includes('ADD_OFFICIAL_EMAIL_HERE') &&
      schoolConfig.emailAddress.includes('@')
  );
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${schoolConfig.whatsappNumber}?text=${encoded}`;
}

export function openWhatsApp(message: string): boolean {
  if (!isWhatsAppConfigured()) {
    return false;
  }
  const url = buildWhatsAppUrl(message);
  window.open(url, '_blank', 'noopener,noreferrer');
  return true;
}

export function callSchool(): boolean {
  if (!isPhoneConfigured()) {
    return false;
  }
  window.location.href = `tel:${schoolConfig.phoneNumber}`;
  return true;
}

export function buildMailtoUrl(subject: string, body: string): string {
  const encodedSubject = encodeURIComponent(subject);
  const encodedBody = encodeURIComponent(body);
  return `mailto:${schoolConfig.emailAddress}?subject=${encodedSubject}&body=${encodedBody}`;
}

export function sendEmail(subject: string, body: string): boolean {
  if (!isEmailConfigured()) {
    return false;
  }
  window.location.href = buildMailtoUrl(subject, body);
  return true;
}
