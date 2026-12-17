// Flat, palette-matched vector marks used inside the service demos.
// Pure SVG (no hooks, no images) so they stay tiny, crisp and offline.

import type { ReactNode } from "react";
import { Ghost } from "@/components/ghost";
import { cn } from "cn";

type Base = { className?: string };

const C = {
  purple: "#5b42ae",
  deep: "#2c2358",
  cream: "#f4f2e8",
  pink: "#ff6fa5",
  ink: "#14112b",
  accent: "#eeeaf7",
  yellow: "#e4c85a",
  green: "#2fbf71",
  orange: "#ff8a3d",
  blue: "#3fa9f5",
  white: "#ffffff",
  surface: "#f4f3f9",
  plum: "#c9bfe6",
  rose: "#fde8f0",
  sky: "#e8f3fd",
  mint: "#e6f6ec",
  sand: "#fdf3d8",
} as const;

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** The NUBIO agent mark: ghost inside a purple tile. */
export function GhostBadge({ className }: Base) {
  return (
    <span
      className={cn(
        "flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-primary",
        className
      )}
    >
      <Ghost className="size-[76%] shrink-0" />
    </span>
  );
}

/* ----------------------------- flat brand logos ---------------------------- */

const LOGO_PALETTES = [
  { bg: C.accent, fg: C.purple },
  { bg: C.rose, fg: "#c2477c" },
  { bg: C.sand, fg: "#8a6a12" },
  { bg: C.sky, fg: "#1f6fb0" },
  { bg: C.mint, fg: "#1c7a43" },
  { bg: C.cream, fg: C.deep },
  { bg: C.deep, fg: C.cream },
  { bg: C.purple, fg: C.cream },
] as const;

function LogoGlyph({ i, fg }: { i: number; fg: string }) {
  switch (i % 7) {
    case 0:
      return <circle cx="20" cy="20" r="7.5" fill={fg} />;
    case 1:
      return <path d="M20 9.5 31 29.5H9Z" fill={fg} />;
    case 2:
      return (
        <>
          <rect x="10.5" y="10.5" width="11" height="11" rx="3" fill={fg} />
          <rect x="19.5" y="19.5" width="10" height="10" rx="3" fill={fg} opacity="0.45" />
        </>
      );
    case 3:
      return <circle cx="20" cy="20" r="7.5" fill="none" stroke={fg} strokeWidth="4.4" />;
    case 4:
      return <path d="M9 26a11 11 0 0 1 22 0Z" fill={fg} />;
    case 5:
      return (
        <>
          <rect x="11" y="19" width="5" height="11" rx="2" fill={fg} />
          <rect x="18" y="13" width="5" height="17" rx="2" fill={fg} />
          <rect x="25" y="16" width="5" height="14" rx="2" fill={fg} opacity="0.6" />
        </>
      );
    default:
      return <path d="M20 10v20M10 20h20" stroke={fg} strokeWidth="4.8" strokeLinecap="round" fill="none" />;
  }
}

/** Deterministic flat "brand" mark derived from a name. */
export function FlatLogo({ name, className }: { name: string } & Base) {
  const h = hash(name);
  const p = LOGO_PALETTES[h % LOGO_PALETTES.length];
  return (
    <svg viewBox="0 0 40 40" className={cn("block shrink-0", className)} aria-hidden="true">
      <rect width="40" height="40" rx="11" fill={p.bg} />
      <LogoGlyph i={Math.floor(h / 7)} fg={p.fg} />
    </svg>
  );
}

/* ------------------------------ flat people ------------------------------- */

const PEOPLE = [
  { bg: C.accent, skin: "#f1c7a4", hair: C.deep, shirt: C.purple },
  { bg: C.rose, skin: "#f6d6bb", hair: C.ink, shirt: "#c2477c" },
  { bg: C.mint, skin: "#e3ad82", hair: C.deep, shirt: "#1c7a43" },
  { bg: C.sand, skin: "#f1c7a4", hair: "#6b4a1e", shirt: C.orange },
] as const;

