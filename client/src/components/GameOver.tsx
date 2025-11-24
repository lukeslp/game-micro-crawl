import { useGame } from "@/contexts/GameContext";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Trophy, Skull, RotateCcw } from "lucide-react";
import { addLeaderboardEntry, isHighScore } from "@/lib/leaderboard";
import { useState, useEffect } from "react";
import NameEntryDialog from "./NameEntryDialog";

export default function GameOver() {
  const { gameState, restartGame } = useGame();
  const { victory, player } = gameState;
  const [showNameEntry, setShowNameEntry] = useState(false);
  const [scoreSaved, setScoreSaved] = useState(false);

  useEffect(() => {
    if (gameState.gameOver && !scoreSaved) {
      if (isHighScore(player.score)) {
        setShowNameEntry(true);
      }
    }
  }, [gameState.gameOver, player.score, scoreSaved]);

  const handleNameSubmit = (name: string) => {
    addLeaderboardEntry({
      name,
      score: player.score,
      gold: player.loot,
      victory,
    });
    setShowNameEntry(false);
    setScoreSaved(true);
  };

  if (showNameEntry) {
    return <NameEntryDialog onSubmit={handleNameSubmit} score={player.score} />;
  }

  return (
    <div className="fixed inset-0 bg-background/95 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <Card className="max-w-md w-full p-8 bg-card text-card-foreground border-4 border-primary">
        <div className="text-center space-y-6">
          {/* Icon */}
          <div className="flex justify-center">
            {victory ? (
              <Trophy className="w-24 h-24 text-yellow-500 animate-bounce" />
            ) : (
              <Skull className="w-24 h-24 text-destructive animate-pulse" />
            )}
          </div>

          {/* Title */}
          <h1 className="text-4xl font-bold pixel-text">
            {victory ? "VICTORY!" : "GAME OVER"}
          </h1>

          {/* Message */}
          <p className="text-lg text-muted-foreground">
            {victory
              ? "You have defeated the Dungeon Boss and conquered the dungeon!"
              : "You have been defeated in the dungeon..."}
          </p>

          {/* Stats */}
          <div className="bg-secondary/50 p-6 rounded-lg border-2 border-border space-y-3">
            <div className="flex justify-between items-center">
              <span className="font-bold pixel-text">Final Score:</span>
              <span className="font-mono text-2xl font-bold text-primary">
                {player.score}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-bold pixel-text">Gold Collected:</span>
              <span className="font-mono text-xl font-bold text-amber-500">
                {player.loot}
              </span>
            </div>
            {!victory && (
              <div className="flex justify-between items-center">
                <span className="font-bold pixel-text">Health Remaining:</span>
                <span className="font-mono text-xl font-bold text-red-500">
                  {player.health}
                </span>
              </div>
            )}
          </div>

          {/* Restart Button */}
          <Button
            onClick={() => {
              setScoreSaved(false);
              restartGame();
            }}
            size="lg"
            className="w-full text-lg pixel-text h-14"
          >
            <RotateCcw className="w-5 h-5 mr-2" />
            Play Again
          </Button>
        </div>
      </Card>
    </div>
  );
}
