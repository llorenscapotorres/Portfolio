"use client";

import { useEffect } from "react";

/** Opens the matching <details> row when a link points to it. */
export function OpenOnHash() {
  useEffect(() => {
    const open = (hash: string) => {
      const target = document.getElementById(hash.slice(1));
      if (target instanceof HTMLDetailsElement) target.open = true;
    };
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.<HTMLAnchorElement>('a[href^="#"]');
      if (link) open(link.hash);
    };

    if (window.location.hash) {
      open(window.location.hash);
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
