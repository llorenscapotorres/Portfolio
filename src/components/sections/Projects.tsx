import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Meta } from "@/components/ui/Meta";
import { StaggerGroup, StaggerItem } from "@/components/ui/StaggerGroup";
import { projects } from "@/content/projects";

export function Projects() {
  return (
    <Section
      id="projects"
      title="Personal Projects"
      subtitle="Independent projects exploring deep learning, reinforcement learning, and generative AI from first principles."
    >
      <StaggerGroup className="space-y-6">
        {projects.map((project) => (
          <StaggerItem key={project.title}>
            <Card>
              <h3 className="mb-1 font-display text-xl text-text">{project.title}</h3>
              {project.meta && <Meta>{project.meta}</Meta>}
              <ul className="ml-5 list-disc space-y-2.5 text-text-muted marker:text-accent">
                {project.bullets.map((bullet) => (
                  <li key={bullet.slice(0, 24)}>{bullet}</li>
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
            </Card>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </Section>
  );
}
