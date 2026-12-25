'use client'

import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { SectionId } from '@/lib/portfolio-data'
import { useLang, useLocalizedSections } from '@/lib/i18n'

const snap = { type: 'spring', stiffness: 700, damping: 42, mass: 0.6 } as const

type Props = { active: SectionId; onSelect: (id: SectionId) => void }

function useRovingFocus(count: number, activeIndex: number) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  const onKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    const keys = ['ArrowDown', 'ArrowUp', 'Home', 'End']
    if (!keys.includes(event.key)) return
    event.preventDefault()
    const current = refs.current.findIndex((el) => el === document.activeElement)
    const from = current === -1 ? activeIndex : current
    let next = from
    if (event.key === 'ArrowDown') next = (from + 1) % count
    if (event.key === 'ArrowUp') next = (from - 1 + count) % count
    if (event.key === 'Home') next = 0
    if (event.key === 'End') next = count - 1
    refs.current[next]?.focus()
  }

  return { refs, onKeyDown }
}

function DesktopMenu({ active, onSelect }: Props) {
  const { t } = useLang()
  const sections = useLocalizedSections()
  const [hovered, setHovered] = useState<SectionId | null>(null)
  const activeIndex = sections.findIndex((s) => s.id === active)
  const { refs, onKeyDown } = useRovingFocus(sections.length, activeIndex)
  const target = hovered ?? active

  return (
    <nav aria-label={t.nav.mainMenu} className="fixed top-0 left-0 z-30 hidden h-dvh w-[26rem] flex-col justify-center pl-8 lg:flex">
      <div className="-rotate-[9deg]">
        <p className="mb-4 ml-10 flex items-center gap-3 text-sm font-semibold tracking-[0.3em] text-primary">
          <span className="h-0.5 w-10 bg-primary" aria-hidden />
          {t.nav.mainMenu}
        </p>
        <ul className="flex flex-col gap-1" onKeyDown={onKeyDown} onMouseLeave={() => setHovered(null)}>
          {sections.map((section, index) => {
            const isTarget = target === section.id
            const isActive = active === section.id
            return (
              <li key={section.id} style={{ marginLeft: index * 14 }}>
                <button
                  ref={(el) => {
                    refs.current[index] = el
                  }}
                  type="button"
                  onClick={() => onSelect(section.id)}
                  onMouseEnter={() => setHovered(section.id)}
                  onFocus={() => setHovered(section.id)}
                  onBlur={() => setHovered(null)}
                  aria-current={isActive ? 'page' : undefined}
                  className="relative flex w-full items-center py-1.5 pr-4 pl-12 text-left outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {isTarget && (
                    <>
                      <motion.span
                        layoutId="menu-banner-shadow"
                        transition={snap}
                        className="clip-banner absolute inset-y-1 right-2 left-7 translate-x-2 translate-y-1.5 bg-primary"
                      />
                      <motion.span
                        layoutId="menu-banner"
                        transition={snap}
                        className="clip-banner absolute inset-y-1 right-4 left-6 bg-foreground"
                      />
                      <motion.span
                        layoutId="menu-arrow"
                        transition={snap}
                        className="clip-triangle absolute left-0 h-7 w-6 bg-accent"
                      />
                    </>
                  )}
                  <motion.span
                    animate={{ x: isTarget ? 20 : 0, scale: isTarget ? 1.06 : 1 }}
                    transition={snap}
                    className={cn(
                      'relative origin-left font-display text-[3.4rem] leading-[1.05] tracking-tight transition-colors duration-100',
                      isTarget ? 'text-background' : 'text-foreground',
                    )}
                  >
                    {section.label}
                  </motion.span>
                  {isTarget && (
                    <motion.span
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="relative ml-auto self-end bg-accent px-1.5 text-xs font-bold tracking-wider text-accent-foreground"
                    >
                      {section.sub}
                    </motion.span>
                  )}
                  {isActive && <span className="sr-only">{t.nav.currentSection}</span>}
                </button>
              </li>
            )
          })}
        </ul>
        <p className="mt-8 ml-12 text-sm tracking-widest text-muted-foreground">
          <kbd className="font-sans font-semibold text-foreground">↑ ↓</kbd> {t.nav.navigate} ·{' '}
          <kbd className="font-sans font-semibold text-foreground">ENTER</kbd> {t.nav.select}
        </p>
      </div>
    </nav>
  )
}

function MobileMenu({ active, onSelect }: Props) {
  const { t } = useLang()
  const sections = useLocalizedSections()
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const activeIndex = sections.findIndex((s) => s.id === active)
  const { refs, onKeyDown } = useRovingFocus(sections.length, activeIndex)

  useEffect(() => {
    if (!open) return
    refs.current[activeIndex]?.focus()
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, activeIndex, refs])

  const current = sections[activeIndex]

  return (
    <div className="lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
        className="fixed top-3 left-3 z-50 flex -skew-x-12 items-center gap-2 bg-foreground px-3 py-2 text-background shadow-[4px_4px_0_var(--primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:top-5 sm:left-5"
      >
        <span className="flex skew-x-12 items-center gap-2">
          {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          <span className="font-display text-lg leading-none tracking-wide">{open ? t.nav.close : current.label}</span>
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label={t.nav.mainMenu}
            initial={{ opacity: 0, x: '-8%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '-8%' }}
            transition={{ duration: 0.2, ease: [0.2, 0.9, 0.2, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-background/95 px-6 backdrop-blur-md"
          >
            <p className="mb-4 flex items-center gap-3 text-sm font-semibold tracking-[0.3em] text-primary">
              <span className="h-0.5 w-10 bg-primary" aria-hidden />
              {t.nav.mainMenu}
            </p>
            <ul className="flex flex-col gap-2" onKeyDown={onKeyDown}>
              {sections.map((section, index) => {
                const isActive = active === section.id
                return (
                  <li key={section.id}>
                    <button
                      ref={(el) => {
                        refs.current[index] = el
                      }}
                      type="button"
                      onClick={() => {
                        setOpen(false)
                        onSelect(section.id)
                      }}
                      aria-current={isActive ? 'page' : undefined}
                      className={cn(
                        'flex w-full -skew-x-12 items-baseline justify-between gap-3 px-4 py-1 text-left outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
                        isActive ? 'bg-foreground text-background shadow-[5px_5px_0_var(--primary)]' : 'text-foreground',
                      )}
                    >
                      <span className="skew-x-12 font-display text-5xl leading-tight tracking-tight">{section.label}</span>
                      <span
                        className={cn(
                          'skew-x-12 text-xs font-bold tracking-wider',
                          isActive ? 'bg-accent px-1.5 text-accent-foreground' : 'text-muted-foreground',
                        )}
                      >
                        {section.sub}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  )
}

export function MainMenu(props: Props) {
  return (
    <>
      <DesktopMenu {...props} />
      <MobileMenu {...props} />
    </>
  )
}
