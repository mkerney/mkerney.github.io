import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useToast } from '@/shared/hooks/useToast';
import { cn } from '@/shared/utils/cn';

const variantStyles = {
  default: 'border-border bg-surface-elevated',
  success: 'border-emerald-500/30 bg-emerald-50 dark:bg-emerald-950/30',
  error: 'border-red-500/30 bg-red-50 dark:bg-red-950/30',
  warning: 'border-amber-500/30 bg-amber-50 dark:bg-amber-950/30',
};

export function ToastContainer() {
  const { toasts, dismissToast } = useToast();

  return (
    <div
      className="pointer-events-none fixed bottom-4 right-4 z-[100] flex w-full max-w-sm flex-col gap-3"
      aria-live="polite"
      aria-relevant="additions"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            className={cn(
              'pointer-events-auto rounded-2xl border p-4 shadow-glass backdrop-blur-glass',
              variantStyles[toast.variant ?? 'default'],
            )}
            role="status"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-medium text-slate-900 dark:text-white">{toast.title}</p>
                {toast.description ? (
                  <p className="mt-1 text-sm text-muted">{toast.description}</p>
                ) : null}
              </div>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                className="rounded-lg p-1 text-muted transition hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label="Dismiss notification"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
