import { useState } from "react";
import { Search, Users, X, ArrowLeft, Plus, Minus, Locate } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { quests, type Quest } from "@/data/quests";
import mapCity from "@/assets/map-seoul-city.jpg";
import mapArea from "@/assets/map-seoul-area.jpg";

const peopleCounts = [12, 8, 5, 23, 3, 15, 9, 7, 18, 4, 11, 6, 14];

const categories = [
  { label: "All", emoji: "✨" },
  { label: "Food", emoji: "🍜" },
  { label: "Culture", emoji: "🎎" },
  { label: "Nature", emoji: "🌿" },
  { label: "Nightlife", emoji: "🌙" },
];

// Pin positions on the city map (% of width/height)
const pinPositions: Record<number, { x: number; y: number }> = {
  0: { x: 55, y: 48 },   // Pojangmacha - Euljiro
  1: { x: 62, y: 54 },   // Convenience ramen
  2: { x: 68, y: 45 },   // Dongmyo
  3: { x: 38, y: 50 },   // Noraebang - Hongdae
  4: { x: 42, y: 38 },   // Inwangsan
  5: { x: 58, y: 50 },   // Gwangjang
  6: { x: 60, y: 44 },   // Cafe - Ikseon
  7: { x: 52, y: 40 },   // Bukchon
  8: { x: 54, y: 52 },   // Myeongdong
  9: { x: 48, y: 60 },   // Convstore
  10: { x: 50, y: 42 },  // Gyeongbokgung
  11: { x: 36, y: 52 },  // Hongdae
  12: { x: 56, y: 46 },  // Insadong tea
};

const categoryPinColor = (c: string) => {
  if (c === "Food") return "bg-primary";
  if (c === "Culture") return "bg-accent";
  if (c === "Nature") return "bg-success";
  if (c === "Nightlife") return "bg-destructive";
  return "bg-secondary";
};

