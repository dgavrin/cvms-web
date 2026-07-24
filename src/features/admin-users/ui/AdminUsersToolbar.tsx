'use client';

import { useTranslations } from 'next-intl';

import { User, UserRole } from '@entities/user';
import { Button } from '@shared/ui/shadcn/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@shared/ui/shadcn/dropdown-menu';

import { useAdminUsersToolbar } from '../lib/useAdminUsersToolbar';

interface AdminUsersToolbarProps {
  selectedUsers: User[];
  onActionDone: () => void;
}

const ROLES: UserRole[] = ['CANDIDATE', 'RECRUITER', 'ADMIN'];

export function AdminUsersToolbar({
  selectedUsers,
  onActionDone,
}: AdminUsersToolbarProps) {
  const t = useTranslations('adminUsersPage');
  const {
    count,
    busy,
    includesSelf,
    canBlock,
    canUnblock,
    handleBlock,
    handleUnblock,
    handleChangeRole,
    handleDelete,
    isRoleDisabled,
  } = useAdminUsersToolbar(selectedUsers, onActionDone);

  return (
    <div
      className="flex flex-wrap items-center gap-2 rounded-lg border bg-muted/30 px-3 py-2"
      role="toolbar"
      aria-label={t('toolbar.label')}
    >
      <p className="mr-auto text-sm text-muted-foreground">
        {count > 0 ? t('selected', { count }) : t('toolbar.placeholder')}
      </p>
      {includesSelf ? (
        <p className="basis-full text-xs text-muted-foreground sm:basis-auto">
          {t('toolbar.cannotModifySelf')}
        </p>
      ) : null}
      <Button
        type="button"
        size="sm"
        variant="outline"
        disabled={count === 0 || busy || !canBlock || includesSelf}
        onClick={() => void handleBlock()}
      >
        {t('toolbar.block')}
      </Button>
      <Button
        type="button"
        size="sm"
        variant="outline"
        disabled={count === 0 || busy || !canUnblock}
        onClick={() => void handleUnblock()}
      >
        {t('toolbar.unblock')}
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger
          disabled={count === 0 || busy}
          render={<Button type="button" size="sm" variant="outline" />}
        >
          {t('toolbar.changeRole')}
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {ROLES.map((role) => (
            <DropdownMenuItem
              key={role}
              disabled={isRoleDisabled(role)}
              onClick={() => void handleChangeRole(role)}
            >
              {t(`roles.${role}`)}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
      <Button
        type="button"
        size="sm"
        variant="destructive"
        disabled={count === 0 || busy || includesSelf}
        onClick={() => void handleDelete()}
      >
        {t('toolbar.delete')}
      </Button>
    </div>
  );
}
