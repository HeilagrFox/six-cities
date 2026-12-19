import type {Host} from './host';

export interface Review {
  id: string;
  date: string;
  user: Host;
  comment: string;
  rating: number;
}
