import { useTranslation } from "@/app/i18n";
import { AboutMeList } from "@/components/about/AboutMeList";
import { SubpageHeader } from "@/components/shared/SubpageHeader";
import { CtaGroup } from "@/components/ui/CtaGroup";
import { PageSection } from "@/components/ui/PageSection";
import IInternationalizedPageParams from "@/models/IInternationalizedPageParams";

export default async function AboutPage({
  params,
}: {
  params: Promise<IInternationalizedPageParams>;
}) {
  const { lang } = await params;
  const { t } = await useTranslation(lang);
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
        <CtaGroup
          lang={lang}
          heading={t("contactSubheading")}
          links={[{ href: "/contact", label: t("contactMe") }]}
        />
      </PageSection>
    </>
  );
}
