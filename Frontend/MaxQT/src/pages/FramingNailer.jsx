import React, { useState } from "react";
import FSN160 from '../assets/FSN160.jpg';

const products = [
    {
        key: "FSN160",
        name: "FSN160 ",
        img: FSN160 ,
        description:
            "The FSN160 is built to fire round-head plastic collated pneumatic strip nails up to 160mm, with a shock-proof magazine pad that absorbs excessive vibration on each cycle and a shock-absorbent side handle for greater control and accuracy.",
        fastenerSpecs: [
            ['Type', '21° Plastic Collated Nails'],
            ['Loading Capacity', '	56'],
            ['A', '100~160mm (4"~6-1/4")'],
            ['B', '8.2~9.3mm (0.323"~0.366")'],
            ['C', '	8.2~9.3mm (0.323"~0.366")']
 
        ],
        toolSpecs: [
            ['Weight', '6.9 kgs (15.2 lbs)' ],
            ['Height', '538mm (21.2")'],
            ['Width', '38mm (1.5")'],
            ['Length', '568mm (22.4")'],
            ['Operating Pressure', '5~8 bar (70~120 psi)'],
            ['Driving Power', '	2198 In-lbs @100 psi'],
        ],

        toolFeatures: [
            " Body protector on enduring frame.",
            "Shock-absorbent handle, removable according to user’s preference.",
            " Depth of drive adjustment.",
            "Cushioned grip and ergonomic frame provides comfort during operation.",
            "Aluminum magazine with industry leading weight and durability.",
            "Industry leading power and durability.",
            "Patented shock-proof nose mechanism.",
            " Two trigger options available : FSN160-ST (sequential) / FSN160-CT (contact)",
        ],
    },

];


const Staplers = () => {
  const [selectedKey, setSelectedKey] = useState(products[0]?.key || null);

  const toggleDetails = (key) => {
    setSelectedKey((prevKey) => (prevKey === key ? null : key));
  };

  const selectedProduct = products.find((p) => p.key === selectedKey);

  return (
    <div className="w-full max-w-full py-8 flex flex-col items-center">
      {/* Header */}
      <h1 className="text-3xl md:text-4xl font-bold mb-6 text-center px-4 text-black">
       Pneumatic Strip/Framing Nailer
      </h1>

      {/* Container with responsive flex layout */}
      <div className="max-w-5xl w-full flex flex-col lg:flex-row gap-6 items-start px-4">
        {/* Left side: Product Keys */}
        <div className="w-full lg:w-48 flex flex-col space-y-2 mb-4 lg:mb-0">
          {/* Buttons visible on md and up */}
          <div className="hidden md:flex flex-col space-y-2">
            {products.map(({ key, name }) => (
              <button
                key={key}
                onClick={() => toggleDetails(key)}
                className={`px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-200 hover:shadow-md ${
                  selectedKey === key
                    ? "bg-black text-white"
                    : "bg-gray-300 hover:bg-gray-200 shadow-md text-gray-900"
                }`}
                aria-expanded={selectedKey === key}
                aria-controls={`product-${key}`}
                type="button"
              >
                {name}
              </button>
            ))}
          </div>

          {/* Dropdown for small devices */}
          <div className="md:hidden">
            <label htmlFor="product-select" className="sr-only">
              Select Product
            </label>
            <select
              id="product-select"
              className="w-full px-3 py-2 text-sm font-semibold border border-gray-300 shadow-sm focus:outline-none"
              value={selectedKey || ""}
              onChange={(e) => toggleDetails(e.target.value)}
            >
              {products.map(({ key, name }) => (
                <option key={key} value={key}>
                  {name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Right side: Selected Product Details */}
        {selectedProduct && (
          <div
            id={`product-${selectedProduct.key}`}
            className="flex-1 flex flex-col gap-8"
          >
            <div className="flex flex-col items-center">
              <img
                src={selectedProduct.img}
                alt={selectedProduct.name}
                className="max-w-xs mb-6 transition-transform duration-300 ease-in-out cursor-pointer hover:rounded-md hover:scale-105"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
                <table className="bg-[#f7fbfd] shadow text-xs w-full">
                  <thead>
                    <tr>
                      <th
                        colSpan={2}
                        className="text-center px-4 py-2 text-blue-900 font-semibold border-b bg-white"
                      >
                        FASTENER SPECS
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {Array.isArray(selectedProduct.fastenerSpecs) &&
                      selectedProduct.fastenerSpecs.map(([label, value]) => (
                        <tr key={label} className="border-b">
                          <td className="px-3 py-1">{label}</td>
                          <td className="px-3 py-1">{value}</td>
                        </tr>
                      ))}
                  </tbody>
                </table>

                <table className="bg-[#f7fbfd] shadow text-xs w-full">
                  <thead>
                    <tr>
                      <th
                        colSpan={2}
                        className="text-center px-3 py-2 text-blue-900 font-semibold border-b bg-white"
                      >
                        TOOL SPECS
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {(selectedProduct.toolSpecs || []).map(([label, value]) => (
                      <tr key={label} className="border-b">
                        <td className="px-3 py-1 font-bold bg-blue-100 border-b">
                          {label}
                        </td>
                        <td className="px-3 py-1 bg-blue-100 border-b">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="text-gray-800 flex flex-col justify-center md:items-start items-center">
              <h2 className="text-lg font-bold mb-1 text-black">
                {selectedProduct.name}
              </h2>
              <p className="mb-4 text-base">{selectedProduct.description}</p>

              <span className="font-semibold text-base block mb-1">
                TOOL FEATURES
              </span>
              <ul className="list-disc list-inside mb-3 text-gray-900 text-sm">
                {(selectedProduct.toolFeatures || []).map((feature, i) => (
                  <li key={i}>{feature}</li>
                ))}
              </ul>

              <span className="font-semibold text-base block mb-2">
                APPLICATIONS
              </span>
              <ul className="list-disc list-inside mb-5 text-gray-900 text-sm">
                {(selectedProduct.applications || []).map((app, i) => (
                  <li key={i}>{app}</li>
                ))}
              </ul>

              <button
                onClick={() => (window.location.href = "/contact")}
                className="mt-3 px-6 py-2 bg-gray-800 text-white hover:bg-gray-600 transition font-semibold"
              >
                CONTACT US
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};


export default Staplers;


