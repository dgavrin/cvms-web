import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Suspense } from 'react';

import { Skeleton } from '@shared/ui/shadcn/skeleton';

import { SearchResults } from './SearchResults';

interface SearchPageProps {
  params: Promise<{ locale: string }>;
}

export async function SearchPage({ params }: SearchPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('searchPage');

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-3 px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
        {t('title')}
      </h1>
      <Suspense fallback={<Skeleton />}>
        <SearchResults />
      </Suspense>
    </main>
  );
}
