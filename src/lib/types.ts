export interface Riad {
  id: string;
  slug: string;
  name: string;
  city: string;
  description: string;
  price_per_night: number;
  rating: number;
  reviews_count: number;
  capacity: number;
  bedrooms: number;
  bathrooms: number;
  amenities: string[];
  image_url: string;
  gallery_urls: string[];
}

export interface Reservation {
  id: string;
  riad_id: string;
  guest_name: string;
  email: string;
  phone: string;
  check_in: string;
  check_out: string;
  guests: number;
  special_requests: string;
  total_price: number;
  created_at: string;
}

export const CITIES = [
  'Marrakech',
  'Fès',
  'Chefchaouen',
  'Essaouira',
  'Agadir',
] as const;
