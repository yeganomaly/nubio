"use client";

import * as React from "react";
import { Ghost } from "@/components/ghost";
import { ServiceDemoDialog, type DemoSubject } from "@/components/service-demo-dialog";
import { CATEGORIES } from "@/lib/nubio";

type OrbitItem = { label: string; title: string; dot: string };

const ITEMS: OrbitItem[] = [
  { label: "مینی‌اپ", title: "مینی‌اپ فروش تلگرامی", dot: "bg-pink" },
  { label: "ایجنت حقوقی", title: "کتابخانه شخصی و ایجنت حقوقی", dot: "bg-[#e4c85a]" },
  { label: "سوشال منیجر", title: "سوشال منیجر", dot: "bg-primary" },
  { label: "دایرکت", title: "ایجنت پاسخگوی دایرکت اینستاگرام", dot: "bg-[#2fbf71]" },
  { label: "اتوماسیون", title: "گردش‌کار n8n و Make", dot: "bg-[#ff8a3d]" },
  { label: "منشی صوتی", title: "منشی صوتی و ایجنت تماس", dot: "bg-[#3fa9f5]" },
];

function resolve(title: string): DemoSubject | null {
  for (const c of CATEGORIES) {
    const s = c.services.find((x) => x.title === title);
    if (s) return { title: s.title, desc: s.desc, category: c.title };
  }
  return null;
}

/* -------------------------------------------------------------------------- */
/* deterministic pseudo-random layout: 4 orbits, 1–2 chips per orbit,         */
/* each orbit its own direction + speed + start angle                         */
/* -------------------------------------------------------------------------- */

function mulberry32(a: number) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Placed = { item: OrbitItem; angle: number };
type Ring = {
  key: string;
  size: number;
  dur: number;
  dir: "normal" | "reverse";
  dashed: boolean;
  chips: Placed[];
  satellites: number[];
};

const ORBIT_SIZES = [46, 59, 72, 84]; // % of the orbit area
const SEED = 20261216;

function buildRings(): Ring[] {
  const rnd = mulberry32(SEED);

  // which orbits hold two chips and which hold one: [2, 2, 1, 1] in random order
  const counts = [2, 2, 1, 1];
  for (let i = counts.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [counts[i], counts[j]] = [counts[j], counts[i]];
  }

  // random order of chips
  const items = [...ITEMS];
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }

  return ORBIT_SIZES.map((size, ri) => {
    const base = Math.round(rnd() * 360);
    const chips: Placed[] = [];
    for (let k = 0; k < counts[ri]; k++) {
      const item = items.shift();
      if (!item) break;
      const jitter = counts[ri] > 1 ? Math.round((rnd() - 0.5) * 18) : 0;
      chips.push({ item, angle: (base + k * 180 + jitter + 720) % 360 });
    }
    return {
      key: `ring-${ri}`,
      size,
      dur: 24 + Math.round(rnd() * 30), // 24–54s
      dir: rnd() > 0.5 ? "normal" : "reverse",
      dashed: ri === ORBIT_SIZES.length - 1 || rnd() > 0.55,
      chips,
      // a small "moon" dot on orbits that only carry a single chip
      satellites: counts[ri] === 1 ? [(base + 180 + Math.round(rnd() * 40)) % 360] : [],
    };
  });
}

const RINGS = buildRings();

/**
 * Hero visual: the ghost in the middle of several orbits. Each orbit spins at
 * its own speed and direction and carries one or two service chips. Hovering
 * the area pauses every orbit; hovering a chip enlarges it; clicking a chip
 * opens that service's mini demo.
 */
export function HeroOrbit() {
  const [active, setActive] = React.useState<DemoSubject | null>(null);

  return (
    <div className="orbit-card relative mx-auto aspect-square w-full" role="group" aria-label="خدمات NUBIO">
      {/* static orbit lines */}
      {RINGS.map((r) => (
        <div
          key={`line-${r.key}`}
          aria-hidden="true"
          className={`pointer-events-none absolute left-1/2 top-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border ${
            r.dashed ? "border-dashed border-white/30" : "border-white/15"
          }`}
          style={{ width: `${r.size}%` }}
        />
      ))}

      <Ghost
        mood="idle"
        track
        float
        title="کرکتر NUBIO: یه شبح سفید با گونه‌های صورتی"
        className="absolute left-1/2 top-1/2 z-[1] size-[40%] -translate-x-1/2 -translate-y-1/2 drop-shadow-[5px_9px_0_rgba(20,17,43,0.22)]"
      />

      {RINGS.map((r) => (
        <div
          key={r.key}
          className="orbit pointer-events-none absolute left-1/2 top-1/2 z-[2] aspect-square"
          style={{
            width: `${r.size}%`,
            transform: "translate(-50%, -50%)",
            animationDuration: `${r.dur}s`,
            animationDirection: r.dir,
          }}
        >
          {r.satellites.map((deg) => (
            <span
              key={deg}
              aria-hidden="true"
              className="orbit-sat size-1.5 rounded-full bg-white/60"
              style={{ ["--a" as string]: `${deg}deg` }}
            />
          ))}

          {r.chips.map(({ item, angle }) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setActive(resolve(item.title))}
              aria-label={`دموی ${item.title}`}
              className="orbit-item pointer-events-auto absolute left-1/2 top-1/2 inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-white px-2.5 py-1.5 text-[0.58rem] font-bold text-foreground shadow-[4px_4px_0_rgba(20,17,43,0.3)] sm:gap-1.5 sm:px-3.5 sm:py-2 sm:text-[0.72rem]"
              style={{ ["--a" as string]: `${angle}deg` }}
            >
              <span className={`size-1.5 shrink-0 rounded-full sm:size-2 ${item.dot}`} aria-hidden="true" />
              {item.label}
            </button>
          ))}
        </div>
      ))}

      <ServiceDemoDialog subject={active} onClose={() => setActive(null)} />
    </div>
  );
}
