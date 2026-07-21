import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Suspense } from 'react';

import { AuthResultNotice } from '@features/auth';
import { ThemeToggle } from '@shared/ui/ThemeToggle';

import { SessionStatus } from './SessionStatus';

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('homePage');

  return (
    <>
      <Suspense fallback={null}>
        <AuthResultNotice />
      </Suspense>
      <h1>{t('title')}</h1>
      <SessionStatus />
      <ThemeToggle />
    </>
  );
}
