'use client'

import { useCallback, useEffect, useRef, useState, type SyntheticEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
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
import { soundtrack } from '@/lib/soundtrack'

type View = 'full' | 'mini'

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
  const audioRef = useRef<HTMLAudioElement>(null)
  const autoplayRef = useRef(false)
  const [index, setIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [missing, setMissing] = useState<number[]>([])
  const [blocked, setBlocked] = useState(false)
  const [shuffle, setShuffle] = useState(false)
  const [volume, setVolume] = useState(0.7)
  const [muted, setMuted] = useState(false)
  const [progress, setProgress] = useState(0)
  const [listOpen, setListOpen] = useState(false)
  const [view, setView] = useState<View>('mini')
  const miniRef = useRef<HTMLButtonElement>(null)
  const playRef = useRef<HTMLButtonElement>(null)
  const viewChangedByUser = useRef(false)

  const changeView = (next: View) => {
    viewChangedByUser.current = true
    if (next === 'mini') setListOpen(false)
    setView(next)
  }

  useEffect(() => {
    if (!viewChangedByUser.current) return
    ;(view === 'full' ? playRef : miniRef).current?.focus()
  }, [view])

  const track = soundtrack[index]
  const isMissing = missing.includes(index)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = volume
    audio.muted = muted
  }, [volume, muted])

  const attemptPlay = useCallback(async () => {
    const audio = audioRef.current
    if (!audio) return
    try {
      await audio.play()
      setBlocked(false)
    } catch (err) {
      setIsPlaying(false)
      if (err instanceof DOMException && err.name === 'NotAllowedError') setBlocked(true)
      // Missing/unsupported files are reported through the element's error event.
    }
  }, [])

  useEffect(() => {
    if (!autoplayRef.current) return
    autoplayRef.current = false
    void attemptPlay()
  }, [index, attemptPlay])

  const goTo = useCallback(
    (next: number, play: boolean) => {
      setProgress(0)
      if (next === index) {
        const audio = audioRef.current
        if (audio) audio.currentTime = 0
        if (play) {
          setMissing((m) => m.filter((i) => i !== next))
          void attemptPlay()
        }
        return
      }
      autoplayRef.current = play
      setIndex(next)
    },
    [index, attemptPlay],
  )

  const pickNext = useCallback(
    (dir: 1 | -1) => {
      const total = soundtrack.length
      if (shuffle && total > 1) {
        let next = index
        while (next === index) next = Math.floor(Math.random() * total)
        return next
      }
      return (index + dir + total) % total
    },
    [index, shuffle],
  )

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return
    if (isPlaying) {
      audio.pause()
      return
    }
    if (isMissing) {
      setMissing((m) => m.filter((i) => i !== index))
      audio.load()
    }
    void attemptPlay()
  }

  const handlePrev = () => {
    const audio = audioRef.current
    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0
      return
    }
    goTo(pickNext(-1), isPlaying)
  }

  const handleError = (e: SyntheticEvent<HTMLAudioElement>) => {
    if (!e.currentTarget.error) return
    setIsPlaying(false)
    setMissing((m) => (m.includes(index) ? m : [...m, index]))
  }

  const status = isMissing
    ? 'NO SIGNAL · ADD FILE TO /audio'
    : isPlaying
      ? 'NOW PLAYING'
      : blocked
        ? 'TAP PLAY TO START'
        : 'PAUSED · PRESS PLAY'

  const fullClass = view === 'full' ? 'flex' : 'hidden'
  const miniClass = view === 'mini' ? 'flex' : 'hidden'

  return (
    <aside aria-label="Soundtrack player" className="fixed right-3 bottom-3 z-30 sm:right-5 sm:bottom-5">
      <audio
        ref={audioRef}
        src={track.src}
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => goTo(pickNext(1), true)}
        onError={handleError}
        onTimeUpdate={(e) => {
          const { currentTime, duration } = e.currentTarget
          setProgress(duration ? currentTime / duration : 0)
        }}
      />

      <button
        ref={miniRef}
        type="button"
        onClick={() => changeView('full')}
        aria-expanded={false}
        aria-label={`Open soundtrack player. ${isPlaying ? 'Now playing' : 'Paused'}: ${track.title}`}
        title="Soundtrack"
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
              <p className="skew-x-6 px-2 pb-2 text-xs font-bold tracking-[0.3em] text-primary">TRACKLIST</p>
              <ol className="flex skew-x-6 flex-col gap-1">
                {soundtrack.map((t, i) => {
                  const current = i === index
                  return (
                    <li key={t.src}>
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
                          {missing.includes(i) ? 'NO FILE' : t.tag}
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
            <div className="flex items-center justify-between gap-3">
              <p className="flex items-center gap-2 text-[11px] font-bold tracking-[0.3em] text-primary">
                <span className="clip-triangle h-2.5 w-2 bg-accent" aria-hidden />
                SOUNDTRACK
              </p>
              <div className="flex items-center gap-2">
                <span className="font-display text-sm text-muted-foreground">
                  <span className="text-foreground">{pad(index + 1)}</span>/{pad(soundtrack.length)}
                </span>
                <button
                  type="button"
                  onClick={() => changeView('mini')}
                  aria-label="Minimize soundtrack player"
                  className="grid size-6 place-items-center text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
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
                    isMissing ? 'text-accent' : isPlaying ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  {status}
                </p>
              </div>
            </div>

            <div className="h-1 -skew-x-[30deg] bg-foreground/10" aria-hidden>
              <div
                className="h-full origin-left bg-primary transition-transform duration-200"
                style={{ transform: `scaleX(${progress})` }}
              />
            </div>

            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-0.5">
                <IconButton label="Shuffle" onClick={() => setShuffle((s) => !s)} active={shuffle} pressed={shuffle}>
                  <Shuffle className="size-4" aria-hidden />
                </IconButton>
                <IconButton label="Previous track" onClick={handlePrev}>
                  <SkipBack className="size-4" aria-hidden />
                </IconButton>
                <button
                  ref={playRef}
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                  className={`mx-1 grid h-9 w-12 -skew-x-12 place-items-center bg-foreground text-background transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    !isPlaying && !isMissing ? 'shadow-[3px_3px_0_var(--accent)]' : ''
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
                <IconButton label="Next track" onClick={() => goTo(pickNext(1), isPlaying)}>
                  <SkipForward className="size-4" aria-hidden />
                </IconButton>
                <IconButton
                  label={listOpen ? 'Hide tracklist' : 'Show tracklist'}
                  onClick={() => setListOpen((o) => !o)}
                  active={listOpen}
                  pressed={listOpen}
                >
                  <ListMusic className="size-4" aria-hidden />
                </IconButton>
              </div>

              <div className="flex items-center gap-1">
                <IconButton label={muted ? 'Unmute' : 'Mute'} onClick={() => setMuted((m) => !m)} pressed={muted}>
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
                  aria-label="Volume"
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
