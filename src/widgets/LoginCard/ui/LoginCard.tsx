import { useTranslations } from 'next-intl';

import { OAuthProvider } from '@features/auth';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@shared/ui/shadcn/card';

export function LoginCard() {
  const t = useTranslations('loginPage');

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
