"use client";

import { useRef } from "react";
import { useRichMotion } from "@/lib/useRichMotion";
import { playSound } from "@/lib/sound";

type Props = {
  children: React.ReactNode;
  className?: string;
  rotate?: number;
  style?: React.CSSProperties;
};

/**
 * A collage piece you can actually pick up and move — like a real
 * object on a desk, not a hover trick. Pointer Events cover mouse,
 * touch and pen in one code path. There's no snap-back: whatever you
 * drop stays put, because scrapbooks don't reorganize themselves.
 * Static (non-draggable) on touch screens — where grabbing a piece would
 * hijack the page scroll and block taps on the project link — and under
 * prefers-reduced-motion.
 */
export default function DraggablePiece({ children, className = "", rotate = 0, style }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const drag = useRef<{ active: boolean; sx: number; sy: number; px: number; py: number; lastX: number; tilt: number }>({
    active: false,
    sx: 0,
    sy: 0,
    px: 0,
    py: 0,
    lastX: 0,
    tilt: 0,
  });
  // static unless there is a mouse and motion is allowed
  const reducedMotion = !useRichMotion();

  function apply(lift: boolean, animate = false) {
    const el = ref.current;
    if (!el) return;
    el.style.transition = animate
      ? "transform 280ms cubic-bezier(0.16, 1, 0.3, 1), filter 280ms cubic-bezier(0.16, 1, 0.3, 1)"
      : "filter 200ms ease";
    const angle = rotate + (lift ? drag.current.tilt : 0);
    el.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0) rotate(${angle}deg) scale(${lift ? 1.045 : 1})`;
    el.style.filter = lift ? "drop-shadow(0 18px 26px rgba(0, 0, 0, 0.55))" : "";
    el.style.zIndex = lift ? "30" : "1";
  }

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (reducedMotion) return;
    // These pieces often sit inside a clickable card (e.g. a project
    // link) — picking one up must never trigger that navigation.
    e.stopPropagation();
    drag.current = {
      active: true,
      sx: e.clientX,
      sy: e.clientY,
      px: pos.current.x,
      py: pos.current.y,
      lastX: e.clientX,
      tilt: 0,
    };
    ref.current?.setPointerCapture(e.pointerId);
    apply(true, true);
    playSound("click");
  }

  function onClick(e: React.MouseEvent<HTMLDivElement>) {
    // When dragging is off (touch / reduced motion) — let the
    // click pass through to whatever the piece sits inside (e.g. a
    // project link), so functionality never depends on this motion.
    if (reducedMotion) return;
    e.preventDefault();
    e.stopPropagation();
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!drag.current.active) return;
    // a collage shrunk to fit a small screen (CollageFrame) moves pieces
    // in its own, larger units — divide so the piece stays under the cursor
    const scale = Number(ref.current?.closest<HTMLElement>("[data-collage-scale]")?.dataset.collageScale) || 1;
    const vx = e.clientX - drag.current.lastX;
    drag.current.lastX = e.clientX;
    // gentle physical sway proportional to drag speed, damped smoothly
    const targetTilt = Math.max(-5, Math.min(5, vx * 0.28));
    drag.current.tilt += (targetTilt - drag.current.tilt) * 0.25;
    pos.current = {
      x: drag.current.px + (e.clientX - drag.current.sx) / scale,
      y: drag.current.py + (e.clientY - drag.current.sy) / scale,
    };
    apply(true, false);
  }

  function endDrag() {
    if (!drag.current.active) return;
    drag.current.active = false;
    drag.current.tilt = 0;
    apply(false, true);
    playSound("pop");
  }

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        transform: `rotate(${rotate}deg)`,
        touchAction: reducedMotion ? undefined : "none",
        cursor: reducedMotion ? undefined : "grab",
      }}
      data-cursor={reducedMotion ? undefined : "drag"}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
