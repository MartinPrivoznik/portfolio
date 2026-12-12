import { Progress } from "@heroui/react";
import { getTranslation } from "@/app/i18n";
import { siteConfig } from "@/config/site";
import { Reveal } from "../animations/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

/** Language skills as read-only percentage bars. */
export const CvCommunication = async ({ lang }: { lang: string }) => {
  const { t } = await getTranslation(lang);
  return (
    <div className="mx-auto flex w-full max-w-narrow flex-col items-center">
      <SectionHeading>{t("communication")}</SectionHeading>
      <div className="flex w-full flex-col gap-3 pt-4 sm:px-5">
        {siteConfig.cv.communicationSkills.map((skill) => (
          <Reveal key={skill.name} className="w-full">
            <Progress
              color="primary"
              label={t(skill.name)}
              value={skill.value}
              valueLabel={`${skill.value} %`}
              showValueLabel
              className="w-full"
            />
          </Reveal>
        ))}
      </div>
    </div>
  );
};
