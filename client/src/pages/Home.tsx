import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Sword, Shield, Trophy, Skull } from "lucide-react";
import { useLocation } from "wouter";

export default function Home() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen flex items-center justify-center bg-background text-foreground p-4">
      <Card className="max-w-2xl w-full p-8 md:p-12 bg-card text-card-foreground border-4 border-primary">
        <div className="text-center space-y-8">
          {/* Title */}
          <div className="space-y-4">
            <h1 className="text-3xl md:text-5xl font-bold pixel-text text-primary">
              Micro-Dungeon
            </h1>
            <h2 className="text-2xl md:text-4xl font-bold pixel-text text-accent">
              Crawler
            </h2>
          </div>

          {/* Icons */}
          <div className="flex justify-center gap-6 py-6">
            <Sword className="w-12 h-12 text-primary animate-pulse" />
            <Shield className="w-12 h-12 text-accent" />
            <Trophy className="w-12 h-12 text-yellow-500" />
            <Skull className="w-12 h-12 text-destructive animate-pulse" />
          </div>

          {/* Description */}
          <div className="space-y-4 text-muted-foreground">
            <p className="text-sm md:text-base">
              Explore a dangerous dungeon filled with treasure, traps, and terrifying enemies.
            </p>
            <p className="text-sm md:text-base">
              Master the art of combat using the ancient rock-paper-scissors technique.
            </p>
            <p className="text-sm md:text-base font-bold text-primary">
              Can you defeat the Dungeon Boss and claim victory?
            </p>
          </div>

          {/* Start Button */}
          <Button
            onClick={() => setLocation("/game")}
            size="lg"
            className="w-full md:w-auto text-lg md:text-xl pixel-text h-16 md:h-20 px-12"
          >
            Start Adventure
          </Button>

          {/* Game Info */}
          <div className="pt-6 border-t-2 border-border">
            <p className="text-xs md:text-sm text-muted-foreground font-mono">
              A retro dungeon crawler • Turn-based combat • Endless replayability
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
