import { Clock, MapPin, Navigation, Phone } from 'lucide-react'

import type { SiteContent } from '../content'
import { Button } from '../components/Button'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { mapsEmbed, telLink } from '../lib/links'

export function Location({ site }: { site: SiteContent }) {
  return (
    <section id="contact" className="relative bg-ivory py-20 sm:py-28">
      <SectionHeading
        eyebrow="Find us"
        title={
          <>
            Easy to reach, <span className="text-gold-gradient italic">easy to park</span>
          </>
        }
        description={site.contact.landmark}
      />

      <div className="mx-auto mt-10 grid w-full max-w-[1180px] gap-5 px-5 sm:px-8 lg:grid-cols-[1fr_0.8fr]">
        <Reveal className="overflow-hidden rounded-3xl border border-line">
          <iframe
            title={`Map to ${site.brand.name}`}
            src={mapsEmbed(site.contact.address)}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[280px] w-full sm:h-[400px]"
            allowFullScreen
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex h-full flex-col justify-between rounded-3xl border border-line bg-cream/50 p-6 sm:p-7">
            <div className="space-y-5">
              <div className="flex gap-3">
                <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-gold-dark" />
                <div>
                  <p className="text-[10px] tracking-[0.2em] text-muted uppercase">Address</p>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-ink">{site.contact.address}</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Phone className="mt-0.5 h-4.5 w-4.5 shrink-0 text-gold-dark" />
                <div>
                  <p className="text-[10px] tracking-[0.2em] text-muted uppercase">Phone</p>
                  <a href={telLink(site.contact.phone)} className="mt-1 block text-[13.5px] text-ink hover:text-maroon">
                    {site.contact.phone} &middot; {site.contact.owner}
                  </a>
                </div>
              </div>

              <div className="flex gap-3">
                <Clock className="mt-0.5 h-4.5 w-4.5 shrink-0 text-gold-dark" />
                <div>
                  <p className="text-[10px] tracking-[0.2em] text-muted uppercase">Visiting hours</p>
                  <p className="mt-1 text-[13.5px] text-ink">{site.contact.hours}</p>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3">
              <Button href={site.contact.mapsLink} target="_blank" variant="maroon" className="w-full">
                <Navigation className="h-4 w-4" /> Get directions
              </Button>
              <Button href={telLink(site.contact.phone)} variant="cream" className="w-full">
                <Phone className="h-4 w-4" /> Call {site.contact.phone}
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
