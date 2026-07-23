import { UserRole } from '@entities/user';
import { NavItem } from '@shared/config/navigation';
import { AuthStatus } from '@shared/store';

export function isNavVisible({
  item,
  status,
  role,
}: {
  item: NavItem;
  status: AuthStatus;
  role: UserRole | undefined;
}): boolean {
  switch (item.visibility.type) {
    case 'all':
      return true;
    case 'auth':
      return status === 'authenticated';
    case 'roles':
      return (
        status === 'authenticated' &&
        role !== undefined &&
        item.visibility.roles.includes(role)
      );
    case 'guest':
    default:
      return status === 'anonymous';
  }
}
