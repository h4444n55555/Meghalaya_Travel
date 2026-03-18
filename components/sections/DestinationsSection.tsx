import { Gallery4 } from "@/components/gallery4"

const destinations = [
  {
    id: "shillong",
    title: "Shillong",
    description: "The Scotland of the East — rolling hills, waterfalls, and a vibrant music scene.",
    href: "/destinations/shillong",
    image: "/destinations/shillong.png",
  },
  {
    id: "cherrapunji",
    title: "Cherrapunji",
    description: "One of the wettest places on Earth, home to thundering waterfalls and living root bridges.",
    href: "/destinations/cherrapunji",
    image: "/destinations/cherrapunji.jpg",
  },
  {
    id: "dawki",
    title: "Dawki",
    description: "Crystal clear river so transparent boats appear to float in mid-air.",
    href: "/destinations/dawki",
    image: "/destinations/dawki.jpg",
  },
  {
    id: "mawlynnong",
    title: "Mawlynnong",
    description: "Asia's cleanest village — a living example of community and nature in harmony.",
    href: "/destinations/mawlynnong",
    image: "/destinations/mawlynnong.jpg",
  },
  {
    id: "nohkalikai",
    title: "Nohkalikai Falls",
    description: "India's tallest plunge waterfall dropping 340 metres into a stunning green pool.",
    href: "/destinations/nohkalikai",
    image: "/destinations/nohkalikai.png",
  },
]

export function DestinationsSection() {
  return (
    <section id="destinations" className="bg-white">
      <Gallery4
        title="Destinations"
        description="Explore the most breathtaking places Meghalaya has to offer."
        items={destinations}
      />
    </section>
  );
}