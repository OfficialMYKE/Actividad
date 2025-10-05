"use client"

import { Button } from "@/components/ui/button"
import { BookOpen, Sparkles, User } from "lucide-react"

interface LifelinesPanelProps {
  usedLifelines: string[]
  onUseLifeline: (lifeline: string) => void
}

export function LifelinesPanel({ usedLifelines, onUseLifeline }: LifelinesPanelProps) {
  const lifelines = [
    { id: "50-50", icon: Sparkles, label: "50/50" },
    { id: "bible", icon: BookOpen, label: "Consultar Biblia" },
    { id: "pastor", icon: User, label: "Ayuda del Pastor" },
  ]

  return (
    <div className="flex justify-center gap-4">
      {lifelines.map((lifeline) => {
        const isUsed = usedLifelines.includes(lifeline.id)
        const Icon = lifeline.icon

        return (
          <Button
            key={lifeline.id}
            onClick={() => onUseLifeline(lifeline.id)}
            disabled={isUsed}
            className={`h-20 w-20 rounded-full flex-col gap-1 ${
              isUsed
                ? "opacity-30 cursor-not-allowed bg-muted"
                : "bg-primary/20 hover:bg-primary/30 border-2 border-primary"
            }`}
          >
            <Icon className="h-6 w-6" />
            <span className="text-xs">{lifeline.label}</span>
          </Button>
        )
      })}
    </div>
  )
}
