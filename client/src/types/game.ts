// Game data structures and types

export enum RoomType {
  EMPTY = "empty",
  LOOT = "loot",
  TRAP = "trap",
  ENEMY = "enemy",
  START = "start",
  BOSS = "boss"
}

export enum AttackType {
  SLASH = "slash",
  THRUST = "thrust",
  BLOCK = "block"
}

export interface Room {
  id: number;
  type: RoomType;
  connections: number[]; // IDs of connected rooms
  visited: boolean;
  cleared: boolean;
  row: number; // Grid row position
  col: number; // Grid column position
}

export interface Enemy {
  name: string;
  health: number;
  maxHealth: number;
  attackPattern: AttackType[];
  currentTurn: number;
}

export interface Player {
  health: number;
  maxHealth: number;
  score: number;
  loot: number;
}

export interface GameState {
  player: Player;
  currentRoomId: number;
  rooms: Room[];
  inCombat: boolean;
  currentEnemy: Enemy | null;
  gameOver: boolean;
  victory: boolean;
  combatLog: string[];
}

export interface CombatResult {
  playerWon: boolean;
  message: string;
  playerDamage: number;
  enemyDamage: number;
}
