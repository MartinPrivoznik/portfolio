import { SVGProps } from "react";

export type IconSvgProps = SVGProps<SVGSVGElement> & {
  size?: number;
};

export type ContactFormType = {
  fullName: string;
  email: string;
  text: string;
  captchaToken: string;
};

/** Technology tag shown as a chip; `primary` marks the main technologies. */
export type SkillTag = {
  text: string;
  importance: "primary" | "default";
};

/** A job, current or past. String fields other than `name`, `url*` and `logoUrl` are translation keys. */
export type Position = {
  name: string;
  role: string;
  period: string;
  length: string;
  url: string;
  urlText: string;
  description: string;
  logoUrl: string;
  skills: SkillTag[];
};

/** Route params of every page and layout under `app/[lang]`. */
export type LocaleParams = { params: Promise<{ lang: string }> };
