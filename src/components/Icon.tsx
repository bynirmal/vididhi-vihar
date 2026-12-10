import {
  BedDouble,
  Building2,
  Cake,
  Car,
  ChefHat,
  Flower2,
  Heart,
  Sparkles,
  Trees,
  Users,
  Zap,
  type LucideIcon,
} from 'lucide-react'

const icons: Record<string, LucideIcon> = {
  hall: Building2,
  bed: BedDouble,
  users: Users,
  car: Car,
  kitchen: ChefHat,
  bolt: Zap,
  flower: Flower2,
  leaf: Trees,
  rings: Sparkles,
  cake: Cake,
  heart: Heart,
  sparkles: Sparkles,
}

// Content stores an icon name so it can live in the database as plain text.
export function Icon({ name, className }: { name: string; className?: string }) {
  const Cmp = icons[name] ?? Sparkles
  return <Cmp className={className} aria-hidden="true" strokeWidth={1.4} />
}
