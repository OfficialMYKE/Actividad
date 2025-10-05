"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Trophy, Users } from "lucide-react"

interface FinalResultsProps {
  menScore: number
  womenScore: number
  menLevel: number
  womenLevel: number
  onPlayAgain: () => void
}

export function FinalResults({ menScore, womenScore, menLevel, womenLevel, onPlayAgain }: FinalResultsProps) {
  const winner = menScore > womenScore ? "men" : womenScore > menScore ? "women" : "tie"

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-4xl border-primary/20 bg-card/95 p-8 backdrop-blur">
        <div className="text-center space-y-8">
          <Trophy className="h-24 w-24 text-primary mx-auto gold-glow" />

          <h1 className="text-4xl md:text-6xl font-bold text-primary gold-glow">¡JUEGO TERMINADO!</h1>

          <div className="grid md:grid-cols-2 gap-6 mt-12">
            {/* Men's team */}
            <div
              className={`p-6 rounded-lg border-2 ${
                winner === "men" ? "border-primary bg-primary/10" : "border-border bg-secondary/50"
              }`}
            >
              <div className="flex items-center justify-center gap-2 mb-4">
                <Users className="h-6 w-6 text-blue-400" />
                <h3 className="text-xl font-bold">Equipo Hombres</h3>
              </div>
              <div className="space-y-2">
                <p className="text-3xl font-bold text-primary">{menScore.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground">Nivel alcanzado: {menLevel}/15</p>
              </div>
              {winner === "men" && <div className="mt-4 text-accent font-bold">¡GANADORES!</div>}
            </div>

            {/* Women's team */}
            <div
              className={`p-6 rounded-lg border-2 ${
                winner === "women" ? "border-primary bg-primary/10" : "border-border bg-secondary/50"
              }`}
            >
              <div className="flex items-center justify-center gap-2 mb-4">
                <Users className="h-6 w-6 text-pink-400" />
                <h3 className="text-xl font-bold">Equipo Mujeres</h3>
              </div>
              <div className="space-y-2">
                <p className="text-3xl font-bold text-primary">{womenScore.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground">Nivel alcanzado: {womenLevel}/15</p>
              </div>
              {winner === "women" && <div className="mt-4 text-accent font-bold">¡GANADORAS!</div>}
            </div>
          </div>

          {winner === "tie" && <div className="text-2xl font-bold text-primary">¡EMPATE!</div>}

          <Button
            onClick={onPlayAgain}
            className="mt-8 h-14 px-12 text-lg bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            Jugar de Nuevo
          </Button>
        </div>
      </Card>
    </div>
  )
}
