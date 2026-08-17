import React from 'react';
import { motion } from 'framer-motion';
import { IoLocationOutline } from "react-icons/io5";

import bgImg from '../assets/images/set.png';
import icon1 from '../assets/images/1-icon.png';
import icon2 from '../assets/images/2-icon.png';
import icon3 from '../assets/images/3-icon.png';
import icon4 from '../assets/images/4-icon.png';

const OfficialRetail = () => {
    return (
        <section
            className="relative z-10 w-full flex items-center justify-center px-4 sm:px-6 lg:px-16 py-20 lg:py-12 bg-no-repeat bg-center bg-[length:100%_100%] lg:mb-20 mb-0 overflow-hidden -mt-20 sm:-mt-20 lg:pt-0 pt-20 lg:-mt-28"
            style={{ backgroundImage: `url(${bgImg})` }}
        >

            {/* Top Content & Map Area Container */}
            <div className="flex flex-col lg:flex-row justify-between items-start gap-12 w-full max-w-7xl mx-auto z-20">

                {/* Left Side: Title & Description */}
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    className="max-w-md mt-6 lg:ml-8"
                >
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: -15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-gray-700 shadow-sm border border-white mb-6"
                    >
                        <span>🛡️</span> WE'RE TOGETHER
                    </motion.div>

                    {/* Main Heading */}
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="font-semibold text-2xl lg:text-4xl md:text-3xl text-neutral-900 my-3 leading-[0.95] tracking-wide"
                        style={{ fontFamily: '"Jersey 25", sans-serif' }}
                    >
                        OFFICIAL RETAIL & <br /> DISTRIBUTION <br />
                        <span className="text-[#5B3E96]">PARTNERS</span>
                    </motion.h1>

                    {/* Subtext */}
                    <motion.p
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="text-sm text-gray-600 leading-relaxed mb-6"
                    >
                        Find TerpyLabs products in premier boutique dispensaries and <br /> wellness retailers across verified European regions.
                    </motion.p>

                    {/* Action Button */}
                    <motion.button
                        whileHover={{ scale: 1.03, backgroundColor: "#4a5238" }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ duration: 0.2 }}
                        className="bg-[#7D8C58] hover:bg-[#5b6447] text-white font-bold py-3 px-6 rounded-full text-sm shadow-md transition-all cursor-pointer flex items-center gap-2"
                    >
                        VIEW TODAY <span>➔</span>
                    </motion.button>
                </motion.div>

                {/* Right Side: Germany Partners Card */}
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full max-w-sm bg-white/90 backdrop-blur-xl rounded-3xl p-4 shadow-2xl border border-white/80 lg:mt-20"
                >
                    {/* Card Header */}
                    <div className="flex justify-between items-center mb-4">
                        <div>
                            <h3 className="text-xl font-bold text-[#1E2029]">Germany</h3>
                            <span className="text-[13px] uppercase font-bold tracking-wider text-[#78497D]">OFFICIAL DISTRIBUTORS</span>
                        </div>
                        <span className="text-xs font-bold text-gray-600 bg-gray-100 px-3 py-1 rounded-full border border-gray-200">
                            4 Partners
                        </span>
                    </div>

                    {/* Distributors List */}
                    <div className="flex flex-col gap-3 mb-4">
                        {/* Item 1 */}
                        <motion.div
                            whileHover={{ scale: 1.02, x: 4 }}
                            className="flex items-center justify-between p-3 bg-gray-50/80 rounded-2xl border border-gray-100 hover:bg-white transition-all cursor-pointer"
                        >
                            <div className="flex items-center gap-3">
                                <div><img src={icon1} alt="" /></div>
                                <div>
                                    <h4 className="text-sm font-bold text-[#1E2029]">Zenit Retail</h4>
                                    <div className="flex gap-1 items-center">
                                        <IoLocationOutline />
                                        <p className="text-xs text-gray-700">Munich</p>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-[10px] font-bold bg-gray-200/60 text-[#78497D] px-2.5 py-1 rounded-md">WHOLESALE</span>
                                <span className="text-gray-400 text-sm">›</span>
                            </div>
                        </motion.div>

                        {/* Item 2 */}
                        <motion.div
                            whileHover={{ scale: 1.02, x: 4 }}
                            className="flex items-center justify-between p-3 bg-gray-50/80 rounded-2xl border border-gray-100 hover:bg-white transition-all cursor-pointer"
                        >
                            <div className="flex items-center gap-3">
                                <div><img src={icon2} alt="" /></div>
                                <div>
                                    <h4 className="text-sm font-bold text-[#1E2029]">Green Pharma GmbH</h4>
                                    <div className="flex gap-1 items-center">
                                        <IoLocationOutline />
                                        <p className="text-xs text-gray-700">Hamburg</p>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-[10px] font-bold bg-gray-200/60 text-[#78497D] px-2.5 py-1 rounded-md">RETAIL</span>
                                <span className="text-gray-400 text-sm">›</span>
                            </div>
                        </motion.div>

                        {/* Item 3 */}
                        <motion.div
                            whileHover={{ scale: 1.02, x: 4 }}
                            className="flex items-center justify-between p-3 bg-gray-50/80 rounded-2xl border border-gray-100 hover:bg-white transition-all cursor-pointer"
                        >
                            <div className="flex items-center gap-3">
                                <div><img src={icon3} alt="" /></div>
                                <div>
                                    <h4 className="text-sm font-bold text-[#1E2029]">CBD Berlin</h4>
                                    <div className="flex gap-1 items-center">
                                        <IoLocationOutline />
                                        <p className="text-xs text-gray-700">Berlin</p>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-[10px] font-bold bg-purple-100 text-[#78497D] px-2.5 py-1 rounded-md">PREMIUM PARTNER</span>
                                <span className="text-gray-400 text-sm">›</span>
                            </div>
                        </motion.div>

                        {/* Item 4 */}
                        <motion.div
                            whileHover={{ scale: 1.02, x: 4 }}
                            className="flex items-center justify-between p-3 bg-gray-50/80 rounded-2xl border border-gray-100 hover:bg-white transition-all cursor-pointer"
                        >
                            <div className="flex items-center gap-3">
                                <div><img src={icon4} alt="" /></div>
                                <div>
                                    <h4 className="text-sm font-bold text-[#1E2029]">Wellness Distribution</h4>
                                    <div className="flex gap-1 items-center">
                                        <IoLocationOutline />
                                        <p className="text-xs text-gray-700">Munich</p>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-[10px] font-bold bg-gray-200/60 text-[#78497D] px-2.5 py-1 rounded-md">DISTRIBUTOR</span>
                                <span className="text-gray-400 text-sm">›</span>
                            </div>
                        </motion.div>
                    </div>

                    {/* Bottom Card Button */}
                    <motion.button
                        whileHover={{ scale: 1.02, backgroundColor: "#4a327a" }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full bg-[#5B3E96] text-white font-semibold py-3.5 rounded-2xl text-xs sm:text-sm transition-all shadow-md cursor-pointer flex items-center justify-center gap-2"
                    >
                        VIEW ALL GERMANY PARTNERS ↗
                    </motion.button>
                </motion.div>

            </div>

            {/* Bottom Stats Cards */}
            <div className='hidden lg:block'>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: 0.3 }}
                    className="w-full max-w-[680px] mx-auto lg:ml-0 lg:absolute lg:left-20 lg:mt-0 mt-10 lg:bottom-10 grid grid-cols-1 sm:grid-cols-3 gap-4 z-20"
                >
                    {/* Stat 1 */}
                    <motion.div
                        whileHover={{ scale: 1.03, y: -3 }}
                        className="bg-white/90 backdrop-blur-md rounded-2xl p-3 flex items-center gap-4 shadow-md border border-white/80"
                    >
                        <img src={icon4} alt="" />
                        <div>
                            <h4 className="text-xl font-extrabold text-[#1E2029]">28+</h4>
                            <p className="text-xs font-semibold text-gray-500">Official European Partners</p>
                        </div>
                    </motion.div>

                    {/* Stat 2 */}
                    <motion.div
                        whileHover={{ scale: 1.03, y: -3 }}
                        className="bg-white/90 backdrop-blur-md rounded-2xl p-3 flex items-center gap-4 shadow-md border border-white/80"
                    >
                        <img src={icon4} alt="" />
                        <div>
                            <h4 className="text-xl font-extrabold text-[#1E2029]">12</h4>
                            <p className="text-xs font-semibold text-gray-500">Distribution Regions</p>
                        </div>
                    </motion.div>

                    {/* Stat 3 */}
                    <motion.div
                        whileHover={{ scale: 1.03, y: -3 }}
                        className="bg-white/90 backdrop-blur-md rounded-2xl p-3 flex items-center gap-4 shadow-md border border-white/80"
                    >
                        <img src={icon4} alt="" />
                        <div>
                            <h4 className="text-xl font-extrabold text-[#1E2029]">100%</h4>
                            <p className="text-xs font-semibold text-gray-500">Third-Party Verified</p>
                        </div>
                    </motion.div>
                </motion.div>
            </div>

        </section>
    );
};

export default OfficialRetail;