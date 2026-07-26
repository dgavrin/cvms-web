'use client';

import { useTranslations } from 'next-intl';
import { Control, Controller, FieldPath, FieldValues } from 'react-hook-form';

import { AttributeCategory } from '@entities/attribute';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@shared/ui/shadcn/select';

import { FieldError } from './FieldError';

interface CategorySelectFieldProps<T extends FieldValues> {
  id: string;
  control: Control<T>;
  name: FieldPath<T>;
  categories: AttributeCategory[];
  errorMessage?: string;
  placeholder?: string;
}

export function CategorySelectField<T extends FieldValues>({
  id,
  control,
  name,
  categories,
  errorMessage,
  placeholder,
}: CategorySelectFieldProps<T>) {
  const t = useTranslations('attributeLibraryPage.form');
  const items = categories.map((category) => ({
    value: category.id,
    label: category.name,
  }));

  return (
    <div className="flex w-full flex-col gap-0.5 space-y-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {t('category')}
      </label>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <Select
            items={items}
            value={field.value}
            onValueChange={field.onChange}
          >
            <SelectTrigger id={id} className="w-full">
              <SelectValue
                placeholder={placeholder ?? t('categoryPlaceholder')}
              />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {items.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        )}
      />
      <FieldError message={errorMessage} />
    </div>
  );
}
