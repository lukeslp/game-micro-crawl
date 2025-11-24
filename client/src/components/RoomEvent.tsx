import { useGame } from "@/contexts/GameContext";
import { Card } from "./ui/card";
import { RoomType } from "@/types/game";
import { AlertTriangle, Coins, Skull, Home, Circle } from "lucide-react";

export default function RoomEvent() {
  const { gameState } = useGame();
  const { rooms, currentRoomId, combatLog, inCombat } = gameState;
  const currentRoom = rooms[currentRoomId];

  const getRoomDescription = () => {
    if (inCombat) {
      return "⚔️ Combat in Progress!";
    }

    if (currentRoom.cleared) {
      return "This room has been cleared.";
    }

    switch (currentRoom.type) {
      case RoomType.START:
        return "You are at the dungeon entrance. Choose your path wisely.";
      case RoomType.EMPTY:
        return "An empty room. Nothing of interest here.";
      case RoomType.LOOT:
        return "You sense treasure nearby...";
      case RoomType.TRAP:
        return "Something feels off about this room...";
      case RoomType.ENEMY:
        return "You hear hostile sounds echoing in the darkness...";
      case RoomType.BOSS:
        return "A powerful presence fills this chamber...";
      default:
        return "You enter a mysterious room.";
    }
  };

  const getRoomIcon = () => {
    if (inCombat) return <Skull className="w-8 h-8 text-destructive" />;
    
    switch (currentRoom.type) {
      case RoomType.START:
        return <Home className="w-8 h-8 text-primary" />;
      case RoomType.LOOT:
        return <Coins className="w-8 h-8 text-amber-500" />;
      case RoomType.TRAP:
        return <AlertTriangle className="w-8 h-8 text-yellow-500" />;
      case RoomType.ENEMY:
      case RoomType.BOSS:
        return <Skull className="w-8 h-8 text-destructive" />;
      default:
        return <Circle className="w-8 h-8 text-muted-foreground" />;
    }
  };

  return (
    <Card className="p-6 bg-card text-card-foreground">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">{getRoomIcon()}</div>
        <div className="flex-1 space-y-3">
          <h3 className="text-lg font-bold pixel-text">
            Room {currentRoomId + 1}
          </h3>
          <p className="text-muted-foreground">{getRoomDescription()}</p>
          
          {/* Event Log */}
          {combatLog.length > 0 && !inCombat && (
            <div className="bg-secondary/50 p-3 rounded-lg border-2 border-border">
              <p className="font-mono text-sm text-primary font-bold">
                {combatLog[0]}
              </p>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
