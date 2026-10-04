import { Section } from "@/components/ui/Section";
import { Chip, ChipGroup } from "@/components/ui/Chip";
import { Meta } from "@/components/ui/Meta";
import { ProjectImage } from "@/components/ui/ProjectImage";
import { StatusTag } from "@/components/ui/StatusTag";
import { MasterDetail, type MasterDetailItem } from "@/components/ui/MasterDetail";
import { projects } from "@/content/projects";

const items: MasterDetailItem[] = projects.map((project) => ({
  id: project.title,
  label: project.title,
  sublabel: project.meta,
  status: project.status,
  detail: (
    <>
      {project.image && (
        <ProjectImage src={project.image} alt={project.imageAlt ?? project.title} />
      )}
      <h3 className="mb-1 font-display text-xl text-text">{project.title}</h3>
      {(project.meta || project.status) && (
        <Meta>
          {project.meta && <span>{project.meta}</span>}
          {project.status && <StatusTag status={project.status} />}
        </Meta>
      )}
      {project.summary && <p className="mb-4 text-text">{project.summary}</p>}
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
          <li key={i}>{bullet}</li>
        ))}
      </ul>
      <a
        href={project.repoUrl}
        target="_blank"
        rel="noopener"
        className="mt-4 inline-flex items-center gap-1.5 font-semibold text-accent hover:text-accent-hover"
      >
        View on GitHub →
      </a>
    </>
  ),
}));

export function Projects() {
  return (
    <Section
      id="projects"
      title="Personal Projects"
      subtitle="Independent projects exploring deep learning, reinforcement learning, generative AI, and systems programming. Pick one to see the details."
    >
      <MasterDetail items={items} ariaLabel="Personal projects" />
    </Section>
  );
}
