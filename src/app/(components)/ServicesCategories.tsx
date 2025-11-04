// /src/app/(components)/ServicesCategories.tsx
"use client";
import React, { useMemo, useState } from "react";

type Service = {
  name: string;
  duration?: string;
  price?: string;
  description?: string;
};

const ITEMS_PER_PAGE = 10;
const ITEMS_CAP = 19;

const bodyServices: Service[] = [
  { name: "Bikini Laser", duration: "15 mins", price: "R 300" },
  { name: "Brazilian Laser", duration: "20 mins", price: "R 350" },
  { name: "Full Arm Laser", duration: "30 mins", price: "R 450" },
  { name: "Full Leg Laser", duration: "45 mins", price: "R 350" },
  { name: "Half Arm Laser", duration: "20 mins", price: "R 350" },
  { name: "Underarm Laser", duration: "15 mins", price: "R 250" },
  { name: "Full Body Laser", duration: "1 hr 40 mins", price: "R 1 799" },
  { name: "Bikini Wax", duration: "20 mins", price: "R 180" },
  { name: "Brazilian Wax", duration: "40 mins", price: "R 250" },
  { name: "Full Body Wax", duration: "2 hrs 30 mins", price: "R 899" },
  { name: "Manicure", duration: "45 mins", price: "R 250" },
  { name: "Pedicure", duration: "1 hr", price: "R 300" },
  { name: "Gel Nails", duration: "1 hr", price: "R 300" },
  { name: "Full Arm Wax", duration: "30 mins", price: "R 250" },
  { name: "Full Back Wax Men", duration: "45 mins", price: "R 320" },
  { name: "Wash & Blow Long", duration: "1 hr", price: "R 280" },
  { name: "Tidy Up", duration: "15 mins", price: "R 100" },
  { name: "Full Body Scrub and Massage", duration: "1 hr 30 mins", price: "R 950" },
  { name: "Body 2.0 (package)", duration: "2 hrs 30 mins", price: "R 2 249" },
].slice(0, ITEMS_CAP);

const faceServices: Service[] = [
  { name: "Phyto Anti-Ageing Facial", duration: "1 hr", price: "R 599" },
  { name: "Phyto Deep Cleansing Facial", duration: "1 hr", price: "R 599" },
  { name: "Phyto Hydrating Facial", duration: "1 hr", price: "R 599" },
  { name: "SQT Hydrating Facial - Bio Microneedling", duration: "1 hr", price: "R 1 799" },
  { name: "SQT Resurfacing Facial - Bio Microneedling", duration: "1 hr", price: "R 1 750" },
  { name: "SQT Revitalising Facial - Bio Microneedling", duration: "1 hr", price: "R 1 750" },
  { name: "Teen Facial", duration: "45 mins", price: "R 450" },
  { name: "Eyebrow Threading", duration: "10 mins", price: "R 80" },
  { name: "Eyebrow Tint", duration: "15 mins", price: "R 80" },
  { name: "Lash Lamination", duration: "1 hr", price: "R 450" },
  { name: "Lash Lift + Tint", duration: "45 mins", price: "R 400" },
  { name: "Full Face Laser", duration: "25 mins", price: "R 499" },
  { name: "Full Face, Underarm & Brazilian (package)", duration: "1 hr 10 mins", price: "R 799" },
  { name: "Upper Lip Laser", duration: "5 mins", price: "R 100" },
  { name: "Unibrow Laser", duration: "5 mins", price: "R 50" },
  { name: "Eyelash Tint", duration: "20 mins", price: "R 100" },
  { name: "Full face Threading", duration: "30 mins", price: "R 290" },
  { name: "Back Facial Cleanse", duration: "1 hr", price: "R 699" },
  { name: "Add on extra strength peel IS Clinical", duration: "30 mins", price: "R 275" },
].slice(0, ITEMS_CAP);

