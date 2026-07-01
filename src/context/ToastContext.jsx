import React, { createContext, useContext, useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, CheckCircle, AlertCircle, Info, Bell } from 'lucide-react';

const ToastContext = createContext(null);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used within ToastProvider');
  return context;
};

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    
    // Auto remove after 3.5s
    setTimeout(() => {
      removeToast(id);
    }, 3500);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      
      {/* Toast container overlay */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => {
            let Icon = Info;
            let iconColor = "text-blue-400";
            let borderColor = "border-blue-500/30";
            let glowColor = "shadow-blue-500/10";
            
            if (toast.type === 'success') {
              Icon = CheckCircle;
              iconColor = "text-emerald-500";
              borderColor = "border-emerald-500/30";
              glowColor = "shadow-emerald-500/10";
            } else if (toast.type === 'error') {
              Icon = AlertCircle;
              iconColor = "text-accent";
              borderColor = "border-accent/30";
              glowColor = "shadow-accent/10";
            } else if (toast.type === 'info') {
              Icon = Bell;
              iconColor = "text-amber-400";
              borderColor = "border-amber-400/30";
              glowColor = "shadow-amber-400/10";
            }

            return (
              <motion.div
                key={toast.id}
                layout
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.9, transition: { duration: 0.2 } }}
                className={`pointer-events-auto flex items-center gap-3 p-4 rounded-xl border bg-black/85 backdrop-blur-md shadow-premium ${borderColor} ${glowColor}`}
              >
                <div className={`${iconColor} shrink-0`}>
                  <Icon size={20} />
                </div>
                <div className="flex-1 text-sm font-medium text-gray-200">
                  {toast.message}
                </div>
                <button
                  onClick={() => removeToast(toast.id)}
                  className="text-gray-500 hover:text-gray-300 transition-colors p-0.5 rounded-lg hover:bg-white/5"
                >
                  <X size={16} />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};
