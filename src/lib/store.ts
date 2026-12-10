import {
  defaultContent,
  defaultGallery,
  type GalleryPhoto,
  type SiteContent,
} from '../content'
import { supabase } from './supabase'

// One data layer for the site and the admin panel. If Supabase is configured
// it is used; otherwise the same calls read and write localStorage so the site
// works on a fresh clone with no keys.

export type Enquiry = {
  id: string
  name: string
  phone: string
  occasion: string
  date: string
  guests: string
  message: string
  createdAt: string
}

export type Booking = { date: string; status: 'booked' | 'free' }

const KEY = 'vv.'
const BUCKET = 'gallery'

function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(KEY + key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function writeLocal(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(KEY + key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

function mergeContent(patch: Partial<SiteContent>): SiteContent {
  const base = defaultContent
  return {
    brand: { ...base.brand, ...patch.brand },
    contact: { ...base.contact, ...patch.contact },
    hero: { ...base.hero, ...patch.hero },
    about: { ...base.about, ...patch.about },
    occasions: patch.occasions?.length ? patch.occasions : base.occasions,
    facilities: patch.facilities?.length ? patch.facilities : base.facilities,
    pricing: { ...base.pricing, ...patch.pricing },
    testimonials: patch.testimonials?.length ? patch.testimonials : base.testimonials,
  }
}

export async function loadContent(): Promise<SiteContent> {
  if (supabase) {
    const { data } = await supabase.from('content').select('data').eq('id', 1).maybeSingle()
    const patch = (data as { data?: Partial<SiteContent> } | null)?.data
    if (patch) return mergeContent(patch)
    return defaultContent
  }
  return mergeContent(readLocal<Partial<SiteContent>>('content', {}))
}

export async function saveContent(next: SiteContent): Promise<string | null> {
  if (supabase) {
    const { error } = await supabase.from('content').upsert({ id: 1, data: next })
    return error?.message ?? null
  }
  return writeLocal('content', next) ? null : 'The browser storage is full.'
}

export async function loadGallery(): Promise<GalleryPhoto[]> {
  if (supabase) {
    const { data } = await supabase
      .from('gallery')
      .select('id, url, category, caption, created_at')
      .order('created_at', { ascending: true })
    const rows = data as
      | Array<{ id: string; url: string; category: string; caption: string | null }>
      | null
    if (rows && rows.length > 0) {
      return rows.map((r) => ({ id: r.id, url: r.url, category: r.category, caption: r.caption ?? '' }))
    }
    // A cleared gallery must stay empty, not fall back to the built-in photos.
    return readLocal<boolean>('gallerySeeded', false) ? [] : defaultGallery
  }
  return readLocal<GalleryPhoto[] | null>('gallery', null) ?? defaultGallery
}

// The first load of the panel copies the built-in photos into the database,
// so the owner can edit or delete them like any other photo. Only a signed-in
// owner may write, so a failed insert is ignored.
export async function seedGalleryIfEmpty(): Promise<void> {
  if (!supabase) return
  const { count } = await supabase.from('gallery').select('id', { count: 'exact', head: true })
  if (count) return
  await supabase.from('gallery').insert(
    defaultGallery.map((p) => ({
      // Absolute URL, so the same row works from any hosted copy of the site.
      url: new URL(p.url, window.location.origin).toString(),
      category: p.category,
      caption: p.caption,
    })),
  )
  writeLocal('gallerySeeded', true)
}

export async function updatePhoto(photo: GalleryPhoto): Promise<string | null> {
  if (supabase) {
    const { error } = await supabase
      .from('gallery')
      .update({ category: photo.category, caption: photo.caption })
      .eq('id', photo.id)
    return error?.message ?? null
  }
  const current = readLocal<GalleryPhoto[] | null>('gallery', null) ?? defaultGallery
  writeLocal(
    'gallery',
    current.map((p) =>
      p.id === photo.id ? { ...p, category: photo.category, caption: photo.caption } : p,
    ),
  )
  return null
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(new Error('Could not read the file.'))
    reader.readAsDataURL(file)
  })
}

export async function addPhoto(
  file: File,
  category: string,
  caption: string,
): Promise<{ photo?: GalleryPhoto; error?: string }> {
  if (supabase) {
    const safe = file.name.replace(/[^a-zA-Z0-9._-]/g, '-')
    const path = `${Date.now()}-${safe}`
    const upload = await supabase.storage.from(BUCKET).upload(path, file, {
      cacheControl: '31536000',
      upsert: false,
    })
    if (upload.error) return { error: upload.error.message }
    const { data: pub } = supabase.storage.from(BUCKET).getPublicUrl(path)
    const { data, error } = await supabase
      .from('gallery')
      .insert({ url: pub.publicUrl, category, caption })
      .select('id, url, category, caption')
      .single()
    if (error) return { error: error.message }
    const row = data as { id: string; url: string; category: string; caption: string | null }
    return { photo: { id: row.id, url: row.url, category: row.category, caption: row.caption ?? '' } }
  }

  const url = await fileToDataUrl(file)
  const current = readLocal<GalleryPhoto[] | null>('gallery', null) ?? defaultGallery
  const photo: GalleryPhoto = { id: `local-${Date.now()}`, url, category, caption }
  const next = [...current, photo]
  if (!writeLocal('gallery', next)) {
    return { error: 'The browser storage is full. Set up Supabase to upload more photos.' }
  }
  return { photo }
}

export async function deletePhoto(photo: GalleryPhoto): Promise<string | null> {
  if (supabase) {
    const marker = `/object/public/${BUCKET}/`
    const at = photo.url.indexOf(marker)
    if (at >= 0) {
      await supabase.storage.from(BUCKET).remove([decodeURIComponent(photo.url.slice(at + marker.length))])
    }
    const { error } = await supabase.from('gallery').delete().eq('id', photo.id)
    return error?.message ?? null
  }
  const current = readLocal<GalleryPhoto[] | null>('gallery', null) ?? defaultGallery
  writeLocal('gallery', current.filter((p) => p.id !== photo.id))
  return null
}

export async function loadBookings(): Promise<Booking[]> {
  if (supabase) {
    const { data } = await supabase.from('bookings').select('date, status')
    return (data as Booking[] | null) ?? []
  }
  return readLocal<Booking[]>('bookings', [])
}

export async function setBooking(date: string, status: 'booked' | 'free'): Promise<string | null> {
  if (supabase) {
    if (status === 'free') {
      const { error } = await supabase.from('bookings').delete().eq('date', date)
      return error?.message ?? null
    }
    const { error } = await supabase.from('bookings').upsert({ date, status })
    return error?.message ?? null
  }
  const current = readLocal<Booking[]>('bookings', [])
  const next =
    status === 'free'
      ? current.filter((b) => b.date !== date)
      : [...current.filter((b) => b.date !== date), { date, status: 'booked' as const }]
  writeLocal('bookings', next)
  return null
}

export async function loadEnquiries(): Promise<Enquiry[]> {
  if (supabase) {
    const { data } = await supabase.from('enquiries').select('*').order('created_at', { ascending: false })
    const rows = data as
      | Array<{
          id: string
          name: string
          phone: string
          occasion: string
          date: string | null
          guests: string | null
          message: string | null
          created_at: string
        }>
      | null
    return (rows ?? []).map((r) => ({
      id: r.id,
      name: r.name,
      phone: r.phone,
      occasion: r.occasion,
      date: r.date ?? '',
      guests: r.guests ?? '',
      message: r.message ?? '',
      createdAt: r.created_at,
    }))
  }
  return readLocal<Enquiry[]>('enquiries', [])
}

export async function addEnquiry(input: Omit<Enquiry, 'id' | 'createdAt'>): Promise<string | null> {
  const createdAt = new Date().toISOString()
  if (supabase) {
    const { error } = await supabase.from('enquiries').insert({
      name: input.name,
      phone: input.phone,
      occasion: input.occasion,
      date: input.date || null,
      guests: input.guests,
      message: input.message,
    })
    return error?.message ?? null
  }
  const current = readLocal<Enquiry[]>('enquiries', [])
  const saved: Enquiry = { ...input, id: `local-${Date.now()}`, createdAt }
  writeLocal('enquiries', [saved, ...current])
  return null
}

export async function deleteEnquiry(id: string): Promise<string | null> {
  if (supabase) {
    const { error } = await supabase.from('enquiries').delete().eq('id', id)
    return error?.message ?? null
  }
  const current = readLocal<Enquiry[]>('enquiries', [])
  writeLocal('enquiries', current.filter((e) => e.id !== id))
  return null
}

// --- Admin login -----------------------------------------------------------

const ADMIN_KEY = 'vv.admin'

export async function isAdmin(): Promise<boolean> {
  if (supabase) {
    const { data } = await supabase.auth.getSession()
    return Boolean(data.session)
  }
  return sessionStorage.getItem(ADMIN_KEY) === '1'
}

export async function signIn(email: string, password: string): Promise<string | null> {
  if (supabase) {
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
    return error?.message ?? null
  }
  const expected = (import.meta.env.VITE_ADMIN_PASSCODE as string | undefined)?.trim() || 'vididhi2026'
  if (password.trim() !== expected) return 'Wrong password. Try again.'
  sessionStorage.setItem(ADMIN_KEY, '1')
  return null
}

export async function signOut(): Promise<void> {
  if (supabase) {
    await supabase.auth.signOut()
    return
  }
  sessionStorage.removeItem(ADMIN_KEY)
}
