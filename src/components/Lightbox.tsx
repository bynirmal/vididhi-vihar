import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useCallback, useEffect } from 'react'

import type { GalleryPhoto } from '../content'

// Full-screen viewer. Swipe on touch, arrow keys on desktop.
export function Lightbox({
  photos,
  index,
  onClose,
  onIndex,
}: {
  photos: GalleryPhoto[]
  index: number | null
  onClose: () => void
  onIndex: (i: number) => void
}) {
  const open = index !== null
  const photo = index !== null ? photos[index] : undefined

  const step = useCallback(
    (dir: number) => {
      if (index === null || photos.length === 0) return
      onIndex((index + dir + photos.length) % photos.length)
    },
    [index, onIndex, photos.length],
  )

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose, step])

  return (
    <AnimatePresence>
      {open && photo && (
        <motion.div
          className="fixed inset-0 z-[90] flex flex-col bg-maroon-dark/97 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
        >
          <div className="flex items-center justify-between px-4 py-4 sm:px-8">
            <p className="text-[11px] tracking-[0.2em] text-gold-light uppercase">{photo.category}</p>
            <p className="text-[12px] text-ivory/60">
              {(index ?? 0) + 1} / {photos.length}
            </p>
            <button
              onClick={onClose}
              className="rounded-full border border-ivory/25 p-2 text-ivory transition hover:border-gold hover:text-gold"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center overflow-hidden px-2 pb-4 sm:px-16">
            <motion.img
              key={photo.id}
              src={photo.url}
              alt={photo.caption || `${photo.category} photo`}
              className="max-h-[75vh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) step(1)
                else if (info.offset.x > 60) step(-1)
              }}
            />

            <button
              onClick={() => step(-1)}
              className="absolute left-2 rounded-full border border-ivory/25 p-2.5 text-ivory transition hover:border-gold hover:text-gold sm:left-5"
              aria-label="Previous photo"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => step(1)}
              className="absolute right-2 rounded-full border border-ivory/25 p-2.5 text-ivory transition hover:border-gold hover:text-gold sm:right-5"
              aria-label="Next photo"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <p className="px-6 pb-8 text-center font-display text-lg text-ivory/85">{photo.caption}</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
