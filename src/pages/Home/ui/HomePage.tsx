import { getTranslations, setRequestLocale } from 'next-intl/server';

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
      <h1>{t('title')}</h1>
      <SessionStatus />
    </>
  );
}
