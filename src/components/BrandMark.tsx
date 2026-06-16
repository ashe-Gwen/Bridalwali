/**
 * Bridalwali logo mark — a blooming gold lotus.
 *
 * A layered lotus: two soft brass petals behind for depth, five gilded
 * gradient petals in front. Evokes Indian bridal elegance — couture + ritual.
 * Colors are baked in (rich gold reads well on both the cream header and the
 * plum footer), so pass `className` only for sizing / animation.
 *
 * Pass a unique `id` when rendering more than one on a page so each instance
 * gets its own gradient definition.
 */
const PETAL = "M24 38 C16 30 16 16 24 6 C32 16 32 30 24 38 Z";

export function BrandMark({
  className = "",
  size = 36,
  id = "brandmark",
}: {
  className?: string;
  size?: number;
  id?: string;
}) {
  const gold = `${id}-gold`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient
          id={gold}
          x1="24"
          y1="4"
          x2="24"
          y2="40"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#e0bd63" />
          <stop offset="1" stopColor="#bd911f" />
        </linearGradient>
      </defs>

      {/* back petals — soft brass, scaled + splayed for depth */}
      {[-60, 60].map((angle) => (
        <path
          key={angle}
          d={PETAL}
          transform={`rotate(${angle} 24 38) translate(24 38) scale(0.85) translate(-24 -38)`}
          fill="#e3cf9e"
          opacity="0.85"
        />
      ))}

      {/* front petals — gilded gradient */}
      {[-44, -22, 0, 22, 44].map((angle) => (
        <path
          key={angle}
          d={PETAL}
          transform={`rotate(${angle} 24 38)`}
          fill={`url(#${gold})`}
          stroke="#a87f16"
          strokeWidth="0.6"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}
