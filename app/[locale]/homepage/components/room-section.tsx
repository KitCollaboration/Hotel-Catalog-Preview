"use client";

import ReserveButton from "@/app/shared/components/reserve-button";
import { hotelData, IHotelData } from "@/app/shared/constants/hotel.data";
import { motion, Variants } from "framer-motion";
import { notFound, useParams, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function RoomSection({ fadeUp }: { fadeUp: Variants }) {
  const { locale, hotel } = useParams();
  const router = useRouter();

  const currentData = hotelData[hotel as string] as {
    en: IHotelData;
    th?: IHotelData;
    color: string;
    textColor: string;
  };
  console.log(hotel, ":hotel");
  if (!currentData) {
    notFound();
  }
  const byLangData = currentData[locale as "th" | "en"]?.rooms;
  const mainTheme = currentData.color;
  const textColor = currentData.textColor;
  useEffect(() => {}, [hotel]);
  return (
    <>
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        id="rooms"
        className="bg-neutral-100 px-8 py-24 md:px-20"
      >
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p
              className="mb-4 text-sm uppercase tracking-[0.3em]"
              style={{ color: textColor }}
            >
              {byLangData?.title}
            </p>

            <h3 className="text-4xl font-bold">{byLangData?.label}</h3>
          </div>

          {/* <button className="rounded-2xl border border-black px-6 py-3 font-semibold transition hover:bg-[#1cad2a] hover:border-[#1cad2a] hover:text-white">
            View All Rooms
          </button> */}
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3 ">
          {byLangData &&
            byLangData.room.map((room) => (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                key={room.roomName}
                className="overflow-hidden rounded-[2rem] bg-white shadow-xl "
              >
                <img
                  src={room.image}
                  alt={room.roomName}
                  className="h-72 w-full object-cover"
                />

                <div className="p-6">
                  <div className="flex items-start justify-between">
                    <h4 className="text-2xl font-bold max-w-[60%]">
                      {room.roomName}
                    </h4>
                    <p className="font-semibold text-neutral-600">
                      {room.price}
                    </p>
                  </div>

                  <p className="mt-4 leading-7 text-neutral-600">
                    {room.roomDesc}
                  </p>

                  <ReserveButton
                    title={byLangData.reserve}
                    onClick={() => {}}
                    className="mt-5 transition hover:-translate-y-2"
                  />
                </div>
              </motion.div>
            ))}
        </div>
      </motion.section>
    </>
  );
}
