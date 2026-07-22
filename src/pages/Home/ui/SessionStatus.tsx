'use client';

import { LogoutButton, useGetMeQuery } from '@features/auth';
import { useAppSelector } from '@shared/store';

export function SessionStatus() {
  const status = useAppSelector((state) => state.auth.status);
  const { data, isLoading, isError } = useGetMeQuery(undefined, {
    skip: status !== 'authenticated',
  });

  if (status === 'initializing' || status === 'unavailable' || isLoading) {
    return <p>Loading session…</p>;
  }

  if (status === 'anonymous' || isError || !data) {
    return <p>Guest</p>;
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <p>
        {data.email} · {data.role}
      </p>
      <LogoutButton />
    </div>
  );
}
