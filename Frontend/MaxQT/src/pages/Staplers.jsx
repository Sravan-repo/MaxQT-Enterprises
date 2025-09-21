import React, { useState } from "react";
import US8016 from '../assets/US8016.jpg';
import FS9040 from '../assets/FS9040.jpg';
import SN50S5 from '../assets/SN50S5.jpg';
import SN40S2 from '../assets/SN40S2.jpg';
 
const products = [
    {
        key: "US8016",
        name: "US8016",
        img: US8016,
        description:
            "Compact and durable, the US8016 series delivers the best-in-class performance for a variety of fine wire stapling applications. With a robust motor and ergonomic design, this tool works all day, every day and won't snag or scuff fabric. Versions with different features are available as follows: US8016A: Auto Fire, Short Magazine US8016ALM: Auto Fire, Long Magazine US8016LN: Single Fire Long Nose",
        fastenerSpecs: [
            ['Loading Capacity', '100~180'],
            ['A', '5~16mm (3/16"~5/8")'],
 
        ],
        toolSpecs: [
            ['Weight', '0.9 kgs (2.0 lbs)' ],
            ['Height', '140mm (5.5")'],
            ['Width', '38mm (1.5")'],
            ['Length', '216mm (8.5")'],
            ['Operating Pressure', '	5~6.9 bar (70~120 psi)'],
            ['Driving Power', '51 In-lbs @100 psi'],
        ],

        toolFeatures: [
            " Rear adjustable directional exhaust.",
            "Durable driver / bumper provides reliability and extended tool life.",
            "One-hand manual rear latch.",
            "Robust metal magazine.",
            " Fast, sensitive trigger",
            "2 (50mm) extra long nose version available : LN series.",
            "Optional safety double trigger.",
            "Rapid Cycling engine.",
        ],
        applications: [
            " Furniture Upholstery",
            " Automotive Vinyl",
            "Trim Carpentry",
            "House Wrap",
        ],
    },
    {
        key: "FS9040",
        name: "FS9040",
        img: FS9040,
        description:
            "Constructed with wraparound safety and a shock-absorbent casing on the bottom of its aluminum magazine, the FS9040-CT thrives in the industrial environment. Angled nose bolts are designed to alleviate stress on the nose piece and increase the lifespan of the tool, and long-lasting performance.",
        fastenerSpecs: [
            ['Type', '18 Gauge 90 Series / Bostitch SX Staples'],
            ['Loading Capacity', '100'],
            ['A', '	16~40mmm (5/8"~1-9/16")'],
            ['B', '5.8mm (1/4")'],
            ['C', '1.25 x 1.00mm (0.049" x 0.039")'],
        ],
        toolSpecs: [
            ['Weight', '3.5lbs. (1.6kg)'],
            ['Height', '235mm (9.3")'],
            ['Width', '60mm (2.4")'],
            ['Length', '240mm (9.4")'],
            ['Operating Pressure', '5~7 bar (70~100 psi)'],
            ['Driving Power', '188 In-lbs @100 psi'],
        ],
        toolFeatures: [
            "Tool free jam clearance.",
            " Wraparound safety boosts versatility.",
            "Reload indicator with dryfire lockout.",
            "Rear exhaust design.",
            "Pinch-free ergonomic trigger.",
            " Aluminum extruded bottom load magazine for ease of jam clearance with shock-absorbent back cover.",
            "Cushioned rubber grip and ergonomic frame provides comfort and balance.",
        ],
        applications: [
            "Trim Work",
            "Furniture Building",
            "Other Finish Applications",
            "Cabinet Assembly",
        ],
    },
     {
        key: "US8016LN",
        name: "US8016LN",
        img: US8016,
        description:
            "Compact and durable, the US8016LN series delivers the best-in-class performance for a variety of fine wire stapling applications. With a robust motor and ergonomic design, this tool works all day, every day and won't snag or scuff fabric. Versions with different features are available as follows: US8016A: Auto Fire, Short Magazine US8016ALM: Auto Fire, Long Magazine US8016LN: Single Fire Long Nose",
        fastenerSpecs: [
            ['Loading Capacity', '150'],
            ['A', '5~16mm (3/16"~5/8")'],
            ['B', '12.8mm (1/2")'],
            ['C', '0.63 x 0.90mm (0.025" x 0.036")'],
            ['wire guage', '21 GA. 80 Series / Senco AT']

 
        ],
        toolSpecs: [
            ['Weight', '0.9 kgs (2.0 lbs)' ],
            ['Height', '140mm (5.5")'],
            ['Width', '38mm (1.5")'],
            ['Length', '216mm (8.5")'],
            ['Operating Pressure', '	5~6.9 bar (70~120 psi)'],
            ['Driving Power', '51 In-lbs @100 psi'],
        ],

        toolFeatures: [
            " Rear adjustable directional exhaust.",
            "Durable driver / bumper provides reliability and extended tool life.",
            "One-hand manual rear latch.",
            "Robust metal magazine.",
            " Fast, sensitive trigger",
            "2 (50mm) extra long nose version available : LN series.",
            "Optional safety double trigger.",
            "Rapid Cycling engine.",
        ],
        applications: [
            " Furniture Upholstery",
            " Automotive Vinyl",
            "Trim Carpentry",
            "House Wrap",
        ],
    },
      {
        key: "SN50S5",
        name: "SN50S5",
        img: SN50S5,
        description:
            "The SN50S5 is the industry benchmark for industrial heavy wire staplers. Built of Magnesium frame and Investment-casted components. It combines class-leading power, durability, ergonomics, as an unrivaled professional tool.",
        fastenerSpecs: [
            ['Type', '16 & 17 GA. Bostitch BCS5 / SENCO N / BeA 155'],
            ['Loading Capacity', '160~180'],
            ['A', '25~50mm (1"~2")'],
            ['B', '11.1mm (7/16")'],
            ['C', '1.6 x 1.4mm (0.062" x 0.055")', '<br/> 1.45 x 1.3mm (0.057" x 0.051")'],
        ],
        toolSpecs: [
            ['Weight', '2.3 kgs (5.1 lbs)' ],
            ['Height', '272mm (10.7")'],
            ['Width', '94mm (3.7")'],
            ['Length', '363mm (14.3")'],
            ['Operating Pressure', '5~8 bar (70~120 psi)'],
            ['Driving Power', '397 In-lbs @100 psi'],
        ],

        toolFeatures: [
            "Steel, adjustable hammer exhaust",
            " Rubber protection pad protects work surface.",
            "Depth adjust device front protection plate..",
            "Long narrow nose provides improved line of sight.",
            "Magnesium ergonomic frame over-molded handle grip",
            " Magnesium casted one-piece connector with industry leading durability.",
            "Rear- jam clearance investment-casted protector minimizes downtime and maximizes tool durability.",
            "High speed operation, 15 cycles/second.",
            "Full automatic version available : SN50S5A",
            "Available with double or triple length magazines : SN50S5LM / SN50S5MAG",
            "Two trigger options available : SN50S5-ST (sequential) / SN50S5-CT (contact)",
        ],
        applications: [
            "Sheathing and Subflooring",
            "Furniture Framing",
            "Pallets",
            "Crate and Box Assembly",
            "Fascia and Soffits",
            "Ridge Beam Assembly",
        ],
    },
    {
        key: "SN40S2",
        name: "SN40S2",
        img: SN40S2,
        description:
            "The SN40S2 is the industry benchmark for industrial heavy wire staplers. Built of Magnesium frame and Investment-casted components, it combines class-leading power, durability, ergonomics, as an unrivaled professional tool.",
        fastenerSpecs: [
            ['Type', '16 GA. Bostitch BCS2 / Prebena WC'],
            ['Loading Capacity', '160'],
            ['A', '	19~40mm (3/4"~1-9/16")'],
            ['B', '25.4mm (1")'],
            ['C', '1.6 x 1.4mm (0.062" x 0.055")'],
        ],
        toolSpecs: [
            ['Weight', '2.5 kgs (5.5 lbs)' ],
            ['Height', '94mm (3.7")'],
            ['Width', '94mm (3.7")'],
            ['Length', '363mm (14.3")'],
            ['Operating Pressure', '5~8 bar (70~120 psi)'],
            ['Driving Power', '	369 In-lbs @100 psi'],
        ],

        toolFeatures: [
            "Steel, adjustable hammer exhaust",
            " Rubber protection pad protects work surface.",
            "Depth adjust device front protection plate..",
            "Long narrow nose provides improved line of sight.",
            "Magnesium ergonomic frame over-molded handle grip",
            " Magnesium casted one-piece connector with industry leading durability.",
            "Rear- jam clearance investment-casted protector minimizes downtime and maximizes tool durability.",
            "High speed operation, 15 cycles/second.",
            "Full automatic version available : SN50S5A",
            "Available with double or triple length magazines : SN50S5LM / SN50S5MAG",
            "Two trigger options available : SN50S5-ST (sequential) / SN50S5-CT (contact)",
        ],
        applications: [
            "Foam Insulation Board",
            "Furniture Framing",
            "Corrugated Carton to Skid",
            "Crate and Box Assembly",
            "Fascia and Soffits",
            "Ridge Beam Assembly",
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
        Fine Wire Stapler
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


