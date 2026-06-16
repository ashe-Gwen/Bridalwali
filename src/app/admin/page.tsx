import type { Metadata } from "next";
import { AdminLogin } from "@/components/AdminLogin";
import { logout, updateBookingStatus } from "./actions";
import { isAdmin } from "@/lib/admin";
import { prisma } from "@/lib/prisma";
import { VENDOR_CATEGORIES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

const STATUSES = ["NEW", "CONTACTED", "CONFIRMED", "CLOSED"] as const;

const STATUS_STYLE: Record<string, string> = {
  NEW: "bg-emerald text-ivory",
  CONTACTED: "border border-ink text-ink",
  CONFIRMED: "bg-ink-soft text-ivory",
  CLOSED: "border border-brass text-ink-soft",
};

export default async function AdminPage() {
  if (!(await isAdmin())) {
    return <AdminLogin />;
  }

  const bookings = await prisma.booking.findMany({
    orderBy: { createdAt: "desc" },
    include: { vendor: { select: { name: true, slug: true, category: true } } },
  });

  const counts = STATUSES.map((s) => ({
    status: s,
    count: bookings.filter((b) => b.status === s).length,
  }));

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 md:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="eyebrow">Dashboard</span>
          <h1 className="display-tight mt-3 font-display text-4xl text-ink">
            Booking Requests
          </h1>
        </div>
        <form action={logout}>
          <button type="submit" className="btn btn-ghost">
            Log out
          </button>
        </form>
      </div>

      <div className="mt-8 grid grid-cols-2 overflow-hidden rounded-card border border-brass/70 bg-cream sm:grid-cols-4 sm:divide-x sm:divide-brass/60">
        {counts.map((c) => (
          <div key={c.status} className="px-4 py-5 text-center">
            <p className="font-display text-2xl text-ink">{c.count}</p>
            <p className="text-[0.58rem] uppercase tracking-[0.2em] text-ink-soft">
              {c.status}
            </p>
          </div>
        ))}
      </div>

      {bookings.length === 0 ? (
        <p className="mt-12 rounded-card border border-brass/70 bg-cream py-16 text-center text-ink-soft">
          No booking requests yet.
        </p>
      ) : (
        <div className="mt-8 overflow-x-auto rounded-card border border-brass/70">
          <table className="w-full min-w-[820px] border-collapse bg-cream text-sm">
            <thead>
              <tr className="border-b border-brass text-left text-[0.62rem] uppercase tracking-[0.16em] text-ink-soft">
                <th className="px-4 py-3 font-medium">Customer</th>
                <th className="px-4 py-3 font-medium">Vendor</th>
                <th className="px-4 py-3 font-medium">Service</th>
                <th className="px-4 py-3 font-medium">Event</th>
                <th className="px-4 py-3 font-medium">Received</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr
                  key={b.id}
                  className="border-b border-brass/60 align-top last:border-0"
                >
                  <td className="px-4 py-4">
                    <p className="font-medium text-ink">{b.customerName}</p>
                    <p className="text-xs text-ink-soft">{b.phone}</p>
                    {b.email && (
                      <p className="text-xs text-ink-soft">{b.email}</p>
                    )}
                    <p className="text-xs text-ink-soft">{b.city}</p>
                    {b.message && (
                      <p className="mt-1 max-w-xs text-xs italic text-ink-soft/80">
                        “{b.message}”
                      </p>
                    )}
                  </td>
                  <td className="px-4 py-4 text-ink">
                    {b.vendor.name}
                    <span className="mt-0.5 block text-[0.6rem] uppercase tracking-[0.14em] text-ink-soft">
                      {VENDOR_CATEGORIES[b.vendor.category].label}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-ink-soft">{b.serviceType}</td>
                  <td className="px-4 py-4 text-ink-soft">
                    {b.eventDate
                      ? b.eventDate.toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })
                      : "—"}
                  </td>
                  <td className="px-4 py-4 text-ink-soft">
                    {b.createdAt.toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                    })}
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={`mb-2 inline-block rounded-full px-2.5 py-0.5 text-[0.58rem] font-medium uppercase tracking-[0.14em] ${STATUS_STYLE[b.status]}`}
                    >
                      {b.status}
                    </span>
                    <form action={updateBookingStatus}>
                      <input type="hidden" name="id" value={b.id} />
                      <select
                        name="status"
                        defaultValue={b.status}
                        className="block w-full rounded-lg border border-brass bg-ivory px-2 py-1 text-xs text-ink outline-none focus:border-ink"
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      <button
                        type="submit"
                        className="mt-1.5 w-full rounded-full border border-emerald bg-emerald px-2 py-1.5 text-[0.58rem] font-medium uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-emerald-deep"
                      >
                        Update
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
