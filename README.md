# Micro Dungeon Crawler

I built this React/TypeScript dungeon-crawler prototype around procedural rooms and turn-based slash/thrust/block combat. Explore a dungeon, collect gold, and defeat the Dungeon Boss to win.

## Setup

Use Node.js `^20.19.0` or `>=22.12.0`, as required by the locked Vite version, and pnpm. The `packageManager` field in `package.json` pins pnpm 10.4.1.

From the repository root, install the locked dependencies and start Vite:

```bash
pnpm install --frozen-lockfile
VITE_BASE_PATH=/ pnpm dev
```

Open the local URL printed by Vite. Its configured port is 3000, with a fallback to another port if needed.

## Build and Run

For a site served at the domain root:

```bash
VITE_BASE_PATH=/ pnpm build
pnpm start
```

The build writes the frontend to `dist/public` and the Express server to `dist/index.js`. The production server uses port 3000 unless `PORT` is set. To preview the frontend build with Vite, use `pnpm preview`.

### Base Paths

Without an override, Vite uses `/games/<repository-directory-name>/`. `VITE_BASE_PATH` sets the frontend path during development or build. When serving a prefixed build with Express, set `BASE_PATH` to the same prefix:

```bash
VITE_BASE_PATH=/games/micro-crawl/ pnpm build
BASE_PATH=/games/micro-crawl pnpm start
```

Open `/games/micro-crawl/` on the server. Include the trailing slash in `VITE_BASE_PATH`; the server prefix can omit it. Set the frontend path when building, since changing `BASE_PATH` alone does not rebuild asset URLs.

## How to Play

- Start an adventure from the home screen. Each run has 5 to 10 connected rooms, including one boss.
- Click or tap a connected room, or press **1-9** to choose its position in the current room's connection list.
- In combat, use **Q/1** for slash, **W/2** for thrust, or **E/3** for block. The combat buttons also work with a mouse or touch.
- Slash beats thrust, thrust beats block, and block beats slash. A win deals 20 damage to the enemy, a loss costs 15 health, and a tie deals no damage.
- Collect gold for points, survive traps and enemies, and defeat the Dungeon Boss to win. Death ends the run.
- Use the Restart button for a new run, or press **R** after the game ends.
- Submit a qualifying score to the local top-10 leaderboard. Scores are stored in this browser's local storage.

## Current Limits

This is a single-dungeon prototype. There are no character classes, stamina, equipment, inventory, additional floors, or persistent upgrades. Movement follows room connections rather than WASD or arrow keys. Runs are held in React context and are not saved across page reloads; leaderboard entries remain local to the browser rather than syncing to a server.

## Checks

```bash
pnpm check
pnpm test
pnpm build
```

The dungeon-generation test checks 100 reproducible layouts for each supported room count, including boss presence and reachability from the start room.

## License

[MIT](LICENSE).
