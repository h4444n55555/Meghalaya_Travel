import { Compass, Landmark, MapPin, Mountain, Tent } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

type Destination = {
  name: string;
  overview: string;
  highlights: string[];
  thingsToDo: string[];
  distance: string;
  transportInfo: string;
  bestTime: string[];
  stayOptions: {
    premium: string;
    midRange: string;
    budget: string;
  };
  nearby: string[];
  heroImage: string;
  gallery: string[];
};

const destinationData: Record<string, Destination> = {
  shillong: {
    name: "Shillong",
    overview:
      "Capital of Meghalaya, known as Scotland of the East. Rolling hills, waterfalls, vibrant music scene and colonial architecture.",
    highlights: ["Shillong Peak", "Ward's Lake", "Don Bosco Museum", "Police Bazar", "Elephant Falls"],
    thingsToDo: [
      "Visit Shillong Peak for panoramic views.",
      "Explore Ward's Lake and surrounding gardens.",
      "Shop and eat at Police Bazar.",
      "See Elephant Falls and nearby viewpoints.",
      "Visit Don Bosco Museum for Northeast culture.",
    ],
    distance: "100km, 3 hours by road from Guwahati",
    transportInfo: "Best reached by taxi, shared cab, or private transfer via NH6.",
    bestTime: ["October to March"],
    stayOptions: {
      premium: "Hotel Polo Towers",
      midRange: "Ri Kynmaw",
      budget: "zostel Shillong",
    },
    nearby: ["cherrapunji", "mawlynnong", "dawki"],
    heroImage: "/destinations/shillong.png",
    gallery: ["/destinations/shillong.png"],
  },
  cherrapunji: {
    name: "Cherrapunji",
    overview:
      "One of the wettest places on Earth. Home to thundering waterfalls, living root bridges and dramatic gorges.",
    highlights: [
      "Nohkalikai Falls",
      "Double Decker Root Bridge",
      "Mawsmai Cave",
      "Seven Sisters Falls",
      "Eco Park",
    ],
    thingsToDo: [
      "Trek to living root bridges.",
      "Hike to Nohkalikai Falls.",
      "Explore Mawsmai Cave formations.",
      "Visit Seven Sisters Falls viewpoint.",
    ],
    distance: "54km, 2 hours by road from Shillong",
    transportInfo: "Hire a cab from Shillong for flexible stops across viewpoints and caves.",
    bestTime: ["June to September for waterfalls", "October to February for clear skies"],
    stayOptions: {
      premium: "Cherrapunjee Holiday Resort",
      midRange: "Kutmadan Resort",
      budget: "Tourist Lodge",
    },
    nearby: ["shillong", "mawlynnong", "dawki"],
    heroImage: "/destinations/cherrapunji.jpg",
    gallery: ["/destinations/cherrapunji.jpg"],
  },
  dawki: {
    name: "Dawki",
    overview:
      "A small town on the Bangladesh border with the crystal clear Umngot River. Boats appear to float in mid-air above the transparent water.",
    highlights: [
      "Umngot River",
      "Dawki Bridge",
      "Bangladesh Border",
      "Shnongpdeng village",
      "Camping by the river",
    ],
    thingsToDo: [
      "Boating on Umngot River.",
      "Try snorkeling in clear sections.",
      "Camp at Shnongpdeng.",
      "Visit the suspension bridge.",
      "Explore the Bangladesh border viewpoint.",
    ],
    distance: "82km, 3 hours by road from Shillong",
    transportInfo: "Shared cabs and private vehicles are the easiest options; roads are hilly but scenic.",
    bestTime: ["October to April", "Avoid monsoon as river gets muddy"],
    stayOptions: {
      premium: "Shnongpdeng Camping",
      midRange: "River View Guesthouse",
      budget: "Dawki Rest House",
    },
    nearby: ["mawlynnong", "cherrapunji", "shillong"],
    heroImage: "/destinations/dawki.jpg",
    gallery: ["/destinations/dawki.jpg"],
  },
  mawlynnong: {
    name: "Mawlynnong",
    overview:
      "Asia's cleanest village. A pristine Khasi village where cleanliness is a way of life passed down through generations.",
    highlights: [
      "Living Root Bridge",
      "Sky Walk",
      "Balancing Rock",
      "Village Trail",
      "Bangladesh viewpoint",
    ],
    thingsToDo: [
      "Walk the village trail.",
      "Climb the Sky Walk bamboo viewpoint.",
      "Visit the living root bridge.",
      "See the balancing rock.",
      "Interact with local Khasi families.",
    ],
    distance: "90km, 3 hours by road from Shillong",
    transportInfo: "Most travelers hire a day cab from Shillong, often combined with Dawki.",
    bestTime: ["October to May"],
    stayOptions: {
      premium: "Mawlynnong Homestay",
      midRange: "Village Resort",
      budget: "Community Guesthouse",
    },
    nearby: ["dawki", "cherrapunji", "shillong"],
    heroImage: "/destinations/mawlynnong.jpg",
    gallery: ["/destinations/mawlynnong.jpg"],
  },
  nohkalikai: {
    name: "Nohkalikai Falls",
    overview:
      "India's tallest plunge waterfall at 340 metres. The falls drop into a stunning turquoise green pool surrounded by dense forest.",
    highlights: [
      "Main viewpoint",
      "Valley trek",
      "Eco Park",
      "Rainbow during monsoon",
      "Limestone caves nearby",
    ],
    thingsToDo: [
      "Watch the falls from the main viewpoint.",
      "Trek down to the base.",
      "Visit nearby Eco Park.",
      "Explore Mawsmai Cave.",
    ],
    distance: "60km via Cherrapunji from Shillong",
    transportInfo: "Plan a day trip by cab with Cherrapunji viewpoints and cave stops.",
    bestTime: ["Monsoon for full flow", "October for clear views"],
    stayOptions: {
      premium: "Cherrapunjee Holiday Resort",
      midRange: "Kutmadan Resort",
      budget: "Tourist Lodge",
    },
    nearby: ["cherrapunji", "shillong", "mawlynnong"],
    heroImage: "/destinations/nohkalikai.png",
    gallery: ["/destinations/nohkalikai.png"],
  },
};

