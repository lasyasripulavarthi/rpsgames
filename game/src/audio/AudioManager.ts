export type AudioEventKey =
  | 'welcome'
  | 'countdown_1'
  | 'countdown_2'
  | 'countdown_3'
  | 'go'
  | 'player_round_win'
  | 'buddy_round_win'
  | 'draw'
  | 'move_not_detected'
  | 'player_match_win'
  | 'buddy_match_win'

export const audioManifest: Partial<Record<AudioEventKey, string>> = {
  // Placeholder paths — add real clips to src/assets/audio/
}

export class AudioManager {
  private clips = new Map<AudioEventKey, HTMLAudioElement>()
  private unlocked = false

  preload(): void {
    for (const [key, src] of Object.entries(audioManifest) as [
      AudioEventKey,
      string,
    ][]) {
      if (!src) continue
      const audio = new Audio(src)
      audio.preload = 'auto'
      this.clips.set(key, audio)
    }
  }

  unlock(): void {
    this.unlocked = true
  }

  play(event: AudioEventKey): void {
    if (!this.unlocked) return
    const clip = this.clips.get(event)
    if (!clip) return
    clip.currentTime = 0
    void clip.play().catch(() => {
      /* graceful failure */
    })
  }

  isUnlocked(): boolean {
    return this.unlocked
  }
}

export const audioManager = new AudioManager()
