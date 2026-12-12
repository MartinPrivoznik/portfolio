import { Chip, Link } from "@heroui/react";
import { getTranslation } from "@/app/i18n";
import { siteConfig } from "@/config/site";
import { buildUrl } from "@/helpers/url";
import { Reveal } from "../animations/Reveal";
import { SurfaceCard } from "../ui/SurfaceCard";

/** List of real projects with links, description and technologies. */
export const RealProjects = async ({ lang }: { lang: string }) => {
  const { t } = await getTranslation(lang);
  return (
    <ul className="flex w-full max-w-content flex-col gap-4">
      {siteConfig.projects.map((project) => (
        <li key={project.name}>
          <Reveal className="w-full">
            <SurfaceCard padding="lg">
              <h2 className="type-card-title">{t(project.name)}</h2>
              <span className="type-meta">{t(project.shortDescription)}</span>
              {project.links ? (
                <ul className="flex flex-col pt-1">
                  {project.links.map((link) => {
                    const internal = link.url.startsWith("/");
                    return (
                      <li className="flex flex-wrap items-baseline gap-x-2" key={link.url}>
                        <Link
                          href={internal ? buildUrl(lang, link.url) : link.url}
                          isExternal={!internal}
                          size="sm"
                        >
                          {t(link.text)}
                        </Link>
                        {link.private && (
                          <span className="type-meta">
                            ({t("authorizedOnly")})
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <span className="type-meta pt-1">{t("notPublic")}</span>
              )}
              <p className="type-body pt-3">{t(project.text)}</p>
              <ul className="flex flex-wrap gap-2 pt-4">
                {project.technologies.map((technology) => (
                  <li key={technology}>
                    <Chip size="sm" variant="flat" color="primary">
                      {technology}
                    </Chip>
                  </li>
                ))}
              </ul>
            </SurfaceCard>
          </Reveal>
        </li>
      ))}
    </ul>
  );
};
