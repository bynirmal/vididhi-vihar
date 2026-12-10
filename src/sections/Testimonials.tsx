import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'
import { useEffect, useState } from 'react'

import type { SiteContent } from '../content'
import { SectionHeading } from '../components/SectionHeading'

export function Testimonials({ site }: { site: SiteContent }) {
  const items = site.testimonials
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || items.length < 2) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % items.length), 6000)
    return () => window.clearInterval(id)
  }, [paused, items.length])

  if (items.length === 0) return null
  const active = items[index % items.length]

  return (
    <section id="testimonials" className="relative overflow-hidden bg-maroon-dark py-20 sm:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,#7a2133_0%,transparent_60%)]" />
      <div className="paper absolute inset-0" />

      <div className="relative">
        <SectionHeading
          tone="dark"
          eyebrow="Kind words"
          title={
            <>
              What families <span className="text-gold-gradient italic">tell us</span>
            </>
          }
        />

        <div
          className="mx-auto mt-10 w-full max-w-3xl px-5 sm:px-8"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
        >
          <div className="relative min-h-[260px] rounded-3xl border border-gold/20 bg-[#420c18]/70 p-6 backdrop-blur sm:min-h-[240px] sm:p-10">
            <Quote className="absolute right-6 top-6 h-10 w-10 text-gold/15" />

            <AnimatePresence mode="wait">
              <motion.blockquote
                key={active.id + index}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
              >
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={i < active.rating ? 'h-3.5 w-3.5 fill-gold text-gold' : 'h-3.5 w-3.5 text-ivory/20'}
                    />
                  ))}
                </div>
                <p className="mt-5 font-display text-[19px] leading-relaxed text-ivory/90 italic sm:text-[23px]">
                  “{active.quote}”
                </p>
                <footer className="mt-6 flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 font-display text-[13px] text-gold-light">
                    {active.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block text-[13px] text-ivory">{active.name}</span>
                    <span className="block text-[10.5px] tracking-[0.14em] text-gold-light/70 uppercase">
                      {active.occasion}
                    </span>
                  </span>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              onClick={() => setIndex((i) => (i - 1 + items.length) % items.length)}
              className="rounded-full border border-ivory/25 p-2 text-ivory/80 transition hover:border-gold hover:text-gold"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex gap-2">
              {items.map((t, i) => (
                <button
                  key={t.id}
                  onClick={() => setIndex(i)}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    i === index % items.length ? 'w-7 bg-gold' : 'w-1.5 bg-ivory/30 hover:bg-ivory/60'
                  }`}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={() => setIndex((i) => (i + 1) % items.length)}
              className="rounded-full border border-ivory/25 p-2 text-ivory/80 transition hover:border-gold hover:text-gold"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
