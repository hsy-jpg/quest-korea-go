import questPojangmacha from "@/assets/quest-pojangmacha.jpg";
import questRamen from "@/assets/quest-ramen.jpg";
import questDongmyo from "@/assets/quest-dongmyo.jpg";
import questNoraebang from "@/assets/quest-noraebang.jpg";
import questBaduk from "@/assets/quest-baduk.jpg";
import questJjimjilbang from "@/assets/quest-jjimjilbang.jpg";
import questCafe from "@/assets/quest-cafe.jpg";
import questApartmentPark from "@/assets/quest-apartment-park.jpg";
import questHanriverPicnic from "@/assets/quest-hanriver-picnic.jpg";
import questConvstore from "@/assets/quest-convstore.jpg";
import questGimbap from "@/assets/quest-gimbap.jpg";
import questNightlife from "@/assets/quest-nightlife.jpg";
import questMarket from "@/assets/quest-market.jpg";
import questRoseFestival from "@/assets/quest-rose-festival.jpg";
import questHangangSummer from "@/assets/quest-hangang-summer.jpg";
import questLanternFestival from "@/assets/quest-lantern-festival.jpg";
import questBikeRide from "@/assets/quest-bike-ride.jpg";
import questHairSalon from "@/assets/quest-hair-salon.jpg";
import questInwangsan from "@/assets/quest-inwangsan.jpg";
import questBookstore from "@/assets/quest-bookstore.jpg";
import questBakery from "@/assets/quest-bakery.jpg";
import questBadminton from "@/assets/quest-badminton.jpg";
import questTteokbokki from "@/assets/quest-tteokbokki.jpg";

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
  category: "Food" | "Culture" | "Nature" | "Nightlife" | "Shopping" | "Festival";
  difficulty: "Easy" | "Medium" | "Hard";
  time: string;
  distance: string;
  location: string;
  story: string;
  description: string;
  mission: string;
  steps: QuestStep[];
  featured?: boolean;
  featuredTag?: string;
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
      { id: 4, title: "Snap Your Spread", description: "Take a photo of your full table setup — drinks, snacks, the whole scene", emoji: "📸", type: "photo" },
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
      { id: 1, title: "Pick Your Store", description: "Find a CU, GS25, or 7-Eleven with a hot water station", emoji: "🏪", type: "location" },
      { id: 2, title: "Choose Your Base", description: "Select a ramyeon — Shin Ramyeon, Jin Ramen, Buldak…", emoji: "🍜", type: "action" },
      { id: 3, title: "Grab Add-ons", description: "Pick toppings: cheese, egg, rice, kimbap, anything goes", emoji: "🧀", type: "action" },
      { id: 4, title: "Photo Your Masterpiece", description: "Snap a photo of your custom ramyeon creation before eating", emoji: "📸", type: "photo" },
    ],
  },
  {
    id: 2,
    title: "Dongmyo Thrift King",
    subtitle: "Find a full outfit for ₩5,000 at the flea market",
    xp: 130,
    emoji: "👕",
    image: questDongmyo,
    category: "Shopping",
    difficulty: "Medium",
    time: "1.5 hr",
    distance: "2.0 km",
    location: "Dongmyo & Changshin-dong, Seoul",
    story: "You step out of Dongmyo station and the chaos of the flea market hits you. Vintage jackets, retro sneakers, and hidden gems everywhere. Can you style a look for under 5,000 won?",
    description: "Explore the legendary Dongmyo flea market. Your mission: assemble a complete outfit for ₩5,000 or less, plus grab a vending machine mixed coffee.",
    mission: "Put together a full outfit for ₩5,000 or less and take a photo wearing it.",
    steps: [
      { id: 1, title: "Enter Dongmyo Market", description: "Head to Dongmyo Flea Market", emoji: "🏪", type: "location" },
      { id: 2, title: "Find a Top", description: "Hunt for a shirt, jacket, or hoodie under ₩2,000", emoji: "👔", type: "action" },
      { id: 3, title: "Complete the Look", description: "Score bottoms and an accessory for ₩3,000 or less", emoji: "👖", type: "action" },
      { id: 4, title: "Photo Your Outfit", description: "Put on your ₩5,000 outfit and take a full-body photo!", emoji: "📸", type: "photo" },
    ],
  },
  {
    id: 3,
    title: "Noraebang High Score",
    subtitle: "Beat the karaoke scoring system",
    xp: 110,
    emoji: "🎤",
    image: questNoraebang,
    category: "Nightlife",
    difficulty: "Easy",
    time: "1 hr",
    distance: "0.5 km",
    location: "Hongdae/Sinchon, Seoul",
    story: "The door opens to a neon-lit room. A microphone sits on the table next to two tambourines. The screen flashes: \"Select a song.\" Your vocal battle begins now.",
    description: "Experience Korean noraebang (karaoke) culture! Rent a room, pick songs, and try to beat the scoring system. Can you hit 90+ points?",
    mission: "Score 90+ points on any song at a noraebang and screenshot your score.",
    steps: [
      { id: 1, title: "Find a Noraebang", description: "Locate a coin noraebang near Hongdae", emoji: "🏢", type: "location" },
      { id: 2, title: "Pick Your Song", description: "Choose K-pop, English pop, or trot", emoji: "🎵", type: "action" },
      { id: 3, title: "Beat 90 Points", description: "Keep trying until you score 90+", emoji: "💯", type: "action" },
      { id: 4, title: "Screenshot Your Score", description: "Photo the screen showing your highest score", emoji: "📸", type: "photo" },
    ],
  },
  {
    id: 4,
    title: "Baduk Master of Tapgol Park",
    subtitle: "Watch the ajusshis play Korea's oldest board game",
    xp: 120,
    emoji: "♟️",
    image: questBaduk,
    category: "Culture",
    difficulty: "Easy",
    time: "1 hr",
    distance: "0.5 km",
    location: "Tapgol Park, Jongno",
    story: "The clack of stones on the wooden board echoes under the pavilion. Grandfathers lean in, smoke curls into the air. This is Seoul's most local scene — and today, you join it.",
    description: "Tapgol Park is where Seoul's older generation gathers daily to play baduk (go) and janggi (Korean chess). Sit, watch, maybe even play a round.",
    mission: "Find a baduk match in progress and snap a respectful photo of the board mid-game.",
    steps: [
      { id: 1, title: "Reach Tapgol Park", description: "Head to Jongno 2-ga, behind Jonggak station", emoji: "🌳", type: "location" },
      { id: 2, title: "Find the Players", description: "Look for the shaded pavilion where games happen", emoji: "♟️", type: "action" },
      { id: 3, title: "Sit & Observe", description: "Watch quietly — locals love a curious learner", emoji: "👀", type: "action" },
      { id: 4, title: "Photo the Board", description: "Capture the stones mid-match (no faces close-up)", emoji: "📸", type: "photo" },
    ],
  },
  {
    id: 5,
    title: "Jjimjilbang & Banana Milk",
    subtitle: "Soak like a local, then sip the iconic drink",
    xp: 140,
    emoji: "🛁",
    image: questJjimjilbang,
    category: "Culture",
    difficulty: "Easy",
    time: "2 hr",
    distance: "0.5 km",
    location: "Any neighborhood jjimjilbang, Seoul",
    story: "Steam rises off the hot pool. Across the room, a kid in a sheep-towel hat sips banana milk through a straw. This is everyday Korean wellness.",
    description: "Visit a local bathhouse (jjimjilbang), try the hot and cold pools or a sauna room, then cool down with the iconic Binggrae banana milk afterward.",
    mission: "Experience a jjimjilbang and photograph your post-bath banana milk.",
    steps: [
      { id: 1, title: "Find a Jjimjilbang", description: "Pick a neighborhood spot — not a tourist one", emoji: "🛁", type: "location" },
      { id: 2, title: "Soak & Sauna", description: "Try at least one hot pool and one kiln room", emoji: "♨️", type: "action" },
      { id: 3, title: "Get Banana Milk", description: "Grab one from the lobby fridge — it's tradition", emoji: "🥛", type: "action" },
      { id: 4, title: "Photo the Bottle", description: "Snap the iconic yellow bottle with you in robe", emoji: "📸", type: "photo" },
    ],
  },
  {
    id: 6,
    title: "Hidden Cafe Hunter",
    subtitle: "Discover Seoul's most Instagram-worthy cafe",
    xp: 120,
    emoji: "☕",
    image: questCafe,
    category: "Culture",
    difficulty: "Easy",
    time: "1 hr",
    distance: "0.8 km",
    location: "Ikseon-dong / Seongsu, Seoul",
    story: "Down an alley so narrow two people can barely pass, a wooden door hides one of Seoul's most beautiful cafes. The latte art alone is worth the journey.",
    description: "Seoul's cafe culture is world-class. Find a hidden gem cafe in Ikseon-dong or Seongsu-dong. Order a signature drink and capture the aesthetic.",
    mission: "Find a hidden cafe, order their signature drink, and photograph the perfect flat lay.",
    steps: [
      { id: 1, title: "Explore the Alley", description: "Walk through Ikseon-dong or Seongsu-dong alleys", emoji: "🚶", type: "location" },
      { id: 2, title: "Find a Hidden Spot", description: "Look for a cafe with unique decor or vibe", emoji: "🔍", type: "action" },
      { id: 3, title: "Order the Signature", description: "Ask for the house special or most popular drink", emoji: "☕", type: "action" },
      { id: 4, title: "Capture the Aesthetic", description: "Take an Instagram-worthy photo of your drink + cafe", emoji: "📸", type: "photo" },
    ],
  },
  {
    id: 7,
    title: "Apartment Park Night Walk",
    subtitle: "Stroll through a real Korean residential park",
    xp: 90,
    emoji: "🌃",
    image: questApartmentPark,
    category: "Culture",
    difficulty: "Easy",
    time: "45 min",
    distance: "1.0 km",
    location: "Any apartment complex park, Seoul",
    story: "Past the security gate, joggers loop the track. Halmonis chat on benches. Kids race scooters past the playground. This is where Seoul actually lives at night.",
    description: "Korean apartment complexes have surprisingly beautiful interior parks. Take an evening walk through one and feel the everyday neighborhood rhythm.",
    mission: "Walk through an apartment park after sunset and photograph the lit-up scene.",
    steps: [
      { id: 1, title: "Pick a Complex", description: "Find a large apartment park — try Mapo or Gangnam", emoji: "🏢", type: "location" },
      { id: 2, title: "Walk the Loop", description: "Follow the inner walking track at least once", emoji: "🚶", type: "action" },
      { id: 3, title: "Sit on a Bench", description: "Pause and watch neighborhood life happen", emoji: "🪑", type: "action" },
      { id: 4, title: "Photo the Night", description: "Capture the warm apartment windows + park lights", emoji: "📸", type: "photo" },
    ],
  },
  {
    id: 8,
    title: "Han River Convenience Picnic",
    subtitle: "Grab a drink and sit by the river like a local",
    xp: 100,
    emoji: "🌊",
    image: questHanriverPicnic,
    category: "Nature",
    difficulty: "Easy",
    time: "1 hr",
    distance: "0.4 km",
    location: "Any Han River park, Seoul",
    story: "Couples on picnic mats. Friends sharing chimaek. A breeze off the water. You pop the cap off your drink — this is Seoul's favorite cheap night out.",
    description: "The riverside parks are where Seoulites unwind. Pick up a drink and snack from the convenience store inside the park, then sit by the water and just be.",
    mission: "Buy a drink at a Han River CU/GS25, sit by the water, and photograph the view from your spot.",
    steps: [
      { id: 1, title: "Reach a Han Park", description: "Try Yeouido, Banpo, or Ttukseom Hangang Park", emoji: "🌉", type: "location" },
      { id: 2, title: "Hit the CU/GS25", description: "Grab a drink — beer, makgeolli, or banana milk", emoji: "🥤", type: "action" },
      { id: 3, title: "Find Your Spot", description: "Pick a bench or grass patch facing the water", emoji: "🪑", type: "action" },
      { id: 4, title: "Photo the View", description: "Capture your drink with the Han River behind it", emoji: "📸", type: "photo" },
    ],
  },
  {
    id: 9,
    title: "Convenience Store Challenge",
    subtitle: "Build the best meal for under ₩5,000",
    xp: 90,
    emoji: "🏪",
    image: questConvstore,
    category: "Food",
    difficulty: "Easy",
    time: "30 min",
    distance: "0.2 km",
    location: "Any Convenience Store, Seoul",
    story: "It's 2 AM. You're hungry. The convenience store glows like a beacon. ₩5,000 in your pocket. Challenge accepted.",
    description: "Korean convenience stores are a culinary adventure. Build the most creative and delicious meal for under ₩5,000 using only store items.",
    mission: "Assemble a complete meal under ₩5,000 and photograph your convenience store feast.",
    steps: [
      { id: 1, title: "Enter Any Store", description: "Find a CU, GS25, or 7-Eleven nearby", emoji: "🏪", type: "location" },
      { id: 2, title: "Plan Your Meal", description: "Browse and pick items that total under ₩5,000", emoji: "🛒", type: "action" },
      { id: 3, title: "Prepare & Eat", description: "Heat, assemble, and enjoy your creation", emoji: "👨‍🍳", type: "action" },
      { id: 4, title: "Photo Your Feast", description: "Capture your budget convenience store meal", emoji: "📸", type: "photo" },
    ],
  },
  {
    id: 10,
    title: "Snack Shop Gimbap Run",
    subtitle: "Eat gimbap where the locals grab lunch",
    xp: 90,
    emoji: "🍙",
    image: questGimbap,
    category: "Food",
    difficulty: "Easy",
    time: "30 min",
    distance: "0.3 km",
    location: "Any neighborhood bunsikjip, Seoul",
    story: "A tiny shop. Plastic stools. The auntie wraps your gimbap before you finish ordering. ₩3,500. This is the lunch every Seoulite has had a hundred times.",
    description: "Skip the famous spots. Find a no-frills neighborhood bunsikjip (snack shop) and order classic gimbap with tteokbokki or ramyeon on the side.",
    mission: "Order gimbap at a local bunsikjip and photograph the full table setup.",
    steps: [
      { id: 1, title: "Find a Bunsikjip", description: "Pick a small local snack shop — not a chain", emoji: "🏪", type: "location" },
      { id: 2, title: "Order Gimbap", description: "Try classic, cheese, or tuna gimbap", emoji: "🍙", type: "action" },
      { id: 3, title: "Add a Side", description: "Add tteokbokki, ramyeon, or odeng", emoji: "🍢", type: "action" },
      { id: 4, title: "Photo the Spread", description: "Snap the table before the first bite", emoji: "📸", type: "photo" },
    ],
  },
  {
    id: 11,
    title: "Hongdae After Dark",
    subtitle: "Experience Seoul's wildest nightlife district",
    xp: 170,
    emoji: "🎉",
    image: questNightlife,
    category: "Nightlife",
    difficulty: "Medium",
    time: "2 hr",
    distance: "1.0 km",
    location: "Hongdae, Seoul",
    story: "Bass thumps from underground clubs. Street performers draw crowds. The energy of Hongdae at night is electric. Time to experience Seoul after dark.",
    description: "Explore Hongdae's vibrant nightlife — watch street performers, visit a themed bar, and soak in the energy of Seoul's most exciting neighborhood.",
    mission: "Watch a street performance, visit a unique bar, and capture the Hongdae night vibe.",
    steps: [
      { id: 1, title: "Find the Main Stage", description: "Head to Hongdae playground area", emoji: "🎤", type: "location" },
      { id: 2, title: "Watch a Performance", description: "Find a street performer or busker", emoji: "🎸", type: "action" },
      { id: 3, title: "Visit a Themed Bar", description: "Find a unique or themed bar in the alleys", emoji: "🍸", type: "action" },
      { id: 4, title: "Capture the Vibe", description: "Photo the Hongdae nightlife atmosphere", emoji: "📸", type: "photo" },
    ],
  },
  {
    id: 12,
    title: "Local Traditional Market Run",
    subtitle: "Shop where the neighborhood ajummas shop",
    xp: 130,
    emoji: "🥬",
    image: questMarket,
    category: "Culture",
    difficulty: "Easy",
    time: "1 hr",
    distance: "1.0 km",
    location: "Mangwon / Tongin / Gyeongdong Market, Seoul",
    story: "Crates of green onions. A fishmonger calling out prices. The smell of sesame oil from the side-dish stall. This is the market that actually feeds Seoul.",
    description: "Skip Gwangjang. Visit a real neighborhood traditional market like Mangwon, Tongin, or Gyeongdong and buy something small from a stall.",
    mission: "Buy a snack or produce from a market vendor and photograph the stall.",
    steps: [
      { id: 1, title: "Pick a Local Market", description: "Mangwon, Tongin, or Gyeongdong all work", emoji: "🛒", type: "location" },
      { id: 2, title: "Walk the Aisles", description: "Take in the smells, sounds, and side dishes", emoji: "👃", type: "action" },
      { id: 3, title: "Buy Something Small", description: "Hotteok, rice cake, or a piece of fruit", emoji: "💵", type: "action" },
      { id: 4, title: "Photo the Stall", description: "Snap the vendor's stand (with permission)", emoji: "📸", type: "photo" },
    ],
  },
  {
    id: 13,
    title: "Seoul Rose Festival",
    subtitle: "Walk the pink rose tunnel at Jungnang",
    xp: 160,
    emoji: "🌹",
    image: questRoseFestival,
    category: "Festival",
    difficulty: "Easy",
    time: "1.5 hr",
    distance: "1.2 km",
    location: "Jungnang Rose Park, Seoul",
    story: "Every May, the Jungnang stream bursts into a 5.15 km tunnel of roses. Petals fall on the path as couples drift through arches of pink and red.",
    description: "Seoul Rose Festival (서울장미축제) takes over Jungnang-gu each May with one of Asia's longest rose tunnels, food trucks, busking stages, and night light-ups along the stream.",
    mission: "Walk through the rose tunnel and photograph yourself under the arches in full bloom.",
    steps: [
      { id: 1, title: "Reach Jungnang Stream", description: "Get off at Junghwa or Sangbong station and head to the rose tunnel entrance", emoji: "🚇", type: "location" },
      { id: 2, title: "Find the Arches", description: "Walk to the iconic pink rose tunnel section", emoji: "🌹", type: "action" },
      { id: 3, title: "Catch a Busker", description: "Stop by a stage or food truck along the way", emoji: "🎶", type: "action" },
      { id: 4, title: "Photo Under the Roses", description: "Snap a portrait inside the tunnel of blooms", emoji: "📸", type: "photo" },
    ],
    featured: true,
    featuredTag: "May Festival",
  },
  {
    id: 14,
    title: "Hangang Summer Night Picnic",
    subtitle: "Chimaek, fountains & breeze by the river",
    xp: 150,
    emoji: "🌃",
    image: questHangangSummer,
    category: "Festival",
    difficulty: "Easy",
    time: "2 hr",
    distance: "0.5 km",
    location: "Banpo Hangang Park, Seoul",
    story: "Summer in Seoul lives by the Han River. Mats unroll, chicken arrives by delivery scooter, and the Banpo Bridge rainbow fountain dances over the water.",
    description: "Catch the Banpo Moonlight Rainbow Fountain show, order chimaek by app to your picnic mat, and join the city's favorite warm-night ritual.",
    mission: "Set up a riverside picnic and photograph the rainbow fountain show behind your spread.",
    steps: [
      { id: 1, title: "Reach Banpo Park", description: "Take subway line 9 to Sinbanpo and walk to the riverside", emoji: "🌉", type: "location" },
      { id: 2, title: "Order Chimaek", description: "Use a delivery app — they bring it to your mat zone", emoji: "🍗", type: "action" },
      { id: 3, title: "Catch the Fountain", description: "Watch the Moonlight Rainbow Fountain show (20:00 / 20:30 / 21:00)", emoji: "💦", type: "action" },
      { id: 4, title: "Photo the Night", description: "Snap your picnic with the fountain lit up behind", emoji: "📸", type: "photo" },
    ],
    featured: true,
    featuredTag: "Summer Only",
  },
  {
    id: 15,
    title: "Seoul Lantern Festival",
    subtitle: "Glowing lanterns floating down Cheonggyecheon",
    xp: 170,
    emoji: "🏮",
    image: questLanternFestival,
    category: "Festival",
    difficulty: "Easy",
    time: "1.5 hr",
    distance: "1.0 km",
    location: "Cheonggyecheon Stream, Jongno",
    story: "Each autumn, hundreds of handcrafted lanterns float along Cheonggyecheon. The whole downtown glows orange and red as crowds line the stream.",
    description: "Seoul Lantern Festival (서울빛초롱축제) lights up Cheonggyecheon every November with themed lantern installations from Cheonggye Plaza to Supyo Bridge.",
    mission: "Walk the lantern-lit stream and capture a reflection shot of the lanterns on the water.",
    steps: [
      { id: 1, title: "Start at Cheonggye Plaza", description: "Begin near Gwanghwamun and head east along the stream", emoji: "🏮", type: "location" },
      { id: 2, title: "Find a Themed Section", description: "Each year features new themed lantern displays", emoji: "✨", type: "action" },
      { id: 3, title: "Walk to Supyo Bridge", description: "Follow the glowing path through the festival route", emoji: "🌉", type: "action" },
      { id: 4, title: "Photo the Reflection", description: "Capture the lanterns mirrored on the stream water", emoji: "📸", type: "photo" },
    ],
    featured: true,
    featuredTag: "November Only",
  },
];

export const difficultyColor = (d: string) => {
  if (d === "Easy") return "bg-success/15 text-success";
  if (d === "Medium") return "bg-accent/20 text-accent-foreground";
  return "bg-destructive/15 text-destructive";
};

export const categoryColor = (c: string) => {
  if (c === "Food") return "bg-primary/15 text-primary";
  if (c === "Culture") return "bg-accent/20 text-accent-foreground";
  if (c === "Nature") return "bg-success/15 text-success";
  if (c === "Nightlife") return "bg-destructive/15 text-destructive";
  return "bg-secondary/15 text-secondary-foreground";
};
