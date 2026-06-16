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

// Social-proof figures — now their own band beneath the hero rather than
// competing with the hero's primary search action.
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

            {/* Search promoted into the hero as the primary action */}
            <div className="rise mt-9" style={{ animationDelay: "320ms" }}>
              <HeroSearch />
            </div>

            <p
              className="rise mt-5 text-[0.78rem] text-ink-soft"
              style={{ animationDelay: "400ms" }}
            >
              <Link href="/tailors" className="link-underline text-ink">
                Or browse all tailors
              </Link>{" "}
              <span className="text-marigold">→</span>
            </p>
          </div>

          <div className="rise relative" style={{ animationDelay: "320ms" }}>
            <div className="relative mx-auto aspect-[4/5] max-w-[340px] overflow-hidden rounded-t-full rounded-b-none shadow-lift md:aspect-[3/4]">
              <Image
                src="https://images.unsplash.com/photo-1769500804057-ca1391bf4617?q=75&w=760&auto=format&fit=crop"
                alt="Indian bride in a traditional red and gold silk saree"
                fill
                preload
                sizes="(max-width: 768px) 90vw, 340px"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -left-3 hidden rounded-2xl border border-marigold/40 bg-emerald px-5 py-3.5 text-ivory shadow-lift sm:block">
              <p className="font-display text-2xl text-marigold-soft">250+</p>
              <p className="mt-1 text-[0.6rem] uppercase tracking-[0.24em] text-ivory/65">
                Trusted experts
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Trust strip ---------- */}
      <section className="mt-16 border-y border-brass/60 bg-ivory-deep md:mt-20">
        <ul className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 py-5 text-[0.7rem] uppercase tracking-[0.18em] text-ink-soft md:px-8">
          {TRUST.map((t) => (
            <li key={t} className="flex items-center gap-2">
              <span className="text-marigold">✦</span>
              {t}
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Featured showcase (lead conversion section) ---------- */}
      <section className="mx-auto max-w-7xl px-5 pt-20 md:px-8">
        <SectionHeading
          eyebrow="Hand-picked this season"
          title="This season's most-booked"
        />
        <FeaturedRow category="TAILOR" vendors={featuredTailors.slice(0, 3)} />
        <FeaturedRow
          category="MAKEUP_ARTIST"
          vendors={featuredArtists.slice(0, 3)}
        />
      </section>

      {/* ---------- Browse by craft (both category chip grids) ---------- */}
      <section className="mt-20 bg-ivory-deep py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading eyebrow="Browse by craft" title="Find your specialty" />
          <div className="mt-14">
            <span className="eyebrow gold-rule">Tailoring</span>
            <CategoryChips category="TAILOR" />
          </div>
          <div className="mt-14">
            <span className="eyebrow gold-rule">Makeup &amp; styling</span>
            <CategoryChips category="MAKEUP_ARTIST" />
          </div>
        </div>
      </section>

      {/* ---------- Trust rail: How it works + Why Bridalwali ---------- */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          {/* How it works — vertical timeline */}
          <div>
            <span className="eyebrow gold-rule">Booked in three steps</span>
            <h2 className="display-tight mt-6 font-display text-3xl text-ink md:text-4xl">
              How Bridalwali works
            </h2>
            <ol className="mt-10 space-y-7">
              {STEPS.map((step, i) => (
                <li
                  key={step.n}
                  className="rise flex gap-5"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <span className="font-display text-3xl leading-none text-marigold">
                    {step.n}
                  </span>
                  <div className="border-l border-brass/60 pl-5">
                    <h3 className="font-display text-xl text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Why Bridalwali — stacked value cards */}
          <div>
            <span className="eyebrow gold-rule">Why brides choose us</span>
            <h2 className="display-tight mt-6 font-display text-3xl text-ink md:text-4xl">
              Trusted, transparent, direct
            </h2>
            <div className="mt-10 space-y-4">
              {VALUES.map((v, i) => (
                <div
                  key={v.title}
                  className="rise flex items-start gap-4 rounded-2xl border border-brass/70 bg-cream px-6 py-5"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <span className="mt-0.5 text-lg leading-none text-marigold">
                    ✦
                  </span>
                  <div>
                    <h3 className="font-display text-lg text-ink">{v.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                      {v.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Testimonials (featured + supporting) ---------- */}
      <section className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Loved by real brides"
          title="Their day, their words"
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <figure className="rise flex flex-col justify-between rounded-card bg-emerald px-8 py-10 text-ivory md:px-10 md:py-12">
            <div>
              <span className="font-display text-5xl leading-none text-marigold">
                “
              </span>
              <blockquote className="mt-4 font-display text-2xl leading-snug md:text-[1.7rem]">
                {TESTIMONIALS[0].quote}
              </blockquote>
            </div>
            <figcaption className="mt-8 text-[0.7rem] uppercase tracking-[0.24em] text-ivory/65">
              {TESTIMONIALS[0].name} · {TESTIMONIALS[0].city}
            </figcaption>
          </figure>

          <div className="grid gap-6">
            {TESTIMONIALS.slice(1).map((t, i) => (
              <figure
                key={t.name}
                className="rise flex flex-col rounded-card border border-brass/60 bg-ivory-deep px-7 py-7"
                style={{ animationDelay: `${(i + 1) * 80}ms` }}
              >
                <span className="font-display text-3xl leading-none text-marigold">
                  “
                </span>
                <blockquote className="mt-2 flex-1 text-sm leading-relaxed text-ink">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-5 text-[0.7rem] uppercase tracking-[0.24em] text-ink-soft">
                  {t.name} · {t.city}
                </figcaption>
              </figure>
            ))}
          </div>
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

            {/* City quick-links — geo-targeted entry into the directory */}
            <p className="mt-12 text-[0.62rem] uppercase tracking-[0.28em] text-ivory/55">
              Browse by city
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              {CITIES.map((city) => (
                <Link
                  key={city}
                  href={`/tailors?city=${encodeURIComponent(city)}`}
                  className="rounded-full border border-ivory/25 px-4 py-1.5 text-[0.66rem] uppercase tracking-[0.16em] text-ivory/80 transition-colors hover:border-marigold hover:text-marigold-soft"
                >
                  {city}
                </Link>
              ))}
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

// One category's featured row: a small label + "view all" link, then up to
// three vendor cards. Used twice (tailors, artists) inside the showcase so a
// bride sees real talent from both crafts immediately.
function FeaturedRow({
  category,
  vendors,
}: {
  category: "TAILOR" | "MAKEUP_ARTIST";
  vendors: Awaited<ReturnType<typeof getFeaturedVendors>>;
}) {
  if (vendors.length === 0) return null;
  const config = VENDOR_CATEGORIES[category];
  return (
    <div className="mt-16">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="eyebrow gold-rule">{config.label}</span>
          <h3 className="display-tight mt-4 font-display text-2xl text-ink md:text-3xl">
            Featured {config.nounPlural}
          </h3>
        </div>
        <Link href={`/${config.slug}`} className="btn btn-ghost">
          View all {config.label.toLowerCase()}
        </Link>
      </div>

      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {vendors.map((vendor, i) => (
          <VendorCard key={vendor.id} vendor={vendor} index={i} />
        ))}
      </div>
    </div>
  );
}

// Category chips — compact, so they read differently from the tall vendor cards.
function CategoryChips({ category }: { category: "TAILOR" | "MAKEUP_ARTIST" }) {
  const config = VENDOR_CATEGORIES[category];
  return (
    <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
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
