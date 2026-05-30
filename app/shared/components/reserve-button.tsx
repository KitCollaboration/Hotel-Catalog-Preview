"use client";

import { notFound, useParams } from "next/navigation";
import { hotelData, IHotelData } from "../constants/hotel.data";
import ContactModal from "./modals/contact-modal";
import { useContext, useState } from "react";
import { AppContext } from "@/app/stores/application.context";

export default function ReserveButton({
  title,
  onClick,
  className = "",
}: {
  title: string;
  onClick: () => void;
  className?: string;
}) {
  const { hotel } = useParams();

  const currentData = hotelData[hotel as string] as {
    en: IHotelData;
    th?: IHotelData;
    color: string;
    textColor: string;
  };
  if (!currentData) {
    notFound();
  }
  const mainTheme = currentData.color;
  const textColor = currentData.textColor;

  const { setIsShowContact } = useContext(AppContext);

  return (
    <>
      <button
        onClick={() => {
          onClick();
          setIsShowContact(true);
        }}
        style={{ backgroundColor: mainTheme, color: textColor }}
        className={`${className} rounded-2xl px-5 py-3 font-semibold text-white transition hover:bg-neutral-800 `}
      >
        {title}
      </button>
    </>
  );
}
