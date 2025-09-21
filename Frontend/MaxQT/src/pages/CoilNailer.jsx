import React, { useState } from "react";
import PN57 from '../assets/PN57.jpg';
import PN58 from '../assets/PN58.jpg';
import PN65M from '../assets/PN65M.jpg';
import PN70 from '../assets/PN70.jpg';
import PN80 from '../assets/PN80.jpg';
import PN90 from '../assets/PN90.jpg';
import PN100 from '../assets/PN100.jpg';
import PN130 from '../assets/PN130.jpg';
import SCN90L from '../assets/SCN90L.jpg';
  

const products = [
    {
        key: "PN57",
        name: "PN57B",
        img: PN57,
        description:
            "The PN57B Coil Nailer is designed to drive up to a 2-1/4” nail. Built for high speed operations and designed to handle the toughest production applications. For boxes, crates, carton-to-skid, and pallet applications.",
        fastenerSpecs: [
            ['Loading Capacity', '200~400'],
            ['A', '25~57mm (1"~2-1/4")'],
            ['B', '5.0~5.7mm (0.197"~0.224")'],
            ['C', '2.1~2.3mm (0.083"~0.090")'],
        ],
        toolSpecs: [
            ['Weight', '2.6 kgs (5.7 lbs)'],
            ['Height', '283mm (11.1")'],
            ['Width', '131mm (5.2")'],
            ['Length', '270mm (10.6")'],
            ['Operating Pressure', '5~8 bar (70~120 psi)'],
            ['Driving Power', '439 In-lbs @100 psi'],
        ],
        toolFeatures: [
            "Body protector on durable streamline frame.",
            "Dust cover blocks nails or wire chips",
            "Durable nose and anti-abrasive driver provides extended tool life.",
            "Metal nail tray with industry leading durability.",
            "Tough nylon, fast and easy loading magazine.",
            "Cushioned rubber grip and ergonomic frame provides comfort and balance.",
            "360° multi directional exhaust cover.",
            "Two trigger options available : PN57B-ST (sequential) / PN57B-CT (contact)",
        ],
        applications: [
            "Pallet Assembly",
            "Crate Assembly",
            "Drum Construction",
            "Mattress Box Assembly",
            "Manufactured Housing",
            "Bedding",
        ],
    },
    {
        key: "PN58",
        name: "PN58",
        img: PN58,
        description:
            "The PN58 Coil Nailer is designed to drive up to a 2-1/4 nail with EXTRA POWER. Built for high speed operations and designed to handle the toughest production applications. For boxes, crates, carton-to-skid, and pallet applications.",
        fastenerSpecs: [
            ['Loading Capacity', '300~350'],
            ['A', '25~57mm (1"~2-1/4")'],
            ['B', '5.0~5.7mm (0.197"~0.224")'],
            ['C', '2.1~2.3mm (0.083"~0.090")'],
        ],
        toolSpecs: [
            ['Weight', '2.7 kgs (5.9 lbs)'],
            ['Height', '294mm (11.6")'],
            ['Width', '131mm (5.2")'],
            ['Length', '270mm (10.6")'],
            ['Operating Pressure', '5~8 bar (70~120 psi)'],
            ['Driving Power', '499 In-lbs @100 psi'],
        ],
        toolFeatures: [
            "Body protector on durable streamline frame.",
            "Dust cover blocks nails or wire chips",
            "Durable nose and anti-abrasive driver provides extended tool life.",
            "Metal nail tray with industry leading durability.",
            "Tough nylon, fast and easy loading magazine.",
            "Cushioned rubber grip and ergonomic frame provides comfort and balance.",
            "360° multi directional exhaust cover.",
            "Optional heavy duty depth adjustment.",
            "Reinforced upgrade of the old PN57HD.",
            "13% more powerful than PN57",
            "Two trigger options available : PN58-ST (sequential) / PN58-CT (contact)",
        ],
        applications: [
            "Pallet Assembly",
            "Crate Assembly",
            "Drum Construction",
            "Mattress Box Assembly",
            "Manufactured Housing",
            "Bedding",
        ],
    },
    {
        key: "PN65M",
        name: "PN65M",
        img: PN65M,
        description:
            "The PN65M Coil Nailer is designed to drive up to a 2-1/2 nail with EXTRA POWER. Built for high speed operations and designed to handle the toughest production applications. For boxes, crates, carton-to-skid, and pallet applications.",
        fastenerSpecs: [
            ['Loading Capacity', '225~300'],
            ['A', '38~65mm (1-1/2"~2-1/2")'],
            ['B', '5.7~7.2mm (0.224"~0.283")'],
            ['C', '2.3~2.9mm (0.092"~0.113")'],
        ],
        toolSpecs: [
            ['Weight', '2.8 kgs (6.2 lbs)'],
            ['Height', '311mm (12.2")'],
            ['Width', '128mm (5")'],
            ['Length', '300mm (11.8")'],
            ['Operating Pressure', '5~8 bar (70~120 psi)'],
            ['Driving Power', '680 In-lbs @100 psi'],
        ],
        toolFeatures: [
            "Body protector on durable streamline frame.",
            "Dust cover blocks nails or wire chips",
            "Durable nose and anti-abrasive driver provides extended tool life.",
            "Metal nail tray with industry leading durability.",
            "Fast and powerful for heavy duty applications.",
            "Tough nylon, fast and easy loading magazine.",
            "Cushioned rubber grip and ergonomic frame provides comfort and balance.",
            " Two trigger options available : PN65M-ST (sequential) / PN65M-CT (contact)",
        ],
        applications: [
            "Pallet Assembly",
            "Crate Assembly",
            "Drum Construction",
            "Mattress Box Assembly various sizes",
            "Manufactured Housing",
            "Bedding",
        ],
    },
    {
        key: "PN70",
        name: "PN70",
        img: PN70,
        description:
            "The PN70Coil Nailer is designed to drive up to a 2-3/4 nail. Built for high speed operations and designed to handle the toughest production applications. For boxes, crates, carton-to-skid, and pallet applications.",
        fastenerSpecs: [
            ['Loading Capacity', '225~300'],
            ['A', '	45~70mm (1-3/4"~2-3/4")'],
            ['B', '5.7~7.2mm (0.224"~0.283")'],
            ['C', '2.3~2.9mm (0.092"~0.113")'],
        ],
        toolSpecs: [
            ['Weight', '3.6 kgs (7.9 lbs)'],
            ['Height', '315mm (12.5")'],
            ['Width', '128mm (5")'],
            ['Length', '306mm (12")'],
            ['Operating Pressure', '5~8 bar (70~120 psi)'],
            ['Driving Power', '712 In-lbs @100 psi'],
        ],
        toolFeatures: [
            "Body protector on durable streamline frame.",
            "Dust cover blocks nails or wire chips",
            "Durable nose and anti-abrasive driver provides extended tool life.",
            "Metal nail tray with industry leading durability.",
            "Fast and powerful for heavy duty applications.",
            "Tough nylon, fast and easy loading magazine.",
            "Cushioned rubber grip and ergonomic frame provides comfort and balance.",
            " Two trigger options available : PN70-ST (sequential) / PN70-CT (contact)",
        ],
        applications: [
            "Pallet Assembly",
            "Crate Assembly",
            "Drum Construction",
            "Mattress Box Assembly various sizes",
            "Manufactured Housing",
            "Bedding",
        ],
    },
    {
        key: "PN80",
        name: "PN80",
        img: PN80,
        description:
            "The PN80Coil Nailer is designed to drive up to a 3-1/4 nail. Built for high speed operations and designed to handle the toughest production applications. For boxes, crates, carton-to-skid, and pallet applications.",
        fastenerSpecs: [
            ['Loading Capacity', '225~300'],
            ['A', '50~83mm (2"~3-1/4")'],
            ['B', '5.7~7.2mm (0.224"~0.283")'],
            ['C', '	2.5~3.3mm (0.099"~0.131")'],
        ],
        toolSpecs: [
            ['Weight', '3.96 kgs (8.7 lbs)'],
            ['Height', '362mm (14.2")'],
            ['Width', '128mm (5")'],
            ['Length', '307mm (12.1")'],
            ['Operating Pressure', '5~8 bar (70~120 psi)'],
            ['Driving Power', '	837 In-lbs @100 psi'],
        ],
        toolFeatures: [
            "Body protector on durable streamline frame.",
            "Dust cover blocks nails or wire chips",
            "Durable nose and anti-abrasive driver provides extended tool life.",
            "Metal nail tray with industry leading durability.",
            "Fast and powerful for heavy duty applications.",
            "Tough nylon, fast and easy loading magazine.",
            "Cushioned rubber grip and ergonomic frame provides comfort and balance.",
            " Two trigger options available : PN70-ST (sequential) / PN70-CT (contact)",
        ],
        applications: [
            "Pallet Assembly",
            "Crate Assembly",
            "Drum Construction",
            "Mattress Box Assembly various sizes",
            "Manufactured Housing",
            "Bedding",
        ],
    },
    {
        key: "PN90",
        name: "PN90",
        img: PN90,
        description:
            "The PN90 Coil Nailer is designed to drive up to a 3-1/2 nail. Built for high speed operations and designed to handle the toughest production applications. For boxes, crates, carton-to-skid, and pallet applications.",
        fastenerSpecs: [
            ['Loading Capacity', '150~300'],
            ['A', '50~90mm (2"~3-1/2")'],
            ['B', '5.7~7.2mm (0.224"~0.283")'],
            ['C', '2.5~3.8mm (0.099"~0.148")'],
        ],
        toolSpecs: [
            ['Weight', '3.7 kgs (8.2 lbs)'],
            ['Height', '350mm (13.8")'],
            ['Width', '131mm (5.2")'],
            ['Length', '	302mm (11.9")'],
            ['Operating Pressure', '5~8 bar (70~120 psi)'],
            ['Driving Power', '1050 In-lbs @100 psi'],
        ],
        toolFeatures: [
            "Body protector on durable streamline frame.",
            "Dust cover blocks nails or wire chips",
            "Durable nose and anti-abrasive driver provides extended tool life.",
            "Metal nail tray with industry leading durability.",
            "Fast and powerful for heavy duty applications.",
            "Tough nylon, fast and easy loading magazine.",
            "360° multi directional exhaust cover.",
            "Optional heavy duty depth adjustment.",
            "Reinforced upgrade of the old PN90H.",
            "25% more powerful than PN80",
            "High speed operation, 15 cycles/second",
            "Cushioned rubber grip and ergonomic frame provides comfort and balance.",
            " Two trigger options available : PN70-ST (sequential) / PN70-CT (contact)",
        ],
        applications: [
            "Pallet Assembly",
            "Crate Assembly",
            "Drum Construction",
            "Mattress Box Assembly various sizes",
            "Manufactured Housing",
            "Bedding",
        ],
    },
    {
        key: "SCN90L",
        name: "SCN90L",
        img: SCN90L,
        description:
            "The SCN90L,driving up to a 3-1/2 nail is perfect for a wide range of framing applications. This tool drives smooth, ring, and screw shank coil nails in both wire and plastic sheet collation. Weighing only 3.0 kgs, the SCN90L is easy to maneuver and causes minimal fatigue. Helping you do More, Easier and Faster.",
        fastenerSpecs: [
            ['Type', '15° Wire Collated Nails'],
            ['Loading Capacity', '150~300'],
            ['A', '50~90mm (2"~3-1/2")'],
            ['B', '2.5~3.8mm(0.099"~0.148")'],
            ['C', '	2.5~3.3mm (0.099"~0.131")'],
            ['D', '2.5~2.9mm(0.099"~0.113")']

        ],
        toolSpecs: [
            ['Weight', '3.0 kgs (6.6 lbs)'],
            ['Height', '364mm (14.3")'],
            ['Width', '130mm (5.1")'],
            ['Length', '311mm (12.2")'],
            ['Operating Pressure', '5~8 bar (70~120 psi)'],
            ['Driving Power', '1000 In-lbs @100 psi'],
        ],
        toolFeatures: [
            "Steel exhaust cover.",
            "Tool-free depth adjustment.",
            "Robust nylon magazine with industry leading durability.",
            "Robust rafter hook engineered composite material.",
            "Magnesium ergonomic frame provides mobility and balance during operation.",
            "Tough nylon, fast and easy loading magazine.",
            "Industry leading power-weight ratio.",
            "Rapid cycling valve, 15 cycles/second.",
            "Two trigger options available : SCN90L-ST (sequential) / SCN90L-CT (contact)",
        ],
        applications: [
            "Roofing, Decking",
            "Cladding",
            "Timber Frame Construction",
            "Wall Panel Construction various sizes",
            "Fencing",
        ],
    },
    {
        key: "PN100",
        name: "PN100",
        img: PN100,
        description:
            "The PN100, Coil Nailer is designed to drive up to a 4 nail. Built for high speed operations and designed to handle the toughest production applications. For boxes, crates, carton-to-skid, and pallet applications.",
        fastenerSpecs: [
            ['Type', '15° Wire Collated Nails'],
            ['Loading Capacity', '200~300'],
            ['A', '65~100mm (2"-1/2"~4")'],
            ['B', '6.5~7.5mm (0.256"~0.295")'],
            ['C', '	2.5~3.3mm (0.099"~0.131")'],
        ],
        toolSpecs: [
            ['Weight', '5.5 kgs (12.1 lbs)'],
            ['Height', '417mm (16.4")'],
            ['Width', '156mm (6.1")'],
            ['Length', '338mm (13.3")'],
            ['Operating Pressure', '5~8 bar (70~120 psi)'],
            ['Driving Power', '1470 In-lbs @100 psi'],
        ],
        toolFeatures: [
            "Body protector on durable streamline frame.",
            "Dust cover blocks nails or wire chips",
            "Durable nose and anti-abrasive driver provides extended tool life.",
            "Metal nail tray with industry leading durability.",
            "Fast and powerful for heavy duty applications.",
            "Tough nylon, fast and easy loading magazine.",
            "360° multi directional exhaust cover.",
            "Optional heavy duty depth adjustment.",
            "Reinforced upgrade of the old PN90H.",
            "Top power for hard wood applications.",
            "High speed operation, 15 cycles/second",
            "Cushioned rubber grip and ergonomic frame provides comfort and balance.",
            " Two trigger options available : PN130B-ST (sequential) / PN130B-CT (contact)",
        ],
        applications: [
            "Pallet Assembly",
            "Crate Assembly",
            "Drum Construction",
            "Mattress Box Assembly various sizes",
            "Manufactured Housing",
            "Bedding",
        ],
    },
    {
        key: "PN130",
        name: "PN130",
        img: PN130,
        description:
            "The PN130, Coil Nailer is designed to drive up to a 5-1/8 nail. Built for high speed operations and designed to handle the toughest production applications. For boxes, crates, carton-to-skid, and pallet applications.",
        fastenerSpecs: [
            ['Type', '15° Wire Collated Nails'],
            ['Loading Capacity', '120~225'],
            ['A', '90~130mm (3-1/2"~5-1/8")'],
            ['B', '7.5~8.6mm (0.295"~0.338")'],
            ['C', '	3.3~3.8mm (0.131"~0.150")'],
        ],
        toolSpecs: [
            ['Weight', '6.0 kgs (13.2 lbs)'],
            ['Height', '467mm (18.4")'],
            ['Width', '156mm (6.1")'],
            ['Length', '338mm (13.3")'],
            ['Operating Pressure', '5~8 bar (70~120 psi)'],
            ['Driving Power', '1811 In-lbs @100 psi'],
        ],
        toolFeatures: [
            "Body protector on durable streamline frame.",
            "Dust cover blocks nails or wire chips",
            "Durable nose and anti-abrasive driver provides extended tool life.",
            "Metal nail tray with industry leading durability.",
            "Fast and powerful for heavy duty applications.",
            "Tough nylon, fast and easy loading magazine.",
            "360° multi directional exhaust cover.",
            "Optional heavy duty depth adjustment.",
            "Reinforced upgrade of the old PN90H.",
            "Top power for hard wood applications.",
            "High speed operation, 15 cycles/second",
            "Cushioned rubber grip and ergonomic frame provides comfort and balance.",
            " Two trigger options available : PN130B-ST (sequential) / PN130B-CT (contact)",
        ],
        applications: [
            "Pallet Assembly",
            "Crate Assembly",
            "Drum Construction",
            "Mattress Box Assembly various sizes",
            "Manufactured Housing",
            "Bedding",
        ],
    },
];

