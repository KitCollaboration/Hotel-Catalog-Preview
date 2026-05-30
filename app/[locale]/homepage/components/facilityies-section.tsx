"use client";

import { hotelData, IHotelData } from "@/app/shared/constants/hotel.data";
import { notFound, useParams } from "next/navigation";

export default function FacilitiesSection() {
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
  const byLangData = currentData[locale as "th" | "en"]?.facilities;
  const mainTheme = currentData.color;
  const textColor = currentData.textColor;
  return (
    <>
      <div className="px-8 md:px-20 w-full pb-5 py-24">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-neutral-500">
          Facilities
        </p>
      </div>
      <section
        id="facilities"
        className="grid gap-6 px-8 pb-24 pt-5 md:grid-cols-4 md:px-20"
      >
        {byLangData?.map((item, index) => (
          <div
            key={index}
            className="group rounded-[2rem] border p-10 border-neutral-200 bg-white  transition-all duration-300 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-2xl"
          >
            <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-neutral-100 text-3xl transition ">
              {item.icon}
            </div>

            <h4
              className="text-xl font-semibold tracking-tight"
              style={{ color: textColor }}
            >
              {item.title}
            </h4>
          </div>
        ))}
      </section>
    </>
  );
}
