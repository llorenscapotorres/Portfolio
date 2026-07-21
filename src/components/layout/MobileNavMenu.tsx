"use client";

import { motion } from "framer-motion";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { social } from "@/content/site";

type NavItem = { label: string; href: string };

export function MobileNavMenu({
  items,
  isActive,
  onNavigate,
}: {
  items: NavItem[];
  isActive: (href: string) => boolean;
  onNavigate: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.2, ease: "easeInOut" }}
      className="absolute left-0 right-0 top-full overflow-hidden border-b border-border bg-bg-elevated md:hidden"
    >
      <ul className="flex flex-col gap-1 px-6 py-4">
        {items.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              onClick={onNavigate}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`block py-2 text-[0.95rem] font-medium ${
                isActive(item.href) ? "text-accent" : "text-text-muted"
              }`}
            >
              {item.label}
            </a>
          </li>
        ))}
        <li className="mt-2 flex gap-4 [&_svg]:h-5 [&_svg]:w-5">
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
    </motion.div>
  );
}
