"use client"

import { ExpandableCard } from "@/components/expandable-card"

export function BestTimeSection() {
  return (
    <section id="best-time" className="bg-[#f0f5f9] px-8 py-20">
      <h2 className="mb-4 text-4xl font-bold">Best Time to Visit</h2>
      <p className="mb-12 text-gray-500">Meghalaya is beautiful year-round - but each season offers something different.</p>
      <div className="flex flex-row gap-6 justify-center flex-wrap">
        <ExpandableCard
          title="Winter"
          description="October — February"
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&fit=crop"
        >
          <p>The best time to visit Meghalaya. Clear skies, cool temperatures and excellent trekking conditions.</p>
          <ul className="list-disc pl-4 space-y-2">
            <li>Clear skies and cool weather</li>
            <li>Best visibility for trekking</li>
            <li>Nongkrem festival in November</li>
            <li>Waterfalls still flowing strong</li>
            <li>Ideal for photography</li>
          </ul>
        </ExpandableCard>

        <ExpandableCard
          title="Monsoon"
          description="June — September"
          src="https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800&fit=crop"
        >
          <p>The most dramatic season. Cherrapunji receives the highest rainfall on Earth during these months.</p>
          <ul className="list-disc pl-4 space-y-2">
            <li>Waterfalls at absolute peak</li>
            <li>Lush green landscapes</li>
            <li>Cherrapunji at maximum rainfall</li>
            <li>Most dramatic scenery</li>
            <li>Best photography season</li>
          </ul>
        </ExpandableCard>

        <ExpandableCard
          title="Summer"
          description="March — May"
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&fit=crop"
        >
          <p>Fewer crowds and warmer days. Great for exploring villages and caves without the rush.</p>
          <ul className="list-disc pl-4 space-y-2">
            <li>Fewer tourists, more peaceful</li>
            <li>Warm and comfortable days</li>
            <li>Great for village stays</li>
            <li>Lower accommodation prices</li>
            <li>Good for caving and trekking</li>
          </ul>
        </ExpandableCard>
      </div>
    </section>
  )
}