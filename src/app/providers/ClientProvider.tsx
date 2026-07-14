import { Locale, NextIntlClientProvider } from 'next-intl';

import { ThemeProvider } from './ThemeProvider';

interface ClientProviderProps {
  children: React.ReactNode;
  locale: Locale;
}

export function ClientProvider({ children, locale }: ClientProviderProps) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <NextIntlClientProvider locale={locale}>
        {children}
      </NextIntlClientProvider>
    </ThemeProvider>
  );
}
