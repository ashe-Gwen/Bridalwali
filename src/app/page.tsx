import Link from "next/link";
import Image from "next/image";
import { HeroSearch } from "@/components/HeroSearch";
import { VendorCard } from "@/components/VendorCard";
import { getFeaturedVendors } from "@/lib/vendors";
import { VENDOR_CATEGORIES, CITIES } from "@/lib/constants";

export const metadata = {
  title: "Bridalwali — Find Your Bridal Tailor & Makeup Artist",
  description:
    "A curated directory of India's finest bridal tailors and makeup artists. Browse portfolios, compare pricing and book a fitting or trial near you.",
};

// Social-proof figures, woven into the hero rather than a separate strip.
const TRUST = [
  "250+ experts",
  `${CITIES.length} cities`,
  "2,000+ brides styled",
  "★ 4.9 rating",
];

const STEPS = [
  {
    n: "01",
    title: "Search & filter",
    text: "Pick your city and the look you want — bridal lehenga, HD makeup, mehndi and more.",
  },
  {
    n: "02",
    title: "Compare portfolios",
    text: "Browse real work, transparent pricing and bride ratings before you decide.",
  },
  {
    n: "03",
    title: "Book direct",
    text: "Send a fitting or trial request straight to the vendor — no middleman, no markup.",
  },
];

const VALUES = [
  {
    title: "Verified vendors",
    text: "Every tailor and artist is hand-reviewed before they join the directory.",
  },
  {
    title: "Real portfolios & pricing",
    text: "See actual work and honest price ranges up front — no surprises later.",
  },
  {
    title: "Book direct",
    text: "You connect straight with the vendor. No agents, no commission on your bill.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "I found my lehenga tailor and my makeup artist in one evening. Both were everything they promised — Bridalwali made the most stressful part of my wedding feel effortless.",
    name: "Aishwarya R.",
    city: "Chennai bride",
  },
  {
    quote:
      "The portfolios are real — what I saw is exactly what I got on my wedding day. My HD makeup lasted through every single ceremony.",
    name: "Divya K.",
    city: "Coimbatore bride",
  },
  {
    quote:
      "Booking a trial was so simple. My blouse fit perfectly on the first try and the alterations were turned around in two days.",
    name: "Priya M.",
    city: "Madurai bride",
  },
];

