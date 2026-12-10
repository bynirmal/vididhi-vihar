import { AnimatePresence, motion } from 'motion/react'
import { Camera } from 'lucide-react'
import { useMemo, useState } from 'react'

import type { GalleryPhoto } from '../content'
import { cx } from '../lib/cx'
import { Lightbox } from '../components/Lightbox'
import { SectionHeading } from '../components/SectionHeading'

export function Gallery({ photos }: { photos: GalleryPhoto[] }) {
  const [filter, setFilter] = useState('All')
  const [open, setOpen] = useState<number | null>(null)

  const categories = useMemo(() => {
    const set = new Set(photos.map((p) => p.category).filter(Boolean))
    return ['All', ...Array.from(set)]
  }, [photos])

  const shown = useMemo(
    () => (filter === 'All' ? photos : photos.filter((p) => p.category === filter)),
    [filter, photos],
  )

  return (
    <section id="gallery" className="relative bg-ivory py-20 sm:py-28">
      <SectionHeading
        eyebrow="Photo gallery"
        title={
          <>
            A look inside <span className="text-gold-gradient italic">the venue</span>
          </>
        }
        description="Tap a photo to see it bigger. Swipe on your phone to move between photos."
      />

      <div className="no-scrollbar mt-8 flex w-full justify-start gap-2 overflow-x-auto px-5 sm:justify-center sm:px-8">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={cx(
              'shrink-0 rounded-full border px-4 py-2 text-[12px] transition duration-300',
              filter === c
                ? 'border-maroon bg-maroon text-ivory'
                : 'border-line bg-transparent text-muted hover:border-gold hover:text-maroon',
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mx-auto mt-8 w-full max-w-[1180px] px-5 sm:px-8">
        {shown.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-line py-20 text-center">
            <Camera className="h-6 w-6 text-gold" />
            <p className="text-[13px] text-muted">No photos in this category yet.</p>
          </div>
        ) : (
          <div className="columns-2 gap-3 sm:columns-3 sm:gap-4 [&>*]:mb-3 sm:[&>*]:mb-4">
            <AnimatePresence mode="popLayout">
              {shown.map((p, i) => (
                <motion.button
                  key={p.id}
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.4, delay: Math.min(i * 0.04, 0.3) }}
                  onClick={() => setOpen(i)}
                  className="group relative block w-full break-inside-avoid overflow-hidden rounded-xl"
                  aria-label={`Open photo: ${p.caption || p.category}`}
                >
                  <img
                    src={p.url}
                    alt={p.caption || `${p.category} photo`}
                    loading="lazy"
                    decoding="async"
                    className={cx(
                      'w-full object-cover transition duration-700 group-hover:scale-105',
                      i % 5 === 0 ? 'aspect-[3/4]' : i % 3 === 0 ? 'aspect-square' : 'aspect-[4/3]',
                    )}
                  />
                  <span className="absolute inset-0 bg-maroon-dark/0 transition duration-300 group-hover:bg-maroon-dark/35" />
                  <span className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-maroon-dark/90 to-transparent p-3 text-left text-[11px] text-ivory opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    {p.caption || p.category}
                  </span>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      <Lightbox photos={shown} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </section>
  )
}
