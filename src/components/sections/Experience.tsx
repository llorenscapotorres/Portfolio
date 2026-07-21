import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Meta } from "@/components/ui/Meta";
import { StatusTag } from "@/components/ui/StatusTag";
import { SubBlock } from "@/components/ui/SubBlock";
import { Reveal } from "@/components/ui/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/ui/StaggerGroup";
import { experienceRoles, type ExperienceBullet } from "@/content/experience";

function Bullet({ bullet }: { bullet: ExperienceBullet }) {
  if (typeof bullet === "string") {
    return <li>{bullet}</li>;
  }
  return (
    <li>
      {bullet.text}
      {bullet.subBlocks.map((sub) => (
        <SubBlock key={sub.title} title={sub.title}>
          {sub.body}
        </SubBlock>
      ))}
    </li>
  );
}

export function Experience() {
  return (
    <Section id="experience" title="Professional Experience">
      <div className="space-y-14">
        {experienceRoles.map((role) => (
          <div key={`${role.company}-${role.dateRange}`}>
            <Reveal className="mb-8">
              <p className="text-text-muted">
                {role.company} · {role.dateRange}:{" "}
                <strong className="text-text">{role.title}</strong>
              </p>
            </Reveal>

            <StaggerGroup className="space-y-6">
              {role.projects.map((project, projectIndex) => (
                <StaggerItem key={project.title || `${role.company}-${projectIndex}`}>
                  <Card>
                    {project.title && (
                      <h3 className="mb-1 font-display text-xl text-text">
                        {project.title}
                      </h3>
                    )}
                    {project.status && (
                      <Meta>
                        <StatusTag>
                          {project.status === "Completed"
                            ? "[Completed]"
                            : project.status}
                        </StatusTag>
                      </Meta>
                    )}
                    <ul className="ml-5 list-disc space-y-2.5 text-text-muted marker:text-accent">
                      {project.bullets.map((bullet, i) => (
                        <Bullet key={i} bullet={bullet} />
                      ))}
                    </ul>
                  </Card>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        ))}
      </div>
    </Section>
  );
}
