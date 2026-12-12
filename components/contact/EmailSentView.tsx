"use client";

import { Button } from "@heroui/react";
import { useTranslation } from "@/app/i18n/client";
import { Reveal } from "../animations/Reveal";

/** Confirmation shown after the contact form was sent. */
export const EmailSentView = ({ onSendAnother }: { onSendAnother: () => void }) => {
  const { t } = useTranslation();
  return (
    <div className="flex w-full max-w-narrow flex-col items-center">
      <Reveal className="w-full">
        <div className="flex w-full flex-col items-center gap-3">
          <h2 className="type-section text-center">
            {t("messageSentAlert1")} <br />
            {t("messageSentAlert2")}
          </h2>
          <Button
            color="primary"
            variant="shadow"
            radius="full"
            className="font-semibold"
            onPress={onSendAnother}
          >
            {t("sendNextEmail")}
          </Button>
        </div>
      </Reveal>
    </div>
  );
};
