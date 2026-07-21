'use client';

import { Loader2Icon } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect } from 'react';

import { useRouter } from '@shared/config/i18n';

import { useGetMeQuery } from '../api/authApi';

interface GuestGuardProps {
  children: React.ReactNode;
}

export function GuestGuard({ children }: GuestGuardProps) {
  const t = useTranslations('auth.guestGuard');
  const router = useRouter();
  const { data, isLoading } = useGetMeQuery();

  useEffect(() => {
    if (data) {
      router.replace('/');
    }
  }, [data, router]);

  if (isLoading || data) {
    return (
      <div
        className="flex items-center gap-3 text-muted-foreground"
        role="status"
      >
        <Loader2Icon className="size-5 animate-spin" />
        <span>{data ? t('redirecting') : t('checking')}</span>
      </div>
    );
  }
  return children;
}
