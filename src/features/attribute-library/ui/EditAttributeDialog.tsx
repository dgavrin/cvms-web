'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { Controller, useFieldArray, useForm } from 'react-hook-form';
import { toast } from 'sonner';

import {
  AttributeCategory,
  useGetAttributeQuery,
  useUpdateAttributeMutation,
} from '@entities/attribute';
import {
  isConflictError,
  isVersionConflictError,
} from '@shared/lib/isConflictError';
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
  EditAttributeFormValues,
  editAttributeSchema,
} from '../lib/editAttributeSchema';

interface EditAttributeDialogProps {
  attributeId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  categories: AttributeCategory[];
}

const EMPTY_OPTION = { label: '', value: '' };

export function EditAttributeDialog({
  attributeId,
  open,
  onOpenChange,
  categories,
}: EditAttributeDialogProps) {
  const t = useTranslations('attributeLibraryPage');
  const tValidation = useTranslations('validation');
  const [hasVersionConflict, setHasVersionConflict] = useState(false);
  const [updateAttribute, { isLoading: isSaving }] =
    useUpdateAttributeMutation();

  const {
    data: attribute,
    isLoading,
    isError,
    refetch,
  } = useGetAttributeQuery(attributeId ?? '', {
    skip: !open || !attributeId,
  });

  const schema = editAttributeSchema(
    attribute?.type || 'STRING',
    useTranslations('attributeLibraryPage.form'),
  );

  const {
    control,
    formState: { errors, isDirty },
    handleSubmit,
    register,
    reset,
    setError,
  } = useForm<EditAttributeFormValues>({
    defaultValues: {
      version: 1,
      name: '',
      categoryId: '',
      options: [],
    },
    resolver: zodResolver(schema, { error: createZodErrorMap(tValidation) }),
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'options',
  });

  const categoryItems = categories.map((category) => ({
    value: category.id,
    label: category.name,
  }));

  const onSubmit = async (data: EditAttributeFormValues) => {
    if (!attributeId || !attribute) return;

    try {
      await updateAttribute({
        id: attributeId,
        version: data.version,
        name: data.name.trim(),
        categoryId: data.categoryId,
        ...(attribute.type === 'SELECT'
          ? {
              options: data.options.map((o) => ({
                label: o.label.trim(),
                value: o.value.trim(),
              })),
            }
          : {}),
      }).unwrap();
      toast.success(t('form.successUpdate'));
      onOpenChange(false);
      setHasVersionConflict(false);
    } catch (error) {
      if (isVersionConflictError(error)) {
        setHasVersionConflict(true);
        toast.error(t('form.errors.versionConflict'));
        return;
      }

      if (isConflictError(error)) {
        setError('name', { message: t('form.errors.duplicateName') });
        toast.error(t('form.errors.duplicateName'));
        return;
      }

      if (
        typeof error === 'object' &&
        error !== null &&
        'status' in error &&
        error.status === 403
      ) {
        toast.error(t('form.errors.forbiddenUpdate'));
        return;
      }

      toast.error(t('form.errors.updateFailed'));
    }
  };

  const handleReload = async () => {
    const result = await refetch();
    if (result.data) {
      setHasVersionConflict(false);
      toast.success(t('form.reloaded'));
    }
  };

  useEffect(() => {
    if (!attribute || !open) return;
    reset({
      version: attribute.version,
      name: attribute.name,
      categoryId: attribute.category.id,
      options: attribute.type === 'SELECT' ? (attribute.options ?? []) : [],
    });
  }, [attribute, open, reset]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{t('form.editTitle')}</DialogTitle>
        </DialogHeader>
        {isLoading ? (
          <p className="text-muted-foreground">{t('loading')}</p>
        ) : isError || !attribute ? (
          <p className="text-destructive">{t('error')}</p>
        ) : (
          <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
            {hasVersionConflict && (
              <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-sm">
                <p className="text-foreground">{t('form.conflictHint')}</p>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="mt-2"
                  onClick={handleReload}
                >
                  {t('form.reload')}
                </Button>
              </div>
            )}
            <div className="flex w-full flex-col gap-0.5 space-y-1.5">
              <label className="text-sm font-medium">{t('form.type')}</label>
              <Input value={t(`types.${attribute.type}`)} disabled readOnly />
              <p className="text-xs text-muted-foreground">
                {t('form.typeImmutable')}
              </p>
            </div>
            <div className="flex w-full flex-col gap-0.5 space-y-1.5">
              <label
                htmlFor="edit-attribute-name"
                className="text-sm font-medium"
              >
                {t('form.name')}
              </label>
              <Input id="edit-attribute-name" {...register('name')} />
              {errors.name ? (
                <p className="text-sm text-destructive">
                  {errors.name.message}
                </p>
              ) : null}
            </div>
            <div className="flex w-full flex-col gap-0.5 space-y-1.5">
              <label
                htmlFor="edit-attribute-category"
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
                      id="edit-attribute-category"
                      className="w-full"
                    >
                      <SelectValue />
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
            {attribute.type === 'SELECT' ? (
              <div className="space-y-2">
                <p className="text-sm font-medium">{t('form.options')}</p>
                {errors.options?.message || errors.options?.root?.message ? (
                  <p className="text-sm text-destructive">
                    {errors.options.message ?? errors.options.root?.message}
                  </p>
                ) : null}
                {fields.map((field, index) => (
                  <div
                    key={field.id}
                    className="flex flex-col items-center gap-2 sm:flex-row"
                  >
                    <Input
                      placeholder={t('form.optionLabel')}
                      {...register(`options.${index}.label`)}
                    />
                    <Input
                      placeholder={t('form.optionValue')}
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
            <input
              type="hidden"
              {...register('version', { valueAsNumber: true })}
            />
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                disabled={isSaving}
                onClick={() => onOpenChange(false)}
              >
                {t('form.cancel')}
              </Button>
              <Button type="submit" disabled={isSaving || !isDirty}>
                {isSaving ? t('form.saving') : t('form.submitUpdate')}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
