import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { MediaAsset } from '../../types/portfolio';
import { MediaFrame } from './MediaFrame';

interface GalleryLightboxProps {
  assets: MediaAsset[];
  activeAsset: MediaAsset | null;
  onClose: () => void;
  onSelect: (asset: MediaAsset) => void;
}

export function GalleryLightbox({
  assets,
  activeAsset,
  onClose,
  onSelect,
}: GalleryLightboxProps) {
  const currentIndex = activeAsset ? assets.findIndex((a) => a.id === activeAsset.id) : -1;

  useEffect(() => {
    if (!activeAsset) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && assets.length > 1) {
        const nextIdx = (currentIndex + 1) % assets.length;
        onSelect(assets[nextIdx]);
      }
      if (e.key === 'ArrowLeft' && assets.length > 1) {
        const prevIdx = (currentIndex - 1 + assets.length) % assets.length;
        onSelect(assets[prevIdx]);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeAsset, assets, currentIndex, onClose, onSelect]);

  return (
    <AnimatePresence>
      {activeAsset && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Fullscreen view: ${activeAsset.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-void/95 p-4 backdrop-blur-sm sm:p-8"
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-5xl flex-col gap-4 rounded-sm border border-hairline bg-obsidian p-4 sm:p-6"
          >
            <div className="flex items-start justify-between gap-4 border-b border-hairline pb-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-lavender">
                  Preview · {currentIndex + 1} / {assets.length}
                </p>
                <h3 className="mt-1 font-display text-lg font-medium text-ink">
                  {activeAsset.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-hairline bg-surface text-silver transition-colors hover:border-[#3F3F46] hover:text-ink"
                aria-label="Close fullscreen preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[70vh] overflow-hidden">
              <MediaFrame
                asset={{
                  ...activeAsset,
                  aspectClass:
                    activeAsset.orientation === 'mobile'
                      ? 'aspect-[9/19] max-h-[65vh] mx-auto w-auto'
                      : 'aspect-[16/10] max-h-[65vh]',
                  fit: 'contain',
                }}
                priority
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <p className="text-sm text-muted">
                {activeAsset.caption ?? activeAsset.subtitle ?? activeAsset.alt}
              </p>
              {assets.length > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onSelect(assets[(currentIndex - 1 + assets.length) % assets.length])
                    }
                    className="inline-flex items-center gap-1 rounded-sm border border-hairline bg-surface px-3 py-1.5 font-mono text-xs text-silver transition-colors hover:border-[#3F3F46]"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelect(assets[(currentIndex + 1) % assets.length])}
                    className="inline-flex items-center gap-1 rounded-sm border border-hairline bg-surface px-3 py-1.5 font-mono text-xs text-silver transition-colors hover:border-[#3F3F46]"
                  >
                    Next
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
