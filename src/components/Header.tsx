import { nav, site } from "@/content/site";
import { withBasePath } from "@/lib/withBasePath";

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-paper">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 px-5 md:px-8 lg:flex-nowrap">
        <a href="#top" className="py-3 leading-tight">
          <span className="font-bold">{site.name}</span>{" "}
          <span className="block text-sm text-muted">{site.role}</span>
        </a>
        <a
          href={withBasePath(site.cv)}
          target="_blank"
          rel="noopener"
          className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-paper hover:bg-ink lg:order-last"
        >
          CV
        </a>
        <nav
          aria-label="Sections"
          className="-mx-5 w-screen overflow-x-auto [scrollbar-width:none] md:-mx-8 lg:mx-0 lg:ml-auto lg:w-auto"
        >
          <ul className="flex gap-5 px-5 pb-3 text-sm whitespace-nowrap md:px-8 lg:gap-6 lg:p-0">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="block py-1 text-muted hover:text-accent">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