const Explore = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedQuest, setSelectedQuest] = useState<Quest | null>(null);
  const [zoomed, setZoomed] = useState<Quest | null>(null);

  const filteredQuests =
    activeCategory === "All" ? quests : quests.filter((q) => q.category === activeCategory);

  // ZOOMED AREA VIEW
  if (zoomed) {
    return (
      <div className="fixed inset-0 z-50 mx-auto max-w-md bg-background animate-fade-in">
        <div className="relative h-full w-full overflow-hidden">
          <img
            src={mapArea}
            alt="Area map"
            className="absolute inset-0 h-full w-full object-cover animate-scale-in"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-foreground/5" />

          {/* Top bar */}
          <div className="absolute top-0 left-0 right-0 p-4 flex items-center gap-2">
            <button
              onClick={() => setZoomed(null)}
              className="flex items-center gap-1.5 rounded-full bg-card/95 backdrop-blur border border-border px-3 py-2 shadow-md font-bold text-sm"
            >
              <ArrowLeft size={16} />
              Map
            </button>
            <div className="flex-1 rounded-full bg-card/95 backdrop-blur border border-border px-3 py-2 text-xs font-semibold shadow-md truncate">
              📍 {zoomed.location}
            </div>
          </div>

          {/* Centered pin pulsing */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full">
            <div className="relative">
              <div
                className={`absolute inset-0 ${categoryPinColor(zoomed.category)} rounded-full opacity-40 animate-ping`}
              />
              <div
                className={`relative ${categoryPinColor(zoomed.category)} text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center text-xl shadow-lg border-2 border-background`}
              >
                {zoomed.emoji}
              </div>
              <div className="w-2 h-2 bg-foreground/40 rounded-full mx-auto mt-1" />
            </div>
          </div>

          {/* Zoom controls */}
          <div className="absolute right-4 top-20 flex flex-col gap-1 rounded-xl bg-card/95 backdrop-blur border border-border shadow-md overflow-hidden">
            <button className="p-2.5 hover:bg-muted">
              <Plus size={16} />
            </button>
            <div className="h-px bg-border" />
            <button className="p-2.5 hover:bg-muted" onClick={() => setZoomed(null)}>
              <Minus size={16} />
            </button>
          </div>
          <button className="absolute right-4 top-40 p-2.5 rounded-xl bg-card/95 backdrop-blur border border-border shadow-md">
            <Locate size={16} />
          </button>

          {/* Bottom card */}
          <div className="absolute bottom-0 left-0 right-0 p-4 animate-fade-in">
            <div className="rounded-2xl bg-card border border-border shadow-xl overflow-hidden">
              <div className="relative h-32">
                <img src={zoomed.image} alt={zoomed.title} className="w-full h-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                <div className="absolute bottom-2 left-3 right-3">
                  <p className="text-xs font-semibold text-primary-foreground/80">{zoomed.category} · {zoomed.difficulty}</p>
                  <h3 className="font-extrabold text-primary-foreground">{zoomed.title}</h3>
                </div>
              </div>
              <div className="p-4">
                <p className="text-xs text-muted-foreground line-clamp-2">{zoomed.description}</p>
                <div className="mt-3 flex items-center justify-between text-xs font-semibold">
                  <span>⏱ {zoomed.time}</span>
                  <span>📏 {zoomed.distance}</span>
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <Users size={12} /> {peopleCounts[zoomed.id % peopleCounts.length]}
                  </span>
                </div>
                <Button
                  className="w-full mt-3 rounded-xl font-bold h-11"
                  onClick={() => navigate(`/quest/${zoomed.id}`)}
                >
                  Start Quest
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="px-5 pt-6 pb-4">
      <h1 className="text-2xl font-extrabold">Explore 🗺️</h1>
      <p className="text-sm text-muted-foreground mt-1">Tap a pin to discover a quest</p>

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
            onClick={() => setActiveCategory(c.label)}
            className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-all whitespace-nowrap border ${
              activeCategory === c.label
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card border-border text-foreground"
            }`}
          >
            <span>{c.emoji}</span>
            <span>{c.label}</span>
          </button>
        ))}
      </div>

      {/* Interactive Map */}
      <div className="mt-5 relative rounded-2xl overflow-hidden border border-border shadow-md aspect-[4/5] bg-muted">
        <img src={mapCity} alt="Seoul map" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-foreground/5" />

        {/* Pins */}
        {filteredQuests.map((q) => {
          const pos = pinPositions[q.id] || { x: 50, y: 50 };
          return (
            <button
              key={q.id}
              onClick={() => setSelectedQuest(q)}
              className="absolute -translate-x-1/2 -translate-y-full transition-transform hover:scale-110 active:scale-95 animate-fade-in"
              style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
              aria-label={q.title}
            >
              <div className="relative">
                <div
                  className={`${categoryPinColor(q.category)} text-primary-foreground w-9 h-9 rounded-full flex items-center justify-center text-base shadow-lg border-2 border-background`}
                >
                  {q.emoji}
                </div>
                <div className="w-1.5 h-1.5 bg-foreground/40 rounded-full mx-auto -mt-0.5" />
              </div>
            </button>
          );
        })}

        {/* Zoom controls */}
        <div className="absolute right-3 top-3 flex flex-col gap-1 rounded-xl bg-card/95 backdrop-blur border border-border shadow-md overflow-hidden">
          <button className="p-2 hover:bg-muted">
            <Plus size={14} />
          </button>
          <div className="h-px bg-border" />
          <button className="p-2 hover:bg-muted">
            <Minus size={14} />
          </button>
        </div>
        <div className="absolute left-3 top-3 rounded-full bg-card/95 backdrop-blur border border-border px-3 py-1 text-[10px] font-bold shadow-md">
          SEOUL · CITY VIEW
        </div>

        {/* Preview card overlay */}
        {selectedQuest && (
          <div className="absolute bottom-3 left-3 right-3 animate-fade-in">
            <div className="rounded-2xl bg-card border border-border shadow-xl overflow-hidden">
              <button
                onClick={() => setSelectedQuest(null)}
                className="absolute top-2 right-2 z-10 p-1.5 rounded-full bg-background/90 border border-border"
                aria-label="Close"
              >
                <X size={14} />
              </button>
              <div className="flex">
                <img
                  src={selectedQuest.image}
                  alt={selectedQuest.title}
                  className="w-24 h-24 object-cover flex-shrink-0"
                  loading="lazy"
                />
                <div className="p-3 flex-1 min-w-0">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase">
                    {selectedQuest.category}
                  </p>
                  <h3 className="font-bold text-sm leading-tight truncate">{selectedQuest.title}</h3>
                  <div className="flex items-center gap-2 mt-1 text-[10px] text-muted-foreground font-semibold">
                    <span>⏱ {selectedQuest.time}</span>
                    <span>·</span>
                    <span>{selectedQuest.distance}</span>
                  </div>
                  <Button
                    size="sm"
                    className="w-full mt-2 rounded-lg h-7 text-xs font-bold"
                    onClick={() => {
                      setZoomed(selectedQuest);
                      setSelectedQuest(null);
                    }}
                  >
                    Zoom In →
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="mt-3 flex flex-wrap gap-2 text-[10px] font-semibold">
        {categories.slice(1).map((c) => (
          <div key={c.label} className="flex items-center gap-1 rounded-full bg-card border border-border px-2 py-1">
            <div className={`w-2 h-2 rounded-full ${categoryPinColor(c.label)}`} />
            <span>{c.label}</span>
          </div>
        ))}
      </div>

      {/* Nearby quests with social */}
      <h2 className="mt-5 text-lg font-bold">
        {activeCategory === "All" ? "Happening Now" : `${activeCategory} Quests`}
      </h2>
      <div className="mt-2 flex flex-col gap-3">
        {filteredQuests.map((q, i) => (
          <div key={q.id} className="rounded-2xl overflow-hidden border border-border shadow-sm bg-card">
            <div className="relative h-32">
              <img src={q.image} alt={q.title} className="w-full h-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 to-transparent" />
              <p className="absolute bottom-2 left-3 font-bold text-sm text-primary-foreground">{q.title}</p>
            </div>
            <div className="p-3 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Users size={14} />
                <span className="text-xs font-semibold">
                  {peopleCounts[i % peopleCounts.length]} people doing now
                </span>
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
