import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

type Variant = 'gold' | 'maroon' | 'outline' | 'cream'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full text-[13px] font-medium tracking-wide transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60'

const variants: Record<Variant, string> = {
  gold: 'bg-gold text-maroon-dark shadow-[0_10px_30px_-12px_rgba(193,154,62,0.9)] hover:bg-gold-light hover:shadow-[0_14px_34px_-10px_rgba(193,154,62,0.85)]',
  maroon: 'bg-maroon text-ivory hover:bg-maroon-dark',
  outline:
    'border border-ivory/40 text-ivory hover:border-gold hover:bg-ivory/10 hover:text-gold-light',
  cream: 'border border-line bg-ivory text-maroon hover:border-gold hover:bg-cream',
}

export function Button({
  children,
  href,
  onClick,
  variant = 'gold',
  size = 'md',
  className,
  type = 'button',
  target,
  disabled,
}: {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: Variant
  size?: 'sm' | 'md' | 'lg'
  className?: string
  type?: 'button' | 'submit'
  target?: string
  disabled?: boolean
}) {
  const sizes = {
    sm: 'px-4 py-2',
    md: 'px-5 py-2.5 sm:px-6 sm:py-3',
    lg: 'px-6 py-3.5 text-sm',
  }
  const styles = cx(base, variants[variant], sizes[size], className)

  if (href) {
    return (
      <a
        href={href}
        className={styles}
        target={target}
        rel={target === '_blank' ? 'noopener noreferrer' : undefined}
        onClick={onClick}
      >
        {children}
      </a>
    )
  }

  return (
    <button type={type} onClick={onClick} className={styles} disabled={disabled}>
      {children}
    </button>
  )
}
