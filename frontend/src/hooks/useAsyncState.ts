import { useCallback, useState } from 'react';

export type ViewLoadState = 'ready' | 'loading' | 'empty' | 'error';

/** Manages simulated or real async view states (ready, loading, empty, error). */
export function useAsyncState(initialState: ViewLoadState = 'ready') {
  const [viewState, setViewState] = useState<ViewLoadState>(initialState);
  const [errorMessage, setErrorMessage] = useState<string>(
    'Unable to synchronize workspace metrics. Please retry.',
  );

  const triggerReload = useCallback((nextState: ViewLoadState = 'ready') => {
    setViewState('loading');
    const timer = window.setTimeout(() => {
      setViewState(nextState);
    }, 380);
    return () => window.clearTimeout(timer);
  }, []);

  return {
    viewState,
    setViewState,
    errorMessage,
    setErrorMessage,
    triggerReload,
  };
}
