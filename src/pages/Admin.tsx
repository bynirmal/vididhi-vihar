import { motion } from 'motion/react'
import {
  ArrowLeft,
  CalendarDays,
  Camera,
  Inbox,
  Loader2,
  LogOut,
  Pencil,
  Plus,
  Save,
  Settings2,
  Trash2,
  Upload,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import type * as React from 'react'

import {
  defaultContent,
  GALLERY_CATEGORIES,
  type GalleryPhoto,
  type PriceCard,
  type SiteContent,
  type Testimonial,
} from '../content'
import { Container } from '../components/Container'
import { Button } from '../components/Button'
import { cx } from '../lib/cx'
import {
  formatLong,
  monthCells,
  monthLabel,
  shiftMonth,
  todayISO,
} from '../lib/dates'
import { waLink } from '../lib/links'
import { supabaseConfigured } from '../lib/supabase'
import {
  addPhoto,
  deleteEnquiry,
  deletePhoto,
  isAdmin,
  loadBookings,
  loadContent,
  loadEnquiries,
  loadGallery,
  saveContent,
  seedGalleryIfEmpty,
  setBooking,
  signIn,
  signOut,
  updatePhoto,
  type Enquiry,
} from '../lib/store'

type Tab = 'details' | 'prices' | 'reviews' | 'gallery' | 'dates' | 'enquiries'

const tabs: Array<{ id: Tab; label: string; icon: typeof Settings2 }> = [
  { id: 'details', label: 'Details', icon: Settings2 },
  { id: 'prices', label: 'Prices', icon: Save },
  { id: 'reviews', label: 'Reviews', icon: Save },
  { id: 'gallery', label: 'Photos', icon: Camera },
  { id: 'dates', label: 'Booked dates', icon: CalendarDays },
  { id: 'enquiries', label: 'Enquiries', icon: Inbox },
]

const input =
  'w-full rounded-xl border border-line bg-ivory px-3.5 py-2.5 text-[13px] text-ink transition focus:border-gold focus:outline-none'
const label = 'mb-1.5 block text-[10px] tracking-[0.18em] text-muted uppercase'

export function Admin() {
  const [authed, setAuthed] = useState<boolean | null>(null)

  useEffect(() => {
    isAdmin().then(setAuthed)
  }, [])

  if (authed === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ivory">
        <Loader2 className="h-6 w-6 animate-spin text-gold" />
      </div>
    )
  }

  if (!authed) return <Login onDone={() => setAuthed(true)} />
  return <Dashboard onExit={() => setAuthed(false)} />
}

function Login({ onDone }: { onDone: () => void }) {
  const [email, setEmail] = useState('vasureddipalli85@gmail.com')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    const err = await signIn(email, password)
    setBusy(false)
    if (err) setError(err)
    else onDone()
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-maroon-dark px-5 py-12">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,#7a2133_0%,#3c0a15_60%,#2a0610_100%)]" />
      <div className="relative w-full max-w-sm rounded-3xl border border-gold/25 bg-ivory/98 p-7 shadow-2xl">
        <div className="mb-6 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 font-display text-gold-dark">
            VV
          </span>
          <h1 className="mt-4 font-display text-2xl text-maroon-dark">Owner login</h1>
          <p className="mt-1 text-[11.5px] text-muted">Manage photos, prices and enquiries.</p>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className={label} htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={input}
              autoComplete="username"
              required
            />
          </div>
          <div>
            <label className={label} htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={input}
              autoComplete="current-password"
              required
            />
          </div>
          {error && <p className="text-[12px] text-red-700">{error}</p>}
          <Button type="submit" className="w-full" size="lg" disabled={busy}>
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Sign in'}
          </Button>
        </form>

        {!supabaseConfigured && (
          <p className="mt-5 rounded-xl bg-cream p-3 text-[11px] leading-relaxed text-muted">
            Supabase is not connected yet. This demo login accepts any email and the passcode{' '}
            <strong className="text-maroon">vididhi2026</strong>. Changes stay in this browser.
          </p>
        )}

        <a href={import.meta.env.BASE_URL} className="mt-5 flex items-center justify-center gap-1.5 text-[11.5px] text-muted hover:text-maroon">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to the website
        </a>
      </div>
    </div>
  )
}

