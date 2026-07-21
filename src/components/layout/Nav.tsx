"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navItems, sectionIds, social } from "@/content/site";
import { useActiveSection } from "@/lib/useActiveSection";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { MobileNavMenu } from "@/components/layout/MobileNavMenu";

export function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const activeId = useActiveSection(sectionIds);

  const isActive = (href: string) => {
    const id = href.replace("#", "");
    return id === "hero" ? activeId === null : activeId === id;
  };

  return (
    <div className="relative mx-auto flex max-w-[960px] items-center justify-between px-6">
      <a
        href="#hero"
        className="flex items-center gap-2.5 font-display text-[1.1rem] font-bold tracking-tight text-text"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent font-mono text-[0.68rem] font-bold text-white">
          LC
        </span>
        Llorenç&nbsp;<span className="text-accent">Capó</span>
      </a>

      <ul className="hidden items-center gap-7 md:flex">
        {navItems.map((item) => (
          <li key={item.href} className="relative">
            <a
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`relative pb-1.5 text-[0.95rem] font-medium transition-colors ${
                isActive(item.href) ? "text-accent" : "text-text-muted hover:text-text"
              }`}
            >
              {item.label}
              {isActive(item.href) && (
                <motion.span
                  layoutId="nav-active-indicator"
                  className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-accent"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </a>
          </li>
        ))}
        <li className="flex items-center gap-3.5 [&_svg]:h-5 [&_svg]:w-5">
          <a
            href={social.github}
            target="_blank"
            rel="noopener"
            aria-label="GitHub profile"
            className="text-text-muted hover:text-accent"
          >
            <GitHubIcon />
          </a>
          <a
            href={social.linkedin}
            target="_blank"
            rel="noopener"
            aria-label="LinkedIn profile"
            className="text-text-muted hover:text-accent"
          >
            <LinkedInIcon />
          </a>
        </li>
      </ul>

      <button
        type="button"
        aria-label="Toggle navigation"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        className="text-2xl text-text md:hidden"
      >
        &#9776;
      </button>

      <AnimatePresence>
        {isOpen && (
          <MobileNavMenu
            items={navItems}
            isActive={isActive}
            onNavigate={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
