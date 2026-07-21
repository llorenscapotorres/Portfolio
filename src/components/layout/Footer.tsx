import { GitHubIcon, LinkedInIcon, MailIcon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { social } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-border py-10 text-center text-sm text-text-muted">
      <Container>
        <div className="mb-4 flex justify-center gap-5 [&_svg]:h-5 [&_svg]:w-5">
          <a href={social.github} target="_blank" rel="noopener" aria-label="GitHub profile" className="hover:text-accent">
            <GitHubIcon />
          </a>
          <a href={social.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn profile" className="hover:text-accent">
            <LinkedInIcon />
          </a>
          <a href={`mailto:${social.email}`} aria-label="Email" className="hover:text-accent">
            <MailIcon />
          </a>
        </div>
        <p>&copy; 2026 Llorenç Capó Torres. Built with Next.js, hosted on GitHub Pages.</p>
      </Container>
    </footer>
  );
}
