import React from 'react';
import MaxQT from "../assets/MaxQT.png";
import ProductDetails from '../components/Products/ProductDetails';
import Everwin from "../assets/Everwin.png";
import Astrotech from "../assets/Astrotech.png";
import Wintek from "../assets/Wintek.png";
import Testimonials from './Testimonials';
const About = () => {
    return (
        <div className="w-full  py-16 px-4">
            <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12 items-center">
                {/* Left: Shared About Image */}
                <div className="w-full lg:w-2/5 flex-shrink-0 mb-10 lg:mb-0 flex justify-center">
                    <img
                        src={MaxQT}
                        alt="Smart Built Associates Office"
                        className="shadow-2xl max-w-md w-full object-cover"
                    />
                </div>
                {/* Right: Associates Logos and Descriptions */}
                <div className="w-full lg:w-3/5">
                    <h2 className="text-4xl font-semibold text-gray-800 mb-8 text-left">
                        Our Brand Associates
                    </h2>
                    <div className="flex flex-col sm:flex-row gap-8 mb-8">
                        {/* Logos */}
                        <div className="flex sm:flex-col gap-6 justify-center items-center">
                            <div className="w-24 h-24  p-2 flex items-center justify-center">
                                <img src={Everwin} alt="Fortune Power Fastening" className="max-h-16 object-contain" />
                            </div>
                            <div className="w-24 h-24 p-2 flex items-center justify-center">
                                <img src={Wintek} alt="Wintek packing solution" className="max-h-16 object-contain" />
                            </div>
                            <div className="w-24 h-24 p-2 flex items-center justify-center">
                                <img src={Astrotech} alt="Astrotech solution" className="max-h-16 object-contain" />
                            </div>
                        </div>
                        {/* Descriptions */}
                        <div className="grid grid-cols-1 gap-6 text-gray-700 text-base leading-relaxed">
                            <p>
                                <a href="#" className="text-blue-600 font-semibold hover:underline transition">
                                    Fortune Power Fastening
                                </a>
                                &nbsp;specializes in distributing packing consumables, including wire collated coil nails, plastic collated strip nails, and staplers, offering reliable fastening solutions across industries.
                            </p>
                            <p>
                                <a href="#" className="text-blue-600 font-semibold hover:underline transition">
                                    Wintek packing solution
                                </a>
                                &nbsp;offers sales and service for strapping machines, carton sealing machines, band sealing machines, vacuum packing machines, and consumables like stretch films and straps.
                            </p>
                            <p>
                                <a href="#" className="text-blue-600 font-semibold hover:underline transition">
                                    Astrotech solution
                                </a>
                                &nbsp;provides sales and service of strapping and sealing machinery as well as consumable solutions tailored for various packaging needs.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <ProductDetails/>
            <Testimonials/>
        </div>
    );
};

export default About;
