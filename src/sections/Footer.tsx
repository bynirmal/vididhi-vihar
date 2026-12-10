import { Mail, MapPin, Phone } from 'lucide-react'

import type { SiteContent } from '../content'
import { Container } from '../components/Container'
import { telLink } from '../lib/links'

// Brand marks are inline SVG because lucide no longer ships brand icons.
function Instagram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function Facebook({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 21v-7h2.6l.4-3h-3V9.1c0-.9.3-1.5 1.6-1.5H16.7V4.9c-.3 0-1.3-.2-2.4-.2-2.4 0-4 1.4-4 4.1V11H8v3h2.3v7h3.2z" />
    </svg>
  )
}

function Youtube({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M21.6 7.7a2.5 2.5 0 0 0-1.8-1.8C18.2 5.5 12 5.5 12 5.5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8C2 9.3 2 12 2 12s0 2.7.4 4.3a2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.3.4-4.3s0-2.7-.4-4.3zM10 15.5v-7l6 3.5-6 3.5z" />
    </svg>
  )
}

const quickLinks = [
  { label: 'About us', href: '#about' },
  { label: 'Occasions', href: '#occasions' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Availability', href: '#availability' },
  { label: 'Book now', href: '#enquiry' },
]

export function Footer({ site }: { site: SiteContent }) {
  const socials = [
    { href: site.contact.instagram, Icon: Instagram, label: 'Instagram' },
    { href: site.contact.facebook, Icon: Facebook, label: 'Facebook' },
    { href: site.contact.youtube, Icon: Youtube, label: 'YouTube' },
  ].filter((s) => s.href)

  return (
    <footer className="relative overflow-hidden bg-maroon-dark pt-16 pb-8 text-ivory">
      <div className="absolute inset-x-0 top-0 h-px gold-line" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,#7a2133_0%,transparent_60%)]" />

      <Container className="relative">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 font-display text-[15px] text-gold-light">
                {site.brand.initials}
              </span>
              <div>
                <p className="font-display text-xl text-ivory">{site.brand.name}</p>
                <p className="text-[9px] tracking-[0.22em] text-gold-light/70 uppercase">{site.brand.tagline}</p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-[12.5px] leading-relaxed text-ivory/60">
              A family-run guest house and function hall in Vizianagaram. One hall, two AC rooms and friendly rent
              for weddings, birthdays, engagements and family functions.
            </p>

            {socials.length > 0 && (
              <div className="mt-5 flex gap-2">
                {socials.map(({ href, Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/20 text-ivory/70 transition hover:border-gold hover:text-gold"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div>
            <p className="text-[10px] tracking-[0.24em] text-gold-light/80 uppercase">Quick links</p>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-[12.5px] lg:grid-cols-1">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-ivory/65 transition hover:text-gold-light">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[10px] tracking-[0.24em] text-gold-light/80 uppercase">Reach us</p>
            <ul className="mt-4 space-y-3 text-[12.5px] text-ivory/65">
              <li className="flex gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <a href={telLink(site.contact.phone)} className="hover:text-gold-light">
                  {site.contact.phone}
                </a>
              </li>
              <li className="flex gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <a href={`mailto:${site.contact.email}`} className="break-all hover:text-gold-light">
                  {site.contact.email}
                </a>
              </li>
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{site.contact.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-ivory/10 pt-6 text-[11px] text-ivory/45 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.brand.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href={`${import.meta.env.BASE_URL}admin`} className="transition hover:text-gold-light">
              Owner login
            </a>
            <span className="text-ivory/20">|</span>
            <p>{site.contact.owner}</p>
          </div>
        </div>
      </Container>
    </footer>
  )
}
