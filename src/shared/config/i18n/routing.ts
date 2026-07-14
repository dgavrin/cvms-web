import { defineRouting } from 'next-intl/routing';

import { DEFAULT_LOCALE, LOCALES } from './config';

export const routing = defineRouting({
  localePrefix: 'never',
  localeDetection: true,
  locales: LOCALES,
  defaultLocale: DEFAULT_LOCALE,
});
