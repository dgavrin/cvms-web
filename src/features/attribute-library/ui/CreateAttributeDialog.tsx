'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { useEffect } from 'react';
import { Controller, useFieldArray, useForm, useWatch } from 'react-hook-form';
import { toast } from 'sonner';

import {
  ATTRIBUTE_TYPES,
  AttributeCategory,
  useCreateAttributeMutation,
} from '@entities/attribute';
import { isConflictError } from '@shared/lib/isConflictError';
import { createZodErrorMap } from '@shared/lib/zod-error-map';
import { Button } from '@shared/ui/shadcn/button';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@shared/ui/shadcn/dialog';
import { Input } from '@shared/ui/shadcn/input';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@shared/ui/shadcn/select';

import {
  CreateAttributeFormValues,
  createAttributeSchema,
} from '../lib/createAttributeSchema';

interface CreateAttributeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  categories: AttributeCategory[];
}

const EMPTY_OPTION = { label: '', value: '' };

export function CreateAttributeDialog({
  open,
  onOpenChange,
  categories,
}: CreateAttributeDialogProps) {
  const t = useTranslations('attributeLibraryPage');
  const tValidation = useTranslations('validation');
  const [createAttribute, { isLoading }] = useCreateAttributeMutation();
  const schema = createAttributeSchema(
    useTranslations('attributeLibraryPage.form'),
  );
  const {
    control,
    formState: { errors },
    handleSubmit,
    register,
    reset,
    setError,
  } = useForm<CreateAttributeFormValues>({
    defaultValues: {
      name: '',
      type: 'STRING',
      categoryId: '',
      options: [],
    },
    resolver: zodResolver(schema, { error: createZodErrorMap(tValidation) }),
  });

  const type = useWatch({ control, name: 'type' });
  const { fields, append, remove, replace } = useFieldArray({
    control,
    name: 'options',
  });

  const categoryItems = categories.map((category) => ({
    value: category.id,
    label: category.name,
  }));

  const typeItems = ATTRIBUTE_TYPES.map((attributeType) => ({
    value: attributeType,
    label: t(`types.${attributeType}`),
  }));

  const onSubmit = async (data: CreateAttributeFormValues) => {
    const options =
      data.type === 'SELECT'
        ? data.options.map((option) => ({
            label: option.label.trim(),
            value: option.value.trim(),
          }))
        : undefined;

    try {
      await createAttribute({
        name: data.name.trim(),
        type: data.type,
        categoryId: data.categoryId,
        options,
      }).unwrap();
      toast.success(t('form.successCreate'));
      onOpenChange(false);
      reset();
    } catch (error) {
      if (isConflictError(error)) {
        setError('name', { message: t('form.errors.duplicateName') });
        toast.error(t('form.errors.duplicateName'));
        return;
      }

      toast.error(t('form.errors.createFailed'));
    }
  };

  useEffect(() => {
    if (type === 'SELECT' && fields.length < 2) {
      replace([EMPTY_OPTION, EMPTY_OPTION]);
    }

    if (type !== 'SELECT' && fields.length > 0) {
      replace([]);
    }
  }, [fields.length, replace, type]);

  useEffect(() => {
    reset();
  }, [open, reset]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{t('form.createTitle')}</DialogTitle>
        </DialogHeader>
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <div className="flex w-full flex-col gap-0.5 space-y-1.5">
            <label htmlFor="attribute-name" className="text-sm font-medium">
              {t('form.name')}
            </label>
            <Input
              id="attribute-name"
              autoComplete="off"
              {...register('name')}
            />
            {errors.name ? (
              <p className="text-sm text-destructive">{errors.name.message}</p>
            ) : null}
          </div>
          <div className="flex w-full flex-col gap-0.5 space-y-1.5">
            <label htmlFor="attribute-type" className="text-sm font-medium">
              {t('form.type')}
            </label>
            <Controller
              name="type"
              control={control}
              render={({ field }) => (
                <Select
                  items={typeItems}
                  value={field.value}
                  onValueChange={field.onChange}
                >
                  <SelectTrigger id="attribute-type" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {typeItems.map((item) => (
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
          <div className="flex w-full flex-col gap-0.5 space-y-1.5">
            <label
              htmlFor="attribute-form-category"
              className="text-sm font-medium"
            >
              {t('form.category')}
            </label>
            <Controller
              name="categoryId"
              control={control}
              render={({ field }) => (
                <Select
                  items={categoryItems}
                  value={field.value}
                  onValueChange={field.onChange}
                >
                  <SelectTrigger
                    id="attribute-form-category"
                    className="w-full"
                  >
                    <SelectValue placeholder={t('form.categoryPlaceholder')} />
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
            {errors.categoryId ? (
              <p className="text-sm text-destructive">
                {errors.categoryId.message}
              </p>
            ) : null}
          </div>
          {type === 'SELECT' ? (
            <div className="space-y-2">
              <p className="text-sm font-medium">{t('form.options')}</p>
              {errors.options?.message || errors.options?.root?.message ? (
                <p className="text-sm text-destructive">
                  {errors.options.message ?? errors.options.root?.message}
                </p>
              ) : null}
              {fields.map((field, index) => (
                <div key={field.id} className="flex flex-col gap-2 sm:flex-row">
                  <Input
                    placeholder={t('form.optionLabel')}
                    aria-label={t('form.optionLabel')}
                    {...register(`options.${index}.label`)}
                  />
                  <Input
                    placeholder={t('form.optionValue')}
                    aria-label={t('form.optionValue')}
                    {...register(`options.${index}.value`)}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={fields.length <= 2}
                    onClick={() => remove(index)}
                  >
                    {t('form.removeOption')}
                  </Button>
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={fields.length >= 50}
                onClick={() => append(EMPTY_OPTION)}
              >
                {t('form.addOption')}
              </Button>
            </div>
          ) : null}
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={isLoading}
              onClick={() => onOpenChange(false)}
            >
              {t('form.cancel')}
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? t('form.saving') : t('form.submitCreate')}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
