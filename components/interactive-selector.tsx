"use client";

import React, { useEffect, useMemo, useState } from "react";
import { FaCampground, FaFire, FaHiking, FaHotTub, FaTint } from "react-icons/fa";

interface ActivityPlace {
  name: string;
  description: string;
}

interface ActivityOption {
  title: string;
  description: string;
  image: string;
  icon: React.ReactNode;
  places: ActivityPlace[];
}

const options: ActivityOption[] = [
  {
    title: "Trekking",
    description: "Trails through misty forests",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80",
    icon: <FaHiking size={24} className="text-white" />,
    places: [
      { name: "Cherrapunji", description: "Misty viewpoints and rainforest trails." },
      { name: "Living Root Bridges", description: "Iconic jungle trek to natural root bridges." },
      { name: "Mawlynnong", description: "Easy village walks with scenic surroundings." },
      { name: "David Scott Trail", description: "A classic route for nature + history." },
    ],
  },
  {
    title: "Caving",
    description: "Explore ancient limestone caves",
    image: "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=800&q=80",
    icon: <FaCampground size={24} className="text-white" />,
    places: [
      { name: "Mawsmai Cave", description: "Short, beginner-friendly cave experience." },
      { name: "Arwah Cave", description: "Fossils and dramatic limestone formations." },
      { name: "Siju Cave", description: "Longer cave systems for serious explorers." },
      { name: "Liat Prah", description: "Deep cave adventures with a guide." },
    ],
  },
  {
    title: "Kayaking",
    description: "Paddle the crystal Dawki river",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    icon: <FaTint size={24} className="text-white" />,
    places: [
      { name: "Dawki", description: "Calm stretches and clear-water paddling." },
      { name: "Umngot River", description: "Famous transparent river views on the water." },
      { name: "Shnongpdeng", description: "Adventure base for river activities." },
      { name: "Ranikor", description: "Quieter river routes with scenic banks." },
    ],
  },
  {
    title: "Village Stays",
    description: "Live with local Khasi families",
    image: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=800&q=80",
    icon: <FaHotTub size={24} className="text-white" />,
    places: [
      { name: "Mawlynnong", description: "Warm homestays in a spotless village." },
      { name: "Kongthong", description: "Unique culture and peaceful countryside." },
      { name: "Nongriat", description: "Stay near the root bridges for early treks." },
      { name: "Laitlum villages", description: "Hillside views and authentic local life." },
    ],
  },
  {
    title: "Waterfall Hiking",
    description: "Chase Nohkalikai and more",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=800&q=80",
    icon: <FaFire size={24} className="text-white" />,
    places: [
      { name: "Nohkalikai Falls", description: "Legendary plunge falls and viewpoints." },
      { name: "Wei Sawdong", description: "Short hike to turquoise tiered pools." },
      { name: "Krang Suri", description: "Blue waters and easy trails around the falls." },
      { name: "Dainthlen Falls", description: "Great monsoon views and folklore." },
    ],
  },
];

