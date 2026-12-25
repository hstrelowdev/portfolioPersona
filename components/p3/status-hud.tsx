'use client'

import { useEffect, useState } from 'react'
import { useLang, type Lang } from '@/lib/i18n'

const WEEKDAYS: Record<Lang, string[]> = {
  en: ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'],
  es: ['DOM', 'LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB'],
}

function periodIndex(hour: number) {
  if (hour === 0) return 0
  if (hour < 6) return 1
  if (hour < 9) return 2
  if (hour < 12) return 3
  if (hour < 15) return 4
  if (hour < 18) return 5
  return 6
}

const pad = (n: number) => String(n).padStart(2, '0')

export function StatusHud() {
  const { lang, setLang, t } = useLang()
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    setNow(new Date())
    const id = setInterval(() => setNow(new Date()), 15_000)
    return () => clearInterval(id)
  }, [])

  const month = now ? pad(now.getMonth() + 1) : '--'
  const day = now ? pad(now.getDate()) : '--'
  const date = lang === 'es' ? `${day}/${month}` : `${month}/${day}`
  const weekday = now ? WEEKDAYS[lang][now.getDay()] : '---'
  const time = now ? `${pad(now.getHours())}:${pad(now.getMinutes())}` : '--:--'
  const period = now ? t.hud.periods[periodIndex(now.getHours())] : t.hud.syncing

  return (
    <aside
      aria-label={t.hud.status}
      className="pointer-events-none fixed top-3 right-3 z-30 flex origin-top-right scale-[0.72] flex-col items-end gap-2 sm:top-5 sm:right-6 sm:scale-100"
    >
      <div className="flex items-center gap-2">
        <div
          role="group"
          aria-label={t.hud.language}
          className="pointer-events-auto flex -skew-x-12 items-stretch border-2 border-foreground bg-background shadow-[4px_4px_0_var(--secondary)]"
        >
          {(['en', 'es'] as const).map((l) => (
            <button
              key={l}
              type="button"
              aria-pressed={lang === l}
              aria-label={l === 'en' ? 'English' : 'Español'}
              onClick={() => setLang(l)}
              className={`px-2.5 py-2 font-display text-sm leading-none transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary ${
                lang === l ? 'bg-foreground text-background' : 'text-foreground hover:text-primary'
              }`}
            >
              <span className="block skew-x-12 uppercase">{l}</span>
            </button>
          ))}
        </div>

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
      </div>

      <div className="flex -skew-x-12 items-center gap-2 bg-accent px-3 py-1 text-accent-foreground">
        <span className="relative flex size-2.5 skew-x-12" aria-hidden>
          <span className="absolute inline-flex size-full bg-accent-foreground opacity-75 motion-safe:animate-ping" />
          <span className="relative inline-flex size-2.5 bg-accent-foreground" />
        </span>
        <span className="skew-x-12 text-sm font-bold tracking-wider">{t.hud.availableForHire}</span>
      </div>
    </aside>
  )
}
