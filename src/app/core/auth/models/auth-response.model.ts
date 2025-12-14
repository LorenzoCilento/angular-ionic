import { UserProfile } from './user.model';

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface LoginResponse extends TokenPair {
  user: UserProfile;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegistrationRequest {
  email: string;
  password: string;
  username: string;
  firstName?: string;
  lastName?: string;
}
