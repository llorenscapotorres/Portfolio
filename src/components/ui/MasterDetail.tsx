"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { fadeUp, fadeUpReduced } from "@/components/motion/variants";
import { StatusTag } from "@/components/ui/StatusTag";
import type { Status } from "@/content/types";

export type MasterDetailItem = {
  id: string;
  label: string;
  sublabel?: string;
  status?: Status;
  detail: ReactNode;
};

export function MasterDetail({
  items,
  ariaLabel,
}: {
  items: MasterDetailItem[];
  ariaLabel: string;
}) {
  const [activeId, setActiveId] = useState(items[0].id);
  const reduced = useReducedMotion();
  const baseId = useId();
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const active = items.find((i) => i.id === activeId) ?? items[0];

  function onKeyDown(e: KeyboardEvent, index: number) {
    const keys: Record<string, number> = {
      ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1,
    };
    if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      const target = items[e.key === "Home" ? 0 : items.length - 1];
      setActiveId(target.id);
      tabRefs.current[target.id]?.focus();
      return;
    }
    const step = keys[e.key];
    if (!step) return;
    e.preventDefault();
    const target = items[(index + step + items.length) % items.length];
    setActiveId(target.id);
    tabRefs.current[target.id]?.focus();
  }

  return (
    <div className="grid gap-6 md:grid-cols-[260px_1fr]">
      <div
        role="tablist"
        aria-label={ariaLabel}
        className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-2 md:mx-0 md:flex-col md:gap-1 md:overflow-visible md:px-0 md:pb-0"
      >
        {items.map((item, index) => {
          const selected = item.id === active.id;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[item.id] = el;
              }}
              id={`${baseId}-tab-${item.id}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveId(item.id)}
              onKeyDown={(e) => onKeyDown(e, index)}
              className={`shrink-0 rounded-lg border px-4 py-2.5 text-left transition-colors md:border-0 md:border-l-[3px] md:rounded-l-none md:py-3 ${
                selected
                  ? "border-accent bg-accent-soft text-text md:border-l-accent"
                  : "border-border bg-bg text-text-muted hover:bg-bg-elevated md:border-l-border"
              }`}
            >
              <span className="block font-display text-[0.95rem] leading-snug">
                {item.label}
              </span>
              {item.sublabel && (
                <span className="block font-mono text-[0.75rem] text-text-muted">
                  {item.sublabel}
                </span>
              )}
              {item.status && (
                <span className="mt-1 block font-mono text-[0.75rem]">
                  <StatusTag status={item.status} />
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${active.id}`}
        className="min-w-0"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.id}
            variants={reduced ? fadeUpReduced : fadeUp}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, transition: { duration: 0.1 } }}
            className="rounded-xl border border-border border-l-[3px] border-l-accent bg-bg-elevated p-7 shadow-card"
          >
            {active.detail}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
