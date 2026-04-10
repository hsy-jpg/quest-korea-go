import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Flame, Zap, Star, Clock, MapPin, ChevronRight, Gift, TrendingUp } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { quests, difficultyColor } from "@/data/quests";

const todayQuest = quests[0];
const trendingQuests = quests.slice(1);

const Index = () => {
  const navigate = useNavigate();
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

      {/* Today's Quest */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Star size={18} className="text-accent" />
          <h2 className="text-lg font-bold">Today's Quest</h2>
        </div>
        <button
          onClick={() => navigate(`/quest/${todayQuest.id}`)}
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
          <div className="mt-4 rounded-xl bg-primary text-primary-foreground text-center py-3 font-bold text-sm">
            Start Quest
          </div>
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
              onClick={() => navigate(`/quest/${q.id}`)}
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
    </div>
  );
};

export default Index;
