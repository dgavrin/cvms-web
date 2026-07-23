import { getTranslations } from 'next-intl/server';

import { LocaleSwitch } from '@features/locale-switch';
import { ThemeSwitch } from '@features/theme-switch';
import { Link } from '@shared/config/i18n';

export async function Header() {
  const t = await getTranslations('header');

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center gap-3 px-4 sm:px-6">
        <Link
          href="/"
          className="text-base font-semibold tracking-tight"
          aria-label={t('brandHome')}
        >
          {t('brand')}
        </Link>
        <div className="ml-auto flex items-center gap-2">
          <LocaleSwitch />
          <ThemeSwitch />
        </div>
      </div>
    </header>
  );
}
