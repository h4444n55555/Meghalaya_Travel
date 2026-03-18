const exploreLinks = [
  { label: "Destinations", href: "#destinations" },
  { label: "Activities", href: "#activities" },
  { label: "Culture", href: "#culture" },
  { label: "Gallery", href: "#gallery" },
];

const planLinks = [
  { label: "Packages", href: "#packages" },
  { label: "Best Time to Visit", href: "#best-time" },
  { label: "FAQ", href: "#faq" },
  { label: "Blog", href: "#blog" },
];

const contactLinks = [
  { label: "Book a Trip", href: "#packages" },
  { label: "WhatsApp Us", href: "https://wa.me/919876543210" },
  { label: "Email Us", href: "mailto:hello@meghalayatravel.com" },
  { label: "Instagram", href: "https://instagram.com/meghalayatravel" },
];

export function FooterSection() {
  return (
    <footer id="footer" className="bg-[#1a1814] px-6 sm:px-10 lg:px-16 py-14 sm:py-20 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 sm:mb-16 flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <h2 className="mb-4 text-4xl font-light">Meghalaya</h2>
            <p className="text-sm leading-relaxed text-white/50">
              Where the clouds come to rest. Explore the abode of clouds in Northeast India - one journey at a time.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 sm:gap-14 lg:gap-20">
            <div>
              <p className="mb-4 text-xs uppercase tracking-widest text-white/40">Explore</p>
              <ul className="space-y-3">
                {exploreLinks.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} className="text-sm text-white/60 transition-colors hover:text-white">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-4 text-xs uppercase tracking-widest text-white/40">Plan</p>
              <ul className="space-y-3">
                {planLinks.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} className="text-sm text-white/60 transition-colors hover:text-white">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-4 text-xs uppercase tracking-widest text-white/40">Contact</p>
              <ul className="space-y-3">
                {contactLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-sm text-white/60 transition-colors hover:text-white"
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mb-8 border-t border-white/10" />

        <div className="mb-10 sm:mb-12 grid grid-cols-2 gap-8 sm:flex sm:gap-12">
          {[
            { num: "500+", label: "Happy Travellers" },
            { num: "12+", label: "Curated Destinations" },
            { num: "4.9★", label: "Average Rating" },
            { num: "3+", label: "Years of Experience" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl font-semibold">{stat.num}</p>
              <p className="mt-1 text-xs text-white/40">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mb-8 border-t border-white/10" />

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/30">© 2025 Meghalaya Travel. All rights reserved.</p>
          <p className="text-xs text-white/30">Made with care for the abode of clouds.</p>
        </div>
      </div>
    </footer>
  );
}