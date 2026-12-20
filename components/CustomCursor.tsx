"use client";

import { useEffect, useRef } from "react";
import { ensureGsap, gsap } from "@/lib/gsapConfig";
import { useFinePointer } from "@/lib/usePointerType";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * Dual-layer telemetry cursor: a crisp inner core paired with a soft
 * trailing ring. Stays hidden until the first mouse move (never sits at
 * 0,0 on load), adapts to `data-cursor="link"` vs `data-cursor="drag"`,
 * and compresses cleanly on press. Snaps without chasing lag under
 * prefers-reduced-motion.
 */
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const isFinePointer = useFinePointer();
  const reducedMotion = useReducedMotion();
  const active = isFinePointer;

  useEffect(() => {
    if (!active) return;
    ensureGsap();
    document.documentElement.classList.add("has-custom-cursor");

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const coreLag = reducedMotion ? 0.01 : 0.09;
    const ringLag = reducedMotion ? 0.01 : 0.24;
    const dotX = gsap.quickTo(dot, "x", { duration: coreLag, ease: "power3.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: coreLag, ease: "power3.out" });
    const ringX = gsap.quickTo(ring, "x", { duration: ringLag, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: ringLag, ease: "power3.out" });

    let seen = false;

    function setState(attr: string, value: string | null) {
      if (value) {
        dot!.setAttribute(attr, value);
        ring!.setAttribute(attr, value);
      } else {
        dot!.removeAttribute(attr);
        ring!.removeAttribute(attr);
      }
    }

    function onMove(e: MouseEvent) {
      if (!seen) {
        seen = true;
        gsap.set([dot, ring], { x: e.clientX, y: e.clientY });
        gsap.to([dot, ring], { opacity: 1, duration: 0.22, ease: "power2.out" });
      }
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
    }

    function onOver(e: MouseEvent) {
      const target = (e.target as HTMLElement)?.closest?.("[data-cursor]");
      const mode = target?.getAttribute("data-cursor") || null;
      setState("data-hovering", mode ? mode : null);
    }

    function onDown() {
      setState("data-pressed", "true");
    }
    function onUp() {
      setState("data-pressed", null);
    }

    function onLeaveWindow() {
      gsap.to([dot, ring], { opacity: 0, duration: 0.2, overwrite: "auto" });
    }
    function onEnterWindow() {
      if (!seen) return;
      gsap.to([dot, ring], { opacity: 1, duration: 0.2, overwrite: "auto" });
    }

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeaveWindow);
    document.documentElement.addEventListener("mouseenter", onEnterWindow);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeaveWindow);
      document.documentElement.removeEventListener("mouseenter", onEnterWindow);
      gsap.killTweensOf([dot, ring]);
    };
  }, [active, reducedMotion]);

  if (!active) return null;

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
