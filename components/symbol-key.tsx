import { MathText, Tex } from "@/components/math";
import type { SymbolRow } from "@/lib/types";

/**
 * How to read the symbols: each one, how to say it, and what it means.
 * Open by default and written out in full, because a reader who does not
 * know what θ̇ means will not think to hover over it.
 *
 * `own` is what this example's letters stand for; `notation` is the general
 * conventions (dots, fractions, side-by-side letters) that it relies on.
 */
export function SymbolKey({
  title,
  own = [],
  notation,
  className = "",
}: {
  title: string;
  own?: SymbolRow[];
  notation: SymbolRow[];
  className?: string;
}) {
  const total = own.length + notation.length;
  if (!total) return null;
  const both = own.length > 0 && notation.length > 0;

  return (
    <details open className={`group ${className}`}>
      <summary className="flex list-none items-baseline gap-3 px-5 py-3 [&::-webkit-details-marker]:hidden">
        <span className="t-legend text-muted group-open:text-ink">{title}</span>
        <span className="t-data text-xs text-muted">{total}</span>
        <span
          aria-hidden
          className="t-data ml-auto text-xs text-hair transition-transform group-open:rotate-90"
        >
          ›
        </span>
      </summary>
      <div className="px-5 pb-3">
        {own.length > 0 && (
          <Rows label={both ? "Letters in this example" : null} rows={own} />
        )}
        {notation.length > 0 && (
          <Rows label={both ? "How the notation works" : null} rows={notation} />
        )}
      </div>
    </details>
  );
}

function Rows({ label, rows }: { label: string | null; rows: SymbolRow[] }) {
  return (
    <div className="[&+&]:mt-4">
      {label && <p className="t-legend pb-2 text-muted">{label}</p>}
      <ul className="grid gap-x-8 sm:grid-cols-2">
        {rows.map((row) => (
          <li
            key={row.tex}
            className="flex items-baseline gap-4 border-t border-hair py-3"
          >
            <span className="min-w-[3.25rem] shrink-0 text-[1.05rem] text-ink">
              <Tex tex={row.tex} />
            </span>
            <span className="min-w-0 text-[0.875rem] leading-snug">
              <span className="block font-medium text-ink">{row.say}</span>
              <span className="mt-0.5 block text-muted">
                <MathText text={row.means} />
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
