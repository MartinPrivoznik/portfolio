import { Link } from "@heroui/react";
import { useTranslation } from "@/app/i18n";
import { siteConfig } from "@/config/site";
import { Reveal } from "../animations/Reveal";
import { GithubIcon } from "../icons";
import { SectionHeading } from "../ui/SectionHeading";

export const CvAchievements = async ({ lang }: { lang: string }) => {
  const { t } = await useTranslation(lang);
  return (
    <div className="mx-auto flex w-full max-w-wide flex-col items-center">
      <SectionHeading>{t("achievements")}</SectionHeading>
      <ul className="flex w-full flex-col gap-5 px-5 pt-4">
        {siteConfig.cv.achievements.map((achievement) => (
          <li key={achievement.name}>
            <Reveal className="w-full">
              <div className="flex items-center gap-4">
                <div className="flex flex-col">
                  <h3 className="type-card-title">{t(achievement.name)}</h3>
                  <span className="type-meta">
                    {`${t(achievement.subdesc)}, ${t("issuedBy")} `}
                    <Link href={achievement.issuerLink} isExternal size="sm">
                      {achievement.issuer}
                    </Link>
                    {` ${t("on")} ${t(achievement.date)}`}
                  </span>
                </div>
                <Link
                  isExternal
                  href={achievement.gitLink}
                  aria-label="GitHub"
                  className="ml-auto text-default-500"
                >
                  <GithubIcon />
                </Link>
              </div>
              <p className="type-body pt-2">{t(achievement.desc)}</p>
              <iframe
                className="mx-auto mt-5 aspect-video w-full max-w-xl"
                src={achievement.videoEmbedLink}
                title={t(achievement.name)}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              />
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
};
