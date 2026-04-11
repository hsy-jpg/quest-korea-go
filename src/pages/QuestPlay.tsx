import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Check, Zap, PartyPopper, Lock, MapPin, Camera, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { quests } from "@/data/quests";

const stepTypeIcon = (type: string) => {
  if (type === "location") return <MapPin size={14} />;
  if (type === "photo") return <Camera size={14} />;
  return <Play size={14} />;
};

const stepTypeLabel = (type: string) => {
  if (type === "location") return "Go to location";
  if (type === "photo") return "Upload a photo";
  return "Perform action";
};

const QuestPlay = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const quest = quests.find((q) => q.id === Number(id));
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [showComplete, setShowComplete] = useState(false);

  if (!quest) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center">
        <p className="text-4xl mb-3">😕</p>
        <p className="font-bold">Quest not found</p>
        <Button variant="ghost" className="mt-4" onClick={() => navigate("/")}>Go Home</Button>
      </div>
    );
  }

  const currentStepIndex = completedSteps.length;
  const progress = (completedSteps.length / quest.steps.length) * 100;
  const allDone = completedSteps.length === quest.steps.length;

  const completeCurrentStep = () => {
    const step = quest.steps[currentStepIndex];
    if (!step) return;
    const next = [...completedSteps, step.id];
    setCompletedSteps(next);
    if (next.length === quest.steps.length) {
      setTimeout(() => setShowComplete(true), 400);
    }
  };

  // Mission Complete overlay
  if (showComplete) {
    return (
      <div className="flex flex-col items-center justify-center min-h-full px-8 text-center bg-gradient-to-b from-success/10 via-background to-background">
        <div className="text-6xl mb-4 animate-bounce">🎉</div>
        <div className="flex items-center gap-2 text-success mb-2">
          <PartyPopper size={28} />
          <h1 className="text-2xl font-extrabold">Mission Complete!</h1>
        </div>
        <p className="text-muted-foreground mb-6">
          You crushed <span className="font-bold text-foreground">{quest.title}</span>
        </p>

        <div className="rounded-2xl bg-card border border-border p-6 shadow-md w-full max-w-xs mb-8">
          <p className="text-sm text-muted-foreground mb-1">You earned</p>
          <div className="flex items-center justify-center gap-2 text-xp">
            <Zap size={28} />
            <span className="text-4xl font-extrabold">{quest.xp}</span>
            <span className="text-xl font-bold">XP</span>
          </div>
          <p className="text-xs text-muted-foreground mt-3">
            {quest.steps.length} steps completed • {quest.time}
          </p>
        </div>

        <div className="w-full max-w-xs space-y-3">
          <Button
            className="w-full rounded-xl font-bold h-12"
            onClick={() => navigate("/")}
          >
            Back to Home
          </Button>
          <Button
            variant="outline"
            className="w-full rounded-xl font-bold h-12"
            onClick={() => navigate(`/quest/${quest.id}`)}
          >
            View Quest Details
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-full">
      {/* Header */}
      <div className="px-5 pt-4 pb-3 border-b border-border bg-card">
        <div className="flex items-center justify-between mb-3">
          <button
            onClick={() => navigate(`/quest/${quest.id}`)}
            className="flex items-center gap-1 text-sm font-bold text-muted-foreground active:opacity-70"
          >
            <ArrowLeft size={18} /> Back
          </button>
          <span className="flex items-center gap-1 text-xp text-sm font-bold">
            <Zap size={15} /> {quest.xp} XP
          </span>
        </div>
        <h1 className="font-extrabold text-lg">{quest.emoji} {quest.title}</h1>
        <div className="flex items-center gap-2 mt-2">
          <Progress
            value={progress}
            className="flex-1 h-2.5 rounded-full bg-muted [&>div]:bg-success [&>div]:rounded-full"
          />
          <span className="text-xs font-bold text-muted-foreground">
            {completedSteps.length}/{quest.steps.length}
          </span>
        </div>
      </div>

      {/* Steps */}
      <div className="flex-1 px-5 py-5 space-y-3">
        {quest.steps.map((step, i) => {
          const done = completedSteps.includes(step.id);
          const isCurrent = i === currentStepIndex;
          const isLocked = i > currentStepIndex;

          return (
            <div
              key={step.id}
              className={`w-full flex items-start gap-3 rounded-2xl p-4 border text-left transition-all ${
                done
                  ? "bg-success/5 border-success/30"
                  : isCurrent
                  ? "bg-card border-primary/40 shadow-md ring-1 ring-primary/20"
                  : "bg-muted/30 border-border opacity-50"
              }`}
            >
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-xl text-lg shrink-0 transition-colors ${
                  done
                    ? "bg-success/20"
                    : isCurrent
                    ? "bg-primary/15"
                    : "bg-muted"
                }`}
              >
                {done ? (
                  <Check size={18} className="text-success" />
                ) : isLocked ? (
                  <Lock size={16} className="text-muted-foreground" />
                ) : (
                  step.emoji
                )}
              </span>
              <div className="flex-1 min-w-0">
                <p className={`font-bold text-sm ${done ? "line-through text-muted-foreground" : ""}`}>
                  {step.title}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {isLocked ? "Complete the previous step to unlock" : step.description}
                </p>
                {(isCurrent || done) && (
                  <span className={`inline-flex items-center gap-1 text-[11px] font-bold mt-2 px-2 py-0.5 rounded-full ${
                    done ? "bg-success/15 text-success" : "bg-primary/10 text-primary"
                  }`}>
                    {stepTypeIcon(step.type)} {stepTypeLabel(step.type)}
                  </span>
                )}
              </div>
              <span className="text-xs text-muted-foreground mt-1 shrink-0">#{i + 1}</span>
            </div>
          );
        })}
      </div>

      {/* CTA */}
      <div className="sticky bottom-0 bg-background/90 backdrop-blur-md border-t border-border px-5 py-4">
        {allDone ? (
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-3">All steps done!</p>
            <Button
              className="w-full rounded-xl font-bold h-12"
              onClick={() => setShowComplete(true)}
            >
              🎉 Complete Mission
            </Button>
          </div>
        ) : (
          <div>
            <p className="text-xs text-muted-foreground text-center mb-2">
              Step {currentStepIndex + 1} of {quest.steps.length}: <span className="font-bold text-foreground">{quest.steps[currentStepIndex]?.title}</span>
            </p>
            <Button
              className="w-full rounded-xl font-bold h-12 text-base"
              onClick={completeCurrentStep}
            >
              Complete Step ✓
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuestPlay;
