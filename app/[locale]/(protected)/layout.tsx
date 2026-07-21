import { AuthGuard } from '@features/auth';

interface ProtectedLayoutProps {
  children: React.ReactNode;
}

export default async function ProtectedLayout({
  children,
}: ProtectedLayoutProps) {
  return <AuthGuard>{children}</AuthGuard>;
}
