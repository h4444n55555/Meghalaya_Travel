"use client";

import { useEffect, useRef, useState } from "react";

export function MapSection() {
  const [isInteractive, setIsInteractive] = useState(false);
  const mapWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (!mapWrapRef.current?.contains(event.target as Node)) {
        setIsInteractive(false);
      }
    };

    window.addEventListener("click", handleOutsideClick);
    return () => {
      window.removeEventListener("click", handleOutsideClick);
    };
  }, []);

  return (
    <section id="map" className="bg-white py-20 px-6 md:px-12">
      <div className="mx-auto w-full max-w-7xl">
        <h2 className="mb-4 text-4xl font-bold">Find Your Way</h2>
        <p className="mb-12 text-gray-500">Explore Meghalaya's key destinations on the map.</p>
        <div ref={mapWrapRef} className="relative h-[500px] w-full overflow-hidden rounded-2xl" onClick={() => setIsInteractive(true)}>
          {!isInteractive && (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/20 text-sm font-semibold text-white">
              Click to interact with map
            </div>
          )}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d471480.8305323508!2d91.08615899999999!3d25.467059!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3750b59e16b1c9f7%3A0xb3ee0e4e0ff31a9d!2sMeghalaya!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            className={isInteractive ? "pointer-events-auto" : "pointer-events-none"}
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Meghalaya map"
          />
        </div>
      </div>
    </section>
  );
}