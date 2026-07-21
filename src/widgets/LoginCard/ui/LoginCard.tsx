import { getTranslations } from 'next-intl/server';

import { OAuthProvider } from '@features/auth';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@shared/ui/shadcn/card';

export async function LoginCard() {
  const t = await getTranslations('loginPage');

  return (
    <Card className="w-full max-w-md border-border/60 shadow-sm">
      <CardHeader>
        <CardTitle>{t('title')}</CardTitle>
        <CardDescription>{t('description')}</CardDescription>
      </CardHeader>
      <CardFooter className="flex-col gap-2">
        <OAuthProvider provider="discord" />
        <OAuthProvider provider="github" />
      </CardFooter>
    </Card>
  );
}
