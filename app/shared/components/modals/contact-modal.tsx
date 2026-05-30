"use client";

import { motion, AnimatePresence } from "framer-motion";
import { notFound, useParams } from "next/navigation";
import { FiX, FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import { hotelData, IHotelData } from "../../constants/hotel.data";

export default function ContactModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const { hotel, locale } = useParams();

  const currentData = hotelData[hotel as string] as {
    en: IHotelData;
    th?: IHotelData;
    color: string;
    textColor: string;
  };
  if (!currentData) {
    notFound();
  }
  const byLangData = currentData[locale as "th" | "en"]?.contact;

  const mainTheme = currentData.color;
  const textColor = currentData.textColor;

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
            />

            {/* Modal */}
            <motion.div
              className="fixed left-1/2 top-1/2 z-50 w-[90%] max-w-lg -translate-x-1/2 -translate-y-1/2"
              initial={{
                opacity: 0,
                scale: 0.8,
                y: 40,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.8,
                y: 40,
              }}
              transition={{
                duration: 0.25,
              }}
            >
              <div className="relative rounded-[2rem] bg-white p-8 shadow-2xl">
                {/* Close */}
                <button
                  style={{ color: textColor }}
                  onClick={onClose}
                  className="absolute right-5 top-8 rounded-full p-2 transition hover:bg-gray-100"
                >
                  <FiX size={22} />
                </button>

                {/* Header */}
                <div className="mb-8">
                  <h2
                    style={{ color: textColor }}
                    className="text-3xl font-bold"
                  >
                    Contact Us
                  </h2>

                  <p className="mt-2 text-gray-500">
                    Feel free to reach out anytime.
                  </p>
                </div>

                {/* Contact Items */}
                <div className="space-y-5">
                  <div className="flex items-center gap-4">
                    <div
                      style={{ color: textColor }}
                      className="rounded-2xl bg-gray-100 p-3"
                    >
                      <FiMail size={20} />
                    </div>

                    <div style={{ color: textColor }}>
                      <p className="text-sm text-gray-500">Email</p>

                      <p className="font-medium">{byLangData?.email}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div
                      style={{ color: textColor }}
                      className="rounded-2xl bg-gray-100 p-3"
                    >
                      <FiPhone size={20} />
                    </div>

                    <div style={{ color: textColor }}>
                      <p className="text-sm text-gray-500">Phone</p>

                      <p className="font-medium">{byLangData?.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div
                      style={{ color: textColor }}
                      className="rounded-2xl bg-gray-100 p-3"
                    >
                      <FiMapPin size={20} />
                    </div>

                    <div style={{ color: textColor }}>
                      <p className="text-sm text-gray-500">Location</p>

                      <p className="font-medium">{byLangData?.location}</p>
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <button
                  onClick={onClose}
                  style={{ backgroundColor: mainTheme, color: textColor }}
                  className="mt-8 w-full rounded-2xl py-4 text-white transition hover:scale-[1.02]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
