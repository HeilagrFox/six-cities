import {CityName, OfferType} from '../types';
import type {City, Offer, OfferPreview} from '../types';

const amsterdam: City = {
  name: CityName.Amsterdam,
  location: {latitude: 52.3676, longitude: 4.9041, zoom: 12},
};

export const mockOffers: OfferPreview[] = [
  {
    id: 'offer-1',
    title: 'Beautiful & luxurious apartment at great location',
    type: OfferType.Apartment,
    price: 120,
    previewImage: '/img/offers/1.jpg',
    city: amsterdam,
    location: {latitude: 52.3909, longitude: 4.9021, zoom: 14},
    isFavorite: true,
    isPremium: true,
    rating: 4.8,
  },
  {
    id: 'offer-2',
    title: 'Wood and stone place',
    type: OfferType.Room,
    price: 80,
    previewImage: '/img/offers/2.jpg',
    city: amsterdam,
    location: {latitude: 52.3695, longitude: 4.8531, zoom: 14},
    isFavorite: false,
    isPremium: false,
    rating: 4,
  },
  {
    id: 'offer-3',
    title: 'Canal View Prinsengracht',
    type: OfferType.Apartment,
    price: 132,
    previewImage: '/img/offers/3.jpg',
    city: amsterdam,
    location: {latitude: 52.374, longitude: 4.8897, zoom: 14},
    isFavorite: true,
    isPremium: false,
    rating: 4.5,
  },
  {
    id: 'offer-4',
    title: 'Nice, cozy, warm big bed apartment',
    type: OfferType.House,
    price: 180,
    previewImage: '/img/offers/5.jpg',
    city: amsterdam,
    location: {latitude: 52.3851, longitude: 4.8732, zoom: 14},
    isFavorite: false,
    isPremium: true,
    rating: 3.1,
  },
];

export const mockOffer: Offer = {
  id: 'offer-1',
  title: 'Beautiful & luxurious apartment at great location',
  type: OfferType.Apartment,
  price: 120,
  city: amsterdam,
  location: {latitude: 52.3909, longitude: 4.9021, zoom: 14},
  isFavorite: true,
  isPremium: true,
  rating: 4.8,
  description: 'A quiet and picturesque place near the canals. The building dates back to the 18th century. An independent house where the bustle of the city gives way to a quiet, colorful alley.',
  bedrooms: 3,
  goods: ['Wifi', 'Washing machine', 'Towels', 'Heating', 'Coffee machine', 'Kitchen', 'Dishwasher', 'Cable TV', 'Fridge'],
  host: {name: 'Angelina', avatarUrl: '/img/avatars/avatar-angelina.svg', isPro: true},
  images: ['/img/offers/1.jpg', '/img/offers/4.jpg', '/img/offers/6.jpg', '/img/offers/8.jpg', '/img/offers/10.jpg', '/img/offers/12.jpg', '/img/offers/14.jpg'],
  maxAdults: 4,
};
