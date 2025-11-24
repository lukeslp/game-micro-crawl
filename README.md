# Micro Dungeon Crawler

A procedurally generated roguelike dungeon crawler with slash-thrust-block combat mechanics.

## About

Descend into procedurally generated dungeons, battle monsters with tactical combat, collect loot, and defeat the boss. Every run is different with randomized layouts, enemies, and items.

## Features

- Procedural dungeon generation
- Tactical turn-based combat
- Slash-thrust-block combat system
- Loot and equipment system
- Character progression
- Boss encounters
- Permadeath (roguelike)
- Modern React-based UI
- Responsive design

## Setup

### Prerequisites

- Node.js 18+ and npm/pnpm
- Modern web browser

### Installation

```bash
cd micro-crawl
npm install    # or: pnpm install
```

### Development

```bash
npm run dev    # Start development server
```

### Production Build

```bash
npm run build  # Build for production
npm run preview # Preview build
```

## How to Play

1. **Start a Run**
   - Create or select character class
   - Begin at dungeon entrance

2. **Navigate Dungeons**
   - Use WASD or arrow keys to move
   - Explore rooms and corridors
   - Find stairs to descend deeper

3. **Combat**
   - **Slash**: Quick attack, moderate damage
   - **Thrust**: Powerful attack, slower
   - **Block**: Reduce incoming damage, recover stamina
   - Manage health and stamina carefully

4. **Loot & Progression**
   - Collect weapons, armor, and consumables
   - Upgrade equipment
   - Find rare artifacts

5. **Boss Fight**
   - Reach the final floor
   - Defeat the boss to win
   - Unlock new content

6. **Death & Restart**
   - Permadeath: death ends the run
   - Unlock persistent upgrades
   - Try new strategies

## Game Mechanics

### Combat System

- **Slash**: Fast, moderate damage, low stamina cost
- **Thrust**: Slow, high damage, high stamina cost
- **Block**: Reduces damage, regenerates stamina
- **Stamina**: Required for all actions, regenerates slowly
- **Positioning**: Tactical movement matters

### Character Stats

- **Health (HP)**: Damage capacity
- **Stamina**: Action resource
- **Attack**: Base damage output
- **Defense**: Damage reduction
- **Speed**: Turn order and dodge chance

### Dungeon Generation

- Randomly generated each run
- Progressive difficulty by floor
- Secret rooms and treasure vaults
- Environmental hazards
- Boss room on final floor

### Loot System

- Weapons: Swords, axes, spears, bows
- Armor: Helms, chest pieces, boots
- Consumables: Potions, scrolls, food
- Artifacts: Unique powerful items

## Controls

### Movement
- **WASD** or **Arrow Keys**: Move character
- **Click**: Move to tile (if pathfinding enabled)

### Combat
- **1 or Z**: Slash attack
- **2 or X**: Thrust attack
- **3 or C**: Block
- **Space**: Wait/skip turn

### Interface
- **I**: Open inventory
- **C**: Character sheet
- **Esc**: Pause menu

## Technical Stack

- **Frontend**: React 18, TypeScript
- **State Management**: Zustand
- **Rendering**: HTML Canvas or SVG
- **Procedural Generation**: Custom algorithms
- **Build**: Vite
- **Styling**: Tailwind CSS

## Browser Compatibility

- Chrome/Edge 100+
- Firefox 95+
- Safari 15+

## File Structure

```
micro-crawl/
├── client/           # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── engine/      # Game engine
│   │   ├── generation/  # Dungeon gen
│   │   └── combat/      # Combat system
│   ├── public/
│   └── index.html
├── dist/            # Production build
├── package.json
└── README.md        # This file
```

## Tips

- Block to recover stamina before big attacks
- Don't rush into rooms blindly
- Save powerful items for boss fights
- Balance offense and defense equipment
- Learn enemy attack patterns
- Explore thoroughly for secrets

## Credits

Created by Luke Steuber
