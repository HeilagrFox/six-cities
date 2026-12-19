import type {City} from './city';
import type {Host} from './host';
import type {Location} from './location';

export const OfferType = {
  Apartment: 'apartment',
  Room: 'room',
  House: 'house',
  Hotel: 'hotel',
} as const;

export type OfferType = (typeof OfferType)[keyof typeof OfferType];

export interface OfferPreview {
  id: string;
  title: string;
  type: OfferType;
  price: number;
  previewImage: string;
  city: City;
  location: Location;
  isFavorite: boolean;
  isPremium: boolean;
  rating: number;
}

export interface Offer extends Omit<OfferPreview, 'previewImage'> {
  description: string;
  bedrooms: number;
  goods: string[];
  host: Host;
  images: string[];
  maxAdults: number;
}
