import { useState } from "react";
import { Flame, Zap, Star, Clock, MapPin, ChevronRight, Gift, TrendingUp } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

interface Quest {
  id: number;
  title: string;
  subtitle: string;
  xp: number;
  emoji: string;
  difficulty: "Easy" | "Medium" | "Hard";
  time: string;
  distance: string;
  description: string;
  steps: string[];
}

const todayQuest: Quest = {
  id: 0,
  title: "Street Food Safari in Myeongdong",
  subtitle: "Taste 3 iconic Korean street snacks",
  xp: 120,
  emoji: "🍢",
  difficulty: "Easy",
  time: "45 min",
  distance: "1.2 km",
  description: "Dive into one of Seoul's most vibrant food streets! Try tteokbokki, hotteok, and egg bread from different vendors. Snap a photo of each to earn bonus XP.",
  steps: [
    "Head to Myeongdong Street Food Alley",
    "Try tteokbokki from any vendor — snap a photo!",
    "Find a hotteok stand and grab one",
    "Finish with a Korean egg bread (gyeran-ppang)",
    "Rate your favorite snack in the app",
  ],
};

const trendingQuests: Quest[] = [
  { id: 1, title: "Bukchon Hanok Walk", subtitle: "Stroll through traditional houses", xp: 100, emoji: "🏯", difficulty: "Easy", time: "1 hr", distance: "2.3 km", description: "Explore the charming alleyways of Bukchon Hanok Village.", steps: [] },
  { id: 2, title: "K-Pop Dance Challenge", subtitle: "Learn a move at Hongdae", xp: 80, emoji: "💃", difficulty: "Medium", time: "30 min", distance: "0.5 km", description: "Join a random dance crew and learn the latest K-pop choreography.", steps: [] },
  { id: 3, title: "Temple Stay Morning", subtitle: "Meditation at Jogyesa", xp: 150, emoji: "🧘", difficulty: "Hard", time: "2 hr", distance: "3.1 km", description: "Experience a peaceful morning meditation at Seoul's main Buddhist temple.", steps: [] },
  { id: 4, title: "Ride the KTX", subtitle: "Take the bullet train", xp: 90, emoji: "🚄", difficulty: "Medium", time: "1.5 hr", distance: "15 km", description: "Experience Korea's high-speed rail and enjoy the views.", steps: [] },
];

const difficultyColor = (d: string) => {
  if (d === "Easy") return "bg-success/15 text-success";
  if (d === "Medium") return "bg-accent/20 text-accent-foreground";
  return "bg-destructive/15 text-destructive";
};

