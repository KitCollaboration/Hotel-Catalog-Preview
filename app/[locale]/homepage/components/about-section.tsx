"use client";

import { hotelData, IHotelData } from "@/app/shared/constants/hotel.data";
import { motion, Variants } from "framer-motion";
import { notFound, useParams, useRouter } from "next/navigation";

const fadeLeft: Variants = {
  hidden: {
    opacity: 0,
    x: -80,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
    },
  },
};

const fadeRight: Variants = {
  hidden: {
    opacity: 0,
    x: 80,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
    },
  },
};

export default function AboutSection() {
  const { locale, hotel } = useParams();

  const currentData = hotelData[hotel as string] as {
    en: IHotelData;
    th?: IHotelData;
    color: string;
    textColor: string;
    mapSrc: string;
  };
  if (!currentData) {
    notFound();
  }
  const byLangData = currentData[locale as "th" | "en"]?.about;
  const mainTheme = currentData.color;
  const textColor = currentData.textColor;
  const mapSrc = currentData.mapSrc;
  return (
    <>
      <section
        id="about"
        className="grid gap-14 overflow-hidden px-8 py-24 md:grid-cols-2 md:px-20"
      >
        {/* LEFT CONTENT */}
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.p
            className="mb-4 text-sm uppercase tracking-[0.3em] text-neutral-500"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            viewport={{ once: true }}
          >
            {byLangData?.label}
          </motion.p>

          <motion.h3
            style={{ color: textColor }}
            className="text-4xl font-bold leading-tight"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            viewport={{ once: true }}
          >
            {byLangData?.title}
          </motion.h3>

          <motion.p
            className="mt-6 text-lg leading-8 text-neutral-600"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.8 }}
            viewport={{ once: true }}
          >
            {byLangData?.desc}
          </motion.p>

          <div className="mt-10 grid grid-cols-2 gap-6">
            <motion.div
              className="rounded-3xl bg-neutral-100 p-6"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.7 }}
              viewport={{ once: true }}
              whileHover={{
                y: -8,
                scale: 1.03,
              }}
            >
              <h4 className="text-3xl font-bold" style={{ color: textColor }}>
                {byLangData?.roomAmount}+
              </h4>
              <p className="mt-2 text-neutral-600">{byLangData?.roomLabel}</p>
            </motion.div>

            <motion.div
              className="rounded-3xl bg-neutral-100 p-6"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.7 }}
              viewport={{ once: true }}
              whileHover={{
                y: -8,
                scale: 1.03,
              }}
            >
              <h4 className="text-3xl font-bold" style={{ color: textColor }}>
                {byLangData?.star}★
              </h4>
              <p className="mt-2 text-neutral-600">
                {byLangData?.guestRate} {byLangData?.guestLabel}
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          variants={fadeRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.iframe
            src={mapSrc}
            className="h-[450px] w-full rounded-[2rem] shadow-2xl"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            whileHover={{
              scale: 1.03,
            }}
            transition={{
              duration: 0.4,
            }}
          />
        </motion.div>
      </section>
    </>
  );
}
