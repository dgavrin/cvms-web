'use client';

import { Loader2Icon, TriangleAlertIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect } from 'react';

import { useRouter } from '@shared/config/i18n';
import {
  applyTokenPair,
  clearAuthTokens,
  setAuthStatus,
  useAppDispatch,
  useAppSelector,
} from '@shared/store';
import { refreshSession } from '@shared/store/features/auth/refreshSession';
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

interface AuthGuardProps {
  children: React.ReactNode;
}

export function AuthGuard({ children }: AuthGuardProps) {
  const t = useTranslations('auth.authGuard');
  const router = useRouter();
  const status = useAppSelector((state) => state.auth.status);
  const dispatch = useAppDispatch();
  const { data, error, isLoading, isFetching, refetch } = useGetMeQuery(
    undefined,
    { skip: status !== 'authenticated' },
  );

  const unauthorized =
    typeof error === 'object' &&
    error !== null &&
    'status' in error &&
    error.status === 401;
  const shouldRedirect = unauthorized || status === 'anonymous';

  const handleRetrySession = async () => {
    if (status === 'unavailable') {
      dispatch(setAuthStatus('initializing'));
      const result = await refreshSession();
      if (result.ok) {
        applyTokenPair(dispatch, result.tokens);
        return;
      }
      if (result.reason === 'unauthorized') {
        clearAuthTokens(dispatch);
        return;
      }
      dispatch(setAuthStatus('unavailable'));
      return;
    }
    void refetch();
  };

  useEffect(() => {
    if (shouldRedirect) {
      router.replace('/login');
    }
  }, [router, shouldRedirect]);

  if (status === 'authenticated' && data) {
    return children;
  }

  if (status === 'initializing' || isLoading || shouldRedirect) {
    return (
      <main
        className="flex min-h-svh items-center justify-center px-4"
        aria-live="polite"
      >
        <div className="flex items-center gap-3 text-muted-foreground">
          <Loader2Icon className="size-5 animate-spin" />
          <p>{shouldRedirect ? t('redirecting') : t('checking')}</p>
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
            onClick={handleRetrySession}
          >
            {isFetching && <Loader2Icon className="animate-spin" />}
            {t('retry')}
          </Button>
        </CardFooter>
      </Card>
    </main>
  );
}