const Index = () => {
  const [selectedQuest, setSelectedQuest] = useState<Quest | null>(null);
  const [dailyRewardClaimed, setDailyRewardClaimed] = useState(false);

  return (
    <div className="px-5 pt-6 pb-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold">Ready to explore Seoul? 🇰🇷</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Your next adventure awaits</p>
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
      <div className="rounded-2xl bg-card p-4 shadow-sm border border-border">
        <div className="flex items-center justify-between text-sm">
          <span className="font-bold">Level 4 — Explorer</span>
          <span className="text-muted-foreground">320 / 500 XP</span>
        </div>
        <Progress value={64} className="mt-2 h-3 rounded-full bg-muted [&>div]:bg-primary [&>div]:rounded-full" />
      </div>

      {/* Today's Quest — Prominent Card */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Star size={18} className="text-accent" />
          <h2 className="text-lg font-bold">Today's Quest</h2>
        </div>
        <button
          onClick={() => setSelectedQuest(todayQuest)}
          className="w-full text-left rounded-2xl bg-gradient-to-br from-primary/10 via-card to-secondary/10 p-5 border border-primary/20 shadow-md transition-transform active:scale-[0.98]"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-3xl shrink-0">
              {todayQuest.emoji}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-extrabold text-base">{todayQuest.title}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{todayQuest.subtitle}</p>
              <div className="flex items-center gap-3 mt-2 flex-wrap">
                <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${difficultyColor(todayQuest.difficulty)}`}>
                  {todayQuest.difficulty}
                </span>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock size={12} /> {todayQuest.time}
                </span>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin size={12} /> {todayQuest.distance}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1 text-xp shrink-0 mt-1">
              <Zap size={16} />
              <span className="text-sm font-extrabold">{todayQuest.xp} XP</span>
            </div>
          </div>
          <Button className="w-full mt-4 rounded-xl font-bold h-11 text-sm" size="lg">
            Start Quest
          </Button>
        </button>
      </div>

      {/* Daily Reward */}
      <div className="rounded-2xl bg-card p-4 border border-border shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 text-xl">
              <Gift size={20} className="text-accent" />
            </div>
            <div>
              <p className="font-bold text-sm">Daily Bonus</p>
              <p className="text-xs text-muted-foreground">Log in every day for bonus XP!</p>
            </div>
          </div>
          <Button
            variant={dailyRewardClaimed ? "secondary" : "default"}
            size="sm"
            className="rounded-xl font-bold text-xs"
            disabled={dailyRewardClaimed}
            onClick={(e) => {
              e.stopPropagation();
              setDailyRewardClaimed(true);
            }}
          >
            {dailyRewardClaimed ? "Claimed ✓" : "+25 XP"}
          </Button>
        </div>
      </div>

      {/* Trending Quests */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <TrendingUp size={18} className="text-secondary" />
            <h2 className="text-lg font-bold">Trending Quests</h2>
          </div>
          <button className="flex items-center gap-0.5 text-xs font-bold text-primary">
            See all <ChevronRight size={14} />
          </button>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 -mx-5 px-5 scrollbar-hide">
          {trendingQuests.map((q) => (
            <button
              key={q.id}
              onClick={() => setSelectedQuest(q)}
              className="min-w-[160px] max-w-[160px] rounded-2xl bg-card p-4 border border-border shadow-sm text-left transition-transform active:scale-[0.97] shrink-0"
            >
              <div className="text-3xl mb-2">{q.emoji}</div>
              <p className="font-bold text-sm leading-tight">{q.title}</p>
              <p className="text-[11px] text-muted-foreground mt-1 line-clamp-1">{q.subtitle}</p>
              <div className="flex items-center justify-between mt-3">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${difficultyColor(q.difficulty)}`}>
                  {q.difficulty}
                </span>
                <span className="flex items-center gap-0.5 text-xp text-xs font-bold">
                  <Zap size={12} /> {q.xp}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Quest Detail Modal (Slide-up) */}
      <Dialog open={!!selectedQuest} onOpenChange={(open) => !open && setSelectedQuest(null)}>
        <DialogContent className="sm:max-w-md rounded-t-3xl sm:rounded-2xl p-0 gap-0">
          {selectedQuest && (
            <>
              {/* Hero area */}
              <div className="bg-gradient-to-br from-primary/10 to-secondary/10 p-6 pb-4 rounded-t-3xl sm:rounded-t-2xl">
                <div className="text-5xl mb-3">{selectedQuest.emoji}</div>
                <DialogHeader>
                  <DialogTitle className="text-xl font-extrabold">{selectedQuest.title}</DialogTitle>
                  <DialogDescription className="text-sm mt-1">{selectedQuest.subtitle}</DialogDescription>
                </DialogHeader>
                <div className="flex items-center gap-3 mt-3 flex-wrap">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${difficultyColor(selectedQuest.difficulty)}`}>
                    {selectedQuest.difficulty}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock size={13} /> {selectedQuest.time}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin size={13} /> {selectedQuest.distance}
                  </span>
                  <span className="flex items-center gap-0.5 text-xp text-xs font-bold ml-auto">
                    <Zap size={14} /> {selectedQuest.xp} XP
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 pt-4 space-y-4">
                <p className="text-sm text-muted-foreground leading-relaxed">{selectedQuest.description}</p>

                {selectedQuest.steps.length > 0 && (
                  <div>
                    <h3 className="font-bold text-sm mb-2">Steps</h3>
                    <ol className="space-y-2">
                      {selectedQuest.steps.map((step, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm">
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-bold shrink-0 mt-0.5">
                            {i + 1}
                          </span>
                          <span className="text-muted-foreground">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                <Button className="w-full rounded-xl font-bold h-12 text-base" size="lg">
                  Start Quest 🚀
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Index;
