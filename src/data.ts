import heroBridal from './assets/images/hero_bridal_makeup_1781161632478.png';
import academyTrain from './assets/images/academy_training_1781161649219.png';
import engagementGlam from './assets/images/engagement_glam_1781161666022.png';

import { Service, Course, Review } from './types';

export const BRAND_INFO = {
  name: 'Namita Garg Makeover',
  tagline: 'Professional Bridal Makeup Artist & Academy',
  location: 'Chinhat, Chauraha, Lucknow, Uttar Pradesh',
  phone: '+916391157751', // Default simulated business WhatsApp number for direct redirect
  instagram: 'namitagargmakeover',
  instagramURL: 'https://www.instagram.com/namitagargmakeover',
  stats: [
    { label: 'Happy Brides', value: '100+' },
    { label: 'Certified Graduates', value: '150+' },
    { label: 'Years Experience', value: '6+' },
    { label: 'Course Offerings', value: '8+' }
  ]
};

export const SERVICES_DATA: Service[] = [
  {
    id: 'bridal-hd',
    title: 'Elite Bridal HD Makeup',
    category: 'makeup',
    priceRange: '₹15,000 - ₹25,000',
    description: 'High-definition bridal makeover with pristine skin correction, customized eye art, and draping.',
    features: ['Long-lasting 16hr wear', 'Premium luxury lashes included', 'Outfit draping & jewelry setting', 'Pre-bridal skin glow consultation'],
    image: heroBridal
  },
  {
    id: 'engagement-glam',
    title: 'Royal Engagement Makeover',
    category: 'makeup',
    priceRange: '₹8,000 - ₹12,000',
    description: 'Flawless dewy or matte finish for your ring ceremony, tailored to perfectly match your attire.',
    features: ['Dewy premium airbrush-like finish', 'Eye-styling with customized lenses', 'Elegant hairstyle integration', 'Sari/Lehenga draping service'],
    image: engagementGlam
  },
  {
    id: 'party-makeup',
    title: 'Glamorous Party Makeover',
    category: 'makeup',
    priceRange: '₹3,500 - ₹6,000',
    description: 'Perfect for bridesmaids, sangeet, pre-wedding functions, or signature events.',
    features: ['Occasion-themed visual tones', 'High-definition camera ready', 'Blow dry or customized hair design', 'Pristine lash enhancement'],
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'luxury-laser-hair',
    title: 'Creative Hair Art & Styling',
    category: 'hair',
    priceRange: '₹1,500 - ₹4,500',
    description: 'Signature bridal buns, messy braids, floral enhancements, or luxury blowouts.',
    features: ['Symmetrical volume-built styling', 'Fresh floral setups', 'Hair extensions & tiaras guidance', 'High-hold styling products'],
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'luxe-nail-art',
    title: 'Luxury Chrome & Gel Nail Art',
    category: 'nails',
    priceRange: '₹1,200 - ₹3,000',
    description: 'High-end extension sets, chrome nails, 3D overlays, and custom bridal extensions.',
    features: ['Nontoxic non-chipping premium formulas', 'Hand-painted miniature detailing', 'Gel builder overlay', 'Swarovski stone placements'],
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'advanced-facial-spa',
    title: 'Aroma Signature Skin Glow',
    category: 'salon',
    priceRange: '₹2,500 - ₹5,000',
    description: 'Deep pre-wedding prep for glowing, radiant skin from within.',
    features: ['Organic botanical steam', 'Acupressure face relaxing sequence', 'Premium brightening serum massage', 'Gold/Hydra glow setting mask'],
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=600'
  }
];

export const COURSES_DATA: Course[] = [
  {
    id: 'master-bridal',
    title: 'Masterclass in Professional Bridal Makeup',
    duration: '4 Weeks (Intensive)',
    level: 'Masterclass',
    description: 'A complete step-by-step program to master royal Indian bridal makeovers, Airbrush techniques, and premium portfolio creation.',
    curriculum: [
      'Understanding global skin tones and complexions',
      'Airbrush vs. High-Definition (HD) applications',
      'Signature heavy glitter & smokey custom eye art',
      'Traditional Lucknowi & Punjabi bridal drapes',
      'Sourcing, marketing, and commercial styling tips'
    ],
    certification: true,
    image: academyTrain
  },
  {
    id: 'self-makeup',
    title: 'Personal Grooming & 3D Glam Suite',
    duration: '5 Days Boot camp',
    level: 'Beginner',
    description: 'Designed for everyday look formulation, styling routine crafting, and mastering your own features with confidence.',
    curriculum: [
      'Determining specific personal skin types',
      'The 10-minute signature day-to-night look',
      'Perfect winged liner & bold lip definition',
      'Contouring and highlight balance',
      'Everyday hair blowouts & simple styling hacks'
    ],
    certification: true,
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=600'
  }
];

export const REVIEWS_DATA: Review[] = [
  {
    id: 'rev-1',
    name: 'Anjali Verma',
    role: 'Bride',
    comment: 'Namita did my makeup for my wedding in Lucknow. Truly professional! The makeup stayed flawless for 14 hours straight, and the draping was absolutely secure. I got so many compliments!',
    serviceReceived: 'Elite Bridal HD Makeup',
    rating: 5
  },
  {
    id: 'rev-2',
    name: 'Tanya Singh',
    role: 'Student',
    comment: 'I joined Beauty Gurukul for the professional makeup course. Namita Ma’am explains everything so clearly. She personally supervises our practice sessions and helps us understand every minute detail.',
    serviceReceived: 'Masterclass in Bridal Makeup',
    rating: 5
  },
  {
    id: 'rev-3',
    name: 'Priyanka Gupta',
    role: 'Party Client',
    comment: 'Highly recommend Namita Garg Makeover! Visited them for my brother’s engagement look. She gave me such a soft, radiant look. No patches, no heavy layers, just pristine glow.',
    serviceReceived: 'Royal Engagement Makeover',
    rating: 5
  }
];
