import React from "react";
import Everwin from "../assets/Everwin.png";
import Astrotech from "../assets/Astrotech.png";
import Wintek from "../assets/Wintek.png";

const brands = [
 { name: "Everwin", img: Everwin },
 { name: "Astrotech", img: Astrotech },
 { name: "Wintek", img: Wintek },
];

const BrandsSection = () => {
  return (
    <section className="w-full py-12">
      <h2 className="text-3xl font-bold text-center mb-2">OUR BRAND PARTENERS</h2>
      <div className="flex justify-center">
        <div className="w-20 h-1 bg-red-600 mb-4" />
      </div>
      <p className="text-center text-lg mb-10">
        Our brands around the world are on a global mission to do good. It's been our goal
      </p>
      <div className="flex justify-center gap-10 mb-6 flex-wrap">
        {brands.map((brand, i) => (
          <img
            key={i}
            src={brand.img}
            alt={brand.name}
            className="h-24 w-32 object-contain  transition"
            // style={{ background: "#ededed", padding: "8px", borderRadius: "4px" }}
          />
        ))}
      </div>
    </section>
  );
};

export default BrandsSection;
