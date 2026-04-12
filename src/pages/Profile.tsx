import { Award, Flame, MapPin, Zap, Camera, Users, Heart, Settings } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import userSarah from "@/assets/user-sarah.jpg";
import journalFood from "@/assets/journal-food.jpg";
import journalView from "@/assets/journal-view.jpg";
import journalHanbok from "@/assets/journal-hanbok.jpg";

const badges = [
  { label: "First Quest", emoji: "⭐" },
  { label: "Foodie", emoji: "🍜" },
  { label: "Explorer", emoji: "🧭" },
  { label: "Night Owl", emoji: "🦉" },
  { label: "Socialite", emoji: "🤝" },
  { label: "Photographer", emoji: "📸" },
];

const journalPosts = [
  {
    image: journalFood,
    text: "Found the best tteokbokki at Gwangjang Market! 🔥 The spice level was perfect.",
    likes: 42,
    date: "2 days ago",
  },
  {
    image: journalView,
    text: "Sunset from Namsan Tower — this view never gets old 🌅",
    likes: 67,
    date: "4 days ago",
  },
  {
    image: journalHanbok,
    text: "Tried on hanbok for the first time at Gyeongbokgung! Felt like royalty 👑",
    likes: 89,
    date: "1 week ago",
  },
];

const Profile = () => {
  return (
    <div className="pb-4">
      {/* Header */}
      <div className="px-5 pt-6 flex items-center justify-between">
        <h1 className="text-xl font-extrabold">Profile</h1>
        <button className="p-2 rounded-xl text-muted-foreground">
          <Settings size={20} />
        </button>
      </div>

      {/* Avatar & Info */}
      <div className="flex flex-col items-center mt-2">
        <img
          src={userSarah}
          alt="Profile"
          className="w-24 h-24 rounded-full object-cover border-4 border-primary/20"
          width={512}
          height={512}
        />
        <h2 className="mt-3 text-xl font-extrabold">Alex Traveler</h2>
        <p className="text-sm text-muted-foreground">🇺🇸 Joined March 2026</p>
      </div>

      {/* Stats row */}
      <div className="mt-5 mx-5 grid grid-cols-3 gap-3">
        {[
          { icon: MapPin, label: "Quests", value: "12" },
          { icon: Camera, label: "Photos", value: "34" },
          { icon: Users, label: "Friends", value: "28" },
        ].map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex flex-col items-center rounded-2xl bg-card border border-border p-3 shadow-sm">
            <Icon size={16} className="text-primary" />
            <span className="mt-1 text-lg font-bold">{value}</span>
            <span className="text-[11px] text-muted-foreground">{label}</span>
          </div>
        ))}
      </div>

      {/* Level */}
      <div className="mt-4 mx-5 rounded-2xl bg-card border border-border p-4 shadow-sm">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <Zap size={16} className="text-xp" />
            <span className="font-bold">Level 4 — Explorer</span>
          </div>
          <span className="text-muted-foreground text-xs">320 / 500 XP</span>
        </div>
        <Progress value={64} className="mt-2 h-3 rounded-full bg-muted [&>div]:bg-primary [&>div]:rounded-full" />
        <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
          <Flame size={13} className="text-primary" />
          <span className="font-semibold">5 day streak</span>
        </div>
      </div>

      {/* Badges */}
      <div className="mt-5 mx-5">
        <div className="flex items-center gap-2 mb-3">
          <Award size={18} className="text-accent-foreground" />
          <h2 className="font-bold">Badges</h2>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {badges.map((b) => (
            <div key={b.label} className="flex flex-col items-center gap-1 rounded-xl bg-card border border-border py-3">
              <span className="text-2xl">{b.emoji}</span>
              <span className="text-[10px] font-semibold text-muted-foreground">{b.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Journal Tabs */}
      <div className="mt-6 mx-5">
        <Tabs defaultValue="journal">
          <TabsList className="w-full grid grid-cols-2 h-10 rounded-xl bg-muted">
            <TabsTrigger value="journal" className="rounded-lg text-xs font-bold">
              📓 Journal
            </TabsTrigger>
            <TabsTrigger value="photos" className="rounded-lg text-xs font-bold">
              📸 Photos
            </TabsTrigger>
          </TabsList>

          <TabsContent value="journal" className="mt-4 space-y-4">
            {journalPosts.map((post, i) => (
              <div key={i} className="rounded-2xl overflow-hidden border border-border shadow-sm bg-card">
                <img
                  src={post.image}
                  alt="Journal entry"
                  className="w-full h-48 object-cover"
                  loading="lazy"
                  width={512}
                  height={512}
                />
                <div className="p-4">
                  <p className="text-sm leading-relaxed">{post.text}</p>
                  <div className="mt-3 flex items-center justify-between text-muted-foreground">
                    <button className="flex items-center gap-1 text-xs">
                      <Heart size={14} /> {post.likes}
                    </button>
                    <span className="text-[11px]">{post.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="photos" className="mt-4">
            <div className="grid grid-cols-3 gap-1.5 rounded-xl overflow-hidden">
              {journalPosts.map((post, i) => (
                <img
                  key={i}
                  src={post.image}
                  alt="Photo"
                  className="w-full aspect-square object-cover"
                  loading="lazy"
                  width={512}
                  height={512}
                />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Profile;
