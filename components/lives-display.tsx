import { Heart } from "lucide-react"

interface LivesDisplayProps {
  lives: number
}

export function LivesDisplay({ lives }: LivesDisplayProps) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm font-semibold text-muted-foreground mr-2">VIDAS:</span>
      {[...Array(3)].map((_, i) => (
        <Heart
          key={i}
          className={`h-8 w-8 ${i < lives ? "fill-red-500 text-red-500" : "fill-muted text-muted opacity-30"}`}
        />
      ))}
    </div>
  )
}
