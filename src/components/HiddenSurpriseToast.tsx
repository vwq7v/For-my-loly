import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { FourPointStar } from './BookIllustrations';

interface HiddenSurpriseToastProps {
  message: string | null;
  onDismiss: () => void;
}

export function HiddenSurpriseToast({ message, onDismiss }: HiddenSurpriseToastProps) {
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed top-16 inset-x-0 z-50 flex justify-center px-4"
    >
      <AnimatePresence>
        {message && (
          <motion.div
            key={message}
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto max-w-sm w-full book-surface rounded-2xl px-4 py-3 flex items-center gap-3"
          >
            <FourPointStar size={18} color="#B581D9" className="shrink-0" />
            <p className="text-sm text-[var(--color-ink-primary)] leading-snug flex-1">
              {message}
            </p>
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Close secret note"
              className="min-h-[36px] min-w-[36px] -mr-1.5 flex items-center justify-center rounded-full text-[var(--color-ink-muted)] hover:text-[var(--color-ink-primary)] hover:bg-[var(--color-lavender-mist)] transition-colors cursor-pointer"
            >
              <X size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
