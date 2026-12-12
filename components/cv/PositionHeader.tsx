import { Link } from "@heroui/react";
import { useTranslation } from "@/app/i18n";
import type { Position } from "@/types";
import { CompanyLogo } from "./CompanyLogo";

type PositionHeaderProps = {
  lang: string;
  position: Position;
  /**
   * `stacked`: big logo, dates under the company (current position).
   * `split`: dates in a right-hand column from `sm` up (employment history).
   */
  layout?: "stacked" | "split";
};

/** Logo, role, company link and dates at the top of a CV position card. */
export const PositionHeader = async ({
  lang,
  position,
  layout = "split",
}: PositionHeaderProps) => {
  const { t } = await useTranslation(lang);
  const stacked = layout === "stacked";

  const company = (
    <span className="text-default-600">
      {`${position.name} · `}
      <Link
        href={position.url}
        isExternal={!position.url.startsWith("/")}
        className="text-medium"
      >
        {position.urlText}
      </Link>
    </span>
  );

  return (
    <div className={stacked ? "flex items-center gap-4" : "flex items-start gap-4"}>
      <CompanyLogo
        src={position.logoUrl}
        name={position.name}
        size={stacked ? "lg" : "md"}
      />
      {stacked ? (
        <div className="flex min-w-0 flex-col">
          <h3 className="type-card-title">{t(position.role)}</h3>
          {company}
          <span className="type-meta">
            {t(position.period)} - {t(position.length)}
          </span>
        </div>
      ) : (
        <div className="flex min-w-0 flex-1 flex-col gap-x-4 gap-y-1 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex min-w-0 flex-col">
            <h3 className="type-card-title">{t(position.role)}</h3>
            {company}
          </div>
          <div className="type-meta flex shrink-0 flex-wrap gap-x-1 sm:flex-col sm:items-end">
            <span className="whitespace-nowrap">{t(position.period)}</span>
            <span className="sm:hidden" aria-hidden="true">
              ·
            </span>
            <span className="whitespace-nowrap">{t(position.length)}</span>
          </div>
        </div>
      )}
    </div>
  );
};
