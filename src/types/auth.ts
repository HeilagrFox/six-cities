import type {Host} from './host';

export interface AuthInfo extends Host {
  email: string;
  token: string;
}
