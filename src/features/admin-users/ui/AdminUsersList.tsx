'use client';

import { useTranslations } from 'next-intl';

import { User } from '@entities/user';
import { useSelection } from '@shared/hooks/useSelection';
import { flatInfiniteResults } from '@shared/lib/flatInfiniteResults';
import { Button } from '@shared/ui/shadcn/button';

import { useListUsersInfiniteQuery } from '../api/adminUsersApi';

import { AdminUsersTable } from './AdminUsersTable';
import { AdminUsersToolbar } from './AdminUsersToolbar';

export function AdminUsersList() {
  const t = useTranslations('adminUsersPage');
  const {
    data,
    isLoading,
    isError,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = useListUsersInfiniteQuery({ limit: 10 });

  const users = flatInfiniteResults<User>(data);
  const total = data?.pages[0]?.total ?? 0;
  const selection = useSelection(users);

  if (isLoading) {
    return <p className="text-muted-foreground">{t('loading')}</p>;
  }

  if (isError) {
    return <p className="text-destructive">{t('error')}</p>;
  }

  if (users.length === 0) {
    return <p className="text-muted-foreground">{t('empty')}</p>;
  }

  return (
    <div className="space-y-4">
      <AdminUsersToolbar
        selectedUsers={selection.selectedItems}
        onActionDone={selection.clear}
      />
      <p className="px-3 text-sm text-muted-foreground">
        {t('loaded', { loaded: users.length, total })}
      </p>
      <div className="overflow-x-auto rounded-lg border">
        <AdminUsersTable selection={selection} users={users} />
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
    </div>
  );
}
