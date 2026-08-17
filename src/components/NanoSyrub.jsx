import React from 'react';
import { motion } from 'framer-motion';

// Import or link your assets here
import bottleImg from '../assets/images/2-section.png';
import appleSliceImg from '../assets/images/Frame 1.png';
import floatingAppleImg from '../assets/images/blur-2.png';
import WaterMarkImg from '../assets/images/watermark.png';
import wholeAppleImg from '../assets/images/3-sec-bottle.png'; // Agar whole apple ki image alag ho toh yahan import karein
import bgPatternImg from '../assets/images/3-sec-bg.png'; // Background image
import GreenApple from '../assets/images/apple.png'
import Cherry from '../assets/images/cherrys.png'
import Blueberry from '../assets/images/blueberry.png'

export default function NanoSyrub() {
    return (
        <section
            className="relative w-full flex items-center justify-center px-4 sm:px-6 lg:px-16 py-12 bg-no-repeat bg-center bg-[length:100%_100%] lg:pt-28 overflow-hidden lg:pb-20 pb-0"
            style={{ backgroundImage: `url(${bgPatternImg})` }}
        >
            {/* Main Container */}
            <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-20">

                {/* LEFT COLUMN: Title, Description, Flavors & Specs */}
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    className="lg:col-span-6 flex flex-col items-start justify-center lg:mt-0 mt-32"
                >

                    {/* Main Heading */}
                    <motion.h1
                        initial={{ opacity: 0, y: -25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                        className="text-4xl sm:text-3xl lg:text-6xl font-bold font-black text-[#1E2029] tracking-tight leading-none mb-6"
                    >
                        Nano <br /> Syrup
                    </motion.h1>

                    {/* Subtitle / Description */}
                    <motion.p
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="text-sm text-gray-500 max-w-md mb-8 leading-relaxed"
                    >
                        Nano-formulated to support improved cannabinoid absorption. Fast acting, precise, and delicious.
                    </motion.p>

                    {/* Flavor Selection Tabs */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="flex lg:-translate-x-8 flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-3 bg-white/60 backdrop-blur-md p-1.5 sm:p-2 rounded-2xl sm:rounded-full border border-white/80 shadow-sm mb-6 mx-auto"
                    >
                        {/* Blueberry Button (Active State Example) */}
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl sm:rounded-full text-xs sm:text-sm font-bold bg-white text-[#1E2029] shadow-sm border border-gray-100 transition-all cursor-pointer flex-1 sm:flex-initial"
                        >
                            <img src={Blueberry} alt="" className='w-4 sm:w-5' /> Blueberry
                        </motion.button>

                        {/* Green Apple Button */}
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl sm:rounded-full text-xs sm:text-sm font-bold hover:bg-white text-[#1E2029] hover:shadow-sm border border-transparent hover:border-gray-100 transition-all cursor-pointer flex-1 sm:flex-initial"
                        >
                            <img src={GreenApple} alt="" className='w-4 sm:w-5' /> Green Apple <span className="text-green-600">✓</span>
                        </motion.button>

                        {/* Cherry Button */}
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl sm:rounded-full text-xs sm:text-sm font-bold hover:bg-white text-[#1E2029] hover:shadow-sm border border-transparent hover:border-gray-100 transition-all cursor-pointer flex-1 sm:flex-initial"
                        >
                            <img src={Cherry} alt="" className='w-4 sm:w-5' />
                            Cherry
                        </motion.button>
                    </motion.div>

                    {/* Specs Grid (Cannabinoid, Flavour, Testing, Compliance) */}
                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-md mb-8"
                    >

                        {/* Cannabinoid */}
                        <motion.div
                            whileHover={{ scale: 1.02, y: -2 }}
                            className="bg-white rounded-2xl py-4 px-6 border border-white shadow-md flex flex-col items-center sm:items-start text-center sm:text-left cursor-default"
                        >
                            <span className="block text-[9px] uppercase font-bold text-gray-700 tracking-wider mb-1">Cannabinoid</span>
                            <span className="text-sm font-bold text-[#1E2029]">100 mg THC</span>
                        </motion.div>

                        {/* Flavour Type */}
                        <motion.div
                            whileHover={{ scale: 1.02, y: -2 }}
                            className="bg-white py-4 px-6 rounded-2xl border border-white shadow-md flex flex-col items-center sm:items-start text-center sm:text-left cursor-default"
                        >
                            <span className="flex text-[9px] w-full uppercase font-bold text-gray-400 tracking-wider mb-1">Flavour</span>
                            <span className="text-sm font-bold text-[#1E2029]">Nano Cannabinoid Dispersion</span>
                        </motion.div>

                        {/* Testing */}
                        <motion.div
                            whileHover={{ scale: 1.02, y: -2 }}
                            className="bg-white py-4 px-6 rounded-2xl border border-white shadow-md flex flex-col items-center sm:items-start text-center sm:text-left cursor-default"
                        >
                            <span className="block text-[9px] uppercase font-bold text-gray-400 tracking-wider mb-1">Testing</span>
                            <span className="text-sm font-bold text-[#1E2029]">Third-Party Tested</span>
                        </motion.div>

                        {/* Compliance */}
                        <motion.div
                            whileHover={{ scale: 1.02, y: -2 }}
                            className="bg-white py-4 px-6 rounded-2xl border border-white shadow-md flex flex-col items-center sm:items-start text-center sm:text-left cursor-default"
                        >
                            <span className="block text-[9px] uppercase font-bold text-gray-400 tracking-wider mb-1">Compliance</span>
                            <span className="text-sm font-bold text-[#1E2029]">EU-Compliant</span>
                        </motion.div>

                    </motion.div>

                    {/* Action Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="flex flex-row items-center gap-4 w-full max-w-md"
                    >
                        <motion.button
                            whileHover={{ scale: 1.03, backgroundColor: "#b9db6c" }}
                            whileTap={{ scale: 0.97 }}
                            className="flex-1 bg-[#CCEA81] text-black font-bold py-3.5 px-6 rounded-full transition-colors text-sm shadow-md cursor-pointer"
                        >
                            View COA
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.03, backgroundColor: "#f9fafb" }}
                            whileTap={{ scale: 0.97 }}
                            className="flex-1 bg-white text-[#1E2029] font-bold py-3.5 px-6 rounded-full transition-colors text-sm border border-gray-200 shadow-sm cursor-pointer"
                        >
                            Find Partner
                        </motion.button>
                    </motion.div>

                </motion.div>

                {/* RIGHT COLUMN: Bottle, Whole Apple, Slices & Effects */}
                <div className="lg:col-span-6 relative flex items-center justify-center min-h-[450px]">

                    {/* apple 1 */}
                    <motion.img
                        src={floatingAppleImg}
                        alt="apple"
                        className="absolute top-4 right-20 w-20 h-20 pointer-events-none"
                        animate={{ y: [0, -12, 0], rotate: [0, 8, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    />

                    {/* water mark */}
                    <motion.img
                        src={WaterMarkImg}
                        alt="watermark"
                        className="absolute top-40 right-2 w-20 h-20 opacity-60 pointer-events-none"
                        animate={{ y: [0, 12, 0], rotate: [0, -6, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    />

                    {/* Background floating apple 2 */}
                    <motion.img
                        src={floatingAppleImg}
                        alt="apple"
                        className="absolute bottom-6 right-2 w-20 h-20 pointer-events-none"
                        animate={{ y: [0, 12, 0], rotate: [0, -10, 0] }}
                        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                    />

                    {/* Group Container for Bottle & Fruits */}
                    <div className="relative flex items-center justify-center w-full">

                        {/* Main Product Bottle with Smooth Entrance and Hover Float */}
                        <motion.img
                            initial={{ opacity: 0, scale: 0.9, y: 30 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                            whileHover={{ scale: 1.05, y: -8, rotate: 1 }}
                            src={wholeAppleImg || appleSliceImg}
                            alt="Nano Syrup THC Bottle"
                            className="relative z-30 w-56 sm:w-[200px] lg:w-[400px] object-contain drop-shadow-2xl cursor-pointer"
                        />

                    </div>

                </div>

            </div>
        </section>
    );
}