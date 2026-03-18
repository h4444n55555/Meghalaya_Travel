import ScrollExpandMedia from "@/components/scroll-expansion-hero";

export function HeroSection() {
  return (
    <section id="hero" className="bg-white" data-lenis-prevent>
      <ScrollExpandMedia
        mediaType="video"
        mediaSrc="https://me7aitdbxq.ufs.sh/f/2wsMIGDMQRdYuZ5R8ahEEZ4aQK56LizRdfBSqeDMsmUIrJN1"
        posterSrc="https://images.pexels.com/videos/5752729/space-earth-universe-cosmos-5752729.jpeg"
        bgImageSrc="/Hero_bg.jpg"
        title="Meghalaya Abode of Clouds"
        date="Northeast India"
        scrollToExpand="Scroll to explore"
        textBlend
      >
        <div className="text-left">
          <h2 className="text-6xl font-bold text-black">Welcome to Meghalaya</h2>
          <p className="text-4xl text-black">Northeast India's hidden paradise</p>
        </div>
      </ScrollExpandMedia>
    </section>
  );
}