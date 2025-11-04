// /app/components/ServicesSection.tsx

import Image from "next/image";

export default function ServicesSection() {
  return (
    <section className="w-full pt-[20px] pb-40 bg-[#e0dcd6]">
      <div className="max-w-6xl mx-auto px-4">

        {/* Heading */}
        <h2
          className="text-center mb-20"
          style={{
            fontFamily: "'Playfair Display', serif",
            color: "#5a3e36",
            fontSize: "48px",
            lineHeight: "1.1",
          }}
        >
          Our Treatments
        </h2>

        {/* Service grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-16">
          
          {/* card 1 */}
          <div className="flex flex-col items-center text-center">
            <div className="w-[80px] h-[80px] relative mb-6">
              <Image src="/images/icon1.png" alt="Laser" fill className="object-contain" />
            </div>
            <h3
              className="mb-4"
              style={{
                fontFamily: "'Playfair Display', serif",
                color: "#5a3e36",
                fontSize: "24px",
              }}
            >
              Laser Hair Removal
            </h3>
            <p
              style={{
                fontFamily: "'Playfair Display', serif",
                color: "#5a3e36",
                fontSize: "16px",
                lineHeight: "1.3",
              }}
            >
              Smooth, radiant confidence — long-lasting, precise and gentle.
            </p>
          </div>

          {/* card 2 */}
          <div className="flex flex-col items-center text-center">
            <div className="w-[80px] h-[80px] relative mb-6">
              <Image src="/images/icon2.png" alt="Waxing" fill className="object-contain" />
            </div>
            <h3
              className="mb-4"
              style={{
                fontFamily: "'Playfair Display', serif",
                color: "#5a3e36",
                fontSize: "24px",
              }}
            >
              Waxing
            </h3>
            <p
              style={{
                fontFamily: "'Playfair Display', serif",
                color: "#5a3e36",
                fontSize: "16px",
                lineHeight: "1.3",
              }}
            >
              Gentle waxing for soft, smooth, beautiful skin.
            </p>
          </div>

          {/* card 3 */}
          <div className="flex flex-col items-center text-center">
            <div className="w-[80px] h-[80px] relative mb-6">
              <Image src="/images/icon3.png" alt="Facials" fill className="object-contain" />
            </div>
            <h3
              className="mb-4"
              style={{
                fontFamily: "'Playfair Display', serif",
                color: "#5a3e36",
                fontSize: "24px",
              }}
            >
              Facials
            </h3>
            <p
              style={{
                fontFamily: "'Playfair Display', serif",
                color: "#5a3e36",
                fontSize: "16px",
                lineHeight: "1.3",
              }}
            >
              Curated treatments to restore glow, clarity and balance.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
