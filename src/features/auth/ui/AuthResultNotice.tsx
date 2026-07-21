'use client';

import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useEffect } from 'react';
import { toast } from 'sonner';

import { useRouter } from '@shared/config/i18n';

import { useGetMeQuery } from '../api/authApi';

const AUTH_TOAST_ID = 'auth-callback';
const AUTH_TOAST_DURATION = 5000;

export function AuthResultNotice() {
  const t = useTranslations('auth.callback');
  const router = useRouter();
  const searchParams = useSearchParams();
  const isCallback = searchParams?.get('auth') === 'ok';

  const { isSuccess, isError } = useGetMeQuery(undefined, {
    skip: !isCallback,
  });

  useEffect(() => {
    if (!isCallback) {
      return;
    }

    if (isSuccess || isError) {
      toast[isSuccess ? 'success' : 'error'](
        isSuccess ? t('success') : t('failure'),
        {
          id: AUTH_TOAST_ID,
          duration: AUTH_TOAST_DURATION,
        },
      );
      router.replace('/');
      return;
    }

    toast.loading(t('checking'), {
      id: AUTH_TOAST_ID,
    });
  }, [isCallback, isError, isSuccess, router, t]);

  return null;
}
