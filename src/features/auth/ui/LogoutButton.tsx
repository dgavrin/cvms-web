'use client';

import { useTranslations } from 'next-intl';

import { Button } from '@shared/ui/shadcn/button';

import { useLogoutMutation } from '../api/authApi';

export function LogoutButton() {
  const t = useTranslations('auth');
  const [logout, { isLoading }] = useLogoutMutation();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <Button
      variant="outline"
      size="sm"
      disabled={isLoading}
      onClick={handleLogout}
    >
      {t('logout')}
    </Button>
  );
}
