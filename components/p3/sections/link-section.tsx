'use client'

import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Mail, Send, Signal } from 'lucide-react'
import { profile } from '@/lib/portfolio-data'
import { GithubIcon, LinkedinIcon, SectionHeader } from '../ui-bits'

const contacts = [
  { label: 'EMAIL', value: profile.email, href: `mailto:${profile.email}`, icon: Mail, external: false },
  { label: 'GITHUB', value: profile.githubHandle, href: profile.github, icon: GithubIcon, external: true },
  { label: 'LINKEDIN', value: profile.linkedinHandle, href: profile.linkedin, icon: LinkedinIcon, external: true },
]

const greeting = [
  "Hey! I'm open to full-time roles, freelance missions and collaborations.",
  'Message me below or reach out on any channel. I usually reply within a day.',
]

const inputClass =
  'w-full border-2 border-primary/40 bg-background/80 px-3 py-2.5 text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-foreground focus-visible:ring-2 focus-visible:ring-primary'

export function LinkSection() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()
    const subject = encodeURIComponent(`Portfolio message from ${name}`)
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section aria-labelledby="link-title">
      <SectionHeader id="link-title" kicker="SOCIAL LINK" title="Contact" watermark="BONDS" />

      <div className="grid items-start gap-12 xl:grid-cols-[1fr_26rem]">
        <div>
          <p className="font-display text-[clamp(2.25rem,5vw,3.75rem)] leading-[0.95] text-balance uppercase">
            I am thou, thou art I.{' '}
            <span className="text-primary">Let&apos;s build something</span>{' '}
            <span className="text-accent">after midnight.</span>
          </p>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-pretty text-foreground/85">
            Pick a channel or send a message straight from the phone. It opens your mail app with everything filled
            in.
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-md xl:rotate-[-1.5deg]">
          <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 bg-primary" />
          <div className="relative border-[3px] border-foreground bg-card">
            <div className="flex items-center justify-between bg-foreground px-4 py-1.5 text-background">
              <span className="font-display text-sm tracking-widest">S.LINK</span>
              <span className="flex items-center gap-1.5 text-xs font-bold tracking-wider">
                <Signal className="size-3.5" aria-hidden />
                ONLINE
              </span>
            </div>

            <div className="flex items-center gap-3 border-b-2 border-primary/30 px-4 py-3">
              <span
                aria-hidden
                className="grid size-11 -skew-x-12 place-items-center bg-accent font-display text-xl text-accent-foreground"
              >
                <span className="skew-x-12">{profile.initials}</span>
              </span>
              <div className="min-w-0">
                <p className="truncate font-display text-xl leading-tight tracking-wide uppercase">{profile.name.join(' ')}</p>
                <p className="text-xs font-bold tracking-[0.2em] text-primary">{profile.role.toUpperCase()}</p>
              </div>
            </div>

            <div className="flex flex-col gap-2 px-4 py-4" aria-label="Messages from Hans">
              {greeting.map((line, i) => (
                <motion.p
                  key={line}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, delay: 0.25 + i * 0.35 }}
                  className="max-w-[85%] self-start bg-foreground px-3 py-2 text-sm leading-relaxed text-background [clip-path:polygon(0_0,100%_0,97%_100%,0_100%,0_70%)]"
                >
                  {line}
                </motion.p>
              ))}
            </div>

            <ul className="flex flex-col gap-2 px-4 pb-4" aria-label="Contact channels">
              {contacts.map(({ label, value, href, icon: Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    aria-label={`${label}: ${value}${external ? ' (opens in a new tab)' : ''}`}
                    className="group flex -skew-x-6 items-center gap-3 border-2 border-primary/40 bg-background/60 px-3 py-2 transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <Icon className="size-4 shrink-0 skew-x-6 text-primary group-hover:text-primary-foreground" aria-hidden />
                    <span className="skew-x-6 text-xs font-bold tracking-[0.2em]">{label}</span>
                    <span className="ml-auto min-w-0 skew-x-6 truncate text-sm font-semibold">{value}</span>
                  </a>
                </li>
              ))}
            </ul>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3 border-t-2 border-primary/30 bg-background/40 p-4">
              <h3 className="text-xs font-bold tracking-[0.3em] text-primary">NEW MESSAGE</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="flex flex-col gap-1">
                  <label htmlFor="name" className="text-xs font-bold tracking-widest">
                    NAME
                  </label>
                  <input id="name" name="name" required maxLength={80} autoComplete="name" className={inputClass} />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="email" className="text-xs font-bold tracking-widest">
                    EMAIL
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    maxLength={120}
                    autoComplete="email"
                    className={inputClass}
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="message" className="text-xs font-bold tracking-widest">
                  MESSAGE
                </label>
                <div className="flex items-end gap-2">
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={3}
                    maxLength={2000}
                    placeholder="Tell me about your project…"
                    className={`${inputClass} resize-none`}
                  />
                  <button
                    type="submit"
                    aria-label="Send message"
                    className="grid size-12 shrink-0 -skew-x-12 place-items-center bg-accent text-accent-foreground shadow-[4px_4px_0_var(--foreground)] transition-transform hover:translate-x-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none"
                  >
                    <Send className="size-5 skew-x-12" aria-hidden />
                  </button>
                </div>
              </div>
              <p aria-live="polite" className="min-h-5 text-sm font-semibold text-primary">
                {sent && 'Your mail app should open with the message ready.'}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
