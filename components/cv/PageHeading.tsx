"use client";

import { useState } from "react";
import { SubpageHeader } from "../shared/SubpageHeader";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  useDisclosure,
  Button,
} from "@heroui/react";
import { useTranslation } from "@/app/i18n/client";

/** CV header; the "[.pdf]" link next to the title is a rick roll. */
export const CvPageHeading = () => {
  const { t } = useTranslation();
  const [showPdfJoke, setShowPdfJoke] = useState(true);
  const [subHeadingText, setSubHeadingText] = useState<string>(
    t("soIDontHaveToSendPdf"),
  );
  const modal = useDisclosure();

  const toggleRickRoll = () => {
    modal.onOpen();
    setSubHeadingText(t("whatDidYouThinkGoWatchThisPage"));
    setShowPdfJoke(false);
  };

  return (
    <>
      <SubpageHeader
        heading={t("cv")}
        subheading={subHeadingText}
        imgSrc="/images/about/1-min.webp"
        imgWidth={430}
        imgHeight={300}
        headingAction={
          showPdfJoke
            ? { label: t("pdfLink"), onPress: toggleRickRoll }
            : undefined
        }
      />
      <Modal isOpen={modal.isOpen} onOpenChange={modal.onOpenChange} size="2xl">
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                {t("rickRollTitle")}
              </ModalHeader>
              <ModalBody>
                <iframe
                  className="aspect-video w-full"
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                  title="Rick Astley - Never Gonna Give You Up (Official Music Video)"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                ></iframe>
              </ModalBody>
              <ModalFooter>
                <Button color="primary" onPress={onClose}>
                  {t("close")}
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
};
