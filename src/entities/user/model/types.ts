import { Locale } from 'next-intl';

export type UserRole = 'ADMIN' | 'CANDIDATE' | 'RECRUITER';
export type UserStatus = 'ACTIVE' | 'BLOCKED';
export type UserTheme = 'LIGHT' | 'DARK' | 'SYSTEM';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  locale: Locale;
  theme: UserTheme;
}
