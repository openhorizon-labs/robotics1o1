"use client";

import { useState } from "react";
import { learner, useLearner } from "@/lib/progress";
import { Typeset } from "@/components/typeset";
import { explainText } from "@/lib/notation";
import { seededOrder } from "@/lib/shuffle";
import type { CheckQuestion } from "@/lib/types";

/**
 * The lesson's knowledge check. Every answer right passes it, and passing
 * completes the lesson. Retries are unlimited and reshuffle the options.
 *
 * A first miss only marks which answers were wrong, so a pass on the second
 * try still has to come from the reader, not from what the page just showed.
 * Right answers and explanations appear after a second miss, on a pass, or
 * when reviewing a check already passed. The first attempt's score is kept
 * either way — that is the number the learning record leads with.
 */
export function LessonCheck({
  slug,
  questions,
}: {
  slug: string;
  questions: CheckQuestion[];
}) {
  const record = useLearner().lessons[slug]?.check;
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<(number | null)[]>(() =>
    questions.map(() => null),
  );
  const [submitted, setSubmitted] = useState(false);
  const [retaking, setRetaking] = useState(false);
  // Retaking a check already passed is review: nothing left to protect.
  const [reviewing, setReviewing] = useState(false);

  // Seeded by slug and round, so server and client agree on the first order.
  const orders = questions.map((q, i) =>
    seededOrder(q.options.length, `${slug}:${i}:${round}`),
  );

  const total = questions.length;
  const answered = picked.filter((p) => p !== null).length;
  const score = picked.filter((p, i) => p === questions[i].answer).length;
  const perfect = score === total;
  // recordCheck has run by the time this renders after a submit.
  const misses = record ? record.attempts - (record.passed !== undefined ? 1 : 0) : 0;
  const reveal = submitted && (perfect || reviewing || misses >= 2);

  const submit = () => {
    if (answered < total) return;
    learner.recordCheck(slug, score, total);
    setSubmitted(true);
  };

  const again = () => {
    setRound((r) => r + 1);
    setPicked(questions.map(() => null));
    setSubmitted(false);
    setRetaking(true);
  };

  const review = () => {
    setReviewing(true);
    again();
  };

  const heading = (
    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-hair bg-panel px-5 py-4">
      <h2 className="t-legend text-signal-deep">Check your understanding</h2>
      <p className="t-data text-xs text-muted">
        {total} questions · all right to pass
      </p>
    </div>
  );

  // Already passed and not retaking: a compact summary, not the whole quiz.
  if (record?.passed !== undefined && !retaking && !submitted) {
    return (
      <section id="check" className="mt-12 max-w-xl scroll-mt-8 border border-ink">
        {heading}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 px-5 py-4">
          <span
            aria-hidden
            className="h-[13px] w-[13px] rounded-full border-2 border-signal bg-signal"
          />
          <p className="text-[0.95rem]">
            Passed.{" "}
            <span className="t-data text-sm text-muted">
              First try {record.first}/{record.total}
              {record.attempts > 1 && ` · ${record.attempts} attempts`}
            </span>
          </p>
          <button
            type="button"
            onClick={review}
            className="t-legend ml-auto border border-hair px-3 py-2 text-muted transition-colors hover:border-ink hover:text-ink"
          >
            Retake to review
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="check" className="mt-12 max-w-xl scroll-mt-8 border border-ink">
      {heading}

      <ol>
        {questions.map((q, qi) => {
          const choice = picked[qi];
          const right = choice === q.answer;

          return (
            <li key={qi} className="border-b border-hair px-5 py-5">
              <fieldset disabled={submitted} className="min-w-0">
                <legend className="flex gap-3 text-[0.975rem] leading-relaxed">
                  <span className="t-data mt-[3px] shrink-0 text-xs text-hair">
                    {String(qi + 1).padStart(2, "0")}
                  </span>
                  <span><Typeset text={q.prompt} /></span>
                </legend>
                <SymbolHints
                  text={[q.prompt, ...q.options, q.why].join(" ")}
                />

                <div className="mt-3 space-y-1.5 pl-7">
                  {orders[qi].map((oi) => {
                    const isChosen = choice === oi;
                    const isAnswer = oi === q.answer;
                    // Before the reveal, only the reader's own pick is marked.
                    const state = !submitted
                      ? isChosen
                        ? "chosen"
                        : "idle"
                      : isAnswer && (reveal || isChosen)
                        ? "answer"
                        : isChosen
                          ? "wrong"
                          : "idle";

                    return (
                      <label
                        key={oi}
                        className={`flex items-start gap-3 border px-3 py-2.5 text-[0.925rem] leading-snug transition-colors ${
                          state === "chosen"
                            ? "border-ink bg-ground"
                            : state === "answer"
                              ? "border-signal-deep bg-ground"
                              : state === "wrong"
                                ? "border-hair text-muted line-through decoration-hair"
                                : "border-hair hover:border-muted"
                        } ${submitted ? "cursor-default" : "cursor-pointer"}`}
                      >
                        <input
                          type="radio"
                          name={`${slug}-q${qi}-r${round}`}
                          checked={isChosen}
                          onChange={() =>
                            setPicked((p) => p.map((v, i) => (i === qi ? oi : v)))
                          }
                          className="mt-[3px] accent-[var(--color-signal)]"
                        />
                        <span className="flex-1"><Typeset text={q.options[oi]} /></span>
                        {state === "answer" && (
                          <span className="t-legend shrink-0 text-signal-deep">
                            {isChosen ? "Right" : "Answer"}
                          </span>
                        )}
                        {state === "wrong" && (
                          <span className="t-legend shrink-0 no-underline text-muted">
                            Yours
                          </span>
                        )}
                      </label>
                    );
                  })}
                </div>

                {submitted && (
                  <p
                    className={`mt-3 ml-7 border-l-2 pl-3 text-[0.9rem] leading-relaxed text-muted ${
                      right ? "border-signal" : "border-hair"
                    }`}
                  >
                    <span className="text-ink">{right ? "Right. " : "Not quite. "}</span>
                    {right || reveal
                      ? <Typeset text={q.why} />
                      : "Go back over the lesson for this one. The answer is shown after a second miss."}
                  </p>
                )}
              </fieldset>
            </li>
          );
        })}
      </ol>

      <div
        className="flex flex-wrap items-center gap-x-5 gap-y-3 bg-panel px-5 py-4"
        aria-live="polite"
      >
        {!submitted ? (
          <>
            <button
              type="button"
              onClick={submit}
              disabled={answered < total}
              className="border border-ink bg-ink px-5 py-2.5 text-sm font-medium text-panel transition-colors enabled:hover:border-signal enabled:hover:bg-signal disabled:cursor-not-allowed disabled:opacity-40"
            >
              Check answers
            </button>
            <p className="t-data text-xs text-muted">
              {answered}/{total} answered
            </p>
          </>
        ) : (
          <>
            <p className="text-[0.95rem]">
              <span className="t-data text-ink">
                {score}/{total}
              </span>{" "}
              {perfect
                ? reviewing
                  ? "Still solid."
                  : "Passed. Lesson marked complete."
                : reveal
                  ? "Read the explanations, then try again. The options will be reshuffled."
                  : "The wrong ones are marked. Reread, then try again."}
            </p>
            {!perfect && (
              <button
                type="button"
                onClick={again}
                className="ml-auto border border-ink px-4 py-2 text-sm font-medium transition-colors hover:border-signal hover:bg-signal hover:text-panel"
              >
                Try again
              </button>
            )}
          </>
        )}
      </div>
    </section>
  );
}

/**
 * Symbols in a question, spelled out under the prompt. Outside the answer
 * labels, so reading a hint never selects an option.
 */
function SymbolHints({ text }: { text: string }) {
  const found = explainText(text);
  if (!found.length) return null;
  return (
    <p className="mt-2 pl-7 text-[0.8rem] leading-relaxed text-muted">
      <span className="t-legend mr-2 text-hair">Symbols</span>
      {found.map((n, i) => (
        <span key={n.id}>
          {i > 0 && <span className="text-hair"> · </span>}
          {/* The symbol stays with its name; the meaning can wrap. */}
          <span className="whitespace-nowrap">
            <span className="text-ink">
              <Typeset text={n.text} />
            </span>{" "}
            {n.say},
          </span>{" "}
          {n.short}
        </span>
      ))}
    </p>
  );
}
