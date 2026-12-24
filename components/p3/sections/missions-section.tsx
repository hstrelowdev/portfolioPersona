'use client'

import { useRef, useState, type KeyboardEvent } from 'react'
import { motion } from 'framer-motion'
import { ChevronRight, Download } from 'lucide-react'
import { cn } from '@/lib/utils'
import { profile, projects } from '@/lib/portfolio-data'
import { GithubIcon, LinkedinIcon, SectionHeader, TechTag } from '../ui-bits'
import { ProjectDetail, ProjectLinks } from './project-detail'

const ease = [0.2, 0.9, 0.2, 1] as const

function AboutLabel({ children }: { children: React.ReactNode }) {
  return <h4 className="mb-2 text-xs font-bold tracking-[0.3em] text-primary">{children}</h4>
}

function AboutPanel() {
  return (
    <div className="clip-card relative border-2 border-primary/40 bg-muted/90 backdrop-blur-sm">
      <div className="flex items-center justify-between bg-primary px-5 py-1.5 text-primary-foreground">
        <span className="text-sm font-bold tracking-[0.3em]">ABOUT ME</span>
        <span className="text-sm font-bold tracking-wider">CHILE</span>
      </div>

      <div className="flex flex-col gap-5 p-6">
        <div>
          <h3 className="font-display text-3xl leading-[0.95] uppercase">{profile.name.join(' ')}</h3>
          <p className="mt-1 text-sm font-semibold tracking-widest text-primary">
            {profile.role.toUpperCase()} · CHILE
          </p>
          <p className="mt-3 leading-relaxed text-pretty text-foreground/85">
            I build web products end to end — from pixel-tight React interfaces to Django services and AWS
            infrastructure that keep running after midnight. I also mod Valheim in C# for fun, and I&apos;m always
            learning something new.
          </p>
        </div>

        <div>
          <AboutLabel>RIGHT NOW</AboutLabel>
          <ul className="flex flex-col gap-2 border-l-2 border-accent pl-3 text-sm leading-relaxed text-foreground/85">
            <li>
              Building{' '}
              <a
                href="https://devteca-ten.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-primary underline decoration-accent underline-offset-4 hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
              >
                Devteca
              </a>
              , a developer resource library (Next.js + PostgreSQL).
            </li>
            <li>
              Shipping Bitácora, an internal requests app built spec-first with coding agents — OpenCode + SDD.
            </li>
            <li>
              Private work: Factory Magic, a template factory for landing pages and websites. Mentioned here, not
              linked.
            </li>
          </ul>
        </div>

        <div>
          <AboutLabel>AI WORKFLOW</AboutLabel>
          <div className="flex flex-wrap gap-2">
            {['OpenCode', 'Claude Code', 'Codex', 'DeepSeek', 'SDD'].map((tool) => (
              <TechTag key={tool}>{tool}</TechTag>
            ))}
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            specs → plan → tasks → implementation, always human-reviewed.
          </p>
        </div>

        <div>
          <AboutLabel>STACK</AboutLabel>
          <div className="flex flex-wrap gap-2">
            {[
              'TypeScript',
              'React',
              'Next.js',
              'PHP · Laravel',
              'Python · Django',
              'PostgreSQL',
              'SQLite',
              'Docker',
              'Vercel',
              'GitHub',
              'Linux',
            ].map((tech) => (
              <TechTag key={tech}>{tech}</TechTag>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <a
            href={profile.cvUrl}
            download
            className="inline-flex -skew-x-12 items-center justify-center bg-accent px-4 py-2 text-accent-foreground transition-transform hover:translate-x-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
          >
            <span className="flex skew-x-12 items-center gap-2 font-display text-base tracking-wide">
              <Download className="size-4" aria-hidden />
              DOWNLOAD CV
            </span>
          </a>
          <div className="flex flex-wrap gap-4 text-sm font-semibold">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-foreground/85 transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <GithubIcon className="size-4" />
              {profile.githubHandle}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-foreground/85 transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <LinkedinIcon className="size-4" />
              {profile.linkedinHandle}
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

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
                      ? 'border-primary bg-muted text-foreground shadow-[8px_8px_0_var(--primary)]'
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
                      <p className="text-xs font-bold tracking-[0.25em] text-primary">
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
                      <p className="mt-2 max-w-xl leading-relaxed text-pretty text-foreground/80">
                        {project.summary}
                      </p>
                      {project.impact && (
                        <p className="mt-2 text-sm font-semibold text-accent">
                          <span aria-hidden>▲ </span>
                          {project.impact}
                        </p>
                      )}
                      <div className="mt-3 flex flex-wrap gap-2">
                        {project.stack.slice(0, 4).map((tech) => (
                          <TechTag key={tech}>{tech}</TechTag>
                        ))}
                      </div>
                      <div className="mt-4">
                        <ProjectLinks project={project} />
                      </div>
                    </div>

                    <ChevronRight
                      className="mt-8 size-7 shrink-0 text-primary transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                      aria-hidden
                    />
                  </div>
                </article>

                {/* Expanded detail as its own standard card, styled like the
                    project cards above it. The skewed card itself is the
                    grid-animated element, so its counter-skewed inner
                    content stays within the card's margins. */}
                <div
                  id={isSelected ? 'project-detail' : undefined}
                  aria-hidden={!isSelected}
                  className={cn(
                    'grid -skew-x-6 border-2 bg-muted/85 backdrop-blur-sm transition-[grid-template-rows,opacity,border-color,margin] duration-300 ease-out motion-reduce:transition-none',
                    isSelected
                      ? 'mt-4 border-primary/40 opacity-100 [grid-template-rows:1fr]'
                      : 'pointer-events-none border-transparent opacity-0 [grid-template-rows:0fr]',
                  )}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="skew-x-6 p-5 sm:p-6">
                      <ProjectDetail project={project} variant="inline" />
                    </div>
                  </div>
                </div>
              </motion.li>
            )
          })}
        </ul>

        <aside aria-label="About Hans Strelow" className="hidden 2xl:block">
          <div className="sticky top-4">
            <AboutPanel />
          </div>
        </aside>
      </div>
    </section>
  )
}
