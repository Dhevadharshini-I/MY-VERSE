import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  icon?: ReactNode;
  children: ReactNode;
}

export function Modal({ open, onClose, title, icon, children }: ModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      // Focus the close button on open
      const closeBtn = modalRef.current?.querySelector('[data-close-btn]');
      if (closeBtn instanceof HTMLElement) {
        setTimeout(() => closeBtn.focus(), 50);
      }
      return () => {
        document.body.style.overflow = '';
      };
    }
  }, [open]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop animate-fade-in"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="modal-card w-full max-w-lg max-h-[85vh] overflow-y-auto no-scrollbar animate-scale-in relative"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-gradient-to-b from-[#1a0a3e]/95 to-[#1a0a3e]/80 backdrop-blur-lg rounded-t-[2rem]">
          <div className="flex items-center gap-3">
            {icon}
            <h2 className="font-handwriting text-3xl text-white font-bold">{title}</h2>
          </div>
          <button
            data-close-btn
            onClick={onClose}
            className="btn-glass p-2 rounded-full flex items-center justify-center w-9 h-9"
            aria-label="Close dialog"
          >
            <X size={18} />
          </button>
        </div>
        {/* Content */}
        <div className="px-6 py-5">{children}</div>
      </div>
    </div>
  );
}
