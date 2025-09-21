import React, { useState } from "react";
import { Link } from "react-router-dom";
import { HiBars3BottomRight } from "react-icons/hi2";
import { IoMdClose } from "react-icons/io";

const Navbar = () => {
  const [navDrawerOpen, setNavDrawerOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);

  const toggleNavDrawer = () => {
    setNavDrawerOpen(!navDrawerOpen);
  };

  const products = [
    { name: "ALL Products", path: "/products" },
    { name: "Pneumatic Strip Nailer", path: "/products/FramingNailer" },
    { name: "Pneumatic Coil Nailers", path: "/products/CoilNailer" },
    { name: "CoilNails", path: "/products/CoilNails" },
     { name: "Corugated Fastener", path: "/products/CorrugatedFastener" },
    { name: "Fine Wire Stapler", path: "/products/Staplers" },
    { name: "Staple Pins", path: "/products/StaplesSpecs" },
  ];

  return (
    <>
      <nav className="mx-auto flex items-center justify-between sticky py-4 px-6 top-0 z-50">
        {/* left-logo */}
        <div>
          <Link
            to="/"
            className="text-xl font-semibold text-gray-800 hover:text-black transition-colors duration-300"
          >
            MaxQT Enterprises
          </Link>
        </div>
        {/* Navigation Links */}
        <div className="hidden md:flex space-x-6">
          <Link
            to="/"
            className="text-gray-800 hover:text-black text-sm font-medium uppercase relative group"
          >
            Home
            <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-aanaya transition-all duration-300 group-hover:w-full"></span>
          </Link>

          {/* Products dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setProductsDropdownOpen(true)}
            onMouseLeave={() => setProductsDropdownOpen()}
          >
            <button
              type="button"
              className="text-gray-800 hover:text-black text-sm font-medium uppercase relative group"
            >
              Products
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-aanaya transition-all duration-300 group-hover:w-full"></span>
            </button>

            {productsDropdownOpen && (
              <div
                onMouseEnter={() => setProductsDropdownOpen(true)}
                onMouseLeave={() => setProductsDropdownOpen()}
                className="absolute top-full left-0 bg-white w-48  py-1 z-50"
              >
                {products.map(({ name, path }) => (
                  <Link
                    key={path}
                    to={path}
                    className="block px-4 py-2 text-gray-800 text-sm font-medium uppercase hover:bg-gray-50 hover:text-black"
                  >
                    {name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/about"
            className="text-gray-800 hover:text-black text-sm font-medium uppercase relative group"
          >
            About us
            <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-aanaya transition-all duration-300 group-hover:w-full"></span>
          </Link>
          <Link
            to="/contact"
            className="text-gray-800 hover:text-black text-sm font-medium uppercase relative group"
          >
            Contact us
            <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-aanaya transition-all duration-300 group-hover:w-full"></span>
          </Link>
        </div>

        {/* Right-Icon */}
        <div className="flex items-center space-x-4">
          <button onClick={toggleNavDrawer} className="md:hidden">
            <HiBars3BottomRight className="h-6 w-6 text-gray-900" />
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed top-0 left-0 w-3/4 sm:w-1/2 md:w-1/3 h-full bg-white shadow-lg transform transition-transform duration-300 z-50 ${navDrawerOpen ? "translate-x-0" : "-translate-x-full"
          }`}
      >
        <div className="flex justify-end p-4">
          <button onClick={toggleNavDrawer}>
            <IoMdClose className="h-6 w-6 text-gray-800" />
          </button>
        </div>

        <div className="p-4">
          <h2 className="text-xl font-semibold mb-4 text-blue-900">MaxQT Enterprises</h2>
          <nav className="space-y-4">
            <Link
              to="/"
              onClick={toggleNavDrawer}
              className="block text-gray-900 uppercase font-bold hover:text-black"
            >
              Home
            </Link>

            {/* Mobile Products with toggle */}
            <div>
              <button
                onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                className="w-full text-left text-gray-900 hover:text-black font-medium uppercase flex justify-between items-center"
              >
                Products
                <span>{mobileProductsOpen ? "-" : "+"}</span>
              </button>
              {mobileProductsOpen && (
                <div className="pl-4 mt-2 space-y-2">
                  {products.map(({ name, path }) => (
                    <Link
                      key={path}
                      to={path}
                      onClick={toggleNavDrawer}
                      className="block text-gray-900 uppercase font-bold hover:text-black"
                    >
                      {name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/about"
              onClick={toggleNavDrawer}
              className="block text-gray-900 uppercase font-bold hover:text-black"
            >
              About us
            </Link>
            <Link
              to="/contact"
              onClick={toggleNavDrawer}
              className="block text-gray-900 uppercase font-bold hover:text-black"
            >
              Contact us
            </Link>
          </nav>
        </div>
      </div>
    </>
  );
};

export default Navbar;
