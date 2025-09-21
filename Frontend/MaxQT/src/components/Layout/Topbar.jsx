import React from "react";
import { TbBrandMeta } from "react-icons/tb";
import { IoLogoInstagram } from "react-icons/io";
import { RiTwitterXLine } from "react-icons/ri";

const Topbar = () => {
  return (
    <div className="bg-black text-white sticky top-0 py-2 shadow-md">
      <div className="container mx-auto flex justify-between items-center px-4">
        {/* Social Media Icons */}
        <div className="flex items-center space-x-4">
          <a href="#" className="hover:text-gray-300 transition duration-300">
            <TbBrandMeta className="h-6 w-6" />
          </a>
          <a href="#" className="hover:text-gray-300 transition duration-300">
            <IoLogoInstagram className="h-6 w-6" />
          </a>
          <a href="#" className="hover:text-gray-300 transition duration-300">
            <RiTwitterXLine className="h-6 w-6" />
          </a>
        </div>

        {/* Scrolling Text */}
        <div className="text-sm text-center flex-grow overflow-hidden">
          <span className="inline-block whitespace-nowrap animate-bounce-scroll text-sm font-medium">
            We Ship Worldwide | Free Delivery on Bulk Orders
          </span>
        </div>

        {/* Contact Info */}
        <div className="text-sm hidden md:block">
          <a 
          href="tel:123456789" 
          className="hover:text-gray-300 transition duration-300">
            <span 
            className="font-semibold">
              Call Us:
              </span> 
            +1 475 1514 864
          </a>
        </div>
      </div>
    </div>
  );
};

export default Topbar;
