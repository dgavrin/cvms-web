'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { toast } from 'sonner';

import { OAuthProvider as OAuthProviderType } from '@entities/OAuthProvider';
import { applyTokenPair, useAppDispatch } from '@shared/store';
import { Button } from '@shared/ui/shadcn/button';

import { authApi } from '../api/authApi';
import { startOAuthPopup } from '../lib/oauthPopup';

const OAUTH_TOAST_ID = 'oauth-login';

interface OAuthProviderProps {
  provider: OAuthProviderType;
}

export function OAuthProvider({ provider }: OAuthProviderProps) {
  const t = useTranslations('auth.oauth');
  const dispatch = useAppDispatch();
  const [isPending, setIsPending] = useState(false);
  const label = t('loginWith', {
    provider: provider.charAt(0).toUpperCase() + provider.slice(1),
  });

  const handleClick = async () => {
    setIsPending(true);
    toast.loading(t('checking'), { id: OAUTH_TOAST_ID });
    const result = await startOAuthPopup(provider);
    if (!result.ok) {
      toast.error(t(result.reason), { id: OAUTH_TOAST_ID });
      setIsPending(false);
      return;
    }
    applyTokenPair(dispatch, result.tokens);
    void dispatch(
      authApi.endpoints.getMe.initiate(undefined, { forceRefetch: true }),
    );
    toast.success(t('success'), { id: OAUTH_TOAST_ID });
    setIsPending(false);
  };

  return (
    <Button
      type="button"
      size="lg"
      variant="outline"
      className="w-full"
      disabled={isPending}
      onClick={() => void handleClick()}
    >
      {label}
    </Button>
  );
}
