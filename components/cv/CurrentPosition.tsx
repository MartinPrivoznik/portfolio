import { getTranslation } from "@/app/i18n";
import { siteConfig } from "@/config/site";
import { Reveal } from "../animations/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { SkillChips } from "../ui/SkillChips";
import { SurfaceCard } from "../ui/SurfaceCard";
import { PositionHeader } from "./PositionHeader";

export const CvCurrentPosition = async ({ lang }: { lang: string }) => {
  const { t } = await getTranslation(lang);
  return (
    <div className="flex h-full w-full flex-col items-center">
      <SectionHeading>{t("currentPositions")}</SectionHeading>
      <div className="flex w-full max-w-narrow flex-1 flex-col gap-3 pt-4 sm:px-5">
        {siteConfig.currentPositions.map((position) => (
          <Reveal key={position.name} className="w-full flex-1">
            <SurfaceCard className="h-full">
              <PositionHeader
                lang={lang}
                position={position}
                layout="stacked"
              />
              <p className="type-body pt-4">{t(position.description)}</p>
              <SkillChips skills={position.skills} className="mt-auto pt-5" />
            </SurfaceCard>
          </Reveal>
        ))}
      </div>
    </div>
  );
};
