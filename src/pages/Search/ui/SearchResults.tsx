'use client';

import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';

export function SearchResults() {
  const t = useTranslations('searchPage');
  const searchParams = useSearchParams();
  const query = searchParams?.get('q');

  if (!query) {
    return <p className="text-muted-foreground">{t('emptyQuery')}</p>;
  }
  return (
    <>
      <p className="text-muted-foreground">{t('stub', { query })}</p>
      <p className="text-sm text-muted-foreground">{t('noResultsHint')}</p>
    </>
  );
}
