import { useTranslations } from 'next-intl';

import { User } from '@entities/user';
import { UseSelectionResult } from '@shared/hooks/useSelection';
import { Checkbox } from '@shared/ui/shadcn/checkbox';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@shared/ui/shadcn/table';

interface AdminUsersTableProps {
  selection: UseSelectionResult<User>;
  users: User[];
}

export function AdminUsersTable({ selection, users }: AdminUsersTableProps) {
  const t = useTranslations('adminUsersPage');

  const handleToggleAll = (value: boolean) => selection.toggleAllVisible(value);
  const handleToggleOne = (id: string) => (value: boolean) =>
    selection.toggleOne(id, value);

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-10">
            <Checkbox
              checked={
                selection.allVisibleSelected
                  ? true
                  : selection.someVisibleSelected
              }
              indeterminate={selection.someVisibleSelected}
              onCheckedChange={handleToggleAll}
              aria-label={t('selectAll')}
            />
          </TableHead>
          <TableHead>{t('columns.email')}</TableHead>
          <TableHead>{t('columns.role')}</TableHead>
          <TableHead>{t('columns.status')}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((user) => {
          const checked = selection.selectedIds.has(user.id);
          const handleToggle = handleToggleOne(user.id);
          return (
            <TableRow
              key={user.id}
              data-state={checked ? 'selected' : undefined}
            >
              <TableCell>
                <Checkbox
                  checked={checked}
                  onCheckedChange={handleToggle}
                  aria-label={t('selectRow', { email: user.email })}
                />
              </TableCell>
              <TableCell className="max-w-56 truncate font-medium sm:max-w-none">
                {user.email}
              </TableCell>
              <TableCell>{t(`roles.${user.role}`)}</TableCell>
              <TableCell>{t(`statuses.${user.status}`)}</TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
