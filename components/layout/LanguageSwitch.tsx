"use client";

import {
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
} from "@heroui/react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useTranslation } from "@/app/i18n/client";
import { siteConfig } from "@/config/site";
import { switchLocale } from "@/helpers/url";

/**
 * Flag dropdown that opens the current page in another language.
 * The locale is the root layout's param, so switching it is a full page load:
 * it updates `<html lang>` and avoids re-mounting the providers on the client.
 */
export const LanguageSwitch = ({ lang }: { lang: string }) => {
  const { t } = useTranslation();
  const pathname = usePathname();

  const active =
    siteConfig.siteLocalesData.find((locale) => locale.name === lang) ??
    siteConfig.siteLocalesData[0];
  const others = siteConfig.siteLocalesData.filter(
    (locale) => locale.name !== lang,
  );

  return (
    <Dropdown>
      <DropdownTrigger>
        <button
          type="button"
          aria-label={t("languages")}
          className="flex shrink-0"
        >
          <Image
            width={24}
            height={16}
            alt={active.displayName}
            src={active.flagSrc}
            className="h-auto w-6"
          />
        </button>
      </DropdownTrigger>
      <DropdownMenu variant="faded" aria-label={t("languages")} items={others}>
        {(locale) => (
          <DropdownItem
            key={locale.name}
            onPress={() =>
              window.location.assign(switchLocale(pathname, locale.name))
            }
            startContent={
              <Image
                width={24}
                height={16}
                alt=""
                src={locale.flagSrc}
                className="h-auto w-6"
              />
            }
          >
            {locale.displayName}
          </DropdownItem>
        )}
      </DropdownMenu>
    </Dropdown>
  );
};
