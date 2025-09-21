import React from "react";
import coil from "../../assets/coil.jpg";
import coil1 from "../../assets/coil1.jpg";
import stap from "../../assets/stap.jpg";
import stap1 from "../../assets/stap1.jpg";
import stap2 from "../../assets/stap2.jpg";
import stap3 from "../../assets/stap3.jpg";
import stap4 from "../../assets/stap4.jpg";
import plastic from "../../assets/plastic.jpg";
import PN57 from "../../assets/PN57.jpg";
import PN58 from "../../assets/PN58.jpg";
import PN80 from "../../assets/PN80.jpg";
import PN90 from "../../assets/PN90.jpg";
import PN100 from "../../assets/PN100.jpg";
import PN130 from "../../assets/PN130.jpg";
import PN65M from "../../assets/PN65M.jpg";
import SN40S2 from "../../assets/SN40S2.jpg";
import SN50S5 from "../../assets/SN50S5.jpg";
import SCN90L from "../../assets/SCN90L.jpg";
import CFN15S from "../../assets/CFN15S.jpg";
import FS9040 from "../../assets/FS9040.jpg";
import FSN160 from "../../assets/FSN160.jpg";


const images = [
  { src: coil, alt: "Coil collection" },
  { src: PN90, alt: "PN90 Coil Nailer" },
  // { src: coil1, alt: "Coil new arrival" },
  { src: stap, alt: "Stap classic" },
  { src: SN40S2, alt: "SN40S2 Straight Nailer" },
  { src: stap1, alt: "Stap modern" },
  { src: stap2, alt: "Stap summer edition" },
  { src: stap3, alt: "Stap signature" },
  { src: stap4, alt: "Stap exclusive" },
  { src: plastic, alt: "Plastic collection" },
  { src: PN57, alt: "PN57 Coil Nailer" },
  { src: PN58, alt: "PN58 Coil Nailer" },
  { src: PN80, alt: "PN80 Coil Nailer" },
  { src: PN100, alt: "PN100 Coil Nailer" },
  { src: PN130, alt: "PN130 Coil Nailer" },
  { src: PN65M, alt: "PN65M Brad Nailer" },
  { src: SN50S5, alt: "SN50S5 Straight Nailer" },
  { src: SCN90L, alt: "SCN90L Straight Nailer" },
  { src: CFN15S, alt: "CFN15S Finish Nailer" },
  { src: FS9040, alt: "FS9040 Framing Nailer" },
  { src: FSN160, alt: "FSN160 Framing Nailer" },
];

const SaleBanner = () => (
  <header role="banner" className="bg-white overflow-hidden">
    <div className="w-full flex flex-col items-center mt-4 text-center">
      <h1 className="text-2xl md:text-3xl font-bold mb-0 text-gray-900 leading-tight">
        POWER TOOLS & FASTENERS
      </h1>
    </div>
    <section className="max-w-7xl mx-auto px-4 py-12 md:py-20 flex flex-col items-center gap-10">
      {/* Image Row */}
      <div className="w-full overflow-x-auto">
        <div className="flex flex-row gap-4 justify-center min-w-max">
          {images.map((img, i) => (
            <img
              key={i}
              src={img.src}
              alt={img.alt}
              className="h-[400px] w-[400px] object-cover"
              loading="lazy"
            />
          ))}
        </div>
      </div>
      {/* Text Block below */}
      <div className="w-full flex flex-col items-center text-center">
        <p className="text-xl text-gray-900 mt-2 mb-4 max-w-2xl">
          Tools and Fasteners provide complete solutions in packaging industries
        </p>
        <a
          href="/contact"
          className="inline-block bg-black hover:bg-gray-700 text-white font-semibold px-8 py-3 transition-colors duration-300 "
        >
          Enquiry Now
        </a>
      </div>
    </section>
  </header>
);

export default SaleBanner;
