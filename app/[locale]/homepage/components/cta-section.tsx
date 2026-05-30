"use client";

import { hotelData, IHotelData } from "@/app/shared/constants/hotel.data";
import { AppContext } from "@/app/stores/application.context";
import { notFound, useParams } from "next/navigation";
import { useContext } from "react";

export default function CtaSection() {
  const { locale, hotel } = useParams();

  const currentData = hotelData[hotel as string] as {
    en: IHotelData;
    th?: IHotelData;
    color: string;
    textColor: string;
  };
  if (!currentData) {
    notFound();
  }
  const byLangData = currentData[locale as "th" | "en"]?.cta;
  const mainTheme = currentData.color;
  const textColor = currentData.textColor;

  const { setIsShowContact } = useContext(AppContext);

  return (
    <>
      <section className="px-8 pb-24 md:px-20">
        <div
          style={{ outlineColor: mainTheme }}
          className="rounded-[3rem] outline-1  px-10 py-20 text-center text-white"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-neutral-400">
            {byLangData?.label}
          </p>

          <h3
            className="mt-4 text-4xl font-bold md:text-6xl "
            style={{ color: textColor }}
          >
            {byLangData?.title}
          </h3>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-neutral-300">
            {byLangData?.desc}
          </p>

          <button
            onClick={() => {
              setIsShowContact(true);
            }}
            style={{ outlineColor: mainTheme, color: mainTheme }}
            className="mt-10 rounded-2xl bg-white px-8 py-4 font-semibold outline transition hover:scale-105"
          >
            {byLangData?.reserveBtn}
          </button>
        </div>
      </section>
    </>
  );
}
