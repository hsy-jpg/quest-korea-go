import { Heart, MessageCircle, Trophy } from "lucide-react";

const leaderboard = [
  { rank: 1, name: "Sarah K.", xp: 2450, flag: "🇺🇸" },
  { rank: 2, name: "Yuki M.", xp: 2120, flag: "🇯🇵" },
  { rank: 3, name: "Tom B.", xp: 1980, flag: "🇬🇧" },
];

const posts = [
  { user: "Emma L.", flag: "🇫🇷", text: "Just completed the street food quest in Myeongdong! 🍢🔥", likes: 24, comments: 5 },
  { user: "Carlos R.", flag: "🇪🇸", text: "Bukchon Hanok Village is absolutely stunning 🏘️", likes: 31, comments: 8 },
];

const Community = () => {
  return (
    <div className="px-5 pt-6">
      <h1 className="text-2xl font-extrabold">Community 🌍</h1>
      <p className="text-sm text-muted-foreground mt-1">See what others are exploring</p>

      {/* Leaderboard */}
      <div className="mt-5 rounded-2xl bg-card border border-border p-4 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <Trophy size={18} className="text-accent" />
          <h2 className="font-bold text-sm">Weekly Leaderboard</h2>
        </div>
        {leaderboard.map((u) => (
          <div key={u.rank} className="flex items-center gap-3 py-2">
            <span className="w-6 text-center text-sm font-bold text-muted-foreground">{u.rank}</span>
            <span>{u.flag}</span>
            <span className="flex-1 text-sm font-semibold">{u.name}</span>
            <span className="text-xs font-bold text-xp">{u.xp} XP</span>
          </div>
        ))}
      </div>

      {/* Feed */}
      <h2 className="mt-6 text-lg font-bold">Activity Feed</h2>
      <div className="mt-2 flex flex-col gap-3 pb-4">
        {posts.map((p, i) => (
          <div key={i} className="rounded-2xl bg-card border border-border p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <span>{p.flag}</span>
              <span className="text-sm font-bold">{p.user}</span>
            </div>
            <p className="text-sm">{p.text}</p>
            <div className="mt-3 flex items-center gap-4 text-muted-foreground">
              <button className="flex items-center gap-1 text-xs">
                <Heart size={14} /> {p.likes}
              </button>
              <button className="flex items-center gap-1 text-xs">
                <MessageCircle size={14} /> {p.comments}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Community;
