'use client';

import { useCallback, useState } from 'react';

export interface UseSelectionResult<T extends { id: string }> {
  selectedIds: Set<string>;
  selectedItems: T[];
  allVisibleSelected: boolean;
  someVisibleSelected: boolean;
  toggleOne: (id: string, checked: boolean) => void;
  toggleAllVisible: (checked: boolean) => void;
  clear: () => void;
}

export function useSelection<T extends { id: string }>(
  items: T[],
): UseSelectionResult<T> {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set());
  const visibleIds = items.map((item) => item.id);
  const selectedItems = items.filter((item) => selectedIds.has(item.id));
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

  const clear = useCallback(() => setSelectedIds(new Set()), []);

  return {
    selectedIds,
    selectedItems,
    allVisibleSelected,
    someVisibleSelected,
    toggleOne,
    toggleAllVisible,
    clear,
  };
}
