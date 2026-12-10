import { motion } from 'motion/react'

// Opening screen: maroon backdrop, gold shimmer on the name, a diya and a
// floral ring, then the panel slides up to show the page. Shown once per visit.
export function Loader({ onDone }: { onDone: () => void }) {
  const skip = () => onDone()

  return (
    <motion.div
      className="fixed inset-0 z-[100] overflow-hidden bg-maroon-dark"
      initial={{ y: 0 }}
      exit={{ y: '-100%' }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      aria-label="Opening screen"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,#7a2133_0%,#3c0a15_55%,#2a0610_100%)]" />
      <div className="paper absolute inset-0" />

      {/* Gold rules top and bottom */}
      <motion.div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      />

      <div className="relative flex h-full flex-col items-center justify-center px-6">
        {/* Floral ring */}
        <motion.div
          className="pointer-events-none absolute h-[300px] w-[300px] sm:h-[380px] sm:w-[380px]"
          initial={{ opacity: 0, rotate: -30, scale: 0.85 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          transition={{ duration: 1.6, ease: 'easeOut' }}
        >
          <div className="absolute inset-0 rounded-full border border-gold/25" />
          <div className="absolute inset-6 rounded-full border border-gold/10" />
          {Array.from({ length: 12 }).map((_, i) => (
            <motion.span
              key={i}
              className="absolute left-1/2 top-1/2 block h-1.5 w-1.5 rounded-full bg-gold/70"
              style={{ transform: `rotate(${i * 30}deg) translateY(-150px)` }}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.9, 0.35] }}
              transition={{ delay: 0.4 + i * 0.07, duration: 2, repeat: Infinity, repeatType: 'reverse' }}
            />
          ))}
        </motion.div>

        {/* Diya */}
        <motion.svg
          viewBox="0 0 80 80"
          className="mb-7 h-16 w-16 sm:h-20 sm:w-20"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.8 }}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f0d79a" />
              <stop offset="100%" stopColor="#c19a3e" />
            </linearGradient>
          </defs>
          <ellipse cx="40" cy="58" rx="24" ry="7" fill="url(#gold)" />
          <path d="M16 58c0 6 11 10 24 10s24-4 24-10z" fill="#96742a" />
          <path d="M40 16c5 7 7 11 7 15a7 7 0 1 1-14 0c0-4 2-8 7-15z" fill="#e6c878" className="animate-flicker" />
          <circle cx="40" cy="32" r="3" fill="#fbf6ec" opacity="0.9" />
        </motion.svg>

        <motion.p
          className="mb-3 text-[10px] tracking-[0.42em] text-gold-light/80 uppercase"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
        >
          Guest House &amp; Function Hall
        </motion.p>

        <motion.h1
          className="animate-shimmer bg-[linear-gradient(100deg,#96742a_0%,#e6c878_25%,#fff6df_45%,#e6c878_65%,#96742a_100%)] bg-[length:200%_auto] bg-clip-text text-center font-display text-[38px] leading-tight text-transparent sm:text-[64px]"
          initial={{ opacity: 0, scale: 0.9, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          Vididhi Vihar
        </motion.h1>

        <motion.div
          className="mt-5 h-px w-24 gold-line"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1, duration: 0.9 }}
        />

        <motion.p
          className="mt-5 text-center text-[12px] tracking-[0.3em] text-ivory/50 uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          Vizianagaram
        </motion.p>
      </div>

      <button
        onClick={skip}
        className="absolute right-5 bottom-5 rounded-full border border-ivory/25 px-4 py-2 text-[11px] tracking-[0.2em] text-ivory/70 uppercase transition hover:border-gold hover:text-gold-light sm:right-8 sm:bottom-8"
      >
        Skip
      </button>

      <motion.div
        className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-maroon-dark to-transparent"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      />
    </motion.div>
  )
}
