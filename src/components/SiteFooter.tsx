import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { CITIES, TAILOR_SPECIALTIES } from "@/lib/constants";

export function SiteFooter() {
  return (
    <footer className="mt-32 border-t border-brass/30 bg-emerald-deep text-ivory/80">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        {/* Newsletter band */}
        <div className="flex flex-col items-start justify-between gap-8 rounded-card border border-marigold/25 bg-emerald/40 p-8 md:flex-row md:items-center md:p-10">
          <div className="max-w-md">
            <h3 className="display-tight font-display text-3xl text-ivory md:text-4xl">
              Wedding inspiration, in your inbox.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ivory/55">
              Fresh couturiers, bridal looks and city guides — about once a month,
              never spammy.
            </p>
          </div>
          <form
            className="flex w-full max-w-md items-center gap-2 rounded-full border border-ivory/20 bg-emerald-deep/60 p-1.5"
            aria-label="Newsletter signup"
          >
            <input
              type="email"
              required
              placeholder="Your email address"
              className="min-w-0 flex-1 rounded-full bg-transparent px-4 py-2.5 text-sm text-ivory placeholder:text-ivory/40 outline-none"
            />
            <button type="submit" className="btn btn-gold shrink-0">
              Subscribe
            </button>
          </form>
        </div>

        <div className="mt-16 grid gap-14 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <BrandMark id="brand-footer" size={42} />
              <span className="font-display text-4xl tracking-tight text-ivory">
                Bridalwali
              </span>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory/55">
              A hand-picked directory of India&apos;s finest bridal couturiers and
              tailors. Find the right hands for your wedding day.
            </p>
            <div className="mt-6 flex gap-3">
              {["Instagram", "Pinterest", "WhatsApp"].map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={s}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 text-ivory/60 transition-colors hover:border-marigold hover:text-marigold-soft"
                >
                  <span className="text-xs">{s[0]}</span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="eyebrow mb-5 text-ivory/45">Cities</h4>
            <ul className="space-y-2.5 text-sm">
              {CITIES.slice(0, 6).map((city) => (
                <li key={city}>
                  <Link
                    href={`/tailors?city=${encodeURIComponent(city)}`}
                    className="text-ivory/60 transition-colors hover:text-ivory"
                  >
                    Tailors in {city}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="eyebrow mb-5 text-ivory/45">Specialties</h4>
            <ul className="space-y-2.5 text-sm">
              {TAILOR_SPECIALTIES.map((s) => (
                <li key={s}>
                  <Link
                    href={`/tailors?specialty=${encodeURIComponent(s)}`}
                    className="text-ivory/60 transition-colors hover:text-ivory"
                  >
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-ivory/10 pt-7 text-xs text-ivory/40 sm:flex-row">
          <p>© {new Date().getFullYear()} Bridalwali. Crafted with care.</p>
          <p className="uppercase tracking-[0.24em]">Made for the modern bride</p>
        </div>
      </div>
    </footer>
  );
}
