import { motion } from 'motion/react'
import { CalendarDays, CheckCircle2, Loader2, Phone, Send, User, Users } from 'lucide-react'
import { useEffect, useState } from 'react'
import type * as React from 'react'

import type { SiteContent } from '../content'
import { Button } from '../components/Button'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { addEnquiry } from '../lib/store'
import { formatLong } from '../lib/dates'
import { telLink, waLink } from '../lib/links'

type Form = {
  name: string
  phone: string
  occasion: string
  date: string
  guests: string
  message: string
}

export function Enquiry({
  site,
  date,
  onDate,
}: {
  site: SiteContent
  date: string
  onDate: (date: string) => void
}) {
  const [form, setForm] = useState<Form>({
    name: '',
    phone: '',
    occasion: 'Wedding',
    date,
    guests: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [error, setError] = useState('')
  const [waHref, setWaHref] = useState('')

  // Keep the form date in step with the calendar above.
  const dateValue = form.date || date
  useEffect(() => {
    if (date) setForm((f) => (f.date === date ? f : { ...f, date }))
  }, [date])

  const set = (key: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }))
    if (key === 'date') onDate(e.target.value)
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (form.name.trim().length < 2) return setError('Please enter your name.')
    if (!/^\d{10}$/.test(form.phone.replace(/\D/g, '').slice(-10))) return setError('Please enter a 10 digit phone number.')

    setStatus('sending')
    const message = [
      `Namaskaram! I want to book ${site.brand.name}.`,
      '',
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Occasion: ${form.occasion}`,
      form.date ? `Date: ${formatLong(form.date)}` : '',
      form.guests ? `Guests: ${form.guests}` : '',
      form.message ? `Message: ${form.message}` : '',
    ]
      .filter(Boolean)
      .join('\n')

    const href = waLink(site.contact.whatsapp, message)
    setWaHref(href)

    const err = await addEnquiry({
      name: form.name,
      phone: form.phone,
      occasion: form.occasion,
      date: form.date,
      guests: form.guests,
      message: form.message,
    })
    setStatus('sent')
    if (err) setError('The enquiry was not saved, but you can still send it on WhatsApp.')
    window.open(href, '_blank', 'noopener,noreferrer')
  }

  const field =
    'w-full rounded-xl border border-line bg-ivory px-4 py-3 text-[13px] text-ink placeholder:text-muted/60 transition focus:border-gold focus:outline-none'
  const label = 'mb-1.5 block text-[10.5px] tracking-[0.18em] text-muted uppercase'

  return (
    <section id="enquiry" className="relative overflow-hidden bg-cream py-20 sm:py-28">
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-gold/15 blur-3xl" />

      <div className="mx-auto grid w-full max-w-[1100px] gap-10 px-5 sm:px-8 lg:grid-cols-[0.85fr_1fr] lg:gap-14">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Booking & enquiry"
            title={
              <>
                Tell us about <span className="text-gold-gradient italic">your day</span>
              </>
            }
            description="Fill the form and press send. Your enquiry is saved for the owner and a WhatsApp message opens with all the details."
          />

          <div className="mt-8 space-y-3">
            <a
              href={telLink(site.contact.phone)}
              className="group flex items-center gap-4 rounded-2xl border border-line bg-ivory p-4 transition hover:border-gold"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-maroon text-gold-light">
                <Phone className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-[10px] tracking-[0.2em] text-muted uppercase">Call the owner</span>
                <span className="block text-[14px] text-maroon-dark">{site.contact.phone}</span>
              </span>
            </a>
            <div className="rounded-2xl border border-gold/30 bg-gold/10 p-4 text-[12px] leading-relaxed text-maroon-dark">
              <strong className="font-medium">Visit before you book.</strong> Come and see the hall and rooms any
              day. Someone is on site from morning to night.
            </div>
          </div>
        </div>

        <Reveal>
          <div className="rounded-3xl border border-line bg-ivory p-5 shadow-[0_24px_70px_-50px_rgba(60,10,21,0.6)] sm:p-7">
            {status === 'sent' ? (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="py-6 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-gold" />
                <h3 className="mt-4 font-display text-2xl text-maroon-dark">Thank you, {form.name.split(' ')[0]}!</h3>
                <p className="mt-2 text-[13px] text-muted">
                  Your enquiry is saved. WhatsApp should open with your message. If it did not open, use the button
                  below.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                  <Button href={waHref} target="_blank">
                    <Send className="h-4 w-4" /> Open WhatsApp
                  </Button>
                  <Button
                    variant="cream"
                    onClick={() => {
                      setStatus('idle')
                      setForm({ name: '', phone: '', occasion: 'Wedding', date: '', guests: '', message: '' })
                    }}
                  >
                    Send another
                  </Button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={submit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className={label} htmlFor="name">
                      Your name
                    </label>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted/50" />
                      <input
                        id="name"
                        value={form.name}
                        onChange={set('name')}
                        placeholder="Full name"
                        className={`${field} pl-9`}
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className={label} htmlFor="phone">
                      Phone number
                    </label>
                    <div className="relative">
                      <Phone className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted/50" />
                      <input
                        id="phone"
                        value={form.phone}
                        onChange={set('phone')}
                        placeholder="10 digit number"
                        inputMode="numeric"
                        className={`${field} pl-9`}
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className={label} htmlFor="occasion">
                      Occasion
                    </label>
                    <select id="occasion" value={form.occasion} onChange={set('occasion')} className={field}>
                      {site.occasions.map((o) => (
                        <option key={o.title}>{o.title}</option>
                      ))}
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className={label} htmlFor="date">
                      Date
                    </label>
                    <div className="relative">
                      <CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted/50" />
                      <input
                        id="date"
                        type="date"
                        value={dateValue}
                        onChange={set('date')}
                        className={`${field} pl-9`}
                        min={new Date().toISOString().slice(0, 10)}
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className={label} htmlFor="guests">
                    Number of guests
                  </label>
                  <div className="relative">
                    <Users className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted/50" />
                    <input
                      id="guests"
                      value={form.guests}
                      onChange={set('guests')}
                      placeholder="About 150"
                      inputMode="numeric"
                      className={`${field} pl-9`}
                    />
                  </div>
                </div>

                <div>
                  <label className={label} htmlFor="message">
                    Message
                  </label>
                  <textarea
                    id="message"
                    value={form.message}
                    onChange={set('message')}
                    rows={3}
                    placeholder="Tell us what you plan, and anything you need."
                    className={`${field} resize-none`}
                  />
                </div>

                {error && <p className="text-[12px] text-red-700">{error}</p>}

                <Button type="submit" className="w-full" size="lg" disabled={status === 'sending'}>
                  {status === 'sending' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Sending
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" /> Send on WhatsApp
                    </>
                  )}
                </Button>
                <p className="text-center text-[10.5px] text-muted">
                  Your details are saved for the owner only. Further talk happens on WhatsApp.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
