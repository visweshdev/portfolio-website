"use client";

import { useEffect, useRef } from "react";
import { ensureGsap, gsap } from "@/lib/gsapConfig";
import { useRichMotion } from "@/lib/useRichMotion";

/**
 * Wraps a button/link so it drifts smoothly toward the cursor on approach
 * using allocation-free `quickTo` tweens and springs back cleanly on leave.
 * Inert on touch devices and under prefers-reduced-motion.
 */
export default function Magnetic({
  children,
  strength = 0.35,
  className = "",
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const rich = useRichMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !rich) return;
    ensureGsap();

    const moveX = gsap.quickTo(el, "x", { duration: 0.32, ease: "power3.out" });
    const moveY = gsap.quickTo(el, "y", { duration: 0.32, ease: "power3.out" });

    function onMove(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      const rect = el!.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * strength;
      const y = (e.clientY - rect.top - rect.height / 2) * strength;
      moveX(x);
      moveY(y);
    }

    function onLeave() {
      gsap.to(el, { x: 0, y: 0, duration: 0.75, ease: "elastic.out(1, 0.45)", overwrite: "auto" });
    }

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf(el);
      gsap.set(el, { clearProps: "transform" });
    };
  }, [rich, strength]);

  return (
    <div ref={ref} className={`inline-block will-change-transform ${className}`}>
      {children}
    </div>
  );
}
