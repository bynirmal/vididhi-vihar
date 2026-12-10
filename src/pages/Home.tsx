import { useEffect, useState } from 'react'

import { defaultContent, defaultGallery, type GalleryPhoto, type SiteContent } from '../content'
import { FloatingActions } from '../components/FloatingActions'
import { Nav } from '../components/Nav'
import { About } from '../sections/About'
import { Availability } from '../sections/Availability'
import { Enquiry } from '../sections/Enquiry'
import { Facilities } from '../sections/Facilities'
import { Footer } from '../sections/Footer'
import { Gallery } from '../sections/Gallery'
import { Hero } from '../sections/Hero'
import { Location } from '../sections/Location'
import { Occasions } from '../sections/Occasions'
import { Pricing } from '../sections/Pricing'
import { Testimonials } from '../sections/Testimonials'
import { loadBookings, loadContent, loadGallery } from '../lib/store'

export function Home({ ready }: { ready: boolean }) {
  const [site, setSite] = useState<SiteContent>(defaultContent)
  const [photos, setPhotos] = useState<GalleryPhoto[]>(defaultGallery)
  const [booked, setBooked] = useState<string[]>([])
  const [date, setDate] = useState('')

  useEffect(() => {
    let alive = true
    loadContent().then((c) => alive && setSite(c))
    loadGallery().then((g) => alive && setPhotos(g))
    loadBookings().then((b) => alive && setBooked(b.filter((x) => x.status === 'booked').map((x) => x.date)))
    return () => {
      alive = false
    }
  }, [])

  return (
    <>
      <Nav site={site} />
      <main>
        <Hero site={site} ready={ready} />
        <About site={site} />
        <Occasions site={site} />
        <Facilities site={site} />
        <Gallery photos={photos} />
        <Pricing site={site} />
        <Availability site={site} booked={booked} selected={date} onSelect={setDate} />
        <Testimonials site={site} />
        <Enquiry site={site} date={date} onDate={setDate} />
        <Location site={site} />
      </main>
      <Footer site={site} />
      <FloatingActions site={site} />
    </>
  )
}
