"use client";

import * as React from "react";
import { cn } from "cn";
import { DEFAULT_BLOB_SEED, makeBlob } from "@/lib/blob";

export type GhostMood = "idle" | "happy" | "think" | "sleep" | "lost";

type GhostProps = {
  mood?: GhostMood;
  className?: string;
  /** blob seed — same seed = same deformed silhouette */
  seed?: number;
  /** eyes follow the pointer on fine-pointer devices (disabled for reduced motion) */
  track?: boolean;
  /** very gentle idle drift — use on hero / CTA only */
  float?: boolean;
  title?: string;
};

/**
 * NUBIO character — a random-looking "deformed" blob with two calm pill eyes.
 * The silhouette is generated from a seed (see lib/blob.ts); no blush, no mouth.
 */
export function Ghost({
  mood = "idle",
  className,
  seed = DEFAULT_BLOB_SEED,
  track = false,
  float = false,
  title,
}: GhostProps) {
  const svgRef = React.useRef<SVGSVGElement | null>(null);
  const eyesRef = React.useRef<SVGGElement | null>(null);
  const blob = React.useMemo(() => makeBlob(seed), [seed]);
  const fx = blob.face.x;
  const fy = blob.face.y;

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
  // eye centres (for the arc "closed" moods)
  const lcx = fx + 5.2;
  const lcy = fy + 8.75;
  const rcx = fx + 33.2;
  const rcy = fy + 6.75;
  const dotX = blob.bbox.maxX;
  const dotY = blob.bbox.minY;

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
        <path className="ghost-body" d={blob.d} />

        {mood === "think" && (
          <g>
            <circle className="ghost-dot" cx={dotX - 6} cy={dotY + 14} r="2.2" />
            <circle
              className="ghost-dot"
              cx={dotX + 2}
              cy={dotY + 5}
              r="2.7"
              style={{ animationDelay: "180ms" }}
            />
            <circle
              className="ghost-dot"
              cx={dotX + 9}
              cy={dotY - 4}
              r="3.2"
              style={{ animationDelay: "360ms" }}
            />
          </g>
        )}
        {sleeping && (
          <g>
            <circle className="ghost-dot" cx={dotX - 4} cy={dotY + 16} r="2.6" />
            <circle
              className="ghost-dot"
              cx={dotX + 3}
              cy={dotY + 8}
              r="3.4"
              style={{ animationDelay: "300ms" }}
            />
            <circle
              className="ghost-dot"
              cx={dotX + 9} cy={dotY - 1}
              r="4.2"
              style={{ animationDelay: "600ms" }}
            />
          </g>
        )}
        {mood === "lost" && (
          <text
            x={dotX + 6}
            y={dotY + 44}
            fontSize="28"
            fontWeight="900"
            style={{ fill: "var(--pink)" }}
          >
            ؟
          </text>
        )}

        <g ref={eyesRef} data-ghost-eyes="">
          {closedHappy ? (
            <g className="ghost-blink">
              <path
                className="ghost-line"
                d={`M${lcx - 6.7} ${lcy + 1.5} Q${lcx} ${lcy - 5.5} ${lcx + 6.7} ${lcy + 1.5}`}
                strokeWidth={3.2}
              />
              <path
                className="ghost-line"
                d={`M${rcx - 6.7} ${rcy + 1.5} Q${rcx} ${rcy - 5.5} ${rcx + 6.7} ${rcy + 1.5}`}
                strokeWidth={3.2}
              />
            </g>
          ) : sleeping ? (
            <g>
              <path
                className="ghost-line"
                d={`M${lcx - 6.7} ${lcy - 1} Q${lcx} ${lcy + 5} ${lcx + 6.7} ${lcy - 1}`}
                strokeWidth={3}
              />
              <path
                className="ghost-line"
                d={`M${rcx - 6.7} ${rcy - 1} Q${rcx} ${rcy + 5} ${rcx + 6.7} ${rcy - 1}`}
                strokeWidth={3}
              />
            </g>
          ) : (
            <g transform={`translate(0 ${eyeOffset})`}>
              <g className="ghost-blink">
                <rect className="ghost-eye" x={fx} y={fy} width="10.4" height="17.5" rx="5.2" />
                <circle className="ghost-hi" cx={fx + 7.6} cy={fy + 5.4} r="1.5" />
              </g>
              <g className="ghost-blink" style={{ animationDelay: "40ms" }}>
                <rect className="ghost-eye" x={fx + 28} y={fy - 2} width="10.4" height="17.5" rx="5.2" />
                <circle className="ghost-hi" cx={fx + 35.6} cy={fy + 3.4} r="1.5" />
              </g>
            </g>
          )}
        </g>
      </g>
    </svg>
  );
}
