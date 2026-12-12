import { Divider } from "@heroui/react";
import { useTranslation } from "@/app/i18n";
import { HideOnScroll } from "@/components/animations/HideOnScroll";
import { CvAchievements } from "@/components/cv/Achievements";
import { CvCommunication } from "@/components/cv/Communication";
import { CvCurrentPosition } from "@/components/cv/CurrentPosition";
import { CvEducation } from "@/components/cv/Education";
import { CvEmploymentHistory } from "@/components/cv/EmploymentHistory";
import { CvPageHeading } from "@/components/cv/PageHeading";
import { Techstack } from "@/components/shared/Techstack";
import { CtaGroup } from "@/components/ui/CtaGroup";
import { PageSection } from "@/components/ui/PageSection";
import IInternationalizedPageParams from "@/models/IInternationalizedPageParams";

export default async function CvPage({
  params,
}: {
  params: Promise<IInternationalizedPageParams>;
}) {
  const { lang } = await params;
  const { t } = await useTranslation(lang);

  return (
    <>
      <CvPageHeading lang={lang} />
      <PageSection>
        <div className="flex w-full flex-col gap-6 lg:flex-row lg:gap-0">
          <HideOnScroll>
            <CvCurrentPosition lang={lang} />
          </HideOnScroll>
          <Divider className="lg:hidden" />
          <HideOnScroll>
            <Techstack lang={lang} />
          </HideOnScroll>
        </div>
        <Divider />
        <HideOnScroll>
          <CvEmploymentHistory lang={lang} />
        </HideOnScroll>
        <Divider />
        <div className="flex w-full flex-col gap-6 lg:flex-row lg:gap-0">
          <HideOnScroll>
            <CvEducation lang={lang} />
          </HideOnScroll>
          <Divider className="lg:hidden" />
          <HideOnScroll>
            <CvCommunication lang={lang} />
          </HideOnScroll>
        </div>
        <Divider />
        <HideOnScroll>
          <CvAchievements lang={lang} />
        </HideOnScroll>
        <Divider />
        <CtaGroup
          lang={lang}
          heading={t("contactSubheading")}
          links={[{ href: "/contact", label: t("contactMe") }]}
        />
      </PageSection>
    </>
  );
}
