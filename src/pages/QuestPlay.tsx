import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Check, Zap, PartyPopper } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { quests } from "@/data/quests";

const QuestPlay = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const quest = quests.find((q) => q.id === Number(id));
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  if (!quest) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center">
        <p className="text-4xl mb-3">😕</p>
        <p className="font-bold">Quest not found</p>
        <Button variant="ghost" className="mt-4" onClick={() => navigate("/")}>Go Home</Button>
      </div>
    );
  }

  const progress = (completedSteps.length / quest.steps.length) * 100;
  const allDone = completedSteps.length === quest.steps.length;

  const toggleStep = (stepId: number) => {
    setCompletedSteps((prev) =>
      prev.includes(stepId) ? prev.filter((s) => s !== stepId) : [...prev, stepId]
    );
  };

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
          return (
            <button
              key={step.id}
              onClick={() => toggleStep(step.id)}
              className={`w-full flex items-start gap-3 rounded-2xl p-4 border text-left transition-all active:scale-[0.98] ${
                done
                  ? "bg-success/5 border-success/30"
                  : "bg-card border-border shadow-sm"
              }`}
            >
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-xl text-lg shrink-0 transition-colors ${
                  done ? "bg-success/20" : "bg-muted"
                }`}
              >
                {done ? <Check size={18} className="text-success" /> : step.emoji}
              </span>
              <div className="flex-1 min-w-0">
                <p className={`font-bold text-sm ${done ? "line-through text-muted-foreground" : ""}`}>
                  {step.title}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">{step.description}</p>
              </div>
              <span className="text-xs text-muted-foreground mt-1 shrink-0">#{i + 1}</span>
            </button>
          );
        })}
      </div>

      {/* Completion / CTA */}
      <div className="sticky bottom-0 bg-background/90 backdrop-blur-md border-t border-border px-5 py-4">
        {allDone ? (
          <div className="text-center space-y-3">
            <div className="flex items-center justify-center gap-2 text-success">
              <PartyPopper size={22} />
              <span className="font-extrabold text-lg">Quest Complete!</span>
            </div>
            <p className="text-sm text-muted-foreground">
              You earned <span className="font-bold text-xp">{quest.xp} XP</span> 🎉
            </p>
            <Button
              className="w-full rounded-xl font-bold h-12"
              onClick={() => navigate("/")}
            >
              Back to Home
            </Button>
          </div>
        ) : (
          <p className="text-center text-sm text-muted-foreground">
            Tap each step as you complete it!
          </p>
        )}
      </div>
    </div>
  );
};

export default QuestPlay;
