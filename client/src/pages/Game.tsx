import { useGame } from "@/contexts/GameContext";
import DungeonMap from "@/components/DungeonMap";
import PlayerStatus from "@/components/PlayerStatus";
import RoomEvent from "@/components/RoomEvent";
import CombatView from "@/components/CombatView";
import GameOver from "@/components/GameOver";
import KeyboardControls from "@/components/KeyboardControls";
import Leaderboard from "@/components/Leaderboard";
import { Button } from "@/components/ui/button";
import { RotateCcw, Trophy } from "lucide-react";
import { useState } from "react";

export default function Game() {
  const { gameState, restartGame } = useGame();
  const [showLeaderboard, setShowLeaderboard] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Keyboard Controls */}
      <KeyboardControls />
      
      {/* Game Over Overlay */}
      {gameState.gameOver && <GameOver />}

      {/* Header */}
      <header className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b-2 border-border">
        <div className="container max-w-7xl px-3 py-3 md:px-6 md:py-4">
          <div className="flex items-center justify-between gap-2">
            <h1 className="text-sm sm:text-lg md:text-2xl font-bold pixel-text text-primary truncate">
              Dungeon Crawler
            </h1>
            <div className="flex gap-2">
              <Button
                onClick={() => setShowLeaderboard(!showLeaderboard)}
                variant="outline"
                size="sm"
                className="pixel-text text-xs"
              >
                <Trophy className="w-3 h-3 sm:w-4 sm:h-4 sm:mr-1" />
                <span className="hidden sm:inline">Scores</span>
              </Button>
              <Button
                onClick={restartGame}
                variant="outline"
                size="sm"
                className="pixel-text text-xs"
              >
                <RotateCcw className="w-3 h-3 sm:w-4 sm:h-4 sm:mr-1" />
                <span className="hidden sm:inline">Restart</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Game Area */}
      <main className="container max-w-7xl px-3 py-4 md:px-6 md:py-6">
        {showLeaderboard ? (
          <div className="max-w-2xl mx-auto">
            <Leaderboard />
            <Button
              onClick={() => setShowLeaderboard(false)}
              variant="outline"
              className="w-full mt-4 pixel-text"
            >
              Back to Game
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
            {/* Mobile: Player Status First */}
            <div className="lg:hidden">
              <PlayerStatus />
            </div>

            {/* Left Column - Map and Room Info */}
            <div className="lg:col-span-2 space-y-4 md:space-y-6">
              <DungeonMap />
              <RoomEvent />
              {gameState.inCombat && <div className="lg:hidden"><CombatView /></div>}
            </div>

            {/* Right Column - Player Status and Combat (Desktop) */}
            <div className="hidden lg:block space-y-6">
              <PlayerStatus />
              {gameState.inCombat && <CombatView />}
            </div>
          </div>
        )}

        {!showLeaderboard && (
          <div className="mt-6 md:mt-8 p-3 md:p-4 bg-card text-card-foreground rounded-lg border-2 border-border">
            <h3 className="font-bold pixel-text text-xs md:text-sm mb-2">How to Play</h3>
            <div className="grid sm:grid-cols-2 gap-3 md:gap-4">
              <div>
                <h4 className="font-bold text-xs mb-2 text-accent">Gameplay</h4>
                <ul className="text-[0.65rem] md:text-xs space-y-1 text-muted-foreground font-mono">
                  <li>• Tap/click connected rooms to explore</li>
                  <li>• Find loot, avoid traps, defeat enemies</li>
                  <li>• SLASH beats THRUST, THRUST beats BLOCK, BLOCK beats SLASH</li>
                  <li>• Defeat the Dungeon Boss to win!</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-xs mb-2 text-accent">Controls</h4>
                <ul className="text-[0.65rem] md:text-xs space-y-1 text-muted-foreground font-mono">
                  <li>• Tap rooms or use 1-9 keys</li>
                  <li>• Combat: Q/1: SLASH, W/2: THRUST, E/3: BLOCK</li>
                  <li>• R: Restart (when game over)</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
