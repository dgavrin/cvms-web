'use client';

import { useTranslations } from 'next-intl';
import { toast } from 'sonner';

import { User, UserRole } from '@entities/user';
import { useGetMeQuery } from '@features/auth';
import { RunForItemsResult, runForItems } from '@shared/lib/runForItems';

import {
  useDeleteUserMutation,
  useUpdateUserRoleMutation,
  useUpdateUserStatusMutation,
} from '../api/adminUsersApi';

export interface UseAdminUsersToolbarResult {
  count: number;
  busy: boolean;
  includesSelf: boolean;
  canBlock: boolean;
  canUnblock: boolean;
  handleBlock: () => Promise<void>;
  handleUnblock: () => Promise<void>;
  handleChangeRole: (role: UserRole) => Promise<void>;
  handleDelete: () => Promise<void>;
  isRoleDisabled: (role: UserRole) => boolean;
}

export function useAdminUsersToolbar(
  selectedUsers: User[],
  onActionDone: () => void,
): UseAdminUsersToolbarResult {
  const t = useTranslations('adminUsersPage');
  const { data: me, refetch: refetchMe } = useGetMeQuery();
  const [updateUserStatus, statusState] = useUpdateUserStatusMutation();
  const [updateUserRole, roleState] = useUpdateUserRoleMutation();
  const [deleteUser, deleteState] = useDeleteUserMutation();
  const count = selectedUsers.length;
  const includesSelf = !!me && selectedUsers.some((user) => user.id === me.id);
  const canBlock = selectedUsers.some((user) => user.status === 'ACTIVE');
  const canUnblock = selectedUsers.some((user) => user.status === 'BLOCKED');
  const busy =
    statusState.isLoading || roleState.isLoading || deleteState.isLoading;

  const finish = (
    result: RunForItemsResult,
    successKey: Parameters<typeof t>[0],
  ) => {
    if (result.success > 0) toast.success(t(successKey));
    if (result.failed > 0) toast.error(t('toolbar.partialError'));
    onActionDone();
  };

  const handleBlock = async () => {
    if (includesSelf) {
      toast.error(t('toolbar.cannotModifySelf'));
      return;
    }

    const targets = selectedUsers.filter((user) => user.status === 'ACTIVE');
    const result = await runForItems(targets, (user) =>
      updateUserStatus({ id: user.id, status: 'BLOCKED' }).unwrap(),
    );

    finish(result, 'toolbar.successStatus');
  };

  const handleUnblock = async () => {
    const targets = selectedUsers.filter((user) => user.status === 'BLOCKED');
    const result = await runForItems(targets, (user) =>
      updateUserStatus({ id: user.id, status: 'ACTIVE' }).unwrap(),
    );

    finish(result, 'toolbar.successStatus');
  };

  const handleChangeRole = async (role: UserRole) => {
    const result = await runForItems(
      selectedUsers.filter((user) => user.role !== role),
      (user) => updateUserRole({ id: user.id, role }).unwrap(),
    );

    finish(result, 'toolbar.successRole');

    if (includesSelf) {
      void refetchMe();
    }
  };

  const handleDelete = async () => {
    if (includesSelf) {
      toast.error(t('toolbar.cannotModifySelf'));
      return;
    }

    const result = await runForItems(selectedUsers, (user) =>
      deleteUser({ id: user.id }).unwrap(),
    );

    finish(result, 'toolbar.successDelete');
  };

  const isRoleDisabled = (role: UserRole) =>
    count === 0 || selectedUsers.every((user) => user.role === role);

  return {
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
  };
}
