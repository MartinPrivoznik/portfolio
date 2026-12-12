import { Divider } from "@heroui/react";
import { siteConfig } from "@/config/site";
import { Hero } from "@/components/home/Hero";
import { PositionCards } from "@/components/home/PositionCards";
import { Studies } from "@/components/home/Studies";
import { Techstack } from "@/components/shared/Techstack";
import { CtaGroup } from "@/components/ui/CtaGroup";
import { PageSection } from "@/components/ui/PageSection";
import type { LocaleParams } from "@/types";
import { getTranslation } from "../i18n";

export default async function HomePage({ params }: LocaleParams) {
  const { lang } = await params;
  const { t } = await getTranslation(lang);
  return (
    <>
      <Hero lang={lang} />
      <PageSection>
        <div className="flex w-full max-w-wide flex-col gap-4 lg:flex-row lg:gap-6">
          <div className="w-full lg:w-1/2">
            <PositionCards
              lang={lang}
              title={t("currentPositions")}
              positions={siteConfig.currentPositions}
            />
          </div>
          <div className="flex justify-center lg:w-1/2">
            <Techstack lang={lang} />
          </div>
        </div>
        <Divider />
        <PositionCards
          lang={lang}
          title={t("experienceRoadmap")}
          positions={siteConfig.experiences}
          columns={2}
        />
        <Divider />
        <Studies title={t("mapOfStudies")} lang={lang} />
        <Divider />
        <CtaGroup
          lang={lang}
          heading={t("wannaKnowMore")}
          links={[
            { href: "/about", label: t("aboutMe") },
            { href: "/projects", label: t("myProjects") },
            { href: "/cv", label: t("cv") },
          ]}
        />
      </PageSection>
    </>
  );
}
