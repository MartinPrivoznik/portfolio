import { Divider, Image, cn } from "@heroui/react";
import { getTranslation } from "@/app/i18n";
import { siteConfig } from "@/config/site";
import { getAge } from "@/helpers/age";
import { Reveal } from "../animations/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

/** About page topics, text and photo alternating sides. */
export const AboutMeList = async ({ lang }: { lang: string }) => {
  const { t } = await getTranslation(lang);
  const age = getAge();

  return (
    <div className="flex w-full max-w-wide flex-col sm:px-5">
      {siteConfig.aboutSections.map((section, i) => (
        <div key={section.name}>
          {i > 0 && <Divider />}
          <div
            className={cn(
              "flex flex-col items-center gap-6 py-8 md:flex-row md:gap-12",
              i % 2 === 1 && "md:flex-row-reverse",
            )}
          >
            <div className="flex w-full flex-1 flex-col">
              <SectionHeading align="start">{t(section.name)}</SectionHeading>
              <Reveal>
                {/* Justified on phones, where the narrow column makes a ragged edge stand out; hyphens keep the gaps even. */}
                <p className="type-body hyphens-auto text-justify md:hyphens-manual md:text-left">
                  {t(section.desc, { age })}
                </p>
              </Reveal>
            </div>
            <div className="flex shrink-0 justify-center md:w-2/5">
              <Reveal>
                <Image
                  src={section.imgPath}
                  alt={t(section.name)}
                  width={section.imgWidth}
                  className="max-h-80 object-cover"
                />
              </Reveal>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
