"use client";

import { useState } from "react";

/** Keeps the number out of the static HTML until someone asks for it. */
export function RevealPhone({ parts }: { parts: string[] }) {
  const [shown, setShown] = useState(false);
  const style = "font-semibold text-accent underline underline-offset-4";

  return shown ? (
    <a href={`tel:${parts.join("")}`} className={style}>
      {parts.join(" ")}
    </a>
  ) : (
    <button type="button" onClick={() => setShown(true)} className={`${style} cursor-pointer`}>
      Show number
    </button>
  );
}
