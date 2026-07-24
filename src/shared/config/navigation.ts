import { UserRole } from '@entities/user';

export type NavVisibility =
  | { type: 'all' }
  | { type: 'guest' }
  | { type: 'auth' }
  | { type: 'roles'; roles: UserRole[] };

export type NavItem = {
  href: string;
  labelKey: 'home' | 'profile' | 'login' | 'users';
  visibility: NavVisibility;
};

export const NAV_ITEMS: NavItem[] = [
  { href: '/', labelKey: 'home', visibility: { type: 'all' } },
  { href: '/profile', labelKey: 'profile', visibility: { type: 'auth' } },
  { href: '/login', labelKey: 'login', visibility: { type: 'guest' } },
  {
    href: '/users',
    labelKey: 'users',
    visibility: { type: 'roles', roles: ['ADMIN'] },
  },
];
