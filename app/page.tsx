"use client"

import { useState } from "react"
import { TeamSelection } from "@/components/team-selection"
import { GameBoard } from "@/components/game-board"
import { FinalResults } from "@/components/final-results"

export type Team = "men" | "women"

export interface GameState {
  currentTeam: Team | null
  menScore: number
  womenScore: number
  menLives: number
  womenLives: number
  menLevel: number
  womenLevel: number
  gamePhase: "team-selection" | "playing" | "final-results"
}

export default function Home() {
  const [gameState, setGameState] = useState<GameState>({
    currentTeam: null,
    menScore: 0,
    womenScore: 0,
    menLives: 3,
    womenLives: 3,
    menLevel: 0,
    womenLevel: 0,
    gamePhase: "team-selection",
  })

  const startGame = () => {
    setGameState({
      ...gameState,
      currentTeam: "men",
      gamePhase: "playing",
    })
  }

  const switchTeam = (score: number, level: number, lives: number) => {
    const currentTeam = gameState.currentTeam!

    if (currentTeam === "men") {
      setGameState({
        ...gameState,
        menScore: score,
        menLevel: level,
        menLives: lives,
        currentTeam: "women",
      })
    } else {
      setGameState({
        ...gameState,
        womenScore: score,
        womenLevel: level,
        womenLives: lives,
        currentTeam: "men",
      })
    }
  }

  const endGame = (score: number, level: number, lives: number) => {
    const currentTeam = gameState.currentTeam!

    if (currentTeam === "men") {
      setGameState({
        ...gameState,
        menScore: score,
        menLevel: level,
        menLives: lives,
        gamePhase: "final-results",
      })
    } else {
      setGameState({
        ...gameState,
        womenScore: score,
        womenLevel: level,
        womenLives: lives,
        gamePhase: "final-results",
      })
    }
  }

  const resetGame = () => {
    setGameState({
      currentTeam: null,
      menScore: 0,
      womenScore: 0,
      menLives: 3,
      womenLives: 3,
      menLevel: 0,
      womenLevel: 0,
      gamePhase: "team-selection",
    })
  }

  return (
    <main className="min-h-screen spotlight-effect">
      {gameState.gamePhase === "team-selection" && <TeamSelection onStartGame={startGame} />}

      {gameState.gamePhase === "playing" && (
        <GameBoard
          team={gameState.currentTeam!}
          menState={{ score: gameState.menScore, level: gameState.menLevel, lives: gameState.menLives }}
          womenState={{ score: gameState.womenScore, level: gameState.womenLevel, lives: gameState.womenLives }}
          onSwitchTeam={switchTeam}
          onEndGame={endGame}
        />
      )}

      {gameState.gamePhase === "final-results" && (
        <FinalResults
          menScore={gameState.menScore}
          womenScore={gameState.womenScore}
          menLevel={gameState.menLevel}
          womenLevel={gameState.womenLevel}
          onPlayAgain={resetGame}
        />
      )}
    </main>
  )
}
