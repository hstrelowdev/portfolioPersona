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
  github: 'https://github.com/hanstrelow',
  githubHandle: '@hanstrelow',
  linkedin: 'https://www.linkedin.com/in/hanstrelow',
  linkedinHandle: 'in/hanstrelow',
  // Place your CV PDF at public/cv/ with this exact filename.
  cvUrl: '/cv/hans-strelow-cabello-cv.pdf',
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
    id: 'landing-generator',
    code: 'REQ · WEB',
    title: 'Multi-industry Landing Page Generator',
    summary: 'Template engine that ships conversion-ready landing pages for any industry in minutes.',
    description:
      'A configurable generator that composes landing pages from industry presets — clinics, restaurants, real estate, SaaS. Content, theme and sections are driven by schema, rendered statically with Next.js and deployed per client with custom domains.',
    impact: 'One codebase reused across clinics, restaurants, real estate and SaaS clients.',
    role: 'Lead Full Stack Developer',
    year: '2025',
    status: 'ONGOING',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    image: '/images/project-landing.png',
    demo: '',
    repo: '',
  },
  {
    id: 'healthcare-erp',
    code: 'REQ · ERP',
    title: 'Healthcare ERP & Electronic Invoicing',
    summary: 'Clinic management platform with patient records, scheduling and compliant e-invoicing.',
    description:
      'An ERP for healthcare providers covering patients, appointments, inventory and billing. Integrated electronic invoicing with the national tax authority, role-based access and audit trails, backed by Django REST and a React admin.',
    impact: 'Clinics issue tax-compliant invoices straight from the same system they schedule in.',
    role: 'Backend & Integrations Developer',
    year: '2024',
    status: 'COMPLETE',
    stack: ['Python', 'Django', 'React', 'PostgreSQL', 'AWS Cognito', 'REST APIs'],
    image: '/images/project-erp.png',
    demo: '',
    repo: '',
  },
  {
    id: 'django-automations',
    code: 'REQ · OPS',
    title: 'Django Production Automations',
    summary: 'Scheduled jobs, alerting and deploy pipelines that keep production calm.',
    description:
      'A suite of management commands, task queues and CI/CD pipelines for Django services on Elastic Beanstalk. Includes CloudWatch dashboards, SNS alerting on failures and zero-downtime deploys via Docker images.',
    impact: 'Failures page the team through SNS, and releases ship with zero downtime.',
    role: 'DevOps / Backend Developer',
    year: '2024',
    status: 'COMPLETE',
    stack: ['Django', 'Docker', 'AWS Elastic Beanstalk', 'CloudWatch', 'SNS', 'CI/CD'],
    image: '/images/project-automation.png',
    demo: '',
    repo: '',
  },
  {
    id: 'mobile-app',
    code: 'REQ · APP',
    title: 'React Native Telemedicine App',
    summary: 'Cross-platform telemedicine app with video consults, chat and push notifications.',
    description:
      'A React Native app for iOS and Android that lets patients book consults, join video calls and receive prescriptions. Shared TypeScript domain models with the web dashboard and offline-friendly caching.',
    impact: 'A single codebase serving both iOS and Android patients.',
    role: 'Mobile Developer',
    year: '2021',
    status: 'COMPLETE',
    stack: ['React Native', 'TypeScript', 'Node.js', 'REST APIs'],
    image: '/images/project-mobile.png',
    demo: '',
    repo: '',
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
      { name: 'Node.js', level: 7, years: 3 },
      { name: 'PHP', level: 7, years: 2 },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud / DevOps',
    arcana: 'THE STAR',
    skills: [
      { name: 'AWS', level: 8, years: 2, note: 'Cognito · CloudWatch · SNS · Elastic Beanstalk' },
      { name: 'Docker', level: 7, years: 2 },
      { name: 'CI/CD', level: 8, years: 2 },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    arcana: 'THE HERMIT',
    skills: [
      { name: 'Git', level: 9, years: 6 },
      { name: 'GitHub', level: 9, years: 6 },
      { name: 'Postman', level: 8, years: 4 },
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
