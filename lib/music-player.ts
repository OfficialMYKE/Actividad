export class MusicPlayer {
  private currentTrack: HTMLAudioElement | null = null
  private isMuted = false
  private volume = 0.3
  private tracks: Map<string, HTMLAudioElement> = new Map()

  // Music file paths - download from https://voicebot.su/es/category/quien-quiere-ser-millonario/
  private musicFiles = {
    intro: "/sounds/music/intro.mp3",
    questionTension: "/sounds/music/pregunta-tension.mp3",
    thinking: "/sounds/music/pensando.mp3",
    finalAnswer: "/sounds/music/respuesta-final.mp3",
    correctLow: "/sounds/music/correcto-bajo.mp3", // Niveles 1-4
    correctMid: "/sounds/music/correcto-medio.mp3", // Niveles 5-9
    correctHigh: "/sounds/music/correcto-alto.mp3", // Niveles 10-14
    correctMillion: "/sounds/music/correcto-millon.mp3", // Nivel 15
    wrong: "/sounds/music/incorrecto.mp3",
    gameOver: "/sounds/music/game-over.mp3",
    victory: "/sounds/music/victoria.mp3",
  }

  constructor() {
    if (typeof window !== "undefined") {
      this.preloadMusic()
    }
  }

  private preloadMusic() {
    Object.entries(this.musicFiles).forEach(([key, path]) => {
      const audio = new Audio(path)
      audio.preload = "auto"
      audio.volume = this.volume
      audio.onerror = () => {
        console.log(`[v0] Music file not found: ${path}`)
      }
      this.tracks.set(key, audio)
    })
  }

  setMuted(muted: boolean) {
    this.isMuted = muted
    if (this.currentTrack) {
      this.currentTrack.muted = muted
    }
  }

  setVolume(volume: number) {
    this.volume = Math.max(0, Math.min(1, volume))
    this.tracks.forEach((audio) => {
      audio.volume = this.volume
    })
  }

  private async play(trackKey: keyof typeof this.musicFiles, loop = false) {
    if (this.isMuted) return

    // Stop current track
    this.stop()

    const audio = this.tracks.get(trackKey)
    if (audio && audio.readyState >= 2) {
      try {
        audio.currentTime = 0
        audio.loop = loop
        audio.muted = this.isMuted
        await audio.play()
        this.currentTrack = audio
      } catch (error) {
        console.log(`[v0] Error playing music: ${trackKey}`)
      }
    }
  }

  stop() {
    if (this.currentTrack) {
      this.currentTrack.pause()
      this.currentTrack.currentTime = 0
      this.currentTrack = null
    }
  }

  fadeOut(duration = 1000) {
    if (!this.currentTrack) return

    const audio = this.currentTrack
    const startVolume = audio.volume
    const steps = 20
    const stepDuration = duration / steps
    const volumeStep = startVolume / steps

    let currentStep = 0
    const fadeInterval = setInterval(() => {
      currentStep++
      audio.volume = Math.max(0, startVolume - volumeStep * currentStep)

      if (currentStep >= steps) {
        clearInterval(fadeInterval)
        this.stop()
        audio.volume = this.volume
      }
    }, stepDuration)
  }

  // Music control methods for different game states
  playIntro() {
    this.play("intro", false)
  }

  playQuestionTension(loop = true) {
    this.play("questionTension", loop)
  }

  playThinking(loop = true) {
    this.play("thinking", loop)
  }

  playFinalAnswer() {
    this.play("finalAnswer", false)
  }

  playCorrectAnswer(level: number) {
    if (level === 15) {
      this.play("correctMillion", false)
    } else if (level >= 10) {
      this.play("correctHigh", false)
    } else if (level >= 5) {
      this.play("correctMid", false)
    } else {
      this.play("correctLow", false)
    }
  }

  playWrongAnswer() {
    this.play("wrong", false)
  }

  playGameOver() {
    this.play("gameOver", false)
  }

  playVictory() {
    this.play("victory", false)
  }
}

export const musicPlayer = new MusicPlayer()
