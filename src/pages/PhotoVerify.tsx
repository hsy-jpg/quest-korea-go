import { useState, useRef, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Camera, RotateCcw, Send, Zap, Share2, PenLine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { quests } from "@/data/quests";
import tigerMascot from "@/assets/tiger-mascot.png";

type Stage = "upload" | "preview" | "complete";

const PhotoVerify = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const quest = quests.find((q) => q.id === Number(id));
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [stage, setStage] = useState<Stage>("upload");
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);

  if (!quest) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center">
        <p className="text-4xl mb-3">😕</p>
        <p className="font-bold">Quest not found</p>
        <Button variant="ghost" className="mt-4" onClick={() => navigate("/")}>Go Home</Button>
      </div>
    );
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPhotoUrl(url);
    setStage("preview");
  };

  const handleRetake = () => {
    setPhotoUrl(null);
    setStage("upload");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = () => {
    setStage("complete");
  };

  // Mission Complete
  if (stage === "complete") {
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

        {photoUrl && (
          <div className="w-full max-w-xs rounded-2xl overflow-hidden border border-border shadow-md mb-6">
            <img src={photoUrl} alt="Your submission" className="w-full h-48 object-cover" />
          </div>
        )}

        <div className="rounded-2xl bg-card border border-border p-6 shadow-md w-full max-w-xs mb-8">
          <p className="text-sm text-muted-foreground mb-1">You earned</p>
          <div className="flex items-center justify-center gap-2 text-xp">
            <Zap size={28} />
            <span className="text-4xl font-extrabold">{quest.xp}</span>
            <span className="text-xl font-bold">XP</span>
          </div>
        </div>

        <div className="w-full max-w-xs space-y-3">
          <Button
            className="w-full rounded-xl font-bold h-12 gap-2"
            onClick={() => navigate(`/quest/${quest.id}/review`)}
          >
            <PenLine size={18} />
            Write Review
          </Button>
          <Button
            variant="outline"
            className="w-full rounded-xl font-bold h-12 gap-2"
            onClick={() => {
              if (navigator.share) {
                navigator.share({ title: `I completed ${quest.title}!`, text: `Just earned ${quest.xp} XP on Quest Korea Go!` });
              }
            }}
          >
            <Share2 size={18} />
            Share
          </Button>
          <Button
            variant="ghost"
            className="w-full rounded-xl font-bold h-12"
            onClick={() => navigate("/")}
          >
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  // Preview stage
  if (stage === "preview" && photoUrl) {
    return (
      <div className="flex flex-col min-h-full">
        <div className="px-5 pt-4 pb-3 border-b border-border bg-card">
          <div className="flex items-center justify-between">
            <button
              onClick={handleRetake}
              className="flex items-center gap-1 text-sm font-bold text-muted-foreground active:opacity-70"
            >
              <ArrowLeft size={18} /> Back
            </button>
            <span className="font-bold text-sm">Review Photo</span>
            <div className="w-14" />
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center px-5 py-6">
          <div className="w-full max-w-sm rounded-2xl overflow-hidden border border-border shadow-lg">
            <img src={photoUrl} alt="Your photo" className="w-full aspect-[4/3] object-cover" />
          </div>
          <p className="text-sm text-muted-foreground mt-4">Does this look good?</p>
        </div>

        <div className="sticky bottom-0 bg-background/90 backdrop-blur-md border-t border-border px-5 py-4 space-y-3">
          <Button
            className="w-full rounded-xl font-extrabold h-14 text-base shadow-lg gap-2"
            onClick={handleSubmit}
          >
            <Send size={18} />
            Submit Photo
          </Button>
          <Button
            variant="outline"
            className="w-full rounded-xl font-bold h-12 gap-2"
            onClick={handleRetake}
          >
            <RotateCcw size={16} />
            Retake
          </Button>
        </div>
      </div>
    );
  }

  // Upload stage
  return (
    <div className="flex flex-col min-h-full">
      <div className="px-5 pt-4 pb-3 border-b border-border bg-card">
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate(`/quest/${quest.id}/play`)}
            className="flex items-center gap-1 text-sm font-bold text-muted-foreground active:opacity-70"
          >
            <ArrowLeft size={18} /> Back
          </button>
          <span className="font-bold text-sm">Upload Photo</span>
          <div className="w-14" />
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-5 py-8">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={handleFileSelect}
        />

        <button
          onClick={() => fileInputRef.current?.click()}
          className="w-full max-w-sm aspect-[4/3] rounded-2xl border-2 border-dashed border-primary/30 bg-primary/5 flex flex-col items-center justify-center gap-4 transition-colors active:bg-primary/10"
        >
          <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
            <Camera size={32} className="text-primary" />
          </div>
          <div>
            <p className="font-bold text-sm">Tap to upload photo</p>
            <p className="text-xs text-muted-foreground mt-1">Take a photo or choose from gallery</p>
          </div>
        </button>

        <div className="mt-6 text-center max-w-xs">
          <p className="text-sm font-bold mb-1">📸 What to capture</p>
          <p className="text-xs text-muted-foreground leading-relaxed">{quest.mission}</p>
        </div>
      </div>
    </div>
  );
};

export default PhotoVerify;
