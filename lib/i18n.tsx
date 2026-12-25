'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import {
  experience as baseExperience,
  profile as baseProfile,
  projects as baseProjects,
  sections as baseSections,
  skillGroups as baseSkillGroups,
  type Project,
  type SectionId,
  type SkillGroup,
} from './portfolio-data'

export type Lang = 'en' | 'es'

const STORAGE_KEY = 'site-lang'

const en = {
  skipToContent: 'SKIP TO CONTENT',
  nav: {
    mainMenu: 'MAIN MENU',
    navigate: 'NAVIGATE',
    select: 'SELECT',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    close: 'CLOSE',
    currentSection: '(current section)',
  },
  hud: {
    status: 'Status',
    availableForHire: 'AVAILABLE FOR HIRE',
    syncing: 'SYNCING',
    language: 'Language',
    periods: ['DARK HOUR', 'LATE NIGHT', 'EARLY MORNING', 'MORNING', 'DAYTIME', 'AFTER SCHOOL', 'EVENING'],
  },
  profile: {
    kicker: 'PROFILE',
    viewProjects: 'VIEW PROJECTS',
    downloadCv: 'DOWNLOAD CV',
    scrollParameters: 'SCROLL · PARAMETERS',
    parameters: 'PARAMETERS',
    years: 'YEARS',
    yr: 'YR',
    yrs: 'YRS',
    yearsWord: 'years',
    experienceSuffix: 'experience',
  },
  sections: {
    kicker: 'QUEST LOG',
    title: 'Projects',
  },
  about: {
    ariaLabel: 'About Hans Strelow',
    title: 'ABOUT ME',
    location: 'CHILE',
    bio: "I build web products end to end — from pixel-tight React interfaces to Django services and AWS infrastructure that keep running after midnight. I also mod Valheim in C# for fun, and I'm always learning something new.",
    rightNow: 'RIGHT NOW',
    now1Pre: 'Building ',
    now1Link: 'Devteca',
    now1Post: ', a developer resource library (Next.js + PostgreSQL).',
    now2: 'Shipping Bitácora, an internal requests app built spec-first with coding agents — OpenCode + SDD.',
    now3: 'Private work: Factory Magic, a template factory for landing pages and websites. Mentioned here, not linked.',
    aiWorkflow: 'AI WORKFLOW',
    workflowNote: 'specs → plan → tasks → implementation, always human-reviewed.',
    stack: 'STACK',
    downloadCv: 'DOWNLOAD CV',
  },
  detail: {
    role: 'ROLE',
    year: 'YEAR',
    impact: 'IMPACT',
    fullStack: 'FULL STACK',
    liveDemo: 'LIVE DEMO',
    github: 'GITHUB',
    demoPrivate: 'DEMO · PRIVATE',
    repoPrivate: 'REPO · PRIVATE',
    liveDemoAria: 'Live demo of',
    opensNewTab: '(opens in a new tab)',
    missionDetail: 'MISSION DETAIL',
  },
  skills: {
    kicker: 'PERSONA',
    title: 'Parameters',
    intro: 'Rank from LV 1 to LV 10, with years of hands-on experience next to each skill.',
    levelText: 'Level {level} of {max}, {years} {yearsWord}',
  },
  timeline: {
    kicker: 'CHRONOLOGY',
    title: 'Experience',
    present: 'PRESENT',
    current: 'CURRENT',
    achievementsAt: 'Achievements at',
  },
  contact: {
    kicker: 'SOCIAL LINK',
    title: 'Contact',
    headlineA: 'I am thou, thou art I.',
    headlineB: "Let's build something",
    headlineC: 'after midnight.',
    intro: 'Pick a channel or send a message straight from the phone. It opens your mail app with everything filled in.',
    online: 'ONLINE',
    messagesAria: 'Messages from Hans',
    greeting: [
      "Hey! I'm open to full-time roles, freelance missions and collaborations.",
      'Message me below or reach out on any channel. I usually reply within a day.',
    ],
    channelsAria: 'Contact channels',
    newMessage: 'NEW MESSAGE',
    name: 'NAME',
    email: 'EMAIL',
    message: 'MESSAGE',
    placeholder: 'Tell me about your project…',
    sendAria: 'Send message',
    sentNote: 'Your mail app should open with the message ready.',
    subjectFrom: 'Portfolio message from',
  },
  hero: {
    arcana: 'ARCANA · THE FOOL',
    artAlt: 'Protagonist character art with headphones, lit in cyan',
    silhouette: 'Geometric protagonist silhouette',
  },
  player: {
    ariaLabel: 'Soundtrack player',
    soundtrack: 'SOUNDTRACK',
    tracklist: 'TRACKLIST',
    officialVideo: 'OFFICIAL VIDEO · YOUTUBE',
    statusBlocked: 'YOUTUBE BLOCKED · OPEN ON YOUTUBE',
    statusUnavailable: 'UNAVAILABLE · OPEN ON YOUTUBE',
    nowPlaying: 'NOW PLAYING',
    tapPlay: 'TAP PLAY TO START',
    paused: 'PAUSED · PRESS PLAY',
    noVideo: 'NO VIDEO',
    openPlayerPlaying: 'Open soundtrack player. Now playing',
    openPlayerPaused: 'Open soundtrack player. Paused',
    minimize: 'Minimize soundtrack player',
    shuffle: 'Shuffle',
    previous: 'Previous track',
    next: 'Next track',
    play: 'Play',
    pause: 'Pause',
    hideList: 'Hide tracklist',
    showList: 'Show tracklist',
    mute: 'Mute',
    unmute: 'Unmute',
    seek: 'Seek',
    volume: 'Volume',
    watchOnYt: 'Watch on YouTube',
    watchTitle: 'Watch',
  },
}

