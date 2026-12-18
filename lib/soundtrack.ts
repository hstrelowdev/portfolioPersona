export type Track = {
  title: string
  tag: string
  src: string
}

// Paste your real audio paths here. Drop .mp3 files into /public/audio/
// and point each `src` at them, e.g. '/audio/its-going-down-now.mp3'.
// Missing files are handled gracefully: the player shows "NO SIGNAL" instead of crashing.
export const soundtrack: Track[] = [
  { title: "It's Going Down Now", tag: 'BATTLE', src: '/audio/track-01.mp3' },
  { title: 'Color Your Night', tag: 'NIGHT', src: '/audio/track-02.mp3' },
  { title: 'Full Moon Full Life', tag: 'OPENING', src: '/audio/track-03.mp3' },
  { title: 'Mass Destruction -Reload-', tag: 'BATTLE', src: '/audio/track-04.mp3' },
  { title: 'Aria of the Soul', tag: 'VELVET', src: '/audio/track-05.mp3' },
]
