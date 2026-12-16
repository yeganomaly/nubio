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
  /** gentle idle float — use on hero / CTA only */
  float?: boolean;
  title?: string;
};

/**
 * NUBIO character — the original v1 ghost: glossy tilted eyes, pink cheeks,
 * a small smile, gentle blink + bob.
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
      tx = Math.max(-1, Math.min(1, nx)) * 2.6;
      ty = Math.max(-1, Math.min(1, ny)) * 1.9;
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
  const eyeOffset = mood === "think" ? -1.8 : 0;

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
          <text x="153" y="36" fontSize="30" fontWeight="900" style={{ fill: "var(--primary)" }}>
            ؟
          </text>
        )}

        <circle className="ghost-cheek" cx="98.7" cy="60" r="5.9" />
        <circle className="ghost-cheek" cx="141.6" cy="52.1" r="5.1" />

        <g ref={eyesRef} data-ghost-eyes="">
          {closedHappy ? (
            <>
              <path className="ghost-line" d="M96 47 Q104 38.5 112 47" strokeWidth={3.4} />
              <path className="ghost-line" d="M125 44 Q133 35.5 141 44" strokeWidth={3.4} />
            </>
          ) : sleeping ? (
            <>
              <path className="ghost-line" d="M96 45 Q104 51.5 112 45" strokeWidth={3.2} />
              <path className="ghost-line" d="M125 42 Q133 48.5 141 42" strokeWidth={3.2} />
            </>
          ) : (
            <g transform={`translate(0 ${eyeOffset})`}>
              <g transform="rotate(-12 104.3 45.4)">
                <g className="ghost-blink">
                  <rect className="ghost-eye" x="98.1" y="35.8" width="12.4" height="19.2" rx="6.2" />
                  <ellipse className="ghost-shine" cx="104.3" cy="51" rx="4.6" ry="3.2" />
                  <ellipse className="ghost-hi" cx="107.5" cy="40.2" rx="2.1" ry="3.1" />
                  <rect className="ghost-hi" x="100.3" y="48.2" width="2.4" height="4.6" rx="1.2" opacity=".85" />
                </g>
              </g>
              <g transform="rotate(-10 133.1 42.5)">
                <g className="ghost-blink" style={{ animationDelay: "40ms" }}>
                  <rect className="ghost-eye" x="127.1" y="32.8" width="12" height="19.4" rx="6" />
                  <ellipse className="ghost-shine" cx="133.1" cy="48.2" rx="4.4" ry="3.1" />
                  <ellipse className="ghost-hi" cx="136" cy="37.6" rx="2.1" ry="3.2" />
                  <rect className="ghost-hi" x="129.6" y="44" width="2.3" height="4.4" rx="1.15" opacity=".85" />
                </g>
              </g>
            </g>
          )}
        </g>

        {mood === "happy" ? (
          <path className="ghost-line" d="M116.5 55 Q122 65 127.5 55" strokeWidth={2.6} />
        ) : mood === "think" ? (
          <circle className="ghost-eye" cx="122" cy="60" r="1.7" />
        ) : sleeping ? (
          <path className="ghost-line" d="M118.5 58.5 Q122 61 125.5 58.5" strokeWidth={2} />
        ) : mood === "lost" ? (
          <path className="ghost-line" d="M116 58 q3 -3.4 6 0 q3 3.4 6 0" strokeWidth={2} />
        ) : (
          <path className="ghost-line" d="M119 57 Q122.3 62 125.6 57.4" strokeWidth={2.2} />
        )}
      </g>
    </svg>
  );
}
