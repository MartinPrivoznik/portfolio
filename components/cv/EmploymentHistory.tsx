import { getTranslation } from "@/app/i18n";
import { siteConfig } from "@/config/site";
import { Reveal } from "../animations/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { SkillChips } from "../ui/SkillChips";
import { SurfaceCard } from "../ui/SurfaceCard";
import { PositionHeader } from "./PositionHeader";

/** Past positions on a vertical timeline, newest first. */
export const CvEmploymentHistory = async ({ lang }: { lang: string }) => {
  const { t } = await getTranslation(lang);
  const positions = siteConfig.experiences;
  return (
    <div className="mx-auto flex w-full max-w-content flex-col items-center">
      <SectionHeading>{t("employmentHistory")}</SectionHeading>
      <ol className="mt-6 w-full sm:px-5">
        {positions.map((position, i) => (
          <li
            key={position.name}
            className="relative pb-6 pl-7 last:pb-2 sm:pb-8 sm:pl-10"
          >
            {/* timeline line centred under the 16px dot, stops at the last item */}
            {i < positions.length - 1 && (
              <span
                className="absolute bottom-0 left-[7px] top-8 w-0.5 bg-default-200"
                aria-hidden="true"
              />
            )}
            <span
              className="absolute left-0 top-6 block size-4 rounded-full bg-primary ring-4 ring-primary/20"
              aria-hidden="true"
            />
            <Reveal className="w-full">
              <SurfaceCard padding="lg">
                <PositionHeader lang={lang} position={position} />
                <p className="type-body pt-4">{t(position.description)}</p>
                {position.skills.length > 0 && (
                  <SkillChips
                    skills={position.skills}
                    size="sm"
                    className="pt-4"
                  />
                )}
              </SurfaceCard>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
};
