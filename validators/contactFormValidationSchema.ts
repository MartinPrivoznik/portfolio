import type { TFunction } from "i18next";
import { object, string } from "yup";

/** Shared by the contact form (client) and the server action that sends it. */
export const contactFormValidationSchema = (t: TFunction) =>
  object().shape({
    fullName: string()
      .required(t("fieldRequired"))
      .max(100, t("enterMaximumOf100Chars")),
    email: string()
      .email(t("enterValidEmailAddress"))
      .required(t("fieldRequired"))
      .max(100, t("enterMaximumOf100Chars")),
    text: string()
      .required(t("fieldRequired"))
      .max(1000, t("enterMaximumOf1000Chars")),
    captchaToken: string().required(t("captchaRequired")),
  });
