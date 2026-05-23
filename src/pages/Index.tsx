import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Flame, Zap, Clock, MapPin, ChevronRight, Gift, TrendingUp } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { quests, difficultyColor } from "@/data/quests";
import tigerMascot from "@/assets/tiger-mascot.png";

const todayQuest = quests[0];
const trendingQuests = quests.slice(1);

const Index = () => {
  const navigate = useNavigate();
  const [dailyRewardClaimed, setDailyRewardClaimed] = useState(false);

  return (
    <div className="pb-4 space-y-6">
      {/* Header */}
      <div className="px-5 pt-6">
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
      </div>

      {/* Tiger Mascot greeting */}
      <div
        className="mx-5 rounded-3xl p-4 border border-border shadow-[var(--shadow-soft)] relative overflow-hidden"
        style={{ background: "var(--gradient-sky)" }}
      >
        <div className="flex items-center gap-3 relative z-10">
          <img
            src={tigerMascot}
            alt="K-Quest tiger mascot"
            className="w-20 h-20 object-contain drop-shadow-md animate-bounce-soft"
            width={256}
            height={256}
          />
          <div className="flex-1">
            <p className="text-xs font-bold text-primary uppercase tracking-wide">Hello, Explorer!</p>
            <p className="font-extrabold text-base leading-snug">Let's discover Seoul together 🌸</p>
            <span className="mt-2 inline-block text-[11px] font-bold px-2 py-0.5 rounded-full bg-card border border-border">
              Lv. 4 Explorer
            </span>
          </div>
        </div>
      </div>

      {/* Level Progress */}
      <div className="mx-5 rounded-2xl bg-card p-4 shadow-sm border border-border">
        <div className="flex items-center justify-between text-sm">
          <span className="font-bold">Level 4 — Explorer</span>
          <span className="text-muted-foreground">320 / 500 XP</span>
        </div>
        <Progress value={64} className="mt-2 h-3 rounded-full bg-muted [&>div]:bg-primary [&>div]:rounded-full" />
      </div>

      {/* Today's Quest - Image Card */}
      <div className="px-5">
        <h2 className="text-lg font-bold mb-3">Today's Quest</h2>
        <button
          onClick={() => navigate(`/quest/${todayQuest.id}`)}
          className="w-full text-left rounded-2xl overflow-hidden border border-border shadow-md transition-transform active:scale-[0.98]"
        >
          <div className="relative h-44">
            <img
              src={todayQuest.image}
              alt={todayQuest.title}
              className="w-full h-full object-cover"
              width={800}
              height={512}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <p className="font-extrabold text-lg text-primary-foreground">{todayQuest.title}</p>
              <p className="text-xs text-primary-foreground/80 mt-0.5">{todayQuest.subtitle}</p>
            </div>
            <span className="absolute top-3 right-3 flex items-center gap-1 text-xp bg-card/90 backdrop-blur-sm text-xs font-bold px-2.5 py-1 rounded-full">
              <Zap size={13} /> {todayQuest.xp} XP
            </span>
          </div>
          <div className="p-4 bg-card">
            <div className="flex items-center gap-3 mb-3">
              <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${difficultyColor(todayQuest.difficulty)}`}>
                {todayQuest.difficulty}
              </span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock size={12} /> {todayQuest.time}
              </span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <MapPin size={12} /> {todayQuest.distance}
              </span>
            </div>
            <div className="rounded-xl bg-primary text-primary-foreground text-center py-3 font-bold text-sm">
              Start Quest
            </div>
          </div>
        </button>
      </div>

      {/* Daily Reward */}
      <div className="mx-5 rounded-2xl bg-card p-4 border border-border shadow-sm">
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
        <div className="flex items-center justify-between mb-3 px-5">
          <div className="flex items-center gap-2">
            <TrendingUp size={18} className="text-secondary" />
            <h2 className="text-lg font-bold">Trending Quests</h2>
          </div>
          <button className="flex items-center gap-0.5 text-xs font-bold text-primary">
            See all <ChevronRight size={14} />
          </button>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 px-5 scrollbar-hide">
          {trendingQuests.map((q) => (
            <button
              key={q.id}
              onClick={() => navigate(`/quest/${q.id}`)}
              className="min-w-[200px] max-w-[200px] rounded-2xl overflow-hidden border border-border shadow-sm text-left transition-transform active:scale-[0.97] shrink-0"
            >
              <div className="h-28 relative">
                <img
                  src={q.image}
                  alt={q.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  width={800}
                  height={512}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 to-transparent" />
                <span className="absolute bottom-2 left-2 font-bold text-sm text-primary-foreground leading-tight">
                  {q.title}
                </span>
              </div>
              <div className="p-3 bg-card">
                <p className="text-[11px] text-muted-foreground line-clamp-1">{q.subtitle}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${difficultyColor(q.difficulty)}`}>
                    {q.difficulty}
                  </span>
                  <span className="flex items-center gap-0.5 text-xp text-xs font-bold">
                    <Zap size={12} /> {q.xp}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Index;
