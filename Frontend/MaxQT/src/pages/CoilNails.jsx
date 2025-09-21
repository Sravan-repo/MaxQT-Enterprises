import React, { useState } from "react";
import coil1 from '../assets/coil1.jpg';

const products = [
    {
        key: "coil1",
        name: "coil1",
        img: coil1,
    },
];

const coilNailSpecs = [
    ["2.1 x 25", 350, 42, 0.265, 11.15],
    ["2.1 x 32", 350, 42, 0.328, 13.79],
    ["2.1 x 38", 350, 30, 0.382, 11.67],
    ["2.1 x 45", 350, 30, 0.445, 13.15],
    ["2.1 x 50", 350, 24, 0.420, 10.08],
    ["2.1 x 57", 350, 24, 0.474, 11.18],
    ["2.3 x 45", 300, 24, 0.468, 10.89],
    ["2.3 x 50", 300, 24, 0.516, 12.34],
    ["2.5 x 50", 300, 24, 0.596, 14.31],
    ["2.3 x 57", 300, 24, 0.582, 13.97],
    ["2.5 x 57", 300, 24, 0.658, 15.79],
    ["2.3 x 60", 300, 24, 0.607, 14.56],
    ["2.5 x 60", 300, 24, 0.706, 16.94],
    ["2.5 x 65", 300, 24, 0.760, 18.24],
    ["2.5 x 70", 275, 24, 0.747, 17.93],
    ["2.5 x 75", 275, 24, 0.747, 13.05],
    ["2.8 x 65", 250, 24, 0.835, 20.04],
    ["2.8 x 70", 250, 24, 0.895, 21.49],
    ["2.8 x 75", 250, 18, 0.955, 17.23],
    ["2.8 x 90", 250, 18, 1.075, 19.39],
    ["3.1 x 90", 250, 18, 1.278, 23.01],
    ["3.1 x 75", 250, 18, 1.018, 18.27],
    ["3.4 x 90", 250, 18, 1.545, 27.81],
    ["3.4 x 100", 125, 12, 0.949, 11.39],
    ["3.5 x 100", 150, 12, 1.022, 12.27],

 ];

const CoilNails = () => {
    const [selectedKey, setSelectedKey] = useState(products[0]?.key || null);

    const toggleDetails = (key) => {
        setSelectedKey((prevKey) => (prevKey === key ? null : key));
    };

    const selectedProduct = products.find((p) => p.key === selectedKey);

    return (
        <div className="w-full max-w-full py-8 flex flex-col items-center">
            {/* Header */}
            <h1 className="text-3xl md:text-4xl font-bold mb-6 text-center px-4 text-black">
                Coil Nails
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
                                className={`px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-200 hover:shadow-md ${selectedKey === key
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
                            <div className="w-full">

                                {/* Astromach Weight Per Coil details */}
                                <h2 className="text-xl font-semibold mb-2">Astromach Weight Per Coil details</h2>
                                <div className="overflow-auto">
                                    <table className="min-w-full bg-white shadow text-xs">
                                        <thead className="bg-blue-100">
                                            <tr>
                                                <th className="border px-2 py-1">Coil nail Specification</th>
                                                <th className="border px-2 py-1">Nails per Coil</th>
                                                <th className="border px-2 py-1">Coils per Carton</th>
                                                <th className="border px-2 py-1">Nail wt/coil</th>
                                                <th className="border px-2 py-1">Weight per Carton</th>
                                            </tr>
                                        </thead>
                                        <tbody className="text-center bg-blue-50">
                                            {coilNailSpecs.map(([spec, nails, coils, wt, carton], idx) => (
                                                <tr key={idx}>
                                                    <td className="border px-2 py-1 text-center">{spec}</td>
                                                    <td className="border px-2 py-1 text-center">{nails}</td>
                                                    <td className="border px-2 py-1 text-center">{coils}</td>
                                                    <td className="border px-2 py-1 text-center">{wt.toFixed(3)}</td>
                                                    <td className="border px-2 py-1 text-center">{carton.toFixed(2)}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CoilNails;
