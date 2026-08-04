"use client";

import { useEffect, useRef, useState } from "react";
import { Prose } from "@/components/prose";

/**
 * A three-link planar arm posed by how much of the course is finished.
 *
 * At 0% it sits stowed at home position, tool pointing down beside the base.
 * At 100% it is fully extended across the workspace. The dashed arc is the
 * travel still remaining — the progress bar, drawn in the subject's own
 * vocabulary rather than as a filled rectangle.
 *
 * The pose is tweened in JS rather than by CSS: the `d` property is not
 * transitionable in every browser, and joint angles should interpolate in
 * joint space anyway, the way a real move does.
 */

// Base sits centre-bottom so the full reach envelope fits the frame as a
// symmetric semicircle, the way a workcell drawing shows it.
const BASE = { x: 158, y: 200 };
const L = [70, 58, 30];

// [shoulder, elbow, wrist] in degrees, each relative to the previous link.
const HOME = [118, -128, -72];
const EXTENDED = [50, -32, -16];

const REACH = L[0] + L[1] + L[2];
const DURATION = 1150;

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function solve(t: number) {
  const joints = HOME.map((home, i) => lerp(home, EXTENDED[i], t));

  const points = [BASE];
  let cumulative = 0;
  for (let i = 0; i < joints.length; i++) {
    cumulative += joints[i];
    const rad = (cumulative * Math.PI) / 180;
    const prev = points[i];
    points.push({
      x: prev.x + L[i] * Math.cos(rad),
      y: prev.y - L[i] * Math.sin(rad),
    });
  }

  return { joints, points, tipAngle: cumulative };
}

function gripper(tip: { x: number; y: number }, angle: number) {
  const rad = (angle * Math.PI) / 180;
  const nx = -Math.sin(rad);
  const ny = -Math.cos(rad);
  const dx = Math.cos(rad);
  const dy = -Math.sin(rad);
  return [-1, 1].map((side) => {
    const ax = tip.x + nx * 6.5 * side;
    const ay = tip.y + ny * 6.5 * side;
    return `M ${ax.toFixed(1)} ${ay.toFixed(1)} L ${(ax + dx * 9).toFixed(1)} ${(
      ay +
      dy * 9
    ).toFixed(1)}`;
  });
}

/** Ease-out quint — decelerates into position like a damped joint. */
function ease(x: number) {
  return 1 - Math.pow(1 - x, 5);
}

function useTween(target: number) {
  const [value, setValue] = useState(0);
  const latest = useRef(0);
  const frame = useRef(0);

  useEffect(() => {
    // Reduced motion collapses the travel time to zero; the first frame lands
    // on target. Everything still happens in the rAF callback, never inline.
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 0
      : DURATION;

    const from = latest.current;
    let start: number | null = null;

    const step = (now: number) => {
      if (start === null) start = now;
      const t = duration === 0 ? 1 : Math.min(1, (now - start) / duration);
      const next = lerp(from, target, ease(t));
      latest.current = next;
      setValue(next);
      if (t < 1) frame.current = requestAnimationFrame(step);
    };

    frame.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame.current);
  }, [target]);

  return value;
}

export function Arm({ progress }: { progress: number }) {
  const t = useTween(progress);

  const { joints, points, tipAngle } = solve(t);
  const tip = points[3];
  const goal = solve(1).points[3];

  const path = points.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" L ");

  return (
    <figure className="m-0">
      <div className="grid-field relative border border-hair bg-panel">
        <svg
          viewBox="0 0 320 250"
          className="h-auto w-full"
          role="img"
          aria-label={`Arm posed at ${Math.round(progress * 100)} percent of the course`}
        >
          {/* Reach envelope — construction geometry, drawn as a dimension line. */}
          <path
            d={`M ${BASE.x + REACH} ${BASE.y} A ${REACH} ${REACH} 0 0 0 ${
              BASE.x - REACH
            } ${BASE.y}`}
            fill="none"
            stroke="var(--color-measure)"
            strokeWidth="1"
            strokeDasharray="2 5"
            opacity="0.28"
          />

          {/* Travel still to go: current tool position to full extension. */}
          {t < 0.995 && (
            <path
              d={`M ${tip.x.toFixed(1)} ${tip.y.toFixed(1)} Q ${(
                (tip.x + goal.x) / 2
              ).toFixed(1)} ${((tip.y + goal.y) / 2 - 26).toFixed(1)} ${goal.x.toFixed(
                1,
              )} ${goal.y.toFixed(1)}`}
              fill="none"
              stroke="var(--color-ink)"
              strokeWidth="1"
              strokeDasharray="3 4"
              opacity="0.3"
            />
          )}

          {/* Ground line and pedestal. */}
          <line
            x1="10"
            y1={BASE.y}
            x2="310"
            y2={BASE.y}
            stroke="var(--color-ink)"
            strokeWidth="1"
            opacity="0.35"
          />
          <path
            d={`M ${BASE.x - 19} ${BASE.y} L ${BASE.x - 12} ${BASE.y - 17} L ${
              BASE.x + 12
            } ${BASE.y - 17} L ${BASE.x + 19} ${BASE.y} Z`}
            fill="var(--color-ink)"
          />

          {/* The links. */}
          <path
            d={`M ${path}`}
            fill="none"
            stroke="var(--color-ink)"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Revolute joints, drawn open the way a mechanism diagram draws them. */}
          {points.slice(0, 3).map((p, i) => (
            <circle
              key={i}
              cx={p.x}
              cy={p.y}
              r="6"
              fill="var(--color-panel)"
              stroke="var(--color-ink)"
              strokeWidth="2.5"
            />
          ))}

          {/* Tool. The one place the signal colour appears in the drawing. */}
          {gripper(tip, tipAngle).map((d, i) => (
            <path
              key={i}
              d={d}
              stroke="var(--color-signal)"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
          ))}
        </svg>

        <span className="t-legend absolute top-3 left-3 text-muted">
          <Prose text="[[SERVO ON]] · [[3R PLANAR]]" />
        </span>
      </div>

      <figcaption className="mt-3 flex flex-wrap items-baseline gap-x-6 gap-y-1">
        {joints.map((angle, i) => (
          <span key={i} className="t-data text-sm text-measure">
            θ<sub className="text-[0.6em]">{i + 1}</sub>{" "}
            {angle >= 0 ? "+" : "−"}
            {Math.abs(angle).toFixed(1).padStart(4, "0")}°
          </span>
        ))}
        <span className="t-legend ml-auto text-muted">
          {t < 0.01 ? "Home position" : t > 0.995 ? "Full extension" : "In travel"}
        </span>
      </figcaption>
    </figure>
  );
}