type Dict = typeof en

const es: Dict = {
  skipToContent: 'SALTAR AL CONTENIDO',
  nav: {
    mainMenu: 'MENÚ PRINCIPAL',
    navigate: 'NAVEGAR',
    select: 'SELECCIONAR',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    close: 'CERRAR',
    currentSection: '(sección actual)',
  },
  hud: {
    status: 'Estado',
    availableForHire: 'DISPONIBLE PARA TRABAJAR',
    syncing: 'SINCRONIZANDO',
    language: 'Idioma',
    periods: ['HORA OSCURA', 'MADRUGADA', 'TEMPRANO', 'MAÑANA', 'DÍA', 'DESPUÉS DEL COLEGIO', 'TARDE'],
  },
  profile: {
    kicker: 'PERFIL',
    viewProjects: 'VER PROYECTOS',
    downloadCv: 'DESCARGAR CV',
    scrollParameters: 'DESLIZA · PARÁMETROS',
    parameters: 'PARÁMETROS',
    years: 'AÑOS',
    yr: 'AÑO',
    yrs: 'AÑOS',
    yearsWord: 'años',
    experienceSuffix: 'de experiencia',
  },
  sections: {
    kicker: 'REGISTRO DE MISIONES',
    title: 'Proyectos',
  },
  about: {
    ariaLabel: 'Sobre Hans Strelow',
    title: 'SOBRE MÍ',
    location: 'CHILE',
    bio: 'Construyo productos web de principio a fin — desde interfaces React pulidas al píxel hasta servicios Django e infraestructura AWS que siguen corriendo después de medianoche. También modeo Valheim en C# por diversión y siempre estoy aprendiendo algo nuevo.',
    rightNow: 'AHORA MISMO',
    now1Pre: 'Construyendo ',
    now1Link: 'Devteca',
    now1Post: ', una biblioteca de recursos para developers (Next.js + PostgreSQL).',
    now2: 'Desarrollando Bitácora, una app interna de solicitudes construida spec-first con agentes de código — OpenCode + SDD.',
    now3: 'Trabajo privado: Factory Magic, una fábrica de plantillas para landings y sitios web. Mencionado aquí, sin links.',
    aiWorkflow: 'FLUJO CON IA',
    workflowNote: 'specs → plan → tareas → implementación, siempre con revisión humana.',
    stack: 'STACK',
    downloadCv: 'DESCARGAR CV',
  },
  detail: {
    role: 'ROL',
    year: 'AÑO',
    impact: 'IMPACTO',
    fullStack: 'FULL STACK',
    liveDemo: 'DEMO EN VIVO',
    github: 'GITHUB',
    demoPrivate: 'DEMO · PRIVADO',
    repoPrivate: 'REPO · PRIVADO',
    liveDemoAria: 'Demo en vivo de',
    opensNewTab: '(se abre en una pestaña nueva)',
    missionDetail: 'DETALLE DE LA MISIÓN',
  },
  skills: {
    kicker: 'PERSONA',
    title: 'Parámetros',
    intro: 'Rango del LV 1 al LV 10, con los años de experiencia práctica junto a cada skill.',
    levelText: 'Nivel {level} de {max}, {years} {yearsWord}',
  },
  timeline: {
    kicker: 'CRONOLOGÍA',
    title: 'Experiencia',
    present: 'PRESENTE',
    current: 'ACTUAL',
    achievementsAt: 'Logros en',
  },
  contact: {
    kicker: 'ENLACE SOCIAL',
    title: 'Contacto',
    headlineA: 'Soy tú, tú eres yo.',
    headlineB: 'Construyamos algo',
    headlineC: 'después de medianoche.',
    intro: 'Elige un canal o envíame un mensaje desde el teléfono. Se abrirá tu app de correo con todo listo.',
    online: 'EN LÍNEA',
    messagesAria: 'Mensajes de Hans',
    greeting: [
      '¡Hola! Estoy abierto a roles full-time, misiones freelance y colaboraciones.',
      'Escríbeme abajo o por cualquier canal. Normalmente respondo en menos de un día.',
    ],
    channelsAria: 'Canales de contacto',
    newMessage: 'NUEVO MENSAJE',
    name: 'NOMBRE',
    email: 'EMAIL',
    message: 'MENSAJE',
    placeholder: 'Cuéntame sobre tu proyecto…',
    sendAria: 'Enviar mensaje',
    sentNote: 'Tu app de correo debería abrirse con el mensaje listo.',
    subjectFrom: 'Mensaje desde el portfolio de',
  },
  hero: {
    arcana: 'ARCANA · EL LOCO',
    artAlt: 'Arte del protagonista con audífonos, iluminado en cian',
    silhouette: 'Silueta geométrica del protagonista',
  },
  player: {
    ariaLabel: 'Reproductor de banda sonora',
    soundtrack: 'BANDA SONORA',
    tracklist: 'LISTA DE TEMAS',
    officialVideo: 'VIDEO OFICIAL · YOUTUBE',
    statusBlocked: 'YOUTUBE BLOQUEADO · ABRIR EN YOUTUBE',
    statusUnavailable: 'NO DISPONIBLE · ABRIR EN YOUTUBE',
    nowPlaying: 'REPRODUCIENDO',
    tapPlay: 'TOCA PLAY PARA EMPEZAR',
    paused: 'PAUSADO · PRESIONA PLAY',
    noVideo: 'SIN VIDEO',
    openPlayerPlaying: 'Abrir reproductor. Reproduciendo',
    openPlayerPaused: 'Abrir reproductor. Pausado',
    minimize: 'Minimizar reproductor',
    shuffle: 'Aleatorio',
    previous: 'Tema anterior',
    next: 'Tema siguiente',
    play: 'Reproducir',
    pause: 'Pausar',
    hideList: 'Ocultar lista de temas',
    showList: 'Mostrar lista de temas',
    mute: 'Silenciar',
    unmute: 'Activar sonido',
    seek: 'Buscar',
    volume: 'Volumen',
    watchOnYt: 'Ver en YouTube',
    watchTitle: 'Ver',
  },
}

