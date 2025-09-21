// import stap from '../assets/stap.jpg';

// const stapleSpecs = [
//     { spec: "8006 MM", pinsPerBox: "100000 pin / carton" },
//     { spec: "8008 MM", pinsPerBox: "100000 pin / carton" },
//     { spec: "8009 MM", pinsPerBox: "100000 pin / carton" },
//     { spec: "8010 MM", pinsPerBox: "100000 pin / carton" },
//     { spec: "8012 MM", pinsPerBox: "100000 pin / carton" },
//     { spec: "8014 MM", pinsPerBox: "100000 pin / carton" },
//     { spec: "8016 MM", pinsPerBox: "100000 pin / carton" },
// ]
// ;

// const Staples = () => (
//     <div className="w-full max-w-full py-8 flex flex-col items-center">
//         <h1 className="text-3xl md:text-4xl font-bold mb-6 text-center px-4 text-black">
//             80 Series Staple Pin
//         </h1>

//         <div className="max-w-5xl w-full flex flex-col lg:flex-row gap-6 items-start px-4">
//             {/* Image area */}
//             <div className="w-full lg:w-2/4 flex-shrink-0 flex flex-col items-center">
//                 <img
//                     src={stap}
//                     alt="80 Series Staple Pin"
//                     className="max-w-xs mb-6 transition-transform duration-300 ease-in-out cursor-pointer hover:rounded-md hover:scale-105"
//                 />
//             </div>

//             {/* Table area */}
//             <div className="w-full lg:w-3/4 overflow-auto">
//                 <table className="min-w-full bg-white shadow text-sm">
//                     <thead className="bg-blue-100">
//                         <tr>
//                             <th className="border px-4 py-2">80 - Series</th>
//                             <th className="border px-4 py-2">Pins per Box</th>
//                         </tr>
//                     </thead>
//                     <tbody className="bg-blue-50 text-center">
//                         {stapleSpecs.map(({ spec, pinsPerBox }, idx) => (
//                             <tr key={idx}>
//                                 <td className="border px-4 py-2">{spec}</td>
//                                 <td className="border px-4 py-2">{pinsPerBox}</td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//             </div>
//         </div>
//     </div>
// );

// export default Staples;


import React from "react";
import stap from "../assets/stap.jpg";
import stap1 from "../assets/stap1.jpg";
import stap2 from "../assets/stap2.jpg";
import stap3 from "../assets/stap3.jpg";
import stap4 from "../assets/stap4.jpg";

const stapleSpecs = [
    { spec: "8006 MM", pinsPerBox: "100000 pin / carton" },
    { spec: "8008 MM", pinsPerBox: "100000 pin / carton" },
    { spec: "8009 MM", pinsPerBox: "100000 pin / carton" },
    { spec: "8010 MM", pinsPerBox: "100000 pin / carton" },
    { spec: "8012 MM", pinsPerBox: "100000 pin / carton" },
    { spec: "8014 MM", pinsPerBox: "100000 pin / carton" },
    { spec: "8016 MM", pinsPerBox: "100000 pin / carton" },
];

const bradSpecs = [
    { spec: "BRAD51BG(F10)", pinsPerBox: "5000 pin / Box" },
    { spec: "BRAD51BG(F12)", pinsPerBox: "5000 pin / Box" },
    { spec: "BRAD51BG(F15)", pinsPerBox: "5000 pin / Box" },
    { spec: "BRAD51BG(F20)", pinsPerBox: "5000 pin / Box" },
    { spec: "BRAD51BG(F25)", pinsPerBox: "5000 pin / Box" },
    { spec: "BRAD51BG(F30)", pinsPerBox: "5000 pin / Box" },
    { spec: "BRAD51BG(F32)", pinsPerBox: "5000 pin / Box" },
    { spec: "BRAD51BG(F40)", pinsPerBox: "5000 pin / Box" },
    { spec: "BRAD51BG(F50)", pinsPerBox: "5000 pin / Box" },
];

const series90Specs = [
    { spec: "90/12", pinsPerBox: "5000 pin / Box" },
    { spec: "90/16", pinsPerBox: "5000 pin / Box" },
    { spec: "90/19", pinsPerBox: "5000 pin / Box" },
    { spec: "90/25", pinsPerBox: "5000 pin / Box" },
    { spec: "90/30", pinsPerBox: "5000 pin / Box" },
    { spec: "90/35", pinsPerBox: "5000 pin / Box" },
    { spec: "90/40", pinsPerBox: "5000 pin / Box" },
];

