import { HeroSection } from "@/components/sections/HeroSection"
import { DestinationsSection } from "@/components/sections/DestinationsSection"
import { CultureSection } from "@/components/sections/CultureSection"
import { ActivitiesSection } from "@/components/sections/ActivitiesSection"
import { BestTimeSection } from "@/components/sections/BestTimeSection"
import { GallerySection } from "@/components/sections/GallerySection"
import { PackagesSection } from "@/components/sections/PackagesSection"
import { TestimonialsSection } from "@/components/sections/TestimonialsSection"
import { FaqSection } from "@/components/sections/FaqSection"
import { BlogSection } from "@/components/sections/BlogSection"
import { MapSection } from "@/components/sections/MapSection"
import { FooterSection } from "@/components/sections/FooterSection"


export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <HeroSection />
      <DestinationsSection />
      <CultureSection />
      <ActivitiesSection />
      <BestTimeSection />
      <GallerySection />
      <PackagesSection />
      <TestimonialsSection />
      <FaqSection />
      <BlogSection />
      <MapSection />
      <FooterSection />
    </main>
  );
}
