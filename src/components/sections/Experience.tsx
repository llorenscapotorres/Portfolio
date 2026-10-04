import { Section } from "@/components/ui/Section";
import { Chip, ChipGroup } from "@/components/ui/Chip";
import { Meta } from "@/components/ui/Meta";
import { ProjectImage } from "@/components/ui/ProjectImage";
import { StatusTag } from "@/components/ui/StatusTag";
import { SubBlock } from "@/components/ui/SubBlock";
import { MasterDetail, type MasterDetailItem } from "@/components/ui/MasterDetail";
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

const items: MasterDetailItem[] = experienceRoles.flatMap((role) =>
  role.projects.map((project, projectIndex) => {
    const roleLine = `${role.company} · ${role.dateRange}`;
    return {
      id: `${role.company}-${role.dateRange}-${projectIndex}`,
      label: project.title ?? role.title,
      sublabel: roleLine,
      status: project.status,
      detail: (
        <>
          {project.image && (
            <ProjectImage src={project.image} alt={project.imageAlt ?? role.title} />
          )}
          <p className="mb-1 text-text-muted">
            {roleLine}: <strong className="text-text">{role.title}</strong>
          </p>
          {project.title && (
            <h3 className="mb-1 font-display text-xl text-text">{project.title}</h3>
          )}
          {project.status && (
            <Meta>
              <StatusTag status={project.status} />
            </Meta>
          )}
          {project.summary && <p className="mb-4 mt-3 text-text">{project.summary}</p>}
          {project.tags && (
            <div className="mb-5">
              <ChipGroup>
                {project.tags.map((tag) => (
                  <Chip key={tag}>{tag}</Chip>
                ))}
              </ChipGroup>
            </div>
          )}
          <ul className="ml-5 list-disc space-y-2.5 text-text-muted marker:text-accent">
            {project.bullets.map((bullet, i) => (
              <Bullet key={i} bullet={bullet} />
            ))}
          </ul>
        </>
      ),
    };
  }),
);

export function Experience() {
  return (
    <Section
      id="experience"
      title="Professional Experience"
      subtitle="Select a project or role to see what I built."
    >
      <MasterDetail items={items} ariaLabel="Professional experience" />
    </Section>
  );
}
