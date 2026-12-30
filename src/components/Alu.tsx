"use client";

import { useState } from "react";
import { OPS, alu8, explain, toBits, type Op } from "@/lib/alu";

const FLAGS = ["carry", "overflow", "zero", "negative"] as const;

/** The 8-bit ALU from KapOS, simulated gate by gate in the browser. */
export function Alu() {
  const [x, setX] = useState(200);
  const [y, setY] = useState(70);
  const [op, setOp] = useState<Op>("ADD");
  const result = alu8(x, y, op);

  return (
    <div id="alu" className="max-w-2xl scroll-mt-6">
      <h3 className="text-lg font-semibold">My 8-bit ALU, running here</h3>
      <p className="mt-1 text-muted">
        Ported gate by gate from the HDL in KapOS: {result.nands} NAND operations for each result.
        Flip any bit.
      </p>

      <fieldset className="mt-6 flex flex-wrap gap-2">
        <legend className="sr-only">Operation</legend>
        {OPS.map((name) => (
          <label
            key={name}
            className="cursor-pointer rounded-md border border-line px-3 py-1.5 text-sm font-semibold has-checked:border-accent has-checked:bg-accent has-checked:text-paper has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent"
          >
            <input
              type="radio"
              name="op"
              value={name}
              checked={op === name}
              onChange={() => setOp(name)}
              className="sr-only"
            />
            {name}
          </label>
        ))}
      </fieldset>

      <div className="mt-6 space-y-3">
        <Register name="X" value={x} onChange={setX} />
        <Register name="Y" value={y} onChange={setY} disabled={op === "NOT"} />
        <div className="border-t border-line pt-3">
          <Register name="Out" value={result.out} />
        </div>
      </div>

      <div aria-live="polite" className="mt-4">
        <p>{explain(x, y, op, result)}</p>
        <p className="mt-2 text-sm text-muted">
          Flags:{" "}
          {FLAGS.filter((flag) => result[flag]).join(", ") || "none"}
        </p>
      </div>
    </div>
  );
}

function Register({
  name,
  value,
  onChange,
  disabled = false,
}: {
  name: string;
  value: number;
  onChange?: (value: number) => void;
  disabled?: boolean;
}) {
  const bits = toBits(value).map((bit, i) => ({ bit, i })).reverse();

  return (
    <div
      className={`grid grid-cols-[2rem_1fr_2.5rem] items-center gap-2 sm:grid-cols-[2.5rem_minmax(0,28rem)_3.5rem] sm:gap-4 ${disabled ? "opacity-40" : ""}`}
    >
      <span className="text-muted">{name}</span>
      <div className="grid grid-cols-8 gap-1 sm:gap-2">
        {bits.map(({ bit, i }) => {
          const pad = `flex aspect-square items-center justify-center rounded-full border-2 text-sm font-bold ${
            bit ? "border-accent bg-accent text-paper" : "border-line text-muted"
          }`;
          return onChange ? (
            <button
              key={i}
              type="button"
              disabled={disabled}
              aria-pressed={bit === 1}
              aria-label={`${name}, bit ${i}`}
              onClick={() => onChange(value ^ (1 << i))}
              className={`${pad} enabled:cursor-pointer enabled:hover:border-ink`}
            >
              {bit}
            </button>
          ) : (
            <span key={i} aria-hidden className={pad}>
              {bit}
            </span>
          );
        })}
      </div>
      <output className="text-right text-xl font-bold tabular-nums">{value}</output>
    </div>
  );
}
