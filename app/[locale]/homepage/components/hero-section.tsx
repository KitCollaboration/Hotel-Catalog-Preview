"use client";
import { hotelData, IHotelData } from "@/app/shared/constants/hotel.data";
import { motion, Variants } from "framer-motion";
import { notFound, useParams, useRouter } from "next/navigation";
import HomepageHeaderSection from "./homepage-header-section";
import ReserveButton from "@/app/shared/components/reserve-button";

export default function HeroSection({ fadeUp }: { fadeUp: Variants }) {
  const { locale, hotel } = useParams();
  const router = useRouter();

  const currentData = hotelData[hotel as string] as {
    en: IHotelData;
    th?: IHotelData;
    color: string;
  };
  if (!currentData) {
    notFound();
  }
  const byLangData = currentData[locale as "th" | "en"]?.hero;
  const mainTheme = currentData.color;
  return (
    <>
      <section
        className="relative h-screen bg-cover bg-center"
        style={{
          backgroundImage: `url(${byLangData?.coverBg})`,
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <HomepageHeaderSection />
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="relative z-10 flex h-[80%] items-center px-8 md:px-20"
        >
          <div className="max-w-3xl text-white">
            <p className="mb-4 text-sm uppercase tracking-[0.4em] text-neutral-200">
              {byLangData?.hotelName}
            </p>

            <h2 className="text-5xl font-bold leading-tight md:text-7xl">
              {byLangData?.hero}
            </h2>

            <p className="mt-6 max-w-xl text-lg text-neutral-200">
              {byLangData?.desc}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <ReserveButton
                title={byLangData?.booking || ""}
                onClick={() => {}}
              />

              <button
                onClick={() =>
                  router.push(`/${locale}/homepage/${hotel}#rooms`)
                }
                className="rounded-2xl border border-white px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-black"
              >
                {byLangData?.exploreRoom}
              </button>
            </div>
          </div>
        </motion.div>
      </section>
    </>
  );
}
