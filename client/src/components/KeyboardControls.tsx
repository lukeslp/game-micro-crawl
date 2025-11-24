import { useGame } from "@/contexts/GameContext";
import { AttackType } from "@/types/game";
import { useEffect } from "react";

/**
 * Keyboard controls for accessibility
 * - Number keys 1-9: Navigate to connected rooms (when not in combat)
 * - Q/W/E or 1/2/3: Select attack in combat (SLASH/THRUST/BLOCK)
 * - R: Restart game
 */
export default function KeyboardControls() {
  const { gameState, moveToRoom, attack, restartGame } = useGame();

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // Restart with R key
      if (e.key.toLowerCase() === "r" && gameState.gameOver) {
        restartGame();
        return;
      }

      // Combat controls
      if (gameState.inCombat && !gameState.gameOver) {
        switch (e.key.toLowerCase()) {
          case "q":
          case "1":
            attack(AttackType.SLASH);
            break;
          case "w":
          case "2":
            attack(AttackType.THRUST);
            break;
          case "e":
          case "3":
            attack(AttackType.BLOCK);
            break;
        }
        return;
      }

      // Navigation controls (when not in combat)
      if (!gameState.inCombat && !gameState.gameOver) {
        const currentRoom = gameState.rooms[gameState.currentRoomId];
        const connections = currentRoom.connections;

        // Number keys 1-9 to navigate to connected rooms
        const keyNum = parseInt(e.key);
        if (keyNum >= 1 && keyNum <= 9) {
          const targetRoomId = connections[keyNum - 1];
          if (targetRoomId !== undefined) {
            moveToRoom(targetRoomId);
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [gameState, moveToRoom, attack, restartGame]);

  return null; // This component doesn't render anything
}
