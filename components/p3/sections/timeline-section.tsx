'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { useLang, useLocalizedExperience } from '@/lib/i18n'
import { SectionHeader, TechTag } from '../ui-bits'

export function TimelineSection() {
  const { t } = useLang()
  const experience = useLocalizedExperience()
  return (
    <section aria-labelledby="timeline-title">
      <SectionHeader id="timeline-title" kicker={t.timeline.kicker} title={t.timeline.title} watermark="TIMELINE" />

      <ol className="relative ml-3 border-l-4 border-primary/40 sm:ml-6">
        {experience.map((job, i) => (
          <motion.li
            key={job.company}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.35, delay: i === 0 ? 0.1 : 0, ease: [0.2, 0.9, 0.2, 1] }}
            className="relative pb-14 pl-8 last:pb-0 sm:pl-12"
          >
            <span
              aria-hidden
              className={cn(
                'absolute top-3 -left-[14px] size-6 rotate-45 border-[3px] border-foreground',
                job.current ? 'bg-accent shadow-[0_0_0_6px_color-mix(in_oklab,var(--accent)_30%,transparent)]' : 'bg-background',
              )}
            />

            <div className="flex flex-wrap items-center gap-3">
              <p className="inline-flex -skew-x-12 bg-foreground px-3 py-1 text-background">
                <span className="skew-x-12 font-display text-xl tracking-wider tabular-nums">
                  <time>{job.start}</time> <span aria-label="to">—</span>{' '}
                  {job.current ? t.timeline.present : <time>{job.end}</time>}
                </span>
              </p>
              {job.current && (
                <span className="-skew-x-12 bg-accent px-2.5 py-0.5 text-xs font-bold tracking-wider text-accent-foreground">
                  <span className="inline-block skew-x-12">{t.timeline.current}</span>
                </span>
              )}
            </div>

            <h3 className="mt-3 font-display text-4xl leading-none uppercase sm:text-5xl">{job.company}</h3>
            <p className="mt-1 text-lg font-semibold text-primary">{job.role}</p>

            <ul className="mt-4 flex max-w-2xl flex-col gap-2" aria-label={`${t.timeline.achievementsAt} ${job.company}`}>
              {job.achievements.map((a) => (
                <li key={a} className="flex gap-3 leading-relaxed text-foreground/90">
                  <span className="clip-triangle mt-2 h-3 w-2.5 shrink-0 bg-accent" aria-hidden />
                  {a}
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap gap-2">
              {job.stack.map((tech) => (
                <TechTag key={tech}>{tech}</TechTag>
              ))}
            </div>
          </motion.li>
        ))}
      </ol>
    </section>
  )
}
