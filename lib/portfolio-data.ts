/**
 * All editable portfolio copy lives here: profile, projects, skills and experience.
 * Leave `demo` or `repo` empty ('') to show the button as unavailable.
 */

export type SectionId = 'home' | 'projects' | 'skills' | 'experience' | 'contact'

export const sections: { id: SectionId; label: string; short: string; sub: string }[] = [
  { id: 'home', label: 'HOME', short: 'HOME', sub: 'PROFILE' },
  { id: 'projects', label: 'PROJECTS', short: 'WORK', sub: 'QUEST LOG' },
  { id: 'skills', label: 'SKILLS', short: 'STATS', sub: 'PARAMETERS' },
  { id: 'experience', label: 'EXPERIENCE', short: 'LOG', sub: 'TIMELINE' },
  { id: 'contact', label: 'CONTACT', short: 'LINK', sub: 'SOCIAL LINK' },
]

export const profile = {
  name: ['Hans', 'Strelow', 'Cabello'],
  initials: 'HS',
  role: 'Full Stack Developer',
  email: 'hanstrelow@gmail.com',
  github: 'https://github.com/hstrelowdev',
  githubHandle: '@hstrelowdev',
  linkedin: 'https://www.linkedin.com/in/hans-strelow',
  linkedinHandle: 'in/hans-strelow',
  // CV PDF lives in public/docs/ — this is the file the site offers for download.
  cvUrl: '/docs/CV_Hans_Strelow_FullStack_React_Python.pdf',
  bio: 'I build products end to end — from pixel-tight React interfaces to Django services and AWS infrastructure that keep running after midnight.',
  parameters: [
    { label: 'JavaScript', years: 6 },
    { label: 'React & TS', years: 3 },
    { label: 'Python & Django', years: 3 },
    { label: 'AWS & DevOps', years: 2 },
  ],
}

export type Project = {
  id: string
  code: string
  title: string
  summary: string
  description: string
  impact?: string
  role: string
  year: string
  status: 'COMPLETE' | 'ONGOING'
  stack: string[]
  image: string
  demo: string
  repo: string
}

export const projects: Project[] = [
  {
    id: 'factory-magic',
    code: 'PRIVATE · WEB',
    title: 'Factory Magic',
    summary: 'Private template factory: a reusable collection of generated landing pages and websites.',
    description:
      'A private collection of generated website templates — landing pages and sites composed ahead of time and adapted per brand or industry, instead of starting every project from zero. The repository stays private, so this is a high-level overview only.',
    impact: 'A reusable template library instead of one-off pages built from scratch.',
    role: 'Creator & Full Stack Developer',
    year: '2025',
    status: 'ONGOING',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js'],
    image: '/images/project-landing.png',
    demo: '',
    repo: '',
  },
  {
    id: 'bitacora',
    code: 'APP · INTERNAL',
    title: 'Bitácora de Solicitudes',
    summary: 'Internal work-request tracker with roles, filters and an automatic history of every change.',
    description:
      'Laravel + SQLite app to register, assign and track work requests organized by category, company and job, filterable by status, date and owner. Roles: admin (full CRUD) and gestor (no deletes — routes answer 403). Every edit is logged automatically with its previous and new value. Built as an AI-assisted learning project: OpenCode + LLM under a Spec-Driven Development workflow (specs in `specs/` → plan → tasks → implementation), with human review at each step.',
    impact: 'A real internal tool built spec-first with coding agents, not a toy CRUD.',
    role: 'Full Stack Developer',
    year: '2026',
    status: 'COMPLETE',
    stack: ['PHP', 'Laravel', 'SQLite'],
    image: '/images/project-bitacora.png',
    demo: '',
    repo: 'https://github.com/hstrelowdev/bitacora',
  },
  {
    id: 'devteca',
    code: 'WEB · LIBRARY',
    title: 'Devteca',
    summary: 'Developer resource library — frameworks, tools and practice sites in one searchable catalogue.',
    description:
      'Developer resources are scattered everywhere, so Devteca gathers them into short cards organized by category (frameworks, tools, sites, practice, AI) with a direct link each. Search ignores case and accents and keeps the query in the URL, so results are shareable. Includes a detail page per resource, a collapsible mobile sidebar, a dark cyberpunk theme via CSS variables and a custom 404. The data layer is decoupled behind async functions, so the source can change without touching the UI.',
    impact: 'Every resource in one place — and any search result can be shared as a URL.',
    role: 'Full Stack Developer',
    year: '2026',
    status: 'COMPLETE',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'PostgreSQL', 'Vercel'],
    image: '/images/project-devteca.png',
    demo: 'https://devteca-ten.vercel.app/',
    repo: 'https://github.com/hstrelowdev/Devteca',
  },
  {
    id: 'back-agenda',
    code: 'API · BOOKING',
    title: 'back-agenda',
    summary: 'REST API for hourly appointment agendas across multiple businesses (salons, clinics, studios).',
    description:
      'Django 5.2 LTS + Django REST Framework, PostgreSQL 16 and Docker Compose, with JWT auth (SimpleJWT), OpenAPI docs via drf-spectacular and pytest/ruff quality gates. Currently at phase 0: the domain is modelled (businesses, services, professionals, schedules, appointments), the no-double-booking overlap rule works and is tested, and business endpoints are being activated phase by phase per PLAN.md.',
    impact: 'Core booking rules already pass automated tests — endpoints land phase by phase.',
    role: 'Backend Developer',
    year: '2026',
    status: 'ONGOING',
    stack: ['Python', 'Django', 'Django REST Framework', 'PostgreSQL', 'Docker', 'JWT', 'OpenAPI'],
    image: '/images/project-automation.png',
    demo: '',
    repo: 'https://github.com/hstrelowdev/back-agenda',
  },
  {
    id: 'death-taunt-vh',
    code: 'MOD · GAMING',
    title: 'DeathTauntVH',
    summary: 'Valheim mod that announces every player death on screen with a per-creature taunt sound.',
    description:
      'A Valheim mod (BepInEx + HarmonyX) that shows a red on-screen message for 5 seconds naming the player and what killed them — falling back to the creature name for environmental deaths (fire, poison, freezing, drowning), each with its own message. Sounds are drop-in .wav files named after each mob in a `sounds/` folder, with a `default.wav` fallback; messages follow the game language (Spanish or English). Ships without sounds on purpose.',
    impact: 'New taunt sounds need no code changes or recompiling — just drop the .wav file in.',
    role: 'Mod Developer (C#)',
    year: '2026',
    status: 'COMPLETE',
    stack: ['C#', 'BepInEx', 'HarmonyX'],
    image: '/images/p3-hero.png',
    demo: '',
    repo: 'https://github.com/hstrelowdev/deathTauntVH',
  },
]

