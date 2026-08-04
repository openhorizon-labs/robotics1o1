import { Term } from "@/components/term";
import { define } from "@/lib/glossary";

/** Built fresh per call — a shared global regex carries `lastIndex` between calls. */
const mark = () => /\[\[([^\]]+)\]\]/g;

function split(inner: string): [lookup: string, shown: string] {
  const i = inner.indexOf("|");
  return i === -1 ? [inner, inner] : [inner.slice(0, i), inner.slice(i + 1)];
}

/**
 * Renders lesson text, turning [[term]] and [[key|shown text]] markers into
 * hoverable definitions. Parsing happens on the server; only the individual
 * terms are client components.
 */
export function Prose({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;

  for (const m of text.matchAll(mark())) {
    const at = m.index;
    if (at > last) parts.push(text.slice(last, at));

    const [lookup, shown] = split(m[1]);
    const definition = define(lookup);

    parts.push(
      definition ? (
        <Term key={at} definition={definition}>
          {shown}
        </Term>
      ) : (
        shown
      ),
    );

    last = at + m[0].length;
  }

  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

/** Strips markers, for metadata and anywhere plain text is required. */
export function plain(text: string) {
  return text.replace(mark(), (_, inner: string) => split(inner)[1]);
}
