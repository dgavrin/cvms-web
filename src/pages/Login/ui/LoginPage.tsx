import { setRequestLocale } from 'next-intl/server';

import { GuestGuard } from '@features/auth';
import { LoginCard } from '@widgets/LoginCard';

interface LoginPageProps {
  params: Promise<{ locale: string }>;
}

export async function LoginPage({ params }: LoginPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className="flex min-h-svh items-center justify-center bg-linear-to-b from-background via-background to-muted/40 px-4 py-10 sm:px-6">
      <GuestGuard>
        <LoginCard />
      </GuestGuard>
    </main>
  );
}
