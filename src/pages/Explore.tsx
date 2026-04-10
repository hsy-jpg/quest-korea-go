import { MapPin, Search } from "lucide-react";

const categories = [
  { label: "Food", emoji: "🍜" },
  { label: "Culture", emoji: "🎎" },
  { label: "Nature", emoji: "🌿" },
  { label: "Nightlife", emoji: "🌙" },
];

const spots = [
  { name: "Gyeongbokgung Palace", area: "Jongno-gu, Seoul", emoji: "🏛️" },
  { name: "Gwangjang Market", area: "Jongno-gu, Seoul", emoji: "🥘" },
  { name: "Bukchon Hanok Village", area: "Jongno-gu, Seoul", emoji: "🏘️" },
];

const Explore = () => {
  return (
    <div className="px-5 pt-6">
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

      {/* Nearby */}
      <h2 className="mt-5 text-lg font-bold">Nearby Spots</h2>
      <div className="mt-2 flex flex-col gap-3 pb-4">
        {spots.map((s) => (
          <div key={s.name} className="flex items-center gap-3 rounded-2xl bg-card border border-border p-4 shadow-sm">
            <span className="text-2xl">{s.emoji}</span>
            <div>
              <p className="text-sm font-bold">{s.name}</p>
              <p className="text-xs text-muted-foreground">{s.area}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Explore;
