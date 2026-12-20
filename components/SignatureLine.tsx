"use client";

import { useEffect, useRef } from "react";
import { ensureGsap, gsap } from "@/lib/gsapConfig";

const SECTORS = [
  { x: 400, label: "S1", threshold: 0.33 },
  { x: 760, label: "S2", threshold: 0.63 },
  { x: 1100, label: "S3", threshold: 0.91 },
];

/**
 * The site's recurring motif: a thin line that draws itself as you
 * scroll past it — read as a racetrack line, a timeline, and a signal
 * path all at once. A glowing leading telemetry dot rides the tip and
 * illuminates sector markers (S1–S3) as the line crosses them.
 */
export default function SignatureLine({ className = "" }: { className?: string }) {
  const pathRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);
  const haloRef = useRef<SVGCircleElement>(null);
  const sectorsRef = useRef<(SVGGElement | null)[]>([]);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    const dot = dotRef.current;
    const halo = haloRef.current;
    const wrap = wrapRef.current;
    if (!path || !wrap) return;
    ensureGsap();

    const length = path.getTotalLength();
    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      gsap.set(path, { strokeDashoffset: 0 });
      return;
    }

    const state = { progress: 0 };
    const tween = gsap.to(state, {
      progress: 1,
      ease: "none",
      onUpdate: () => {
        const p = state.progress;
        path.style.strokeDashoffset = String(length * (1 - p));
        const pt = path.getPointAtLength(p * length);
        const visible = p > 0.005 && p < 0.995 ? "1" : "0";
        if (dot) {
          dot.setAttribute("cx", String(pt.x));
          dot.setAttribute("cy", String(pt.y));
          dot.setAttribute("opacity", visible);
        }
        if (halo) {
          halo.setAttribute("cx", String(pt.x));
          halo.setAttribute("cy", String(pt.y));
          halo.setAttribute("opacity", visible === "1" ? "0.35" : "0");
        }
        SECTORS.forEach((s, i) => {
          const g = sectorsRef.current[i];
          if (!g) return;
          const active = p >= s.threshold;
          g.style.opacity = active ? "1" : "0.45";
          g.style.color = active ? "var(--color-accent)" : "var(--color-fg-faint)";
        });
      },
      scrollTrigger: {
        trigger: wrap,
        start: "top 85%",
        end: "bottom 40%",
        scrub: 0.6,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <div ref={wrapRef} className={`w-full ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1200 60" className="w-full h-auto overflow-visible" preserveAspectRatio="none">
        {/* faint ghost track underneath so the path feels grounded before draw-in */}
        <path
          d="M0 30 C 150 5, 260 55, 400 30 S 620 5, 760 30 850 50 950 28 1100 6 1200 30"
          fill="none"
          stroke="var(--color-fg-faint)"
          strokeOpacity="0.2"
          strokeWidth="1"
        />
        <path
          ref={pathRef}
          d="M0 30 C 150 5, 260 55, 400 30 S 620 5, 760 30 850 50 950 28 1100 6 1200 30"
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle ref={haloRef} cx="0" cy="30" r="8" fill="var(--color-accent)" opacity="0" />
        <circle ref={dotRef} cx="0" cy="30" r="3" fill="var(--color-accent-soft)" opacity="0" />
        {/* sector markers — illuminate as the racing line crosses them */}
        {SECTORS.map((s, i) => (
          <g
            key={s.label}
            ref={(el) => {
              sectorsRef.current[i] = el;
            }}
            style={{ opacity: 0.45, color: "var(--color-fg-faint)", transition: "opacity 220ms ease, color 220ms ease" }}
          >
            <line x1={s.x} y1="18" x2={s.x} y2="42" stroke="currentColor" strokeWidth="1" />
            <text x={s.x} y="14" fontSize="10" fontFamily="var(--font-mono)" fill="currentColor" textAnchor="middle">
              {s.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
