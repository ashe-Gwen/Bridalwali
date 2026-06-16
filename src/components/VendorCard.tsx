import Link from "next/link";
import Image from "next/image";
import type { VendorView } from "@/lib/vendors";
import { VENDOR_CATEGORIES } from "@/lib/constants";
import { priceRange } from "@/lib/format";

export function VendorCard({
  vendor,
  index = 0,
}: {
  vendor: VendorView;
  index?: number;
}) {
  const base = VENDOR_CATEGORIES[vendor.category].slug;

  return (
    <Link
      href={`/${base}/${vendor.slug}`}
      className="rise group relative block aspect-[4/5] overflow-hidden rounded-card border border-brass/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <Image
        src={vendor.coverImage}
        alt={vendor.name}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
      />

      {/* Scrim for legibility over the photo */}
      <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-ink/95 via-ink/45 to-transparent" />

      {vendor.isFeatured && (
        <span className="absolute left-3 top-3 rounded-full border border-ivory/70 bg-ink/30 px-3 py-1 text-[0.58rem] font-medium uppercase tracking-[0.22em] text-ivory backdrop-blur-sm">
          Featured
        </span>
      )}
      <span className="absolute right-3 top-3 rounded-full bg-cream/90 px-2.5 py-1 text-[0.62rem] tracking-[0.06em] text-ink backdrop-blur-sm">
        ★ {vendor.rating.toFixed(1)}
      </span>

      <div className="absolute inset-x-0 bottom-0 flex flex-col p-5">
        <p className="text-[0.6rem] uppercase tracking-[0.24em] text-ivory/70">
          {vendor.area}, {vendor.city}
        </p>

        <h3 className="mt-2 font-display text-2xl leading-tight text-ivory">
          {vendor.name}
        </h3>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm text-ivory">
            <span className="text-ivory/70">From </span>
            {priceRange(vendor.priceRangeMin, vendor.priceRangeMax)}
          </p>
          <span className="text-marigold-soft transition-transform group-hover:translate-x-1">
            →
          </span>
        </div>
      </div>
    </Link>
  );
}
