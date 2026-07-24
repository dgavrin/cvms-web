import { InfiniteData } from '@reduxjs/toolkit/query';

import { PaginatedResponse } from '@shared/api';

export function flatInfiniteResults<T>(
  paginatedResponse: InfiniteData<PaginatedResponse<T>, number> | undefined,
): T[] {
  return paginatedResponse?.pages.flatMap((page) => page.items) ?? [];
}
