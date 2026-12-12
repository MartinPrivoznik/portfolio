import { NextRequest, NextResponse } from "next/server";
import { siteConfig } from "./config/site";

const localeOf = (pathname: string) =>
  siteConfig.siteLocales.find(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );

/**
 * Serves the default locale without a URL prefix: paths without a locale are
 * rewritten (not redirected) to `/en/...`, and explicit `/en/...` URLs are
 * redirected to their unprefixed form so each page has a single URL.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const locale = localeOf(pathname);

  if (locale === siteConfig.defaultLocale) {
    const unprefixed = pathname.slice(locale.length + 1) || "/";
    return NextResponse.redirect(new URL(unprefixed, request.url), 308);
  }
  if (locale) return;

  return NextResponse.rewrite(
    new URL(`/${siteConfig.defaultLocale}${pathname}`, request.url),
  );
}

export const config = {
  matcher: [
    "/((?!_next|public|images|favicon.ico|sitemap.xml|robots.txt|apple-touch-icon.png|logo192.png|.well-known).*)",
  ],
};
