import { Link } from "@heroui/react";
import { useTranslation } from "@/app/i18n";
import { siteConfig } from "@/config/site";
import { Reveal } from "../animations/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export const CvEducation = async ({ lang }: { lang: string }) => {
  const { t } = await useTranslation(lang);
  return (
    <div className="mx-auto flex w-full max-w-wide flex-col items-center">
      <SectionHeading>{t("education")}</SectionHeading>
      <ul className="flex w-full flex-col gap-5 px-5 pt-4">
        {siteConfig.studies.map((study) => (
          <li key={study.name}>
            <Reveal className="w-full">
              <h3 className="type-card-title">
                {t(study.name)} - {t(study.field)}
              </h3>
              <span className="type-meta">
                {t(study.period)} - {t(study.status)}
              </span>
              <Link href={study.url} isExternal className="w-fit">
                {study.urlText}
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
};
