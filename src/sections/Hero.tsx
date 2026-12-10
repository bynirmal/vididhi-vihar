import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { ChevronDown, Phone } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import type { SiteContent } from '../content'
import { telLink } from '../lib/links'
import { Button } from '../components/Button'
import { Container } from '../components/Container'

const rise = {
  hidden: { opacity: 0, y: 26 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: 0.15 * i, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

export function Hero({ site, ready }: { site: SiteContent; ready: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const [slide, setSlide] = useState(0)
  const slides = site.hero.slides

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  useEffect(() => {
    if (slides.length < 2) return
    const id = window.setInterval(() => setSlide((s) => (s + 1) % slides.length), 5200)
    return () => window.clearInterval(id)
  }, [slides.length])

  const active = slides[slide] ?? slides[0]

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex h-[100svh] min-h-[600px] w-full items-center overflow-hidden bg-maroon-dark"
    >
      {/* Background slideshow with a slow parallax */}
      <motion.div style={{ y: imageY }} className="absolute inset-0 -bottom-24">
        <AnimatePresence initial={false} mode="sync">
          <motion.img
            key={active.src + slide}
            src={active.src}
            alt={active.alt}
            fetchPriority={slide === 0 ? 'high' : 'low'}
            className="absolute inset-0 h-full w-full object-cover"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.6, ease: 'easeInOut' }}
          />
        </AnimatePresence>
      </motion.div>

      <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(42,6,16,0.94)_0%,rgba(42,6,16,0.75)_45%,rgba(42,6,16,0.35)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ivory to-transparent" />
      <div className="paper absolute inset-0" />

      <motion.div style={{ y: contentY, opacity: contentOpacity }} className="relative w-full pt-24">
        <Container>
          <div className="max-w-2xl">
            <motion.p
              variants={rise}
              custom={0}
              initial="hidden"
              animate={ready ? 'show' : 'hidden'}
              className="mb-5 flex items-center gap-3 text-[10px] tracking-[0.34em] text-gold-light uppercase sm:text-[11px]"
            >
              <span className="h-px w-10 bg-gold/70" />
              Vizianagaram &middot; Andhra Pradesh
            </motion.p>

            <motion.h1
              variants={rise}
              custom={1}
              initial="hidden"
              animate={ready ? 'show' : 'hidden'}
              className="text-balance font-display text-[38px] leading-[1.08] text-ivory sm:text-[58px] lg:text-[68px]"
            >
              Your Perfect Venue for{' '}
              <span className="text-gold-gradient italic">Every Celebration</span>
            </motion.h1>

            <motion.p
              variants={rise}
              custom={2}
              initial="hidden"
              animate={ready ? 'show' : 'hidden'}
              className="mt-5 max-w-xl text-pretty text-[14px] leading-relaxed text-ivory/75 sm:text-[16px]"
            >
              {site.hero.subtitle}
            </motion.p>

            <motion.div
              variants={rise}
              custom={3}
              initial="hidden"
              animate={ready ? 'show' : 'hidden'}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Button href="#availability" size="lg">
                Check Availability
              </Button>
              <Button href={telLink(site.contact.phone)} variant="outline" size="lg">
                <Phone className="h-4 w-4" /> Call Now
              </Button>
            </motion.div>

            <motion.dl
              variants={rise}
              custom={4}
              initial="hidden"
              animate={ready ? 'show' : 'hidden'}
              className="mt-10 flex max-w-md divide-x divide-ivory/15 border-t border-ivory/15 pt-6"
            >
              {[
                { k: '1', v: 'Function hall' },
                { k: '2', v: 'AC rooms' },
                { k: '300+', v: 'Guests' },
              ].map((s) => (
                <div key={s.v} className="flex-1 pl-4 first:pl-0">
                  <dt className="font-display text-2xl text-gold-light">{s.k}</dt>
                  <dd className="mt-1 text-[10px] tracking-[0.16em] text-ivory/55 uppercase">{s.v}</dd>
                </div>
              ))}
            </motion.dl>
          </div>
        </Container>
      </motion.div>

      <div className="absolute inset-x-0 bottom-8 hidden items-center justify-between px-8 sm:flex">
        <div className="flex gap-2">
          {slides.map((s, i) => (
            <button
              key={s.src}
              onClick={() => setSlide(i)}
              className={`h-1 rounded-full transition-all duration-500 ${
                i === slide ? 'w-8 bg-gold' : 'w-4 bg-ivory/30 hover:bg-ivory/60'
              }`}
              aria-label={`Show photo ${i + 1}`}
            />
          ))}
        </div>
        <a
          href="#about"
          className="flex items-center gap-2 text-[10px] tracking-[0.28em] text-ivory/60 uppercase transition hover:text-gold-light"
        >
          Scroll
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </a>
      </div>
    </section>
  )
}
