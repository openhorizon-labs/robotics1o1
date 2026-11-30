import katex from "katex";
import "katex/dist/katex-swap.min.css";
import { Typeset } from "@/components/typeset";
import { splitMath } from "@/lib/notation";

/*
 * Server-only: KaTeX runs at build time and ships as static HTML plus its
 * stylesheet and fonts, so no maths engine reaches the browser. The output
 * carries MathML alongside the visual layer, so screen readers can read it.
 */

const cache = new Map<string, string>();

function render(tex: string, display: boolean) {
  const key = `${display ? "d" : "i"}:${tex}`;
  let html = cache.get(key);
  if (html === undefined) {
    html = katex.renderToString(tex, {
      displayMode: display,
      // Left-aligned display maths, to sit under the notes that lead into it.
      fleqn: true,
      throwOnError: true,
      strict: "error",
      output: "htmlAndMathml",
    });
    cache.set(key, html);
  }
  return html;
}

/** One expression. Display maths scrolls sideways rather than overflow. */
export function Tex({ tex, display = false }: { tex: string; display?: boolean }) {
  if (display) {
    return (
      <div
        className="math-display overflow-x-auto overflow-y-hidden"
        dangerouslySetInnerHTML={{ __html: render(tex, true) }}
      />
    );
  }
  return <span dangerouslySetInnerHTML={{ __html: render(tex, false) }} />;
}

/** Text with inline maths between dollar signs: "at angle $\theta_1$". */
export function MathText({ text }: { text: string }) {
  return (
    <>
      {splitMath(text).map((part, i) =>
        part.math ? (
          <Tex key={i} tex={part.value} />
        ) : (
          <Typeset key={i} text={part.value} />
        ),
      )}
    </>
  );
}
