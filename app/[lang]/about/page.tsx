import { Divider } from "@heroui/react";
import { getTranslation } from "@/app/i18n";
import { AboutMeList } from "@/components/about/AboutMeList";
import { SubpageHeader } from "@/components/shared/SubpageHeader";
import { CtaGroup } from "@/components/ui/CtaGroup";
import { PageSection } from "@/components/ui/PageSection";
import { buildPageMetadata } from "@/helpers/metadata";
import type { LocaleParams } from "@/types";

export const generateMetadata = async ({ params }: LocaleParams) =>
  buildPageMetadata({
    lang: (await params).lang,
    path: "/about",
    titleKey: "aboutMe",
    descriptionKey: "aboutMeDescription",
  });

export default async function AboutPage({ params }: LocaleParams) {
  const { lang } = await params;
  const { t } = await getTranslation(lang);
  return (
    <>
      <SubpageHeader
        heading={t("aboutMe")}
        subheading={t("aboutMeSubheading")}
        imgSrc="/images/about-hero-min.webp"
        imgWidth={420}
        imgHeight={400}
        cutout
      />
      <PageSection>
        <AboutMeList lang={lang} />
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
