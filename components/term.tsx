"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { Typeset } from "@/components/typeset";

/**
 * A technical term that teaches itself.
 *
 * Positioning is measured rather than declared. A purely CSS tooltip anchored
 * to the term overflows whenever the term sits near a viewport edge, and no
 * media query can fix that because it depends on where the word landed after
 * line wrapping. So the panel is fixed-positioned and clamped into the
 * viewport on open, with the arrow tracking back to the term.
 *
 * Hover shows it on a mouse, focus shows it on a keyboard, and tap pins it on
 * touch, where hover does not exist.
 */

const GAP = 10;
const EDGE = 8;
/** Design cap. Long definitions should wrap, not stretch across a wide screen. */
const MAX_W = 320;

export function Term({
  children,
  definition,
}: {
  children: React.ReactNode;
  definition: string;
}) {
  const id = useId();
  const anchor = useRef<HTMLButtonElement>(null);
  const tip = useRef<HTMLSpanElement>(null);

  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const shown = open || pinned;

  const place = useCallback(() => {
    const a = anchor.current;
    const t = tip.current;
    if (!a || !t) return;

    const r = a.getBoundingClientRect();
    const vw = document.documentElement.clientWidth;
    const vh = document.documentElement.clientHeight;

    // Constrain the width *before* measuring. Setting max-width afterwards can
    // let the panel grow past the width the position was computed against.
    t.style.maxWidth = `${Math.min(MAX_W, vw - EDGE * 2)}px`;
    const w = t.offsetWidth;
    const h = t.offsetHeight;

    // Prefer above; flip below when there is not room.
    const above = r.top - GAP - h >= EDGE;
    const top = above ? r.top - GAP - h : Math.min(r.bottom + GAP, vh - h - EDGE);

    // Centre on the term, then pull back inside both edges.
    const ideal = r.left + r.width / 2 - w / 2;
    const left = Math.max(EDGE, Math.min(ideal, vw - w - EDGE));

    t.style.left = `${left}px`;
    t.style.top = `${top}px`;
    t.dataset.side = above ? "top" : "bottom";

    // Arrow points back at the term even after clamping.
    const arrow = r.left + r.width / 2 - left;
    t.style.setProperty("--arrow-x", `${Math.max(14, Math.min(arrow, w - 14))}px`);
  }, []);

  useLayoutEffect(() => {
    if (shown) place();
  }, [shown, place]);

  useEffect(() => {
    if (!shown) return;

    const onScroll = () => place();
    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll, { capture: true });
      window.removeEventListener("resize", onScroll);
    };
  }, [shown, place]);

  useEffect(() => {
    if (!pinned) return;

    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPinned(false);
    const onPointer = (e: PointerEvent) => {
      if (!anchor.current?.contains(e.target as Node)) setPinned(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [pinned]);

  return (
    <>
      <button
        ref={anchor}
        type="button"
        className="term"
        aria-describedby={shown ? id : undefined}
        aria-expanded={pinned}
        onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setPinned((p) => !p)}
      >
        {children}
      </button>
      <span
        ref={tip}
        id={id}
        role="tooltip"
        className="term-tip"
        data-open={shown ? "true" : undefined}
      >
        <Typeset text={definition} />
      </span>
    </>
  );
}
