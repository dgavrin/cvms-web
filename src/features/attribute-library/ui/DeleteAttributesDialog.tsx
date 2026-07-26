'use client';

import { Trash2Icon } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@shared/ui/shadcn/alert-dialog';
import { Button } from '@shared/ui/shadcn/button';

interface DeleteAttributesAlertDialogProps {
  count: number;
  disabled: boolean;
  busy: boolean;
  disabledReason?: string;
  onConfirm: () => Promise<void>;
}

export function DeleteAttributesAlertDialog({
  count,
  disabled,
  busy,
  disabledReason,
  onConfirm,
}: DeleteAttributesAlertDialogProps) {
  const t = useTranslations('attributeLibraryPage.toolbar');
  const [open, setOpen] = useState(false);

  const handleOpenChange = (next: boolean) => {
    if (busy && !next) return;
    setOpen(next);
  };

  const handleConfirm = async () => {
    await onConfirm();
    setOpen(false);
  };

  return (
    <AlertDialog open={open} onOpenChange={handleOpenChange}>
      <AlertDialogTrigger
        disabled={disabled || busy}
        title={disabledReason}
        render={
          <Button type="button" size="sm" variant="destructive">
            {t('delete')}
          </Button>
        }
      />
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20">
            <Trash2Icon />
          </AlertDialogMedia>
          <AlertDialogTitle>{t('confirmDeleteTitle')}</AlertDialogTitle>
          <AlertDialogDescription>
            {t('confirmDelete', { count })}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={busy}>{t('cancel')}</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            disabled={busy || count === 0}
            onClick={() => void handleConfirm()}
          >
            {t('confirmDeleteAction')}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
