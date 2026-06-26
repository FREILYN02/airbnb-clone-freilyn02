export interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  rating: number;
  category: string;
  images: string[];
  hostName: string;
  location: string;
  amenities: string[];
  maxGuests: number;
}
