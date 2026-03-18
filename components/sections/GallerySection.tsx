import StickyScrollGallery from "@/components/sticky-scroll";
import { getGalleryImages } from "@/lib/getGalleryImages";

export function GallerySection() {
  const images = getGalleryImages();

  return (
    <section id="gallery" className="bg-[#1a1814]">
      <StickyScrollGallery images={images} />
    </section>
  );
}