import { CtaLink } from "./CtaLink";
import { SectionHeading } from "./SectionHeading";

type CtaGroupProps = {
  lang: string;
  heading: string;
  links: { href: string; label: string }[];
};

/** Closing block of a page: a heading and one or more links onward. */
export const CtaGroup = ({ lang, heading, links }: CtaGroupProps) => (
  <div className="flex flex-col items-center gap-4">
    <SectionHeading>{heading}</SectionHeading>
    <div className="flex flex-wrap justify-center gap-3 sm:gap-6">
      {links.map((link) => (
        <CtaLink key={link.href} lang={lang} href={link.href}>
          {link.label}
        </CtaLink>
      ))}
    </div>
  </div>
);
