'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ExternalLink,
  ListMusic,
  Minus,
  Music,
  Pause,
  Play,
  Shuffle,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { soundtrack, youtubeUrl } from '@/lib/soundtrack'
import { useLang } from '@/lib/i18n'

type View = 'full' | 'mini'

// --- Minimal YouTube IFrame API surface (no @types/youtube in this repo) ---
interface YTPlayer {
  cueVideoById: (videoId: string) => void
  loadVideoById: (videoId: string) => void
  playVideo: () => void
  pauseVideo: () => void
  seekTo: (seconds: number, allowSeekAhead: boolean) => void
  setVolume: (volume: number) => void
  mute: () => void
  unMute: () => void
  getCurrentTime: () => number
  getDuration: () => number
  getPlayerState: () => number
  destroy: () => void
}

interface YTNamespace {
  Player: new (
    elementId: string,
    options: {
      width?: string | number
      height?: string | number
      playerVars?: Record<string, string | number>
      events?: {
        onReady?: (e: { target: YTPlayer }) => void
        onStateChange?: (e: { target: YTPlayer; data: number }) => void
        onError?: (e: { target: YTPlayer; data: number }) => void
        onAutoplayBlocked?: (e: { target: YTPlayer }) => void
      }
    },
  ) => YTPlayer
}

declare global {
  interface Window {
    YT?: YTNamespace
    onYouTubeIframeAPIReady?: () => void
  }
}

const YT_PLAYER_ELEMENT_ID = 'p3-yt-player'
const YT_ENDED = 0
const YT_PLAYING = 1
const YT_PAUSED = 2

let ytApiPromise: Promise<YTNamespace> | null = null

function loadYouTubeApi(): Promise<YTNamespace> {
  if (typeof window === 'undefined') return Promise.reject(new Error('No window'))
  if (window.YT?.Player) return Promise.resolve(window.YT)
  if (ytApiPromise) return ytApiPromise

  ytApiPromise = new Promise<YTNamespace>((resolve, reject) => {
    const previous = window.onYouTubeIframeAPIReady
    window.onYouTubeIframeAPIReady = () => {
      previous?.()
      if (window.YT?.Player) resolve(window.YT)
      else reject(new Error('YouTube API unavailable'))
    }
    const script = document.createElement('script')
    script.src = 'https://www.youtube.com/iframe_api'
    script.async = true
    script.onerror = () => {
      ytApiPromise = null
      reject(new Error('YouTube API failed to load'))
    }
    document.head.appendChild(script)
  })
  return ytApiPromise
}

const EQ_BARS = [
  { dur: '0.62s', delay: '0s' },
  { dur: '0.48s', delay: '-0.2s' },
  { dur: '0.71s', delay: '-0.35s' },
  { dur: '0.55s', delay: '-0.1s' },
  { dur: '0.66s', delay: '-0.45s' },
  { dur: '0.5s', delay: '-0.28s' },
]

const pad = (n: number) => String(n).padStart(2, '0')

function Equalizer({ playing, size = 'md' }: { playing: boolean; size?: 'sm' | 'md' }) {
  return (
    <span
      aria-hidden
      data-playing={playing}
      className={`p3-eq flex -skew-x-12 items-end gap-[3px] ${size === 'sm' ? 'h-4' : 'h-8'}`}
    >
      {EQ_BARS.map((bar, i) => (
        <span
          key={i}
          className={`p3-eq-bar h-full ${size === 'sm' ? 'w-[3px]' : 'w-1.5'} ${i % 2 === 0 ? 'bg-primary' : 'bg-foreground'}`}
          style={{ ['--dur' as string]: bar.dur, ['--delay' as string]: bar.delay }}
        />
      ))}
    </span>
  )
}

