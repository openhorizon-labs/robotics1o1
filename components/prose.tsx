import { Term } from "@/components/term";
import { Typeset } from "@/components/typeset";
import { define } from "@/lib/glossary";
import { mark, split } from "@/lib/markup";

export { plain } from "@/lib/markup";

/**
 * Renders lesson text, turning [[term]] and [[key|shown text]] markers into
 * hoverable definitions. Only the individual terms are interactive.
 */
export function Prose({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;

  for (const m of text.matchAll(mark())) {
    const at = m.index;
    if (at > last) parts.push(<Typeset key={`t${last}`} text={text.slice(last, at)} />);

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

  if (last < text.length) parts.push(<Typeset key={`t${last}`} text={text.slice(last)} />);
  return <>{parts}</>;
}
