"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { useTranslations } from "next-intl";
import { ModalBase, CertificatesContent, CVContent } from "@ui/modals";

type ModalType = "cv" | "certificates" | null;

interface ModalContextValue {
  openModal: (type: ModalType) => void;
  closeModal: () => void;
}

const ModalContext = createContext<ModalContextValue | undefined>(undefined);

export function GlobalModalProvider({ children }: { children: ReactNode }) {
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const tCv = useTranslations("cv");
  const tCert = useTranslations("certificates");

  const openModal = (type: ModalType) => setActiveModal(type);
  const closeModal = () => setActiveModal(null);

  return (
    <ModalContext.Provider value={{ openModal, closeModal }}>
      {children}

      {activeModal === "certificates" && (
        <ModalBase
          isOpen={true}
          onClose={closeModal}
          title={tCert("modalTitle")}
        >
          <CertificatesContent />
        </ModalBase>
      )}

      {activeModal === "cv" && (
        <ModalBase
          isOpen={true}
          onClose={closeModal}
          title={tCv("modalTitle")}
        >
          <CVContent />
        </ModalBase>
      )}
    </ModalContext.Provider>
  );
}

export const useGlobalModal = () => {
  const context = useContext(ModalContext);
  if (!context)
    throw new Error("useGlobalModal debe usarse dentro de GlobalModalProvider");
  return context;
};
