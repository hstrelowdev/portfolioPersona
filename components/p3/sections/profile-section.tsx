'use client'

import { motion } from 'framer-motion'
import { ChevronDown, ChevronRight, Download } from 'lucide-react'
import type { SectionId } from '@/lib/portfolio-data'
import { useLang, useLocalizedProfile } from '@/lib/i18n'
import { HeroVisual } from '../hero-visual'

const MAX_YEARS = 7
const ease = [0.2, 0.9, 0.2, 1] as const

export function ProfileSection({ onNavigate }: { onNavigate: (id: SectionId) => void }) {
  const { t } = useLang()
  const profile = useLocalizedProfile()
  const scrollToParameters = () => {
    document.getElementById('parameters')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section aria-labelledby="profile-title" className="grid items-start gap-12 xl:grid-cols-[1.2fr_0.8fr]">
      <div className="relative z-10 min-w-0">
        <p className="flex items-center gap-3 text-sm font-bold tracking-[0.3em] text-primary">
          <span className="clip-triangle h-4 w-3.5 bg-accent" aria-hidden />
          {t.profile.kicker} · LV 06
        </p>

        <h1
          id="profile-title"
          className="mt-3 font-display text-[clamp(3.5rem,9vw,6.75rem)] leading-[0.86] tracking-tight uppercase"
        >
          {profile.name.map((part, i) => (
            <motion.span
              key={part}
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, ease, delay: 0.1 + i * 0.07 }}
              className={
                i === 0 ? 'block text-foreground' : i === 1 ? 'block pl-[0.4em] text-primary' : 'text-outline block pl-[0.8em]'
              }
            >
              {part}
            </motion.span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.35, ease, delay: 0.35 }}
          className="mt-5 inline-flex origin-left -skew-x-12 bg-accent px-5 py-1.5 shadow-[6px_6px_0_var(--foreground)]"
        >
          <span className="skew-x-12 font-display text-2xl tracking-wide text-accent-foreground sm:text-3xl">
            {profile.role.toUpperCase()}
          </span>
        </motion.div>

        <p className="mt-5 max-w-xl text-lg leading-relaxed text-pretty text-foreground/90 sm:text-xl">{profile.bio}</p>

        <div className="mt-6 flex flex-wrap gap-4">
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="group inline-flex -skew-x-12 items-center bg-accent px-6 py-3 text-accent-foreground shadow-[5px_5px_0_var(--foreground)] transition-transform hover:translate-x-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none"
          >
            <span className="flex skew-x-12 items-center gap-2 font-display text-xl tracking-wide">
              {t.profile.viewProjects}
              <ChevronRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden />
            </span>
          </button>
          <a
            href={profile.cvUrl}
            download
            className="group inline-flex -skew-x-12 items-center border-2 border-primary px-6 py-3 text-primary transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <span className="flex skew-x-12 items-center gap-2 font-display text-xl tracking-wide">
              {t.profile.downloadCv}
              <Download className="size-5" aria-hidden />
            </span>
          </a>
        </div>

        <button
          type="button"
          onClick={scrollToParameters}
          className="mt-6 flex items-center gap-2 text-sm font-bold tracking-[0.3em] text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <ChevronDown className="size-5 motion-safe:animate-bounce" aria-hidden />
          {t.profile.scrollParameters}
        </button>

        <motion.div
          id="parameters"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4, ease }}
          className="mt-14 max-w-xl scroll-mt-28 border-l-4 border-primary bg-muted/80 p-5 backdrop-blur-sm"
        >
          <h2 className="mb-4 flex items-center justify-between font-display text-xl tracking-wider">
            {t.profile.parameters}
            <span className="font-sans text-sm font-semibold tracking-widest text-primary">{t.profile.years}</span>
          </h2>
          <ul className="flex flex-col gap-3">
            {profile.parameters.map((p, i) => (
              <li key={p.label} className="grid grid-cols-[7.5rem_1fr_3.5rem] items-center gap-3 sm:grid-cols-[8.5rem_1fr_3.5rem]">
                <span className="text-sm font-semibold tracking-wide">{p.label}</span>
                <span
                  className="relative h-3 -skew-x-[30deg] bg-foreground/10"
                  role="meter"
                  aria-label={`${p.label} ${t.profile.experienceSuffix}`}
                  aria-valuemin={0}
                  aria-valuemax={MAX_YEARS}
                  aria-valuenow={p.years}
                  aria-valuetext={`${p.years} ${t.profile.yearsWord}`}
                >
                  <motion.span
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: p.years / MAX_YEARS }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease, delay: 0.15 + i * 0.08 }}
                    className="absolute inset-0 origin-left bg-primary"
                  />
                </span>
                <span className="text-right font-display text-xl text-foreground" aria-hidden>
                  {p.years}
                  <span className="ml-1 text-sm text-muted-foreground">{t.profile.yrs}</span>
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      <div className="relative z-0 mx-auto w-full max-w-[16rem] sm:max-w-xs xl:-ml-10 xl:max-w-none xl:pt-2">
        <HeroVisual />
      </div>
    </section>
  )
}
