import { getTranslation } from "@/app/i18n";
import { ContactForm } from "@/components/contact/ContactForm";
import { SubpageHeader } from "@/components/shared/SubpageHeader";
import { PageSection } from "@/components/ui/PageSection";
import { buildPageMetadata } from "@/helpers/metadata";
import contactHeroImg from "@/public/images/contact-page-hero-min.webp";
import type { LocaleParams } from "@/types";

export const generateMetadata = async ({ params }: LocaleParams) =>
  buildPageMetadata({
    lang: (await params).lang,
    path: "/contact",
    titleKey: "contact",
    descriptionKey: "contactDescription",
  });

export default async function ContactPage({ params }: LocaleParams) {
  const { lang } = await params;
  const { t } = await getTranslation(lang);
  return (
    <>
      <SubpageHeader
        heading={t("contact")}
        subheading={t("contactSubheading")}
        image={contactHeroImg}
        photoPosition="upper-right"
      />
      <PageSection>
        <ContactForm />
      </PageSection>
    </>
  );
}
