import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import MaxQT from '../../assets/MaxQT.png';
import Nailgun from '../../assets/Nailgun.png';

const Hero = () => {
  const images = [MaxQT, Nailgun];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section className="relative w-full h-[400px] md:h-[600px]">
      <img
        src={images[currentImageIndex]}
        alt="MaxQT hero background"
        className="w-full h-full object-cover transition-opacity duration-1000 ease-in-out opacity-80"
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 flex flex-col justify-center items-center text-center">
      <h1 className="text-white text-3xl md:text-3xl font-semibold mb-4 ">
        Welcome to MaxQT Enterprises for Quality Pneumatic Tools
      </h1>
      <p className="text-white text-lg md:text-xl mb-6 ">
        Premium Quality Nailers &amp; Fastening Solutions
      </p>
      <Link 
        to="/contact"
        className="px-8 py-3 bg-white bg-opacity-90 text-black font-semibold transition"
      >
        Enquire Now
      </Link>
    </div>
    </section>
  );
};

export default Hero;
