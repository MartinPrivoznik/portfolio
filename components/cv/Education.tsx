import { Link } from "@heroui/react";
import { getTranslation } from "@/app/i18n";
import { siteConfig } from "@/config/site";
import { Reveal } from "../animations/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

/**
 * Schools as an accented list. The school is the heading; the field of study
 * sits under it like the company under a role, followed by the degree, dates
 * and link.
 */
export const CvEducation = async ({ lang }: { lang: string }) => {
  const { t } = await getTranslation(lang);
  return (
    <div className="mx-auto flex w-full max-w-wide flex-col items-center">
      <SectionHeading>{t("education")}</SectionHeading>
      <ul className="flex w-full flex-col gap-6 pt-4 sm:px-5">
        {siteConfig.studies.map((study) => (
          <li key={study.name}>
            <Reveal className="w-full">
              <div className="flex flex-col border-l-2 border-primary/60 pl-4">
                <h3 className="type-card-title">{t(study.name)}</h3>
                <p className="text-default-600">{t(study.field)}</p>
                <p className="type-meta pt-1">
                  {t(study.status)} · {t(study.period)}
                </p>
                <Link href={study.url} isExternal size="sm" className="w-fit">
                  {study.urlText}
                </Link>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
};
