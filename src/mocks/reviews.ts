import type {Review} from '../types';

export const mockReviews: Review[] = [
  {
    id: 'review-1',
    date: '2019-04-24T10:00:00.000Z',
    user: {name: 'Max', avatarUrl: '/img/avatars/user-1.svg', isPro: false},
    comment: 'A quiet and picturesque place near the river. The apartment is clean, and the location is excellent.',
    rating: 4,
  },
  {
    id: 'review-2',
    date: '2019-04-12T10:00:00.000Z',
    user: {name: 'Sophie', avatarUrl: '/img/avatars/user-2.svg', isPro: true},
    comment: 'Great location, five minutes to the canals. The kitchen has everything needed for breakfast.',
    rating: 5,
  },
  {
    id: 'review-3',
    date: '2019-03-03T10:00:00.000Z',
    user: {name: 'Christopher', avatarUrl: '/img/avatars/user-4.svg', isPro: false},
    comment: 'Nice and clean, but the street gets noisy on Friday nights. The host answered every question quickly.',
    rating: 3,
  },
];
