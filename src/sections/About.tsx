import { motion } from 'motion/react'
import { Check } from 'lucide-react'

import type { SiteContent } from '../content'
import { asset } from '../lib/asset'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

export function About({ site }: { site: SiteContent }) {
  return (
    <section id="about" className="relative overflow-hidden bg-ivory py-20 sm:py-28">
      <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />

      <div className="mx-auto grid w-full max-w-[1180px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        {/* Image stack */}
        <div className="relative order-2 lg:order-1">
          <Reveal y={30}>
            <div className="relative overflow-hidden rounded-[2rem]">
              <img
                src={asset('/images/hero-2.jpg')}
                alt="Hall set up for a family function"
                loading="lazy"
                className="h-[300px] w-full object-cover sm:h-[420px]"
              />
              <div className="absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-gold/30" />
            </div>
          </Reveal>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25, duration: 0.7 }}
            className="absolute -bottom-8 left-4 w-40 overflow-hidden rounded-2xl border-4 border-ivory shadow-xl sm:left-8 sm:w-52"
          >
            <img src={asset('/images/room.jpg')} alt="AC room with furniture" loading="lazy" className="h-24 w-full object-cover sm:h-32" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="absolute -top-5 right-2 rounded-full border border-gold/40 bg-ivory px-5 py-3 text-center shadow-lg sm:right-6"
          >
            <p className="font-display text-xl text-maroon">Daily rent</p>
            <p className="text-[9px] tracking-[0.2em] text-muted uppercase">Budget friendly</p>
          </motion.div>
        </div>

        {/* Text */}
        <div className="order-1 lg:order-2">
          <SectionHeading
            align="left"
            eyebrow="About the venue"
            title={
              <>
                {site.about.title.split(',')[0]},{' '}
                <span className="text-gold-gradient italic">{site.about.title.split(',').slice(1).join(',').trim()}</span>
              </>
            }
            description={site.about.intro}
          />

          <div className="mt-6 space-y-4">
            {site.about.story.map((p, i) => (
              <Reveal key={i} delay={0.08 * i}>
                <p className="text-[14px] leading-relaxed text-muted sm:text-[15px]">{p}</p>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {site.about.highlights.map((h, i) => (
              <Reveal key={h.title} delay={0.06 * i}>
                <div className="group h-full rounded-2xl border border-line bg-cream/40 p-4 transition duration-300 hover:border-gold/60 hover:bg-cream">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-maroon text-gold-light">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <p className="font-display text-[15px] text-maroon-dark">{h.title}</p>
                      <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{h.text}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
