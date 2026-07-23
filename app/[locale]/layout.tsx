import { Geist_Mono, Montserrat } from 'next/font/google';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { ClientProvider } from '@app/providers';
import { routing } from '@shared/config/i18n';
import { cn } from '@shared/lib/utils';
import { Header } from '@widgets/Header';

import type { Metadata } from 'next';

// eslint-disable-next-line import/no-unassigned-import
import '@shared/styles/globals.css';

const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-sans' });
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

interface RootLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function RootLayout({
  children,
  params,
}: RootLayoutProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      className={cn(
        'h-full',
        'antialiased',
        geistMono.variable,
        'font-sans',
        montserrat.variable,
      )}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <ClientProvider locale={locale}>
          <Header />
          <div className="flex flex-1 flex-col">{children}</div>
        </ClientProvider>
      </body>
    </html>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  return {
    title: t('homePage.metadata.title'),
    description: t('homePage.metadata.description'),
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}
