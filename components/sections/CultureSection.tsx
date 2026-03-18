"use client"

import ElegantCarousel from "@/components/elegant-carousel"

const slides = [
  {
    title: 'Khasi People',
    subtitle: 'Matrilineal Society',
    description: 'The Khasi tribe follows a unique matrilineal system where lineage and property pass through the mother. One of the few such societies remaining in the world.',
    accent: '#4a7c59',
    imageUrl: 'https://images.unsplash.com/photo-1528164344705-47542687000d?w=900&h=1200&fit=crop&q=80',
  },
  {
    title: 'Nongkrem Festival',
    subtitle: 'Khasi Harvest Dance',
    description: 'A five day harvest festival celebrated with traditional dance, music and offerings. A deeply spiritual and vibrant celebration of the Khasi people.',
    accent: '#c4703a',
    imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&h=1200&fit=crop&q=80',
  },
  {
    title: 'Wangala Festival',
    subtitle: 'Garo Hundred Drums',
    description: 'The Garo tribe celebrates Wangala as a post harvest thanksgiving. Known as the festival of a hundred drums with energetic dancing and traditional music.',
    accent: '#8B6914',
    imageUrl: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=900&h=1200&fit=crop&q=80',
  },
  {
    title: 'Living Root Bridges',
    subtitle: 'Bamboo Craft & Nature',
    description: 'Meghalaya artisans weave living root bridges from rubber tree roots over decades. These bio-engineered marvels grow stronger with every passing year.',
    accent: '#4a7c59',
    imageUrl: 'https://images.unsplash.com/photo-1534113414509-0eec2bfb493f?w=900&h=1200&fit=crop&q=80',
  },
]

export function CultureSection() {
  return (
    <section id="culture" className="bg-[#f4f8f5]">
      <ElegantCarousel />
    </section>
  );
}