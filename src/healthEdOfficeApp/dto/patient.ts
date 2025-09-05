import { User } from './user';

export class Patient {
  patientId: number;
  alternateId?: string;
  user?: User;
  patientNo?: string;
  name: string;
  dob: Date;
  address?: string;
  isActive: boolean;
}
