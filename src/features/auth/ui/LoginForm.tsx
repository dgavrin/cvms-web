'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { useRouter } from '@shared/config/i18n';
import { isUnauthorizedError } from '@shared/lib/isUnauthorizedError';
import { applyTokenPair, useAppDispatch } from '@shared/store';
import { Button } from '@shared/ui/shadcn/button';
import { Input } from '@shared/ui/shadcn/input';

import { useLoginMutation } from '../api/authApi';
import { LoginFormValues, loginSchema } from '../lib/loginSchema';

export function LoginForm() {
  const t = useTranslations('auth.login');
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [login, { isLoading }] = useLoginMutation();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginFormValues>({
    defaultValues: {
      email: '',
      password: '',
    },
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    try {
      const tokens = await login(data).unwrap();
      applyTokenPair(dispatch, tokens);
      toast.success(t('success'));
      router.replace('/');
    } catch (error) {
      if (isUnauthorizedError(error)) {
        setError('password', { message: t('errors.invalidCredentials') });
        toast.error(t('errors.invalidCredentials'));
        return;
      }

      toast.error(t('errors.failed'));
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <div className="flex w-full flex-col gap-0.5 space-y-1.5">
        <label htmlFor="login-email" className="text-sm font-medium">
          {t('email')}
        </label>
        <Input
          id="login-email"
          type="email"
          autoComplete="email"
          {...register('email')}
        />
        {errors.email ? (
          <p className="text-sm text-destructive">{errors.email.message}</p>
        ) : null}
      </div>
      <div className="flex w-full flex-col gap-0.5 space-y-1.5">
        <label htmlFor="login-password" className="text-sm font-medium">
          {t('password')}
        </label>
        <Input
          id="login-password"
          type="password"
          autoComplete="current-password"
          {...register('password')}
        />
        {errors.password ? (
          <p className="text-sm text-destructive">{errors.password.message}</p>
        ) : null}
      </div>
      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? t('submitting') : t('submit')}
      </Button>
    </form>
  );
}
