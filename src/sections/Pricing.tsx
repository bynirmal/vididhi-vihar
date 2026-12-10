import { Check } from 'lucide-react'

import type { SiteContent } from '../content'
import { Button } from '../components/Button'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { waLink } from '../lib/links'

export function Pricing({ site }: { site: SiteContent }) {
  return (
    <section id="pricing" className="relative bg-cream py-20 sm:py-28">
      <SectionHeading
        eyebrow="Daily rent"
        title={
          <>
            Clear prices, <span className="text-gold-gradient italic">no surprises</span>
          </>
        }
        description={site.pricing.note}
      />

      <div className="mx-auto mt-12 grid w-full max-w-[1080px] gap-5 px-5 sm:px-8 md:grid-cols-3">
        {site.pricing.cards.map((c, i) => (
          <Reveal key={c.id} delay={i * 0.08}>
            <div
              className={
                c.popular
                  ? 'relative h-full overflow-hidden rounded-3xl bg-maroon-dark p-6 text-ivory shadow-[0_24px_60px_-30px_rgba(60,10,21,0.8)] sm:p-7'
                  : 'relative h-full rounded-3xl border border-line bg-ivory p-6 transition duration-300 hover:border-gold/60 hover:shadow-[0_20px_50px_-35px_rgba(60,10,21,0.6)] sm:p-7'
              }
            >
              {c.popular && (
                <>
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,#7a2133_0%,transparent_60%)]" />
                  <span className="absolute right-5 top-5 rounded-full border border-gold/40 px-3 py-1 text-[9px] tracking-[0.2em] text-gold-light uppercase">
                    Most asked
                  </span>
                </>
              )}

              <div className="relative">
                <h3
                  className={
                    c.popular
                      ? 'font-display text-[20px] text-ivory'
                      : 'font-display text-[20px] text-maroon-dark'
                  }
                >
                  {c.title}
                </h3>

                <p className="mt-5 flex items-end gap-2">
                  <span
                    className={
                      c.popular
                        ? 'font-display text-[38px] leading-none text-gold-light'
                        : 'font-display text-[38px] leading-none text-maroon'
                    }
                  >
                    <span className="text-[20px] align-top">₹</span>
                    {c.price}
                  </span>
                  <span className={c.popular ? 'pb-1 text-[11px] text-ivory/60' : 'pb-1 text-[11px] text-muted'}>
                    {c.unit}
                  </span>
                </p>

                <div className={c.popular ? 'my-5 h-px w-full bg-ivory/15' : 'my-5 h-px w-full bg-line'} />

                <ul className="space-y-2.5">
                  {c.features.map((f) => (
                    <li
                      key={f}
                      className={
                        c.popular
                          ? 'flex items-start gap-2 text-[12.5px] text-ivory/80'
                          : 'flex items-start gap-2 text-[12.5px] text-muted'
                      }
                    >
                      <Check className={c.popular ? 'mt-0.5 h-3.5 w-3.5 shrink-0 text-gold' : 'mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-dark'} />
                      {f}
                    </li>
                  ))}
                </ul>

                <Button
                  href={waLink(
                    site.contact.whatsapp,
                    `Namaskaram! I want a quote for ${c.title} at ${site.brand.name}.`,
                  )}
                  target="_blank"
                  variant={c.popular ? 'gold' : 'cream'}
                  className="mt-7 w-full"
                >
                  Ask for a quote
                </Button>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <p className="mx-auto mt-6 max-w-xl px-5 text-center text-[11.5px] text-muted">
          Prices are starting rates and change with the occasion, guest count and days. Advance booking is
          advised for wedding season.
        </p>
      </Reveal>
    </section>
  )
}
