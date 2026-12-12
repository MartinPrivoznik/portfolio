"use client";

import {
  Navbar as HeroUINavbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenu,
  NavbarMenuItem,
  NavbarMenuToggle,
  cn,
} from "@heroui/react";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useTranslation } from "@/app/i18n/client";
import { siteConfig } from "@/config/site";
import { buildUrl } from "@/helpers/url";
import { Logo } from "../ui/Icons";
import { LanguageSwitch } from "./LanguageSwitch";
import { SocialLinks } from "./SocialLinks";
import { ThemeSwitch } from "./ThemeSwitch";

const normalize = (path: string) =>
  path.length > 1 ? path.replace(/\/+$/, "") : path;

export const Navbar = ({ lang }: { lang: string }) => {
  const { t } = useTranslation();
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [menuPathname, setMenuPathname] = useState(pathname);

  // Close the mobile menu after navigating (state adjusted during render, no effect needed).
  if (pathname !== menuPathname) {
    setMenuPathname(pathname);
    setIsMenuOpen(false);
  }

  // The joke locales have long labels ("I am Groot" ×5) that do not fit next
  // to the brand on a tablet, so their link row waits for `lg`.
  const labelsLength = [
    siteConfig.name,
    ...siteConfig.navItems.map((i) => i.label),
  ]
    .map((key) => t(key).length)
    .reduce((sum, length) => sum + length, 0);
  const longLabels = labelsLength > 50;

  const isActive = (href: string) =>
    normalize(pathname) === normalize(buildUrl(lang, href));

  const navLink = (href: string, label: string, className: string) => (
    <NextLink
      href={buildUrl(lang, href)}
      aria-current={isActive(href) ? "page" : undefined}
      className={cn(
        "transition-colors",
        className,
        isActive(href)
          ? "font-semibold text-primary"
          : "text-foreground/80 hover:text-foreground",
      )}
    >
      {t(label)}
    </NextLink>
  );

  return (
    <HeroUINavbar
      isMenuOpen={isMenuOpen}
      onMenuOpenChange={setIsMenuOpen}
      maxWidth="full"
      classNames={{ wrapper: "max-w-shell" }}
      position="sticky"
    >
      {/*
        Below the breakpoint the links and social icons move into the
        hamburger menu.
      */}
      <NavbarContent className="basis-full" justify="start">
        {/* The name is never cut: on the narrowest phones it wraps instead. */}
        <NavbarBrand
          as="li"
          className="min-w-0 grow-0 basis-auto whitespace-normal"
        >
          <NextLink
            className="flex items-center gap-2 font-bold leading-tight"
            href={buildUrl(lang, "/")}
          >
            {/* On the narrowest phones the name gets the room. */}
            <Logo className="hidden shrink-0 xs:block" />
            {t(siteConfig.name)}
          </NextLink>
        </NavbarBrand>
        <ul
          className={cn(
            "hidden gap-4 md:ml-5",
            longLabels ? "lg:flex" : "md:flex",
          )}
        >
          {siteConfig.navItems.map((item) => (
            <NavbarItem key={item.href}>
              {navLink(item.href, item.label, "whitespace-nowrap text-medium")}
            </NavbarItem>
          ))}
        </ul>
      </NavbarContent>

      {/* HeroUI lets the end content grow to half the bar; size it to its icons instead. */}
      <NavbarContent
        className="shrink-0 gap-3 data-[justify=end]:grow-0 data-[justify=end]:basis-auto"
        justify="end"
      >
        <NavbarItem
          className={cn("hidden", longLabels ? "lg:flex" : "md:flex")}
        >
          <SocialLinks />
        </NavbarItem>
        <NavbarItem className="flex items-center gap-3">
          <LanguageSwitch lang={lang} />
          <ThemeSwitch />
        </NavbarItem>
        <NavbarMenuToggle
          aria-label={t("openMenu")}
          className={cn("ml-1", longLabels ? "lg:hidden" : "md:hidden")}
        />
      </NavbarContent>

      <NavbarMenu>
        <ul className="mx-4 mt-2 flex flex-col gap-2">
          {siteConfig.navItems.map((item) => (
            <NavbarMenuItem key={item.href}>
              {navLink(item.href, item.label, "text-large")}
            </NavbarMenuItem>
          ))}
        </ul>
        <SocialLinks className="mx-4 mt-2" />
      </NavbarMenu>
    </HeroUINavbar>
  );
};
