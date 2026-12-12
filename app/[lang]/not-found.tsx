import { lang as getLang } from "next/root-params";
import { CtaLink } from "@/components/ui/CtaLink";
import { MessageSection } from "@/components/ui/MessageSection";
import { getTranslation } from "../i18n";

export default async function NotFound() {
  const lang = await getLang();
  const { t } = await getTranslation(lang);
  return (
    <MessageSection title={t("pageNotFound")}>
      <CtaLink lang={lang} href="/">
        {t("backToHomePage")}
      </CtaLink>
    </MessageSection>
  );
}
