import { Divider, Image, cn } from "@heroui/react";
import { useTranslation } from "@/app/i18n";
import { siteConfig } from "@/config/site";
import { calculateMyAge } from "@/helpers/Calculator";
import { formatAge } from "@/helpers/formatAge";
import { Reveal } from "../animations/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

/** About page topics, text and photo alternating sides. */
export const AboutMeList = async ({ lang }: { lang: string }) => {
  const { t } = await useTranslation(lang);
  const age = calculateMyAge();

  return (
    <div className="flex w-full max-w-page flex-col items-center px-5 md:px-10">
      {siteConfig.aboutSections.map((section, i) => {
        const reversed = i % 2 === 1;
        return (
          <div className="min-h-hero w-full" key={section.name}>
            <div
              className={cn(
                "mb-4 mt-3 flex w-full flex-col md:flex-row",
                reversed && "md:flex-row-reverse",
              )}
            >
              <div className="flex w-full flex-col justify-center">
                <SectionHeading align="start">{t(section.name)}</SectionHeading>
                <Reveal>
                  <p className="type-body">
                    {formatAge(t(section.desc), age)}
                  </p>
                </Reveal>
              </div>
              <div
                className={cn(
                  "mt-5 flex w-full justify-center md:mt-0",
                  reversed ? "pr-5 md:justify-start" : "pl-5 md:justify-end",
                )}
              >
                <Reveal>
                  <Image
                    src={section.imgPath}
                    alt={t(section.name)}
                    width={section.imgWidth}
                  />
                </Reveal>
              </div>
            </div>
            <Divider />
          </div>
        );
      })}
    </div>
  );
};
