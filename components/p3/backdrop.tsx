'use client'

import type { CSSProperties } from 'react'
import { useLang } from '@/lib/i18n'

const bubbles = Array.from({ length: 22 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  size: 4 + ((i * 7) % 11),
  delay: -((i * 1.7) % 14),
  duration: 12 + ((i * 5) % 13),
  drift: ((i % 5) - 2) * 18,
}))

export function Backdrop() {
  const { t } = useLang()
  const watermarkLine = `FULL STACK · ${t.hud.periods[0]} · HANS STRELOW CABELLO · `
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="p3-depth absolute inset-0" />
      <div className="p3-shafts absolute inset-0 opacity-80" />

      <div className="absolute top-1/2 left-1/2 flex w-[260vmax] -translate-x-1/2 -translate-y-1/2 -rotate-[18deg] flex-col gap-6 opacity-[0.025]">
        {[0, 1, 2, 3, 4].map((row) => (
          <div
            key={row}
            className="p3-marquee flex whitespace-nowrap font-display text-[16vmin] leading-none uppercase"
            style={{ animationDirection: row % 2 ? 'reverse' : 'normal' }}
          >
            <span className={row % 2 ? 'text-outline' : 'text-foreground'}>{watermarkLine.repeat(3)}</span>
            <span className={row % 2 ? 'text-outline' : 'text-foreground'}>{watermarkLine.repeat(3)}</span>
          </div>
        ))}
      </div>

      {bubbles.map((b, i) => (
        <span
          key={i}
          className="p3-bubble"
          style={
            {
              left: `${b.left}%`,
              width: b.size,
              height: b.size,
              '--delay': `${b.delay}s`,
              '--dur': `${b.duration}s`,
              '--drift': `${b.drift}px`,
            } as CSSProperties
          }
        />
      ))}

      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_60%,var(--background))]" />
    </div>
  )
}
