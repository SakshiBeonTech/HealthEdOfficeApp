import { User } from './user';
export class Provider {
  providerId: number;
  alternateId?: string;
  user?: User;
  name: string;
  npi?: string;
  isActive: boolean;
}
