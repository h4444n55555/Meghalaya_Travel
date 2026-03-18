"use client";

import { useEffect, useMemo, useState } from "react";
import { BillingCycle, PricingPlan, PricingTable } from "@/components/pricing-table";
import { useRouter } from "next/navigation";

const adventurePlans: PricingPlan[] = [
  {
    id: "weekend-adventure",
    name: "Weekend Rush",
    price: 12999,
    description: "A fast-paced 3 day adventure packed with Meghalaya's best outdoor experiences.",
    isRecommended: false,
    buttonText: "Book Now",
    features: [
      { id: "f1", name: "3 Days / 2 Nights", included: true },
      { id: "f2", name: "Living Root Bridge Trek", included: true },
      { id: "f3", name: "Mawsmai Cave Exploration", included: true },
      { id: "f4", name: "Kayaking on Dawki River", included: false },
      { id: "f5", name: "Local Expert Guide", included: true },
      { id: "f6", name: "All Meals Included", included: false },
      { id: "f7", name: "Private Transport", included: false },
    ],
  },
  {
    id: "classic-adventure",
    name: "Classic Explorer",
    price: 24999,
    description: "The perfect balance of adventure across Meghalaya's most iconic highlights.",
    isRecommended: true,
    buttonText: "Book Now",
    features: [
      { id: "f1", name: "5 Days / 4 Nights", included: true },
      { id: "f2", name: "Living Root Bridge Trek", included: true },
      { id: "f3", name: "Nohkalikai Falls Hike", included: true },
      { id: "f4", name: "Kayaking on Dawki River", included: true },
      { id: "f5", name: "Dedicated Adventure Guide", included: true },
      { id: "f6", name: "All Meals Included", included: true },
      { id: "f7", name: "Private Transport", included: false },
    ],
  },
  {
    id: "deep-adventure",
    name: "Deep Wilderness",
    price: 38999,
    description: "A full week of raw Meghalaya adventure for the serious explorer.",
    isRecommended: false,
    buttonText: "Book Now",
    features: [
      { id: "f1", name: "7 Days / 6 Nights", included: true },
      { id: "f2", name: "Multi-day Trek Routes", included: true },
      { id: "f3", name: "Remote Cave Expeditions", included: true },
      { id: "f4", name: "Kayaking on Dawki River", included: true },
      { id: "f5", name: "Expert Wilderness Guide", included: true },
      { id: "f6", name: "All Meals Included", included: true },
      { id: "f7", name: "Private Transport", included: true },
    ],
  },
];

const relaxedPlans: PricingPlan[] = [
  {
    id: "weekend-relaxed",
    name: "Weekend Retreat",
    price: 9999,
    description: "A slow, peaceful 3 day escape into Meghalaya's culture and countryside.",
    isRecommended: false,
    buttonText: "Book Now",
    features: [
      { id: "f1", name: "3 Days / 2 Nights", included: true },
      { id: "f2", name: "Mawlynnong Village Walk", included: true },
      { id: "f3", name: "Local Food Tour Shillong", included: true },
      { id: "f4", name: "Khasi Homestay Night", included: false },
      { id: "f5", name: "Cultural Guide", included: true },
      { id: "f6", name: "Breakfast Included", included: true },
      { id: "f7", name: "Private Transport", included: false },
    ],
  },
  {
    id: "classic-relaxed",
    name: "Classic Unwind",
    price: 18999,
    description: "Five days of culture, food, photography and village life at your own pace.",
    isRecommended: true,
    buttonText: "Book Now",
    features: [
      { id: "f1", name: "5 Days / 4 Nights", included: true },
      { id: "f2", name: "Khasi Village Homestay", included: true },
      { id: "f3", name: "Traditional Cuisine Workshop", included: true },
      { id: "f4", name: "Photography Walks", included: true },
      { id: "f5", name: "Dedicated Cultural Guide", included: true },
      { id: "f6", name: "All Meals Included", included: true },
      { id: "f7", name: "Private Transport", included: false },
    ],
  },
  {
    id: "deep-relaxed",
    name: "Slow Meghalaya",
    price: 29999,
    description: "A full week of immersive cultural experiences, food and unhurried exploration.",
    isRecommended: false,
    buttonText: "Book Now",
    features: [
      { id: "f1", name: "7 Days / 6 Nights", included: true },
      { id: "f2", name: "Multi-village Cultural Tour", included: true },
      { id: "f3", name: "Sacred Forest Walks", included: true },
      { id: "f4", name: "Local Music & Festival Visit", included: true },
      { id: "f5", name: "Dedicated Cultural Guide", included: true },
      { id: "f6", name: "All Meals Included", included: true },
      { id: "f7", name: "Private Transport", included: true },
    ],
  },
];

export function PackagesSection() {
  const [cycle, setCycle] = useState<BillingCycle>("monthly");
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
  const router = useRouter();

  const isRelaxed = cycle === "annually";
  const currentPlans = isRelaxed ? relaxedPlans : adventurePlans;
  const handlePlanSelect = (planId: string) => {
    setSelectedPlanId(planId);
    const plan = currentPlans.find((p) => p.id === planId);
    const packageLabel = plan
      ? `${plan.name} ${cycle === "annually" ? "Relaxed" : "Adventure"}`
      : "";
    router.push(`/book?package=${encodeURIComponent(packageLabel)}`);
  };

  return (
    <section id="packages" className="bg-white py-20 px-6 md:px-12">
      <div className="mx-auto w-full max-w-7xl">
        <h2 className="mb-2 text-4xl font-bold">Our Packages</h2>
        <p className="mb-4 text-gray-500">
          Choose between adventure-packed itineraries or slow, cultural escapes.
        </p>
        <PricingTable
          plans={currentPlans}
          billingCycle={cycle}
          onSelect={handlePlanSelect}
          onCycleChange={setCycle}
          cycleToggleLabel="Adventure / Relaxed"
          activePlanId={selectedPlanId || currentPlans[1].id}
        />
      </div>
    </section>
  );
}