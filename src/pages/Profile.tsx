import { Award, Flame, MapPin, Zap } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const badges = [
  { label: "First Quest", emoji: "⭐" },
  { label: "Foodie", emoji: "🍜" },
  { label: "Explorer", emoji: "🧭" },
  { label: "Night Owl", emoji: "🦉" },
];

const Profile = () => {
  return (
    <div className="px-5 pt-6">
      {/* Avatar & Info */}
      <div className="flex flex-col items-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-3xl font-bold text-primary-foreground">
          A
        </div>
        <h1 className="mt-3 text-xl font-extrabold">Alex Traveler</h1>
        <p className="text-sm text-muted-foreground">🇺🇸 Joined March 2026</p>
      </div>

      {/* Stats */}
      <div className="mt-5 grid grid-cols-3 gap-3">
        {[
          { icon: Zap, label: "Total XP", value: "320" },
          { icon: Flame, label: "Streak", value: "5 days" },
          { icon: MapPin, label: "Quests", value: "12" },
        ].map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex flex-col items-center rounded-2xl bg-card border border-border p-3 shadow-sm">
            <Icon size={18} className="text-primary" />
            <span className="mt-1 text-lg font-bold">{value}</span>
            <span className="text-[11px] text-muted-foreground">{label}</span>
          </div>
        ))}
      </div>

      {/* Level */}
      <div className="mt-5 rounded-2xl bg-card border border-border p-4 shadow-sm">
        <div className="flex items-center justify-between text-sm">
          <span className="font-bold">Level 4 — Explorer</span>
          <span className="text-muted-foreground">320 / 500 XP</span>
        </div>
        <Progress value={64} className="mt-2 h-3 rounded-full bg-muted [&>div]:bg-primary [&>div]:rounded-full" />
      </div>

      {/* Badges */}
      <div className="mt-5">
        <div className="flex items-center gap-2 mb-3">
          <Award size={18} className="text-accent" />
          <h2 className="font-bold">Badges</h2>
        </div>
        <div className="grid grid-cols-4 gap-3">
          {badges.map((b) => (
            <div key={b.label} className="flex flex-col items-center gap-1 rounded-xl bg-card border border-border py-3">
              <span className="text-2xl">{b.emoji}</span>
              <span className="text-[10px] font-semibold text-muted-foreground">{b.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;
