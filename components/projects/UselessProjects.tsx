import { Image, Link } from "@heroui/react";
import { getTranslation } from "@/app/i18n";
import { siteConfig } from "@/config/site";
import { buildUrl } from "@/helpers/url";
import { Reveal } from "../animations/Reveal";

/** Thumbnails linking to small fun projects. */
export const UselessProjects = async ({ lang }: { lang: string }) => {
  const { t } = await getTranslation(lang);
  return (
    <ul className="flex w-full flex-wrap justify-center gap-10 pt-2">
      {siteConfig.uselessProjects.map((project) => (
        <li key={project.url}>
          <Reveal>
            <Link
              href={project.isExternal ? project.url : buildUrl(lang, project.url)}
              isExternal={project.isExternal}
            >
              <Image
                alt={t(project.name)}
                className="max-h-72 rounded-xl object-cover"
                src={project.imgPath}
                height={270}
              />
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
};
