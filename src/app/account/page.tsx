import type { Metadata } from "next";
import Link from "next/link";
import { Avatar } from "@/components/Avatar";
import { getCurrentUser } from "@/lib/user";
import { prisma } from "@/lib/prisma";
import { VENDOR_CATEGORIES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "My Account",
  robots: { index: false, follow: false },
};

// Status pill colours mirror the admin dashboard for a consistent vocabulary.
const STATUS_STYLE: Record<string, string> = {
  NEW: "bg-emerald text-ivory",
  CONTACTED: "border border-ink text-ink",
  CONFIRMED: "bg-ink-soft text-ivory",
  CLOSED: "border border-brass text-ink-soft",
};

function formatDate(date: Date, withYear = true) {
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    ...(withYear ? { year: "numeric" } : {}),
  });
}

export default async function AccountPage() {
  const user = getCurrentUser();

  const bookings = await prisma.booking.findMany({
    where: { email: user.email },
    orderBy: { createdAt: "desc" },
    include: { vendor: { select: { name: true, slug: true, category: true } } },
  });

  return (
    <div className="mx-auto max-w-5xl px-5 py-12 md:px-8">
      <span className="eyebrow">Your account</span>

      {/* Profile header */}
      <section className="surface-card mt-4 flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
        <div className="flex items-center gap-5">
          <Avatar name={user.name} src={user.avatarUrl} size={84} />
          <div>
            <h1 className="display-tight font-display text-3xl text-ink md:text-4xl">
              {user.name}
            </h1>
            <p className="mt-1 text-sm text-ink-soft">{user.email}</p>
            <div className="mt-1 flex flex-wrap gap-x-4 text-sm text-ink-soft">
              {user.phone && <span>{user.phone}</span>}
              {user.city && <span>{user.city}</span>}
            </div>
          </div>
        </div>
        <button type="button" className="btn btn-ghost self-start sm:self-center">
          Edit profile
        </button>
      </section>

      {/* Bookings */}
      <section id="bookings" className="mt-12 scroll-mt-24">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-2xl text-ink">My Bookings</h2>
          <span className="text-sm text-ink-soft">
            {bookings.length} {bookings.length === 1 ? "request" : "requests"}
          </span>
        </div>

        {bookings.length === 0 ? (
          <div className="mt-6 rounded-card border border-brass/70 bg-cream px-6 py-16 text-center">
            <p className="text-ink-soft">You haven&apos;t made any bookings yet.</p>
            <Link href="/tailors" className="btn btn-primary mt-5 inline-flex">
              Browse vendors
            </Link>
          </div>
        ) : (
          <ul className="mt-6 grid gap-4">
            {bookings.map((b) => (
              <li
                key={b.id}
                className="surface-card flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:justify-between"
              >
                <div>
                  <Link
                    href={`/${VENDOR_CATEGORIES[b.vendor.category].slug}/${b.vendor.slug}`}
                    className="link-underline font-display text-lg text-ink"
                  >
                    {b.vendor.name}
                  </Link>
                  <p className="text-[0.6rem] uppercase tracking-[0.14em] text-ink-soft">
                    {VENDOR_CATEGORIES[b.vendor.category].label}
                  </p>
                  <p className="mt-2 text-sm text-ink-soft">{b.serviceType}</p>
                  {b.eventDate && (
                    <p className="text-sm text-ink-soft">
                      Event: {formatDate(b.eventDate)}
                    </p>
                  )}
                  {b.message && (
                    <p className="mt-2 max-w-md text-xs italic text-ink-soft/80">
                      “{b.message}”
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-3 sm:flex-col sm:items-end">
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 text-[0.58rem] font-medium uppercase tracking-[0.14em] ${STATUS_STYLE[b.status]}`}
                  >
                    {b.status}
                  </span>
                  <span className="text-xs text-ink-soft">
                    Requested {formatDate(b.createdAt, false)}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