const series100Specs = [
    { spec: "10016 MM", pinsPerBox: "10000 pin /Box" },
    { spec: "10020 MM", pinsPerBox: "10000 pin /Box" },
    { spec: "10025 MM", pinsPerBox: "10000 pin /Box" },
    { spec: "10030 MM", pinsPerBox: "10000 pin /Box" },
    { spec: "10040 MM", pinsPerBox: "10000 pin /Box" },
    { spec: "10045 MM", pinsPerBox: "10000 pin /Box" },
    { spec: "10050 MM", pinsPerBox: "10000 pin /Box" },
];

const series16wcSpecs = [
    { spec: "16WC16 MM", pinsPerBox: "10000 pin /Box" },
    { spec: "16WC22 MM", pinsPerBox: "10000 pin /Box" },
    { spec: "16WC25 MM", pinsPerBox: "10000 pin /Box" },
    { spec: "16WC30 MM", pinsPerBox: "10000 pin /Box" },
    { spec: "16WC38 MM", pinsPerBox: "10000 pin /Box" },
];

const Plasticstripnails =[
    { spec: "PSN 34-90", pinsPerBox: "5000 pin / Box",},
    { spec: "PSN 34-100", pinsPerBox: "5000 pin / Box", },
    { spec: "PSN 34-120", pinsPerBox: "5000 pin / Box" ,  },
]

const SeriesTable = ({ title, imgSrc, specs, th1, th2 }) => (
  <div className="w-full max-w-5xl flex flex-col lg:flex-row gap-8 items-center my-12 px-4">
    <h1 className="w-full text-2xl md:text-3xl font-bold mb-6 text-center text-black lg:hidden">
      {title}
    </h1>

    <div className="w-full lg:w-2/5 flex-shrink-0 flex flex-col items-center">
      <img
        src={imgSrc}
        alt={title}
        className="max-w-xs w-full "
      />
    </div>

    <div className="w-full lg:w-3/5">
      <h1 className="hidden lg:block text-3xl font-semibold mb-6 text-left text-black">
        {title}
      </h1>

      <div className="overflow-x-auto border border-gray-200 rounded-md shadow-sm">
        <table className="min-w-full  text-sm">
          <thead className="bg-blue-100">
            <tr>
              <th className="border px-6 py-3 text-left">{th1}</th>
              <th className="border px-6 py-3 text-left">{th2}</th>
            </tr>
          </thead>
          <tbody className="bg-blue-50 text-center">
            {specs.map(({ spec, pinsPerBox }, idx) => (
              <tr key={idx} className={idx % 2 === 0 ? "bg-blue-100" : ""}>
                <td className="border px-6 py-3 text-left">{spec}</td>
                <td className="border px-6 py-3 text-left">{pinsPerBox}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

const Staples = () => (
    <div className="w-full max-w-full py-8 flex flex-col items-center">
        <SeriesTable
            title="80 Series Staple Pin"
            imgSrc={stap}
            specs={stapleSpecs}
            th1="80 - Series"
            th2="Pins per Box"
        />
        <SeriesTable
            title="BRAD nails (18g series)"
            imgSrc={stap1}
            specs={bradSpecs}
            th1="Brad Nails"
            th2="Pins per Box"
        />
        <SeriesTable
            title="90 series"
            imgSrc={stap2}
            specs={series90Specs}
            th1="90 Series"
            th2="Pins per Box"
        />
        <SeriesTable
            title="100 series (N series)"
            imgSrc={stap3}
            specs={series100Specs}
            th1="100 - SERIES"
            th2="Pins per Box"
        />
        <SeriesTable
            title="16 WC series (P series)"
            imgSrc={stap4}
            specs={series16wcSpecs}
            th1="16wc - SERIES (P - Series)"
            th2="Pins per Box"
        />
        <SeriesTable
            title="Plastic Strip Nails"
            imgSrc={stap4}
            specs={Plasticstripnails}
            th1="Plastic Strip Nails"
            th2="Pins per Box"

        />
    </div>
);

export default Staples;
