
export enum UserRole {
  WORKER = 'TRABALHADOR',
  OWNER = 'PATRAO',
  ADMIN = 'ADMIN'
}

export enum VerificationStatus {
  UNVERIFIED = 'NAO_VERIFICADO',
  PENDING = 'PENDENTE',
  VERIFIED = 'VERIFICADO',
  REJECTED = 'REJEITADO'
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  verificationStatus: VerificationStatus;
  bakeryName?: string;
  nuit?: string;
  province: string;
  avatar?: string;
}

export interface AuthState {
  user: UserProfile | null;
  isAuthenticated: boolean;
}

export interface JobListing {
  id: string;
  title: string;
  bakery: string;
  location: string;
  salary: string;
  description: string;
  postedAt: string;
}
