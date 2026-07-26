import { getTranslations, setRequestLocale } from 'next-intl/server';

import { AttributeLibraryList } from '@features/attribute-library';
import { RoleGuard } from '@features/auth';

interface AttributeLibraryPageProps {
  params: Promise<{ locale: string }>;
}

export async function AttributeLibraryPage({
  params,
}: AttributeLibraryPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('attributeLibraryPage');

  return (
    <RoleGuard roles={['ADMIN', 'RECRUITER']}>
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-4 px-4 py-8 sm:px-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {t('title')}
          </h1>
          <p className="mt-1 text-muted-foreground">{t('description')}</p>
        </div>
        <AttributeLibraryList />
      </main>
    </RoleGuard>
  );
}
