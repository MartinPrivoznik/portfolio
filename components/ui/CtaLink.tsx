import { button, cn } from "@heroui/react";
import NextLink from "next/link";
import { buildUrl } from "@/helpers/UrlBuilder";

const variants = {
  primary: button({ color: "primary", radius: "full", variant: "shadow" }),
  secondary: button({ color: "default", radius: "full", variant: "flat" }),
};

type CtaLinkProps = {
  lang: string;
  /** Internal path without the locale prefix, e.g. `/contact`. */
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof variants;
  className?: string;
};

/** Call-to-action button that navigates to another page of the site. */
export const CtaLink = ({
  lang,
  href,
  children,
  variant = "primary",
  className,
}: CtaLinkProps) => (
  <NextLink
    href={buildUrl(lang, href)}
    className={cn(variants[variant], "font-semibold", className)}
  >
    {children}
  </NextLink>
);
