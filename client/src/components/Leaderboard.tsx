import { getLeaderboard, clearLeaderboard, LeaderboardEntry } from "@/lib/leaderboard";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Trophy, Trash2, Crown } from "lucide-react";
import { useState } from "react";

export default function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(getLeaderboard());

  const handleClear = () => {
    if (confirm("Are you sure you want to clear the leaderboard?")) {
      clearLeaderboard();
      setLeaderboard([]);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
  };

  return (
    <Card className="p-4 md:p-6 bg-card text-card-foreground">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg md:text-xl font-bold pixel-text flex items-center gap-2">
          <Trophy className="w-5 h-5 text-yellow-500" />
          Leaderboard
        </h2>
        {leaderboard.length > 0 && (
          <Button
            onClick={handleClear}
            variant="outline"
            size="sm"
            className="text-xs"
          >
            <Trash2 className="w-3 h-3 mr-1" />
            Clear
          </Button>
        )}
      </div>

      {leaderboard.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          <p className="text-sm">No scores yet. Be the first!</p>
        </div>
      ) : (
        <div className="space-y-2">
          {leaderboard.map((entry, index) => (
            <div
              key={index}
              className={`flex items-center gap-3 p-3 rounded-lg border-2 transition-all ${
                index === 0
                  ? "bg-yellow-500/10 border-yellow-500"
                  : "bg-secondary/50 border-border"
              }`}
            >
              {/* Rank */}
              <div className="flex-shrink-0 w-8 text-center">
                {index === 0 ? (
                  <Crown className="w-5 h-5 text-yellow-500 mx-auto" />
                ) : (
                  <span className="font-bold text-muted-foreground">#{index + 1}</span>
                )}
              </div>

              {/* Name and Date */}
              <div className="flex-1 min-w-0">
                <p className="font-bold text-sm truncate">{entry.name}</p>
                <p className="text-xs text-muted-foreground">{formatDate(entry.date)}</p>
              </div>

              {/* Score and Victory */}
              <div className="flex flex-col items-end gap-1">
                <span className="font-mono font-bold text-primary text-sm">
                  {entry.score}
                </span>
                {entry.victory && (
                  <span className="text-xs text-green-500 font-bold">VICTORY</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
