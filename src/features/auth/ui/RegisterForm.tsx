'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { toast } from 'sonner';

import { useRouter } from '@shared/config/i18n';
import { isConflictError } from '@shared/lib/isConflictError';
import { applyTokenPair, useAppDispatch } from '@shared/store';
import { Button } from '@shared/ui/shadcn/button';
import { Input } from '@shared/ui/shadcn/input';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@shared/ui/shadcn/select';

import { useRegisterMutation } from '../api/authApi';
import { RegisterFormValues, registerSchema } from '../lib/registerSchema';

import { OAuthProvider } from './OAuthProvider';

export function RegisterForm() {
  const t = useTranslations('auth.register');
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [registerUser, { isLoading }] = useRegisterMutation();
  const roleItems = (['CANDIDATE', 'RECRUITER'] as const).map((role) => ({
    label: t(`roles.${role}`),
    value: role,
  }));

  const {
    register,
    control,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    defaultValues: {
      email: '',
      password: '',
      role: 'CANDIDATE',
    },
    resolver: zodResolver(registerSchema),
  });

  const role = useWatch({ control, name: 'role' });
  const onSubmit = async (data: RegisterFormValues) => {
    try {
      const tokens = await registerUser(data).unwrap();
      applyTokenPair(dispatch, tokens);
      toast.success(t('success'));
      router.replace('/');
    } catch (error) {
      if (isConflictError(error)) {
        setError('email', { message: t('errors.emailTaken') });
      }

      toast.error(t('errors.failed'));
    }
  };

  return (
    <div className="space-y-4">
      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <div className="flex w-full flex-col gap-0.5 space-y-1.5">
          <label htmlFor="register-email" className="text-sm font-medium">
            {t('email')}
          </label>
          <Input
            id="register-email"
            type="email"
            autoComplete="email"
            {...register('email')}
          />
          {errors.email ? (
            <p className="text-sm text-destructive">{errors.email.message}</p>
          ) : null}
        </div>
        <div className="flex w-full flex-col gap-0.5 space-y-1.5">
          <label htmlFor="register-password" className="text-sm font-medium">
            {t('password')}
          </label>
          <Input
            id="register-password"
            type="password"
            autoComplete="new-password"
            {...register('password')}
          />
          {errors.password ? (
            <p className="text-sm text-destructive">
              {errors.password.message}
            </p>
          ) : null}
        </div>
        <div className="flex w-full flex-col gap-0.5 space-y-1.5">
          <label htmlFor="register-role" className="text-sm font-medium">
            {t('role')}
          </label>
          <Controller
            name="role"
            control={control}
            render={({ field }) => (
              <Select
                items={roleItems}
                value={field.value}
                onValueChange={field.onChange}
              >
                <SelectTrigger id="register-role" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {roleItems.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            )}
          />
        </div>
        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? t('submitting') : t('submit')}
        </Button>
      </form>
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-card px-2 text-muted-foreground">
            {t('orContinueWith')}
          </span>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <OAuthProvider provider="discord" role={role} />
        <OAuthProvider provider="github" role={role} />
      </div>
    </div>
  );
}
