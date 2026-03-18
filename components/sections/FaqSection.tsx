import { Component } from "@/components/accordion-01";

export function FaqSection() {
  return (
    <section id="faq" className="w-full bg-white py-24 px-6 md:px-12">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-start gap-4">
        <span className="text-sm font-bold tracking-widest text-[#4a7c59] uppercase">FAQ</span>
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#1a1814]">Frequently Asked Questions</h2>
        <p className="text-[#a09a90] text-lg max-w-2xl mt-4">
          Essential travel information to help you plan a smooth Meghalaya trip.
        </p>
      </div>

      <div className="mx-auto mt-12 w-full max-w-7xl">
        <Component />
      </div>
    </section>
  );
}