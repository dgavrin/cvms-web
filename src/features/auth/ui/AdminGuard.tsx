import { RoleGuard } from './RoleGuard';

interface AdminGuardProps {
  children: React.ReactNode;
}

export function AdminGuard({ children }: AdminGuardProps) {
  return <RoleGuard roles={['ADMIN']}>{children}</RoleGuard>;
}
