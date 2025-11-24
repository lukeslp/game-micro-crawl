import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";

interface NameEntryDialogProps {
  onSubmit: (name: string) => void;
  score: number;
}

export default function NameEntryDialog({ onSubmit, score }: NameEntryDialogProps) {
  const [name, setName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim() || "Anonymous";
    onSubmit(trimmedName);
  };

  return (
    <div className="fixed inset-0 bg-background/95 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <Card className="max-w-md w-full p-6 md:p-8 bg-card text-card-foreground border-4 border-primary">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl md:text-3xl font-bold pixel-text text-primary">
              High Score!
            </h2>
            <p className="text-lg font-mono">
              Score: <span className="text-primary font-bold">{score}</span>
            </p>
          </div>

          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-bold pixel-text">
              Enter Your Name
            </label>
            <Input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Anonymous"
              maxLength={20}
              className="text-center text-lg"
              autoFocus
            />
          </div>

          <Button type="submit" size="lg" className="w-full pixel-text">
            Save Score
          </Button>
        </form>
      </Card>
    </div>
  );
}
