export interface LeaderboardEntry {
  name: string;
  score: number;
  gold: number;
  date: string;
  victory: boolean;
}

const LEADERBOARD_KEY = "dungeon-crawler-leaderboard";
const MAX_ENTRIES = 10;

export function getLeaderboard(): LeaderboardEntry[] {
  try {
    const data = localStorage.getItem(LEADERBOARD_KEY);
    if (!data) return [];
    return JSON.parse(data);
  } catch (error) {
    console.error("Failed to load leaderboard:", error);
    return [];
  }
}

export function addLeaderboardEntry(entry: Omit<LeaderboardEntry, "date">): void {
  try {
    const leaderboard = getLeaderboard();
    const newEntry: LeaderboardEntry = {
      ...entry,
      date: new Date().toISOString(),
    };
    
    leaderboard.push(newEntry);
    leaderboard.sort((a, b) => b.score - a.score);
    
    const trimmed = leaderboard.slice(0, MAX_ENTRIES);
    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(trimmed));
  } catch (error) {
    console.error("Failed to save leaderboard entry:", error);
  }
}

export function clearLeaderboard(): void {
  try {
    localStorage.removeItem(LEADERBOARD_KEY);
  } catch (error) {
    console.error("Failed to clear leaderboard:", error);
  }
}

export function isHighScore(score: number): boolean {
  const leaderboard = getLeaderboard();
  if (leaderboard.length < MAX_ENTRIES) return true;
  return score > leaderboard[leaderboard.length - 1].score;
}
