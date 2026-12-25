import { SITE, SOCIALS } from "@/data/site";

import { CopyButton } from "../primitives/copy-button";
import { ExternalLink } from "../primitives/external-link";
import { Section } from "../primitives/section";
import { HeroLandscape } from "./hero-landscape";

/* Dark in both themes. In dark mode it steps up to the surface tone, so it
   still reads as its own place. */
export function Contact() {
  return (
    <Section
      id="contact"
      label="Contact"
      className="overflow-clip always-dark bg-bg dark:bg-surface"
      backdrop={<HeroLandscape placement="contact" />}
    >
      <p className="max-w-[18ch] text-3xl font-medium text-balance text-ink md:text-5xl">
        Let&rsquo;s build something interesting together.
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 md:mt-14">
        <a
          href={`mailto:${SITE.email}`}
          className="rule-link text-xl text-ink underline-offset-8 md:text-2xl"
        >
          {SITE.email}
        </a>
        <CopyButton value={SITE.email} />
      </div>

      <ul className="mt-8 flex flex-wrap gap-x-8">
        {SOCIALS.map((social) => (
          <li key={social.label}>
            <ExternalLink href={social.href} className="type-meta py-2 text-muted hover:text-ink">
              {social.label}
            </ExternalLink>
          </li>
        ))}
      </ul>
    </Section>
  );
}
