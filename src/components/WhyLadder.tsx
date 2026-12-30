"use client";

import { useState } from "react";
import type { Rung } from "@/content/hero";

// The deeper the layer, the smaller the type.
const sizes = [
  "text-2xl md:text-3xl",
  "text-xl md:text-2xl",
  "text-xl",
  "text-xl",
  "text-lg",
  "text-lg",
];

/** The headline, and one layer further down each time the visitor asks "Why?". */
export function WhyLadder({ rungs }: { rungs: Rung[] }) {
  const [depth, setDepth] = useState(0);
  const [headline, ...answers] = rungs;
  const left = answers.length - depth;

  return (
    <div>
      <h1 className="text-[clamp(2.75rem,7.4vw,5.5rem)] leading-none font-extrabold tracking-[-0.035em]">
        {headline.text}
      </h1>

      <ol aria-live="polite" className={depth > 0 ? "mt-10 space-y-7" : ""}>
        {answers.slice(0, depth).map((rung, i) => (
          <li
            key={rung.layer}
            className="rung grid gap-x-12 gap-y-1 md:grid-cols-[13rem_minmax(0,1fr)] md:items-baseline"
          >
            <span className="font-semibold text-accent">{rung.layer}</span>
            <div className="max-w-2xl">
              <p className={`${sizes[i] ?? "text-lg"} leading-snug font-medium`}>{rung.text}</p>
              {rung.evidence && (
                <a
                  href={rung.evidence.href}
                  className="mt-1 inline-block text-base text-accent underline underline-offset-4"
                >
                  {rung.evidence.label}
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-6 flex flex-wrap items-baseline gap-x-5">
        <button
          type="button"
          onClick={() => setDepth(left > 0 ? depth + 1 : 0)}
          className="cursor-pointer font-why text-5xl text-accent italic underline decoration-2 underline-offset-8 hover:text-ink md:text-6xl"
        >
          {left > 0 ? "Why?" : "Ask again"}
        </button>
        <span className="text-muted">
          {depth === 0 && `Ask me. It goes ${answers.length} layers down.`}
          {depth > 0 && left > 0 && `${left} to go`}
        </span>
      </div>
    </div>
  );
}
