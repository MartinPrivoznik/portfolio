import { Card, CardBody, Image } from "@heroui/react";
import { getTranslation } from "@/app/i18n";
import { siteConfig } from "@/config/site";
import { Reveal } from "../animations/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

/** Home page overview of schools: logo on top, field of study and dates below. */
export const Studies = async ({ lang, title }: { lang: string; title: string }) => {
  const { t } = await getTranslation(lang);
  return (
    <div className="flex w-full flex-col items-center">
      <SectionHeading>{title}</SectionHeading>
      <div className="grid w-full max-w-wide gap-5 pt-4 md:grid-cols-3">
        {siteConfig.studies.map((study) => (
          <Reveal key={study.name}>
            <Card className="h-full border-1 border-divider dark:border-0">
              <CardBody className="gap-4 p-3">
                {/* logos are on white, so the panel keeps them framed in dark mode too */}
                <div className="flex h-24 items-center justify-center rounded-large bg-white px-4">
                  <Image
                    removeWrapper
                    alt={t(study.name)}
                    src={study.logoUrl}
                    className="max-h-20 w-full rounded-none object-contain"
                  />
                </div>
                <div className="flex flex-col gap-1 px-1 pb-1">
                  <h3 className="font-semibold leading-snug">{t(study.field)}</h3>
                  <p className="type-meta">{t(study.status)}</p>
                  <p className="type-meta">{t(study.period)}</p>
                </div>
              </CardBody>
            </Card>
          </Reveal>
        ))}
      </div>
    </div>
  );
};
