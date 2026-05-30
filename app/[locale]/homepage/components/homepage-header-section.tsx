"use client";

import { hotelData, IHotelData } from "@/app/shared/constants/hotel.data";
import { notFound, useParams, useRouter } from "next/navigation";

export default function HomepageHeaderSection() {
  const router = useRouter();
  const { locale, hotel } = useParams();
  const currentData = hotelData[hotel as string] as {
    en: IHotelData;
    th?: IHotelData;
  };
  if (!currentData) {
    notFound();
  }
  const byLangData = currentData[locale as "th" | "en"]?.navbar;

  return (
    <>
      <header className="relative z-10 flex items-center justify-between px-8 py-6 text-white">
        <h1
          onClick={() => {
            router.push(`/${locale}/homepage/${hotel}`);
          }}
          className="text-2xl font-bold tracking-[0.2em] hover:cursor-pointer"
        >
          {byLangData?.hotelIcon}
        </h1>

        <nav className="gap-8 flex text-sm uppercase tracking-wider items-center">
          <div className="rounded-full border border-white/30 bg-white/10 p-1 backdrop-blur-md">
            <div className="flex">
              <button
                onClick={() => router.push(`/en/homepage/${hotel}`)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold tracking-wider transition ${
                  locale === "en" ? "bg-white text-black" : "text-white"
                }`}
              >
                EN
              </button>

              <button
                onClick={() => router.push(`/th/homepage/${hotel}`)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold tracking-wider transition ${
                  locale === "th" ? "bg-white text-black" : "text-white"
                }`}
              >
                TH
              </button>
            </div>
          </div>
          <a
            href="#rooms"
            className="hover:text-neutral-300 transition hidden lg:block"
          >
            {byLangData?.room}
          </a>
          <a
            href="#about"
            className="hover:text-neutral-300 transition hidden lg:block"
          >
            {byLangData?.about}
          </a>
          <a
            href="#facilities"
            className="hover:text-neutral-300 transition hidden lg:block"
          >
            {byLangData?.facilities}
          </a>
          <a
            href="#contact"
            className="hover:text-neutral-300 transition hidden lg:block"
          >
            {byLangData?.contact}
          </a>
          {/* <a
            onClick={() => {
              router.push("/th/picture");
            }}
            href="#picture"
            className="hover:text-neutral-300 transition"
          >
            {byLangData?.picture}
          </a> */}
        </nav>
      </header>
    </>
  );
}
