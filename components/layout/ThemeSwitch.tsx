"use client";

import { FC } from "react";
import { VisuallyHidden } from "@react-aria/visually-hidden";
import {
  SwitchProps,
  useSwitch,
  Modal,
  ModalBody,
  ModalContent,
  cn,
  useDisclosure,
} from "@heroui/react";
import { useTheme } from "next-themes";
import { useIsSSR } from "@react-aria/ssr";

import { MoonFilledIcon, SunFilledIcon } from "../ui/Icons";
import { useTranslation } from "@/app/i18n/client";
import Image from "next/image";

type ThemeSwitchProps = {
  className?: string;
  classNames?: SwitchProps["classNames"];
};

/** Light/dark toggle; switching to light mode earns a "you monster" meme. */
export const ThemeSwitch: FC<ThemeSwitchProps> = ({ className, classNames }) => {
  const { theme, setTheme } = useTheme();
  const isSSR = useIsSSR();
  const { t } = useTranslation();

  const youMonsterModal = useDisclosure();

  const isLight = theme === "light" || isSSR;

  const onChange = () => {
    setTheme(theme === "light" ? "dark" : "light");
    if (theme === "dark") {
      youMonsterModal.onOpen();
    }
  };

  const {
    Component,
    slots,
    isSelected,
    getBaseProps,
    getInputProps,
    getWrapperProps,
  } = useSwitch({
    isSelected: isLight,
    "aria-label": t(isLight ? "switchToDarkMode" : "switchToLightMode"),
    onChange,
  });

  return (
    <Component
      {...getBaseProps({
        className: cn(
          "px-px transition-opacity hover:opacity-80 cursor-pointer",
          className,
          classNames?.base,
        ),
      })}
    >
      <VisuallyHidden>
        <input {...getInputProps()} />
      </VisuallyHidden>
      <div
        {...getWrapperProps()}
        className={slots.wrapper({
          class: cn(
            [
              "w-auto h-auto",
              "bg-transparent",
              "rounded-lg",
              "flex items-center justify-center",
              "group-data-[selected=true]:bg-transparent",
              "!text-default-500",
              "pt-px",
              "px-0",
              "mx-0",
            ],
            classNames?.wrapper,
          ),
        })}
      >
        {!isSelected || isSSR ? (
          <SunFilledIcon size={22} />
        ) : (
          <MoonFilledIcon size={22} />
        )}
      </div>
      <Modal
        isOpen={youMonsterModal.isOpen}
        onOpenChange={youMonsterModal.onOpenChange}
        size="2xl"
      >
        <ModalContent>
          <ModalBody className="py-6">
            <Image
              src="/images/memes/youmonster.webp"
              alt={t("youMonster")}
              width={639}
              height={337}
            />
          </ModalBody>
        </ModalContent>
      </Modal>
    </Component>
  );
};
