export class SoundEffects {
  private audioContext: AudioContext | null = null
  private isMuted = false
  private audioCache: Map<string, HTMLAudioElement> = new Map()

  // Sound file paths - download from https://voicebot.su/es/category/quien-quiere-ser-millonario/
  private soundFiles = {
    questionAppear: "/sounds/pregunta.mp3",
    answerClick: "/sounds/seleccion.mp3",
    correctAnswer: "/sounds/respuesta-correcta.mp3",
    wrongAnswer: "/sounds/respuesta-incorrecta.mp3",
    lifelineLost: "/sounds/pierde-vida.mp3",
    lifelineUsed: "/sounds/comodin.mp3",
    levelUp: "/sounds/sube-nivel.mp3",
    teamSwitch: "/sounds/cambio-turno.mp3",
    gameOver: "/sounds/game-over.mp3",
    victory: "/sounds/victoria.mp3",
    tension: "/sounds/tension.mp3",
    finalAnswer: "/sounds/respuesta-final.mp3",
  }

  constructor() {
    if (typeof window !== "undefined") {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
      this.preloadSounds()
    }
  }

  private preloadSounds() {
    // Preload all sound files
    Object.entries(this.soundFiles).forEach(([key, path]) => {
      const audio = new Audio(path)
      audio.preload = "auto"
      audio.onerror = () => {
        console.log(`[v0] Sound file not found: ${path}. Using fallback.`)
      }
      this.audioCache.set(key, audio)
    })
  }

  setMuted(muted: boolean) {
    this.isMuted = muted
  }

  private async playSound(soundKey: keyof typeof this.soundFiles, fallbackFn?: () => void) {
    if (this.isMuted) return

    const audio = this.audioCache.get(soundKey)

    if (audio && audio.readyState >= 2) {
      // Audio file is loaded and ready
      try {
        audio.currentTime = 0
        await audio.play()
      } catch (error) {
        console.log(`[v0] Error playing ${soundKey}, using fallback`)
        fallbackFn?.()
      }
    } else {
      // Fallback to Web Audio API
      fallbackFn?.()
    }
  }

  private playTone(frequency: number, duration: number, type: OscillatorType = "sine", volume = 0.3) {
    if (!this.audioContext || this.isMuted) return

    const oscillator = this.audioContext.createOscillator()
    const gainNode = this.audioContext.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(this.audioContext.destination)

    oscillator.frequency.value = frequency
    oscillator.type = type
    gainNode.gain.value = volume

    oscillator.start()
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration)
    oscillator.stop(this.audioContext.currentTime + duration)
  }

  questionAppear() {
    this.playSound("questionAppear", () => {
      this.playTone(440, 0.1, "sine", 0.2)
      setTimeout(() => this.playTone(554, 0.15, "sine", 0.2), 100)
    })
  }

  answerClick() {
    this.playSound("answerClick", () => {
      this.playTone(800, 0.05, "square", 0.1)
    })
  }

  correctAnswer() {
    this.playSound("correctAnswer", () => {
      this.playTone(523, 0.15, "sine", 0.3)
      setTimeout(() => this.playTone(659, 0.15, "sine", 0.3), 150)
      setTimeout(() => this.playTone(784, 0.3, "sine", 0.3), 300)
    })
  }

  wrongAnswer() {
    this.playSound("wrongAnswer", () => {
      this.playTone(200, 0.5, "sawtooth", 0.4)
      setTimeout(() => this.playTone(150, 0.5, "sawtooth", 0.4), 200)
    })
  }

  lifelineLost() {
    this.playSound("lifelineLost", () => {
      this.playTone(300, 0.3, "triangle", 0.3)
      setTimeout(() => this.playTone(250, 0.4, "triangle", 0.3), 200)
    })
  }

  lifelineUsed() {
    this.playSound("lifelineUsed", () => {
      this.playTone(1000, 0.1, "sine", 0.2)
      setTimeout(() => this.playTone(1200, 0.1, "sine", 0.2), 100)
      setTimeout(() => this.playTone(1400, 0.2, "sine", 0.2), 200)
    })
  }

  levelUp() {
    this.playSound("levelUp", () => {
      this.playTone(659, 0.1, "sine", 0.25)
      setTimeout(() => this.playTone(784, 0.1, "sine", 0.25), 100)
      setTimeout(() => this.playTone(988, 0.2, "sine", 0.25), 200)
    })
  }

  teamSwitch() {
    this.playSound("teamSwitch", () => {
      this.playTone(440, 0.15, "triangle", 0.2)
      setTimeout(() => this.playTone(554, 0.15, "triangle", 0.2), 150)
    })
  }

  gameOver() {
    this.playSound("gameOver", () => {
      this.playTone(400, 0.2, "sawtooth", 0.3)
      setTimeout(() => this.playTone(350, 0.2, "sawtooth", 0.3), 200)
      setTimeout(() => this.playTone(300, 0.4, "sawtooth", 0.3), 400)
    })
  }

  victory() {
    this.playSound("victory", () => {
      this.playTone(523, 0.15, "sine", 0.3)
      setTimeout(() => this.playTone(659, 0.15, "sine", 0.3), 150)
      setTimeout(() => this.playTone(784, 0.15, "sine", 0.3), 300)
      setTimeout(() => this.playTone(1047, 0.4, "sine", 0.3), 450)
    })
  }

  tension() {
    this.playSound("tension", () => {
      this.playTone(220, 0.3, "sine", 0.15)
      setTimeout(() => this.playTone(233, 0.3, "sine", 0.15), 300)
    })
  }

  finalAnswer() {
    this.playSound("finalAnswer", () => {
      this.playTone(330, 0.2, "sine", 0.25)
      setTimeout(() => this.playTone(440, 0.3, "sine", 0.25), 200)
    })
  }
}

export const soundEffects = new SoundEffects()
