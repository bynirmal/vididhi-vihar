import { asset } from './lib/asset'

const img = (name: string) => asset('/images/' + name)

// All editable copy lives here. The admin panel saves overrides to Supabase
// (or to localStorage when Supabase is not set up yet), so this file is the
// set of defaults and the shape of the data.

export type Slide = { src: string; alt: string }

export type Highlight = { title: string; text: string }

export type Occasion = {
  title: string
  text: string
  icon: string
  image: string
}

export type Facility = {
  title: string
  text: string
  icon: string
  count: number
  suffix?: string
  label: string
}

export type PriceCard = {
  id: string
  title: string
  price: string
  unit: string
  features: string[]
  popular?: boolean
}

export type Testimonial = {
  id: string
  name: string
  occasion: string
  quote: string
  rating: number
}

export type GalleryPhoto = {
  id: string
  url: string
  category: string
  caption: string
}

export type SiteContent = {
  brand: { name: string; tagline: string; initials: string }
  contact: {
    owner: string
    phone: string
    whatsapp: string
    email: string
    address: string
    landmark: string
    hours: string
    mapsLink: string
    instagram: string
    facebook: string
    youtube: string
  }
  hero: {
    tagline: string
    subtitle: string
    slides: Slide[]
  }
  about: {
    title: string
    intro: string
    story: string[]
    highlights: Highlight[]
  }
  occasions: Occasion[]
  facilities: Facility[]
  pricing: {
    note: string
    cards: PriceCard[]
  }
  testimonials: Testimonial[]
}

export const GALLERY_CATEGORIES = ['All', 'Hall', 'Wedding', 'Engagement', 'Rooms', 'Exterior']

