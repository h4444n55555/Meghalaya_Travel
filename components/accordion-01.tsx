"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";

const items = [
  {
    id: "1",
    title: "What is the best time to visit Meghalaya?",
    content:
      "October to April is usually the most comfortable time to visit, with clear skies, cooler weather, and easier road conditions. Monsoon season is also dramatic and beautiful if you want to see waterfalls at full force.",
  },
  {
    id: "2",
    title: "How do I get to Meghalaya?",
    content:
      "Most travellers arrive via Guwahati in Assam, which has the nearest major airport and railway station. From there, you can continue to Shillong by taxi, shared cab, or bus in a few hours.",
  },
  {
    id: "3",
    title: "Do I need any permits to visit Meghalaya?",
    content:
      "Indian travellers generally do not need a permit for Meghalaya. International visitors should carry valid identification and travel documents, and it is worth checking current entry rules before your trip.",
  },
  {
    id: "4",
    title: "What should I pack for Meghalaya?",
    content:
      "Pack light layers, a waterproof jacket, sturdy walking shoes, and an umbrella at any time of year. If you plan to trek or visit waterfalls, quick-dry clothing and a small daypack are useful.",
  },
  {
    id: "5",
    title: "Is Meghalaya safe for solo travellers?",
    content:
      "Meghalaya is generally considered safe for solo travellers, including solo women, especially in popular areas like Shillong, Cherrapunji, and Dawki. Standard travel precautions still apply, especially for late-night transport and remote routes.",
  },
  {
    id: "6",
    title: "What local food should I try in Meghalaya?",
    content:
      "Try Khasi dishes such as jadoh, dohneiiong, tungrymbai, and smoked meats, along with local rice preparations and chutneys. In Shillong, you will also find lively cafes and street food that mix local and contemporary flavors.",
  },
];

export const Component = () => {
  const [openItem, setOpenItem] = useState<string | null>(items[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenItem((current) => (current === id ? null : id));
  };

  return (
    <div
      className="
        w-full
        rounded-lg
        border border-gray-300
        bg-white/30
        shadow-lg shadow-black/20
        backdrop-blur-md
        transition-colors duration-500
        dark:border-gray-700 dark:bg-black/30 dark:shadow-white/10
      "
    >
      <div>
        {items.map(({ id, title, content }) => {
          const isOpen = openItem === id;

          return (
            <div
              key={id}
              className="last:border-b-0 border-t first:border-t-0 border-gray-300 dark:border-gray-700"
            >
              <button
                type="button"
                onClick={() => toggleItem(id)}
                aria-expanded={isOpen}
                className="
                  flex w-full cursor-pointer items-center justify-between bg-transparent
                  px-5 py-4 text-left text-base font-medium text-black transition-colors duration-300
                  hover:bg-black/5 focus:outline-none dark:text-white dark:hover:bg-white/10
                "
              >
                <span>{title}</span>

                <div className="relative h-4 w-4 flex-shrink-0">
                  <Plus
                    className={`absolute inset-0 text-black transition-opacity duration-300 dark:text-white ${
                      isOpen ? "opacity-0" : "opacity-100"
                    }`}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <Minus
                    className={`absolute inset-0 text-black transition-opacity duration-300 dark:text-white ${
                      isOpen ? "opacity-100" : "opacity-0"
                    }`}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </div>
              </button>

              <motion.div
                initial={false}
                animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                style={{ overflow: "hidden" }}
              >
                <div className="px-5 pb-5 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                  {content}
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
};