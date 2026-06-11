export interface Service {
  id: string;
  title: string;
  category: 'makeup' | 'salon' | 'nails' | 'hair';
  priceRange: string;
  description: string;
  features: string[];
  image: string;
}

export interface Course {
  id: string;
  title: string;
  duration: string;
  level: 'Beginner' | 'Advanced' | 'Masterclass';
  description: string;
  curriculum: string[];
  certification: boolean;
  image: string;
}

export interface Review {
  id: string;
  name: string;
  role: 'Bride' | 'Student' | 'Party Client';
  comment: string;
  serviceReceived: string;
  rating: number;
  image?: string;
}
