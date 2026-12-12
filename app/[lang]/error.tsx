"use client";

import { Button } from "@heroui/react";
import { useEffect } from "react";
import { useTranslation } from "@/app/i18n/client";
import { MessageSection } from "@/components/ui/MessageSection";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { t } = useTranslation();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <MessageSection title={t("errorTitle")}>
      <Button color="primary" radius="full" variant="shadow" onPress={reset}>
        {t("tryAgain")}
      </Button>
    </MessageSection>
  );
}
