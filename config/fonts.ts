import { Inter as FontSans } from "next/font/google";

/** Exposed as `--font-sans`, which `fontFamily.sans` in tailwind.config.ts uses. */
export const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
});
