import { Link } from "@heroui/react";
import { getTranslation } from "@/app/i18n";
import { siteConfig } from "@/config/site";
import { buildUrl } from "@/helpers/url";
import { SocialLinks } from "./SocialLinks";

export const Footer = async ({ lang }: { lang: string }) => {
  const { t } = await getTranslation(lang);
  return (
    <footer className="w-full border-t border-divider">
      <div className="container flex flex-col items-center justify-between gap-3 py-5 sm:flex-row">
        <p className="type-meta flex items-center gap-1">
          <span>© {new Date().getFullYear()}</span>
          <Link
            href={buildUrl(lang, "/")}
            size="sm"
            className="font-medium text-primary"
          >
            {t(siteConfig.name)}
          </Link>
        </p>
        <SocialLinks />
      </div>
    </footer>
  );
};
