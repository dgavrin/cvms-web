'use client';

import { Loader2Icon } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect } from 'react';

import { useRouter } from '@shared/config/i18n';
import { useAppSelector } from '@shared/store';

interface GuestGuardProps {
  children: React.ReactNode;
}

export function GuestGuard({ children }: GuestGuardProps) {
  const t = useTranslations('auth.guestGuard');
  const router = useRouter();
  const status = useAppSelector((state) => state.auth.status);

  useEffect(() => {
    if (status === 'authenticated') {
      router.replace('/');
    }
  }, [router, status]);

  if (status === 'initializing' || status === 'authenticated') {
    return (
      <div
        className="flex items-center gap-3 text-muted-foreground"
        role="status"
      >
        <Loader2Icon className="size-5 animate-spin" />
        <span>
          {status === 'authenticated' ? t('redirecting') : t('checking')}
        </span>
      </div>
    );
  }
  return children;
}
