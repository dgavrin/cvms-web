'use client';

import { useState } from 'react';
import { Provider } from 'react-redux';

import { type AppStore, makeStore } from '@shared/store';

interface StoreProviderProps {
  children: React.ReactNode;
}

export function StoreProvider({ children }: StoreProviderProps) {
  const [store] = useState<AppStore>(() => makeStore());

  return <Provider store={store}>{children}</Provider>;
}
