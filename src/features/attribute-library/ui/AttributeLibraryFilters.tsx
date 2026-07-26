'use client';

import { useTranslations } from 'next-intl';
import { Control, Controller, UseFormRegister } from 'react-hook-form';

import { AttributeCategory } from '@entities/attribute';
import { Checkbox } from '@shared/ui/shadcn/checkbox';
import { Input } from '@shared/ui/shadcn/input';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@shared/ui/shadcn/select';

export interface AttributeLibraryFiltersValues {
  prefix: string;
  categoryId?: string;
  recentlyUsed: boolean;
}

interface AttributeLibraryFiltersProps {
  categories: AttributeCategory[];
  control: Control<AttributeLibraryFiltersValues>;
  register: UseFormRegister<AttributeLibraryFiltersValues>;
}

export const ALL_CATEGORIES = 'all';

export function AttributeLibraryFilters({
  categories,
  control,
  register,
}: AttributeLibraryFiltersProps) {
  const t = useTranslations('attributeLibraryPage');

  const categoryItems = [
    { value: ALL_CATEGORIES, label: t('filters.allCategories') },
    ...categories.map((category) => ({
      value: category.id,
      label: category.name,
    })),
  ];

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end">
      <div className="min-w-0 flex-1 space-y-1.5 sm:max-w-xs">
        <label htmlFor="attribute-prefix" className="text-sm font-medium">
          {t('filters.prefix')}
        </label>
        <Input
          id="attribute-prefix"
          placeholder={t('filters.prefixPlaceholder')}
          autoComplete="off"
          {...register('prefix')}
        />
      </div>
      <div className="flex w-full flex-col gap-1.5 sm:w-56">
        <label
          htmlFor="attribute-category"
          className="text-sm leading-none font-medium"
        >
          {t('filters.category')}
        </label>
        <div className="h-8">
          <Controller
            name="categoryId"
            control={control}
            render={({ field }) => (
              <Select
                items={categoryItems}
                value={field.value}
                onValueChange={field.onChange}
              >
                <SelectTrigger id="attribute-category" className="h-8 w-full">
                  <SelectValue placeholder={t('filters.allCategories')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {categoryItems.map((item) => (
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
      </div>
      <Controller
        name="recentlyUsed"
        control={control}
        render={({ field }) => (
          <label className="flex h-8 items-center gap-2 text-sm">
            <Checkbox
              checked={field.value}
              onCheckedChange={(checked) => field.onChange(checked === true)}
            />
            {t('filters.recentlyUsed')}
          </label>
        )}
      />
    </div>
  );
}