function IconButton({
  label,
  onClick,
  active,
  pressed,
  children,
}: {
  label: string
  onClick: () => void
  active?: boolean
  pressed?: boolean
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={pressed}
      title={label}
      className={`grid size-8 -skew-x-12 place-items-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
        active ? 'bg-primary text-primary-foreground' : 'text-foreground hover:bg-foreground/10 hover:text-primary'
      }`}
    >
      <span className="skew-x-12">{children}</span>
    </button>
  )
}

export function SoundtrackPlayer() {
  const { t: dict } = useLang()
  const playerRef = useRef<YTPlayer | null>(null)
  const creatingRef = useRef(false)
  const pendingRef = useRef<{ index: number; play: boolean } | null>(null)
  const [index, setIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [playerReady, setPlayerReady] = useState(false)
  const [missing, setMissing] = useState<number[]>([])
  const [blocked, setBlocked] = useState(false)
  const [ytFailed, setYtFailed] = useState(false)
  const [shuffle, setShuffle] = useState(false)
  const [volume, setVolume] = useState(0.7)
  const [muted, setMuted] = useState(false)
  const [progress, setProgress] = useState(0)
  const [listOpen, setListOpen] = useState(false)
  const [view, setView] = useState<View>('mini')
  const miniRef = useRef<HTMLButtonElement>(null)
  const playRef = useRef<HTMLButtonElement>(null)
  const viewChangedByUser = useRef(false)

  // Live refs for callbacks registered once with the YouTube player.
  const indexRef = useRef(index)
  indexRef.current = index
  const shuffleRef = useRef(shuffle)
  shuffleRef.current = shuffle
  const isPlayingRef = useRef(isPlaying)
  isPlayingRef.current = isPlaying
  const volumeRef = useRef(volume)
  volumeRef.current = volume
  const mutedRef = useRef(muted)
  mutedRef.current = muted

  const track = soundtrack[index]
  const isMissing = missing.includes(index)

  const applyVolume = useCallback((player: YTPlayer) => {
    player.setVolume(Math.round(volumeRef.current * 100))
    if (mutedRef.current) player.mute()
    else player.unMute()
  }, [])

  const ensurePlayer = useCallback(async () => {
    if (playerRef.current || creatingRef.current) return
    creatingRef.current = true
    try {
      const YT = await loadYouTubeApi()
      if (playerRef.current || !document.getElementById(YT_PLAYER_ELEMENT_ID)) return
      new YT.Player(YT_PLAYER_ELEMENT_ID, {
        width: '100%',
        height: 200,
        playerVars: {
          controls: 0,
          playsinline: 1,
          rel: 0,
          modestbranding: 1,
          origin: window.location.origin,
        },
        events: {
          onReady: (e) => {
            playerRef.current = e.target
            setPlayerReady(true)
            setYtFailed(false)
            applyVolume(e.target)
            const pending = pendingRef.current
            pendingRef.current = null
            const targetIndex = pending?.index ?? indexRef.current
            if (pending?.play) e.target.loadVideoById(soundtrack[targetIndex].videoId)
            else e.target.cueVideoById(soundtrack[targetIndex].videoId)
          },
          onStateChange: (e) => {
            if (e.data === YT_PLAYING) {
              setIsPlaying(true)
              setBlocked(false)
            } else if (e.data === YT_PAUSED) {
              setIsPlaying(false)
            } else if (e.data === YT_ENDED) {
              setIsPlaying(false)
              goToRef.current(pickNextRef.current(1), true)
            }
          },
          onError: () => {
            setIsPlaying(false)
            const i = indexRef.current
            setMissing((m) => (m.includes(i) ? m : [...m, i]))
          },
          onAutoplayBlocked: () => {
            setBlocked(true)
            setIsPlaying(false)
          },
        },
      })
    } catch {
      setYtFailed(true)
    } finally {
      creatingRef.current = false
    }
  }, [applyVolume])

  const pickNext = useCallback(
    (dir: 1 | -1) => {
      const total = soundtrack.length
      if (shuffleRef.current && total > 1) {
        let next = indexRef.current
        while (next === indexRef.current) next = Math.floor(Math.random() * total)
        return next
      }
      return (indexRef.current + dir + total) % total
    },
    [],
  )

  const goTo = useCallback(
    (next: number, play: boolean) => {
      setProgress(0)
      const player = playerRef.current
      if (next === indexRef.current) {
        if (play) {
          setMissing((m) => m.filter((i) => i !== next))
          if (player) {
            player.seekTo(0, true)
            player.playVideo()
          } else {
            pendingRef.current = { index: next, play: true }
            void ensurePlayer()
          }
        }
        return
      }
      pendingRef.current = { index: next, play }
      indexRef.current = next
      setIndex(next)
      if (player) {
        if (play) player.loadVideoById(soundtrack[next].videoId)
        else player.cueVideoById(soundtrack[next].videoId)
      } else if (play) {
        void ensurePlayer()
      }
    },
    [ensurePlayer],
  )

  const pickNextRef = useRef(pickNext)
  pickNextRef.current = pickNext
  const goToRef = useRef(goTo)
  goToRef.current = goTo

  const changeView = (next: View) => {
    viewChangedByUser.current = true
    if (next === 'mini') {
      setListOpen(false)
      // The embedded player needs a visible viewport (>= 200x200), so the
      // mini view cannot keep it playing off-screen: pause instead.
      if (isPlayingRef.current) playerRef.current?.pauseVideo()
    }
    setView(next)
  }

  useEffect(() => {
    if (!viewChangedByUser.current) return
    ;(view === 'full' ? playRef : miniRef).current?.focus()
  }, [view])

  // Create the YouTube player lazily the first time the full view opens,
  // while the video area is actually visible.
  useEffect(() => {
    if (view === 'full') void ensurePlayer()
  }, [view, ensurePlayer])

  useEffect(() => {
    const player = playerRef.current
    if (!player || !playerReady) return
    applyVolume(player)
  }, [volume, muted, playerReady, applyVolume])

  // Progress polling (YouTube has no timeupdate event).
  useEffect(() => {
    if (!isPlaying || !playerReady) return
    const id = window.setInterval(() => {
      const player = playerRef.current
      if (!player) return
      const duration = player.getDuration()
      setProgress(duration ? player.getCurrentTime() / duration : 0)
    }, 250)
    return () => window.clearInterval(id)
  }, [isPlaying, playerReady])

  useEffect(() => {
    return () => {
      try {
        playerRef.current?.destroy()
      } catch {
        // Player may already be gone on unmount.
      }
      playerRef.current = null
    }
  }, [])

  const togglePlay = () => {
    const player = playerRef.current
    if (isPlaying && player) {
      player.pauseVideo()
      return
    }
    if (!player) {
      pendingRef.current = { index, play: true }
      setProgress(0)
      void ensurePlayer()
      return
    }
    if (isMissing) {
      setMissing((m) => m.filter((i) => i !== index))
      player.loadVideoById(track.videoId)
      return
    }
    player.playVideo()
  }

  const handlePrev = () => {
    const player = playerRef.current
    if (player && player.getCurrentTime() > 3) {
      player.seekTo(0, true)
      return
    }
    goTo(pickNext(-1), isPlaying)
  }

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const player = playerRef.current
    if (!player || !playerReady) return
    const rect = e.currentTarget.getBoundingClientRect()
    if (!rect.width) return
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width))
    const duration = player.getDuration()
    if (duration) player.seekTo(ratio * duration, true)
    setProgress(ratio)
  }

  const status = ytFailed
    ? dict.player.statusBlocked
    : isMissing
      ? dict.player.statusUnavailable
      : isPlaying
        ? dict.player.nowPlaying
        : blocked
          ? dict.player.tapPlay
          : dict.player.paused

  const fullClass = view === 'full' ? 'flex' : 'hidden'
  const miniClass = view === 'mini' ? 'flex' : 'hidden'

  return (
    <aside aria-label={dict.player.ariaLabel} className="fixed right-3 bottom-[4.5rem] z-30 sm:right-5 sm:bottom-[4.5rem]">
      <button
        ref={miniRef}
        type="button"
        onClick={() => changeView('full')}
        aria-expanded={false}
        aria-label={`${isPlaying ? dict.player.openPlayerPlaying : dict.player.openPlayerPaused}: ${track.title}`}
        title={dict.player.soundtrack}
        className={`${miniClass} size-12 -skew-x-12 items-center justify-center border-2 border-primary bg-card/85 shadow-[4px_4px_0_var(--accent)] backdrop-blur-md transition-colors hover:bg-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary`}
      >
        <span className="skew-x-12">
          {isPlaying ? <Equalizer playing size="sm" /> : <Music className="size-5 text-primary" aria-hidden />}
        </span>
      </button>

      <div className={`${fullClass} w-[min(22rem,calc(100vw-1.5rem))] flex-col items-end gap-2`}>
        <AnimatePresence>
          {listOpen && (
            <motion.div
              id="soundtrack-list"
              initial={{ opacity: 0, x: 40, skewX: -10 }}
              animate={{ opacity: 1, x: 0, skewX: -6 }}
              exit={{ opacity: 0, x: 40, skewX: -10 }}
              transition={{ duration: 0.22, ease: [0.2, 0.9, 0.2, 1] }}
              className="w-[92%] border-l-4 border-accent bg-card/90 p-2 backdrop-blur-md"
            >
              <p className="skew-x-6 px-2 pb-2 text-xs font-bold tracking-[0.3em] text-primary">{dict.player.tracklist}</p>
              <ol className="flex skew-x-6 flex-col gap-1">
                {soundtrack.map((t, i) => {
                  const current = i === index
                  return (
                    <li key={t.videoId}>
                      <button
                        type="button"
                        onClick={() => goTo(i, true)}
                        aria-current={current ? 'true' : undefined}
                        className={`flex w-full items-center gap-3 px-2 py-1.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-primary ${
                          current ? 'bg-primary text-primary-foreground' : 'hover:bg-foreground/10'
                        }`}
                      >
                        <span className="font-display text-base">{pad(i + 1)}</span>
                        <span className="min-w-0 flex-1 truncate text-sm font-semibold">{t.title}</span>
                        <span
                          className={`text-[10px] font-bold tracking-widest ${
                            missing.includes(i) ? 'text-accent' : current ? 'text-primary-foreground' : 'text-muted-foreground'
                          }`}
                        >
                          {missing.includes(i) ? dict.player.noVideo : t.tag}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ol>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="clip-walkman w-full bg-primary p-0.5 shadow-[0_0_32px_-8px_var(--primary)]">
          <div className="clip-walkman p3-glass flex flex-col gap-3 px-5 py-3.5">
            {/* YouTube viewport (minimum 200px tall per YouTube embed rules),
                full-bleed inside the walkman card. */}
            <div className="relative -mx-5 -mt-3.5 mb-1 h-[200px] overflow-hidden bg-black">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://i.ytimg.com/vi/${track.videoId}/hqdefault.jpg`}
                alt=""
                aria-hidden
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
                  playerReady ? 'opacity-0' : 'opacity-100'
                }`}
              />
              {!playerReady && (
                <span className="absolute bottom-2 left-3 bg-black/70 px-2 py-0.5 text-[10px] font-bold tracking-[0.25em] text-primary">
                  {dict.player.officialVideo}
                </span>
              )}
              <div id={YT_PLAYER_ELEMENT_ID} className="absolute inset-0 [&>iframe]:block" />
            </div>

            <div className="flex items-center justify-between gap-3">
              <p className="flex items-center gap-2 text-[11px] font-bold tracking-[0.3em] text-primary">
                <span className="clip-triangle h-2.5 w-2 bg-accent" aria-hidden />
                {dict.player.soundtrack}
              </p>
              <div className="flex items-center gap-2">
                <span className="font-display text-sm text-muted-foreground">
                  <span className="text-foreground">{pad(index + 1)}</span>/{pad(soundtrack.length)}
                </span>
                <a
                  href={youtubeUrl(track.videoId)}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${dict.player.watchOnYt}: ${track.title}`}
                  title={dict.player.watchOnYt}
                  className="grid size-6 place-items-center text-muted-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <ExternalLink className="size-3.5" aria-hidden />
                </a>
                <button
                  type="button"
                  onClick={() => changeView('mini')}
                  aria-label={dict.player.minimize}
                  className="grid size-6 place-items-center text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <Minus className="size-4" aria-hidden />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Equalizer playing={isPlaying} />
              <div className="min-w-0 flex-1" aria-live="polite">
                <p className="truncate font-display text-xl leading-tight tracking-wide uppercase">{track.title}</p>
                <p
                  className={`truncate text-[11px] font-bold tracking-[0.2em] ${
                    isMissing || ytFailed ? 'text-accent' : isPlaying ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  {status}
                </p>
              </div>
            </div>

            <div
              role="slider"
              tabIndex={0}
              aria-label={dict.player.seek}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress * 100)}
              title={dict.player.seek}
              onClick={handleSeek}
              onKeyDown={(e) => {
                const player = playerRef.current
                if (!player || !playerReady) return
                if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
                e.preventDefault()
                const delta = e.key === 'ArrowRight' ? 5 : -5
                player.seekTo(Math.max(0, player.getCurrentTime() + delta), true)
              }}
              className="h-1 -skew-x-[30deg] cursor-pointer bg-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <div
                className="h-full origin-left bg-primary transition-transform duration-200"
                style={{ transform: `scaleX(${progress})` }}
              />
            </div>

            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-0.5">
                <IconButton label={dict.player.shuffle} onClick={() => setShuffle((s) => !s)} active={shuffle} pressed={shuffle}>
                  <Shuffle className="size-4" aria-hidden />
                </IconButton>
                <IconButton label={dict.player.previous} onClick={handlePrev}>
                  <SkipBack className="size-4" aria-hidden />
                </IconButton>
                <button
                  ref={playRef}
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? dict.player.pause : dict.player.play}
                  className={`mx-1 grid h-9 w-12 -skew-x-12 place-items-center bg-foreground text-background transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    !isPlaying && !isMissing && !ytFailed ? 'shadow-[3px_3px_0_var(--accent)]' : ''
                  }`}
                >
                  <span className="skew-x-12">
                    {isPlaying ? (
                      <Pause className="size-5 fill-current" aria-hidden />
                    ) : (
                      <Play className="size-5 fill-current" aria-hidden />
                    )}
                  </span>
                </button>
                <IconButton label={dict.player.next} onClick={() => goTo(pickNext(1), isPlaying)}>
                  <SkipForward className="size-4" aria-hidden />
                </IconButton>
                <IconButton
                  label={listOpen ? dict.player.hideList : dict.player.showList}
                  onClick={() => setListOpen((o) => !o)}
                  active={listOpen}
                  pressed={listOpen}
                >
                  <ListMusic className="size-4" aria-hidden />
                </IconButton>
              </div>

              <div className="flex items-center gap-1">
                <IconButton label={muted ? dict.player.unmute : dict.player.mute} onClick={() => setMuted((m) => !m)} pressed={muted}>
                  {muted || volume === 0 ? (
                    <VolumeX className="size-4" aria-hidden />
                  ) : (
                    <Volume2 className="size-4" aria-hidden />
                  )}
                </IconButton>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={muted ? 0 : volume}
                  onChange={(e) => {
                    const next = Number(e.target.value)
                    setVolume(next)
                    setMuted(next === 0)
                  }}
                  aria-label={dict.player.volume}
                  className="h-1 w-16 cursor-pointer accent-primary"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}
