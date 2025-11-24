import { useGame } from "@/contexts/GameContext";
import { Card } from "./ui/card";
import { Heart, Trophy, Coins } from "lucide-react";

export default function PlayerStatus() {
  const { gameState } = useGame();
  const { player } = gameState;

  const healthPercent = (player.health / player.maxHealth) * 100;
  const healthColor =
    healthPercent > 60 ? "bg-green-500" : healthPercent > 30 ? "bg-yellow-500" : "bg-red-500";

  return (
    <Card className="p-3 md:p-6 bg-card text-card-foreground">
      <h2 className="text-base md:text-xl font-bold mb-3 md:mb-4 pixel-text text-center">Player Status</h2>
      
      <div className="space-y-3 md:space-y-4">
        {/* Health */}
        <div>
          <div className="flex items-center justify-between mb-1.5 md:mb-2">
            <div className="flex items-center gap-1.5 md:gap-2">
              <Heart className="w-4 h-4 md:w-5 md:h-5 text-red-500" />
              <span className="font-bold pixel-text text-xs md:text-sm">Health</span>
            </div>
            <span className="font-mono text-xs md:text-sm">
              {player.health}/{player.maxHealth}
            </span>
          </div>
          <div className="w-full bg-secondary h-6 md:h-8 rounded-full overflow-hidden border-2 border-border">
            <div
              className={`h-full transition-all duration-300 ${healthColor}`}
              style={{ width: `${healthPercent}%` }}
            />
          </div>
        </div>

        {/* Score */}
        <div className="flex items-center justify-between p-2 md:p-3 bg-secondary/50 rounded-lg border-2 border-border">
          <div className="flex items-center gap-1.5 md:gap-2">
            <Trophy className="w-4 h-4 md:w-5 md:h-5 text-yellow-500" />
            <span className="font-bold pixel-text text-xs md:text-sm">Score</span>
          </div>
          <span className="font-mono text-base md:text-lg font-bold">{player.score}</span>
        </div>

        {/* Loot */}
        <div className="flex items-center justify-between p-2 md:p-3 bg-secondary/50 rounded-lg border-2 border-border">
          <div className="flex items-center gap-1.5 md:gap-2">
            <Coins className="w-4 h-4 md:w-5 md:h-5 text-amber-500" />
            <span className="font-bold pixel-text text-xs md:text-sm">Gold</span>
          </div>
          <span className="font-mono text-base md:text-lg font-bold">{player.loot}</span>
        </div>
      </div>
    </Card>
  );
}
