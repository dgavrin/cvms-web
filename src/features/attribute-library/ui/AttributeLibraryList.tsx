'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';

import {
  Attribute,
  useListAttributeCategoriesQuery,
  useListAttributesInfiniteQuery,
} from '@entities/attribute';
import { useGetMeQuery } from '@features/auth';
import { useDebounceValue } from '@shared/hooks/useDebounceValue';
import { useSelection } from '@shared/hooks/useSelection';
import { flatInfiniteResults } from '@shared/lib/flatInfiniteResults';
import { Button } from '@shared/ui/shadcn/button';

import {
  ALL_CATEGORIES,
  AttributeLibraryFilters,
  AttributeLibraryFiltersValues,
} from './AttributeLibraryFilters';
import { AttributeLibraryTable } from './AttributeLibraryTable';
import { AttributeLibraryToolbar } from './AttributeLibraryToolbar';
import { CreateAttributeDialog } from './CreateAttributeDialog';
import { EditAttributeDialog } from './EditAttributeDialog';

const DEFAULT_FILTERS: AttributeLibraryFiltersValues = {
  prefix: '',
  categoryId: ALL_CATEGORIES,
  recentlyUsed: false,
};

export function AttributeLibraryList() {
  const t = useTranslations('attributeLibraryPage');
  const [createOpen, setCreateOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const { data: me } = useGetMeQuery();
  const { register, control } = useForm<AttributeLibraryFiltersValues>({
    defaultValues: DEFAULT_FILTERS,
  });
  const filters = useWatch({ control });
  const debouncedPrefix = useDebounceValue({
    value: (filters.prefix ?? '').trim(),
    delay: 300,
  });

  const queryArgs = {
    limit: 10,
    prefix: debouncedPrefix || undefined,
    recentlyUsed: filters.recentlyUsed,
    categoryId:
      filters.categoryId === ALL_CATEGORIES ? undefined : filters.categoryId,
  };

  const { data: categories = [] } = useListAttributeCategoriesQuery();
  const {
    data,
    isLoading,
    isError,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = useListAttributesInfiniteQuery(queryArgs);

  const attributes = flatInfiniteResults<Attribute>(data);
  const total = data?.pages[0]?.total ?? 0;
  const selection = useSelection(attributes);
  const selected = selection.selectedItems[0];
  const canEdit =
    selection.selectedItems.length === 1 &&
    !!selected &&
    (!selected.isSystem || me?.role === 'ADMIN');
  const editDisabledReason =
    selected?.isSystem && me?.role !== 'ADMIN'
      ? t('toolbar.systemEditForbidden')
      : undefined;

  useEffect(() => {
    selection.clear();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedPrefix, filters.categoryId, filters.recentlyUsed]);

  return (
    <div className="space-y-4">
      <AttributeLibraryFilters
        categories={categories}
        control={control}
        register={register}
      />
      <AttributeLibraryToolbar
        canEdit={canEdit}
        selectedAttributes={selection.selectedItems}
        editDisabledReason={editDisabledReason}
        onCreate={() => setCreateOpen(true)}
        onEdit={() => setEditOpen(true)}
        onActionDone={selection.clear}
      />
      <CreateAttributeDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        categories={categories}
      />
      <EditAttributeDialog
        attributeId={selected?.id ?? null}
        open={editOpen}
        onOpenChange={setEditOpen}
        categories={categories}
      />
      {isLoading ? (
        <p className="text-muted-foreground">{t('loading')}</p>
      ) : isError ? (
        <p className="text-destructive">{t('error')}</p>
      ) : attributes.length === 0 ? (
        <p className="text-muted-foreground">{t('empty')}</p>
      ) : (
        <>
          <p className="px-3 text-sm text-muted-foreground">
            {t('loaded', { loaded: attributes.length, total })}
          </p>
          <div className="overflow-x-auto rounded-lg border">
            <AttributeLibraryTable
              attributes={attributes}
              selection={selection}
            />
          </div>
          {hasNextPage ? (
            <Button
              type="button"
              variant="outline"
              disabled={isFetchingNextPage}
              onClick={() => void fetchNextPage()}
            >
              {isFetchingNextPage ? t('loadingMore') : t('loadMore')}
            </Button>
          ) : null}
        </>
      )}
    </div>
  );
}
