import React, { useEffect } from 'react';
import { BowDecoration } from './BowDecoration';
import { AlertCircle, X } from 'lucide-react';

interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info';
  onClose: () => void;
  duration?: number;
}

export const Toast: React.FC<ToastProps> = ({
  message,
  type = 'success',
  onClose,
  duration = 3000,
}) => {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-[#FFFFFF] border border-[#F4C7D7] shadow-coquette-lg animate-in slide-in-from-bottom-5 duration-300">
      {type === 'success' ? (
        <BowDecoration size={18} color="#542B38" />
      ) : (
        <AlertCircle size={18} className="text-[#B96F83]" />
      )}
      <span className="text-xs font-sans font-medium text-[#542B38]">
        {message}
      </span>
      <button
        onClick={onClose}
        className="ml-2 text-[#B96F83] hover:text-[#542B38] transition-colors"
      >
        <X size={14} />
      </button>
    </div>
  );
};
