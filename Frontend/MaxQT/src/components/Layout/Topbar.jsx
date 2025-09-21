// import React from "react";
// import { TbBrandMeta } from "react-icons/tb";
// import { IoLogoInstagram } from "react-icons/io";
// import { RiTwitterXLine } from "react-icons/ri";

// const Topbar = () => {
//   return (
//     <div className="bg-black text-white sticky top-0 py-2 shadow-md">
//       <div className="container mx-auto flex justify-between items-center px-4">
//         {/* Social Media Icons */}
//         <div className="flex items-center space-x-4">
//           <a href="#" className="hover:text-gray-300 transition duration-300">
//             <TbBrandMeta className="h-6 w-6" />
//           </a>
//           <a href="#" className="hover:text-gray-300 transition duration-300">
//             <IoLogoInstagram className="h-6 w-6" />
//           </a>
//           <a href="#" className="hover:text-gray-300 transition duration-300">
//             <RiTwitterXLine className="h-6 w-6" />
//           </a>
//         </div>

//         {/* Text */}
//         <div className="text-sm text-center flex-grow overflow-hidden">
//           <span className="inline-block whitespace-nowrap text-sm font-medium">
//             We Ship Worldwide | Free Delivery on Bulk Orders
//           </span>
//         </div>

//         {/* Contact Info */}
//         <div className="text-sm hidden md:block">
//           <a 
//           href="tel:123456789" 
//           className="hover:text-gray-300 transition duration-300">
//             <span 
//             className="font-semibold">
//               Call Us:
//               </span> 
//             +1 475 1514 864
//           </a>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Topbar;

import React from "react";
import { TbBrandMeta } from "react-icons/tb";
import { IoLogoInstagram } from "react-icons/io";
import { RiTwitterXLine } from "react-icons/ri";

const Topbar = () => {
  return (
    <div className="bg-black text-white sticky top-0 py-2 shadow-md z-50">
      <div className="container mx-auto flex flex-col lg:flex-row items-center px-4">
        {/* Social Media Icons: hidden on small, left aligned on large */}
        <div className="hidden lg:flex items-center space-x-4 flex-1">
          <a href="#" className="hover:text-gray-300 transition duration-300" aria-label="Meta">
            <TbBrandMeta className="h-6 w-6" />
          </a>
          <a href="#" className="hover:text-gray-300 transition duration-300" aria-label="Instagram">
            <IoLogoInstagram className="h-6 w-6" />
          </a>
          <a href="#" className="hover:text-gray-300 transition duration-300" aria-label="Twitter">
            <RiTwitterXLine className="h-6 w-6" />
          </a>
        </div>

        {/* Middle Text: always visible and centered */}
        <div className="text-sm text-center flex-grow">
          <span className="whitespace-nowrap underline font-medium">
            We Ship All Over India | Free Delivery on Bulk Orders
          </span>
        </div>

        {/* Contact Info: hidden on small, right aligned on large */}
        <div className="hidden lg:flex text-sm flex-1 justify-end">
          <a 
            href="tel:123456789" 
            className="hover:text-gray-300 transition duration-300"
            aria-label="Call us"
          >
            <span className="font-semibold mr-1">Call Us:</span> +91 98924 66259
          </a>
        </div>
      </div>
    </div>
  );
};

export default Topbar;

