export type InstituteCategory = 'jee_neet' | 'upsc' | 'coding' | 'languages' | 'ca_cs' | 'other';

export interface Institute {
  id: string;
  owner_id: string | null;
  name: string;
  description: string | null;
  category: InstituteCategory;
  address: string;
  city: string;
  state: string;
  pincode: string | null;
  latitude: number | null;
  longitude: number | null;
  phone: string | null;
  email: string | null;
  website: string | null;
  image_url: string | null;
  price_range: string | null;
  is_verified: boolean;
  features: string[];
  created_at: string;
  updated_at: string;
  avg_rating?: number;
  review_count?: number;
}

export interface Review {
  id: string;
  institute_id: string;
  user_id: string;
  rating: number;
  title: string | null;
  content: string;
  is_verified: boolean;
  helpful_count: number;
  created_at: string;
  updated_at: string;
  profile?: Profile;
}

export interface Profile {
  id: string;
  user_id: string;
  full_name: string | null;
  email: string | null;
  phone: string | null;
  avatar_url: string | null;
  location: string | null;
  is_institute_owner: boolean;
  created_at: string;
  updated_at: string;
}

export interface Favorite {
  id: string;
  user_id: string;
  institute_id: string;
  created_at: string;
}

export const CATEGORY_LABELS: Record<InstituteCategory, string> = {
  jee_neet: 'JEE/NEET',
  upsc: 'UPSC',
  coding: 'Coding',
  languages: 'Languages',
  ca_cs: 'CA/CS',
  other: 'Other',
};

export const CATEGORY_ICONS: Record<InstituteCategory, string> = {
  jee_neet: '🔬',
  upsc: '📚',
  coding: '💻',
  languages: '🌍',
  ca_cs: '📊',
  other: '📖',
};
