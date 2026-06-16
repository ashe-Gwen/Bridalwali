import { Suspense } from "react";
import Link from "next/link";
import { VendorFilters } from "@/components/VendorFilters";
import { VendorCard } from "@/components/VendorCard";
import { VENDOR_CATEGORIES } from "@/lib/constants";
import type { VendorView } from "@/lib/vendors";
import type { VendorCategory } from "@/generated/prisma/enums";

export function VendorListing({
  category,
  vendors,
  city,
  specialty,
}: {
  category: VendorCategory;
  vendors: VendorView[];
  city?: string;
  specialty?: string;
}) {
  const config = VENDOR_CATEGORIES[category];
  const base = `/${config.slug}`;
  const heading = city
    ? `Bridal ${config.label.toLowerCase()} in ${city}`
    : `All bridal ${config.label.toLowerCase()}`;
  const noun = vendors.length === 1 ? config.noun : config.nounPlural;

  return (
    <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
      <div className="flex flex-col gap-4">
        <span className="eyebrow">{config.directoryEyebrow}</span>
        <h1 className="display-tight font-display text-4xl text-ink md:text-6xl">
          {heading}
        </h1>
        <p className="text-sm text-ink-soft">
          {vendors.length} {noun}
          {specialty ? ` · ${specialty}` : ""}
        </p>
      </div>

      <div className="my-10 rounded-card border border-brass/70 bg-cream p-6 md:p-7">
        <Suspense fallback={<div className="h-24" />}>
          <VendorFilters category={category} />
        </Suspense>
      </div>

      {vendors.length === 0 ? (
        <div className="rounded-card border border-brass/70 bg-cream py-24 text-center">
          <p className="display-tight font-display text-3xl text-ink">
            No {config.label.toLowerCase()} found
          </p>
          <p className="mx-auto mt-3 max-w-sm text-sm text-ink-soft">
            We couldn&apos;t find a match for these filters yet. Try another city
            or specialty.
          </p>
          <Link href={base} className="btn btn-ghost mt-7">
            Clear filters
          </Link>
        </div>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {vendors.map((vendor, i) => (
            <VendorCard key={vendor.id} vendor={vendor} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
