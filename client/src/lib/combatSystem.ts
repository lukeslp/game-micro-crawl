import { AttackType, CombatResult, Enemy, RoomType } from "@/types/game";

/**
 * Rock-Paper-Scissors combat mechanics:
 * SLASH beats THRUST
 * THRUST beats BLOCK
 * BLOCK beats SLASH
 */
export function resolveCombat(
  playerAttack: AttackType,
  enemyAttack: AttackType
): CombatResult {
  const playerWon =
    (playerAttack === AttackType.SLASH && enemyAttack === AttackType.THRUST) ||
    (playerAttack === AttackType.THRUST && enemyAttack === AttackType.BLOCK) ||
    (playerAttack === AttackType.BLOCK && enemyAttack === AttackType.SLASH);

  const tie = playerAttack === enemyAttack;

  let message = "";
  let playerDamage = 0;
  let enemyDamage = 0;

  if (tie) {
    message = `Both used ${playerAttack}! No damage dealt.`;
  } else if (playerWon) {
    enemyDamage = 20;
    message = `Your ${playerAttack} beats enemy's ${enemyAttack}! Enemy takes 20 damage.`;
  } else {
    playerDamage = 15;
    message = `Enemy's ${enemyAttack} beats your ${playerAttack}! You take 15 damage.`;
  }

  return {
    playerWon,
    message,
    playerDamage,
    enemyDamage,
  };
}

/**
 * Generate an enemy based on room type
 */
export function generateEnemy(roomType: RoomType): Enemy {
  if (roomType === RoomType.BOSS) {
    return {
      name: "Dungeon Boss",
      health: 80,
      maxHealth: 80,
      attackPattern: [
        AttackType.SLASH,
        AttackType.THRUST,
        AttackType.BLOCK,
        AttackType.SLASH,
      ],
      currentTurn: 0,
    };
  }

  // Regular enemy
  const enemyNames = ["Goblin", "Skeleton", "Slime", "Rat", "Spider"];
  const name = enemyNames[Math.floor(Math.random() * enemyNames.length)];
  
  // Random attack pattern
  const patternLength = 3 + Math.floor(Math.random() * 3); // 3-5 moves
  const attackPattern: AttackType[] = [];
  const attacks = [AttackType.SLASH, AttackType.THRUST, AttackType.BLOCK];
  
  for (let i = 0; i < patternLength; i++) {
    attackPattern.push(attacks[Math.floor(Math.random() * attacks.length)]);
  }

  return {
    name,
    health: 40,
    maxHealth: 40,
    attackPattern,
    currentTurn: 0,
  };
}

/**
 * Get the enemy's next attack based on their pattern
 */
export function getEnemyAttack(enemy: Enemy): AttackType {
  const attack = enemy.attackPattern[enemy.currentTurn % enemy.attackPattern.length];
  return attack;
}
