export interface QuestStep {
  id: number;
  title: string;
  description: string;
  emoji: string;
}

export interface Quest {
  id: number;
  title: string;
  subtitle: string;
  xp: number;
  emoji: string;
  difficulty: "Easy" | "Medium" | "Hard";
  time: string;
  distance: string;
  location: string;
  story: string;
  description: string;
  steps: QuestStep[];
}

export const quests: Quest[] = [
  {
    id: 0,
    title: "Street Food Safari in Myeongdong",
    subtitle: "Taste 3 iconic Korean street snacks",
    xp: 120,
    emoji: "🍢",
    difficulty: "Easy",
    time: "45 min",
    distance: "1.2 km",
    location: "Myeongdong, Seoul",
    story: "A friendly local pulls you aside near Myeongdong station. \"You haven't really been to Seoul until you've tried these three snacks,\" they say with a grin.",
    description: "Dive into one of Seoul's most vibrant food streets! Try tteokbokki, hotteok, and egg bread from different vendors. Snap a photo of each to earn bonus XP.",
    steps: [
      { id: 1, title: "Find the Alley", description: "Head to Myeongdong Street Food Alley — look for the bright signs!", emoji: "📍" },
      { id: 2, title: "Try Tteokbokki", description: "Grab spicy rice cakes from any vendor and snap a photo", emoji: "🌶️" },
      { id: 3, title: "Hotteok Time", description: "Find a hotteok stand — the sweet pancake with brown sugar filling", emoji: "🥞" },
      { id: 4, title: "Egg Bread Finale", description: "Finish with a warm gyeran-ppang (Korean egg bread)", emoji: "🍳" },
      { id: 5, title: "Rate & Share", description: "Rate your favorite snack and share your food journey", emoji: "⭐" },
    ],
  },
  {
    id: 1,
    title: "Bukchon Hanok Walk",
    subtitle: "Stroll through traditional houses",
    xp: 100,
    emoji: "🏯",
    difficulty: "Easy",
    time: "1 hr",
    distance: "2.3 km",
    location: "Bukchon, Seoul",
    story: "You step into a quiet alley and suddenly the skyscrapers disappear. Rows of 600-year-old traditional houses unfold before you like a scene from a historical drama.",
    description: "Explore the charming alleyways of Bukchon Hanok Village and discover the beauty of traditional Korean architecture.",
    steps: [
      { id: 1, title: "Enter the Village", description: "Start at Bukchon 1-gil and walk uphill", emoji: "🚶" },
      { id: 2, title: "Photo Spot", description: "Find the famous 8 scenic viewpoints", emoji: "📸" },
      { id: 3, title: "Tea Break", description: "Stop at a traditional tea house", emoji: "🍵" },
    ],
  },
  {
    id: 2,
    title: "K-Pop Dance Challenge",
    subtitle: "Learn a move at Hongdae",
    xp: 80,
    emoji: "💃",
    difficulty: "Medium",
    time: "30 min",
    distance: "0.5 km",
    location: "Hongdae, Seoul",
    story: "You're exploring Hongdae when you hear music blasting from a street corner. A dance crew is performing and they wave you over — it's your turn to shine!",
    description: "Join a random dance crew and learn the latest K-pop choreography in Seoul's most artistic neighborhood.",
    steps: [
      { id: 1, title: "Find the Crew", description: "Head to Hongdae Playground and find a dance group", emoji: "🎵" },
      { id: 2, title: "Learn a Move", description: "Ask to learn one signature K-pop dance move", emoji: "🕺" },
      { id: 3, title: "Record It", description: "Film a short video of your dance attempt", emoji: "📹" },
    ],
  },
  {
    id: 3,
    title: "Temple Stay Morning",
    subtitle: "Meditation at Jogyesa",
    xp: 150,
    emoji: "🧘",
    difficulty: "Hard",
    time: "2 hr",
    distance: "3.1 km",
    location: "Jongno, Seoul",
    story: "The city noise fades as you pass through the temple gates. Incense fills the air, and a monk silently gestures for you to sit. Your morning of peace begins.",
    description: "Experience a peaceful morning meditation at Seoul's main Buddhist temple and learn about Korean temple traditions.",
    steps: [
      { id: 1, title: "Arrive Early", description: "Get to Jogyesa Temple by 7:00 AM", emoji: "🌅" },
      { id: 2, title: "Join Meditation", description: "Participate in the guided meditation session", emoji: "🧘" },
      { id: 3, title: "Temple Tour", description: "Walk through the temple grounds with a guide", emoji: "🏛️" },
      { id: 4, title: "Tea Ceremony", description: "Join the traditional tea ceremony", emoji: "🍵" },
    ],
  },
  {
    id: 4,
    title: "Ride the KTX",
    subtitle: "Take the bullet train",
    xp: 90,
    emoji: "🚄",
    difficulty: "Medium",
    time: "1.5 hr",
    distance: "15 km",
    location: "Seoul Station",
    story: "The sleek silver train pulls into the platform with a gentle hum. In minutes, you'll be flying across the Korean countryside at 300 km/h. Ready for liftoff?",
    description: "Experience Korea's high-speed rail and enjoy the breathtaking views of the countryside.",
    steps: [
      { id: 1, title: "Buy a Ticket", description: "Get a KTX ticket from the machine or app", emoji: "🎫" },
      { id: 2, title: "Board the Train", description: "Find your seat and settle in", emoji: "💺" },
      { id: 3, title: "Enjoy the Ride", description: "Snap photos of the countryside views", emoji: "📸" },
    ],
  },
];

export const difficultyColor = (d: string) => {
  if (d === "Easy") return "bg-success/15 text-success";
  if (d === "Medium") return "bg-accent/20 text-accent-foreground";
  return "bg-destructive/15 text-destructive";
};
