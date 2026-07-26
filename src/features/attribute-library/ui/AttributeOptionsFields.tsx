'use client';

import { useTranslations } from 'next-intl';
import {
  ArrayPath,
  FieldArray,
  FieldArrayWithId,
  FieldValues,
  Path,
  UseFieldArrayAppend,
  UseFieldArrayRemove,
  UseFormRegister,
} from 'react-hook-form';

import { Button } from '@shared/ui/shadcn/button';
import { Input } from '@shared/ui/shadcn/input';

import {
  EMPTY_OPTION,
  MAX_SELECT_OPTIONS,
  MIN_SELECT_OPTIONS,
} from '../lib/constants';

import { FieldError } from './FieldError';

interface AttributeOptionsFieldsProps<T extends FieldValues> {
  fields: FieldArrayWithId<T, ArrayPath<T>>[];
  register: UseFormRegister<T>;
  append: UseFieldArrayAppend<T, ArrayPath<T>>;
  remove: UseFieldArrayRemove;
  errorMessage?: string;
}

export function AttributeOptionsFields<T extends FieldValues>({
  fields,
  register,
  append,
  remove,
  errorMessage,
}: AttributeOptionsFieldsProps<T>) {
  const t = useTranslations('attributeLibraryPage.form');

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium">{t('options')}</p>
      <FieldError message={errorMessage} />
      {fields.map((field, index) => (
        <div
          key={field.id}
          className="flex flex-col items-center gap-2 sm:flex-row"
        >
          <Input
            placeholder={t('optionLabel')}
            aria-label={t('optionLabel')}
            {...register(`options.${index}.label` as Path<T>)}
          />
          <Input
            placeholder={t('optionValue')}
            aria-label={t('optionValue')}
            {...register(`options.${index}.value` as Path<T>)}
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={fields.length <= MIN_SELECT_OPTIONS}
            onClick={() => remove(index)}
          >
            {t('removeOption')}
          </Button>
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={fields.length >= MAX_SELECT_OPTIONS}
        onClick={() => append(EMPTY_OPTION as FieldArray<T, ArrayPath<T>>)}
      >
        {t('addOption')}
      </Button>
    </div>
  );
}