export const dictionaries: Record<Lang, Dict> = { en, es }

interface LangContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
  toggleLang: () => void
  t: Dict
}

const LangContext = createContext<LangContextValue>({
  lang: 'en',
  setLang: () => {},
  toggleLang: () => {},
  t: en,
})

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en')

  useEffect(() => {
    let initial: Lang = 'en'
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY)
      if (stored === 'en' || stored === 'es') initial = stored
      else if (window.navigator.language.toLowerCase().startsWith('es')) initial = 'es'
    } catch {
      // storage unavailable — keep default
    }
    setLangState(initial)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // storage unavailable — language still applies for the session
    }
  }, [])

  const toggleLang = useCallback(() => {
    setLang(lang === 'en' ? 'es' : 'en')
  }, [lang, setLang])

  const value = useMemo<LangContextValue>(
    () => ({ lang, setLang, toggleLang, t: dictionaries[lang] }),
    [lang, setLang, toggleLang],
  )

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang() {
  return useContext(LangContext)
}

// --- Localized portfolio content (Spanish overrides over the English base) ---

type SectionOverride = Partial<(typeof baseSections)[number]>
const sectionEs: Record<string, SectionOverride> = {
  home: { label: 'INICIO', short: 'INICIO', sub: 'PERFIL' },
  projects: { label: 'PROYECTOS', short: 'PROYECTOS', sub: 'MISIONES' },
  skills: { label: 'HABILIDADES', short: 'STATS', sub: 'PARÁMETROS' },
  experience: { label: 'EXPERIENCIA', short: 'HISTORIAL', sub: 'CRONOLOGÍA' },
  contact: { label: 'CONTACTO', short: 'LINK', sub: 'CONTACTO' },
}

