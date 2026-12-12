"use client";

import { siteConfig } from "@/config/site";
import { Divider, Chip, Link } from "@heroui/react";
import { Reveal } from "../animations/Reveal";
import { useTranslation } from "@/app/i18n/client";

export const RealProjects = (props: { lang: string }) => {
  const { t } = useTranslation();
  return (
    <>
      {siteConfig.projects.map((p) => (
        <Reveal key={p.name} className="w-full">
          <div className="mx-auto w-full max-w-content">
            <div className="flex w-full flex-col px-5 pb-5">
              <h2 className="type-card-title">{t(p.name)}</h2>
              <span className="type-meta">
                {t(p.shortDescription)}
              </span>
              {p.links ? (
                <div className="flex flex-col">
                  {p.links.map((l, i) => (
                    <div className="flex gap-x-2 flex-wrap" key={i}>
                      <Link href={l.url} isExternal={!l.url.startsWith("/")}>
                        {t(l.text)}
                      </Link>
                      {l.private && <span>({t("authorizedOnly")})</span>}
                    </div>
                  ))}
                </div>
              ) : (
                <span className="text-primary">{t("notPublic")}</span>
              )}
              <p className="type-body pt-2">{t(p.text)}</p>
              <div className="flex flex-wrap mt-3 gap-2">
                {p.technologies.map((technology) => (
                  <Chip key={technology} color="primary">
                    {technology}
                  </Chip>
                ))}
              </div>
            </div>
            <Divider />
          </div>
        </Reveal>
      ))}
    </>
  );
};
