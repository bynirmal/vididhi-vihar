import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'

import type { SiteContent } from '../content'
import { cx } from '../lib/cx'
import { formatLong, monthCells, monthLabel, shiftMonth, todayISO } from '../lib/dates'
import { Button } from '../components/Button'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

const WEEK = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

export function Availability({
  site,
  booked,
  selected,
  onSelect,
}: {
  site: SiteContent
  booked: string[]
  selected: string
  onSelect: (date: string) => void
}) {
  const today = todayISO()
  const now = new Date()
  const [view, setView] = useState({ year: now.getFullYear(), month: now.getMonth() })
  const cells = monthCells(view.year, view.month)
  const isThisMonth = view.year === now.getFullYear() && view.month === now.getMonth()

  return (
    <section id="availability" className="relative overflow-hidden bg-ivory py-20 sm:py-28">
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
      <SectionHeading
        eyebrow="Availability"
        title={
          <>
            Pick a date that is <span className="text-gold-gradient italic">free</span>
          </>
        }
        description="Maroon dates are already booked. Choose a free date and it will be filled in the enquiry form below."
      />

      <Reveal className="mx-auto mt-10 w-full max-w-3xl px-5 sm:px-8">
        <div className="overflow-hidden rounded-3xl border border-line bg-cream/40 shadow-[0_20px_60px_-45px_rgba(60,10,21,0.55)]">
          <div className="flex items-center justify-between border-b border-line bg-ivory/60 px-5 py-4">
            <button
              onClick={() => setView((v) => shiftMonth(v.year, v.month, -1))}
              disabled={isThisMonth}
              className="rounded-full border border-line p-2 text-maroon transition hover:border-gold disabled:opacity-30"
              aria-label="Previous month"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <p className="font-display text-lg text-maroon-dark sm:text-xl">{monthLabel(view.year, view.month)}</p>
            <button
              onClick={() => setView((v) => shiftMonth(v.year, v.month, 1))}
              className="rounded-full border border-line p-2 text-maroon transition hover:border-gold"
              aria-label="Next month"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="p-4 sm:p-6">
            <div className="grid grid-cols-7 gap-1 text-center">
              {WEEK.map((d, i) => (
                <span key={i} className="pb-2 text-[10px] tracking-[0.15em] text-muted uppercase">
                  {d}
                </span>
              ))}
              {cells.map((date, i) => {
                if (!date) return <span key={`b${i}`} />
                const isPast = date < today
                const isBooked = booked.includes(date)
                const isSelected = selected === date
                const isToday = date === today

                return (
                  <button
                    key={date}
                    disabled={isPast || isBooked}
                    onClick={() => onSelect(date)}
                    className={cx(
                      'relative flex aspect-square items-center justify-center rounded-lg text-[12.5px] transition duration-200 sm:text-[13.5px]',
                      isPast && 'cursor-not-allowed text-muted/35',
                      isBooked && 'cursor-not-allowed bg-maroon/85 text-ivory/80 line-through',
                      !isPast && !isBooked && 'text-ink hover:bg-gold/25',
                      isSelected && !isBooked && 'bg-gold text-maroon-dark shadow-[0_6px_16px_-8px_rgba(193,154,62,0.9)]',
                      isToday && !isSelected && 'ring-1 ring-inset ring-maroon/30',
                    )}
                    aria-label={`${formatLong(date)}${isBooked ? ', booked' : isPast ? ', past' : ', free'}`}
                  >
                    {Number(date.slice(-2))}
                  </button>
                )
              })}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
              <div className="flex flex-wrap items-center gap-4 text-[10.5px] text-muted">
                <span className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded bg-maroon/85" /> Booked
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded border border-line bg-ivory" /> Free
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded bg-gold" /> Your pick
                </span>
              </div>
              <p className="text-[11px] text-muted">
                {selected ? `Picked: ${formatLong(selected)}` : 'No date picked yet'}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-col items-center justify-between gap-3 rounded-2xl border border-gold/30 bg-maroon-dark/95 px-5 py-4 sm:flex-row">
          <p className="text-center text-[12px] text-ivory/75 sm:text-left">
            Not sure about the date? Ask the owner on WhatsApp.
          </p>
          <Button
            href={`https://wa.me/91${site.contact.whatsapp.replace(/\D/g, '').slice(-10)}?text=${encodeURIComponent(
              `Namaskaram! I want to check a date at ${site.brand.name}.`,
            )}`}
            target="_blank"
            size="sm"
          >
            Ask on WhatsApp
          </Button>
        </div>
      </Reveal>
    </section>
  )
}
