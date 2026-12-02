import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

const ToastContext = createContext(() => {});
export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }) {
  const [message, setMessage] = useState('');
  const [open, setOpen] = useState(false);
  const timer = useRef(0);

  const show = useCallback((text) => {
    setMessage(text);
    setOpen(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(false), 2400);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-5 end-5 z-50 pointer-events-none transition-all duration-200 ${
          open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
        }`}
      >
        <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-md bg-surface border border-hairline shadow-lg text-xs font-mono-meta text-primary-body">
          <span className="w-1.5 h-1.5 rounded-full bg-[#6B71E3]" />
          <span>{message}</span>
        </div>
      </div>
    </ToastContext.Provider>
  );
}
