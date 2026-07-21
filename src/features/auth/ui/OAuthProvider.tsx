import { getTranslations } from 'next-intl/server';

import { OAuthProvider as OAuthProviderType } from '@entities/OAuthProvider';
import { cn } from '@shared/lib/utils';
import { buttonVariants } from '@shared/ui/shadcn/button';

interface OAuthProviderProps {
  provider: OAuthProviderType;
}

export async function OAuthProvider({ provider }: OAuthProviderProps) {
  const t = await getTranslations('loginPage');

  return (
    <a
      href={`${process.env.NEXT_PUBLIC_API_URL}/auth/${provider}`}
      className={cn(
        buttonVariants({ size: 'lg', variant: 'outline' }),
        'w-full',
      )}
    >
      {t('loginWith', {
        provider: provider.charAt(0).toUpperCase() + provider.slice(1),
      })}
    </a>
  );
}
