"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { useRouter } from "next/navigation";
import { Typeset } from "@/components/typeset";
import type { SearchIndex } from "@/lib/search";

import { type Hit, highlight, search, tokenize } from "@/lib/rank";

export function Search() {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState<SearchIndex | null>(null);
  const [active, setActive] = useState(0);

  // Platform is external, unchanging state. Reading it this way keeps the
  // server render (false) and the client render consistent.
  const meta = useSyncExternalStore(
    () => () => {},
    () => /Mac|iPhone|iPad/.test(navigator.userAgent),
    () => false,
  );

  const hits = index ? search(index, query) : [];

  // Cmd+K / Ctrl+K from anywhere, and "/" when not already typing.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
        return;
      }
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      const el = e.target as HTMLElement | null;
      const typing =
        el?.isContentEditable ||
        ["INPUT", "TEXTAREA", "SELECT"].includes(el?.tagName ?? "");
      if (typing) return;
      e.preventDefault();
      setOpen(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Fetch the index once, the first time search is opened.
  useEffect(() => {
    if (!open || index) return;
    let live = true;
    fetch("/search-index.json")
      .then((r) => r.json())
      .then((data: SearchIndex) => live && setIndex(data))
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [open, index]);

  // Native <dialog> gives focus trapping and Escape handling for free.
  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) {
      el.showModal();
      // A query left from last time is selected, so typing replaces it.
      inputRef.current?.select();
    }
    if (!open && el.open) el.close();
  }, [open]);

  const [lastQuery, setLastQuery] = useState(query);
  if (query !== lastQuery) {
    setLastQuery(query);
    setActive(0);
  }

  // Keep the highlighted row in view while arrowing through results.
  useEffect(() => {
    listRef.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const go = useCallback(
    (hit: Hit) => {
      const slug = hit.doc.slug;
      if (!slug) return;
      setOpen(false);
      setQuery("");
      router.push(hit.kind === "path" ? `/paths/${slug}` : `/lessons/${slug}`);
    },
    [router],
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, hits.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && hits[active]) {
      e.preventDefault();
      go(hits[active]);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="t-legend flex items-center gap-2 border border-hair px-2.5 py-1.5 text-muted transition-colors hover:border-ink hover:text-ink"
        aria-label="Search the course"
      >
        <svg viewBox="0 0 16 16" aria-hidden className="h-3.5 w-3.5" fill="none">
          <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M10.5 10.5 L14 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <span className="hidden sm:inline">Search</span>
        <kbd className="hidden border border-hair px-1 text-[0.9em] sm:inline">
          {meta ? "⌘" : "Ctrl"} K
        </kbd>
      </button>

      <dialog
        ref={dialog}
        className="search-dialog"
        aria-label="Search the course"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === dialog.current) setOpen(false);
        }}
      >
        <div className="flex items-center gap-3 border-b border-hair px-4 py-3">
          <svg viewBox="0 0 16 16" aria-hidden className="h-4 w-4 shrink-0 text-muted" fill="none">
            <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.6" />
            <path d="M10.5 10.5 L14 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <input
            ref={inputRef}
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Search lessons, terms, and pathways…"
            className="w-full bg-transparent text-[1.05rem] outline-none placeholder:text-hair"
            aria-controls="search-results"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="t-legend shrink-0 text-hair transition-colors hover:text-ink"
          >
            Esc
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto overscroll-contain">
          {query && !index && (
            <p className="t-legend px-4 py-6 text-muted">Loading index…</p>
          )}

          {query && index && hits.length === 0 && (
            <p className="px-4 py-6 text-sm text-muted">
              Nothing matches “{query}”. Try a broader word, like{" "}
              <span className="text-ink">grasp</span> or{" "}
              <span className="text-ink">Kalman</span>.
            </p>
          )}

          {!query && (
            <p className="px-4 py-6 text-sm leading-relaxed text-muted">
              {index
                ? `Search all ${index.lessons.length} lessons, ${index.terms.length} technical terms and ${index.paths?.length ?? 0} pathways.`
                : "Search every lesson, technical term and pathway."}{" "}
              Try{" "}
              <span className="text-ink">Jacobian</span>,{" "}
              <span className="text-ink">gimbal lock</span>, or{" "}
              <span className="text-ink">diffusion</span>.
            </p>
          )}

          <ul id="search-results" ref={listRef}>
            {hits.map((hit, i) => {
              const selected = i === active;
              const tokens = tokenize(query);

              if (hit.kind === "path") {
                return (
                  <li key={`p-${hit.doc.slug}`} onMouseEnter={() => setActive(i)}>
                    <button
                      type="button"
                      onClick={() => go(hit)}
                      className={`block w-full border-b border-hair px-4 py-3 text-left ${
                        selected ? "bg-panel" : ""
                      }`}
                    >
                      <p className="t-legend flex gap-2 text-hair">
                        <span className="text-signal-deep">Pathway</span>
                      </p>
                      <p className="mt-1 text-[0.95rem] text-ink">
                        {highlight(hit.doc.title, tokens).map((part, j) =>
                          tokens.includes(part.toLowerCase()) ? (
                            <mark key={j}><Typeset text={part} /></mark>
                          ) : (
                            <Typeset key={j} text={part} />
                          ),
                        )}
                      </p>
                      <p className="mt-1 text-[0.85rem] leading-relaxed text-muted">
                        <Typeset text={hit.doc.job} />
                      </p>
                    </button>
                  </li>
                );
              }

              if (hit.kind === "term") {
                return (
                  <li key={`t-${hit.doc.term}`} onMouseEnter={() => setActive(i)}>
                    <button
                      type="button"
                      onClick={() => go(hit)}
                      disabled={!hit.doc.slug}
                      className={`block w-full border-b border-hair px-4 py-3 text-left disabled:cursor-default ${
                        selected ? "bg-panel" : ""
                      }`}
                    >
                      <p className="t-legend flex gap-2 text-hair">
                        <span className="text-measure">Term</span>
                        {hit.doc.code && <span>taught in {hit.doc.code}</span>}
                      </p>
                      <p className="mt-1 text-[0.95rem] text-ink">
                        {highlight(hit.doc.term, tokens).map((part, j) =>
                          tokens.includes(part.toLowerCase()) ? (
                            <mark key={j}><Typeset text={part} /></mark>
                          ) : (
                            <Typeset key={j} text={part} />
                          ),
                        )}
                      </p>
                      <p className="mt-1 text-[0.85rem] leading-relaxed text-muted">
                        <Typeset text={hit.doc.definition} />
                      </p>
                    </button>
                  </li>
                );
              }

              return (
                <li key={hit.doc.slug} onMouseEnter={() => setActive(i)}>
                  <button
                    type="button"
                    onClick={() => go(hit)}
                    className={`block w-full border-b border-hair px-4 py-3 text-left ${
                      selected ? "bg-panel" : ""
                    }`}
                  >
                    <p className="t-legend flex gap-2 text-hair">
                      <span className="text-signal-deep">{hit.doc.code}</span>
                      <span>{hit.doc.module}</span>
                    </p>
                    <p className="mt-1 text-[0.95rem] text-ink">
                      {highlight(hit.doc.title, tokens).map((part, j) =>
                        tokens.includes(part.toLowerCase()) ? (
                          <mark key={j}><Typeset text={part} /></mark>
                        ) : (
                          <Typeset key={j} text={part} />
                        ),
                      )}
                    </p>
                    <p className="mt-1 line-clamp-2 text-[0.85rem] leading-relaxed text-muted">
                      {highlight(hit.snippet, tokens).map((part, j) =>
                        tokens.includes(part.toLowerCase()) ? (
                          <mark key={j}><Typeset text={part} /></mark>
                        ) : (
                          <Typeset key={j} text={part} />
                        ),
                      )}
                    </p>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {hits.length > 0 && (
          <p className="t-legend flex gap-4 border-t border-hair px-4 py-2.5 text-hair">
            <span>↑↓ move</span>
            <span>↵ open</span>
            <span className="ml-auto">{hits.length} results</span>
          </p>
        )}
      </dialog>
    </>
  );
}
