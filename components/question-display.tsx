"use client"
import type { Question } from "@/lib/questions"
import { soundEffects } from "@/lib/sounds"
import { useState, useEffect } from "react"

interface QuestionDisplayProps {
  question: Question
  onAnswer: (answer: string) => void
  eliminatedOptions: string[]
  showingResult: boolean
  isCorrect: boolean | null
}

export function QuestionDisplay({
  question,
  onAnswer,
  eliminatedOptions,
  showingResult,
  isCorrect,
}: QuestionDisplayProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)

  useEffect(() => {
    setSelectedAnswer(null)
  }, [question])

  const options = [
    { key: "a", text: question.a },
    { key: "b", text: question.b },
    { key: "c", text: question.c },
    { key: "d", text: question.d },
  ]

  const handleAnswerClick = (optionKey: string) => {
    if (showingResult || selectedAnswer) return
    soundEffects.answerClick()
    setSelectedAnswer(optionKey)
    setTimeout(() => {
      onAnswer(optionKey)
    }, 800)
  }

  return (
    <div className="space-y-8">
      <div className="relative animate-in fade-in slide-in-from-top duration-1000">
        <div className="absolute inset-0 question-hexagon bg-gradient-to-b from-primary/20 to-primary/5 blur-xl animate-pulse-glow" />
        <div className="question-hexagon relative p-8 md:p-10 bg-gradient-to-b from-blue-900/95 to-blue-950/95 border-2 border-primary/50 backdrop-blur-sm shadow-2xl">
          <p className="text-xl md:text-3xl text-center text-foreground font-light leading-relaxed tracking-wide">
            {question.question}
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {options.map((option, index) => {
          const isEliminated = eliminatedOptions.includes(option.key)
          const isSelected = selectedAnswer === option.key
          const isThisCorrect = showingResult && option.key === question.correct
          const isThisWrong = showingResult && isCorrect === false && selectedAnswer === option.key

          return (
            <button
              key={option.key}
              onClick={() => handleAnswerClick(option.key)}
              disabled={isEliminated || showingResult || selectedAnswer !== null}
              style={{ animationDelay: `${index * 150}ms` }}
              className={`answer-hexagon relative h-auto min-h-[80px] p-6 md:p-8 text-left flex items-center text-base md:text-xl font-normal
                animate-in fade-in slide-in-from-bottom duration-700
                ${
                  isEliminated
                    ? "opacity-20 cursor-not-allowed bg-muted/30 border border-muted"
                    : isThisCorrect
                      ? "bg-gradient-to-br from-green-500 via-green-600 to-green-700 border-2 border-green-300 shadow-[0_0_40px_rgba(34,197,94,0.6)] animate-pulse scale-105"
                      : isThisWrong
                        ? "bg-gradient-to-br from-red-600 via-red-700 to-red-800 border-2 border-red-400 shadow-[0_0_40px_rgba(239,68,68,0.6)]"
                        : isSelected
                          ? "bg-gradient-to-br from-primary/80 via-primary/60 to-primary/40 border-2 border-primary shadow-[0_0_30px_rgba(255,215,0,0.5)] scale-105"
                          : "bg-gradient-to-br from-blue-900/90 via-blue-900/80 to-blue-800/90 hover:from-blue-800 hover:via-blue-700 hover:to-blue-600 border-2 border-primary/40 hover:border-primary hover:scale-[1.02] hover:shadow-[0_0_25px_rgba(255,215,0,0.3)]"
                }
                transition-all duration-500 overflow-hidden group shadow-xl`}
            >
              {!isEliminated && !showingResult && !isSelected && (
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-shimmer transition-opacity duration-300" />
              )}

              <span
                className={`font-bold mr-4 text-2xl md:text-3xl z-10 ${isEliminated ? "text-muted-foreground" : "text-primary gold-glow"}`}
              >
                {option.key.toUpperCase()}:
              </span>

              <span
                className={`z-10 flex-1 ${isEliminated ? "line-through text-muted-foreground" : "text-foreground"}`}
              >
                {option.text}
              </span>

              {!isEliminated && !showingResult && (
                <>
                  <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-primary/30 group-hover:border-primary transition-colors" />
                  <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-primary/30 group-hover:border-primary transition-colors" />
                </>
              )}
            </button>
          )
        })}
      </div>

      {showingResult && (
        <div className="text-center animate-in zoom-in duration-700">
          <div
            className={`text-4xl md:text-6xl font-bold tracking-wider ${
              isCorrect ? "text-green-400 gold-glow animate-pulse" : "text-red-400 animate-bounce"
            }`}
          >
            {isCorrect ? "¡CORRECTO!" : "INCORRECTO"}
          </div>
        </div>
      )}
    </div>
  )
}
