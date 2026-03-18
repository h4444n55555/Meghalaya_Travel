"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const sectionLinks = [
  { label: "Destinations", sectionId: "destinations" },
  { label: "Culture", sectionId: "culture" },
  { label: "Activities", sectionId: "activities" },
  { label: "Gallery", sectionId: "gallery" },
  { label: "Packages", sectionId: "packages" },
];

export function Navbar() {
  const [visible, setVisible] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  const getSectionHref = (sectionId: string) => {
    if (pathname === "/") {
      return `/#${sectionId}`;
    }
    return `/#${sectionId}`;
  };

  useEffect(() => {
    if (!isHomePage) {
      setVisible(true);
      return;
    }

    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, [isHomePage]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-black/5 bg-white/85 backdrop-blur-md transition-all duration-500 ${
        visible ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0"
      }`}
    >
      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="text-2xl font-semibold tracking-wide text-[#1a1814]"
          style={{ fontFamily: "var(--font-heading), serif" }}
        >
          Meghalaya
        </Link>

        <ul className="hidden items-center gap-6 lg:flex">
          {sectionLinks.map((link) => (
            <li key={link.sectionId}>
              <Link
                href={getSectionHref(link.sectionId)}
                className="text-sm font-medium text-[#1f2937] transition-colors hover:text-[#2d6a8a]"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Link
            href="/book"
            className="rounded-full bg-[#4a7c59] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#3f6b4c]"
          >
            Book Now
          </Link>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="flex items-center justify-center rounded-md p-2 text-[#1f2937] hover:bg-black/5 lg:hidden"
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-x-0 top-[65px] h-[calc(100vh-65px)] origin-top border-t border-black/5 bg-white/95 backdrop-blur-lg transition-all duration-300 lg:hidden ${
          isMobileMenuOpen ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0"
        }`}
      >
        <ul className="flex h-full flex-col p-6">
          {sectionLinks.map((link) => (
            <li key={link.sectionId} className="border-b border-black/5">
              <Link
                href={getSectionHref(link.sectionId)}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-4 text-lg font-medium text-[#1f2937] transition-colors hover:text-[#2d6a8a]"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
