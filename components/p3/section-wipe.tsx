'use client'

import { motion } from 'framer-motion'

const ease = [0.7, 0, 0.25, 1] as const

export function SectionWipe() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      <motion.div
        className="absolute inset-y-[-20%] left-0 w-[60vw] bg-accent"
        style={{ skewX: -24 }}
        initial={{ x: '-120%' }}
        animate={{ x: '260%' }}
        transition={{ duration: 0.5, ease }}
      />
      <motion.div
        className="absolute inset-y-[-20%] left-0 w-[80vw] bg-primary"
        style={{ skewX: -24 }}
        initial={{ x: '-130%' }}
        animate={{ x: '200%' }}
        transition={{ duration: 0.55, ease, delay: 0.04 }}
      />
      <motion.div
        className="absolute inset-y-[-20%] left-0 w-[20vw] bg-foreground"
        style={{ skewX: -24 }}
        initial={{ x: '-200%' }}
        animate={{ x: '700%' }}
        transition={{ duration: 0.55, ease, delay: 0.08 }}
      />
    </div>
  )
}
