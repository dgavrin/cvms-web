import { setRequestLocale } from 'next-intl/server';

import { GuestGuard } from '@features/auth';
import { RegisterCard } from '@widgets/RegisterCard';

interface RegisterPageProps {
  params: Promise<{ locale: string }>;
}

export async function RegisterPage({ params }: RegisterPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className="flex flex-1 items-center justify-center bg-linear-to-b from-background via-background to-muted/40 px-4 py-10 sm:px-6">
      <GuestGuard>
        <RegisterCard />
      </GuestGuard>
    </main>
  );
}