const InteractiveSelector = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [animatedOptions, setAnimatedOptions] = useState<number[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const activeOption = useMemo(() => options[activeIndex], [activeIndex]);

  const handleOptionClick = (index: number) => {
    if (index !== activeIndex) {
      setActiveIndex(index);
    }
  };

  useEffect(() => {
    const timers: number[] = [];

    options.forEach((_, i) => {
      const timer = window.setTimeout(() => {
        setAnimatedOptions((prev) => [...prev, i]);
      }, 180 * i);
      timers.push(timer);
    });

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  useEffect(() => {
    if (!isModalOpen) {
      document.body.style.overflow = "";
      return;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsModalOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isModalOpen]);

  useEffect(() => {
    const update = () => setIsMobile(window.innerWidth < 640);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <div className="relative bg-white px-4 py-16">
      <div className="mx-auto w-full max-w-6xl">
      <div className="mb-8 mt-4 w-full max-w-3xl text-left">
        <h2 className="animate-fadeInTop delay-300 mb-3 text-4xl font-extrabold tracking-tight text-black md:text-5xl">
          Escape in Style
        </h2>
        <p className="animate-fadeInTop delay-600 max-w-2xl text-lg font-medium text-black/70 md:text-xl">
          Discover luxurious camping experiences in nature’s most breathtaking spots.
        </p>
      </div>

      <div className="options relative flex h-[420px] w-full items-stretch overflow-hidden sm:overflow-hidden overflow-x-auto sm:overflow-x-hidden snap-x snap-mandatory sm:snap-none">
        {options.map((option, index) => {
          const isActive = activeIndex === index;
          return (
            <div
              key={option.title}
              className="option relative flex cursor-pointer flex-col justify-end overflow-hidden border-2 border-[#292929] bg-zinc-900 transition-all duration-700 ease-in-out snap-center"
              style={{
                backgroundImage: `url('${option.image}')`,
                backgroundSize: isActive ? "cover" : "cover",
                backgroundPosition: "center",
                backfaceVisibility: "hidden",
                opacity: animatedOptions.includes(index) ? 1 : 0,
                transform: animatedOptions.includes(index) ? "translateX(0)" : "translateX(-60px)",
                minWidth: isMobile ? "110px" : "70px",
                borderColor: isActive ? "#fff" : "#292929",
                boxShadow: isActive ? "0 20px 60px rgba(0,0,0,0.50)" : "0 10px 30px rgba(0,0,0,0.30)",
                flex: isMobile ? "0 0 75%" : isActive ? "8 1 0%" : "1 1 0%",
                zIndex: isActive ? 10 : 1,
                willChange: "flex-grow, box-shadow, background-size, background-position",
              }}
              onClick={() => handleOptionClick(index)}
            >
              <div
                className="shadow pointer-events-none absolute inset-x-0 transition-all duration-700 ease-in-out"
                style={{
                  bottom: isActive ? "0" : "-40px",
                  height: "180px",
                  boxShadow: isActive
                    ? "inset 0 -140px 120px -110px #000, inset 0 -120px 120px -70px #000"
                    : "inset 0 -120px 0px -120px #000, inset 0 -120px 0px -80px #000",
                }}
              />

              <div className="label absolute inset-x-0 bottom-5 z-10 flex w-full items-end justify-start gap-3 px-4">
                <div className="icon flex h-[44px] w-[44px] flex-shrink-0 items-center justify-center rounded-full border-2 border-[#444] bg-[rgba(32,32,32,0.85)] backdrop-blur-[10px] shadow-[0_1px_4px_rgba(0,0,0,0.18)]">
                  {option.icon}
                </div>
                <div className="info relative text-white">
                  <div
                    className="main text-lg font-bold transition-all duration-700 ease-in-out"
                    style={{
                      opacity: isActive ? 1 : 0,
                      transform: isActive ? "translateX(0)" : "translateX(25px)",
                    }}
                  >
                    {option.title}
                  </div>
                  <div
                    className="sub text-base text-gray-300 transition-all duration-700 ease-in-out"
                    style={{
                      opacity: isActive ? 1 : 0,
                      transform: isActive ? "translateX(0)" : "translateX(25px)",
                    }}
                  >
                    {option.description}
                  </div>
                  {isActive && (
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        setIsModalOpen(true);
                      }}
                      className="mt-3 rounded-full bg-[#4a7c59] px-4 py-2 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#3c6649]"
                    >
                      Explore
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-4 text-sm text-black/60 sm:hidden">
        Swipe to explore activities <span aria-hidden>→</span>
      </p>
      </div>

      {isModalOpen && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/40 p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#4a7c59]">Explore</p>
                <h3 className="text-2xl font-semibold text-[#1a1814]">{activeOption.title} in Meghalaya</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="rounded-full border border-gray-200 px-3 py-1 text-sm text-gray-600 hover:bg-gray-100"
                aria-label="Close places list"
              >
                Close
              </button>
            </div>
            <ul className="space-y-4">
              {activeOption.places.map((place) => (
                <li key={place.name} className="text-[#1f2937]">
                  <p className="font-semibold">{place.name}</p>
                  <p className="mt-1 text-sm text-black/70">{place.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeInFromTop {
          0% {
            opacity: 0;
            transform: translateY(-20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeInTop {
          opacity: 0;
          transform: translateY(-20px);
          animation: fadeInFromTop 0.8s ease-in-out forwards;
        }

        .delay-300 {
          animation-delay: 0.3s;
        }

        .delay-600 {
          animation-delay: 0.6s;
        }
      `}</style>
    </div>
  );
};

export default InteractiveSelector;