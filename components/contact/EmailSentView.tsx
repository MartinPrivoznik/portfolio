"use client";

import { Button } from "@heroui/react";
import { Reveal } from "../animations/Reveal";
import { Dispatch, SetStateAction } from "react";
import { useTranslation } from "@/app/i18n/client";

export const EmailSentView = (props: {
  setShowEmailSentView: Dispatch<SetStateAction<boolean>>;
  lang: string;
}) => {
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
            onPress={() => props.setShowEmailSentView(false)}
          >
            {t("sendNextEmail")}
          </Button>
        </div>
      </Reveal>
    </div>
  );
};
