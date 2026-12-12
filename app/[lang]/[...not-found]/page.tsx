import { CtaLink } from "@/components/ui/CtaLink";
import IInternationalizedPageParams from "@/models/IInternationalizedPageParams";
import { useTranslation } from "../../i18n";

export default async function NotFoundPage({
  params,
}: {
  params: Promise<IInternationalizedPageParams>;
}) {
  const { lang } = await params;
  const { t } = await useTranslation(lang);
  return (
    <section className="container flex min-h-[78vh] flex-col items-center justify-center gap-5">
      <h1 className="type-section text-center">{t("pageNotFound")}</h1>
      <CtaLink lang={lang} href="/">
        {t("backToHomePage")}
      </CtaLink>
    </section>
  );
}
