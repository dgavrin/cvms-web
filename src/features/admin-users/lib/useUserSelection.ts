'use client';

import { useState } from 'react';

import { User } from '@entities/user';

export interface UseUserSelectionResult {
  selectedIds: Set<string>;
  selectedUsers: User[];
  allVisibleSelected: boolean;
  someVisibleSelected: boolean;
  toggleOne: (id: string, checked: boolean) => void;
  toggleAllVisible: (checked: boolean) => void;
  clear: () => void;
}

export function useUserSelection(users: User[]): UseUserSelectionResult {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set());
  const visibleIds = users.map((user) => user.id);
  const selectedUsers = users.filter((user) => selectedIds.has(user.id));
  const allVisibleSelected =
    visibleIds.length > 0 && visibleIds.every((id) => selectedIds.has(id));
  const someVisibleSelected =
    !allVisibleSelected && visibleIds.some((id) => selectedIds.has(id));

  const toggleOne = (id: string, checked: boolean) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  };

  const toggleAllVisible = (checked: boolean) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      visibleIds.forEach((id) => {
        if (checked) next.add(id);
        else next.delete(id);
      });

      return next;
    });
  };

  const clear = () => setSelectedIds(new Set());

  return {
    selectedIds,
    selectedUsers,
    allVisibleSelected,
    someVisibleSelected,
    toggleOne,
    toggleAllVisible,
    clear,
  };
}
