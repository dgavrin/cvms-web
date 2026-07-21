'use client';

import { Loader2Icon, TriangleAlertIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect } from 'react';

import { useRouter } from '@shared/config/i18n';
import { Button } from '@shared/ui/shadcn/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@shared/ui/shadcn/card';

import { useGetMeQuery } from '../api/authApi';
import { isUnauthorized } from '../lib/isUnauthorized';

interface AuthGuardProps {
  children: React.ReactNode;
}

export function AuthGuard({ children }: AuthGuardProps) {
  const t = useTranslations('auth.authGuard');
  const router = useRouter();
  const { data, error, isLoading, isFetching, refetch } = useGetMeQuery();
  const unauthorized = isUnauthorized(error);

  useEffect(() => {
    if (unauthorized) {
      router.replace('/login');
    }
  }, [router, unauthorized]);

  if (data) {
    return children;
  }

  if (isLoading || unauthorized) {
    return (
      <main
        className="flex min-h-svh items-center justify-center px-4"
        aria-live="polite"
      >
        <div className="flex items-center gap-3 text-muted-foreground">
          <Loader2Icon className="size-5 animate-spin" />
          <p>{unauthorized ? t('redirecting') : t('checking')}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-svh items-center justify-center px-4 py-10">
      <Card className="w-full max-w-md">
        <CardHeader>
          <TriangleAlertIcon className="size-8 text-destructive" />
          <CardTitle>{t('unavailableTitle')}</CardTitle>
          <CardDescription>{t('unavailableDescription')}</CardDescription>
        </CardHeader>
        <CardContent />
        <CardFooter>
          <Button
            className="w-full sm:w-auto"
            disabled={isFetching}
            onClick={() => void refetch()}
          >
            {isFetching && <Loader2Icon className="animate-spin" />}
            {t('retry')}
          </Button>
        </CardFooter>
      </Card>
    </main>
  );
}
