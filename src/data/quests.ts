import questPojangmacha from "@/assets/quest-pojangmacha.jpg";
import questRamen from "@/assets/quest-ramen.jpg";
import questDongmyo from "@/assets/quest-dongmyo.jpg";
import questNoraebang from "@/assets/quest-noraebang.jpg";
import questInwangsan from "@/assets/quest-inwangsan.jpg";

export interface QuestStep {
  id: number;
  title: string;
  description: string;
  emoji: string;
  type: "location" | "action" | "photo";
}

export interface Quest {
  id: number;
  title: string;
  subtitle: string;
  xp: number;
  emoji: string;
  image: string;
  category: "Food" | "Daily Life";
  difficulty: "Easy" | "Medium" | "Hard";
  time: string;
  distance: string;
  location: string;
  story: string;
  description: string;
  mission: string;
  steps: QuestStep[];
}

export const quests: Quest[] = [
  {
    id: 0,
    title: "Pojangmacha Snack Master",
    subtitle: "Find the best bar snacks & perfect drink ratio",
    xp: 150,
    emoji: "🍻",
    image: questPojangmacha,
    category: "Food",
    difficulty: "Medium",
    time: "1.5 hr",
    distance: "1.0 km",
    location: "Euljiro, Seoul",
    story: "The neon signs flicker on as night falls in Euljiro. A tent bar owner waves you over — \"Sit, sit! Tonight you learn the real Korean drinking culture.\"",
    description: "Dive into the pojangmacha scene and discover the ultimate bar snack pairing. Try different anju dishes and figure out the ideal soju-beer ratio (somaek) like a local.",
    mission: "Find a pojangmacha, order your best anju combo, and snap a photo of your complete spread with drinks.",
    steps: [
      { id: 1, title: "Find a Pojangmacha", description: "Locate an outdoor tent bar with a plastic-chair vibe in the Euljiro area", emoji: "⛺", type: "location" },
      { id: 2, title: "Order Your First Anju", description: "Pick a classic bar snack — try dakbal (chicken feet) or golbaengi (sea snails)", emoji: "🍢", type: "action" },
      { id: 3, title: "Mix Somaek", description: "Ask the owner for the golden ratio — mix soju and beer and taste-test it", emoji: "🍺", type: "action" },
      { id: 4, title: "Try a Second Snack", description: "Order something different — maybe dubu-kimchi or odeng (fish cake)", emoji: "🥘", type: "action" },
      { id: 5, title: "Snap Your Spread", description: "Take a photo of your full table setup — drinks, snacks, the whole scene", emoji: "📸", type: "photo" },
      { id: 6, title: "Rate Your Combo", description: "Decide your favorite anju + drink combo and share your verdict", emoji: "⭐", type: "action" },
    ],
  },
  {
    id: 1,
    title: "Convenience Store Ramen Chef",
    subtitle: "Customize the perfect cup of ramyeon",
    xp: 100,
    emoji: "🍜",
    image: questRamen,
    category: "Food",
    difficulty: "Easy",
    time: "30 min",
    distance: "0.3 km",
    location: "Any CU/GS25/7-Eleven, Seoul",
    story: "You walk into a brightly-lit convenience store at midnight. The hot water dispenser hums. Rows of ramyeon beckon. Tonight, you become a convenience store chef.",
    description: "Korean convenience store ramen is an art form. Pick your base, add toppings from the store shelves, and create your ultimate custom ramyeon bowl.",
    mission: "Create your ultimate custom ramyeon with store-bought toppings and photograph your masterpiece.",
    steps: [
      { id: 1, title: "Pick Your Store", description: "Find a CU, GS25, or 7-Eleven with a hot water station and eating area", emoji: "🏪", type: "location" },
      { id: 2, title: "Choose Your Base", description: "Select a ramyeon — Shin Ramyeon, Jin Ramen, Buldak… you decide", emoji: "🍜", type: "action" },
      { id: 3, title: "Grab Add-ons", description: "Pick toppings from the shelves: cheese, egg, rice, kimbap, anything goes", emoji: "🧀", type: "action" },
      { id: 4, title: "Cook & Customize", description: "Prepare your creation at the hot water station. Add toppings artistically", emoji: "👨‍🍳", type: "action" },
      { id: 5, title: "Photo Your Masterpiece", description: "Snap a photo of your custom ramyeon creation before eating", emoji: "📸", type: "photo" },
    ],
  },
  {
    id: 2,
    title: "Dongmyo Thrift King",
    subtitle: "Find a full outfit for ₩5,000 at the flea market",
    xp: 130,
    emoji: "👕",
    image: questDongmyo,
    category: "Daily Life",
    difficulty: "Medium",
    time: "1.5 hr",
    distance: "2.0 km",
    location: "Dongmyo & Changshin-dong, Seoul",
    story: "You step out of Dongmyo station and the chaos of the flea market hits you. Vintage jackets, retro sneakers, and hidden gems everywhere. Can you style a look for under 5,000 won?",
    description: "Explore the legendary Dongmyo flea market and nearby Changshin-dong Toy Street. Your mission: assemble a complete outfit for ₩5,000 or less, plus grab a vending machine mixed coffee.",
    mission: "Put together a full outfit for ₩5,000 or less and take a photo wearing it.",
    steps: [
      { id: 1, title: "Enter Dongmyo Market", description: "Head to Dongmyo Flea Market — start browsing the outdoor stalls", emoji: "🏪", type: "location" },
      { id: 2, title: "Find a Top", description: "Hunt for a shirt, jacket, or hoodie under ₩2,000", emoji: "👔", type: "action" },
      { id: 3, title: "Find Bottoms", description: "Score pants or a skirt for ₩2,000 or less", emoji: "👖", type: "action" },
      { id: 4, title: "Accessorize", description: "Find a hat, belt, or accessory for ₩1,000 to complete the look", emoji: "🧢", type: "action" },
      { id: 5, title: "Mixed Coffee Break", description: "Grab a ₩500 mixed coffee from a vending machine on Changshin-dong Toy Street", emoji: "☕", type: "action" },
      { id: 6, title: "Photo Your Outfit", description: "Put on your ₩5,000 outfit and take a full-body photo — own the look!", emoji: "📸", type: "photo" },
    ],
  },
  {
    id: 3,
    title: "Noraebang High Score",
    subtitle: "Beat the karaoke scoring system",
    xp: 110,
    emoji: "🎤",
    image: questNoraebang,
    category: "Daily Life",
    difficulty: "Easy",
    time: "1 hr",
    distance: "0.5 km",
    location: "Hongdae/Sinchon, Seoul",
    story: "The door opens to a neon-lit room. A microphone sits on the table next to two tambourines. The screen flashes: \"Select a song.\" Your vocal battle begins now.",
    description: "Experience Korean noraebang (karaoke) culture! Rent a room, pick songs, and try to beat the scoring system. Can you hit 90+ points on any song?",
    mission: "Score 90+ points on any song at a noraebang and screenshot your score.",
    steps: [
      { id: 1, title: "Find a Noraebang", description: "Locate a coin noraebang or standard karaoke room near Hongdae", emoji: "🏢", type: "location" },
      { id: 2, title: "Pick Your Song", description: "Choose a song — K-pop, English pop, or go wild with trot", emoji: "🎵", type: "action" },
      { id: 3, title: "First Attempt", description: "Sing your heart out and check the score on screen", emoji: "🎶", type: "action" },
      { id: 4, title: "Beat 90 Points", description: "Keep trying until you score 90+ on any song", emoji: "💯", type: "action" },
      { id: 5, title: "Screenshot Your Score", description: "Take a photo of the screen showing your highest score", emoji: "📸", type: "photo" },
    ],
  },
  {
    id: 4,
    title: "Inwangsan Secret Viewpoint",
    subtitle: "Find the best view without a guide",
    xp: 180,
    emoji: "⛰️",
    image: questInwangsan,
    category: "Daily Life",
    difficulty: "Hard",
    time: "2.5 hr",
    distance: "4.0 km",
    location: "Inwangsan Mountain, Seoul",
    story: "The trail ahead splits three ways. No signs in English. Somewhere up this mountain is a viewpoint that will take your breath away — but you'll have to find it yourself.",
    description: "Hike Inwangsan Mountain and discover the best viewpoint on your own. No route guide, no spoilers. Navigate the trails, explore freely, and find the spot where Seoul unfolds below you.",
    mission: "Find the most breathtaking viewpoint on the mountain and capture a panoramic photo.",
    steps: [
      { id: 1, title: "Reach the Trailhead", description: "Get to the Inwangsan starting point near Muakjae station", emoji: "🚶", type: "location" },
      { id: 2, title: "Choose Your Path", description: "At the first fork, pick a direction — trust your instincts", emoji: "🔀", type: "action" },
      { id: 3, title: "Find the Fortress Wall", description: "Locate the old Seoul fortress wall along the ridge", emoji: "🏰", type: "action" },
      { id: 4, title: "Discover Your Viewpoint", description: "Explore until you find a viewpoint that wows you — it's out there", emoji: "👀", type: "action" },
      { id: 5, title: "Capture the View", description: "Take a panoramic photo of your discovered viewpoint", emoji: "📸", type: "photo" },
      { id: 6, title: "Mark Your Spot", description: "Describe the location so others can find it too", emoji: "📍", type: "action" },
    ],
  },
];

export const difficultyColor = (d: string) => {
  if (d === "Easy") return "bg-success/15 text-success";
  if (d === "Medium") return "bg-accent/20 text-accent-foreground";
  return "bg-destructive/15 text-destructive";
};

export const categoryColor = (c: string) => {
  if (c === "Food") return "bg-primary/15 text-primary";
  return "bg-secondary/15 text-secondary";
};
