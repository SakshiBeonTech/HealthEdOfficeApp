import { User } from './user';

export class AdminUser {
  adminId: number;
  user?: User;
  questionText: string;
  name: string;
  isActive: boolean;
}