export function useLocalizedSections() {
  const { lang } = useLang()
  return useMemo(
    () =>
      baseSections.map((s) =>
        lang === 'es' ? { ...s, ...(sectionEs[s.id] ?? {}) } : s,
      ),
    [lang],
  )
}

export function useLocalizedProfile() {
  const { lang } = useLang()
  return useMemo(
    () =>
      lang === 'es'
        ? {
            ...baseProfile,
            role: 'Desarrollador Full Stack',
            bio: 'Construyo productos de principio a fin — desde interfaces React pulidas al píxel hasta servicios Django e infraestructura AWS que siguen corriendo después de medianoche.',
          }
        : baseProfile,
    [lang],
  )
}

type ProjectOverride = Partial<Pick<Project, 'summary' | 'description' | 'impact' | 'role'>>
const projectEs: Record<string, ProjectOverride> = {
  'factory-magic': {
    summary: 'Fábrica privada de plantillas: una colección reutilizable de landings y sitios web generados.',
    description:
      'Una colección privada de plantillas web generadas — landings y sitios compuestos de antemano y adaptados por marca o rubro, en vez de partir cada proyecto desde cero. El repositorio se mantiene privado, así que esto es solo un resumen general.',
    impact: 'Una biblioteca de plantillas reutilizable en vez de páginas únicas hechas desde cero.',
    role: 'Creador y Desarrollador Full Stack',
  },
  bitacora: {
    summary: 'Sistema interno de solicitudes de trabajo con roles, filtros e historial automático de cada cambio.',
    description:
      'App Laravel + SQLite para registrar, asignar y dar seguimiento a solicitudes de trabajo organizadas por rubro, empresa y empleo, filtrables por estado, fecha y responsable. Roles: admin (CRUD completo) y gestor (sin eliminar — las rutas responden 403). Cada edición se registra automáticamente con su valor anterior y nuevo. Construida como proyecto de aprendizaje asistido por IA: OpenCode + LLM bajo un flujo Spec-Driven Development (specs en `specs/` → plan → tareas → implementación), con revisión humana en cada paso.',
    impact: 'Una herramienta interna real construida spec-first con agentes de código, no un CRUD de juguete.',
    role: 'Desarrollador Full Stack',
  },
  devteca: {
    summary: 'Biblioteca de recursos para developers — frameworks, herramientas y sitios de práctica en un catálogo buscable.',
    description:
      'Los recursos para desarrolladores están dispersos por todos lados, así que Devteca los reúne en fichas cortas por categoría (frameworks, herramientas, sitios, práctica, IA) con enlace directo. La búsqueda ignora mayúsculas y tildes y guarda la consulta en la URL, para compartir resultados. Incluye página de detalle por recurso, sidebar móvil colapsable, tema oscuro cyberpunk con variables CSS y 404 personalizada. La capa de datos está desacoplada en funciones async, así que la fuente puede cambiar sin tocar la interfaz.',
    impact: 'Todos los recursos en un solo lugar — y cualquier búsqueda se comparte por URL.',
    role: 'Desarrollador Full Stack',
  },
  'back-agenda': {
    summary: 'API REST de agendas de turnos por hora para múltiples negocios (peluquerías, clínicas, estudios).',
    description:
      'Django 5.2 LTS + Django REST Framework, PostgreSQL 16 y Docker Compose, con auth JWT (SimpleJWT), documentación OpenAPI vía drf-spectacular y controles de calidad pytest/ruff. Hoy en fase 0: el dominio está modelado (negocios, servicios, profesionales, horarios y citas), la regla de no doble-reserva funciona y está testeada, y los endpoints de negocio se activan fase a fase según PLAN.md.',
    impact: 'Las reglas centrales de reserva ya pasan tests automatizados — los endpoints llegan fase a fase.',
    role: 'Desarrollador Backend',
  },
  'death-taunt-vh': {
    summary: 'Mod de Valheim que anuncia cada muerte en pantalla con un sonido de burla según la criatura.',
    description:
      'Mod de Valheim (BepInEx + HarmonyX) que muestra un mensaje rojo en pantalla por 5 segundos con el nombre del jugador y qué lo mató — con nombre de la criatura para muertes ambientales (fuego, veneno, congelamiento, ahogamiento), cada una con su propio mensaje. Los sonidos son archivos .wav con el nombre de cada mob en una carpeta `sounds/`, con `default.wav` de respaldo; los mensajes siguen el idioma del juego (español o inglés). Se distribuye sin sonidos a propósito.',
    impact: 'Sonidos nuevos sin tocar código ni recompilar — solo soltar el .wav en la carpeta.',
    role: 'Desarrollador de Mods (C#)',
  },
}

