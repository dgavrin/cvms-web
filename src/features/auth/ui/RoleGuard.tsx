'use client';

import { Loader2Icon, ShieldXIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { UserRole } from '@entities/user';
import { Link } from '@shared/config/i18n';
import { useAppSelector } from '@shared/store';
import { Button } from '@shared/ui/shadcn/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@shared/ui/shadcn/card';

import { useGetMeQuery } from '../api/authApi';

interface RoleGuardProps {
  children: React.ReactNode;
  roles: UserRole[];
}

export function RoleGuard({ children, roles }: RoleGuardProps) {
  const t = useTranslations('auth.roleGuard');
  const status = useAppSelector((state) => state.auth.status);
  const { data: user, isLoading } = useGetMeQuery(undefined, {
    skip: status !== 'authenticated',
  });

  if (status === 'initializing' || (status === 'authenticated' && isLoading)) {
    return (
      <main
        className="flex flex-1 items-center justify-center px-4"
        aria-live="polite"
      >
        <div className="flex items-center gap-3 text-muted-foreground">
          <Loader2Icon className="size-5 animate-spin" />
          <p>{t('checking')}</p>
        </div>
      </main>
    );
  }

  if (user && roles.includes(user.role)) {
    return children;
  }

  return (
    <main className="flex flex-1 items-center justify-center px-4 py-10">
      <Card className="w-full max-w-md">
        <CardHeader>
          <ShieldXIcon className="size-8 text-destructive" />
          <CardTitle>{t('forbiddenTitle')}</CardTitle>
          <CardDescription>{t('forbiddenDescription')}</CardDescription>
        </CardHeader>
        <CardFooter>
          <Button nativeButton={false} render={<Link href="/" />}>
            {t('goHome')}
          </Button>
        </CardFooter>
      </Card>
    </main>
  );
}
