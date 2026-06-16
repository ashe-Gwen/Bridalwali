"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import { CITIES, VENDOR_CATEGORIES } from "@/lib/constants";
import type { VendorCategory } from "@/generated/prisma/enums";

export function VendorFilters({ category }: { category: VendorCategory }) {
  const router = useRouter();
  const params = useSearchParams();
  const config = VENDOR_CATEGORIES[category];
  const base = `/${config.slug}`;
  const activeCity = params.get("city") ?? "";
  const activeSpecialty = params.get("specialty") ?? "";

  const setParam = useCallback(
    (key: string, value: string) => {
      const next = new URLSearchParams(params.toString());
      if (value) next.set(key, value);
      else next.delete(key);
      router.push(`${base}${next.toString() ? `?${next}` : ""}`, {
        scroll: false,
      });
    },
    [params, router, base],
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="flex items-center gap-3">
          <span className="eyebrow whitespace-nowrap">City</span>
          <select
            value={activeCity}
            onChange={(e) => setParam("city", e.target.value)}
            className="rounded-full border border-brass bg-ivory px-5 py-2.5 font-body text-sm text-ink outline-none focus:border-ink"
          >
            <option value="">All cities</option>
            {CITIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        {(activeCity || activeSpecialty) && (
          <button
            type="button"
            onClick={() => router.push(base, { scroll: false })}
            className="self-start text-[0.7rem] font-medium uppercase tracking-[0.2em] text-ink-soft underline-offset-4 hover:text-ink hover:underline"
          >
            Clear filters
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setParam("specialty", "")}
          className={chip(activeSpecialty === "")}
        >
          All specialties
        </button>
        {config.specialties.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setParam("specialty", s)}
            className={chip(activeSpecialty === s)}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}

function chip(active: boolean) {
  return `pill ${active ? "pill-active" : ""}`;
}
