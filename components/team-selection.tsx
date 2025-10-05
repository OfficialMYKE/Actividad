"use client"

import { Button } from "@/components/ui/button"
import { Users } from "lucide-react"

interface TeamSelectionProps {
  onStartGame: () => void
}

export function TeamSelection({ onStartGame }: TeamSelectionProps) {
  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-4xl border-2 border-primary/30 bg-gradient-to-b from-blue-950/95 to-blue-900/95 p-12 backdrop-blur rounded-2xl shadow-2xl shadow-primary/20 animate-in fade-in zoom-in duration-1000">
        <div className="text-center space-y-8">
          <div className="space-y-4 animate-in slide-in-from-top duration-700">
            <h1 className="text-5xl md:text-7xl font-bold text-primary gold-glow tracking-wider">
              ¿QUIÉN QUIERE SER MILLONARIO?
            </h1>
            <p className="text-2xl md:text-3xl text-foreground/90 font-light">Edición de la Oración</p>
          </div>

          <div className="flex items-center justify-center gap-2 text-muted-foreground animate-in fade-in duration-1000 delay-300">
            <div className="h-px w-20 bg-primary/30" />
            <span className="text-sm uppercase tracking-widest">Ambos equipos compiten</span>
            <div className="h-px w-20 bg-primary/30" />
          </div>

          <div className="mt-12 animate-in slide-in-from-bottom duration-700 delay-500">
            <Button
              onClick={onStartGame}
              className="h-32 w-full max-w-md text-3xl font-semibold bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 hover:from-blue-500 hover:via-purple-500 hover:to-pink-500 border-2 border-primary/50 shadow-2xl hover:shadow-primary/50 transition-all duration-500 hover:scale-105"
            >
              <Users className="mr-4 h-10 w-10" />
              COMENZAR JUEGO
            </Button>
          </div>

          <div className="mt-12 text-sm text-muted-foreground space-y-2 animate-in fade-in duration-1000 delay-700">
            <p>Los equipos se turnan pregunta por pregunta</p>
            <p>Cada equipo tiene 3 vidas y 3 comodines</p>
            <p>15 niveles hasta alcanzar 1,000,000 puntos</p>
          </div>
        </div>
      </div>
    </div>
  )
}
