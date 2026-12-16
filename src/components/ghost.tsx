"use client";

import * as React from "react";
import { cn } from "cn";

export type GhostMood = "idle" | "happy" | "think" | "sleep" | "lost";

/** the original NUBIO ghost silhouette (v1) */
export const GHOST_BODY_PATH =
  "M95 6.5 C112 5.5 132 11 148 25 C162 36 171 52 173 72 C175 86 172 99 168 109 C166 117 164 121 161 122.5 C155 124.5 151 120 148.5 114 C145 105 137 97 125 95.5 C119 95 114 98 111 103 C104 116 96 131 88 145 C80 160 72 176 67.5 191 C64 201 62 211 56.5 213.5 C51 215 47.5 207 48 198 C50 184 52 164 52 144 C52 130 51 118 51 107 C51 88 53 72 58 58 C64 38 77 16 95 6.5 Z";

type GhostProps = {
  mood?: GhostMood;
  className?: string;
  /** eyes follow the pointer on fine-pointer devices (disabled for reduced motion) */
  track?: boolean;
  /** very gentle idle drift — use on hero / CTA only */
  float?: boolean;
  title?: string;
};

/**
 * NUBIO character — the original ghost silhouette with two calm pill eyes
 * (no blush, no mouth). Calm blink, gentle drift, eyes follow the pointer.
 */
export function Ghost({
  mood = "idle",
  className,
  track = false,
  float = false,
  title,
}: GhostProps) {
  const svgRef = React.useRef<SVGSVGElement | null>(null);
  const eyesRef = React.useRef<SVGGElement | null>(null);

  React.useEffect(() => {
    if (!track) return;
    const svg = svgRef.current;
    if (!svg) return;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (coarse || reduce) return;

    let raf = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    const tick = () => {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      eyesRef.current?.setAttribute(
        "transform",
        `translate(${cx.toFixed(2)} ${cy.toFixed(2)})`
      );
      if (Math.abs(tx - cx) > 0.04 || Math.abs(ty - cy) > 0.04) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      const r = svg.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const nx =
        (e.clientX - (r.left + r.width / 2)) / Math.max(1, window.innerWidth / 2);
      const ny =
        (e.clientY - (r.top + r.height * 0.42)) / Math.max(1, window.innerHeight / 2);
      tx = Math.max(-1, Math.min(1, nx)) * 2.1;
      ty = Math.max(-1, Math.min(1, ny)) * 1.5;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [track]);

  const closedHappy = mood === "happy";
  const sleeping = mood === "sleep";
  const eyeOffset = mood === "think" ? -1.4 : 0;

  return (
    <svg
      ref={svgRef}
      data-ghost=""
      viewBox="0 0 220 220"
      className={cn("block", className)}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <g className={float ? "ghost-bob" : undefined}>
        <path className="ghost-body" d={GHOST_BODY_PATH} />

        {mood === "think" && (
          <g>
            <circle className="ghost-dot" cx="155" cy="23" r="2.2" />
            <circle className="ghost-dot" cx="163" cy="15" r="2.7" style={{ animationDelay: "180ms" }} />
            <circle className="ghost-dot" cx="171" cy="7" r="3.2" style={{ animationDelay: "360ms" }} />
          </g>
        )}
        {sleeping && (
          <g>
            <circle className="ghost-dot" cx="158" cy="25" r="2.6" />
            <circle className="ghost-dot" cx="166" cy="16" r="3.4" style={{ animationDelay: "300ms" }} />
            <circle className="ghost-dot" cx="175" cy="7" r="4.2" style={{ animationDelay: "600ms" }} />
          </g>
        )}
        {mood === "lost" && (
          <text x="152" y="36" fontSize="30" fontWeight="900" style={{ fill: "var(--pink)" }}>
            ؟
          </text>
        )}

        <g ref={eyesRef} data-ghost-eyes="">
          {closedHappy ? (
            <g className="ghost-blink">
              <path className="ghost-line" d="M97.5 46.5 Q104.2 39.5 111 46.5" strokeWidth={3.2} />
              <path className="ghost-line" d="M126 44.5 Q132.8 37.5 139.6 44.5" strokeWidth={3.2} />
            </g>
          ) : sleeping ? (
            <g>
              <path className="ghost-line" d="M97.5 44 Q104.2 50 111 44" strokeWidth={3} />
              <path className="ghost-line" d="M126 42 Q132.8 48 139.6 42" strokeWidth={3} />
            </g>
          ) : (
            <g transform={`translate(0 ${eyeOffset})`}>
              <g className="ghost-blink">
                <rect className="ghost-eye" x="99" y="36" width="10.4" height="17.5" rx="5.2" />
                <circle className="ghost-hi" cx="106.6" cy="41.4" r="1.5" />
              </g>
              <g className="ghost-blink" style={{ animationDelay: "40ms" }}>
                <rect className="ghost-eye" x="127.6" y="34" width="10.4" height="17.5" rx="5.2" />
                <circle className="ghost-hi" cx="135.2" cy="39.4" r="1.5" />
              </g>
            </g>
          )}
        </g>
      </g>
    </svg>
  );
}