/** Flat bust avatar (circle). */
export function FlatPerson({ name = "user", className }: { name?: string } & Base) {
  const p = PEOPLE[hash(name) % PEOPLE.length];
  const clip = `fp${hash(name) % 7919}`;
  return (
    <svg viewBox="0 0 40 40" className={cn("block shrink-0", className)} aria-hidden="true">
      <clipPath id={clip}>
        <circle cx="20" cy="20" r="20" />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        <rect width="40" height="40" fill={p.bg} />
        <path d="M5 40c0-8 6.7-12 15-12s15 4 15 12Z" fill={p.shirt} />
        <circle cx="20" cy="16.5" r="7.2" fill={p.skin} />
        <path
          d="M12.6 16.2a7.4 7.4 0 0 1 14.8 0c-2.2-2.6-4.8-3.7-7.4-3.7s-5.2 1.1-7.4 3.7Z"
          fill={p.hair}
        />
      </g>
    </svg>
  );
}

/* ----------------------------- platform logos ----------------------------- */

function platformStyle(name: string): { bg: string; glyph: ReactNode } | null {
  const n = name.trim();
  if (n.includes("اینستا"))
    return {
      bg: C.pink,
      glyph: (
        <>
          <rect x="10" y="10" width="20" height="20" rx="6.5" fill="none" stroke="#fff" strokeWidth="2.6" />
          <circle cx="20" cy="20" r="4.6" fill="none" stroke="#fff" strokeWidth="2.6" />
          <circle cx="26.4" cy="13.6" r="1.7" fill="#fff" />
        </>
      ),
    };
  if (n.includes("تلگرام") || n.includes("مینی"))
    return { bg: C.blue, glyph: <path d="M9.5 20.2 31 11.4l-5.6 17.4-6.3-5.2 9.6-8.8-11.6 6.6Z" fill="#fff" /> };
  if (n.includes("ایکس") || n.toLowerCase() === "x")
    return { bg: C.ink, glyph: <path d="M12.5 12.5l15 15M27.5 12.5l-15 15" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" /> };
  if (n.includes("لینکدین"))
    return {
      bg: C.deep,
      glyph: (
        <text x="20" y="26" textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff" fontFamily="inherit">
          in
        </text>
      ),
    };
  if (n.includes("یوتیوب"))
    return { bg: C.rose, glyph: <path d="M16 13.5 28 20l-12 6.5Z" fill={C.pink} /> };
  if (n.includes("خبرنامه") || n.includes("ایمیل"))
    return {
      bg: C.accent,
      glyph: (
        <>
          <rect x="10" y="13" width="20" height="15" rx="4" fill="none" stroke={C.purple} strokeWidth="2.4" />
          <path d="M11.5 15.5 20 21.5l8.5-6" fill="none" stroke={C.purple} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </>
      ),
    };
  if (n.includes("نظر"))
    return { bg: C.surface, glyph: <path d="M10 13h20v12H18l-5 4v-4h-3Z" fill={C.purple} opacity="0.85" /> };
  return null;
}

/** Platform mark (Instagram, Telegram, X, LinkedIn, YouTube, newsletter, comments) — falls back to a flat logo. */
export function PlatformMark({ platform, className }: { platform: string } & Base) {
  const s = platformStyle(platform);
  if (!s) return <FlatLogo name={platform} className={className} />;
  return (
    <svg viewBox="0 0 40 40" className={cn("block shrink-0", className)} aria-hidden="true">
      <rect width="40" height="40" rx="11" fill={s.bg} />
      {s.glyph}
    </svg>
  );
}

/* ------------------------------- flat products ----------------------------- */

function ProductGlyph({ kind }: { kind: string }) {
  if (kind === "hoodie" || kind === "shirt")
    return (
      <>
        <path d="M23 22 11 31l4.5 6L24 30Z" fill={C.purple} />
        <path d="M41 22 53 31l-4.5 6L40 30Z" fill={C.purple} />
        <path d="M22.5 20Q32 16 41.5 20L45.5 51H18.5Z" fill={C.purple} />
        {kind === "hoodie" && (
          <path d="M25 20q7-9 14 0" fill="none" stroke={C.cream} strokeWidth="2.6" strokeLinecap="round" />
        )}
        <path d="M27 41h10" stroke={C.cream} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M30 22v6M34 22v6" stroke={C.cream} strokeWidth="2" strokeLinecap="round" opacity="0.8" />
      </>
    );
  if (kind === "candle")
    return (
      <>
        <path d="M32 13q5 6 0 10-5-4 0-10Z" fill={C.yellow} />
        <rect x="22" y="26" width="20" height="26" rx="6" fill={C.white} stroke={C.pink} strokeWidth="2.6" />
        <rect x="22" y="35" width="20" height="9" fill={C.pink} opacity="0.92" />
        <path d="M32 24v3" stroke={C.ink} strokeWidth="2" strokeLinecap="round" />
      </>
    );
  if (kind === "pants")
    return (
      <>
        <path d="M22 13h20l2 39h-8L32 31l-4 21h-8Z" fill={C.blue} />
        <path d="M22 19h20" stroke={C.white} strokeWidth="2.4" opacity="0.85" />
      </>
    );
  if (kind === "bag")
    return (
      <>
        <path d="M24 26q0-13 8-13t8 13" fill="none" stroke={C.deep} strokeWidth="3" strokeLinecap="round" />
        <path d="M18 25h28l2 27H16Z" fill={C.deep} />
        <path d="M23 34h18" stroke={C.cream} strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
      </>
    );
  if (kind === "course")
    return (
      <>
        <rect x="18" y="13" width="28" height="38" rx="4" fill={C.purple} />
        <rect x="18" y="13" width="6.5" height="38" rx="3" fill={C.deep} />
        <rect x="28" y="23" width="13" height="4" rx="2" fill={C.cream} />
        <rect x="28" y="31" width="9" height="4" rx="2" fill={C.cream} opacity="0.65" />
      </>
    );
  return null;
}

const PRODUCT_TILES: Record<string, string> = {
  hoodie: C.accent,
  shirt: C.accent,
  candle: C.rose,
  pants: C.sky,
  bag: C.cream,
  course: C.accent,
};

/** Flat product illustration (hoodie, candle, pants, bag, course). */
export function FlatProduct({ kind = "hoodie", className }: { kind?: string } & Base) {
  return (
    <svg viewBox="0 0 64 64" className={cn("block shrink-0", className)} aria-hidden="true">
      <rect width="64" height="64" rx="16" fill={PRODUCT_TILES[kind] ?? C.accent} />
      <ProductGlyph kind={kind} />
    </svg>
  );
}

/* --------------------------- docs / search scene --------------------------- */

/** Flat doc-stack + magnifier illustration for the "ask your docs" demos. */
export function FlatDocArt({ className }: Base) {
  return (
    <svg viewBox="0 0 140 92" className={cn("block", className)} aria-hidden="true">
      <circle cx="24" cy="22" r="4" fill={C.yellow} />
      <rect x="22" y="18" width="50" height="64" rx="10" fill={C.plum} opacity="0.55" transform="rotate(-8 47 50)" />
      <g transform="rotate(3 70 46)">
        <rect x="42" y="12" width="54" height="68" rx="10" fill={C.white} stroke="#d9d1ea" strokeWidth="1.5" />
        <rect x="52" y="24" width="34" height="5" rx="2.5" fill={C.plum} />
        <rect x="52" y="34" width="26" height="5" rx="2.5" fill={C.plum} opacity="0.75" />
        <rect x="52" y="44" width="30" height="5" rx="2.5" fill={C.plum} opacity="0.5" />
        <rect x="52" y="58" width="20" height="7" rx="3.5" fill={C.accent} />
      </g>
      <circle cx="100" cy="46" r="16" fill={C.accent} stroke={C.purple} strokeWidth="5" />
      <circle cx="100" cy="46" r="4.2" fill={C.pink} />
      <path d="M112 58l13 12" stroke={C.purple} strokeWidth="6.5" strokeLinecap="round" />
    </svg>
  );
}

/** Flat mini page thumbnail (used inside browser mockups). */
export function FlatPageArt({ name, className }: { name: string } & Base) {
  const h = hash(name);
  const bg = [C.accent, C.rose, C.sky, C.sand, C.mint][h % 5];
  const fg = [C.purple, C.pink, C.blue, C.orange, C.green][h % 5];
  return (
    <svg viewBox="0 0 120 76" className={cn("block w-full", className)} aria-hidden="true">
      <rect width="120" height="76" rx="12" fill={bg} />
      <rect x="14" y="14" width="34" height="34" rx="9" fill={fg} opacity="0.9" />
      <rect x="56" y="16" width="48" height="7" rx="3.5" fill={fg} opacity="0.55" />
      <rect x="56" y="29" width="36" height="6" rx="3" fill={fg} opacity="0.35" />
      <rect x="14" y="56" width="92" height="8" rx="4" fill={fg} opacity="0.25" />
    </svg>
  );
}
