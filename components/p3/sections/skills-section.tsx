'use client'

import { motion, type Variants } from 'framer-motion'
import { cn } from '@/lib/utils'
import type { Skill } from '@/lib/portfolio-data'
import { useLang, useLocalizedSkillGroups } from '@/lib/i18n'
import { SectionHeader } from '../ui-bits'

const MAX_LEVEL = 10
const ease = [0.2, 0.9, 0.2, 1] as const

const barVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.045, delayChildren: 0.1 } },
}

const segmentVariants: Variants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 0.18, ease } },
}

function SkillRow({ skill }: { skill: Skill }) {
  const { t } = useLang()
  return (
    <li>
      <div className="flex items-baseline justify-between gap-3">
        <span className="font-semibold">{skill.name}</span>
        <span className="flex items-baseline gap-3" aria-hidden>
          <span className="text-sm font-semibold text-muted-foreground tabular-nums">
            {skill.years} {skill.years === 1 ? t.profile.yr : t.profile.yrs}
          </span>
          <span className="font-display text-lg leading-none">
            <span className="mr-1 text-sm text-primary">LV</span>
            {skill.level}
          </span>
        </span>
      </div>
      <motion.div
        role="meter"
        aria-label={skill.name}
        aria-valuemin={1}
        aria-valuemax={MAX_LEVEL}
        aria-valuenow={skill.level}
        aria-valuetext={t.skills.levelText
          .replace('{level}', String(skill.level))
          .replace('{max}', String(MAX_LEVEL))
          .replace('{years}', String(skill.years))
          .replace('{yearsWord}', t.profile.yearsWord)}
        variants={barVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.8 }}
        className="mt-1.5 flex gap-1"
      >
        {Array.from({ length: MAX_LEVEL }, (_, k) => (
          <span key={k} className="relative h-3 flex-1 -skew-x-[30deg] bg-foreground/10">
            {k < skill.level && (
              <motion.span
                variants={segmentVariants}
                className={cn(
                  'absolute inset-0 origin-left',
                  k === skill.level - 1 ? 'bg-foreground' : 'bg-primary',
                )}
              />
            )}
          </span>
        ))}
      </motion.div>
      {skill.note && <p className="mt-1.5 text-sm text-muted-foreground">{skill.note}</p>}
    </li>
  )
}

export function SkillsSection() {
  const { t } = useLang()
  const skillGroups = useLocalizedSkillGroups()
  return (
    <section aria-labelledby="skills-title">
      <SectionHeader id="skills-title" kicker={t.skills.kicker} title={t.skills.title} watermark="STATS" />

      <p className="-mt-6 mb-10 max-w-xl leading-relaxed text-pretty text-foreground/85">{t.skills.intro}</p>

      <div className="grid gap-8 md:grid-cols-2">
        {skillGroups.map((group, gi) => (
          <motion.article
            key={group.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, ease, delay: (gi % 2) * 0.07 }}
            aria-labelledby={`skill-group-${group.id}`}
            className="clip-card relative border-2 border-primary/30 bg-muted/85 backdrop-blur-sm"
          >
            <header className="flex items-stretch">
              <div className="-ml-3 flex -skew-x-12 items-center bg-primary py-2 pr-6 pl-6 text-primary-foreground">
                <h3 id={`skill-group-${group.id}`} className="skew-x-12 font-display text-2xl tracking-wide uppercase">
                  {group.title}
                </h3>
              </div>
              <p className="ml-auto self-center pr-5 text-xs font-bold tracking-[0.2em] text-accent">{group.arcana}</p>
            </header>

            <ul className="flex flex-col gap-4 p-5 sm:p-6">
              {group.skills.map((skill) => (
                <SkillRow key={skill.name} skill={skill} />
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
