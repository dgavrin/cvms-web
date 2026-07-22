'use client';

import { useTranslations } from 'next-intl';

import { baseApi } from '@shared/api';
import { useRouter } from '@shared/config/i18n';
import { clearAuthTokens, useAppDispatch } from '@shared/store';
import { Button } from '@shared/ui/shadcn/button';

import { useLogoutMutation } from '../api/authApi';

export function LogoutButton() {
  const t = useTranslations('auth');
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [logout, { isLoading }] = useLogoutMutation();

  const handleLogout = async () => {
    try {
      await logout().unwrap();
    } catch {
      // not now
    } finally {
      clearAuthTokens(dispatch);
      dispatch(baseApi.util.resetApiState());
      router.replace('/');
    }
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
