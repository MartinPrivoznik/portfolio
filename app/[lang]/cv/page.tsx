import { Divider } from "@heroui/react";
import { getTranslation } from "@/app/i18n";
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
import { buildPageMetadata } from "@/helpers/metadata";
import type { LocaleParams } from "@/types";

export const generateMetadata = async ({ params }: LocaleParams) =>
  buildPageMetadata({
    lang: (await params).lang,
    path: "/cv",
    titleKey: "cv",
    descriptionKey: "cvDescription",
  });

export default async function CvPage({ params }: LocaleParams) {
  const { lang } = await params;
  const { t } = await getTranslation(lang);

  return (
    <>
      <CvPageHeading />
      <PageSection>
        <div className="flex w-full max-w-page flex-col gap-6 lg:flex-row lg:gap-0">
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
        <div className="flex w-full max-w-page flex-col gap-6 lg:flex-row lg:gap-0">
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
