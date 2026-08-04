"use client";

import { useEffect, useId, useRef, useState } from "react";

/**
 * A technical term that teaches itself.
 *
 * Hover shows the definition on a mouse. Keyboard focus shows it too, and a
 * tap toggles it on touch, where hover does not exist. The definition is a
 * real tooltip node rather than a title attribute so it can be styled and read
 * by assistive technology.
 */
export function Term({
  children,
  definition,
}: {
  children: React.ReactNode;
  definition: string;
}) {
  const id = useId();
  const [pinned, setPinned] = useState(false);
  const wrap = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!pinned) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPinned(false);
    };
    const onPointer = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setPinned(false);
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [pinned]);

  return (
    <span ref={wrap} className="term-wrap">
      <button
        type="button"
        className="term"
        aria-describedby={id}
        aria-expanded={pinned}
        onClick={() => setPinned((p) => !p)}
      >
        {children}
      </button>
      <span
        id={id}
        role="tooltip"
        className="term-tip"
        data-pinned={pinned ? "true" : undefined}
      >
        {definition}
      </span>
    </span>
  );
}
