import type { SiteContent } from '../content'
import { Counter } from '../components/Counter'
import { Icon } from '../components/Icon'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

export function Facilities({ site }: { site: SiteContent }) {
  return (
    <section id="facilities" className="relative overflow-hidden bg-maroon-dark py-20 sm:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,#7a2133_0%,transparent_55%)]" />
      <div className="paper absolute inset-0" />

      <div className="relative">
        <SectionHeading
          tone="dark"
          eyebrow="Rooms & facilities"
          title={
            <>
              Everything you need, <span className="text-gold-gradient italic">under one roof</span>
            </>
          }
          description="One hall, two air conditioned rooms and the basics that a family function needs. Ask us for anything else and we will try to arrange it."
        />

        <div className="mx-auto mt-14 grid w-full max-w-[1180px] grid-cols-2 gap-px overflow-hidden rounded-3xl border border-gold/15 bg-gold/15 px-0 sm:px-0 lg:grid-cols-4">
          {site.facilities.map((f, i) => (
            <Reveal key={f.title} delay={(i % 4) * 0.06} className="bg-maroon-dark">
              <div className="group h-full bg-[#3c0a15] p-5 transition duration-500 hover:bg-[#4a0e1a] sm:p-6">
                <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 text-gold transition group-hover:border-gold group-hover:bg-gold/10">
                  <Icon name={f.icon} className="h-5 w-5" />
                </span>
                <p className="font-display text-[30px] leading-none text-ivory">
                  <Counter to={f.count} suffix={f.suffix} />
                  <span className="ml-2 align-middle text-[10px] tracking-[0.16em] text-gold-light/80 uppercase">
                    {f.label}
                  </span>
                </p>
                <p className="mt-3 text-[13px] font-medium text-ivory/90">{f.title}</p>
                <p className="mt-1 text-[11.5px] leading-relaxed text-ivory/50">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="mx-auto mt-10 flex w-full max-w-[1180px] flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 text-[11px] tracking-[0.18em] text-ivory/60 uppercase sm:px-8">
            {['Air conditioned rooms', 'Power backup', 'Tiled parking', 'Decoration allowed', 'Kitchen access'].map(
              (t) => (
                <span key={t} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-gold" />
                  {t}
                </span>
              ),
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
