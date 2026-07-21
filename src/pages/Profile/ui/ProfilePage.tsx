import { getTranslations, setRequestLocale } from 'next-intl/server';

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@shared/ui/shadcn/card';

interface ProfilePageProps {
  params: Promise<{ locale: string }>;
}

export async function ProfilePage({ params }: ProfilePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('profilePage');

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="text-2xl sm:text-3xl">{t('title')}</CardTitle>
          <CardDescription>{t('description')}</CardDescription>
        </CardHeader>
      </Card>
    </main>
  );
}
