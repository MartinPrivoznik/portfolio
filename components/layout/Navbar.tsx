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
      maxWidth="xl"
      position="sticky"
    >
      <NavbarContent className="basis-1/5 sm:basis-full" justify="start">
        <NavbarBrand as="li" className="max-w-fit">
          <NextLink
            className="flex items-center gap-2 font-bold"
            href={buildUrl(lang, "/")}
          >
            <Logo />
            {t(siteConfig.name)}
          </NextLink>
        </NavbarBrand>
        <ul className="ml-0 hidden gap-4 sm:flex md:ml-5">
          {siteConfig.navItems.map((item) => (
            <NavbarItem key={item.href}>
              {navLink(item.href, item.label, "text-medium")}
            </NavbarItem>
          ))}
        </ul>
      </NavbarContent>

      <NavbarContent className="hidden basis-1/5 sm:flex sm:basis-full" justify="end">
        <NavbarItem className="flex items-center gap-3">
          <SocialLinks />
          <LanguageSwitch lang={lang} />
          <ThemeSwitch />
        </NavbarItem>
      </NavbarContent>

      <NavbarContent className="basis-1 pl-4 sm:hidden" justify="end">
        <LanguageSwitch lang={lang} />
        <ThemeSwitch />
        <NavbarMenuToggle aria-label={t("openMenu")} />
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
