import { Card, CardBody, CardHeader, Image } from "@heroui/react";
import { getTranslation } from "@/app/i18n";
import { siteConfig } from "@/config/site";
import { Reveal } from "../animations/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

/** Home page overview of schools as a row of cards with their logos. */
export const Studies = async ({ lang, title }: { lang: string; title: string }) => {
  const { t } = await getTranslation(lang);
  return (
    <div className="flex w-full flex-col items-center">
      <SectionHeading>{title}</SectionHeading>
      <div className="flex flex-wrap justify-center gap-5 pt-4">
        {siteConfig.studies.map((study) => (
          <Reveal key={study.name}>
            <Card className="h-full max-w-card-sm border-1 border-divider dark:border-0">
              <CardHeader className="flex-col items-start px-4 pb-0 pt-2">
                <span className="text-tiny font-bold uppercase">
                  {t(study.name)}
                </span>
                <span className="type-meta">{t(study.period)}</span>
                <span className="type-meta">{t(study.status)}</span>
                <h3 className="text-medium font-bold">{t(study.field)}</h3>
              </CardHeader>
              <CardBody className="flex items-center justify-center overflow-visible py-2">
                <Image
                  alt={t(study.name)}
                  className="rounded-xl object-cover"
                  src={study.logoUrl}
                  width={270}
                />
              </CardBody>
            </Card>
          </Reveal>
        ))}
      </div>
    </div>
  );
};
