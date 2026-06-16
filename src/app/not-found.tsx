import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-5 text-center">
      <span className="eyebrow gold-rule">Lost the thread</span>
      <h1 className="display-tight mt-7 font-display text-7xl text-ink md:text-8xl">
        404
      </h1>
      <p className="mt-5 max-w-sm text-base leading-relaxed text-ink-soft">
        This page seems to have been let out at the seams. Let&apos;s get you back
        to the couturiers.
      </p>
      <div className="mt-9 flex gap-3">
        <Link href="/" className="btn btn-primary">
          Home
        </Link>
        <Link href="/tailors" className="btn btn-ghost">
          Browse Tailors
        </Link>
      </div>
    </div>
  );
}
