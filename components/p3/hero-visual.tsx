'use client'

import Image from 'next/image'
import { useCallback, useState, type PointerEvent } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { useLang } from '@/lib/i18n'

// Drop your own PNG/GIF/WebP character art at this path to replace the hero image.
const HERO_SRC = '/images/p3-hero.png'

const PARTICLES = [
  { left: '12%', size: 6, dur: '7s', delay: '0s' },
  { left: '28%', size: 3, dur: '5.5s', delay: '-2s' },
  { left: '44%', size: 8, dur: '9s', delay: '-4s' },
  { left: '58%', size: 4, dur: '6s', delay: '-1s' },
  { left: '71%', size: 5, dur: '8s', delay: '-5s' },
  { left: '84%', size: 3, dur: '5s', delay: '-3s' },
  { left: '36%', size: 4, dur: '7.5s', delay: '-6s' },
  { left: '64%', size: 7, dur: '10s', delay: '-7s' },
]

const ease = [0.2, 0.9, 0.2, 1] as const

function SilhouetteFallback() {
  const { t } = useLang()
  return (
    <svg viewBox="0 0 300 400" className="size-full" role="img" aria-label={t.hero.silhouette}>
      <rect width="300" height="400" fill="var(--card)" />
      <polygon points="0,400 0,250 300,120 300,400" fill="var(--secondary)" opacity="0.18" />
      <g fill="var(--background)" stroke="var(--primary)" strokeWidth="2.5" strokeLinejoin="miter">
        <polygon points="40,400 70,300 115,270 150,290 185,270 230,300 260,400" />
        <polygon points="130,250 170,250 165,290 150,300 135,290" />
        <polygon points="108,150 192,150 196,210 175,252 150,262 125,252 104,210" />
        <polygon points="96,170 102,118 130,92 172,90 204,116 210,168 196,150 186,178 176,140 160,170 150,132 128,176 120,148 104,196" />
      </g>
      <g fill="none" stroke="var(--primary)" strokeWidth="5">
        <path d="M100 275 Q150 245 200 275" />
      </g>
      <g fill="var(--primary)">
        <rect x="88" y="262" width="18" height="30" transform="rotate(-18 97 277)" />
        <rect x="194" y="262" width="18" height="30" transform="rotate(18 203 277)" />
      </g>
      <polygon points="182,330 196,330 196,346 182,346" fill="var(--accent)" />
    </svg>
  )
}

export function HeroVisual() {
  const { t } = useLang()
  const reduceMotion = useReducedMotion()
  const [failed, setFailed] = useState(false)

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const springX = useSpring(pointerX, { stiffness: 110, damping: 18 })
  const springY = useSpring(pointerY, { stiffness: 110, damping: 18 })
  const rotateY = useTransform(springX, [-0.5, 0.5], [-9, 9])
  const rotateX = useTransform(springY, [-0.5, 0.5], [7, -7])
  const shardX = useTransform(springX, [-0.5, 0.5], [-20, 20])
  const shardY = useTransform(springY, [-0.5, 0.5], [-14, 14])
  const backShardX = useTransform(springX, [-0.5, 0.5], [14, -14])
  const artX = useTransform(springX, [-0.5, 0.5], [10, -10])
  const artY = useTransform(springY, [-0.5, 0.5], [8, -8])

  // Catches load failures that happen before hydration attaches onError.
  const imageRef = useCallback((img: HTMLImageElement | null) => {
    if (img?.complete && img.naturalWidth === 0) setFailed(true)
  }, [])

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType !== 'mouse') return
    const rect = e.currentTarget.getBoundingClientRect()
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5)
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const resetPointer = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 60, rotate: 4 }}
      animate={{ opacity: 1, x: 0, rotate: 0 }}
      transition={{ duration: 0.55, ease, delay: 0.15 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      className="relative mx-auto w-full pr-6 [perspective:1200px] xl:max-w-md"
    >
      <motion.div
        style={reduceMotion ? undefined : { rotateX, rotateY }}
        animate={reduceMotion ? undefined : { y: [0, -14, 0], scale: [1, 1.012, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="relative [transform-style:preserve-3d]"
      >
        <span
          aria-hidden
          className="absolute -top-[6%] left-[100%] h-[112%] w-1.5 translate-x-4 rotate-[8deg] bg-accent shadow-[0_0_16px_var(--accent)]"
        />
        <motion.div
          aria-hidden
          style={reduceMotion ? undefined : { x: backShardX }}
          className="clip-shard absolute inset-0 -translate-x-6 -translate-y-5 bg-secondary/70"
        />
        <motion.div
          aria-hidden
          style={reduceMotion ? undefined : { x: shardX, y: shardY }}
          className="clip-shard absolute inset-0 translate-x-6 translate-y-6 bg-primary"
        />

        <motion.div
          aria-hidden
          animate={reduceMotion ? undefined : { opacity: [0.25, 0.75, 0.25] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -inset-4 opacity-40 blur-xl"
        >
          <div className="clip-shard size-full bg-primary" />
        </motion.div>

        <div className="clip-shard relative aspect-[3/4] overflow-hidden bg-card">
          <motion.div
            style={reduceMotion ? { scale: 1.08 } : { x: artX, y: artY, scale: 1.08 }}
            className="absolute inset-0"
          >
            {failed ? (
              <SilhouetteFallback />
            ) : (
              <Image
                ref={imageRef}
                src={HERO_SRC}
                alt={t.hero.artAlt}
                fill
                priority
                sizes="(min-width: 1280px) 28rem, (min-width: 640px) 20rem, 16rem"
                onError={() => setFailed(true)}
                className="object-cover"
              />
            )}
          </motion.div>

          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-background/85 via-transparent to-secondary/15"
          />
          <motion.div
            aria-hidden
            animate={reduceMotion ? undefined : { opacity: [0.3, 0.9, 0.3] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            className="clip-shard absolute inset-0 shadow-[inset_0_0_0_2px_var(--primary),inset_0_0_40px_-6px_var(--primary)]"
          />

          {!reduceMotion && (
            <div aria-hidden className="pointer-events-none absolute inset-0">
              {PARTICLES.map((p, i) => (
                <span
                  key={i}
                  className="p3-hero-bubble"
                  style={{
                    left: p.left,
                    width: p.size,
                    height: p.size,
                    ['--dur' as string]: p.dur,
                    ['--delay' as string]: p.delay,
                  }}
                />
              ))}
            </div>
          )}
        </div>

        <div className="absolute -bottom-4 left-2 -skew-x-12 bg-foreground px-4 py-1 text-background shadow-[4px_4px_0_var(--accent)]">
          <span className="block skew-x-12 font-display text-lg tracking-wider">{t.hero.arcana}</span>
        </div>
      </motion.div>
    </motion.div>
  )
}
