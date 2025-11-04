"use client";

import Image from "next/image";

export default function InstagramSection() {
  const images = [
    "/images/instagram/1.jpg",
    "/images/instagram/2.jpg",
    "/images/instagram/3.jpg",
    "/images/instagram/4.jpg",
    "/images/instagram/5.jpg",
    "/images/instagram/6.jpg",
    "/images/instagram/7.jpg",
    "/images/instagram/8.jpg",
    "/images/instagram/9.jpg",
    "/images/instagram/10.jpg",
  ];

  return (
    <section className="w-full py-24 bg-[#e0dcd6]">
      {/* Section Heading */}
      <h2
        className="text-center mb-12"
        style={{
          fontFamily: "'Playfair Display', serif",
          color: "#5a3e36",
          fontSize: "48px",
          lineHeight: "1.1",
        }}
      >
        Follow us on Instagram
      </h2>

      {/* IG Grid - full width */}
      <div className="w-full grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4">
        {images.map((src, idx) => (
          <div key={idx} className="relative w-full aspect-square overflow-hidden">
            <Image
              src={src}
              alt={`Instagram Post ${idx + 1}`}
              fill
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
