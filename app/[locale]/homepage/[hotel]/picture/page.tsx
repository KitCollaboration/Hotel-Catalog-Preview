"use client";

import { useParams, useRouter } from "next/navigation";
import HomepageHeaderSection from "../../components/homepage-header-section";

const images = [
  {
    src: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
    className: "",
  },
  {
    src: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
    className: "",
  },
  {
    src: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa",
    className: "md:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb",
    className: "md:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
    className: "md:col-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
    className: "",
  },
  {
    src: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
    className: "",
  },
  {
    src: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa",
    className: "md:row-span-2 md:col-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
    className: "",
  },
  {
    src: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
    className: "",
  },
  {
    src: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa",
    className: "md:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb",
    className: "md:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
    className: "md:col-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
    className: "",
  },
  {
    src: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
    className: "",
  },
];

export default function PictureBook() {
  const router = useRouter();
  const { locale, hotel } = useParams();
  return (
    <>
      <HomepageHeaderSection />
      <section className="px-8 py-24 md:px-20">
        <div className="mb-12">
          <p className="text-sm uppercase tracking-[0.3em] text-neutral-500">
            Gallery
          </p>

          <h2 className="mt-4 text-4xl font-bold leading-tight">
            Discover Our Hotel
          </h2>
        </div>

        <div className="grid auto-rows-[220px] grid-cols-1 gap-5 md:grid-cols-4">
          {images.map((image, index) => (
            <div
              key={index}
              className={`group overflow-hidden rounded-[2rem] ${image.className}`}
            >
              <img
                src={image.src}
                alt="Hotel"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
