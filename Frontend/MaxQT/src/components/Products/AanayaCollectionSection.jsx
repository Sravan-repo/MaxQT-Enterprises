import React from 'react'
import { Link } from 'react-router-dom'
import PN80 from "../../assets/PN80.jpg"
import PN90 from "../../assets/PN90.jpg"
import PN100 from "../../assets/PN100.jpg"

const AanayaCollectionSection = () => {
    return (
        <section className='py-15 px-4 lg:px-0'>
            <div className='container mx-auto grid grid-cols-1 md:grid-cols-3 gap-6'>
                <div className="relative group overflow-hidden flex flex-col items-center">
                    <Link
                        to="/products"
                        className="text-black ">
                        <img src={PN80}
                            alt="PN80"
                            className="w-full h-full object-center transition-transform duration-500 group-hover:scale-110" />
                    </Link>
                    <span className="mt-4 text-lg font-semibold">PN80 Coil Nailer</span>
                </div>

                <div className="relative group overflow-hidden flex flex-col items-center">
                    <Link
                        to="/products"
                        className="text-black ">
                        <img src={PN90}
                            alt="PN90"
                            className="w-full h-full object-center transition-transform duration-500 group-hover:scale-110" />
                    </Link>
                    <span className="mt-4 text-lg font-semibold">PN90 Coil Nailer</span>
                </div>

                <div className="relative group overflow-hidden flex flex-col items-center">
                    <Link
                        to="/products"
                        className="text-black ">
                        <img src={PN100}
                            alt="PN100"
                            className="w-full h-full object-center transition-transform duration-500 group-hover:scale-110" />
                    </Link>
                    <span className="mt-4 text-lg font-semibold">PN100 Coil Nailer</span>
                </div>
            </div>
        </section>
    )
}

export default AanayaCollectionSection