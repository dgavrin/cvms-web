import { setRequestLocale } from 'next-intl/server';

import { HealthStatus } from './HeathStatus';

interface HealthPageProps {
  params: Promise<{ locale: string }>;
}

export async function HealthPage({ params }: HealthPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className="flex min-h-svh items-center justify-center p-6">
      <HealthStatus />
    </main>
  );
}
