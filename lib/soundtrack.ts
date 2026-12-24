export type Track = {
  title: string
  tag: string
  // YouTube video ID of the official upload (ATLUS GAME MUSIC music video /
  // ATLUS Sound Team - Topic auto-generated audio). The player streams via
  // the YouTube IFrame API, so no audio files are hosted in this repo.
  videoId: string
}

export const soundtrack: Track[] = [
  { title: "It's Going Down Now", tag: 'BATTLE', videoId: 'cqwcH_WIP-8' },
  { title: 'Color Your Night', tag: 'NIGHT', videoId: 'j9Sn1nFGQQ8' },
  { title: 'Full Moon Full Life', tag: 'OPENING', videoId: 'hWhgrA2dhrk' },
  { title: 'Mass Destruction -Reload-', tag: 'BATTLE', videoId: 'Q6q6pDC6Mas' },
  // 「全ての人の魂の詩」(Aria of the Soul) — Haruko Komiya - Topic
  { title: 'Aria of the Soul', tag: 'VELVET', videoId: 'duy-ud14aeg' },
]

export const youtubeUrl = (videoId: string) =>
  `https://www.youtube.com/watch?v=${videoId}`
