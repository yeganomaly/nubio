"use client";

import * as React from "react";
import { Ghost } from "@/components/ghost";
import { ServiceDemoDialog, type DemoSubject } from "@/components/service-demo-dialog";
import { CATEGORIES } from "@/lib/nubio";

type OrbitItem = { label: string; title: string; dot: string };

const ITEMS: OrbitItem[] = [
  { label: "مینی‌اپ تلگرامی", title: "مینی‌اپ فروش تلگرامی", dot: "bg-pink" },
  { label: "ایجنت حقوقی", title: "کتابخانه شخصی و ایجنت حقوقی", dot: "bg-[#e4c85a]" },
  { label: "سوشال منیجر", title: "سوشال منیجر", dot: "bg-primary" },
  { label: "ایجنت دایرکت", title: "ایجنت پاسخگوی دایرکت اینستاگرام", dot: "bg-[#2fbf71]" },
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

/**
 * Hero visual: the ghost inside its purple card, with the service chips riding
 * a slow orbit around it. Hovering the card pauses the orbit; hovering a chip
 * enlarges it, and clicking it opens that service's mini demo.
 */
export function HeroOrbit() {
  const [active, setActive] = React.useState<DemoSubject | null>(null);
  const step = 360 / ITEMS.length;

  return (
    <div className="orbit-card group relative flex aspect-[1/1.04] items-center justify-center rounded-[2rem] bg-primary p-7 sm:p-8">
      <div
        className="dot-grid pointer-events-none absolute inset-0 rounded-[2rem] opacity-50"
        aria-hidden="true"
      />

      {/* orbit path + inner ring (behind the ghost) */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[86%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/30"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15"
        aria-hidden="true"
      />

      <Ghost
        mood="idle"
        track
        float
        title="کرکتر NUBIO: یه شبح سفید با گونه‌های صورتی"
        className="relative z-[1] size-[76%] drop-shadow-[5px_9px_0_rgba(20,17,43,0.22)]"
      />

      <div
        className="orbit pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[86%]"
        style={{ transform: "translate(-50%, -50%)" }}
        role="group"
        aria-label="خدمات NUBIO"
      >
        {/* satellites that make the rotation visible */}
        <span
          className="absolute left-1/2 top-0 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink"
          aria-hidden="true"
        />
        <span
          className="absolute bottom-0 left-1/2 size-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-white/70"
          aria-hidden="true"
        />

        {ITEMS.map((it, i) => (
          <button
            key={it.title}
            type="button"
            onClick={() => setActive(resolve(it.title))}
            aria-label={`دموی ${it.title}`}
            className="orbit-item pointer-events-auto absolute left-1/2 top-1/2 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-2.5 py-1.5 text-[0.62rem] font-bold text-foreground shadow-[4px_4px_0_rgba(20,17,43,0.3)] sm:px-3.5 sm:py-2 sm:text-[0.75rem]"
            style={{ ["--a" as string]: `${step * i}deg` }}
          >
            <span className={`size-1.5 shrink-0 rounded-full sm:size-2 ${it.dot}`} aria-hidden="true" />
            {it.label}
          </button>
        ))}
      </div>

      <ServiceDemoDialog subject={active} onClose={() => setActive(null)} />
    </div>
  );
}
