'use client'

import { useEffect, useState } from 'react'

const WEEKDAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']

function timeOfDay(hour: number) {
  if (hour === 0) return 'DARK HOUR'
  if (hour < 6) return 'LATE NIGHT'
  if (hour < 9) return 'EARLY MORNING'
  if (hour < 12) return 'MORNING'
  if (hour < 15) return 'DAYTIME'
  if (hour < 18) return 'AFTER SCHOOL'
  return 'EVENING'
}

const pad = (n: number) => String(n).padStart(2, '0')

export function StatusHud() {
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    setNow(new Date())
    const id = setInterval(() => setNow(new Date()), 15_000)
    return () => clearInterval(id)
  }, [])

  const date = now ? `${pad(now.getMonth() + 1)}/${pad(now.getDate())}` : '--/--'
  const weekday = now ? WEEKDAYS[now.getDay()] : '---'
  const time = now ? `${pad(now.getHours())}:${pad(now.getMinutes())}` : '--:--'
  const period = now ? timeOfDay(now.getHours()) : 'SYNCING'

  return (
    <aside
      aria-label="Status"
      className="pointer-events-none fixed top-3 right-3 z-30 flex origin-top-right scale-[0.72] flex-col items-end gap-2 sm:top-5 sm:right-6 sm:scale-100"
    >
      <div className="flex items-stretch drop-shadow-[6px_6px_0_var(--secondary)]">
        <div className="flex -skew-x-12 items-end gap-2 bg-foreground px-4 pt-1 pb-0.5 text-background">
          <span className="skew-x-12 font-display text-5xl leading-none tabular-nums">{date}</span>
          <span className="skew-x-12 pb-1 font-display text-2xl leading-none text-accent">{weekday}</span>
        </div>
        <div className="-ml-1 flex -skew-x-12 flex-col justify-center border-2 border-foreground bg-background px-3">
          <span className="skew-x-12 font-display text-2xl leading-none tabular-nums text-primary">
            <time dateTime={now?.toISOString()}>{time}</time>
          </span>
          <span className="skew-x-12 text-sm font-semibold tracking-wider text-foreground">{period}</span>
        </div>
      </div>

      <div className="flex -skew-x-12 items-center gap-2 bg-accent px-3 py-1 text-accent-foreground">
        <span className="relative flex size-2.5 skew-x-12" aria-hidden>
          <span className="absolute inline-flex size-full bg-accent-foreground opacity-75 motion-safe:animate-ping" />
          <span className="relative inline-flex size-2.5 bg-accent-foreground" />
        </span>
        <span className="skew-x-12 text-sm font-bold tracking-wider">AVAILABLE FOR HIRE</span>
      </div>
    </aside>
  )
}
