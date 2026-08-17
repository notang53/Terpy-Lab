import React from 'react';
import { motion } from 'framer-motion';
import { FaCircleCheck } from "react-icons/fa6";

// Aapke diye gaye path ke mutabiq images import ki gayi hain
import sectionBg from '../assets/images/bg-first.png';
import leftSideBg from '../assets/images/hero-left.png';
import brandLogo from '../assets/images/terpylabs-logo.png';
import heroRightImg from '../assets/images/hero-right.png';
import blurImg from '../assets/images/blur.png';

const Hero = () => {
  return (
    <section
      className="relative w-full flex flex-col lg:flex-row items-center justify-center px-4 sm:px-6 lg:px-16 py-12 lg:py-28 bg-no-repeat bg-center bg-[length:100%_100%]"
      style={{ backgroundImage: `url(${sectionBg})` }}
    >

      {/* Left Column: Content with Left-side Background */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex w-full flex-col items-start px-6 md:px-20 py-12 md:py-16 lg:absolute lg:left-0 lg:top-0 lg:w-auto lg:col-span-6 lg:mt-0 -mt-16"
        style={{
          backgroundImage: `url(${leftSideBg})`,
          backgroundSize: 'contain',
          backgroundPosition: 'left center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src={brandLogo}
            alt="Terpy Labs Brand"
            className="h-12 md:h-16 lg:mt-10 mt-16 object-contain cursor-pointer"
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="font-semibold text-2xl lg:text-5xl md:text-3xl text-neutral-900 my-3 leading-[0.95] tracking-wide"
          style={{ fontFamily: '"Jersey 25", sans-serif' }}
        >
          Nano Syrups,<br />
          Gummies &<br />
          Limited Drops
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="text-sm text-neutral-700 max-w-md mb-3 leading-relaxed drop-shadow-sm"
        >
          Delicately crafted cannabinoid wellness products for the discerning palate. Nano-formulated syrups,
          premium gummies, and exclusive, scarce concentrate drops.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center gap-4 mb-4"
        >
          <motion.a
            href="#"
            whileHover={{ scale: 1.03, backgroundColor: "#684767" }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400 }}
            className="bg-[#7A5579] text-white text-sm font-medium px-6 py-3.5 rounded-full shadow-[0px_5px_3px_3px_#A595D9] transition-all cursor-pointer"
          >
            Explore Products
          </motion.a>
          <motion.a
            href="#"
            whileHover={{ scale: 1.03, backgroundColor: "#f5f5f5" }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400 }}
            className="bg-white text-neutral-800 border border-neutral-200 text-sm font-medium px-6 py-3.5 rounded-full shadow-sm transition-all cursor-pointer"
          >
            Find Partners
          </motion.a>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="grid lg:grid-cols-2 grid-cols-1 gap-3 w-full"
        >
          <motion.div 
            whileHover={{ scale: 1.02, x: 3 }}
            className="flex items-center w-[200px] space-x-2 bg-white/80 border border-[#BFACFE] px-4 py-2 rounded-full shadow-xs cursor-default"
          >
            <FaCircleCheck className="text-[#BFACFE] bg-black rounded-full text-xs " />
            <span className="text-xs text-black">Third-Party Lab Tested</span>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.02, x: 3 }}
            className="flex items-center w-[200px]  space-x-2 bg-white/80 border border-[#BFACFE] px-4 py-2 rounded-full shadow-xs cursor-default"
          >
            <FaCircleCheck className="text-[#BFACFE] bg-black rounded-full text-xs" />
            <span className="text-xs text-black">EU Compliance Focused</span>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.02, x: 3 }}
            className="flex items-center w-36 space-x-2 bg-white/80 border border-[#BFACFE] px-4 py-2 rounded-full shadow-xs cursor-default"
          >
            <FaCircleCheck className="text-[#BFACFE] bg-black rounded-full text-xs " />
            <span className="text-xs text-black">Vegan Options</span>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Right Column: Product Imagery */}
      <div className="relative mt-12 lg:mt-0 flex w-full justify-center items-center lg:col-span-6">
        
        {/* Floating Top Blueberry */}
        <motion.div 
          animate={{ 
            y: [0, -10, 0],
            rotate: [0, 5, 0]
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 4, 
            ease: "easeInOut" 
          }}
          className="absolute top-10 left-[12%] md:left-[18%] lg:left-[380px] w-12 h-12 md:w-16 md:h-16 opacity-70 blur-[3px] z-50 pointer-events-none"
        >
          <img src={blurImg} alt="Floating Blueberry" className="w-full h-full object-contain" />
        </motion.div>

        {/* Main Product Image with Entrance & Hover effect */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.96, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          whileHover={{ scale: 1.02 }}
          className="relative z-10 w-full max-w-lg lg:-right-[300px] lg:bottom-0 bottom-20 cursor-pointer"
        >
          <img
            src={heroRightImg}
            alt="Terpy Labs THC Syrup Bottles with Blueberries"
            className="w-full h-auto object-contain drop-shadow-2xl"
          />
        </motion.div>

        {/* Floating Bottom Blueberry */}
        <motion.div 
          animate={{ 
            y: [0, 10, 0],
            rotate: [0, -5, 0]
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 5, 
            ease: "easeInOut" 
          }}
          className="absolute -bottom-20 left-[12%] md:left-[18%] lg:left-[380px] w-16 h-16 md:w-20 md:h-20 opacity-80 blur-[3px] z-50 pointer-events-none"
        >
          <img src={blurImg} alt="Floating Blueberry" className="w-full h-full object-contain" />
        </motion.div>
      </div>

    </section>
  );
};

export default Hero;