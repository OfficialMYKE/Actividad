"use client"

import { useState, useEffect } from "react"
import { QuestionDisplay } from "@/components/question-display"
import { LevelLadder } from "@/components/level-ladder"
import { LivesDisplay } from "@/components/lives-display"
import { LifelinesPanel } from "@/components/lifelines-panel"
import { getQuestionForLevel } from "@/lib/questions"
import { soundEffects } from "@/lib/sounds"
import { musicPlayer } from "@/lib/music-player"
import type { Team } from "@/app/page"
import { Volume2, VolumeX, Trophy, Music, MicOff as MusicOff } from "lucide-react"

interface TeamState {
  score: number
  level: number
  lives: number
}

interface GameBoardProps {
  team: Team
  menState: TeamState
  womenState: TeamState
  onSwitchTeam: (score: number, level: number, lives: number) => void
  onEndGame: (score: number, level: number, lives: number) => void
}

export function GameBoard({ team, menState, womenState, onSwitchTeam, onEndGame }: GameBoardProps) {
  const currentState = team === "men" ? menState : womenState
  const [currentQuestion, setCurrentQuestion] = useState(getQuestionForLevel(currentState.level, team))
  const [usedLifelines, setUsedLifelines] = useState<{ men: string[]; women: string[] }>({ men: [], women: [] })
  const [eliminatedOptions, setEliminatedOptions] = useState<string[]>([])
  const [showingResult, setShowingResult] = useState(false)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [showTeamSwitch, setShowTeamSwitch] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isMusicMuted, setIsMusicMuted] = useState(false)

  const levels = [
    { level: 1, points: 100, name: "Oración Simple" },
    { level: 2, points: 200, name: "Petición Sincera" },
    { level: 3, points: 300, name: "Acción de Gracias" },
    { level: 4, points: 500, name: "Oración en Grupo" },
    { level: 5, points: 1000, name: "Oración de Fe", safe: true },
    { level: 6, points: 2000, name: "Oración en el Huerto" },
    { level: 7, points: 4000, name: "Oración Intercesora" },
    { level: 8, points: 8000, name: "Oración en Espíritu" },
    { level: 9, points: 16000, name: "Oración Modelo" },
    { level: 10, points: 32000, name: "Oración Perseverante", safe: true },
    { level: 11, points: 64000, name: "Oración con Fe" },
    { level: 12, points: 128000, name: "Oración de Jesús" },
    { level: 13, points: 250000, name: "Oración en Comunidad" },
    { level: 14, points: 500000, name: "Oración Continua" },
    { level: 15, points: 1000000, name: "Comunicación Perfecta" },
  ]

  useEffect(() => {
    setCurrentQuestion(getQuestionForLevel(currentState.level, team))
    setEliminatedOptions([])
    setShowingResult(false)
    setIsCorrect(null)
    soundEffects.questionAppear()
    musicPlayer.playQuestionTension(true)
  }, [team, currentState.level])

  const toggleMute = () => {
    const newMuted = !isMuted
    setIsMuted(newMuted)
    soundEffects.setMuted(newMuted)
  }

  const toggleMusic = () => {
    const newMuted = !isMusicMuted
    setIsMusicMuted(newMuted)
    musicPlayer.setMuted(newMuted)
  }

  const handleAnswer = (answer: string) => {
    if (showingResult) return

    setShowingResult(true)
    const correct = answer === currentQuestion.correct
    setIsCorrect(correct)

    musicPlayer.playFinalAnswer()

    setTimeout(() => {
      if (correct) {
        soundEffects.correctAnswer()
        musicPlayer.playCorrectAnswer(currentState.level + 1)
      } else {
        soundEffects.wrongAnswer()
        musicPlayer.playWrongAnswer()
      }
    }, 500)

    setTimeout(() => {
      if (correct) {
        if (currentState.level === 14) {
          soundEffects.victory()
          musicPlayer.playVictory()
          onEndGame(levels[14].points, 15, currentState.lives)
        } else {
          soundEffects.levelUp()
          const nextLevel = currentState.level + 1
          const newScore = levels[currentState.level].points

          setShowTeamSwitch(true)
          setTimeout(() => {
            soundEffects.teamSwitch()
            setShowTeamSwitch(false)
            onSwitchTeam(newScore, nextLevel, currentState.lives)
          }, 2000)
        }
      } else {
        const newLives = currentState.lives - 1
        soundEffects.lifelineLost()

        if (newLives <= 0) {
          soundEffects.gameOver()
          musicPlayer.playGameOver()
          const safeScore = currentState.level >= 10 ? levels[9].points : currentState.level >= 5 ? levels[4].points : 0
          onEndGame(safeScore, currentState.level, 0)
        } else {
          setShowTeamSwitch(true)
          setTimeout(() => {
            soundEffects.teamSwitch()
            setShowTeamSwitch(false)
            onSwitchTeam(currentState.score, currentState.level, newLives)
          }, 2000)
        }
      }
    }, 3000)
  }

  const handleRetire = () => {
    const score = currentState.level > 0 ? levels[currentState.level - 1].points : 0
    onEndGame(score, currentState.level, currentState.lives)
  }

  const handleLifeline = (lifeline: string) => {
    const teamLifelines = team === "men" ? usedLifelines.men : usedLifelines.women
    if (teamLifelines.includes(lifeline)) return

    soundEffects.lifelineUsed()

    setUsedLifelines({
      ...usedLifelines,
      [team]: [...teamLifelines, lifeline],
    })

    if (lifeline === "50-50") {
      const options = ["a", "b", "c", "d"]
      const correctOption = currentQuestion.correct
      const incorrectOptions = options.filter((opt) => opt !== correctOption)
      const toEliminate = incorrectOptions.slice(0, 2)
      setEliminatedOptions(toEliminate)
    }
  }

  const currentTeamLifelines = team === "men" ? usedLifelines.men : usedLifelines.women

  return (
    <div className="min-h-screen p-4 md:p-8 spotlight-effect">
      {showTeamSwitch && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md animate-in fade-in duration-700">
          <div className="text-center space-y-6 animate-in zoom-in duration-1000">
            <div className="text-5xl md:text-7xl font-bold text-primary gold-glow animate-pulse">TURNO DE</div>
            <div className="text-6xl md:text-8xl font-black text-primary gold-glow tracking-wider">
              {team === "men" ? "MUJERES" : "HOMBRES"}
            </div>
            <div className="flex items-center justify-center gap-3 text-2xl text-muted-foreground animate-pulse">
              <div className="w-2 h-2 rounded-full bg-primary animate-ping" />
              <span>Preparándose...</span>
              <div className="w-2 h-2 rounded-full bg-primary animate-ping" style={{ animationDelay: "0.2s" }} />
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <Trophy className="w-10 h-10 text-primary gold-glow animate-pulse" />
            <div>
              <div className="text-3xl md:text-4xl font-black text-primary gold-glow tracking-wider animate-in slide-in-from-left duration-700">
                {team === "men" ? "EQUIPO HOMBRES" : "EQUIPO MUJERES"}
              </div>
              <div className="text-sm text-muted-foreground">¿Quién Quiere Ser Millonario?</div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={toggleMusic}
              className="p-3 rounded-lg border-2 border-primary/40 hover:border-primary hover:bg-primary/20 transition-all duration-300 hover:scale-110 hover:shadow-[0_0_20px_rgba(255,215,0,0.3)]"
              aria-label={isMusicMuted ? "Activar música" : "Silenciar música"}
            >
              {isMusicMuted ? (
                <MusicOff className="w-6 h-6 text-primary" />
              ) : (
                <Music className="w-6 h-6 text-primary" />
              )}
            </button>
            <button
              onClick={toggleMute}
              className="p-3 rounded-lg border-2 border-primary/40 hover:border-primary hover:bg-primary/20 transition-all duration-300 hover:scale-110 hover:shadow-[0_0_20px_rgba(255,215,0,0.3)]"
              aria-label={isMuted ? "Activar sonido" : "Silenciar"}
            >
              {isMuted ? <VolumeX className="w-6 h-6 text-primary" /> : <Volume2 className="w-6 h-6 text-primary" />}
            </button>
            <LivesDisplay lives={currentState.lives} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 mb-10">
          <div
            className={`relative p-6 rounded-xl border-2 transition-all duration-700 overflow-hidden ${
              team === "men"
                ? "border-primary bg-gradient-to-br from-primary/20 via-primary/10 to-transparent scale-105 shadow-[0_0_30px_rgba(255,215,0,0.3)]"
                : "border-border bg-gradient-to-br from-background/80 to-background/50 backdrop-blur"
            }`}
          >
            {team === "men" && (
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent animate-shimmer" />
            )}
            <div className="relative z-10">
              <div className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Hombres</div>
              <div
                className={`text-3xl md:text-4xl font-black mb-2 ${team === "men" ? "text-primary gold-glow" : "text-foreground"}`}
              >
                {menState.score.toLocaleString()}
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Trophy className="w-4 h-4" />
                  Nivel {menState.level + 1}
                </span>
                <span>•</span>
                <span>{menState.lives} vidas</span>
              </div>
            </div>
          </div>

          <div
            className={`relative p-6 rounded-xl border-2 transition-all duration-700 overflow-hidden ${
              team === "women"
                ? "border-primary bg-gradient-to-br from-primary/20 via-primary/10 to-transparent scale-105 shadow-[0_0_30px_rgba(255,215,0,0.3)]"
                : "border-border bg-gradient-to-br from-background/80 to-background/50 backdrop-blur"
            }`}
          >
            {team === "women" && (
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent animate-shimmer" />
            )}
            <div className="relative z-10">
              <div className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Mujeres</div>
              <div
                className={`text-3xl md:text-4xl font-black mb-2 ${team === "women" ? "text-primary gold-glow" : "text-foreground"}`}
              >
                {womenState.score.toLocaleString()}
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Trophy className="w-4 h-4" />
                  Nivel {womenState.level + 1}
                </span>
                <span>•</span>
                <span>{womenState.lives} vidas</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr,320px] gap-8">
          <div className="space-y-8">
            <LifelinesPanel usedLifelines={currentTeamLifelines} onUseLifeline={handleLifeline} />

            <QuestionDisplay
              question={currentQuestion}
              onAnswer={handleAnswer}
              eliminatedOptions={eliminatedOptions}
              showingResult={showingResult}
              isCorrect={isCorrect}
            />

            <div className="flex justify-center">
              <button
                onClick={handleRetire}
                disabled={showingResult}
                className="px-10 py-4 text-base font-bold text-foreground/80 hover:text-foreground bg-gradient-to-r from-secondary to-secondary/80 hover:from-secondary/80 hover:to-secondary border-2 border-border hover:border-primary/50 rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 hover:shadow-lg"
              >
                Retirarse con {currentState.level > 0 ? levels[currentState.level - 1].points.toLocaleString() : 0}{" "}
                puntos
              </button>
            </div>
          </div>

          <LevelLadder levels={levels} currentLevel={currentState.level} />
        </div>
      </div>
    </div>
  )
}
