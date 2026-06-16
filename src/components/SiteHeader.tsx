"use client";

import Link from "next/link";
import { useState } from "react";
import { Avatar } from "@/components/Avatar";
import { BrandMark } from "@/components/BrandMark";
import { UserMenu } from "@/components/UserMenu";
import { getCurrentUser } from "@/lib/user";

const ACCOUNT_LINKS = [
  { href: "/account#bookings", label: "My Bookings" },
  { href: "/account", label: "Profile" },
];

const NAV = [
  { href: "/tailors", label: "Tailors" },
  { href: "/makeup-artists", label: "Makeup Artists" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const user = getCurrentUser();

  return (
    <header className="sticky top-0 z-50 border-b border-brass/50 bg-ivory/80 backdrop-blur-md">
      <div className="mx-auto grid max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-4 px-5 py-4 md:px-8">
        <Link href="/" className="group flex items-center gap-2.5 leading-none">
          <BrandMark
            id="brand-header"
            size={38}
            className="transition-transform duration-500 group-hover:scale-110"
          />
          <span className="flex flex-col">
            <span className="font-display text-2xl tracking-tight text-ink md:text-[1.7rem]">
              Bridalwali
            </span>
            <span className="mt-1 text-[0.55rem] uppercase tracking-[0.42em] text-ink-soft">
              Tailors &amp; Makeup
            </span>
          </span>
        </Link>

        <nav className="hidden items-center justify-end gap-10 md:flex md:pr-8">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="link-underline text-[0.72rem] font-medium uppercase tracking-[0.2em] text-ink-soft hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="col-start-3 flex items-center justify-end gap-3">
          <Link href="/tailors" className="btn btn-primary hidden md:inline-flex">
            Book a Fitting
          </Link>

          <div className="hidden md:block">
            <UserMenu />
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-brass text-ink md:hidden"
          >
            <span className="text-lg">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-brass/50 bg-ivory md:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-2 text-[0.72rem] font-medium uppercase tracking-[0.2em] text-ink-soft"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/tailors"
              onClick={() => setOpen(false)}
              className="btn btn-primary mt-3 w-full"
            >
              Book a Fitting
            </Link>

            <div className="mt-4 flex items-center gap-3 border-t border-brass/50 pt-4">
              <Avatar name={user.name} src={user.avatarUrl} size={40} />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-ink">
                  {user.name}
                </p>
                <p className="truncate text-xs text-ink-soft">{user.email}</p>
              </div>
            </div>
            {ACCOUNT_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-2 text-[0.72rem] font-medium uppercase tracking-[0.2em] text-ink-soft"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