function Dashboard({ onExit }: { onExit: () => void }) {
  const [tab, setTab] = useState<Tab>('details')
  const [draft, setDraft] = useState<SiteContent>(defaultContent)
  const [photos, setPhotos] = useState<GalleryPhoto[]>([])
  const [booked, setBooked] = useState<string[]>([])
  const [enquiries, setEnquiries] = useState<Enquiry[]>([])
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    loadContent().then(setDraft)
    void seedGalleryIfEmpty().then(() => loadGallery().then(setPhotos))
    loadBookings().then((b) => setBooked(b.filter((x) => x.status === 'booked').map((x) => x.date)))
    loadEnquiries().then(setEnquiries)
  }, [])

  const flash = (text: string) => {
    setNote(text)
    window.setTimeout(() => setNote(''), 2600)
  }

  const save = async () => {
    setBusy(true)
    const err = await saveContent(draft)
    setBusy(false)
    flash(err ?? 'Saved.')
  }

  return (
    <div className="min-h-screen bg-ivory pb-16">
      <header className="sticky top-0 z-30 border-b border-line bg-ivory/95 backdrop-blur">
        <Container className="flex items-center justify-between py-3">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 font-display text-[12px] text-gold-dark">
              VV
            </span>
            <div>
              <p className="font-display text-[15px] text-maroon-dark">Vididhi Vihar</p>
              <p className="text-[9px] tracking-[0.2em] text-muted uppercase">Owner panel</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={import.meta.env.BASE_URL}
              className="hidden rounded-full border border-line px-3.5 py-2 text-[11.5px] text-muted transition hover:border-gold hover:text-maroon sm:inline-block"
            >
              View site
            </a>
            <button
              onClick={async () => {
                await signOut()
                onExit()
              }}
              className="flex items-center gap-1.5 rounded-full bg-maroon px-3.5 py-2 text-[11.5px] text-ivory transition hover:bg-maroon-dark"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign out
            </button>
          </div>
        </Container>
      </header>

      <Container className="pt-5">
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={cx(
                'flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-[12px] transition',
                tab === t.id
                  ? 'border-maroon bg-maroon text-ivory'
                  : 'border-line bg-cream/40 text-muted hover:border-gold hover:text-maroon',
              )}
            >
              <t.icon className="h-3.5 w-3.5" />
              {t.label}
            </button>
          ))}
        </div>

        {note && (
          <motion.p
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 rounded-xl border border-gold/40 bg-gold/10 px-4 py-2.5 text-[12px] text-maroon-dark"
          >
            {note}
          </motion.p>
        )}

        <div className="mt-5">
          {tab === 'details' && (
            <Card
              title="Contact and about text"
              action={
                <Button size="sm" onClick={save} disabled={busy}>
                  {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />} Save
                </Button>
              }
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Text label="Owner name" value={draft.contact.owner} onChange={(v) => patchContact(setDraft, 'owner', v)} />
                <Text label="Phone" value={draft.contact.phone} onChange={(v) => patchContact(setDraft, 'phone', v)} />
                <Text label="WhatsApp" value={draft.contact.whatsapp} onChange={(v) => patchContact(setDraft, 'whatsapp', v)} />
                <Text label="Email" value={draft.contact.email} onChange={(v) => patchContact(setDraft, 'email', v)} />
                <Text label="Visiting hours" value={draft.contact.hours} onChange={(v) => patchContact(setDraft, 'hours', v)} />
                <Text label="Google Maps link" value={draft.contact.mapsLink} onChange={(v) => patchContact(setDraft, 'mapsLink', v)} />
                <div className="sm:col-span-2">
                  <Text label="Address" value={draft.contact.address} onChange={(v) => patchContact(setDraft, 'address', v)} />
                </div>
                <div className="sm:col-span-2">
                  <Text
                    label="Short landmark line"
                    value={draft.contact.landmark}
                    onChange={(v) => patchContact(setDraft, 'landmark', v)}
                  />
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <Area
                  label="Hero subtitle"
                  value={draft.hero.subtitle}
                  onChange={(v) => setDraft((d) => ({ ...d, hero: { ...d.hero, subtitle: v } }))}
                />
                <Text
                  label="About heading"
                  value={draft.about.title}
                  onChange={(v) => setDraft((d) => ({ ...d, about: { ...d.about, title: v } }))}
                />
                <Area
                  label="About intro"
                  value={draft.about.intro}
                  onChange={(v) => setDraft((d) => ({ ...d, about: { ...d.about, intro: v } }))}
                />
                <Area
                  label="About story (one paragraph per line)"
                  rows={5}
                  value={draft.about.story.join('\n')}
                  onChange={(v) =>
                    setDraft((d) => ({ ...d, about: { ...d.about, story: v.split('\n').filter((s) => s.trim()) } }))
                  }
                />
              </div>
            </Card>
          )}

          {tab === 'prices' && (
            <Card
              title="Daily rent cards"
              action={
                <Button size="sm" onClick={save} disabled={busy}>
                  {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />} Save
                </Button>
              }
            >
              <Area
                label="Price note shown above the cards"
                value={draft.pricing.note}
                onChange={(v) => setDraft((d) => ({ ...d, pricing: { ...d.pricing, note: v } }))}
              />
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {draft.pricing.cards.map((c) => (
                  <div key={c.id} className="rounded-2xl border border-line bg-cream/40 p-4">
                    <Text label="Title" value={c.title} onChange={(v) => patchCard(setDraft, c.id, 'title', v)} />
                    <div className="mt-3 grid grid-cols-2 gap-3">
                      <Text label="Price (₹)" value={c.price} onChange={(v) => patchCard(setDraft, c.id, 'price', v)} />
                      <Text label="Unit" value={c.unit} onChange={(v) => patchCard(setDraft, c.id, 'unit', v)} />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {tab === 'reviews' && (
            <Card
              title="Testimonials"
              action={
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="cream"
                    onClick={() =>
                      setDraft((d) => ({
                        ...d,
                        testimonials: [
                          ...d.testimonials,
                          { id: `t${Date.now()}`, name: 'New guest', occasion: 'Function', quote: 'Write the review here.', rating: 5 },
                        ],
                      }))
                    }
                  >
                    <Plus className="h-3.5 w-3.5" /> Add
                  </Button>
                  <Button size="sm" onClick={save} disabled={busy}>
                    <Save className="h-3.5 w-3.5" /> Save
                  </Button>
                </div>
              }
            >
              <div className="space-y-4">
                {draft.testimonials.map((t, i) => (
                  <div key={t.id} className="rounded-2xl border border-line bg-cream/40 p-4">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <Text label="Name" value={t.name} onChange={(v) => patchTestimonial(setDraft, i, 'name', v)} />
                      <Text
                        label="Occasion and year"
                        value={t.occasion}
                        onChange={(v) => patchTestimonial(setDraft, i, 'occasion', v)}
                      />
                    </div>
                    <div className="mt-3">
                      <Area label="Review" value={t.quote} onChange={(v) => patchTestimonial(setDraft, i, 'quote', v)} />
                    </div>
                    <button
                      onClick={() =>
                        setDraft((d) => ({ ...d, testimonials: d.testimonials.filter((_, j) => j !== i) }))
                      }
                      className="mt-3 flex items-center gap-1.5 text-[11px] text-red-700 hover:underline"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Remove
                    </button>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {tab === 'gallery' && <GalleryTab photos={photos} setPhotos={setPhotos} flash={flash} />}

          {tab === 'dates' && <DatesTab booked={booked} setBooked={setBooked} flash={flash} />}

          {tab === 'enquiries' && (
            <Card title={`Enquiries (${enquiries.length})`}>
              {enquiries.length === 0 ? (
                <p className="py-8 text-center text-[12.5px] text-muted">No enquiries yet.</p>
              ) : (
                <div className="space-y-3">
                  {enquiries.map((e) => (
                    <div key={e.id} className="rounded-2xl border border-line bg-cream/40 p-4">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="font-display text-[15px] text-maroon-dark">
                            {e.name} <span className="text-[11px] font-sans text-muted">· {e.phone}</span>
                          </p>
                          <p className="mt-1 text-[11.5px] text-muted">
                            {e.occasion}
                            {e.date ? ` · ${formatLong(e.date)}` : ''}
                            {e.guests ? ` · ${e.guests} guests` : ''}
                          </p>
                          {e.message && <p className="mt-2 text-[12px] text-ink/80">{e.message}</p>}
                          <p className="mt-1 text-[10px] text-muted/70">
                            {new Date(e.createdAt).toLocaleString('en-IN')}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <a
                            href={waLink(e.phone, `Namaskaram ${e.name}, thank you for asking about Vididhi Vihar.`)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-full bg-[#25D366] px-3 py-1.5 text-[11px] text-white"
                          >
                            Reply
                          </a>
                          <button
                            onClick={async () => {
                              await deleteEnquiry(e.id)
                              setEnquiries((list) => list.filter((x) => x.id !== e.id))
                            }}
                            className="rounded-full border border-line px-2.5 py-1.5 text-muted hover:border-red-300 hover:text-red-700"
                            aria-label="Delete enquiry"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          )}
        </div>
      </Container>
    </div>
  )
}

function Card({ title, action, children }: { title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl border border-line bg-white/60 p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-lg text-maroon-dark">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  )
}

function Text({ label: text, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <span className={label}>{text}</span>
      <input value={value} onChange={(e) => onChange(e.target.value)} className={input} />
    </div>
  )
}

function Area({
  label: text,
  value,
  onChange,
  rows = 3,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  rows?: number
}) {
  return (
    <div>
      <span className={label}>{text}</span>
      <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={rows} className={cx(input, 'resize-y')} />
    </div>
  )
}

function patchContact(setDraft: React.Dispatch<React.SetStateAction<SiteContent>>, key: string, value: string) {
  setDraft((d) => ({ ...d, contact: { ...d.contact, [key]: value } }))
}

function patchCard(
  setDraft: React.Dispatch<React.SetStateAction<SiteContent>>,
  id: string,
  key: keyof PriceCard,
  value: string,
) {
  setDraft((d) => ({
    ...d,
    pricing: { ...d.pricing, cards: d.pricing.cards.map((c) => (c.id === id ? { ...c, [key]: value } : c)) },
  }))
}

function patchTestimonial(
  setDraft: React.Dispatch<React.SetStateAction<SiteContent>>,
  index: number,
  key: keyof Testimonial,
  value: string,
) {
  setDraft((d) => ({
    ...d,
    testimonials: d.testimonials.map((t, i) => (i === index ? { ...t, [key]: value } : t)),
  }))
}

function GalleryTab({
  photos,
  setPhotos,
  flash,
}: {
  photos: GalleryPhoto[]
  setPhotos: React.Dispatch<React.SetStateAction<GalleryPhoto[]>>
  flash: (text: string) => void
}) {
  const [category, setCategory] = useState('Hall')
  const [caption, setCaption] = useState('')
  const [dragging, setDragging] = useState(false)
  const [busy, setBusy] = useState(false)
  const [editing, setEditing] = useState<string | null>(null)
  const [editCategory, setEditCategory] = useState('Hall')
  const [editCaption, setEditCaption] = useState('')

  const upload = async (files: File[]) => {
    const images = files.filter((f) => f.type.startsWith('image/'))
    if (images.length === 0) return
    setBusy(true)
    for (const file of images) {
      const res = await addPhoto(file, category, caption)
      if (res.photo) setPhotos((p) => [...p, res.photo as GalleryPhoto])
      if (res.error) flash(res.error)
    }
    setBusy(false)
    flash(`${images.length} photo(s) added.`)
    setCaption('')
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[320px_1fr]">
      <Card title="Add photos">
        <div className="space-y-3">
          <div>
            <span className={label}>Category</span>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className={input}>
              {GALLERY_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <span className={label}>Caption (optional)</span>
            <input value={caption} onChange={(e) => setCaption(e.target.value)} className={input} placeholder="Hall with stage" />
          </div>

          <label
            onDragOver={(e) => {
              e.preventDefault()
              setDragging(true)
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault()
              setDragging(false)
              void upload(Array.from(e.dataTransfer.files))
            }}
            className={cx(
              'flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-4 py-10 text-center transition',
              dragging ? 'border-gold bg-gold/15' : 'border-line bg-cream/40 hover:border-gold',
            )}
          >
            {busy ? <Loader2 className="h-5 w-5 animate-spin text-gold" /> : <Upload className="h-5 w-5 text-gold" />}
            <span className="text-[12px] text-maroon-dark">Drag photos here</span>
            <span className="text-[10.5px] text-muted">or tap to choose from your phone</span>
            <input
              type="file"
              accept="image/*"
              multiple
              hidden
              onChange={(e) => {
                void upload(Array.from(e.target.files ?? []))
                e.currentTarget.value = ''
              }}
            />
          </label>
          <p className="text-[10.5px] leading-relaxed text-muted">
            Use photos under 2 MB for a fast website. Photos are compressed by your phone camera app before upload.
          </p>
        </div>
      </Card>

      <Card title={`Photos (${photos.length})`}>
        {photos.length === 0 ? (
          <p className="py-10 text-center text-[12.5px] text-muted">No photos yet.</p>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {photos.map((p) => (
              <div key={p.id} className="relative overflow-hidden rounded-xl border border-line">
                <img src={p.url} alt={p.caption} loading="lazy" className="h-28 w-full object-cover sm:h-32" />
                <span className="absolute top-2 left-2 rounded-full bg-maroon/90 px-2 py-0.5 text-[9px] tracking-wide text-ivory uppercase">
                  {p.category}
                </span>
                <div className="absolute top-2 right-2 flex gap-1">
                  <button
                    onClick={() => {
                      if (editing === p.id) {
                        setEditing(null)
                        return
                      }
                      setEditing(p.id)
                      setEditCategory(p.category)
                      setEditCaption(p.caption)
                    }}
                    className="rounded-full bg-ivory/95 p-1.5 text-maroon shadow"
                    aria-label="Edit photo"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={async () => {
                      const err = await deletePhoto(p)
                      if (err) flash(err)
                      else {
                        setPhotos((list) => list.filter((x) => x.id !== p.id))
                        if (editing === p.id) setEditing(null)
                        flash('Photo removed.')
                      }
                    }}
                    className="rounded-full bg-ivory/95 p-1.5 text-maroon shadow"
                    aria-label="Delete photo"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                {editing === p.id && (
                  <div className="space-y-1.5 border-t border-line bg-cream/60 p-2">
                    <select
                      value={editCategory}
                      onChange={(e) => setEditCategory(e.target.value)}
                      className="w-full rounded-lg border border-line bg-ivory px-2 py-1.5 text-[11.5px]"
                    >
                      {GALLERY_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                    <input
                      value={editCaption}
                      onChange={(e) => setEditCaption(e.target.value)}
                      placeholder="Caption"
                      className="w-full rounded-lg border border-line bg-ivory px-2 py-1.5 text-[11.5px]"
                    />
                    <button
                      onClick={async () => {
                        const next = { ...p, category: editCategory, caption: editCaption }
                        const err = await updatePhoto(next)
                        if (err) return flash(err)
                        setPhotos((list) => list.map((x) => (x.id === p.id ? next : x)))
                        setEditing(null)
                        flash('Photo updated.')
                      }}
                      className="w-full rounded-lg bg-maroon py-1.5 text-[11px] text-ivory"
                    >
                      Save
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}

function DatesTab({
  booked,
  setBooked,
  flash,
}: {
  booked: string[]
  setBooked: React.Dispatch<React.SetStateAction<string[]>>
  flash: (text: string) => void
}) {
  const now = new Date()
  const [view, setView] = useState({ year: now.getFullYear(), month: now.getMonth() })
  const cells = monthCells(view.year, view.month)
  const today = todayISO()

  const toggle = async (date: string) => {
    const isBooked = booked.includes(date)
    const err = await setBooking(date, isBooked ? 'free' : 'booked')
    if (err) return flash(err)
    setBooked((list) => (isBooked ? list.filter((d) => d !== date) : [...list, date]))
  }

  return (
    <Card title="Mark dates as booked">
      <p className="mb-4 text-[12px] text-muted">
        Tap a date to mark it booked. Tap again to make it free. The website calendar updates at once.
      </p>
      <div className="flex items-center justify-between">
        <button
          onClick={() => setView((v) => shiftMonth(v.year, v.month, -1))}
          className="rounded-full border border-line px-3 py-1.5 text-[12px] text-muted hover:border-gold"
        >
          ←
        </button>
        <p className="font-display text-lg text-maroon-dark">{monthLabel(view.year, view.month)}</p>
        <button
          onClick={() => setView((v) => shiftMonth(v.year, v.month, 1))}
          className="rounded-full border border-line px-3 py-1.5 text-[12px] text-muted hover:border-gold"
        >
          →
        </button>
      </div>

      <div className="mt-4 grid grid-cols-7 gap-1">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
          <span key={i} className="pb-1 text-center text-[10px] text-muted uppercase">
            {d}
          </span>
        ))}
        {cells.map((date, i) =>
          date ? (
            <button
              key={date}
              onClick={() => void toggle(date)}
              className={cx(
                'aspect-square rounded-lg text-[12.5px] transition',
                booked.includes(date)
                  ? 'bg-maroon text-ivory'
                  : 'bg-cream/60 text-ink hover:bg-gold/30',
                date === today && 'ring-1 ring-inset ring-gold',
              )}
            >
              {Number(date.slice(-2))}
            </button>
          ) : (
            <span key={`b${i}`} />
          ),
        )}
      </div>

      <p className="mt-4 text-[11.5px] text-muted">
        {booked.length} booked date{booked.length === 1 ? '' : 's'} in total.
      </p>
    </Card>
  )
}
