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
  span?: 'tall' | 'wide' | 'normal';
}

export const PHONE_NUMBER = '+91XXXXXXXXXX';
export const WHATSAPP_NUMBER = '91XXXXXXXXXX';
export const EMAIL_ADDRESS = 'ADD_OFFICIAL_EMAIL_HERE';

export const schoolConfig = {
  schoolName: 'Nistal Pre School',
  tagline: 'Little Steps Today, Big Dreams Tomorrow!',
  shortDescription:
    'A warm, joyful preschool in Chellikere, Kalyan Nagar, Bengaluru where young children explore, discover, create, and grow.',
  address: '2JHQ+PGX, Chelekare, Kalyan Nagar, Bengaluru, Karnataka 560043, India.',
  localityBadge: 'Chellikere, Kalyan Nagar, Bengaluru',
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
      ageRange: 'Sample Category',
      description:
        'Gentle introduction to a joyful classroom through sensory play, songs, movement, and early social bonding.',
      image:
        'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=900&q=80',
      imageAlt: 'Young children playing with colorful wooden blocks in a bright preschool room',
      accentColor: '#FFF7E8',
      badgeColor: '#FFE58A',
    },
    {
      id: 'nursery',
      name: 'Nursery',
      ageRange: 'Sample Category',
      description:
        'Curiosity-led learning with storytelling, rhymes, art exploration, and foundational motor skill activities.',
      image:
        'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=900&q=80',
      imageAlt: 'Happy preschooler engaged in creative hands-on learning',
      accentColor: '#EEF9FD',
      badgeColor: '#BDE7F5',
    },
    {
      id: 'lkg',
      name: 'LKG',
      ageRange: 'Sample Category',
      description:
        'Building early language, number sense, creative expression, and collaborative play in a supportive setting.',
      image:
        'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80',
      imageAlt: 'Children participating in interactive classroom learning activities',
      accentColor: '#EFFAF3',
      badgeColor: '#C9EBD6',
    },
    {
      id: 'ukg',
      name: 'UKG',
      ageRange: 'Sample Category',
      description:
        'Encouraging independent thinking, confident communication, and joyful readiness for primary school.',
      image:
        'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=900&q=80',
      imageAlt: 'Young learners smiling while working on a creative classroom project',
      accentColor: '#FFF2EE',
      badgeColor: '#FFB9A8',
    },
  ] as ProgramItem[],
  galleryImages: [
    {
      id: 'gal-1',
      src: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=1000&q=80',
      alt: 'Children building with colorful wooden blocks during free play',
      caption: 'Hands-On Block Play & Spatial Discovery',
      span: 'tall',
    },
    {
      id: 'gal-2',
      src: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=1000&q=80',
      alt: 'Preschooler painting with bright watercolors at an art table',
      caption: 'Creative Art & Color Exploration',
      span: 'normal',
    },
    {
      id: 'gal-3',
      src: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1000&q=80',
      alt: 'Smiling child enjoying a playful learning moment',
      caption: 'Joyful Everyday Moments',
      span: 'normal',
    },
    {
      id: 'gal-4',
      src: 'https://images.unsplash.com/photo-1560785496-3c9d27877182?auto=format&fit=crop&w=1000&q=80',
      alt: 'Bright and welcoming preschool classroom with child-sized furniture',
      caption: 'Warm & Welcoming Learning Spaces',
      span: 'wide',
    },
    {
      id: 'gal-5',
      src: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1000&q=80',
      alt: 'Young child reading and exploring picture books',
      caption: 'Storytime & Early Reading',
      span: 'normal',
    },
    {
      id: 'gal-6',
      src: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=1000&q=80',
      alt: 'Children playing together outdoors in a safe play area',
      caption: 'Active Outdoor Play & Movement',
      span: 'normal',
    },
  ] as GalleryImage[],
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

