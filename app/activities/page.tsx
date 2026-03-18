import Link from "next/link";

const activities = [
  {
    slug: "trekking",
    name: "Trekking",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&fit=crop",
  },
  {
    slug: "caving",
    name: "Caving",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&fit=crop",
  },
  {
    slug: "kayaking",
    name: "Kayaking",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&fit=crop",
  },
  {
    slug: "village-stays",
    name: "Village Stays",
    image: "https://images.unsplash.com/photo-1446329813274-7c9036bd9a1f?w=1200&fit=crop",
  },
  {
    slug: "waterfall-hiking",
    name: "Waterfall Hiking",
    image: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=1200&fit=crop",
  },
];

export default function ActivitiesIndexPage() {
  return (
    <main className="min-h-screen bg-white px-6 py-20 font-[family-name:var(--font-body)] md:px-12">
      <section className="mx-auto w-full max-w-7xl">
        <Link href="/" className="text-sm font-medium text-[#2d6a8a] hover:underline">
          Back to home
        </Link>
        <h1 className="mt-3 font-[family-name:var(--font-heading)] text-5xl text-[#1a1814]">Explore Meghalaya Activities</h1>
        <p className="mt-4 max-w-2xl text-lg text-gray-600">
          Choose your ideal way to explore Meghalaya with activity routes curated for all travel styles.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {activities.map((activity) => (
            <Link
              key={activity.slug}
              href={`/activities/${activity.slug}`}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-[#f9fbfa] transition-transform hover:-translate-y-1"
            >
              <img src={activity.image} alt={activity.name} className="h-56 w-full object-cover" />
              <div className="p-5">
                <h2 className="font-[family-name:var(--font-heading)] text-3xl text-[#1a1814]">{activity.name}</h2>
                <p className="mt-2 text-sm font-medium text-[#2d6a8a]">View activity</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}