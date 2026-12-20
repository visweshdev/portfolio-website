"use client";

import { useEffect, useRef } from "react";
import ScrambleLabel from "@/components/ScrambleLabel";
import { ensureGsap, motionAllowed, ScrollTrigger } from "@/lib/gsapConfig";

type Props = {
  index: string;
  title: string;
  className?: string;
};

/** Consistent "02 / SELECTED WORKS" heading marker used before each section. The rule draws in as the title decodes. */
export default function SectionLabel({ index, title, className = "" }: Props) {
  const ruleRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const rule = ruleRef.current;
    if (!rule || !motionAllowed()) return;
    const g = ensureGsap();
    g.set(rule, { scaleX: 0, transformOrigin: "left center" });
    let tween: gsap.core.Tween | null = null;
    const trigger = ScrollTrigger.create({
      trigger: rule,
      start: "top 92%",
      once: true,
      onEnter: () => {
        tween = g.to(rule, { scaleX: 1, duration: 0.75, ease: "expo.out", clearProps: "transform" });
      },
    });
    return () => {
      trigger.kill();
      tween?.kill();
      g.set(rule, { clearProps: "transform" });
    };
  }, []);

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className="label-mono text-accent">{index}</span>
      <span ref={ruleRef} className="h-px w-8 bg-fg-faint" aria-hidden="true" />
      <ScrambleLabel text={title} className="label-mono" />
    </div>
  );
}
