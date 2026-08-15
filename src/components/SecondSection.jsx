import React from 'react';
import { motion } from 'framer-motion';

// Import or link your assets here
import bottleImg from '../assets/images/2-section.png';
import appleSliceImg from '../assets/images/frame-1.png';
import floatingAppleImg from '../assets/images/blur-2.png';
import circle from '../assets/images/batch.png';
import Counter from './counter.jsx';

export default function SecondSection() {
    return (
        <section className="relative w-full min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 lg:py-16 py-8 overflow-hidden">

            {/* Background Floating Apples (Decorations with floating animation) */}
            <motion.img
                src={floatingAppleImg}
                alt="apple"
                className="absolute top-6 left-12 w-20 h-20 md:block lg:block hidden pointer-events-none"
                animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.img
                src={floatingAppleImg}
                alt="apple"
                className="absolute top-10 left-[400px] w-20 h-20 md:block lg:block hidden pointer-events-none"
                animate={{ y: [0, 15, 0], rotate: [0, -5, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.img
                src={floatingAppleImg}
                alt="apple"
                className="absolute -bottom-4 left-16 w-20 h-20 md:block lg:block hidden pointer-events-none"
                animate={{ y: [0, -10, 0], rotate: [0, 8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.img
                src={floatingAppleImg}
                alt="apple"
                className="absolute -bottom-4 left-[320px] w-20 h-20 md:block lg:block hidden pointer-events-none"
                animate={{ y: [0, 12, 0], rotate: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Main Container */}
            <div className="max-w-9xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative">

                {/* LEFT COLUMN: */}
                <div className="lg:col-span-6 relative flex flex-col h-full w-full items-center justify-center z-30">

                    {/* Background Brand Typography with Smooth Entrance & Hover */}
                    <motion.h2
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 0.4, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
                        whileHover={{ scale: 1.05, opacity: 0.7 }}
                        className="text-4xl absolute top-36 left-4 z-50 lg:text-6xl text-black font-black text-transparent [-webkit-text-stroke:1px_black] leading-none tracking-wider cursor-pointer select-none">
                        ALPINE <br /> KUSH
                    </motion.h2>

                    {/* Main Product Bottle & Slices Container with Overlaps */}
                    <div className="relative w-full h-full min-h-[320px] max-w-full">

                        {/* Animated Apple Slices with Fade-in */}
                        <motion.img
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.4, ease: [0.25, 0.1, 0.25, 1] }}
                            src={appleSliceImg}
                            alt="Apple Slices"
                            className="absolute lg:-left-60 -left-28 -top-10 max-w-none w-[450px] lg:w-[700px] h-auto z-0 object-contain drop-shadow-lg pointer-events-none"
                        />

                        {/* Product Bottle with Smooth Entrance & Hover Lift Effect */}
                        <motion.img
                            initial={{ opacity: 0, y: 40, scale: 0.95 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.3, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
                            src={bottleImg}
                            alt="Alpine Kush THC Syrup"
                            whileHover={{ scale: 1.05, y: -10, rotate: 2 }}
                            className="relative top-4 left-16 w-52 lg:w-[370px] z-50 drop-shadow-2xl transform -rotate-3 object-contain cursor-pointer"
                        />
                    </div>

                    {/* Rotating Circle Badge */}
                    <div
                        className="absolute -bottom-8 md:block lg:block hidden left-[265px] cursor-pointer"
                    >
                        <img src={circle} alt="" className="w-32 h-32" />
                    </div>
                </div>

                {/* RIGHT COLUMN: Title & Countdown Card */}
                <div className="lg:col-span-6 flex flex-col items-start justify-center lg:mr-24">
                    <motion.img
                        src={floatingAppleImg}
                        alt="apple"
                        className="absolute top-0 right-60 w-20 h-20 md:block lg:block hidden pointer-events-none"
                        animate={{ rotate: [0, 10, -10, 0], y: [0, -8, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    />

                    {/* Section Heading with Smooth Entrance */}
                    <motion.h2
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.1, ease: [0.25, 0.1, 0.25, 1] }}
                        whileHover={{ x: 5 }}
                        className="text-4xl sm:text-3xl lg:text-5xl font-bold text-[#1A1C23] tracking-tight leading-none mb-8 cursor-default"
                    >
                        The Next Drop <br />
                        <span className="text-[#1A1C23] inline-block">Is Almost Here</span>
                    </motion.h2>

                    {/* Card Container with Entrance & Interactive Lift on Hover */}
                    <motion.div
                        initial={{ opacity: 0, y: 35 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
                        whileHover={{ y: -5, boxShadow: "0px 10px 30px rgba(216, 229, 184, 0.6)" }}
                        className="w-full bg-white rounded-3xl p-6 sm:p-8 shadow-[0px_0px_2px_2px_#D8E5B8] border border-[#F0F2EE] relative"
                    >

                        {/* Card Header info */}
                        <div className="flex justify-between items-center text-xs font-semibold text-gray-400 tracking-wider uppercase mb-3">
                            <motion.span whileHover={{ color: "#000" }} className="cursor-pointer">Batch #01 — Alpine Kush</motion.span>
                            <motion.span whileHover={{ scale: 1.05 }} className="text-[10px] bg-gray-100 px-2 py-0.5 rounded text-gray-500 font-medium cursor-pointer">Verified Drop</motion.span>
                        </div>

                        {/* Drop Title */}
                        <motion.h3
                            whileHover={{ x: 3 }}
                            className="text-xl sm:text-2xl font-bold text-[#1E2029] mb-1 cursor-default"
                        >
                            Limited Concentrate Drop
                        </motion.h3>

                        {/* Allocation Subtext */}
                        <p className="text-xs sm:text-sm text-gray-500 mb-6">
                            Total Allocation: <motion.span whileHover={{ color: "#111" }} className="font-semibold text-gray-800 cursor-pointer">250 Units Total (Numbered)</motion.span>
                        </p>

                        {/* Countdown Timer Grid with Box Hover Effects */}
                        <Counter />

                        {/* Locked Status Button with Hover Effect */}
                        <motion.div
                            whileHover={{ backgroundColor: "#F1F5F9", scale: 1.01 }}
                            transition={{ duration: 0.2 }}
                            className="w-full bg-[#FAFAFA] border border-gray-200/80 rounded-xl py-3 px-4 flex items-center justify-center gap-2 text-xs sm:text-sm font-medium text-gray-600 mb-3 cursor-pointer"
                        >
                            <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                                <path d="M7 11V7a5 5 0 0110 0v4"></path>
                            </svg>
                            <span>Drop Locked — Available When The Countdown Reaches Zero</span>
                        </motion.div>

                        {/* Find Partner Action Button with Framer Motion Hover */}
                        <motion.button
                            whileHover={{ scale: 1.02, backgroundColor: "#C2D6AB" }}
                            whileTap={{ scale: 0.98 }}
                            transition={{ duration: 0.2 }}
                            className="w-full bg-[#D4E4C3] text-[#213111] font-bold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 text-sm shadow-sm cursor-pointer"
                        >
                            <svg className="w-4 h-4 text-[#213111]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                            </svg>
                            Find Partner
                        </motion.button>

                    </motion.div>
                </div>

            </div>
        </section>
    );
}