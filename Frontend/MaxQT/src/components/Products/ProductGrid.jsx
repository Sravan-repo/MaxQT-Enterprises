import React from 'react';
import { Link } from 'react-router-dom';

import CFN15S from "../../assets/CFN15S.jpg";
import coil from "../../assets/coil.jpg";
import coil1 from "../../assets/coil1.jpg";
import stap from "../../assets/stap.jpg";
import stap1 from "../../assets/stap1.jpg";
import stap2 from "../../assets/stap2.jpg";
import stap3 from "../../assets/stap3.jpg";
import stap4 from "../../assets/stap4.jpg";
import plastic from "../../assets/plastic.jpg";
import PN57 from "../../assets/PN57.jpg";
import PN58 from "../../assets/PN58.jpg";
import PN80 from "../../assets/PN80.jpg";
import PN90 from "../../assets/PN90.jpg";
import PN100 from "../../assets/PN100.jpg";
import PN130 from "../../assets/PN130.jpg";
import PN65M from "../../assets/PN65M.jpg";
import SN40S2 from "../../assets/SN40S2.jpg";
import SN50S5 from "../../assets/SN50S5.jpg";
import SCN90L from "../../assets/SCN90L.jpg";
import FS9040 from "../../assets/FS9040.jpg";
import FSN160 from "../../assets/FSN160.jpg";

const imageMap = {
  "CFN15S": CFN15S,
  "Coil": coil,
  "Coil1": coil1,
  "Stap": stap,
  "Stap1": stap1,
  "Stap2": stap2,
  "Stap3": stap3,
  "Stap4": stap4,
  "Plastic": plastic,
  "PN57": PN57,
  "PN58": PN58,
  "PN80": PN80,
  "PN90": PN90,
  "PN100": PN100,
  "PN130": PN130,
  "PN65M": PN65M,
  "SN40S2": SN40S2,
  "SN50S5": SN50S5,
  "SCN90L": SCN90L,
  "FS9040": FS9040,
  "FSN160": FSN160,

};

const ProductGrid = ({ products, loading, error }) => {
  if (loading) {
    return <p>loading...</p>;
  }
  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
      {products.map((product) => (
        <Link
          to={`/product/${product._id}`}
          key={product._id}
          className="block"
        >
          <div className='bg-white p-4 rounded-lg'>
            <div className='w-full h-96 mb-4 flex items-center justify-center'>
              <img
                src={imageMap[product.name]}
                alt={product.name}
                className='w-full h-full object-cover rounded-lg'
              />
            </div>
            <h3 className='text-sm mb-2'>{product.name}</h3>
            <p className='text-gray-700 font-medium text-sm tracking-tighter'>
              ${product.price}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default ProductGrid;