export default async function HomePage() {
  const [featuredTailors, featuredArtists] = await Promise.all([
    getFeaturedVendors("TAILOR", 6),
    getFeaturedVendors("MAKEUP_ARTIST", 6),
  ]);

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pt-14 md:grid-cols-[1.05fr_1fr] md:gap-16 md:px-8 md:pt-20">
          <div>
            <p className="rise eyebrow gold-rule" style={{ animationDelay: "60ms" }}>
              For the modern bride
            </p>
            <h1
              className="rise display-tight mt-8 font-display text-[2.4rem] leading-[1.02] text-ink md:text-[4.25rem]"
              style={{ animationDelay: "140ms" }}
            >
              The hands behind your perfect wedding look.
            </h1>
            <p
              className="rise mt-7 max-w-md text-sm leading-relaxed text-ink-soft"
              style={{ animationDelay: "240ms" }}
            >
              A curated directory of India&apos;s finest bridal tailors and
              makeup artists. Browse portfolios, compare pricing and book a
              fitting or trial near you.
            </p>

            <div
              className="rise mt-9 flex flex-wrap items-center gap-3"
              style={{ animationDelay: "320ms" }}
            >
              <Link href="/tailors" className="btn btn-primary">
                Browse Tailors
              </Link>
              <Link href="/makeup-artists" className="btn btn-ghost">
                Browse Makeup Artists
              </Link>
            </div>

            {/* Inline trust line — replaces the old duplicate stats strip */}
            <ul
              className="rise mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.7rem] uppercase tracking-[0.18em] text-ink-soft"
              style={{ animationDelay: "400ms" }}
            >
              {TRUST.map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span className="text-marigold">✦</span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="rise relative" style={{ animationDelay: "320ms" }}>
            <div className="relative mx-auto aspect-[4/5] max-w-[340px] overflow-hidden rounded-card shadow-lift md:aspect-[3/4]">
              <Image
                src="https://images.unsplash.com/photo-1645862755924-9f4e7f200b83?q=75&w=760&auto=format&fit=crop"
                alt="Indian bride in a red and gold lehenga"
                fill
                preload
                sizes="(max-width: 768px) 90vw, 340px"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -left-3 hidden rounded-2xl border border-marigold/40 bg-emerald px-7 py-5 text-ivory shadow-lift sm:block">
              <p className="font-display text-3xl text-marigold-soft">250+</p>
              <p className="mt-1 text-[0.6rem] uppercase tracking-[0.24em] text-ivory/65">
                Trusted experts
              </p>
            </div>
            <div className="absolute -right-3 top-6 hidden rounded-2xl border border-brass bg-cream px-5 py-3 shadow-card sm:block">
              <p className="font-display text-2xl text-ink">★ 4.9</p>
              <p className="mt-0.5 text-[0.58rem] uppercase tracking-[0.2em] text-ink-soft">
                Bride-rated
              </p>
            </div>
          </div>
        </div>

        {/* Floating search bar */}
        <div className="relative z-10 mx-auto -mt-2 max-w-5xl px-5 pt-10 md:px-8 md:pt-14">
          <HeroSearch />
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section className="mx-auto max-w-7xl px-5 pt-20 md:px-8">
        <SectionHeading
          eyebrow="Booked in three steps"
          title="How Bridalwali works"
        />
        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <li
              key={step.n}
              className="rise rounded-2xl border border-brass/70 bg-cream px-7 py-9"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <span className="font-display text-3xl text-marigold">
                {step.n}
              </span>
              <h3 className="mt-4 font-display text-xl text-ink">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- Tailors block ---------- */}
      <VendorBlock
        category="TAILOR"
        eyebrow="Browse tailors by craft"
        title="Every stitch, a specialty"
        featuredEyebrow="Hand-picked this season"
        featuredTitle="Featured couturiers"
        viewAllLabel="View all tailors"
        vendors={featuredTailors}
      />

      {/* ---------- Makeup block (alternating background) ---------- */}
      <VendorBlock
        category="MAKEUP_ARTIST"
        eyebrow="Browse makeup by service"
        title="Glow, styled to perfection"
        featuredEyebrow="Glam you can trust"
        featuredTitle="Featured makeup artists"
        viewAllLabel="View all makeup artists"
        vendors={featuredArtists}
        dark
      />

      {/* ---------- Why Bridalwali ---------- */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <SectionHeading
          eyebrow="Why brides choose us"
          title="Trusted, transparent, direct"
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {VALUES.map((v, i) => (
            <div
              key={v.title}
              className="rise rounded-2xl border border-brass/70 bg-cream px-7 py-9 text-center"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="ornament mb-5">
                <span>✦</span>
              </div>
              <h3 className="font-display text-xl text-ink">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {v.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Testimonials ---------- */}
      <section className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Loved by real brides"
          title="Their day, their words"
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <figure
              key={t.name}
              className="rise flex flex-col rounded-card border border-brass/60 bg-ivory-deep px-7 py-9"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <span className="font-display text-3xl leading-none text-marigold">
                “
              </span>
              <blockquote className="mt-2 flex-1 text-sm leading-relaxed text-ink">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 text-[0.7rem] uppercase tracking-[0.24em] text-ink-soft">
                {t.name} · {t.city}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ---------- CTA band ---------- */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <div className="relative overflow-hidden rounded-card bg-emerald px-8 py-20 text-center text-ivory md:py-28">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(80% 120% at 50% -10%, rgba(216,170,77,0.22) 0%, rgba(216,170,77,0) 60%)",
            }}
          />
          <div className="relative">
            <div className="ornament mb-6">
              <span>✦</span>
            </div>
            <span className="eyebrow text-marigold-soft">Your day, your way</span>
            <h2 className="display-tight mx-auto mt-5 max-w-2xl font-display text-4xl leading-[1.08] md:text-6xl">
              The right team is the first step down the aisle.
            </h2>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Link href="/tailors" className="btn btn-gold">
                Browse Tailors
              </Link>
              <Link href="/makeup-artists" className="btn btn-light">
                Browse Makeup Artists
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="flex flex-col items-center text-center">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="display-tight mt-4 font-display text-4xl text-ink md:text-5xl">
        {title}
      </h2>
      <div className="ornament mt-6 w-full max-w-sm">
        <span>✦</span>
      </div>
    </div>
  );
}

// Category chips — compact, so they read differently from the tall vendor cards
// that follow them in the same block.
function CategoryChips({ category }: { category: "TAILOR" | "MAKEUP_ARTIST" }) {
  const config = VENDOR_CATEGORIES[category];
  return (
    <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {config.specialties.map((s, i) => (
        <Link
          key={s}
          href={`/${config.slug}?specialty=${encodeURIComponent(s)}`}
          className="rise group flex items-center justify-between gap-4 rounded-2xl border border-brass/70 bg-cream px-5 py-4 transition-all hover:-translate-y-0.5 hover:shadow-card"
          style={{ animationDelay: `${i * 50}ms` }}
        >
          <span>
            <span className="block font-display text-lg text-ink">{s}</span>
            <span className="mt-0.5 block text-[0.68rem] leading-snug text-ink-soft">
              {config.categoryBlurbs[s]}
            </span>
          </span>
          <span className="text-marigold transition-transform group-hover:translate-x-1">
            →
          </span>
        </Link>
      ))}
    </div>
  );
}

// A full category block: heading + compact category chips + featured vendor grid.
// `dark` swaps to the ivory-deep band so the tailor and makeup blocks alternate.
function VendorBlock({
  category,
  eyebrow,
  title,
  featuredEyebrow,
  featuredTitle,
  viewAllLabel,
  vendors,
  dark = false,
}: {
  category: "TAILOR" | "MAKEUP_ARTIST";
  eyebrow: string;
  title: string;
  featuredEyebrow: string;
  featuredTitle: string;
  viewAllLabel: string;
  vendors: Awaited<ReturnType<typeof getFeaturedVendors>>;
  dark?: boolean;
}) {
  const href = `/${VENDOR_CATEGORIES[category].slug}`;
  return (
    <section className={dark ? "mt-20 bg-ivory-deep py-24" : "py-20"}>
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading eyebrow={eyebrow} title={title} />
        <CategoryChips category={category} />

        {vendors.length > 0 && (
          <>
            <div className="mt-20 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="eyebrow">{featuredEyebrow}</span>
                <h3 className="display-tight mt-4 font-display text-3xl text-ink md:text-4xl">
                  {featuredTitle}
                </h3>
              </div>
              <Link href={href} className="btn btn-ghost">
                {viewAllLabel}
              </Link>
            </div>

            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {vendors.map((vendor, i) => (
                <VendorCard key={vendor.id} vendor={vendor} index={i} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
