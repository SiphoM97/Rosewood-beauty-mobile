"use client";

import { FaInstagram } from "react-icons/fa";

export default function FooterSection() {
  return (
    <footer className="w-full bg-[#5a3e36] text-white px-6 md:px-12 lg:px-24 py-20 rounded-t-[6rem]">
      <div className="grid md:grid-cols-3 gap-12">

        <div>
          <h3 className="font-playfair font-semibold text-xl mb-4">Location</h3>
          <p className="leading-relaxed">
            Rosewood Beauty | Raslouw, Centurion <br/>
            082 444 8885 <br/>
            238 lochner road, Raslouw AH, Wellness & Beauty Centre, Centurion, Gauteng 0157
          </p>
        </div>

        <div>
          <h3 className="font-playfair font-semibold text-xl mb-4">Socials</h3>
          <div className="flex items-center gap-3">
            <FaInstagram size={22} />
            <p>@rosewoodbeautysa</p>
          </div>
        </div>

        <div>
          <h3 className="font-playfair font-semibold text-xl mb-4">Hours</h3>
          <p className="leading-relaxed">
            Mon – Fri : 8:00 – 18:00 <br/>
            Saturday : 8:00 – 15:00 <br/>
            Sunday : Closed
          </p>
        </div>
      </div>

      <div className="text-center mt-12 text-sm opacity-75">
        © {new Date().getFullYear()} Rosewood Beauty. All rights reserved.
      </div>
    </footer>
  );
}
