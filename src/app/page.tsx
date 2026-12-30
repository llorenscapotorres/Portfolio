import type { ReactNode } from "react";
import { Alu } from "@/components/Alu";
import { EntryList } from "@/components/EntryList";
import { Header } from "@/components/Header";
import { OpenOnHash } from "@/components/OpenOnHash";
import { RevealPhone } from "@/components/RevealPhone";
import { Section } from "@/components/Section";
import { WhyLadder } from "@/components/WhyLadder";
import { aboutIntro, doubt, motivation } from "@/content/about";
import { capabilities } from "@/content/capabilities";
import { closingNote, contactSubtitle, phoneParts } from "@/content/contact";
import { education } from "@/content/education";
import { experience } from "@/content/experience";
import { hero, ladder } from "@/content/hero";
import { lowLevel } from "@/content/lowlevel";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { certifications, languages, skillGroups } from "@/content/skills";
import { slug } from "@/lib/slug";
import { withBasePath } from "@/lib/withBasePath";

const link = "font-semibold text-accent underline underline-offset-4";

export default function Home() {
  return (
    <>
      <Header />
      <OpenOnHash />
      <main id="top">
        <Hero />

        <Section id="ai-engineering" title="AI engineering">
          <dl>
            {capabilities.map((item) => (
              <Row key={item.title} term={item.title}>
                <p>{item.body}</p>
                {item.seen && (
                  <p className="mt-1 text-sm text-muted">
                    Seen in{" "}
                    {item.seen.map((ref, i) => (
                      <span key={ref.href}>
                        {i > 0 && ", "}
                        <a href={ref.href} className="underline underline-offset-4 hover:text-accent">
                          {ref.label}
                        </a>
                      </span>
                    ))}
                  </p>
                )}
              </Row>
            ))}
          </dl>
        </Section>

        <Section id="experience" title="Experience" note="Open a row for the full detail.">
          <div className="space-y-14">
            {experience.map((role) => (
              <div key={role.dateRange}>
                <h3 className="text-2xl font-bold tracking-tight">{role.company}</h3>
                <p className="mb-5 text-muted">
                  {role.title}, {role.dateRange}
                </p>
                <EntryList entries={role.entries} />
              </div>
            ))}
          </div>
        </Section>

        <Section id="low-level" title="Low level" note={lowLevel.status} board>
          <p className="max-w-3xl text-2xl leading-snug font-medium md:text-3xl">
            {lowLevel.intro}
          </p>
          <div className="mt-12">
            <Alu />
          </div>
          <dl className="mt-14">
            {lowLevel.repos.map((repo) => (
              <Row key={repo.name} id={slug(repo.name)} term={repo.name} note={repo.stack}>
                <p>{repo.text}</p>
                <a href={repo.url} target="_blank" rel="noopener" className={`mt-2 inline-block ${link}`}>
                  Code on GitHub
                </a>
              </Row>
            ))}
          </dl>
        </Section>

        <Section id="about" title="About">
          <div className="max-w-3xl space-y-4">
            {aboutIntro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <h3 className="mt-12 text-2xl font-bold tracking-tight">{doubt.title}</h3>
          <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 marker:text-accent">
            {doubt.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>

          <div id="switzerland" className="mt-12 max-w-3xl space-y-4">
            <h3 className="text-2xl font-bold tracking-tight">{motivation.title}</h3>
            {motivation.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>
              {motivation.recruiterNote.before}
              <a href="#experience" className={link}>
                {motivation.recruiterNote.experienceLabel}
              </a>
              {motivation.recruiterNote.middle}
              <a href="#projects" className={link}>
                {motivation.recruiterNote.projectsLabel}
              </a>
              {motivation.recruiterNote.after}
            </p>
            <p>{motivation.signoff}</p>
          </div>
        </Section>

        <Section id="projects" title="Projects" note="Master's and personal work.">
          <EntryList entries={projects} />
        </Section>

        <Section id="education" title="Education">
          <EntryList entries={education} />
          <h3 className="mt-12 mb-3 text-lg font-semibold">Courses</h3>
          <ul className="list-disc space-y-1 pl-5 marker:text-accent">
            {certifications.map((course) => (
              <li key={course}>{course}</li>
            ))}
          </ul>
        </Section>

        <Section id="skills" title="Skills">
          <dl>
            {skillGroups.map((group) => (
              <Row key={group.title} term={group.title}>
                {group.items.join(", ")}
              </Row>
            ))}
            <Row term="Languages">
              {languages.map((language) => `${language.name}: ${language.level}`).join(". ")}
            </Row>
          </dl>
        </Section>

        <Section id="contact" title="Contact">
          <p className="max-w-3xl text-2xl leading-snug font-medium">{contactSubtitle}</p>
          <dl className="mt-10">
            <Row term="Email">
              <a href={`mailto:${site.email}`} className={link}>
                {site.email}
              </a>
            </Row>
            <Row term="LinkedIn">
              <a href={site.linkedin} target="_blank" rel="noopener" className={link}>
                {site.name}
              </a>
            </Row>
            <Row term="GitHub">
              <a href={site.github} target="_blank" rel="noopener" className={link}>
                llorenscapotorres
              </a>
            </Row>
            <Row term="Phone / WhatsApp">
              <RevealPhone parts={phoneParts} />
            </Row>
          </dl>
          <p className="mt-8 max-w-3xl text-muted">
            {closingNote.before}
            <a href="#switzerland" className={link}>
              {closingNote.linkLabel}
            </a>
            {closingNote.after}
          </p>
        </Section>
      </main>

      <footer className="border-t border-line px-5 py-8 text-center text-sm text-muted">
        &copy; 2026 {site.name}. Built with Next.js, hosted on GitHub Pages.
      </footer>
    </>
  );
}

function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-14 pb-4 md:px-8 md:pt-20">
      <WhyLadder rungs={ladder} />
      <div className="mt-12 grid gap-x-12 gap-y-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <p className="text-xl leading-snug">{hero.lead}</p>
        <div>
          <p className="text-muted">{hero.facts}</p>
          <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            <a href={withBasePath(site.cv)} target="_blank" rel="noopener" className={link}>
              Download CV
            </a>
            <a href={`mailto:${site.email}`} className={link}>
              Email
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener" className={link}>
              LinkedIn
            </a>
            <a href={site.github} target="_blank" rel="noopener" className={link}>
              GitHub
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

/** One line of a definition list: term on the left, detail on the right. */
function Row({
  id,
  term,
  note,
  children,
}: {
  id?: string;
  term: string;
  note?: string;
  children: ReactNode;
}) {
  return (
    <div
      id={id}
      className="grid scroll-mt-6 gap-x-8 gap-y-1 border-t border-line py-5 lg:grid-cols-[14rem_minmax(0,1fr)]"
    >
      <dt className="text-lg leading-snug font-semibold">
        {term}
        {note && <span className="block text-sm font-normal text-muted">{note}</span>}
      </dt>
      <dd className="max-w-2xl">{children}</dd>
    </div>
  );
}
