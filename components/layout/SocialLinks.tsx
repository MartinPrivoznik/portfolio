import { cn } from "@heroui/react";
import { siteConfig } from "@/config/site";
import { DiscordIcon, LinkedInIcon } from "../ui/Icons";

const links = [
  { label: "LinkedIn", href: siteConfig.links.linkedIn, Icon: LinkedInIcon },
  { label: "Discord", href: siteConfig.links.discord, Icon: DiscordIcon },
];

/** Icon links to social profiles, shared by the navbar and the footer. */
export const SocialLinks = ({ className }: { className?: string }) => (
  <ul className={cn("flex items-center gap-3", className)}>
    {links.map(({ label, href, Icon }) => (
      <li key={label}>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="flex text-default-500 transition-colors hover:text-primary"
        >
          <Icon size={22} />
        </a>
      </li>
    ))}
  </ul>
);
