import { getTranslations } from 'next-intl/server';

import { RegisterForm } from '@features/auth';
import { Link } from '@shared/config/i18n';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@shared/ui/shadcn/card';

export async function RegisterCard() {
  const t = await getTranslations('registerPage');

  return (
    <Card className="w-full max-w-md border-border/60 shadow-sm">
      <CardHeader>
        <CardTitle>{t('title')}</CardTitle>
        <CardDescription>{t('description')}</CardDescription>
      </CardHeader>
      <CardContent>
        <RegisterForm />
      </CardContent>
      <CardFooter className="justify-center">
        <p className="text-sm text-muted-foreground">
          {t('haveAccount')}{' '}
          <Link
            href="/login"
            className="font-medium text-foreground underline-offset-4 hover:underline"
          >
            {t('signIn')}
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}
