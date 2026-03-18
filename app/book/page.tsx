"use client";

import { Mail, MessageCircle, Phone } from "lucide-react";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

const packageOptions = [
  "Weekend Rush Adventure",
  "Classic Explorer Adventure",
  "Deep Wilderness Adventure",
  "Weekend Retreat Relaxed",
  "Classic Unwind Relaxed",
  "Slow Meghalaya Relaxed",
  "Custom Package",
];

function BookPageInner() {
  const [submitted, setSubmitted] = useState(false);
  const searchParams = useSearchParams();
  const preselected = searchParams.get("package");
  const [packageInterest, setPackageInterest] = useState<string>(
    preselected && packageOptions.includes(preselected) ? preselected : packageOptions[0]!
  );

  useEffect(() => {
    if (!preselected) return;
    if (packageOptions.includes(preselected)) {
      setPackageInterest(preselected);
    }
  }, [preselected]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="font-[family-name:var(--font-body)] bg-white text-[#1f2937]">
      <section className="bg-[#1a1814] px-6 py-20 md:px-12">
        <div className="mx-auto w-full max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#4a7c59]">Booking</p>
          <h1 className="mt-2 font-[family-name:var(--font-heading)] text-5xl text-white md:text-6xl">
            Plan Your Meghalaya Journey
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-white/75">
            Tell us your travel preferences and our team will craft the right Meghalaya itinerary for you.
          </p>
        </div>
      </section>

      <section className="bg-white px-6 py-16 md:px-12">
        <div className="mx-auto grid w-full max-w-7xl gap-8 lg:grid-cols-[2fr_1fr]">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
            {submitted ? (
              <div className="rounded-xl border border-[#d5e7db] bg-[#f4f8f5] p-5 text-[#2f5a3f]">
                Thank you! We will get back to you within 24 hours.
              </div>
            ) : (
              <form className="grid gap-4" onSubmit={handleSubmit}>
                <label className="grid gap-1 text-sm">
                  Full Name
                  <input required type="text" className="rounded-lg border border-gray-300 px-3 py-2" />
                </label>

                <label className="grid gap-1 text-sm">
                  Email
                  <input required type="email" className="rounded-lg border border-gray-300 px-3 py-2" />
                </label>

                <label className="grid gap-1 text-sm">
                  Phone
                  <input required type="tel" className="rounded-lg border border-gray-300 px-3 py-2" />
                </label>

                <label className="grid gap-1 text-sm">
                  Number of Travellers
                  <select required className="rounded-lg border border-gray-300 px-3 py-2">
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3-5">3-5</option>
                    <option value="6-10">6-10</option>
                    <option value="10+">10+</option>
                  </select>
                </label>

                <label className="grid gap-1 text-sm">
                  Travel Date
                  <input required type="date" className="rounded-lg border border-gray-300 px-3 py-2" />
                </label>

                <label className="grid gap-1 text-sm">
                  Package Interest
                  <select
                    required
                    className="rounded-lg border border-gray-300 px-3 py-2"
                    value={packageInterest}
                    onChange={(e) => setPackageInterest(e.target.value)}
                  >
                    {packageOptions.map((pkg) => (
                      <option key={pkg} value={pkg}>
                        {pkg}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="grid gap-1 text-sm">
                  Special Requests
                  <textarea className="min-h-32 rounded-lg border border-gray-300 px-3 py-2" />
                </label>

                <button
                  type="submit"
                  className="mt-2 rounded-full bg-[#4a7c59] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#3f6b4c]"
                >
                  Submit Enquiry
                </button>
              </form>
            )}
          </div>

          <aside className="h-fit rounded-2xl border border-[#dbe8df] bg-[#f4f8f5] p-6 md:p-8">
            <h2 className="font-[family-name:var(--font-heading)] text-3xl text-[#1a1814]">Contact Info</h2>
            <ul className="mt-6 space-y-4">
              <li className="flex items-center gap-3 rounded-xl bg-white px-4 py-3">
                <MessageCircle className="h-5 w-5 text-[#4a7c59]" />
                <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="text-sm font-medium">
                  WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-3 rounded-xl bg-white px-4 py-3">
                <Mail className="h-5 w-5 text-[#4a7c59]" />
                <a href="mailto:hello@meghalayatravel.com" className="text-sm font-medium">
                  hello@meghalayatravel.com
                </a>
              </li>
              <li className="flex items-center gap-3 rounded-xl bg-white px-4 py-3">
                <Phone className="h-5 w-5 text-[#4a7c59]" />
                <a href="tel:+919876543210" className="text-sm font-medium">
                  +91 98765 43210
                </a>
              </li>
            </ul>
          </aside>
        </div>
      </section>
    </main>
  );
}

export default function BookPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <BookPageInner />
    </Suspense>
  );
}
