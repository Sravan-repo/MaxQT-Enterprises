import React, { useState } from "react";
import Nailgun from '../assets/Nailgun.png';
import PnuematicCoilNailer from "./CoilNailer";
import Staplers from "./Staplers";
import FramingNailer from "./FramingNailer";
import CorrugatedFastener from "./CorrugatedFastener";
import CoilNails from "./CoilNails";
import Staples from "./StapleSpecs";



const Products = () => {
   
    return (
        <div className="w-full max-w-full py-8 flex flex-col items-center">

            {/* Banner image on top */}
            <div className="w-full px-4 mb-8">
                <img
                    src={Nailgun}
                    alt="Pneumatic Coil Nailer Banner"
                    className="w-full h-[350px] object-cover contain"
                />
            </div>
        <PnuematicCoilNailer />
        <Staplers />
        <FramingNailer />
        <CorrugatedFastener />
        <CoilNails />
        <Staples />
        </div>
    );
};

export default Products;


