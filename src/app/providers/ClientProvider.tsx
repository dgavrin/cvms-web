import { Locale, NextIntlClientProvider } from 'next-intl';

import { Toaster } from '@shared/ui/shadcn/sonner';

import { StoreProvider } from './StoreProvider';
import { ThemeProvider } from './ThemeProvider';

interface ClientProviderProps {
  children: React.ReactNode;
  locale: Locale;
}

export function ClientProvider({ children, locale }: ClientProviderProps) {
  return (
    <StoreProvider>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <NextIntlClientProvider locale={locale}>
          {children}
        </NextIntlClientProvider>
        <Toaster position="bottom-right" richColors closeButton />
      </ThemeProvider>
    </StoreProvider>
  );
}
