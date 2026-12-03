import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type ReactNode,
} from 'react';
import { Toaster, toast } from 'sonner';
import { useTheme } from './ThemeContext';

export type ToastTone = 'info' | 'success' | 'warning' | 'error';

export interface ToastPayload {
  title: string;
  description?: string;
  tone: ToastTone;
}

interface ToastContextValue {
  pushToast: (payload: ToastPayload) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const { resolvedTheme } = useTheme();

  const pushToast = useCallback((payload: ToastPayload) => {
    const opts = payload.description ? { description: payload.description } : undefined;
    switch (payload.tone) {
      case 'success':
        toast.success(payload.title, opts);
        break;
      case 'warning':
        toast.warning(payload.title, opts);
        break;
      case 'error':
        toast.error(payload.title, opts);
        break;
      default:
        toast.info(payload.title, opts);
        break;
    }
  }, []);

  const value = useMemo(() => ({ pushToast }), [pushToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <Toaster
        theme={resolvedTheme}
        position="bottom-right"
        closeButton
        toastOptions={{
          style: {
            background: 'var(--bg-elevated)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border-strong)',
            borderRadius: '12px',
          },
        }}
      />
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside ToastProvider');
  return ctx;
}
