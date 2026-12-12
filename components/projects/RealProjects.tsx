import { Chip, Divider, Link } from "@heroui/react";
import { getTranslation } from "@/app/i18n";
import { siteConfig } from "@/config/site";
import { buildUrl } from "@/helpers/url";
import { Reveal } from "../animations/Reveal";

/** List of real projects with links, description and technologies. */
export const RealProjects = async ({ lang }: { lang: string }) => {
  const { t } = await getTranslation(lang);
  return (
    <ul className="flex w-full max-w-content flex-col gap-5">
      {siteConfig.projects.map((project) => (
        <li key={project.name}>
          <Reveal className="w-full">
            <div className="flex flex-col px-5 pb-5">
              <h2 className="type-card-title">{t(project.name)}</h2>
              <span className="type-meta">{t(project.shortDescription)}</span>
              {project.links ? (
                <ul className="flex flex-col">
                  {project.links.map((link) => {
                    const internal = link.url.startsWith("/");
                    return (
                      <li className="flex flex-wrap gap-x-2" key={link.url}>
                        <Link
                          href={internal ? buildUrl(lang, link.url) : link.url}
                          isExternal={!internal}
                        >
                          {t(link.text)}
                        </Link>
                        {link.private && <span>({t("authorizedOnly")})</span>}
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <span className="text-primary">{t("notPublic")}</span>
              )}
              <p className="type-body pt-2">{t(project.text)}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <li key={technology}>
                    <Chip color="primary">{technology}</Chip>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Divider />
        </li>
      ))}
    </ul>
  );
};
