import { useState } from "react";
import { MapPin, Search, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { quests } from "@/data/quests";

const peopleCounts = [12, 8, 5, 23, 3, 15, 9, 7, 18, 4, 11, 6, 14];

const categories = [
  { label: "All", emoji: "✨" },
  { label: "Food", emoji: "🍜" },
  { label: "Culture", emoji: "🎎" },
  { label: "Nature", emoji: "🌿" },
  { label: "Nightlife", emoji: "🌙" },
];

const Explore = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredQuests = activeCategory === "All"
    ? quests
    : quests.filter((q) => q.category === activeCategory);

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
      <div className="mt-5 flex gap-2 overflow-x-auto scrollbar-hide">
        {categories.map((c) => (
          <button
            key={c.label}
            onClick={() => setActiveCategory(c.label === "All" ? "All" : c.label)}
            className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-all whitespace-nowrap border ${
              activeCategory === (c.label === "All" ? "All" : c.label)
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card border-border text-foreground"
            }`}
          >
            <span>{c.emoji}</span>
            <span>{c.label}</span>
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
      <h2 className="mt-5 text-lg font-bold">
        {activeCategory === "All" ? "Happening Now" : `${activeCategory} Quests`}
      </h2>
      <div className="mt-2 flex flex-col gap-3">
        {filteredQuests.map((q, i) => (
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
