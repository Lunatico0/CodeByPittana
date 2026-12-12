"use client";

import { useTranslations } from "next-intl";
import { useGlobalModal } from "@context/GlobalModalContext";
import { techIcons } from "@icons/techIcons";
import ButtonSecondary from "@ui/ButtonSecondary";

interface DownloadCvButtonProps {
  className?: string;
  onClick?: () => void;
}

export default function DownloadCvButton({ className = "", onClick }: DownloadCvButtonProps) {
  const { openModal } = useGlobalModal();
  const t = useTranslations("cv");

  return (
    <ButtonSecondary
      as="button"
      onClick={() => {
        onClick?.();
        openModal("cv");
      }}
      className={`text-nowrap gap-2 !px-4 focus-visible:ring-2 focus-visible:ring-primary ${className}`}
    >
      {techIcons["diploma"]}
      {t("button")}
    </ButtonSecondary>
  );
}
