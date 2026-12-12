import { siteConfig } from "@/config/site";

/** Full years since `siteConfig.birthDate`. */
export const getAge = (today = new Date()) => {
  const birth = new Date(siteConfig.birthDate);
  const age = today.getFullYear() - birth.getFullYear();
  const hadBirthday =
    today.getMonth() > birth.getMonth() ||
    (today.getMonth() === birth.getMonth() && today.getDate() >= birth.getDate());
  return hadBirthday ? age : age - 1;
};
