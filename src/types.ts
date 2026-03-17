export type HouseStatus = 'available' | 'almost-taken' | 'occupied';

export interface Amenity {
  id: string;
  name: string;
  icon: string;
}

export interface Listing {
  id: string;
  title: string;
  price: number;
  location: string;
  neighborhood: string;
  type: 'Bedsitter' | '1BR' | '2BR' | '3BR';
  status: HouseStatus;
  confidenceScore: number;
  isVerified: boolean;
  image: string;
  amenities: string[];
  description: string;
  rating: number;
  reviewsCount: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'status' | 'new_listing' | 'booking';
  isRead: boolean;
}
