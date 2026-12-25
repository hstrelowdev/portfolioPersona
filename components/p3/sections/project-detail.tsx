import Image from 'next/image'
import { ExternalLink, TrendingUp } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Project } from '@/lib/portfolio-data'
import { useLang } from '@/lib/i18n'
import { GithubIcon, TechTag } from '../ui-bits'

export function ProjectLinks({ project, onLight = false }: { project: Project; onLight?: boolean }) {
  const { t } = useLang()
  const base =
    'relative z-10 inline-flex -skew-x-12 items-center px-4 py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary'
  const unavailable = cn(base, 'cursor-not-allowed border-2 border-dashed', onLight ? 'border-background/40 text-background/70' : 'border-muted-foreground/50 text-muted-foreground')

  return (
    <div className="flex flex-wrap gap-3">
      {project.demo ? (
        <a
          href={project.demo}
          target="_blank"
          rel="noreferrer"
          aria-label={`${t.detail.liveDemoAria} ${project.title} ${t.detail.opensNewTab}`}
          className={cn(base, 'bg-accent text-accent-foreground transition-transform hover:translate-x-1 motion-reduce:transition-none')}
        >
          <span className="flex skew-x-12 items-center gap-2 font-display text-base tracking-wide">
            {t.detail.liveDemo}
            <ExternalLink className="size-4" aria-hidden />
          </span>
        </a>
      ) : (
        <span className={unavailable} aria-disabled="true">
          <span className="flex skew-x-12 items-center gap-2 font-display text-base tracking-wide">{t.detail.demoPrivate}</span>
        </span>
      )}
      {project.repo ? (
        <a
          href={project.repo}
          target="_blank"
          rel="noreferrer"
          aria-label={`GitHub · ${project.title} ${t.detail.opensNewTab}`}
          className={cn(
            base,
            'border-2 transition-colors',
            onLight
              ? 'border-background text-background hover:bg-background hover:text-foreground'
              : 'border-primary text-primary hover:bg-primary hover:text-primary-foreground',
          )}
        >
          <span className="flex skew-x-12 items-center gap-2 font-display text-base tracking-wide">
            <GithubIcon className="size-4" />
            GITHUB
          </span>
        </a>
      ) : (
        <span className={unavailable} aria-disabled="true">
          <span className="flex skew-x-12 items-center gap-2 font-display text-base tracking-wide">
            <GithubIcon className="size-4" />
            {t.detail.repoPrivate}
          </span>
        </span>
      )}
    </div>
  )
}

export function ProjectDetail({ project, variant }: { project: Project; variant: 'side' | 'inline' }) {
  const { t } = useLang()
  const isSide = variant === 'side'

  return (
    <div className={cn('relative', isSide && 'clip-card border-2 border-primary/40 bg-muted/90 backdrop-blur-sm')}>
      {isSide && (
        <div className="flex -skew-x-12 items-center justify-between bg-primary px-5 py-1.5 text-primary-foreground">
          <span className="skew-x-12 text-sm font-bold tracking-[0.3em]">{t.detail.missionDetail}</span>
          <span className="skew-x-12 text-sm font-bold tracking-wider">{project.status}</span>
        </div>
      )}

      <div className={cn(isSide ? 'p-6' : undefined)}>
        <div className="clip-card relative aspect-video overflow-hidden border-2 border-primary/40">
          <Image
            src={project.image}
            alt={`Preview of ${project.title}`}
            fill
            sizes={isSide ? '32rem' : '(min-width: 640px) 40rem, 100vw'}
            className="object-cover"
          />
        </div>

        {isSide && (
          <h3 className="mt-5 font-display text-3xl leading-[0.95] text-balance uppercase">{project.title}</h3>
        )}

        {isSide && (
          <dl className="mt-5 grid grid-cols-2 gap-4">
            <div>
              <dt className="text-xs font-bold tracking-widest text-primary">{t.detail.role}</dt>
              <dd className="mt-1 text-sm font-semibold">{project.role}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold tracking-widest text-primary">{t.detail.year}</dt>
              <dd className="mt-1 text-sm font-semibold">{project.year}</dd>
            </div>
          </dl>
        )}

        <p
          className={cn(
            'mt-4 leading-relaxed text-pretty text-foreground/85',
            !isSide && 'line-clamp-4',
          )}
        >
          {project.description}
        </p>

        {project.impact && (
          <p className="mt-4 flex gap-3 text-sm leading-relaxed">
            <TrendingUp className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
            <span>
              <span className="font-bold tracking-wider text-accent">{t.detail.impact} · </span>
              {project.impact}
            </span>
          </p>
        )}

        {isSide && (
          <h4 className="mt-5 text-xs font-bold tracking-[0.3em] text-primary">{t.detail.fullStack}</h4>
        )}
        <div className={cn('flex flex-wrap gap-2', isSide ? 'mt-2' : 'mt-4')}>
          {project.stack.map((tech) => (
            <TechTag key={tech}>{tech}</TechTag>
          ))}
        </div>

        {isSide && (
          <div className="mt-6">
            <ProjectLinks project={project} />
          </div>
        )}
      </div>
    </div>
  )
}
