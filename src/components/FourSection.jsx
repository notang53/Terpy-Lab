import React, { useState } from 'react';
import { motion } from 'framer-motion';

// Import or link your assets here
import FourSectionLeft from '../assets/images/4-sec-left.png';
import bgPatternImg from '../assets/images/4-sec-bg.png'; // Background image

export default function NanoSyrub() {
    // State to track active tab on hover/click
    const [activeTab, setActiveTab] = useState('gelatin');

    return (
        <section
            className="relative w-full flex items-center justify-center px-4 sm:px-6 lg:px-16 py-12 bg-no-repeat bg-center bg-[length:100%_120%] lg:pt-20 overflow-hidden -mb-2 sm:-mb-3 lg:-mb-6"
            style={{ backgroundImage: `url(${bgPatternImg})` }}
        >
            {/* Main Container */}
            <div className="max-w-8xl lg:mb-20 mb-10 w-full grid grid-cols-1 lg:grid-cols-12 lg:gap-20 gap-0 items-center relative z-20">

                {/* LEFT COLUMN: Product Image */}
                <motion.div 
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    className="lg:col-span-6 relative flex items-center justify-center lg:mt-0 mt-10 min-h-[550px]"
                >
                    <div className="relative flex items-center justify-center w-full">

                        {/* Main Product Image */}
                        <motion.img
                            initial={{ scale: 0.95, y: 20 }}
                            whileInView={{ scale: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                            whileHover={{ scale: 1.04, y: -8, rotate: 1 }}
                            src={FourSectionLeft}
                            alt="Nano Syrup THC Bottle"
                            className="relative z-35 left-0 lg:-left-12 w-[300px] sm:w-[250px] lg:w-[400px] object-contain drop-shadow-2xl cursor-pointer"
                        />

                    </div>
                </motion.div>

                {/* RIGHT COLUMN: Content, Tabs, Specs & Buttons */}
                <motion.div 
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    className="lg:col-span-6 flex flex-col items-start justify-center"
                >

                    {/* Main Heading */}
                    <motion.h1
                        initial={{ opacity: 0, y: -25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                        className="text-4xl sm:text-3xl lg:text-6xl font-bold font-black text-[#1E2029] tracking-tight leading-none mb-6"
                    >
                        THC GELATIN <br /> Gummies
                    </motion.h1>

                    {/* Subtitle / Description */}
                    <motion.p 
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="text-sm text-gray-500 max-w-md mb-8 leading-relaxed"
                    >
                        Bite-sized berry flavor edibles in two formulations - crafted for precision dosing and delightful taste.
                    </motion.p>

                    {/* Flavor Selection Tabs with Smooth Hover Effect */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="flex flex-wrap items-center gap-3 bg-[#F5E2E4] backdrop-blur-md p-2 rounded-full shadow-sm mb-6"
                    >
                        {/* Gelatin Button */}
                        <motion.button 
                            onMouseEnter={() => setActiveTab('gelatin')}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                                activeTab === 'gelatin' 
                                    ? 'bg-white text-[#1E2029] shadow-[0px_0px_20px_2px_#7CB892] border border-gray-100' 
                                    : 'text-[#1E2029] hover:bg-white hover:shadow-[0px_0px_20px_2px_#7CB892] hover:border hover:border-gray-100'
                            }`}
                        >
                            Gelatin {activeTab === 'gelatin' && <span className="text-green-600">✓</span>}
                        </motion.button>

                        {/* Vegan Pectin Button */}
                        <motion.button 
                            onMouseEnter={() => setActiveTab('pectin')}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                                activeTab === 'pectin' 
                                    ? 'bg-white text-[#1E2029] shadow-[0px_0px_20px_2px_#7CB892] border border-gray-100' 
                                    : 'text-[#1E2029] hover:bg-white hover:shadow-[0px_0px_20px_2px_#7CB892] hover:border hover:border-gray-100'
                            }`}
                        >
                          Vegan Pectin {activeTab === 'pectin' && <span className="text-green-600">✓</span>}
                        </motion.button>
                    </motion.div>

                    {/* Specs Cards Grid Container */}
                    <motion.div 
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="flex flex-col gap-4 max-w-lg w-full"
                    >
                        {/* Top Row: Gummies & Total */}
                        <div className="flex flex-wrap gap-3">
                            <motion.div 
                                whileHover={{ scale: 1.02, y: -2 }}
                                className="bg-white rounded-2xl py-3 px-5 shadow-xs border border-white/60 cursor-default flex-1 min-w-[140px]"
                            >
                                <span className="block text-[10px] uppercase font-bold text-gray-900 tracking-wider mb-0.5">Gummies</span>
                                <span className="text-sm font-bold text-[#1E2029]">Gelatin-Based</span>
                            </motion.div>

                            <motion.div 
                                whileHover={{ scale: 1.02, y: -2 }}
                                className="bg-white rounded-2xl py-3 px-5 shadow-xs border border-white/60 cursor-default flex-1 min-w-[140px]"
                            >
                                <span className="block text-[10px] uppercase font-bold text-gray-900 tracking-wider mb-0.5">Total</span>
                                <span className="text-sm font-bold text-[#1E2029]">90mg THC</span>
                            </motion.div>
                        </div>

                        {/* Middle Row: Testing, Market, Flavor */}
                        <div className="flex flex-wrap gap-3">
                            <motion.div 
                                whileHover={{ scale: 1.02, y: -2 }}
                                className="bg-white rounded-2xl py-3 px-5 shadow-xs border border-white/60 cursor-default flex-1 min-w-[130px]"
                            >
                                <span className="block text-[10px] uppercase font-bold text-gray-900 tracking-wider mb-0.5">Testing</span>
                                <span className="text-sm font-bold text-[#1E2029]">Third-Party Lab Tested</span>
                            </motion.div>

                            <motion.div 
                                whileHover={{ scale: 1.02, y: -2 }}
                                className="bg-white rounded-2xl py-3 px-5 shadow-xs border border-white/60 cursor-default flex-1 min-w-[130px]"
                            >
                                <span className="block text-[10px] uppercase font-bold text-gray-900 tracking-wider mb-0.5">Market</span>
                                <span className="text-sm font-bold text-[#1E2029]">EU-Compliant</span>
                            </motion.div>

                            <motion.div 
                                whileHover={{ scale: 1.02, y: -2 }}
                                className="bg-white rounded-2xl py-3 px-5 shadow-xs border border-white/60 cursor-default flex-1 min-w-[130px]"
                            >
                                <span className="block text-[10px] uppercase font-bold text-gray-900 tracking-wider mb-0.5">Flavor</span>
                                <span className="text-sm font-bold text-[#1E2029]">Blue Raspberry</span>
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Action Buttons */}
                    <motion.div 
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="flex mt-8 items-center gap-4 w-full max-w-lg"
                    >
                        <motion.button 
                            whileHover={{ scale: 1.03, backgroundColor: "#262626" }}
                            whileTap={{ scale: 0.97 }}
                            className="flex-1 bg-black text-white font-bold py-3 px-6 rounded-full text-sm shadow-md cursor-pointer transition-colors"
                        >
                            View COA
                        </motion.button>
                        <motion.button 
                            whileHover={{ scale: 1.03, backgroundColor: "#f9fafb" }}
                            whileTap={{ scale: 0.97 }}
                            className="flex-1 bg-white text-[#1E2029] font-bold py-3 px-6 rounded-full text-sm shadow-sm border border-gray-200 cursor-pointer transition-colors"
                        >
                            Find Partner
                        </motion.button>
                    </motion.div>

                </motion.div>

            </div>
        </section>
    );
}