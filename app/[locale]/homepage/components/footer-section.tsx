"use client";

import { hotelData, IHotelData } from "@/app/shared/constants/hotel.data";
import { notFound, useParams } from "next/navigation";

export default function FooterSection() {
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
  const byLangData = currentData[locale as "th" | "en"]?.footer;

  const mainTheme = currentData.color;
  const textColor = currentData.textColor;

  return (
    <>
      <footer
        id="contact"
        className="border-t border-neutral-200 px-8 py-10 md:px-20"
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h4 style={{ color: textColor }} className="text-2xl font-bold ">
              {byLangData?.hotelName}
            </h4>
            <p className="mt-2 text-neutral-600">{byLangData?.desc}</p>
          </div>

          <div className="flex gap-6 text-neutral-600">
            {byLangData?.instragram && <a href="#">{byLangData.instragram}</a>}
            {byLangData?.facebook && <a href="#">{byLangData.facebook}</a>}
            {byLangData?.booking && <a href="#">{byLangData.booking}</a>}
          </div>
        </div>
      </footer>
    </>
  );
}
