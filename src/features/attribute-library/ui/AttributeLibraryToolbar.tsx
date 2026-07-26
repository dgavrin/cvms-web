'use client';

import { useTranslations } from 'next-intl';
import { toast } from 'sonner';

import { Attribute, useDeleteAttributeMutation } from '@entities/attribute';
import { runForItems } from '@shared/lib/runForItems';
import { Button } from '@shared/ui/shadcn/button';

import { DeleteAttributesAlertDialog } from './DeleteAttributesDialog';

interface AttributeLibraryToolbarProps {
  canEdit: boolean;
  selectedAttributes: Attribute[];
  editDisabledReason?: string;
  onCreate: () => void;
  onEdit: () => void;
  onActionDone: () => void;
}

export function AttributeLibraryToolbar({
  canEdit,
  selectedAttributes,
  editDisabledReason,
  onCreate,
  onEdit,
  onActionDone,
}: AttributeLibraryToolbarProps) {
  const t = useTranslations('attributeLibraryPage');
  const [deleteAttribute, deleteState] = useDeleteAttributeMutation();
  const count = selectedAttributes.length;
  const includesSystem = selectedAttributes.some(
    (attribute) => attribute.isSystem,
  );
  const canDelete = count > 0 && !includesSystem;
  const deleteDisabledReason = includesSystem
    ? t('toolbar.systemDeleteForbidden')
    : undefined;

  const handleDelete = async () => {
    const result = await runForItems(selectedAttributes, (attribute) =>
      deleteAttribute({ id: attribute.id }).unwrap(),
    );

    if (result.success > 0) toast.success(t('toolbar.successDelete'));
    if (result.failed > 0) toast.error(t('toolbar.partialError'));
    onActionDone();
  };

  return (
    <div
      className="flex flex-wrap items-center gap-2 rounded-lg border bg-muted/30 px-3 py-2"
      role="toolbar"
      aria-label={t('toolbar.label')}
    >
      <p className="mr-auto text-sm text-muted-foreground">
        {count > 0 ? t('selected', { count }) : t('toolbar.placeholder')}
      </p>
      <Button type="button" size="sm" variant="outline" onClick={onCreate}>
        {t('toolbar.create')}
      </Button>
      <Button
        type="button"
        size="sm"
        variant="outline"
        disabled={!canEdit}
        title={editDisabledReason}
        onClick={onEdit}
      >
        {t('toolbar.edit')}
      </Button>
      <DeleteAttributesAlertDialog
        count={count}
        disabled={!canDelete}
        busy={deleteState.isLoading}
        disabledReason={deleteDisabledReason}
        onConfirm={handleDelete}
      />
    </div>
  );
}
