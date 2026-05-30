"use client";

import ContactModal from "@/app/shared/components/modals/contact-modal";
import { AppContext } from "@/app/stores/application.context";
import { useContext } from "react";

export default function ContactModalWrapper() {
  const { isShowContact, setIsShowContact } = useContext(AppContext);

  return (
    <>
      <ContactModal
        isOpen={isShowContact}
        onClose={() => {
          setIsShowContact(false);
        }}
      />
    </>
  );
}
