import { useTranslation } from "@/app/i18n";
import { ContactForm } from "@/components/contact/ContactForm";
import { SubpageHeader } from "@/components/shared/SubpageHeader";
import { PageSection } from "@/components/ui/PageSection";
import IInternationalizedPageParams from "@/models/IInternationalizedPageParams";

export default async function ContactPage({
  params,
}: {
  params: Promise<IInternationalizedPageParams>;
}) {
  const { lang } = await params;
  const { t } = await useTranslation(lang);
  return (
    <>
      <SubpageHeader
        heading={t("contact")}
        subheading={t("contactSubheading")}
        imgSrc="/images/contact-page-hero-min.webp"
        imgWidth={430}
        imgHeight={300}
      />
      <PageSection>
        <ContactForm lang={lang} />
      </PageSection>
    </>
  );
}
