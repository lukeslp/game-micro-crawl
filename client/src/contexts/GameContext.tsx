import { generateDungeon } from "@/lib/dungeonGenerator";
import { generateEnemy, getEnemyAttack, resolveCombat } from "@/lib/combatSystem";
import { AttackType, GameState, RoomType } from "@/types/game";
import { createContext, useContext, useState, ReactNode } from "react";

interface GameContextType {
  gameState: GameState;
  moveToRoom: (roomId: number) => void;
  attack: (playerAttack: AttackType) => void;
  restartGame: () => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

function createInitialGameState(): GameState {
  const rooms = generateDungeon();
  
  return {
    player: {
      health: 100,
      maxHealth: 100,
      score: 0,
      loot: 0,
    },
    currentRoomId: 0,
    rooms,
    inCombat: false,
    currentEnemy: null,
    gameOver: false,
    victory: false,
    combatLog: [],
  };
}

export function GameProvider({ children }: { children: ReactNode }) {
  const [gameState, setGameState] = useState<GameState>(createInitialGameState());

  const moveToRoom = (roomId: number) => {
    if (gameState.inCombat || gameState.gameOver) return;

    const currentRoom = gameState.rooms[gameState.currentRoomId];
    if (!currentRoom.connections.includes(roomId)) return;

    const targetRoom = gameState.rooms[roomId];
    
    setGameState((prev) => {
      const newRooms = [...prev.rooms];
      newRooms[roomId] = { ...newRooms[roomId], visited: true };

      let newState: GameState = {
        ...prev,
        currentRoomId: roomId,
        rooms: newRooms,
      };

      // Handle room events if not cleared
      if (!targetRoom.cleared) {
        switch (targetRoom.type) {
          case RoomType.LOOT: {
            const lootAmount = 50 + Math.floor(Math.random() * 51); // 50-100
            newState.player = {
              ...newState.player,
              loot: newState.player.loot + lootAmount,
              score: newState.player.score + lootAmount,
            };
            newState.combatLog = [`You found ${lootAmount} gold!`];
            newRooms[roomId].cleared = true;
            break;
          }
          case RoomType.TRAP: {
            const damage = 10 + Math.floor(Math.random() * 16); // 10-25
            const newHealth = Math.max(0, newState.player.health - damage);
            newState.player = {
              ...newState.player,
              health: newHealth,
            };
            newState.combatLog = [`A trap was triggered! You took ${damage} damage.`];
            newRooms[roomId].cleared = true;
            
            if (newHealth <= 0) {
              newState.gameOver = true;
            }
            break;
          }
          case RoomType.ENEMY:
          case RoomType.BOSS: {
            const enemy = generateEnemy(targetRoom.type);
            newState.inCombat = true;
            newState.currentEnemy = enemy;
            newState.combatLog = [`A ${enemy.name} appears! Prepare for battle!`];
            break;
          }
          case RoomType.EMPTY:
          case RoomType.START: {
            newState.combatLog = ["The room is empty."];
            newRooms[roomId].cleared = true;
            break;
          }
        }
      } else {
        newState.combatLog = ["You've already cleared this room."];
      }

      return newState;
    });
  };

  const attack = (playerAttack: AttackType) => {
    if (!gameState.inCombat || !gameState.currentEnemy) return;

    const enemy = gameState.currentEnemy;
    const enemyAttack = getEnemyAttack(enemy);
    const result = resolveCombat(playerAttack, enemyAttack);

    setGameState((prev) => {
      const newEnemy = {
        ...enemy,
        health: Math.max(0, enemy.health - result.enemyDamage),
        currentTurn: enemy.currentTurn + 1,
      };

      const newPlayerHealth = Math.max(0, prev.player.health - result.playerDamage);
      
      let newState: GameState = {
        ...prev,
        player: {
          ...prev.player,
          health: newPlayerHealth,
        },
        currentEnemy: newEnemy,
        combatLog: [result.message, ...prev.combatLog.slice(0, 4)],
      };

      // Check if enemy is defeated
      if (newEnemy.health <= 0) {
        const scoreGain = enemy.name === "Dungeon Boss" ? 200 : 100;
        newState = {
          ...newState,
          inCombat: false,
          currentEnemy: null,
        };
        newState = {
          ...newState,
          player: {
            ...newState.player,
            score: newState.player.score + scoreGain,
          },
          combatLog: [
            `${enemy.name} defeated! +${scoreGain} points`,
            ...newState.combatLog,
          ],
        };
        
        const newRooms = [...newState.rooms];
        newRooms[newState.currentRoomId].cleared = true;
        newState.rooms = newRooms;

        // Check for victory (boss defeated)
        if (enemy.name === "Dungeon Boss") {
          newState.victory = true;
          newState.gameOver = true;
        }
      }

      // Check if player is defeated
      if (newPlayerHealth <= 0) {
        newState.gameOver = true;
        newState.combatLog = ["You have been defeated...", ...newState.combatLog];
      }

      return newState;
    });
  };

  const restartGame = () => {
    setGameState(createInitialGameState());
  };

  return (
    <GameContext.Provider value={{ gameState, moveToRoom, attack, restartGame }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error("useGame must be used within GameProvider");
  }
  return context;
}
