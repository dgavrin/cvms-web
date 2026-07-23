'use client';

import { SearchIcon } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

import { useRouter } from '@shared/config/i18n';
import { Button } from '@shared/ui/shadcn/button';
import { Input } from '@shared/ui/shadcn/input';

export function SearchBar() {
  const t = useTranslations('search');
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(() => searchParams?.get('q') ?? '');

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      router.push('/search');
      return;
    }

    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value);
  };

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className="flex min-w-0 flex-1 items-center gap-2"
    >
      <label htmlFor="search-bar-input" className="sr-only">
        {t('label')}
      </label>
      <Input
        id="search-bar-input"
        type="search"
        value={query}
        onChange={handleChange}
        placeholder={t('placeholder')}
        autoComplete="off"
        className="min-w-0"
      />
      <Button
        type="submit"
        variant="outline"
        size="icon"
        aria-label={t('submit')}
      >
        <SearchIcon />
      </Button>
    </form>
  );
}
