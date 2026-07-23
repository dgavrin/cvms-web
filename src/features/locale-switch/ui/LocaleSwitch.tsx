'use client';

import { useLocale, useTranslations } from 'next-intl';

import { LOCALES, usePathname, useRouter } from '@shared/config/i18n';
import { Button } from '@shared/ui/shadcn/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@shared/ui/shadcn/dropdown-menu';

export function LocaleSwitch() {
  const t = useTranslations('header.locale');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="outline">
            <span>{t('label')}</span>
          </Button>
        }
      />
      <DropdownMenuContent align="end">
        {LOCALES.map((item) => (
          <DropdownMenuItem
            key={item}
            onClick={() => {
              if (locale === item) return;
              router.replace(pathname, { locale: item });
            }}
          >
            {t(item)}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
