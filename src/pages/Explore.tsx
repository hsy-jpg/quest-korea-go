import { MapPin, Search, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { quests } from "@/data/quests";

const peopleCounts = [12, 8, 5, 23, 3];

const categories = [
  { label: "Food", emoji: "🍜" },
  { label: "Culture", emoji: "🎎" },
  { label: "Nature", emoji: "🌿" },
  { label: "Nightlife", emoji: "🌙" },
];

const Explore = () => {
  const navigate = useNavigate();

  return (
    <div className="px-5 pt-6 pb-4">
      <h1 className="text-2xl font-extrabold">Explore 🗺️</h1>
      <p className="text-sm text-muted-foreground mt-1">Discover quests near you</p>

      {/* Search */}
      <div className="mt-4 flex items-center gap-2 rounded-xl bg-card border border-border px-3 py-2.5">
        <Search size={18} className="text-muted-foreground" />
        <span className="text-sm text-muted-foreground">Search places or quests...</span>
      </div>

      {/* Categories */}
      <div className="mt-5 flex gap-3">
        {categories.map((c) => (
          <button
            key={c.label}
            className="flex flex-1 flex-col items-center gap-1 rounded-xl bg-card border border-border py-3 transition-transform active:scale-95"
          >
            <span className="text-xl">{c.emoji}</span>
            <span className="text-xs font-semibold">{c.label}</span>
          </button>
        ))}
      </div>

      {/* Map placeholder */}
      <div className="mt-5 flex h-44 items-center justify-center rounded-2xl bg-muted border border-border">
        <div className="flex flex-col items-center gap-2 text-muted-foreground">
          <MapPin size={28} />
          <span className="text-sm font-semibold">Map View</span>
        </div>
      </div>

      {/* Nearby quests with social */}
      <h2 className="mt-5 text-lg font-bold">Happening Now</h2>
      <div className="mt-2 flex flex-col gap-3">
        {quests.map((q, i) => (
          <div
            key={q.id}
            className="rounded-2xl overflow-hidden border border-border shadow-sm bg-card"
          >
            <div className="relative h-32">
              <img src={q.image} alt={q.title} className="w-full h-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 to-transparent" />
              <p className="absolute bottom-2 left-3 font-bold text-sm text-primary-foreground">{q.title}</p>
            </div>
            <div className="p-3 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Users size={14} />
                <span className="text-xs font-semibold">{peopleCounts[i % peopleCounts.length]} people doing now</span>
              </div>
              <Button
                size="sm"
                className="rounded-xl font-bold text-xs h-8 px-4"
                onClick={() => navigate(`/quest/${q.id}`)}
              >
                Join
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Explore;
