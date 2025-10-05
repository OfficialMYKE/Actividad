import { Card } from "@/components/ui/card"
import { Check, Lock } from "lucide-react"

interface Level {
  level: number
  points: number
  name: string
  safe?: boolean
}

interface LevelLadderProps {
  levels: Level[]
  currentLevel: number
}

export function LevelLadder({ levels, currentLevel }: LevelLadderProps) {
  return (
    <Card className="p-6 bg-gradient-to-b from-card/98 to-card/95 border-2 border-primary/30 backdrop-blur-sm h-fit sticky top-8 shadow-2xl">
      <h3 className="text-2xl font-black text-primary gold-glow mb-6 text-center tracking-wider border-b-2 border-primary/30 pb-4">
        ESCALERA DE PREMIOS
      </h3>

      <div className="space-y-2">
        {[...levels].reverse().map((level, idx) => {
          const actualLevel = levels.length - 1 - idx
          const isCurrent = actualLevel === currentLevel
          const isPassed = actualLevel < currentLevel

          return (
            <div
              key={level.level}
              className={`relative p-4 rounded-lg border-2 transition-all duration-500 overflow-hidden ${
                isCurrent
                  ? "bg-gradient-to-r from-primary via-primary/90 to-primary text-primary-foreground border-primary shadow-[0_0_25px_rgba(255,215,0,0.5)] scale-105 animate-pulse-glow"
                  : isPassed
                    ? "bg-gradient-to-r from-accent/30 to-accent/20 text-accent border-accent/60"
                    : level.safe
                      ? "bg-gradient-to-r from-secondary/80 to-secondary/60 border-primary/40 shadow-inner"
                      : "bg-gradient-to-r from-secondary/60 to-secondary/40 border-border/50"
              }`}
            >
              {isCurrent && (
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
              )}

              <div className="relative z-10">
                <div className="flex items-center justify-between text-base md:text-lg">
                  <span className={`font-black tracking-wide ${isCurrent ? "text-2xl" : ""}`}>
                    {level.level}. ${level.points.toLocaleString()}
                  </span>
                  {isPassed && <Check className="h-5 w-5 animate-in zoom-in" />}
                  {level.safe && !isPassed && !isCurrent && <Lock className="h-4 w-4 text-primary" />}
                </div>

                <div className={`text-xs mt-2 ${isCurrent ? "font-bold text-sm" : "opacity-80"}`}>{level.name}</div>

                {level.safe && (
                  <div className="text-xs mt-2 font-black text-primary uppercase tracking-wider flex items-center gap-1">
                    <Lock className="h-3 w-3" />
                    NIVEL SEGURO
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}
