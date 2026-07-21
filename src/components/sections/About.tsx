import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { MotivationBlock } from "@/components/ui/MotivationBlock";
import { aboutIntro, motivation } from "@/content/about";

export function About() {
  const { recruiterNote } = motivation;

  return (
    <Section
      id="about"
      title="About Me"
      subtitle="Mathematician, AI researcher, and someone building toward a very specific future."
    >
      <Reveal>
        <Card>
          <div className="space-y-4 text-text">
            {aboutIntro.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </Card>
      </Reveal>

      <Reveal className="mt-6">
        <MotivationBlock title={motivation.title} signoff={motivation.signoff}>
          {motivation.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
          <p>
            {recruiterNote.before}
            <a href="#experience" className="font-semibold text-accent hover:text-accent-hover">
              {recruiterNote.experienceLabel}
            </a>
            {recruiterNote.middle}
            <a href="#projects" className="font-semibold text-accent hover:text-accent-hover">
              {recruiterNote.projectsLabel}
            </a>
            {recruiterNote.after}
          </p>
        </MotivationBlock>
      </Reveal>
    </Section>
  );
}
