'use client'

import { useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { projects } from '@/lib/portfolio-data'
import { SectionHeader, TechTag } from '../ui-bits'
import { ProjectDetail, ProjectLinks } from './project-detail'

const ease = [0.2, 0.9, 0.2, 1] as const

export function MissionsSection() {
  const [selectedId, setSelectedId] = useState(projects[0]?.id)
  const selected = projects.find((p) => p.id === selectedId) ?? projects[0]
  const selectRefs = useRef<(HTMLButtonElement | null)[]>([])

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    event.preventDefault()
    const next = (index + (event.key === 'ArrowDown' ? 1 : -1) + projects.length) % projects.length
    selectRefs.current[next]?.focus()
  }

  if (!selected) return null

  return (
    <section aria-labelledby="missions-title">
      <SectionHeader id="missions-title" kicker="QUEST LOG" title="Projects" watermark="MISSIONS" />

      <div className="grid gap-10 2xl:grid-cols-[1fr_30rem]">
        <ul className="flex min-w-0 flex-col gap-7">
          {projects.map((project, i) => {
            const isSelected = project.id === selected.id
            return (
              <motion.li
                key={project.id}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: 0.08 + i * 0.06, ease }}
                style={{ marginLeft: `${i * 1}rem` }}
                className="max-sm:!ml-0"
              >
                <article
                  className={cn(
                    'group relative -skew-x-6 border-2 transition-colors duration-150',
                    isSelected
                      ? 'border-foreground bg-foreground text-background shadow-[8px_8px_0_var(--primary)]'
                      : 'border-primary/40 bg-muted/85 backdrop-blur-sm hover:border-primary',
                  )}
                >
                  {!isSelected && (
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-[linear-gradient(100deg,color-mix(in_oklab,var(--primary)_22%,transparent),transparent_70%)] transition-transform duration-300 group-hover:scale-x-100 group-focus-within:scale-x-100 motion-reduce:transition-none"
                    />
                  )}

                  <span
                    className={cn(
                      'absolute -top-3.5 left-6 z-10 px-2.5 py-0.5 text-xs font-bold tracking-wider',
                      project.status === 'ONGOING' ? 'bg-accent text-accent-foreground' : 'bg-primary text-primary-foreground',
                    )}
                  >
                    {project.status}
                  </span>

                  <div className="relative flex skew-x-6 items-start gap-4 p-5 transition-transform duration-200 group-hover:translate-x-2 motion-reduce:transition-none sm:p-6">
                    <div className="min-w-0 flex-1">
                      <p
                        className={cn(
                          'text-xs font-bold tracking-[0.25em]',
                          isSelected ? 'text-background/75' : 'text-primary',
                        )}
                      >
                        {project.code} · {project.year} · {project.role.toUpperCase()}
                      </p>
                      <h3 className="mt-1 font-display text-2xl leading-tight text-balance uppercase sm:text-3xl">
                        <button
                          ref={(el) => {
                            selectRefs.current[i] = el
                          }}
                          type="button"
                          onClick={() => setSelectedId(project.id)}
                          onKeyDown={(e) => handleKeyDown(e, i)}
                          aria-pressed={isSelected}
                          aria-controls="project-detail"
                          className="text-left uppercase outline-none after:absolute after:inset-0 after:content-[''] focus-visible:underline focus-visible:decoration-accent focus-visible:decoration-4 focus-visible:underline-offset-4"
                        >
                          {project.title}
                        </button>
                      </h3>
                      <p
                        className={cn(
                          'mt-2 max-w-xl leading-relaxed text-pretty',
                          isSelected ? 'text-background/85' : 'text-foreground/80',
                        )}
                      >
                        {project.summary}
                      </p>
                      {project.impact && (
                        <p
                          className={cn(
                            'mt-2 text-sm font-semibold',
                            isSelected ? 'text-background' : 'text-accent',
                          )}
                        >
                          <span aria-hidden>▲ </span>
                          {project.impact}
                        </p>
                      )}
                      <div className="mt-3 flex flex-wrap gap-2">
                        {project.stack.slice(0, 4).map((tech) => (
                          <TechTag
                            key={tech}
                            className={isSelected ? 'border-background/40 bg-transparent text-background' : undefined}
                          >
                            {tech}
                          </TechTag>
                        ))}
                      </div>
                      <div className="mt-4">
                        <ProjectLinks project={project} onLight={isSelected} />
                      </div>
                    </div>

                    <ChevronRight
                      className={cn(
                        'mt-8 size-7 shrink-0 transition-transform group-hover:translate-x-1 motion-reduce:transition-none',
                        isSelected ? 'text-accent' : 'text-primary',
                      )}
                      aria-hidden
                    />
                  </div>
                </article>

                <AnimatePresence initial={false}>
                  {isSelected && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease }}
                      className="overflow-hidden 2xl:hidden"
                    >
                      <div className="pt-5">
                        <ProjectDetail project={project} variant="inline" />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            )
          })}
        </ul>

        <aside id="project-detail" aria-live="polite" aria-label="Selected project details" className="hidden 2xl:block">
          <div className="sticky top-4">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, x: 40, skewX: -4 }}
                animate={{ opacity: 1, x: 0, skewX: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.22, ease }}
              >
                <ProjectDetail project={selected} variant="side" />
              </motion.div>
            </AnimatePresence>
          </div>
        </aside>
      </div>
    </section>
  )
}
