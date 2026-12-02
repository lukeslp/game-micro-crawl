import assert from "node:assert/strict";
import test from "node:test";
import { generateDungeon } from "./dungeonGenerator.ts";
import { RoomType } from "../types/game.ts";

for (let roomCount = 5; roomCount <= 10; roomCount++) {
  test(`${roomCount} rooms always include a reachable boss`, (t) => {
    for (let seed = 1; seed <= 100; seed++) {
      let state = seed;
      let firstCall = true;
      const random = t.mock.method(Math, "random", () => {
        // Force the room-count draw, then vary layouts and room shuffles.
        if (firstCall) {
          firstCall = false;
          return (roomCount - 5 + 0.5) / 6;
        }
        state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
        return state / 2 ** 32;
      });

      try {
        const rooms = generateDungeon();
        assert.equal(rooms.length, roomCount);
        const starts = rooms.filter((room) => room.type === RoomType.START);
        const bosses = rooms.filter((room) => room.type === RoomType.BOSS);
        assert.equal(starts.length, 1);
        assert.equal(bosses.length, 1, `seed ${seed}`);
        assert.notEqual(bosses[0].id, starts[0].id);

        const visited = new Set<number>();
        const pending = [starts[0].id];
        while (pending.length > 0) {
          const id = pending.pop()!;
          if (visited.has(id)) continue;
          visited.add(id);
          const room = rooms.find((candidate) => candidate.id === id);
          assert.ok(room, `connection points to missing room ${id}`);
          pending.push(...room.connections);
        }
        assert.ok(visited.has(bosses[0].id), `unreachable boss for seed ${seed}`);
        assert.equal(visited.size, roomCount, `disconnected rooms for seed ${seed}`);
      } finally {
        random.mock.restore();
      }
    }
  });
}
