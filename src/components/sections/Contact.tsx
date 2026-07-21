import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/ui/StaggerGroup";
import { LinkContactCard, PhoneContactCard } from "@/components/ui/ContactCard";
import { GitHubIcon, LinkedInIcon, MailIcon, PhoneIcon } from "@/components/icons";
import { contactSubtitle, phoneParts, closingNote } from "@/content/contact";
import { social } from "@/content/site";

export function Contact() {
  return (
    <Section id="contact" title="Contact" subtitle={contactSubtitle}>
      <StaggerGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StaggerItem>
          <LinkContactCard
            icon={<MailIcon />}
            title="Email"
            value={social.email}
            href={`mailto:${social.email}`}
          />
        </StaggerItem>
        <StaggerItem>
          <LinkContactCard
            icon={<LinkedInIcon />}
            title="LinkedIn"
            value="Llorenç Capó Torres"
            href={social.linkedin}
          />
        </StaggerItem>
        <StaggerItem>
          <LinkContactCard
            icon={<GitHubIcon />}
            title="GitHub"
            value="llorenscapotorres"
            href={social.github}
          />
        </StaggerItem>
        <StaggerItem>
          <PhoneContactCard icon={<PhoneIcon />} title="Phone / WhatsApp" parts={phoneParts} />
        </StaggerItem>
      </StaggerGroup>

      <Reveal className="mt-8">
        <Card>
          <p className="text-text">
            {closingNote.before}
            <a href="#about" className="font-semibold text-accent hover:text-accent-hover">
              {closingNote.linkLabel}
            </a>
            {closingNote.after}
          </p>
        </Card>
      </Reveal>
    </Section>
  );
}
