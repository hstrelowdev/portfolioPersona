'use client'

import { useCallback, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion'
import type { SectionId } from '@/lib/portfolio-data'
import { useLang } from '@/lib/i18n'
import { Backdrop } from './backdrop'
import { StatusHud } from './status-hud'
import { MainMenu } from './main-menu'
import { SectionWipe } from './section-wipe'
import { SoundtrackPlayer } from './soundtrack-player'
import { ProfileSection } from './sections/profile-section'
import { MissionsSection } from './sections/missions-section'
import { SkillsSection } from './sections/skills-section'
import { TimelineSection } from './sections/timeline-section'
import { LinkSection } from './sections/link-section'

export function PortfolioShell() {
  const { t } = useLang()
  const [active, setActive] = useState<SectionId>('home')
  const [wipeKey, setWipeKey] = useState(0)
  const mainRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()

  const navigate = useCallback(
    (id: SectionId) => {
      if (id === active) return
      setWipeKey((k) => k + 1)
      setActive(id)
      mainRef.current?.scrollTo({ top: 0 })
      mainRef.current?.focus({ preventScroll: true })
    },
    [active],
  )

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative h-dvh overflow-hidden bg-background text-foreground">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-1/2 focus:z-[60] focus:-translate-x-1/2 focus:bg-foreground focus:px-4 focus:py-2 focus:font-display focus:tracking-wide focus:text-background"
        >
          {t.skipToContent}
        </a>

        <Backdrop />
        <StatusHud />
        <MainMenu active={active} onSelect={navigate} />

        <main
          id="main"
          ref={mainRef}
          tabIndex={-1}
          className="relative z-10 h-dvh overflow-x-hidden overflow-y-auto outline-none lg:pl-[26rem]"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 80, skewX: -6 }}
              animate={{ opacity: 1, x: 0, skewX: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -60, skewX: 4 }}
              transition={{ duration: 0.26, ease: [0.2, 0.9, 0.2, 1] }}
              className="mx-auto max-w-6xl px-5 pt-28 pb-28 sm:px-10 lg:pt-32 lg:pr-16 lg:pb-24"
            >
              {active === 'home' && <ProfileSection onNavigate={navigate} />}
              {active === 'projects' && <MissionsSection />}
              {active === 'skills' && <SkillsSection />}
              {active === 'experience' && <TimelineSection />}
              {active === 'contact' && <LinkSection />}
            </motion.div>
          </AnimatePresence>
        </main>

        <SoundtrackPlayer />

        {!reduceMotion && <SectionWipe key={wipeKey} />}
      </div>
    </MotionConfig>
  )
}