export function useLocalizedProjects() {
  const { lang } = useLang()
  return useMemo(
    () => baseProjects.map((p) => (lang === 'es' ? { ...p, ...(projectEs[p.id] ?? {}) } : p)),
    [lang],
  )
}

const skillGroupTitleEs: Record<string, string> = {
  frontend: 'Frontend',
  backend: 'Backend',
  ai: 'Desarrollo con IA',
  cloud: 'Nube, Deploy y Herramientas',
}

const skillNoteEs: Record<string, string> = {
  Laravel: 'Bitácora — app interna de solicitudes (roles + historial)',
  'SDD — Spec-Driven Development': 'specs → plan → tareas → implementación (ver Bitácora, specs/)',
  OpenCode: 'Agente de código en terminal — motor principal en Bitácora',
  'Agents & LLMs': 'Multi-modelo según la tarea: generar, revisar, refactorizar — siempre con revisión humana',
}

export function useLocalizedSkillGroups(): SkillGroup[] {
  const { lang } = useLang()
  return useMemo(() => {
    if (lang !== 'es') return baseSkillGroups
    return baseSkillGroups.map((group) => ({
      ...group,
      title: skillGroupTitleEs[group.id] ?? group.title,
      skills: group.skills.map((skill) => ({
        ...skill,
        note: skillNoteEs[skill.name] ?? skill.note,
      })),
    }))
  }, [lang])
}

const experienceEs: Record<string, { role: string; achievements: string[] }> = {
  'IBox Studio': {
    role: 'Desarrollador Full Stack',
    achievements: [
      'Lancé un generador de landing pages usado en múltiples rubros',
      'Fui dueño de features de punta a punta, desde el schema hasta el despliegue',
      'Configuré CI/CD y despliegues con Docker para proyectos de clientes',
    ],
  },
  COSOF: {
    role: 'Desarrollador Backend',
    achievements: [
      'Construí un ERP de salud con facturación electrónica nacional',
      'Diseñé APIs REST y modelos PostgreSQL para flujos clínicos',
      'Integré autenticación AWS Cognito y monitoreo CloudWatch / SNS',
    ],
  },
  MRStelemed: {
    role: 'Desarrollador Frontend & Mobile',
    achievements: [
      'Entregué una app de telemedicina React Native para iOS y Android',
      'Construí flujos confiables de videoconsulta y registro de pacientes',
      'Creé componentes React reutilizables compartidos entre productos',
    ],
  },
}

export function useLocalizedExperience() {
  const { lang } = useLang()
  return useMemo(
    () =>
      baseExperience.map((job) =>
        lang === 'es' ? { ...job, ...(experienceEs[job.company] ?? {}) } : job,
      ),
    [lang],
  )
}

export type { SectionId }
