import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Chip, ChipGroup } from "@/components/ui/Chip";
import { LangRow } from "@/components/ui/LangRow";
import { Reveal } from "@/components/ui/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/ui/StaggerGroup";
import { certifications, languages, skillGroups } from "@/content/skills";

function SubHeading({ children }: { children: string }) {
  return (
    <Reveal className="mb-6 mt-14 first:mt-0">
      <div className="mb-4 h-1 w-[42px] rounded-sm bg-gradient-to-r from-accent to-accent-blue" />
      <h3 className="font-display text-2xl tracking-tight text-text">{children}</h3>
    </Reveal>
  );
}

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <StaggerGroup className="space-y-6">
        {skillGroups.map((group) => (
          <StaggerItem key={group.title}>
            <Card>
              <h3 className="mb-3 font-display text-xl text-text">{group.title}</h3>
              <ChipGroup>
                {group.chips.map((chip) => (
                  <Chip key={chip}>{chip}</Chip>
                ))}
              </ChipGroup>
            </Card>
          </StaggerItem>
        ))}
      </StaggerGroup>

      <SubHeading>Courses &amp; Certifications</SubHeading>
      <Reveal>
        <Card>
          <ul className="ml-5 list-disc space-y-2.5 text-text-muted marker:text-accent">
            {certifications.map((cert) => (
              <li key={cert}>{cert}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-text-muted">
            See{" "}
            <a href="#education" className="font-semibold text-accent hover:text-accent-hover">
              Education
            </a>{" "}
            for the Generative AI for Start-ups and Scale-ups certification (Glasgow).
          </p>
        </Card>
      </Reveal>

      <SubHeading>Languages</SubHeading>
      <Reveal>
        <Card>
          {languages.map((lang) => (
            <LangRow key={lang.name} name={lang.name} level={lang.level} />
          ))}
        </Card>
      </Reveal>
    </Section>
  );
}
