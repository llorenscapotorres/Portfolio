"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import type { ReactNode } from "react";
import { springHover } from "@/components/motion/variants";

function CardShell({ children }: { children: ReactNode }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={springHover}
      className="rounded-xl border border-border bg-bg-elevated p-6 text-center shadow-card transition-shadow duration-200 hover:shadow-card-hover"
    >
      {children}
    </motion.div>
  );
}

export function LinkContactCard({
  icon,
  title,
  value,
  href,
}: {
  icon: ReactNode;
  title: string;
  value: string;
  href: string;
}) {
  return (
    <CardShell>
      <div className="mb-3 flex justify-center text-accent [&>svg]:h-7 [&>svg]:w-7">
        {icon}
      </div>
      <h3 className="mb-1 font-display text-[1.05rem] text-text">{title}</h3>
      <p className="break-words text-[0.92rem] text-text-muted">
        <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener">
          {value}
        </a>
      </p>
    </CardShell>
  );
}

export function PhoneContactCard({
  icon,
  title,
  parts,
}: {
  icon: ReactNode;
  title: string;
  parts: string[];
}) {
  const [revealed, setRevealed] = useState(false);
  const number = parts.join(" ");
  const tel = parts.join("");

  return (
    <CardShell>
      <div className="mb-3 flex justify-center text-accent [&>svg]:h-7 [&>svg]:w-7">
        {icon}
      </div>
      <h3 className="mb-1 font-display text-[1.05rem] text-text">{title}</h3>
      {revealed ? (
        <>
          <p className="break-words text-[0.92rem] text-text-muted">{number}</p>
          <a
            href={`tel:${tel}`}
            className="mt-2 inline-block font-semibold text-accent"
          >
            Call / WhatsApp
          </a>
        </>
      ) : (
        <>
          <p className="break-words text-[0.92rem] text-text-muted">
            Hidden to keep it out of the public source — tap to reveal
          </p>
          <button
            type="button"
            onClick={() => setRevealed(true)}
            className="mt-2 rounded-full border border-border px-3.5 py-1.5 text-sm font-semibold text-accent"
          >
            Reveal number
          </button>
        </>
      )}
    </CardShell>
  );
}