export type Skill = { name: string; level: number; years: number; note?: string }

export type SkillGroup = {
  id: string
  title: string
  arcana: string
  skills: Skill[]
}

/** level: rank from 1 to 10. years: years of hands-on experience. */
export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    arcana: 'THE MAGICIAN',
    skills: [
      { name: 'JavaScript', level: 9, years: 6 },
      { name: 'React', level: 9, years: 3 },
      { name: 'TypeScript', level: 8, years: 3 },
      { name: 'Next.js', level: 8, years: 2 },
      { name: 'Tailwind CSS', level: 9, years: 2 },
      { name: 'React Native', level: 8, years: 2 },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    arcana: 'THE CHARIOT',
    skills: [
      { name: 'Python', level: 9, years: 3 },
      { name: 'Django', level: 9, years: 3 },
      { name: 'REST APIs', level: 9, years: 5 },
      { name: 'PostgreSQL', level: 8, years: 3 },
      { name: 'PHP', level: 7, years: 2 },
      { name: 'Laravel', level: 8, years: 2, note: 'Bitácora — internal requests app (roles + audit history)' },
      { name: 'SQLite', level: 7, years: 1 },
      { name: 'Node.js', level: 7, years: 3 },
    ],
  },
  {
    id: 'ai',
    title: 'AI-Assisted Development',
    arcana: 'THE WORLD',
    skills: [
      { name: 'SDD — Spec-Driven Development', level: 8, years: 1, note: 'specs → plan → tasks → implementation (see Bitácora, specs/)' },
      { name: 'OpenCode', level: 9, years: 1, note: 'Terminal coding agent — main driver in Bitácora' },
      { name: 'Claude Code', level: 8, years: 1 },
      { name: 'Codex', level: 8, years: 1 },
      { name: 'DeepSeek', level: 7, years: 1 },
      { name: 'Agents & LLMs', level: 8, years: 1, note: 'Multi-model by task: generate, review, refactor — always human-reviewed' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud, Deploy & Tools',
    arcana: 'THE STAR',
    skills: [
      { name: 'AWS', level: 8, years: 2, note: 'Cognito · CloudWatch · SNS · Elastic Beanstalk' },
      { name: 'Docker', level: 7, years: 2 },
      { name: 'CI/CD', level: 8, years: 2 },
      { name: 'Vercel', level: 8, years: 1, note: 'Devteca · this portfolio' },
      { name: 'Netlify', level: 7, years: 1 },
      { name: 'Git', level: 9, years: 6 },
      { name: 'GitHub', level: 9, years: 6, note: '@hstrelowdev' },
      { name: 'Linux', level: 7, years: 2 },
    ],
  },
]

export type Job = {
  company: string
  role: string
  start: string
  end: string
  current: boolean
  achievements: string[]
  stack: string[]
}

export const experience: Job[] = [
  {
    company: 'IBox Studio',
    role: 'Full Stack Developer',
    start: '2024',
    end: 'NOW',
    current: true,
    achievements: [
      'Shipped a landing page generator used across multiple industries',
      'Own features end to end, from database schema to deployment',
      'Set up CI/CD and Docker-based deploys for client projects',
    ],
    stack: ['Next.js', 'TypeScript', 'Django', 'AWS'],
  },
  {
    company: 'COSOF',
    role: 'Backend Developer',
    start: '2022',
    end: '2024',
    current: false,
    achievements: [
      'Built a healthcare ERP with national electronic invoicing',
      'Designed REST APIs and PostgreSQL models for clinical workflows',
      'Integrated AWS Cognito auth and CloudWatch / SNS monitoring',
    ],
    stack: ['Python', 'Django', 'PostgreSQL', 'AWS'],
  },
  {
    company: 'MRStelemed',
    role: 'Frontend & Mobile Developer',
    start: '2020',
    end: '2022',
    current: false,
    achievements: [
      'Delivered a React Native telemedicine app for iOS and Android',
      'Built reliable video consult and patient onboarding flows',
      'Created reusable React components shared across products',
    ],
    stack: ['React', 'React Native', 'JavaScript', 'PHP'],
  },
]