const soulServices: Service[] = [
  { name: "Deep Tissue Full Body Massage (1 hr)", duration: "1 hr", price: "R 600" },
  { name: "Deep Tissue Full Body Massage (1 hr 30 mins)", duration: "1 hr 30 mins", price: "R 900" },
  { name: "Full Body Massage (1 hr)", duration: "1 hr", price: "R 500" },
  { name: "Full Body Massage (1 hr 30 mins)", duration: "1 hr 30 mins", price: "R 750" },
  { name: "Full Body Scrub and Massage", duration: "1 hr 30 mins", price: "R 950" },
  { name: "Hot Stone Full Body Massage (1 hr)", duration: "1 hr", price: "R 650" },
  { name: "Hot Stone Full Body Massage (1 hr 30 mins)", duration: "1 hr 30 mins", price: "R 950" },
  { name: "Hot Stone Back Neck & Shoulders Massage", duration: "30 mins", price: "R 350" },
  { name: "Hot Stone Foot Massage", duration: "30 mins", price: "R 300" },
  { name: "Head and Scalp Massage", duration: "20 mins", price: "R 150" },
].slice(0, ITEMS_CAP);

export default function ServicesCategories() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<"body" | "face" | "soul" | null>(null);
  const [pageIndex, setPageIndex] = useState(0);

  const servicesByCategory = useMemo(() => {
    return {
      body: bodyServices,
      face: faceServices,
      soul: soulServices,
    } as Record<string, Service[]>;
  }, []);

  const currentServices = activeCategory ? servicesByCategory[activeCategory] : [];
  const cappedServices = currentServices.slice(0, ITEMS_CAP);
  const pageCount = Math.max(1, Math.ceil(cappedServices.length / ITEMS_PER_PAGE));
  const visibleServices = cappedServices.slice(pageIndex * ITEMS_PER_PAGE, pageIndex * ITEMS_PER_PAGE + ITEMS_PER_PAGE);

  function openDrawer(cat: "body" | "face" | "soul") {
    setActiveCategory(cat);
    setPageIndex(0);
    setDrawerOpen(true);
  }

  function closeDrawer() {
    setDrawerOpen(false);
    setActiveCategory(null);
    setPageIndex(0);
  }

  return (
    <>
      <section className="w-full bg-[#e0dcd6]">
        <div className="w-full">
          <h2 className="text-center pt-12 pb-6 text-4xl md:text-5xl" style={{ fontFamily: "'Playfair Display', serif", color: "#5a3e36" }}>
            services
          </h2>

          <div className="space-y-6 pb-12">
            {/* Body Section */}
            <div className="flex flex-col md:relative overflow-hidden md:rounded-md mx-4 md:mx-0">
              <div
                className="h-64 w-full bg-cover bg-center rounded-t-md md:rounded-md md:h-56 lg:h-64"
                style={{ backgroundImage: "url('/images/services-body.jpg')" }}
              >
                <div className="hidden md:block absolute inset-0 bg-black/10" />
              </div>
              <div className="w-full p-6 text-center bg-white md:bg-transparent md:p-0 md:absolute md:left-8 md:top-8 md:text-left rounded-b-md md:rounded-none">
                <h3
                  className="font-serif text-3xl text-[#5a3e36] md:text-5xl md:text-white"
                  style={{ fontFamily: "'Playfair Display', serif", textTransform: "lowercase" }}
                >
                  body
                </h3>
                <button
                  onClick={() => openDrawer("body")}
                  className="mt-4 md:mt-6 inline-flex items-center rounded-md bg-[#5a3e36] text-white md:bg-white/95 md:text-[#5a3e36] px-4 py-2 text-sm font-medium shadow"
                >
                  SHOW SERVICES
                </button>
              </div>
            </div>

            {/* Face Section */}
            <div className="flex flex-col md:relative overflow-hidden md:rounded-md mx-4 md:mx-0">
              <div
                className="h-64 w-full bg-cover bg-center rounded-t-md md:rounded-md md:h-56 lg:h-64"
                style={{ backgroundImage: "url('/images/services-face.jpg')" }}
              >
                <div className="hidden md:block absolute inset-0 bg-black/10" />
              </div>
              <div className="w-full p-6 text-center bg-white md:bg-transparent md:p-0 md:absolute md:left-8 md:top-8 md:text-left rounded-b-md md:rounded-none">
                <h3
                  className="font-serif text-3xl text-[#5a3e36] md:text-5xl md:text-white"
                  style={{ fontFamily: "'Playfair Display', serif", textTransform: "lowercase" }}
                >
                  face
                </h3>
                <button
                  onClick={() => openDrawer("face")}
                  className="mt-4 md:mt-6 inline-flex items-center rounded-md bg-[#5a3e36] text-white md:bg-white/95 md:text-[#5a3e36] px-4 py-2 text-sm font-medium shadow"
                >
                  SHOW SERVICES
                </button>
              </div>
            </div>

            {/* Soul Section */}
            <div className="flex flex-col md:relative overflow-hidden md:rounded-md mx-4 md:mx-0">
              <div
                className="h-64 w-full bg-cover bg-center rounded-t-md md:rounded-md md:h-56 lg:h-64"
                style={{ backgroundImage: "url('/images/services-soul.jpg')" }}
              >
                <div className="hidden md:block absolute inset-0 bg-black/10" />
              </div>
              <div className="w-full p-6 text-center bg-white md:bg-transparent md:p-0 md:absolute md:left-8 md:top-8 md:text-left rounded-b-md md:rounded-none">
                <h3
                  className="font-serif text-3xl text-[#5a3e36] md:text-5xl md:text-white"
                  style={{ fontFamily: "'Playfair Display', serif", textTransform: "lowercase" }}
                >
                  soul
                </h3>
                <button
                  onClick={() => openDrawer("soul")}
                  className="mt-4 md:mt-6 inline-flex items-center rounded-md bg-[#5a3e36] text-white md:bg-white/95 md:text-[#5a3e36] px-4 py-2 text-sm font-medium shadow"
                >
                  SHOW SERVICES
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className={`fixed inset-0 z-50 ${drawerOpen ? "pointer-events-auto" : "pointer-events-none"}`}>
        <div onClick={closeDrawer} className={`absolute inset-0 bg-black transition-opacity duration-300 ${drawerOpen ? "opacity-30" : "opacity-0"}`} />

        <aside
          className={`absolute right-0 top-0 h-full w-full md:w-[480px] bg-white shadow-2xl transform transition-transform duration-500 ease-out ${drawerOpen ? "translate-x-0" : "translate-x-full"} rounded-l-2xl overflow-y-auto`}
        >
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h4 style={{ fontFamily: "'Playfair Display', serif", color: "#5a3e36", fontSize: "28px", textTransform: "lowercase" }}>
                  {activeCategory ?? ""}
                </h4>
                <p className="text-sm text-gray-500 mt-1">Showing curated services</p>
              </div>
              <button onClick={closeDrawer} aria-label="Close drawer" className="text-gray-500 hover:text-gray-700">✕</button>
            </div>

            <div className="mt-6">
              <ul className="space-y-4">
                {visibleServices.map((s, idx) => (
                  <li key={idx} className="p-4 rounded-xl border border-gray-100 shadow-sm bg-white">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="text-base font-medium" style={{ color: "#5a3e36", fontFamily: "'Playfair Display', serif" }}>{s.name}</div>
                        <div className="text-sm text-gray-500 mt-1">{s.description ?? ""}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-600">{s.duration}</div>
                        <div className="text-sm font-semibold" style={{ color: "#5a3e36" }}>{s.price}</div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {pageCount > 1 && (
              <div className="mt-6 flex items-center justify-center space-x-3 pb-8">
                {Array.from({ length: pageCount }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setPageIndex(i)}
                    aria-label={`Page ${i + 1}`}
                    className={`w-3 h-3 rounded-full transition-all ${pageIndex === i ? "w-4 h-4 bg-[#5a3e36]" : "bg-gray-300"}`}
                  />
                ))}
              </div>
            )}

            <div className="mt-4 text-xs text-gray-500">
              Showing {cappedServices.length > 0 ? `${pageIndex * ITEMS_PER_PAGE + 1}–${Math.min((pageIndex + 1) * ITEMS_PER_PAGE, cappedServices.length)}` : "0"} of {cappedServices.length} services
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
