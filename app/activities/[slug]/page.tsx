import { Backpack, Calendar, Gauge, MapPin, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

type Spot = {
  name: string;
  description: string;
  image: string;
};

type Activity = {
  name: string;
  description: string;
  bestSpots: Spot[];
  difficulty: string;
  bestSeason: string;
  carry: string[];
  relatedDestinations: string[];
  heroImage: string;
};

const activityData: Record<string, Activity> = {
  trekking: {
    name: "Trekking",
    description:
      "Meghalaya has some of the most rewarding treks in Northeast India. Dense forests, living root bridges, waterfalls and remote villages await on every trail.",
    bestSpots: [
      {
        name: "Double Decker Root Bridge Trek (Cherrapunji)",
        description: "A famous rainforest trail with stone paths, hanging bridges, and iconic root bridge crossings.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&fit=crop",
      },
      {
        name: "David Scott Trail (Shillong)",
        description: "Historic trail with gentle slopes, streams, and rolling grasslands.",
        image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200&fit=crop",
      },
      {
        name: "Laitlum Canyon Trek",
        description: "Ridge-side trek with dramatic valley drops and panoramic viewpoints.",
        image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=1200&fit=crop",
      },
      {
        name: "Tyrna to Nongriat village",
        description: "Stepped descent through lush landscapes into a scenic river valley.",
        image: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=1200&fit=crop",
      },
    ],
    difficulty: "Moderate to Hard",
    bestSeason: "October to March",
    carry: ["Trek shoes", "Raincoat", "Water", "Energy bars", "First aid"],
    relatedDestinations: ["cherrapunji", "shillong", "mawlynnong"],
    heroImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&fit=crop",
  },
  caving: {
    name: "Caving",
    description:
      "Meghalaya has the longest cave systems in the Indian subcontinent. From beginner-friendly tourist caves to extreme expedition caves for experienced spelunkers.",
    bestSpots: [
      {
        name: "Mawsmai Cave (beginner)",
        description: "Well-known limestone cave with easy sections and dramatic formations.",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&fit=crop",
      },
      {
        name: "Krem Liat Prah (longest in India)",
        description: "A vast cave system suited for advanced cavers and guided expeditions.",
        image: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=1200&fit=crop",
      },
      {
        name: "Siju Cave (bat cave)",
        description: "Classic cave route known for deep chambers and bat colonies.",
        image: "https://images.unsplash.com/photo-1493244040629-496f6d136cc3?w=1200&fit=crop",
      },
      {
        name: "Arwah Cave (fossil cave)",
        description: "An educational cave stop featuring visible fossil impressions.",
        image: "https://images.unsplash.com/photo-1473773508845-188df298d2d1?w=1200&fit=crop",
      },
    ],
    difficulty: "Easy to Expert",
    bestSeason: "October to May, avoid monsoon",
    carry: ["Headlamp", "Sturdy shoes", "Change of clothes", "Waterproof bag"],
    relatedDestinations: ["cherrapunji", "nohkalikai", "shillong"],
    heroImage: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&fit=crop",
  },
  kayaking: {
    name: "Kayaking",
    description:
      "The crystal clear rivers of Meghalaya offer some of India's most unique kayaking experiences. The Umngot river at Dawki is world famous for its transparent waters.",
    bestSpots: [
      {
        name: "Dawki Umngot River",
        description: "Calm crystal water and stunning visibility for beginner-friendly paddling.",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&fit=crop",
      },
      {
        name: "Shnongpdeng River",
        description: "Popular base for kayaking, cliff jumps, and riverside camps.",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&fit=crop",
      },
      {
        name: "Kynshi River",
        description: "A quieter route with wider bends and gentle sections.",
        image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200&fit=crop",
      },
      {
        name: "Umiam Lake",
        description: "Broad water body ideal for scenic paddling and sunrise sessions.",
        image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=1200&fit=crop",
      },
    ],
    difficulty: "Beginner to Intermediate",
    bestSeason: "October to April",
    carry: ["Swimwear", "Sunscreen", "Waterproof bag", "Sandals"],
    relatedDestinations: ["dawki", "shillong", "mawlynnong"],
    heroImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&fit=crop",
  },
  "village-stays": {
    name: "Village Stays",
    description:
      "Staying in a Meghalaya village is one of the most authentic travel experiences in India. Warm Khasi hospitality, home cooked food and a window into a matrilineal society.",
    bestSpots: [
      {
        name: "Mawlynnong",
        description: "Known for cleanliness, eco-friendly practices, and welcoming homestays.",
        image: "https://images.unsplash.com/photo-1446329813274-7c9036bd9a1f?w=1200&fit=crop",
      },
      {
        name: "Tyrna",
        description: "A scenic village often used as a base for Nongriat trail exploration.",
        image: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=1200&fit=crop",
      },
      {
        name: "Kongthong (whistling village)",
        description: "Unique cultural village known for melodic tune-based naming traditions.",
        image: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=1200&fit=crop",
      },
      {
        name: "Riwai",
        description: "Quiet village near root bridges, ideal for slow immersive stays.",
        image: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=1200&fit=crop",
      },
    ],
    difficulty: "Easy",
    bestSeason: "Year round",
    carry: ["Light luggage", "Cash (no ATMs)", "Respectful clothing", "Gifts for hosts"],
    relatedDestinations: ["mawlynnong", "cherrapunji", "dawki"],
    heroImage: "https://images.unsplash.com/photo-1446329813274-7c9036bd9a1f?w=1920&fit=crop",
  },
  "waterfall-hiking": {
    name: "Waterfall Hiking",
    description:
      "With over 1000 waterfalls, Meghalaya is a waterfall lover's paradise. From India's tallest plunge falls to hidden jungle cascades only locals know about.",
    bestSpots: [
      {
        name: "Nohkalikai Falls",
        description: "Tall plunge waterfall with sweeping viewpoints and valley mist.",
        image: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=1200&fit=crop",
      },
      {
        name: "Seven Sisters Falls",
        description: "Wide cliff-side cascade best seen during heavy monsoon flow.",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&fit=crop",
      },
      {
        name: "Elephant Falls",
        description: "Popular stepped waterfall with easy access near Shillong.",
        image: "https://images.unsplash.com/photo-1493244040629-496f6d136cc3?w=1200&fit=crop",
      },
      {
        name: "Wei Sawdong",
        description: "Hidden multi-tier waterfall reached through a scenic short trek.",
        image: "https://images.unsplash.com/photo-1473773508845-188df298d2d1?w=1200&fit=crop",
      },
    ],
    difficulty: "Easy to Moderate",
    bestSeason: "Monsoon for maximum flow, October for safe hiking",
    carry: ["Waterproof shoes", "Raincoat", "Camera", "Trekking pole"],
    relatedDestinations: ["cherrapunji", "shillong", "nohkalikai"],
    heroImage: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=1920&fit=crop",
  },
};

const destinationNameMap: Record<string, string> = {
  shillong: "Shillong",
  cherrapunji: "Cherrapunji",
  mawlynnong: "Mawlynnong",
  dawki: "Dawki",
  nohkalikai: "Nohkalikai Falls",
};

export async function generateStaticParams() {
  return Object.keys(activityData).map((slug) => ({ slug }));
}

export default async function ActivityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const activity = activityData[slug];

  if (!activity) {
    notFound();
  }

  return (
    <main className="bg-white font-[family-name:var(--font-body)] text-[#1f2937]">
      <section className="relative h-[68vh] min-h-[420px] w-full">
        <img src={activity.heroImage} alt={activity.name} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 mx-auto flex w-full max-w-7xl items-end px-6 pb-14 md:px-12">
          <h1 className="font-[family-name:var(--font-heading)] text-5xl text-white sm:text-6xl md:text-7xl">
            {activity.name}
          </h1>
        </div>
      </section>

      <section className="bg-white px-6 py-16 md:px-12">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#4a7c59]">Overview</p>
          <h2 className="mt-2 font-[family-name:var(--font-heading)] text-4xl text-[#1a1814]">About {activity.name}</h2>
          <p className="mt-5 max-w-4xl text-lg leading-relaxed">{activity.description}</p>

          <div className="mt-8 grid gap-4 rounded-2xl border border-[#d8e5ef] bg-[#f0f5f9] p-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl bg-white px-4 py-3">
              <Gauge className="h-5 w-5 text-[#4a7c59]" />
              <p className="mt-2 text-xs font-bold uppercase tracking-widest text-[#4a7c59]">Difficulty</p>
              <p className="mt-1 text-sm">{activity.difficulty}</p>
            </div>
            <div className="rounded-xl bg-white px-4 py-3">
              <Calendar className="h-5 w-5 text-[#2d6a8a]" />
              <p className="mt-2 text-xs font-bold uppercase tracking-widest text-[#2d6a8a]">Best Season</p>
              <p className="mt-1 text-sm">{activity.bestSeason}</p>
            </div>
            <div className="rounded-xl bg-white px-4 py-3 sm:col-span-2">
              <MapPin className="h-5 w-5 text-[#4a7c59]" />
              <p className="mt-2 text-xs font-bold uppercase tracking-widest text-[#4a7c59]">Focus</p>
              <p className="mt-1 text-sm">Best routes, safety essentials, and local destination connections.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f4f8f5] px-6 py-16 md:px-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-[family-name:var(--font-heading)] text-4xl text-[#1a1814]">Best Spots</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {activity.bestSpots.map((spot) => (
              <article key={spot.name} className="overflow-hidden rounded-2xl border border-[#dbe8df] bg-white">
                <img src={spot.image} alt={spot.name} className="h-52 w-full object-cover" />
                <div className="p-5">
                  <h3 className="font-[family-name:var(--font-heading)] text-2xl text-[#1a1814]">{spot.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed">{spot.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-16 md:px-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-[family-name:var(--font-heading)] text-4xl text-[#1a1814]">What To Carry</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {activity.carry.map((item) => (
              <li key={item} className="flex items-center gap-3 rounded-xl border border-gray-200 bg-[#f9fbfa] px-4 py-3">
                <ShieldCheck className="h-5 w-5 text-[#4a7c59]" />
                <span className="text-sm">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#f0f5f9] px-6 py-16 md:px-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-[family-name:var(--font-heading)] text-4xl text-[#1a1814]">Related Destinations</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {activity.relatedDestinations.map((destinationSlug) => (
              <Link
                key={destinationSlug}
                href={`/destinations/${destinationSlug}`}
                className="rounded-2xl border border-[#d8e5ef] bg-white p-5 transition-colors hover:bg-[#eef4f8]"
              >
                <p className="text-xs font-bold uppercase tracking-widest text-[#2d6a8a]">Destination</p>
                <h3 className="mt-2 font-[family-name:var(--font-heading)] text-3xl text-[#1a1814]">
                  {destinationNameMap[destinationSlug]}
                </h3>
                <p className="mt-3 text-sm font-medium text-[#2d6a8a]">View details</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#1a1814] px-6 py-16 md:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#4a7c59]">Ready to experience Meghalaya</p>
            <h2 className="mt-2 font-[family-name:var(--font-heading)] text-4xl text-white">Book an activity package</h2>
          </div>
          <Link href="/book" className="inline-flex items-center gap-2 rounded-full bg-[#4a7c59] px-6 py-3 text-sm font-semibold text-white hover:bg-[#3f6b4c]">
            <Backpack className="h-4 w-4" />
            Book Now
          </Link>
        </div>
      </section>
    </main>
  );
}
