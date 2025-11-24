import { useGame } from "@/contexts/GameContext";
import { RoomType } from "@/types/game";
import { Card } from "./ui/card";
import { Skull, Trophy, Zap, Coins, Home, Circle } from "lucide-react";

export default function DungeonMap() {
  const { gameState, moveToRoom } = useGame();
  const { rooms, currentRoomId, inCombat } = gameState;

  const getRoomIcon = (type: RoomType, cleared: boolean) => {
    if (!cleared) {
      switch (type) {
        case RoomType.START:
          return <Home className="w-4 h-4 md:w-5 md:h-5" />;
        case RoomType.BOSS:
          return <Skull className="w-4 h-4 md:w-5 md:h-5" />;
        case RoomType.ENEMY:
          return <Zap className="w-4 h-4 md:w-5 md:h-5" />;
        case RoomType.LOOT:
          return <Coins className="w-4 h-4 md:w-5 md:h-5" />;
        case RoomType.TRAP:
          return <Trophy className="w-4 h-4 md:w-5 md:h-5" />;
        default:
          return <Circle className="w-4 h-4 md:w-5 md:h-5" />;
      }
    }
    return <Circle className="w-4 h-4 md:w-5 md:h-5" />;
  };

  const getRoomColor = (roomId: number, visited: boolean, cleared: boolean) => {
    if (roomId === currentRoomId) {
      return "bg-primary text-primary-foreground border-primary";
    }
    if (cleared) {
      return "bg-secondary text-secondary-foreground border-border opacity-60";
    }
    if (visited) {
      return "bg-accent text-accent-foreground border-accent";
    }
    return "bg-muted text-muted-foreground border-border";
  };

  const isRoomAccessible = (roomId: number) => {
    const currentRoom = rooms[currentRoomId];
    return currentRoom.connections.includes(roomId) && !inCombat;
  };

  // Calculate grid dimensions
  const maxRow = Math.max(...rooms.map(r => r.row));
  const maxCol = Math.max(...rooms.map(r => r.col));
  const gridRows = maxRow + 1;
  const gridCols = maxCol + 1;

  // Create a 2D grid
  const grid: (number | null)[][] = Array.from({ length: gridRows }, () =>
    Array(gridCols).fill(null)
  );

  // Place rooms in grid
  rooms.forEach(room => {
    grid[room.row][room.col] = room.id;
  });

  return (
    <Card className="p-3 md:p-4 bg-card text-card-foreground">
      <h2 className="text-base md:text-xl font-bold mb-3 md:mb-4 pixel-text text-center">Dungeon Map</h2>
      
      {/* Grid Layout */}
      <div className="bg-secondary/30 rounded-lg border-2 border-border p-2 md:p-4 overflow-x-auto">
        <div 
          className="grid gap-1 md:gap-2 mx-auto"
          style={{
            gridTemplateColumns: `repeat(${gridCols}, minmax(0, 1fr))`,
            maxWidth: `${gridCols * 80}px`
          }}
        >
          {grid.map((row, rowIndex) =>
            row.map((roomId, colIndex) => {
              if (roomId === null) {
                // Empty grid cell
                return (
                  <div
                    key={`${rowIndex}-${colIndex}`}
                    className="aspect-square"
                  />
                );
              }

              const room = rooms[roomId];
              const accessible = isRoomAccessible(room.id);
              const isCurrent = room.id === currentRoomId;

              return (
                <div key={`${rowIndex}-${colIndex}`} className="aspect-square relative">
                  {/* Connection lines */}
                  {room.connections.map(connId => {
                    const connRoom = rooms[connId];
                    const isHorizontal = connRoom.row === room.row;
                    const isVertical = connRoom.col === room.col;
                    const isRight = isHorizontal && connRoom.col > room.col;
                    const isDown = isVertical && connRoom.row > room.row;

                    if (isRight) {
                      return (
                        <div
                          key={connId}
                          className="absolute top-1/2 left-full w-1 md:w-2 h-0.5 md:h-1 bg-border -translate-y-1/2"
                        />
                      );
                    }
                    if (isDown) {
                      return (
                        <div
                          key={connId}
                          className="absolute top-full left-1/2 w-0.5 md:w-1 h-1 md:h-2 bg-border -translate-x-1/2"
                        />
                      );
                    }
                    return null;
                  })}

                  {/* Room button */}
                  <button
                    onClick={() => accessible && moveToRoom(room.id)}
                    disabled={!accessible}
                    className={`w-full h-full rounded-lg border-2 md:border-4 flex items-center justify-center transition-all duration-200 ${getRoomColor(room.id, room.visited, room.cleared)} ${
                      accessible && !isCurrent
                        ? "hover:scale-105 cursor-pointer hover:shadow-lg"
                        : ""
                    } ${isCurrent ? "scale-105 md:scale-110 shadow-xl ring-2 md:ring-4 ring-primary" : ""} ${
                      !accessible && !isCurrent ? "opacity-40 cursor-not-allowed" : ""
                    }`}
                    title={`Room ${room.id + 1}${room.visited ? ` - ${room.type}` : ""}`}
                  >
                    {getRoomIcon(room.type, room.cleared)}
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-3 md:mt-4 grid grid-cols-2 sm:flex sm:flex-wrap gap-2 sm:gap-4 text-[0.65rem] md:text-xs">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 md:w-4 md:h-4 rounded-lg bg-primary border-2 border-primary" />
          <span className="text-muted-foreground">Current</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 md:w-4 md:h-4 rounded-lg bg-accent border-2 border-accent" />
          <span className="text-muted-foreground">Visited</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 md:w-4 md:h-4 rounded-lg bg-secondary border-2 border-border opacity-60" />
          <span className="text-muted-foreground">Cleared</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 md:w-4 md:h-4 rounded-lg bg-muted border-2 border-border" />
          <span className="text-muted-foreground">Unknown</span>
        </div>
      </div>
    </Card>
  );
}
