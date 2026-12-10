import { AnimatePresence, motion } from 'motion/react'
import { Menu, Phone, X } from 'lucide-react'
import { useEffect, useState } from 'react'

import type { SiteContent } from '../content'
import { cx } from '../lib/cx'
import { telLink } from '../lib/links'
import { Container } from './Container'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Occasions', href: '#occasions' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Availability', href: '#availability' },
  { label: 'Contact', href: '#contact' },
]

export function Nav({ site }: { site: SiteContent }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={cx(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled || open
          ? 'border-b border-gold/15 bg-maroon-dark/95 py-2 backdrop-blur-md'
          : 'bg-gradient-to-b from-maroon-dark/70 to-transparent py-4',
      )}
    >
      <Container className="flex items-center justify-between gap-4">
        <a href="#top" className="group flex items-center gap-3" aria-label={`${site.brand.name} home`}>
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 font-display text-[15px] text-gold-light transition group-hover:border-gold group-hover:bg-gold/10">
            {site.brand.initials}
          </span>
          <span className="leading-tight">
            <span className="block font-display text-[17px] text-ivory sm:text-[19px]">{site.brand.name}</span>
            <span className="block text-[9px] tracking-[0.22em] text-gold-light/70 uppercase">
              {site.brand.tagline}
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative text-[12px] tracking-wide text-ivory/75 transition hover:text-gold-light after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={telLink(site.contact.phone)}
            className="hidden items-center gap-2 rounded-full border border-gold/40 px-4 py-2 text-[12px] text-ivory transition hover:border-gold hover:bg-gold/10 sm:inline-flex"
          >
            <Phone className="h-3.5 w-3.5 text-gold" />
            {site.contact.phone}
          </a>
          <a
            href="#enquiry"
            className="hidden rounded-full bg-gold px-4 py-2 text-[12px] font-medium text-maroon-dark transition hover:bg-gold-light md:inline-block"
          >
            Book Now
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            className="rounded-full border border-ivory/25 p-2 text-ivory lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="overflow-hidden bg-maroon-dark lg:hidden"
          >
            <Container className="flex flex-col py-4">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i }}
                  className="border-b border-ivory/10 py-3 font-display text-lg text-ivory/90"
                >
                  {l.label}
                </motion.a>
              ))}
              <div className="mt-4 flex gap-3 pb-2">
                <a
                  href={telLink(site.contact.phone)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full border border-gold/40 py-3 text-[13px] text-ivory"
                >
                  <Phone className="h-4 w-4 text-gold" /> Call now
                </a>
                <a
                  href="#enquiry"
                  onClick={() => setOpen(false)}
                  className="flex flex-1 items-center justify-center rounded-full bg-gold py-3 text-[13px] font-medium text-maroon-dark"
                >
                  Book Now
                </a>
              </div>
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
