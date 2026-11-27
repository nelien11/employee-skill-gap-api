import { UserRole } from '../../../entities/user-account.entity';

export interface AuthenticatedUser {
  userId: number;
  employeeId: number;
  email: string;
  role: UserRole;
}

export interface JwtPayload {
  sub: number;
  employeeId: number;
  email: string;
  role: UserRole;
}
