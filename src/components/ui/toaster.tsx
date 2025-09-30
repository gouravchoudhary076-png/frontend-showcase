import React, {createContext, useContext, useEffect, useMemo, useRef, useState} from "react";
import {AnimatePresence, motion} from "framer-motion";

// Simple, accessible toaster + hook in one file.
// Usage:
// Wrap your app: <ToasterProvider>{children}</ToasterProvider>
// In any component: const {notify} = useToaster(); notify({title: 'Saved', description: 'File saved', type: 'success'})

export type ToastType = "info" | "success" | "error" | "warning";

export type Toast = {
  id?: string;
  title: string;
  description?: string;
  type?: ToastType;
  duration?: number | null; // ms. null = sticky
};

type ToasterContextValue = {
  notify: (t: Toast) => string; // returns toast id
  dismiss: (id: string) => void;
};

const ToasterContext = createContext<ToasterContextValue | undefined>(undefined);

function uid(prefix = "toast") {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}

export const ToasterProvider: React.FC<{children?: React.ReactNode}> = ({children}) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const notify = (t: Toast) => {
    const id = t.id ?? uid();
    const toast: Toast = {...t, id};
    setToasts((s) => [toast, ...s]); // newest on top

    if (t.duration !== null) {
      const duration = typeof t.duration === "number" ? t.duration : 4000;
      window.setTimeout(() => {
        setToasts((s) => s.filter((x) => x.id !== id));
      }, duration);
    }

    return id;
  };

  const dismiss = (id: string) => setToasts((s) => s.filter((t) => t.id !== id));

  const value = useMemo(() => ({notify, dismiss}), []);

  return (
    <ToasterContext.Provider value={value}>
      {children}
      <Toaster toasts={toasts} dismiss={dismiss} />
    </ToasterContext.Provider>
  );
};

export const useToaster = () => {
  const ctx = useContext(ToasterContext);
  if (!ctx) throw new Error("useToaster must be used inside ToasterProvider");
  return ctx;
};

// Visual component — you can replace styling with your design system.
const ICONS: Record<ToastType, string> = {
  info: "i",
  success: "✓",
  error: "⚠",
  warning: "!",
};

const Toaster: React.FC<{toasts: Toast[]; dismiss: (id: string) => void}> = ({toasts, dismiss}) => {
  // keep a ref to prevent immediate re-renders from timeouts
  const idRef = useRef<Record<string, number>>({});

  useEffect(() => {
    // cleanup any timers on unmount
    return () => {
      Object.values(idRef.current).forEach((t) => clearTimeout(t));
    };
  }, []);

  return (
    <div aria-live="polite" className="fixed inset-0 flex pointer-events-none items-start px-4 py-6 sm:items-start sm:p-6 z-[9999]">
      <div className="w-full flex flex-col items-end space-y-2 max-w-sm mx-auto sm:mx-0">
        <AnimatePresence initial={false}>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{opacity: 0, y: -10, scale: 0.98}}
              animate={{opacity: 1, y: 0, scale: 1}}
              exit={{opacity: 0, y: -10, scale: 0.98}}
              transition={{duration: 0.18}}
              className="pointer-events-auto w-full"
            >
              <ToastCard toast={t} onClose={() => dismiss(t.id!)} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

const ToastCard: React.FC<{toast: Toast; onClose: () => void}> = ({toast, onClose}) => {
  const {id, title, description, type = "info", duration} = toast;
  // accessible label
  const ariaLabel = `${type} notification: ${title}${description ? ", " + description : ""}`;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      aria-label={ariaLabel}
      className="max-w-md w-full bg-white dark:bg-slate-800 shadow-md rounded-2xl ring-1 ring-black/5 p-3 flex items-start gap-3"
    >
      <div className="flex-shrink-0 flex items-center justify-center h-9 w-9 rounded-lg bg-slate-100 dark:bg-slate-700 text-sm font-semibold">
        <span className="sr-only">{type}</span>
        {ICONS[type]}
      </div>

      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium text-slate-900 dark:text-slate-100">{title}</div>
        {description ? (
          <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">{description}</div>
        ) : null}
      </div>

      <div className="flex items-center gap-2">
        {duration !== null && (
          <div className="text-xs text-slate-400 mr-1 hidden sm:block">{formatDurationPreview(duration)}</div>
        )}
        <button
          onClick={onClose}
          aria-label="Dismiss notification"
          className="inline-flex rounded-md p-1 hover:bg-slate-100 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

function formatDurationPreview(d?: number | null) {
  if (d === null) return "sticky";
  const ms = typeof d === "number" ? d : 4000;
  if (ms < 1000) return `${ms}ms`;
  return `${Math.round(ms / 1000)}s`;
}

export default ToasterProvider;
