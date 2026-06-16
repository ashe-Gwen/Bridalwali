"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Avatar } from "@/components/Avatar";
import { getCurrentUser } from "@/lib/user";

const MENU = [
  { href: "/account#bookings", label: "My Bookings" },
  { href: "/account", label: "Profile" },
];

// Header avatar that opens a small account dropdown. Closes on outside click
// or Escape. "Sign out" is a placeholder until real auth exists.
export function UserMenu() {
  const user = getCurrentUser();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function onPointerDown(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Account menu"
        aria-haspopup="menu"
        aria-expanded={open}
        className="rounded-full outline-none transition hover:opacity-90 focus-visible:ring-2 focus-visible:ring-marigold"
      >
        <Avatar name={user.name} src={user.avatarUrl} size={40} />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 z-50 mt-3 w-60 overflow-hidden rounded-card border border-brass bg-cream shadow-lift"
        >
          <div className="flex items-center gap-3 border-b border-brass/60 px-4 py-3">
            <Avatar name={user.name} src={user.avatarUrl} size={38} />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-ink">{user.name}</p>
              <p className="truncate text-xs text-ink-soft">{user.email}</p>
            </div>
          </div>

          <nav className="py-1">
            {MENU.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                role="menuitem"
                onClick={() => setOpen(false)}
                className="block px-4 py-2.5 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-ink-soft transition-colors hover:bg-ivory hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="border-t border-brass/60 px-4 py-3">
            <button
              type="button"
              disabled
              className="text-[0.72rem] font-medium uppercase tracking-[0.18em] text-ink-soft/50"
              title="Available once accounts are enabled"
            >
              Sign out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
