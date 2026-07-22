'use client';

import { useEffect, useRef, useState } from 'react';
import { Provider } from 'react-redux';

import {
  type AppStore,
  applyTokenPair,
  clearAuthTokens,
  getRefreshToken,
  makeStore,
  setAuthStatus,
} from '@shared/store';
import { refreshSession } from '@shared/store/features/auth/refreshSession';

interface StoreProviderProps {
  children: React.ReactNode;
}

export function StoreProvider({ children }: StoreProviderProps) {
  const [store] = useState<AppStore>(() => makeStore());
  const started = useRef(false);

  useEffect(() => {
    if (started.current) {
      return;
    }

    started.current = true;
    const run = async () => {
      if (!getRefreshToken()) {
        store.dispatch(setAuthStatus('anonymous'));
        return;
      }

      const result = await refreshSession();
      if (result.ok) {
        applyTokenPair(store.dispatch, result.tokens);
        return;
      }

      if (result.reason === 'unauthorized') {
        clearAuthTokens(store.dispatch);
        return;
      }

      store.dispatch(setAuthStatus('unavailable'));
    };

    void run();
  }, [store]);

  return <Provider store={store}>{children}</Provider>;
}
