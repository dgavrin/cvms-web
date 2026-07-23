'use client';

import { useTranslations } from 'next-intl';

import { LogoutButton, useGetMeQuery } from '@features/auth';
import { Link, usePathname } from '@shared/config/i18n';
import { NAV_ITEMS } from '@shared/config/navigation';
import { cn } from '@shared/lib/utils';
import { useAppSelector } from '@shared/store';
import { Button } from '@shared/ui/shadcn/button';
import { Skeleton } from '@shared/ui/shadcn/skeleton';

import { isActivePath } from '../lib/isActivePath';
import { isNavVisible } from '../lib/isNavVisible';

export function HeaderNavigation() {
  const t = useTranslations('header');
  const pathname = usePathname();
  const status = useAppSelector((state) => state.auth.status);
  const { data: user } = useGetMeQuery(undefined, {
    skip: status !== 'authenticated',
  });

  const items = NAV_ITEMS.filter((item) =>
    isNavVisible({ item, status, role: user?.role }),
  );

  return (
    <div className="flex min-w-0 items-center gap-2">
      <nav
        aria-label={t('nav.main')}
        className="hidden items-center gap-1 sm:flex"
      >
        {items.map((item) => {
          const active = isActivePath(pathname, item.href);
          return (
            <Button
              key={item.href}
              variant={active ? 'secondary' : 'ghost'}
              size="sm"
              nativeButton={false}
              render={
                <Link
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                />
              }
            >
              {t(`nav.${item.labelKey}`)}
            </Button>
          );
        })}
      </nav>
      {status === 'initializing' || status === 'unavailable' ? (
        <Skeleton className="h-8 w-28" aria-label={t('session.loading')} />
      ) : status === 'authenticated' && user ? (
        <div className="flex items-center gap-2">
          <span
            className={cn(
              'hidden max-w-40 truncate text-sm text-muted-foreground md:inline',
            )}
            title={user.email}
          >
            {user.email}
          </span>
          <LogoutButton />
        </div>
      ) : null}
    </div>
  );
}
