import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Clock, MapPin, Zap, Star, Footprints } from "lucide-react";
import { Button } from "@/components/ui/button";
import { quests, difficultyColor } from "@/data/quests";

const QuestDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const quest = quests.find((q) => q.id === Number(id));

  if (!quest) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center">
        <p className="text-4xl mb-3">😕</p>
        <p className="font-bold">Quest not found</p>
        <Button variant="ghost" className="mt-4" onClick={() => navigate("/")}>Go Home</Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-full">
      {/* Hero */}
      <div className="relative bg-gradient-to-br from-primary/15 via-card to-secondary/15 px-5 pt-4 pb-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1 text-sm font-bold text-muted-foreground mb-4 active:opacity-70"
        >
          <ArrowLeft size={18} /> Back
        </button>

        <div className="text-6xl mb-4">{quest.emoji}</div>
        <h1 className="text-2xl font-extrabold leading-tight">{quest.title}</h1>
        <p className="text-sm text-muted-foreground mt-1">{quest.subtitle}</p>

        {/* Meta pills */}
        <div className="flex items-center gap-2.5 mt-4 flex-wrap">
          <span className={`text-xs font-bold px-3 py-1 rounded-full ${difficultyColor(quest.difficulty)}`}>
            {quest.difficulty}
          </span>
          <span className="flex items-center gap-1 text-xs text-muted-foreground bg-muted/60 px-3 py-1 rounded-full">
            <Clock size={13} /> {quest.time}
          </span>
          <span className="flex items-center gap-1 text-xs text-muted-foreground bg-muted/60 px-3 py-1 rounded-full">
            <MapPin size={13} /> {quest.distance}
          </span>
          <span className="flex items-center gap-1 text-xs font-bold text-xp bg-xp/10 px-3 py-1 rounded-full">
            <Zap size={13} /> {quest.xp} XP
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="px-5 py-5 space-y-6 flex-1">
        {/* Story */}
        <div className="rounded-2xl bg-card border border-border p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <Star size={16} className="text-accent" />
            <h2 className="font-bold text-sm">Your Story Begins</h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed italic">
            "{quest.story}"
          </p>
        </div>

        {/* About */}
        <div>
          <h2 className="font-bold text-sm mb-2">About This Quest</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">{quest.description}</p>
        </div>

        {/* Location */}
        <div className="rounded-2xl bg-muted/40 border border-border p-4">
          <div className="flex items-center gap-2">
            <MapPin size={16} className="text-primary" />
            <span className="font-bold text-sm">{quest.location}</span>
          </div>
          <div className="mt-3 h-28 rounded-xl bg-muted flex items-center justify-center text-muted-foreground text-xs">
            🗺️ Map preview coming soon
          </div>
        </div>

        {/* Steps Preview */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Footprints size={16} className="text-secondary" />
            <h2 className="font-bold text-sm">Mission Steps</h2>
            <span className="text-xs text-muted-foreground ml-auto">{quest.steps.length} steps</span>
          </div>
          <div className="space-y-2.5">
            {quest.steps.map((step, i) => (
              <div
                key={step.id}
                className="flex items-start gap-3 rounded-xl bg-card border border-border p-3 shadow-sm"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-lg shrink-0">
                  {step.emoji}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm">{step.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{step.description}</p>
                </div>
                <span className="text-xs text-muted-foreground mt-1 shrink-0">#{i + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky CTA */}
      <div className="sticky bottom-0 bg-background/90 backdrop-blur-md border-t border-border px-5 py-4">
        <Button
          className="w-full rounded-xl font-extrabold h-13 text-base shadow-lg"
          size="lg"
          onClick={() => navigate(`/quest/${quest.id}/play`)}
        >
          Start Quest 🚀
        </Button>
      </div>
    </div>
  );
};

export default QuestDetail;
