import Image from "next/image";
import { initialsOf } from "@/lib/user";

type AvatarProps = {
  name: string;
  src?: string | null;
  /** Diameter in pixels. */
  size?: number;
  className?: string;
};

// Circular avatar. Shows the user's photo when `src` is set, otherwise a
// brand-coloured badge with their initials.
export function Avatar({ name, src, size = 40, className = "" }: AvatarProps) {
  const base =
    "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-brass";

  if (src) {
    return (
      <span
        className={`${base} ${className}`}
        style={{ width: size, height: size }}
      >
        <Image
          src={src}
          alt={name}
          width={size}
          height={size}
          className="h-full w-full object-cover"
        />
      </span>
    );
  }

  return (
    <span
      className={`${base} bg-emerald font-display leading-none text-ivory ${className}`}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.38) }}
      aria-label={name}
    >
      {initialsOf(name)}
    </span>
  );
}
