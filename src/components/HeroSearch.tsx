"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { CITIES, VENDOR_CATEGORIES } from "@/lib/constants";
import type { VendorCategory } from "@/generated/prisma/enums";

const TABS: VendorCategory[] = ["TAILOR", "MAKEUP_ARTIST"];

export function HeroSearch() {
  const router = useRouter();
  const [category, setCategory] = useState<VendorCategory>("TAILOR");
  const [city, setCity] = useState("");
  const [specialty, setSpecialty] = useState("");

  const config = VENDOR_CATEGORIES[category];

  function selectCategory(next: VendorCategory) {
    setCategory(next);
    setSpecialty(""); // specialties differ per category
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (city) params.set("city", city);
    if (specialty) params.set("specialty", specialty);
    router.push(`/${config.slug}${params.toString() ? `?${params}` : ""}`);
  }

  return (
    <div className="fade surface-card p-3 sm:p-4" style={{ animationDelay: "400ms" }}>
      <div className="mb-3 flex gap-2">
        {TABS.map((c) => {
          const active = c === category;
          return (
            <button
              key={c}
              type="button"
              onClick={() => selectCategory(c)}
              className={`pill ${active ? "pill-active" : ""}`}
            >
              {VENDOR_CATEGORIES[c].label}
            </button>
          );
        })}
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 sm:flex-row sm:items-stretch"
      >
        <label className="flex flex-1 flex-col gap-1 rounded-lg border border-brass/70 bg-ivory px-4 py-2.5 text-left">
          <span className="text-[0.58rem] uppercase tracking-[0.26em] text-ink-soft">
            City
          </span>
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="bg-transparent font-body text-sm text-ink outline-none"
          >
            <option value="">Any city</option>
            {CITIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-1 flex-col gap-1 rounded-lg border border-brass/70 bg-ivory px-4 py-2.5 text-left">
          <span className="text-[0.58rem] uppercase tracking-[0.26em] text-ink-soft">
            Looking for
          </span>
          <select
            value={specialty}
            onChange={(e) => setSpecialty(e.target.value)}
            className="bg-transparent font-body text-sm text-ink outline-none"
          >
            <option value="">Any specialty</option>
            {config.specialties.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>

        <button type="submit" className="btn btn-primary sm:px-9">
          {config.searchCta}
        </button>
      </form>
    </div>
  );
}
