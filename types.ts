
export type FormStatus = 'idle' | 'loading' | 'success' | 'error';

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  avatar: string;
  content: string;
  rating: number;
}

export interface CityBadge {
  name: string;
  image?: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
}
