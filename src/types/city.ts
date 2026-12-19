import type {Location} from './location';

export const CityName = {
  Paris: 'Paris',
  Cologne: 'Cologne',
  Brussels: 'Brussels',
  Amsterdam: 'Amsterdam',
  Hamburg: 'Hamburg',
  Dusseldorf: 'Dusseldorf',
} as const;

export type CityName = (typeof CityName)[keyof typeof CityName];

export interface City {
  name: CityName;
  location: Location;
}
