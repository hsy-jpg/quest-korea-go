import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Star, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { quests } from "@/data/quests";

const QuestReview = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const quest = quests.find((q) => q.id === Number(id));
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!quest) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center">
        <p className="text-4xl mb-3">😕</p>
        <p className="font-bold">Quest not found</p>
        <Button variant="ghost" className="mt-4" onClick={() => navigate("/")}>Go Home</Button>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-full px-8 text-center">
        <div className="text-5xl mb-4">✨</div>
        <h1 className="text-2xl font-extrabold mb-2">Thanks for your review!</h1>
        <p className="text-muted-foreground mb-8">Your feedback helps other adventurers.</p>
        <Button
          className="w-full max-w-xs rounded-xl font-bold h-12"
          onClick={() => navigate("/")}
        >
          Back to Home
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-full">
      <div className="px-5 pt-4 pb-3 border-b border-border bg-card">
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-1 text-sm font-bold text-muted-foreground active:opacity-70"
          >
            <ArrowLeft size={18} /> Skip
          </button>
          <span className="font-bold text-sm">Write Review</span>
          <div className="w-14" />
        </div>
      </div>

      <div className="flex-1 px-5 py-6 space-y-6">
        {/* Quest header */}
        <div className="flex items-center gap-3">
          <img
            src={quest.image}
            alt={quest.title}
            className="h-14 w-14 rounded-xl object-cover"
            loading="lazy"
            width={56}
            height={56}
          />
          <div>
            <p className="font-extrabold text-sm">{quest.title}</p>
            <p className="text-xs text-muted-foreground">{quest.location}</p>
          </div>
        </div>

        {/* Star rating */}
        <div>
          <p className="font-bold text-sm mb-3">How was this quest?</p>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                className="transition-transform active:scale-90"
              >
                <Star
                  size={36}
                  className={star <= rating ? "text-accent fill-accent" : "text-muted"}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Review text */}
        <div>
          <p className="font-bold text-sm mb-2">Share your experience</p>
          <Textarea
            placeholder="What did you enjoy? Any tips for others?"
            value={review}
            onChange={(e) => setReview(e.target.value)}
            className="rounded-xl min-h-[120px] resize-none"
          />
        </div>
      </div>

      {/* Submit */}
      <div className="sticky bottom-0 bg-background/90 backdrop-blur-md border-t border-border px-5 py-4">
        <Button
          className="w-full rounded-xl font-extrabold h-14 text-base shadow-lg gap-2"
          disabled={rating === 0}
          onClick={() => setSubmitted(true)}
        >
          <Send size={18} />
          Submit Review
        </Button>
      </div>
    </div>
  );
};

export default QuestReview;
