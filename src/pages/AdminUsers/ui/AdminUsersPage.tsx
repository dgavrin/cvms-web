import { getTranslations, setRequestLocale } from 'next-intl/server';

import { AdminUsersList } from '@features/admin-users';
import { AdminGuard } from '@features/auth';

interface AdminUsersPageProps {
  params: Promise<{ locale: string }>;
}

export async function AdminUsersPage({ params }: AdminUsersPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('adminUsersPage');

  return (
    <AdminGuard>
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-4 px-4 py-8 sm:px-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {t('title')}
          </h1>
          <p className="mt-1 text-muted-foreground">{t('description')}</p>
        </div>
        <AdminUsersList />
      </main>
    </AdminGuard>
  );
}
