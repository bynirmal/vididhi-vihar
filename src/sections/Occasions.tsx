import { motion } from 'motion/react'
import { ArrowUpRight, Phone } from 'lucide-react'

import type { SiteContent } from '../content'
import { Icon } from '../components/Icon'
import { SectionHeading } from '../components/SectionHeading'
import { telLink } from '../lib/links'

export function Occasions({ site }: { site: SiteContent }) {
  return (
    <section id="occasions" className="relative bg-cream py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px gold-line" />
      <SectionHeading
        eyebrow="Occasions"
        title={
          <>
            Small functions, <span className="text-gold-gradient italic">big memories</span>
          </>
        }
        description="The hall is let for one function at a time, so your day stays private. Choose the occasion and we will set the rent to your need."
      />

      <div className="mx-auto mt-12 grid w-full max-w-[1180px] gap-4 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
        {site.occasions.map((o, i) => (
          <motion.article
            key={o.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, delay: (i % 3) * 0.08 }}
            className="group relative h-[220px] overflow-hidden rounded-2xl sm:h-[260px]"
          >
            <img
              src={o.image}
              alt={o.title}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition duration-[900ms] ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(42,6,16,0.95)_10%,rgba(42,6,16,0.45)_55%,rgba(42,6,16,0.15)_100%)] transition group-hover:bg-[linear-gradient(to_top,rgba(42,6,16,0.97)_10%,rgba(90,18,32,0.55)_60%,rgba(42,6,16,0.2)_100%)]" />
            <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-gold/20 transition group-hover:ring-gold/60" />

            <div className="relative flex h-full flex-col justify-end p-5">
              <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 text-gold-light transition group-hover:bg-gold group-hover:text-maroon-dark">
                <Icon name={o.icon} className="h-5 w-5" />
              </span>
              <h3 className="font-display text-[22px] text-ivory">{o.title}</h3>
              <p className="mt-1 max-w-[95%] text-[12.5px] leading-relaxed text-ivory/70">{o.text}</p>
            </div>
          </motion.article>
        ))}

        {/* Last cell: direct call */}
        <motion.a
          href={telLink(site.contact.phone)}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, delay: 0.16 }}
          className="group relative flex h-[220px] flex-col justify-between overflow-hidden rounded-2xl border border-gold/40 bg-maroon-dark p-6 sm:h-[260px]"
        >
          <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full border border-gold/20 transition group-hover:scale-125" />
          <span className="text-[10px] tracking-[0.3em] text-gold-light uppercase">Something else?</span>
          <div>
            <h3 className="font-display text-[24px] leading-tight text-ivory">
              Cradle ceremony, prayer or a family get-together
            </h3>
            <span className="mt-4 inline-flex items-center gap-2 text-[12px] text-gold-light">
              <Phone className="h-3.5 w-3.5" />
              Talk to the owner
              <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </motion.a>
      </div>
    </section>
  )
}