const highlightIcons = [MapPin, Mountain, Landmark, Compass, Tent];

export async function generateStaticParams() {
  return Object.keys(destinationData).map((slug) => ({ slug }));
}

export default async function DestinationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const destination = destinationData[slug];

  if (!destination) {
    notFound();
  }

  const nearby = destination.nearby
    .map((nearbySlug) => ({ slug: nearbySlug, data: destinationData[nearbySlug] }))
    .filter((item) => Boolean(item.data));

  return (
    <main className="bg-white font-[family-name:var(--font-body)] text-[#1f2937]">
      <section className="relative h-[72vh] min-h-[460px] w-full">
        <Image
          src={destination.heroImage}
          alt={destination.name}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 mx-auto flex w-full max-w-7xl items-end px-6 pb-14 md:px-12">
          <h1 className="font-[family-name:var(--font-heading)] text-5xl text-white sm:text-6xl md:text-7xl">
            {destination.name}
          </h1>
        </div>
      </section>

      <section className="bg-white px-6 py-16 md:px-12">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#4a7c59]">Overview</p>
          <h2 className="mt-2 font-[family-name:var(--font-heading)] text-4xl text-[#1a1814]">About {destination.name}</h2>
          <p className="mt-5 max-w-4xl text-lg leading-relaxed">{destination.overview}</p>
        </div>
      </section>

      <section className="bg-[#f4f8f5] px-6 py-16 md:px-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-[family-name:var(--font-heading)] text-4xl text-[#1a1814]">Highlights</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {destination.highlights.map((highlight, index) => {
              const Icon = highlightIcons[index % highlightIcons.length];
              return (
                <article key={highlight} className="rounded-2xl border border-[#dbe8df] bg-white p-5">
                  <Icon className="h-6 w-6 text-[#4a7c59]" />
                  <p className="mt-3 font-medium text-[#1a1814]">{highlight}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-16 md:px-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-[family-name:var(--font-heading)] text-4xl text-[#1a1814]">Things To Do</h2>
          <ol className="mt-8 grid gap-4">
            {destination.thingsToDo.map((item, index) => (
              <li key={item} className="rounded-xl border border-gray-200 bg-[#f9fbfa] p-4">
                <p className="text-sm font-semibold text-[#2d6a8a]">{String(index + 1).padStart(2, "0")}</p>
                <p className="mt-1 text-base">{item}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#f0f5f9] px-6 py-16 md:px-12">
        <div className="mx-auto max-w-7xl rounded-2xl border border-[#d8e5ef] bg-white p-6 md:p-8">
          <h2 className="font-[family-name:var(--font-heading)] text-4xl text-[#1a1814]">How To Get There</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#4a7c59]">Distance</p>
              <p className="mt-2 text-base">{destination.distance}</p>
            </div>
            <div className="md:col-span-2">
              <p className="text-xs font-bold uppercase tracking-widest text-[#4a7c59]">Transport</p>
              <p className="mt-2 text-base">{destination.transportInfo}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-16 md:px-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-[family-name:var(--font-heading)] text-4xl text-[#1a1814]">Best Time To Visit</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {destination.bestTime.map((tag) => (
              <span key={tag} className="rounded-full bg-[#4a7c59] px-4 py-2 text-sm font-medium text-white">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f4f8f5] px-6 py-16 md:px-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-[family-name:var(--font-heading)] text-4xl text-[#1a1814]">Where To Stay</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <article className="rounded-2xl border border-[#dbe8df] bg-white p-5">
              <p className="text-xs font-bold uppercase tracking-widest text-[#4a7c59]">Budget</p>
              <h3 className="mt-2 font-[family-name:var(--font-heading)] text-2xl text-[#1a1814]">{destination.stayOptions.budget}</h3>
            </article>
            <article className="rounded-2xl border border-[#dbe8df] bg-white p-5">
              <p className="text-xs font-bold uppercase tracking-widest text-[#2d6a8a]">Mid-range</p>
              <h3 className="mt-2 font-[family-name:var(--font-heading)] text-2xl text-[#1a1814]">{destination.stayOptions.midRange}</h3>
            </article>
            <article className="rounded-2xl border border-[#dbe8df] bg-white p-5">
              <p className="text-xs font-bold uppercase tracking-widest text-[#4a7c59]">Premium</p>
              <h3 className="mt-2 font-[family-name:var(--font-heading)] text-2xl text-[#1a1814]">{destination.stayOptions.premium}</h3>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-16 md:px-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-[family-name:var(--font-heading)] text-4xl text-[#1a1814]">Photo Gallery</h2>
          <div className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
            {destination.gallery.map((image, index) => (
              <div key={`${destination.name}-${index}`} className="mb-4 break-inside-avoid">
                <Image
                  src={image}
                  alt={`${destination.name} gallery ${index + 1}`}
                  width={1200}
                  height={800}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="w-full rounded-2xl object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f0f5f9] px-6 py-16 md:px-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-[family-name:var(--font-heading)] text-4xl text-[#1a1814]">Nearby Destinations</h2>
          <div className="mt-8 grid gap-4">
            {nearby.map((item) => (
              <Link
                key={item.slug}
                href={`/destinations/${item.slug}`}
                className="flex items-center justify-between rounded-2xl border border-[#d8e5ef] bg-white px-5 py-4 transition-colors hover:bg-[#eef4f8]"
              >
                <span className="font-[family-name:var(--font-heading)] text-2xl text-[#1a1814]">{item.data.name}</span>
                <span className="text-sm font-medium text-[#2d6a8a]">View destination</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#1a1814] px-6 py-16 md:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#4a7c59]">Ready to go</p>
            <h2 className="mt-2 font-[family-name:var(--font-heading)] text-4xl text-white">
              Plan your trip to {destination.name}
            </h2>
          </div>
          <Link href="/book" className="rounded-full bg-[#4a7c59] px-6 py-3 text-sm font-semibold text-white hover:bg-[#3f6b4c]">
            Book Now
          </Link>
        </div>
      </section>
    </main>
  );
}
