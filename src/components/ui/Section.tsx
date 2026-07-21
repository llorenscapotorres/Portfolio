import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function Section({
  id,
  title,
  subtitle,
  children,
  className = "",
}: {
  id: string;
  title?: string;
  subtitle?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-24 py-14 md:py-20 ${className}`}>
      <Container>
        {title && (
          <Reveal>
            <div className="mb-4 h-1 w-[42px] rounded-sm bg-gradient-to-r from-accent to-accent-blue" />
            <h2 className="mb-2 font-display text-3xl tracking-tight text-text">
              {title}
            </h2>
          </Reveal>
        )}
        {subtitle && (
          <Reveal>
            <p className="mb-8 text-text-muted">{subtitle}</p>
          </Reveal>
        )}
        {children}
      </Container>
    </section>
  );
}
