import type { SVGProps } from "react";

interface CollectionIconProps extends SVGProps<SVGSVGElement> {
  slug: string;
}

/**
 * Renders a crisp line-art SVG icon tailored to each collection slug.
 */
export function CollectionIcon({ slug, className = "h-12 w-12", ...props }: CollectionIconProps) {
  const common = {
    viewBox: "0 0 64 64",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    className,
    ...props,
  };

  switch (slug) {
    case "hammam-essentials":
      return (
        <svg {...common}>
          <path d="M6 10c16 8 36 8 52 0" />
          <path d="M6 16c16 8 36 8 52 0" />
          <path d="M8 52V30c0-6 3-11 6-14 3 3 6 8 6 14v14" />
          <path d="M20 42V30c0-5 2.5-9 5-12 2.5 3 5 7 5 12v10" />
          <path d="M30 40V30c0-5 2-9 4-11 2 2 4 6 4 11v10" />
          <path d="M38 42V30c0-5 2.5-9 5-12 2.5 3 5 7 5 12v14" />
          <path d="M48 44V30c0-6 3-11 6-14 2 2.5 4 6 4 14v22" />
          <ellipse cx="32" cy="46" rx="14" ry="3.5" />
          <path d="M18 46v8c0 2 6.3 3.5 14 3.5s14-1.5 14-3.5v-8" />
          <path d="M14 53c-2 1-3 2.5-3 4 0 3 9.4 5 21 5s21-2 21-5c0-1.5-1-3-3-4" />
        </svg>
      );

    case "natural-beauty-oils":
      return (
        <svg {...common}>
          <rect x="14" y="10" width="8" height="9" rx="1.5" />
          <circle cx="18" cy="14" r="1" fill="currentColor" stroke="none" />
          <path d="M12 19h12v3H12z" />
          <path d="M10 26a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v18H10V26Z" />
          <path d="M10 31h16M10 38h16" />
          <path d="M34 6h14l4 3-4 2H34V6Z" />
          <path d="M38 11v5M43 11v5" />
          <rect x="33" y="16" width="15" height="4" rx="1.5" />
          <path d="M29 26a6 6 0 0 1 6-6h11a6 6 0 0 1 6 6v26a6 6 0 0 1-6 6H41" />
          <path d="M36 44V34a5 5 0 0 1 10 0v10a5 5 0 0 1-5 5" />
          <rect x="14" y="44" width="24" height="14" rx="5" />
          <path d="M14 50h24" />
        </svg>
      );

    case "hair-care-rituals":
      return (
        <svg {...common}>
          <path d="M16 26c0-10 7-17 16-17s16 7 16 17v2" />
          <path d="M16 30v26" />
          <path d="M42 26v30" />
          <path d="M48 44v12" />
          <path d="M24 19l18 7" />
          <path d="M22 25v9a10 10 0 0 0 20 0v-8" />
          <path d="M22 25l6-5" />
          <path d="M27 43v4M37 43v4" />
          <path d="M10 56c2-7 8-11 14-11l8 4 8-4" />
          <path d="M32 49v7" />
          <path d="M12 16l2 4 4 2-4 2-2 4-2-4-4-2 4-2 2-4Z" />
          <path d="M51 9l1.8 3.6 3.6 1.8-3.6 1.8L51 20l-1.8-3.8-3.6-1.8 3.6-1.8L51 9Z" />
          <circle cx="49" cy="36" r="7.5" />
          <path d="M45.5 36l2.3 2.3 4.7-4.7" />
        </svg>
      );

    case "traditional-colour-cosmetics":
    default:
      return (
        <svg {...common}>
          <path d="M12 28c0-13 9-21 20-21s20 8 20 21" />
          <path d="M28 7c-2 2-2 5 0 7h8c2-2 2-5 0-7" />
          <path d="M14 28v6c0 12 8 21 18 21s18-9 18-21v-6" />
          <path d="M14 27c6-2 11-5 15-10" />
          <path d="M31 15c6 3 13 6 19 12" />
          <path d="M20 31h7M37 31h7" />
          <path d="M20 36c1.5 2.5 5.5 2.5 7 0" />
          <path d="M37 36c1.5 2.5 5.5 2.5 7 0" />
          <path d="M26 45c3.5 2.5 8.5 2.5 12 0" />
          <path d="M25 53v5M39 53v5" />
          <path d="M14 9l2 4 4 2-4 2-2 4-2-4-4-2 4-2 2-4Z" />
          <path d="M48 42l2 4 4 2-4 2-2 4-2-4-4-2 4-2 2-4Z" />
        </svg>
      );
  }
}
