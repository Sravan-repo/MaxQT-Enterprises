import React from "react";
import { Link } from "react-router-dom";
// import featured from "../../assets/featured.webp"
import MaxQT from '../../assets/Nailgun.png'

const FeaturedCollection = () => {
  return (
    <section className="py-16 px-4 lg:px-0">
      <div
        className="container mx-auto flex flex-col-reverse lg:flex-row
        items-center bg-[#BDD9D7]"
      >
        {/* Left Content */}
        <div className="lg:w-1/2 p-8 text-center lg:text-left">
          <h2 className="text-lg font-semibold text-black mb-2">
            Pnuematic Coiler Guns
          </h2>
          <h2 className="text-md text-black mb-6">
            Work made easy for everyday Life
          </h2>
          <p className="text-sm text-black mb-6">
            Discover the High-quality, Time efficeient and budget Saving products, 
            Designed to make you and feel great
            every day.
          </p>
          <Link
            to={"/products"}
            className="bg-black text-white px-6 py-3 text-md"
          >
            {" "}
            Shop Now
          </Link>
        </div>

        {/* Right Content */}
        <div className="lg:w-1/2">
            <img
             src={MaxQT} 
             alt="MaxQT"
             className="w-full h-full object-cover" />
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollection;
