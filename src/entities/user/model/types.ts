import { Locale } from 'next-intl';

import { PaginatedResponse } from '@shared/api';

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

export type PaginatedUsers = PaginatedResponse<User>;

export interface ListUsersParams {
  limit?: number;
}

export type UpdateUserStatusParams = Pick<User, 'id' | 'status'>;
export type UpdateUserRoleParams = Pick<User, 'id' | 'role'>;
export type DeleteUserParams = Pick<User, 'id'>;
export interface RegisterParams {
  email: string;
  password: string;
  role: 'CANDIDATE' | 'RECRUITER';
}

export interface LoginParams {
  email: string;
  password: string;
}
