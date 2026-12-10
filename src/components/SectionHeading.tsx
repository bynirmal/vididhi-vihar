import type { ReactNode } from 'react'

import { cx } from '../lib/cx'
import { Reveal } from './Reveal'

// Shared section heading: small gold eyebrow, serif title, muted intro.
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  tone = 'light',
  className,
}: {
  eyebrow?: string
  title: ReactNode
  description?: string
  align?: 'center' | 'left'
  tone?: 'light' | 'dark'
  className?: string
}) {
  return (
    <Reveal className={cx('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && (
        <p
          className={cx(
            'mb-4 flex items-center gap-3 text-[11px] font-medium tracking-[0.25em] uppercase',
            tone === 'dark' ? 'text-gold-light' : 'text-gold-dark',
            align === 'center' && 'justify-center',
          )}
        >
          <span className="h-px w-8 bg-current opacity-60" />
          {eyebrow}
          {align === 'center' && <span className="h-px w-8 bg-current opacity-60" />}
        </p>
      )}
      <h2
        className={cx(
          'text-balance font-display text-[30px] leading-[1.15] sm:text-[40px]',
          tone === 'dark' ? 'text-ivory' : 'text-maroon-dark',
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cx(
            'mt-4 text-pretty text-[15px] leading-relaxed sm:text-base',
            tone === 'dark' ? 'text-ivory/70' : 'text-muted',
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  )
}
