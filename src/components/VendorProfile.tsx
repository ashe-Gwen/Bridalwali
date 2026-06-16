import Link from "next/link";
import Image from "next/image";
import { BookingForm } from "@/components/BookingForm";
import { PortfolioGallery } from "@/components/PortfolioGallery";
import { VENDOR_CATEGORIES } from "@/lib/constants";
import type { VendorView } from "@/lib/vendors";
import { priceRange } from "@/lib/format";

export function VendorProfile({ vendor }: { vendor: VendorView }) {
  const config = VENDOR_CATEGORIES[vendor.category];
  const base = `/${config.slug}`;

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 md:px-8 md:py-12">
      <Link
        href={base}
        className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-ink-soft transition-colors hover:text-ink"
      >
        ← Back to all {config.label.toLowerCase()}
      </Link>

      {/* ---------- Banner ---------- */}
      <div className="relative mt-6 overflow-hidden rounded-card shadow-card">
        <div className="relative h-[60vh] min-h-[420px] md:h-[72vh]">
          <Image
            src={vendor.coverImage}
            alt={vendor.name}
            fill
            sizes="(max-width: 1152px) 100vw, 1152px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/15 to-transparent" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-6 text-ivory md:p-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              {vendor.isFeatured && (
                <span className="mb-4 inline-block rounded-full border border-ivory/70 px-3 py-1 text-[0.56rem] font-medium uppercase tracking-[0.24em] text-ivory">
                  Featured {config.noun}
                </span>
              )}
              <h1 className="display-tight font-display text-4xl leading-[1.04] md:text-7xl">
                {vendor.name}
              </h1>
              <p className="mt-3 text-xs uppercase tracking-[0.28em] text-ivory/75">
                {vendor.area}, {vendor.city}
              </p>
            </div>
            <div className="text-sm tracking-[0.1em] text-ivory/85">
              ★ {vendor.rating.toFixed(1)}{" "}
              <span className="text-ivory/55">({vendor.reviewCount})</span>
            </div>
          </div>
        </div>
      </div>

      {/* ---------- Quick stats ---------- */}
      <div className="mt-4 grid grid-cols-2 overflow-hidden rounded-card border border-brass/70 bg-cream md:grid-cols-4 md:divide-x md:divide-brass/60">
        <Stat label="Price range" value={priceRange(vendor.priceRangeMin, vendor.priceRangeMax)} />
        <Stat label="Experience" value={`${vendor.yearsExperience} years`} />
        <Stat label="Specialties" value={`${vendor.specialties.length} services`} />
        <Stat label="Reviews" value={`${vendor.reviewCount} happy brides`} />
      </div>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1.5fr_1fr]">
        {/* ---------- Left: details ---------- */}
        <div className="space-y-14">
          <section>
            <h2 className="display-tight font-display text-3xl text-ink">
              {config.aboutHeading}
            </h2>
            <div className="mt-4 h-px w-16 bg-ink" />
            <p className="mt-6 text-base leading-relaxed text-ink-soft">
              {vendor.bio}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {vendor.specialties.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-brass px-4 py-1.5 text-[0.66rem] font-medium uppercase tracking-[0.16em] text-ink-soft"
                >
                  {s}
                </span>
              ))}
            </div>
          </section>

          <section>
            <h2 className="display-tight font-display text-3xl text-ink">
              Portfolio
            </h2>
            <div className="mt-4 h-px w-16 bg-ink" />
            <div className="mt-6">
              <PortfolioGallery images={vendor.portfolioImages} name={vendor.name} />
            </div>
          </section>

          <section className="rounded-card border border-brass/70 bg-ivory-deep p-7">
            <h3 className="display-tight font-display text-2xl text-ink">
              Prefer to call?
            </h3>
            <p className="mt-2 text-sm text-ink-soft">
              Reach {vendor.name} directly to discuss your big day.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={`tel:${vendor.phone.replace(/\s/g, "")}`}
                className="btn btn-ghost"
              >
                ☎ {vendor.phone}
              </a>
              {vendor.whatsapp && (
                <a
                  href={`https://wa.me/${vendor.whatsapp.replace(/[^\d]/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  WhatsApp
                </a>
              )}
            </div>
          </section>
        </div>

        {/* ---------- Right: booking ---------- */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="surface-card p-6 md:p-7">
            <span className="eyebrow">Reserve your slot</span>
            <h2 className="display-tight mt-3 font-display text-3xl text-ink">
              {config.bookingHeading}
            </h2>
            <p className="mt-2 mb-6 text-sm text-ink-soft">
              Send a request — no payment needed until you&apos;re ready.
            </p>
            <BookingForm
              vendorId={vendor.id}
              vendorName={vendor.name}
              defaultCity={vendor.city}
              serviceTypes={config.serviceTypes}
            />
          </div>
        </aside>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="px-5 py-5 text-center">
      <p className="font-display text-xl text-ink">{value}</p>
      <p className="mt-1 text-[0.58rem] uppercase tracking-[0.2em] text-ink-soft">
        {label}
      </p>
    </div>
  );
}