const PnuematicCoilNailer = () => {
  const [selectedKey, setSelectedKey] = useState(products[0]?.key || null);

  const toggleDetails = (key) => {
    setSelectedKey((prevKey) => (prevKey === key ? null : key));
  };

  const selectedProduct = products.find((p) => p.key === selectedKey);

  return (
    <div className="w-full max-w-full py-8 flex flex-col items-center">
      {/* Header */}
      <h1 className="text-3xl md:text-4xl font-bold mb-6 text-center px-4 text-black">
        Pneumatic Coil Nailers
      </h1>

      {/* Main container with responsive flex for keys and details */}
      <div className="max-w-5xl w-full flex flex-col lg:flex-row gap-6 items-start px-4">
        
        {/* Left side: Product Keys */}
        <div className="w-full lg:w-48 flex flex-col space-y-2 mb-4 lg:mb-0">
          {/* Buttons for md and larger devices */}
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

        {/* Right side: Selected product details */}
        {selectedProduct && (
          <div
            id={`product-${selectedProduct.key}`}
            className="flex-1 flex flex-col gap-8"
          >
            <div className="flex flex-col items-center">
              <img
                src={selectedProduct.img}
                alt={selectedProduct.name}
                className="max-w-xs mb-6 transition-transform duration-300 ease-in-out cursor-pointer hover:rounded-xl hover:scale-105"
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
                    {(selectedProduct.fastenerSpecs || []).map(
                      ([label, value]) => (
                        <tr key={label} className="border-b">
                          <td className="px-3 py-1">{label}</td>
                          <td className="px-3 py-1">{value}</td>
                        </tr>
                      )
                    )}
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

            <div className="flex flex-col justify-center md:items-start items-center text-gray-800">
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


export default PnuematicCoilNailer;


