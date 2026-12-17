import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryPhoto } from '../../data/galleryData';

interface PhotoLightboxProps {
  photos: GalleryPhoto[];
  currentIndex: number | null;
  onClose: () => void;
  onSelect: (index: number) => void;
}

export function PhotoLightbox({
  photos,
  currentIndex,
  onClose,
  onSelect,
}: PhotoLightboxProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const swipeStartRef = useRef<{ id: number; x: number; y: number } | null>(null);

  const isOpen = currentIndex !== null && photos[currentIndex] !== undefined;
  const photo = isOpen ? photos[currentIndex] : null;

  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus({ preventScroll: true });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft' && currentIndex !== null && currentIndex > 0) {
        e.preventDefault();
        onSelect(currentIndex - 1);
      } else if (
        e.key === 'ArrowRight' &&
        currentIndex !== null &&
        currentIndex < photos.length - 1
      ) {
        e.preventDefault();
        onSelect(currentIndex + 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, currentIndex, photos.length, onClose, onSelect]);

  return (
    <AnimatePresence>
      {isOpen && photo && currentIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#12060B]/92 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="flex max-h-[94svh] w-full max-w-4xl flex-col gap-3 border border-[#D6B477]/55 bg-[#240611] p-3 text-[#FFF8ED] shadow-2xl sm:p-5"
          >
            {/* Top Toolbar */}
            <div className="flex items-center justify-between gap-4">
              <p aria-live="polite" className="text-xs text-[#EED4A4] sm:text-sm">
                <span className="mr-2 font-semibold text-[#D6B477]">
                  {currentIndex + 1} / {photos.length}
                </span>
                {photo.alt}
              </p>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 border border-[#D6B477]/55 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#FFF8ED] transition hover:bg-[#430D20]"
              >
                Close
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Image Stage */}
            <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-[#15080D]">
              <img
                src={photo.full}
                alt={photo.alt}
                draggable={false}
                onPointerDown={(e) => {
                  if (e.pointerType === 'touch' && e.isPrimary) {
                    swipeStartRef.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
                  }
                }}
                onPointerUp={(e) => {
                  const start = swipeStartRef.current;
                  if (!start || e.pointerId !== start.id) return;
                  swipeStartRef.current = null;
                  const dx = e.clientX - start.x;
                  const dy = e.clientY - start.y;
                  if (Math.abs(dx) >= 48 && Math.abs(dx) >= Math.abs(dy) * 1.5) {
                    const nextIdx = currentIndex + (dx < 0 ? 1 : -1);
                    if (nextIdx >= 0 && nextIdx < photos.length) {
                      onSelect(nextIdx);
                    }
                  }
                }}
                onPointerCancel={() => {
                  swipeStartRef.current = null;
                }}
                className="max-h-[68svh] w-auto max-w-full touch-pan-y object-contain select-none"
              />
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => onSelect(currentIndex - 1)}
                className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#D6B477]/55 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#FFF8ED] transition hover:bg-[#430D20] disabled:cursor-default disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Previous
              </button>
              <button
                type="button"
                disabled={currentIndex === photos.length - 1}
                onClick={() => onSelect(currentIndex + 1)}
                className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#D6B477]/55 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#FFF8ED] transition hover:bg-[#430D20] disabled:cursor-default disabled:opacity-40"
              >
                Next
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
