import { type Room, RoomType } from "../types/game.ts";

/**
 * Generates a random dungeon with rooms arranged in a grid
 * Uses a grid structure with guaranteed connectivity
 */
export function generateDungeon(): Room[] {
  const roomCount = Math.floor(Math.random() * 6) + 5; // 5-10 rooms
  const gridSize = Math.ceil(Math.sqrt(roomCount * 1.5)); // Slightly larger grid for spacing
  const rooms: Room[] = [];
  
  // Generate random positions on the grid
  const positions: Array<{ row: number; col: number }> = [];
  
  while (positions.length < roomCount) {
    const row = Math.floor(Math.random() * gridSize);
    const col = Math.floor(Math.random() * gridSize);
    
    // Check if position is already taken
    if (!positions.some(p => p.row === row && p.col === col)) {
      positions.push({ row, col });
    }
  }
  
  // Sort positions for consistent ordering (top-left to bottom-right)
  positions.sort((a, b) => {
    if (a.row !== b.row) return a.row - b.row;
    return a.col - b.col;
  });
  
  // Create rooms
  positions.forEach((pos, index) => {
    rooms.push({
      id: index,
      type: index === 0 ? RoomType.START : RoomType.EMPTY,
      row: pos.row,
      col: pos.col,
      connections: [],
      visited: index === 0,
      cleared: index === 0,
    });
  });
  
  // Connect adjacent rooms (up, down, left, right)
  rooms.forEach((room) => {
    rooms.forEach((otherRoom) => {
      if (room.id === otherRoom.id) return;
      
      // Check if rooms are adjacent (horizontally or vertically)
      const rowDiff = Math.abs(room.row - otherRoom.row);
      const colDiff = Math.abs(room.col - otherRoom.col);
      
      if ((rowDiff === 1 && colDiff === 0) || (rowDiff === 0 && colDiff === 1)) {
        if (!room.connections.includes(otherRoom.id)) {
          room.connections.push(otherRoom.id);
        }
      }
    });
  });
  
  // Ensure all rooms are connected using BFS
  const visited = new Set<number>();
  const queue = [0];
  visited.add(0);
  
  while (queue.length > 0) {
    const current = queue.shift()!;
    const room = rooms[current];
    
    room.connections.forEach(connId => {
      if (!visited.has(connId)) {
        visited.add(connId);
        queue.push(connId);
      }
    });
  }
  
  // If not all rooms are connected, add connections to nearest unvisited rooms
  while (visited.size < rooms.length) {
    let nearestDist = Infinity;
    let unvisitedRoomId = -1;
    let connectedRoomId = -1;
    
    // Find the nearest unvisited room to any visited room
    rooms.forEach((room) => {
      if (!visited.has(room.id)) {
        rooms.forEach((otherRoom) => {
          if (visited.has(otherRoom.id)) {
            const dist = Math.abs(room.row - otherRoom.row) + Math.abs(room.col - otherRoom.col);
            if (dist < nearestDist) {
              nearestDist = dist;
              unvisitedRoomId = room.id;
              connectedRoomId = otherRoom.id;
            }
          }
        });
      }
    });
    
    if (unvisitedRoomId !== -1 && connectedRoomId !== -1) {
      rooms[unvisitedRoomId].connections.push(connectedRoomId);
      rooms[connectedRoomId].connections.push(unvisitedRoomId);
      visited.add(unvisitedRoomId);
    } else {
      break; // No more rooms to connect
    }
  }

  // Assign room types (excluding the start room)
  const typesToAssign = [
    RoomType.LOOT,
    RoomType.LOOT,
    RoomType.TRAP,
    RoomType.ENEMY,
    RoomType.ENEMY,
    RoomType.BOSS,
  ];

  // Keep a boss even when a smaller dungeon truncates the room types.
  typesToAssign[Math.min(roomCount - 2, typesToAssign.length - 1)] = RoomType.BOSS;

  // Shuffle and assign types
  for (let i = 1; i < rooms.length; i++) {
    if (i - 1 < typesToAssign.length) {
      rooms[i].type = typesToAssign[i - 1];
    } else {
      // Random type for extra rooms
      const types = [RoomType.EMPTY, RoomType.LOOT, RoomType.TRAP, RoomType.ENEMY];
      rooms[i].type = types[Math.floor(Math.random() * types.length)];
    }
  }

  // Shuffle room types (except start)
  for (let i = rooms.length - 1; i > 1; i--) {
    const j = Math.floor(Math.random() * (i - 1)) + 1;
    const temp = rooms[i].type;
    rooms[i].type = rooms[j].type;
    rooms[j].type = temp;
  }

  return rooms;
}
