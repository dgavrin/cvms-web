'use client';

import { LogoutButton, useGetMeQuery } from '@features/auth';

export function SessionStatus() {
  const { data, isLoading, isError } = useGetMeQuery();

  if (isLoading) return <p>Loading session…</p>;
  if (isError || !data) return <p>Guest</p>;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <p>
        {data.email} · {data.role}
      </p>
      <LogoutButton />
    </div>
  );
}
