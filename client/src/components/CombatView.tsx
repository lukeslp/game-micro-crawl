import { useGame } from "@/contexts/GameContext";
import { AttackType } from "@/types/game";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Sword, Shield, Zap } from "lucide-react";

export default function CombatView() {
  const { gameState, attack } = useGame();
  const { currentEnemy, player } = gameState;

  if (!currentEnemy) return null;

  const handleAttack = (attackType: AttackType) => {
    attack(attackType);
  };

  const enemyHealthPercent = (currentEnemy.health / currentEnemy.maxHealth) * 100;
  const playerHealthPercent = (player.health / player.maxHealth) * 100;

  return (
    <Card className="p-3 md:p-6 bg-card text-card-foreground border-2 border-primary">
      <div className="space-y-4 md:space-y-6">
        {/* Enemy Status */}
        <div className="text-center">
          <h3 className="text-lg md:text-2xl font-bold mb-2 text-destructive pixel-text">
            {currentEnemy.name}
          </h3>
          <div className="w-full bg-secondary h-5 md:h-6 rounded-full overflow-hidden border-2 border-border">
            <div
              className="h-full bg-destructive transition-all duration-300"
              style={{ width: `${enemyHealthPercent}%` }}
            />
          </div>
          <p className="text-xs md:text-sm mt-1 font-mono">
            HP: {currentEnemy.health}/{currentEnemy.maxHealth}
          </p>
        </div>

        {/* Combat Log */}
        <div className="bg-secondary/50 p-2 md:p-4 rounded-lg border-2 border-border min-h-[80px] md:min-h-[100px]">
          <h4 className="text-[0.65rem] md:text-xs font-bold pixel-text mb-1.5 md:mb-2 text-accent">Combat Log</h4>
          <div className="space-y-0.5 md:space-y-1">
            {gameState.combatLog.slice(0, 3).map((log, index) => (
              <p
                key={index}
                className={`text-xs md:text-sm font-mono transition-all duration-300 ${index === 0 ? "text-primary font-bold" : "text-muted-foreground opacity-70"}`}
              >
                {log}
              </p>
            ))}
          </div>
        </div>

        {/* Attack Buttons */}
        <div className="grid grid-cols-3 gap-2 md:gap-4">
          <Button
            onClick={() => handleAttack(AttackType.SLASH)}
            className="h-20 md:h-24 flex flex-col gap-1 md:gap-2 pixel-text active:scale-95 md:hover:scale-105 transition-transform"
            variant="default"
          >
            <Sword className="w-5 h-5 md:w-8 md:h-8" />
            <span className="text-[0.6rem] md:text-xs">SLASH</span>
            <span className="text-[0.5rem] md:text-[0.6rem] opacity-75 normal-case hidden sm:block">Beats THRUST</span>
          </Button>
          <Button
            onClick={() => handleAttack(AttackType.THRUST)}
            className="h-20 md:h-24 flex flex-col gap-1 md:gap-2 pixel-text active:scale-95 md:hover:scale-105 transition-transform"
            variant="default"
          >
            <Zap className="w-5 h-5 md:w-8 md:h-8" />
            <span className="text-[0.6rem] md:text-xs">THRUST</span>
            <span className="text-[0.5rem] md:text-[0.6rem] opacity-75 normal-case hidden sm:block">Beats BLOCK</span>
          </Button>
          <Button
            onClick={() => handleAttack(AttackType.BLOCK)}
            className="h-20 md:h-24 flex flex-col gap-1 md:gap-2 pixel-text active:scale-95 md:hover:scale-105 transition-transform"
            variant="default"
          >
            <Shield className="w-5 h-5 md:w-8 md:h-8" />
            <span className="text-[0.6rem] md:text-xs">BLOCK</span>
            <span className="text-[0.5rem] md:text-[0.6rem] opacity-75 normal-case hidden sm:block">Beats SLASH</span>
          </Button>
        </div>

        {/* Player Status */}
        <div className="text-center">
          <h3 className="text-sm md:text-lg font-bold mb-1.5 md:mb-2 pixel-text">Your Health</h3>
          <div className="w-full bg-secondary h-5 md:h-6 rounded-full overflow-hidden border-2 border-border">
            <div
              className="h-full bg-green-500 transition-all duration-300"
              style={{ width: `${playerHealthPercent}%` }}
            />
          </div>
          <p className="text-xs md:text-sm mt-1 font-mono">
            HP: {player.health}/{player.maxHealth}
          </p>
        </div>
      </div>
    </Card>
  );
}
