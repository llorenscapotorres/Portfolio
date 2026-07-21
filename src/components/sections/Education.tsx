import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Meta } from "@/components/ui/Meta";
import { StaggerGroup, StaggerItem } from "@/components/ui/StaggerGroup";
import { education } from "@/content/education";

export function Education() {
  return (
    <Section id="education" title="Education">
      <StaggerGroup className="space-y-6">
        {education.map((entry) => (
          <StaggerItem key={entry.title}>
            <Card>
              <h3 className="mb-1 font-display text-xl text-text">{entry.title}</h3>
              <Meta>{entry.meta}</Meta>
              <ul className="ml-5 list-disc space-y-2.5 text-text-muted marker:text-accent">
                {entry.bullets.map((bullet) => (
                  <li key={bullet.slice(0, 24)}>{bullet}</li>
                ))}
              </ul>
            </Card>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </Section>
  );
}
