import { Flame, Star, Zap } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const quests = [
  { id: 1, title: "Try Korean Street Food", subtitle: "Visit a pojangmacha", xp: 50, emoji: "🍢" },
  { id: 2, title: "Ride the KTX", subtitle: "Take the bullet train", xp: 80, emoji: "🚄" },
  { id: 3, title: "Visit a Hanok Village", subtitle: "Explore traditional houses", xp: 100, emoji: "🏯" },
  { id: 4, title: "Sing at a Noraebang", subtitle: "Belt out a K-Pop hit", xp: 60, emoji: "🎤" },
];

const Index = () => {
  return (
    <div className="px-5 pt-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold">Annyeong! 👋</h1>
          <p className="text-sm text-muted-foreground">Ready for today's quests?</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-primary">
            <Flame size={18} strokeWidth={2.5} />
            <span className="text-sm font-bold">5</span>
          </div>
          <div className="flex items-center gap-1 text-xp">
            <Zap size={18} strokeWidth={2.5} />
            <span className="text-sm font-bold">320</span>
          </div>
        </div>
      </div>

      {/* Level Progress */}
      <div className="mt-5 rounded-2xl bg-card p-4 shadow-sm border border-border">
        <div className="flex items-center justify-between text-sm">
          <span className="font-bold">Level 4 — Explorer</span>
          <span className="text-muted-foreground">320 / 500 XP</span>
        </div>
        <Progress value={64} className="mt-2 h-3 rounded-full bg-muted [&>div]:bg-primary [&>div]:rounded-full" />
      </div>

      {/* Daily Quests */}
      <div className="mt-6">
        <div className="flex items-center gap-2 mb-3">
          <Star size={18} className="text-accent" />
          <h2 className="text-lg font-bold">Today's Quests</h2>
        </div>
        <div className="flex flex-col gap-3">
          {quests.map((q) => (
            <button
              key={q.id}
              className="flex items-center gap-4 rounded-2xl bg-card p-4 border border-border shadow-sm text-left transition-transform active:scale-[0.98]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted text-2xl">
                {q.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-sm">{q.title}</p>
                <p className="text-xs text-muted-foreground">{q.subtitle}</p>
              </div>
              <div className="flex items-center gap-1 text-xp shrink-0">
                <Zap size={14} />
                <span className="text-xs font-bold">{q.xp} XP</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Index;