export const defaultContent: SiteContent = {
  brand: {
    name: 'Vididhi Vihar',
    tagline: 'Guest House & Function Hall',
    initials: 'VV',
  },
  contact: {
    owner: 'R Srinivasa Rao',
    phone: '7013822626',
    whatsapp: '7013822626',
    email: 'vasureddipalli85@gmail.com',
    address: 'Near Collector Office, Dandu Maremma Temple Road, Vizianagaram, Andhra Pradesh 535003',
    landmark: 'Near the Collector Office, Vizianagaram',
    hours: 'Open daily, 8:00 AM to 9:00 PM',
    mapsLink: 'https://maps.app.goo.gl/RYCpA9D4nKuPMbXL7',
    instagram: '',
    facebook: '',
    youtube: '',
  },
  hero: {
    tagline: 'Your Perfect Venue for Every Celebration',
    subtitle:
      'A warm, budget-friendly guest house and function hall in Vizianagaram. Book us for weddings, birthdays, engagements, receptions and family functions.',
    slides: [
      { src: img('hero-1.jpg'), alt: 'Function hall decorated with marigold flowers and gold drapes' },
      { src: img('hero-2.jpg'), alt: 'Reception hall with round tables and warm chandelier light' },
      { src: img('exterior.jpg'), alt: 'Vididhi Vihar guest house entrance in the evening' },
    ],
  },
  about: {
    title: 'A family venue, run with care',
    intro:
      'Vididhi Vihar is a simple, tidy guest house and function hall near the Collector Office in Vizianagaram. Your family gets the whole venue for the day, so the celebration is yours alone.',
    story: [
      'We are a family-run venue. When you book Vididhi Vihar, you speak to the owner directly. No agents, no hidden charges.',
      'The hall holds a wedding, a reception or a birthday party with ease. Two air conditioned rooms with furniture give the family a place to rest and get ready.',
      'We keep the rent friendly. Decoration, catering and the order of the day stay in your hands, and we help you plan.',
    ],
    highlights: [
      { title: 'One booking, whole venue', text: 'The hall, rooms and parking are yours for the day. No other function runs at the same time.' },
      { title: 'Friendly rent', text: 'Prices change with the occasion and the number of days. Ask for a quote and we will keep it fair.' },
      { title: 'Bring your own caterer', text: 'Use our kitchen or bring your own catering team. Decoration is allowed too.' },
      { title: 'Family run', text: 'One family looks after the venue. You always have someone to call.' },
    ],
  },
  occasions: [
    {
      title: 'Wedding',
      text: 'A full-day hall for the muhurtham, lunch and the evening gathering.',
      icon: 'rings',
      image: img('hero-1.jpg'),
    },
    {
      title: 'Birthday Party',
      text: 'Room for the cake table, games and a happy crowd of family and friends.',
      icon: 'cake',
      image: img('hall.jpg'),
    },
    {
      title: 'Engagement',
      text: 'A decorated stage, soft light and space for the ring ceremony.',
      icon: 'heart',
      image: img('mandap.jpg'),
    },
    {
      title: 'Reception',
      text: 'Round tables, a wide stage and easy parking for evening guests.',
      icon: 'sparkles',
      image: img('hero-2.jpg'),
    },
    {
      title: 'Family Functions',
      text: 'Cradle ceremony, house warming, get-together or a prayer meet.',
      icon: 'users',
      image: img('exterior.jpg'),
    },
  ],
  facilities: [
    { title: 'Function hall', text: 'One large hall with a stage and tiled floor.', icon: 'hall', count: 1, label: 'Hall' },
    { title: 'Air conditioned rooms', text: 'Two AC rooms with furniture for the family.', icon: 'bed', count: 2, label: 'AC rooms' },
    { title: 'Guest capacity', text: 'Seating for a medium-sized gathering.', icon: 'users', count: 300, suffix: '+', label: 'Guests' },
    { title: 'Car parking', text: 'Space in front of the venue for cars and bikes.', icon: 'car', count: 40, label: 'Vehicles' },
    { title: 'Kitchen', text: 'A cooking area for your caterer or family.', icon: 'kitchen', count: 1, label: 'Kitchen' },
    { title: 'Power backup', text: 'Lights and fans keep running during a power cut.', icon: 'bolt', count: 1, label: 'Backup' },
    { title: 'Decoration allowed', text: 'Bring your own decorator or ask us for a contact.', icon: 'flower', count: 1, label: 'Free to decorate' },
    { title: 'Open lawn', text: 'An open area at the front for guests and small events.', icon: 'leaf', count: 1, label: 'Lawn' },
  ],
  pricing: {
    note: 'The final rent depends on the occasion, the number of guests and the days you need. Call us and we will give you a clear, budget-friendly quote. These are starting prices.',
    cards: [
      {
        id: 'hall',
        title: 'Hall - Full Day',
        price: '15,000',
        unit: 'per day',
        features: ['Hall for 12 hours', 'Chairs and tables', 'Power backup', 'Parking for your guests'],
        popular: true,
      },
      {
        id: 'room',
        title: 'AC Room',
        price: '1,500',
        unit: 'per night',
        features: ['Air conditioned', 'Bed and furniture', 'Attached bathroom', 'Extra mattress on request'],
      },
      {
        id: 'package',
        title: 'Wedding Package',
        price: '35,000',
        unit: 'for 2 days',
        features: ['Hall for two days', 'Both AC rooms', 'Kitchen for your caterer', 'Time for decoration'],
      },
    ],
  },
  testimonials: [
    {
      id: 't1',
      name: 'S. Lakshmi',
      occasion: 'Engagement, 2025',
      quote:
        'We booked the hall for my daughter\u2019s engagement. The owner helped us with the seating and the stage. The rent was within our budget and the rooms were clean.',
      rating: 5,
    },
    {
      id: 't2',
      name: 'K. Ramesh',
      occasion: 'Birthday party, 2025',
      quote:
        'We had my son\u2019s first birthday here. Plenty of parking, and the power backup helped when the lights went out. Good place for a family function.',
      rating: 5,
    },
    {
      id: 't3',
      name: 'P. Anitha',
      occasion: 'Family function, 2024',
      quote:
        'The hall is easy to find, right near the Collector Office. We decorated it our own way and nobody stopped us. We will come back for the next function.',
      rating: 5,
    },
  ],
}

// Default photos. Replace them in /admin or send better photos of the venue.
// room-1.jpg is the owner's own photo, turned upright.
export const defaultGallery: GalleryPhoto[] = [
  { id: 'g1', url: img('hero-1.jpg'), category: 'Wedding', caption: 'Hall dressed for a wedding' },
  { id: 'g2', url: img('room-1.jpg'), category: 'Rooms', caption: 'Air conditioned room with bedding and storage' },
  { id: 'g3', url: img('mandap.jpg'), category: 'Engagement', caption: 'Engagement stage' },
  { id: 'g4', url: img('hero-2.jpg'), category: 'Hall', caption: 'Reception seating' },
  { id: 'g5', url: img('exterior.jpg'), category: 'Exterior', caption: 'Evening entrance' },
  { id: 'g6', url: img('room.jpg'), category: 'Rooms', caption: 'Furnished room' },
  { id: 'g7', url: img('hall.jpg'), category: 'Hall', caption: 'Hall with stage' },
  { id: 'g8', url: img('hall.jpg'), category: 'Wedding', caption: 'Chairs ready for guests' },
  { id: 'g9', url: img('exterior.jpg'), category: 'Exterior', caption: 'Front lawn and parking' },
  { id: 'g10', url: img('hero-2.jpg'), category: 'Wedding', caption: 'Dining and reception' },
]
