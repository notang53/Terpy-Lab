import React from 'react';
import { motion } from 'framer-motion';
import bgImage from '../assets/images/last-bg.png';
import TerpyLab from '../assets/images/terpylabs-logo.png';
import AppleImg1 from '../assets/images/Apple-1.png';

const LastSection = () => {
    return (
        <section
            className="relative w-full flex items-center justify-center px-4 sm:px-6 lg:px-16 py-12 bg-no-repeat bg-center bg-[length:100%_100%] lg:pt-28 overflow-hidden"
            style={{ backgroundImage: `url(${bgImage})` }}
        >
            <div className="max-w-7xl lg:mt-0 mt-20 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">

                {/* Left Side: Content & Success Box */}
                <motion.div 
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="lg:col-span-5 flex flex-col justify-center lg:mb-40 space-y-6"
                >
                    {/* Top Tag */}
                    <div className="flex items-center space-x-2">
                        <motion.span 
                            initial={{ width: 0 }}
                            whileInView={{ width: "2rem" }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="h-[2px] bg-black"
                        ></motion.span>
                        <span className="text-xs font-bold tracking-widest uppercase text-black">
                            Wholesale & Distribution
                        </span>
                    </div>

                    {/* Heading */}
                    <div>
                        <h1
                            className="font-semibold text-2xl lg:text-5xl md:text-3xl text-neutral-900 my-3 leading-[0.95] tracking-wide"
                            style={{ fontFamily: '"Jersey 25", sans-serif' }}
                        >
                            Partner With
                        </h1>
                        <motion.img 
                            whileHover={{ scale: 1.03 }}
                            transition={{ type: "spring", stiffness: 300 }}
                            src={TerpyLab} 
                            alt="TerpyLabs Logo" 
                            className="w-52 cursor-pointer drop-shadow-sm" 
                        />
                    </div>

                    {/* Description */}
                    <p className="text-gray-900 text-sm leading-relaxed max-w-md">
                        Interested in carrying TerpyLabs products? Tell us about your business and our team will get in touch.
                    </p>

                    {/* Success Notification Box with Hover Effect */}
                    <motion.div 
                        whileHover={{ scale: 1.02, y: -3 }}
                        transition={{ type: "spring", stiffness: 300 }}
                        className="bg-[#729672] text-white px-6 py-8 rounded-2xl shadow-lg max-w-md cursor-pointer border border-emerald-600/30"
                    >
                        <div className="flex items-center space-x-3 mb-4">
                            <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-white">
                                ✓
                            </div>
                            <h3 className="font-bold text-base">Inquiry Sent Successfully</h3>
                        </div>
                        <p className="text-xs text-white/90">
                            Thank you for your interest. Our team will review your inquiry and <br /> contact you shortly.
                        </p>
                    </motion.div>
                </motion.div>

                {/* Floating Background Apple Image 1 (Top) */}
                <motion.img 
                    animate={{ 
                        y: [0, -12, 0],
                        rotate: [0, 5, 0]
                    }}
                    transition={{ 
                        repeat: Infinity, 
                        duration: 5, 
                        ease: "easeInOut" 
                    }}
                    src={AppleImg1} 
                    alt="Floating Apple" 
                    className="absolute right-8 -top-20 pointer-events-none z-0 hidden lg:block drop-shadow-md" 
                />

                {/* Right Side: Form Card with Glassmorphism & Framer Motion */}
                <motion.div 
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                    className="lg:col-span-6 lg:mb-6 bg-white/20 backdrop-blur-md p-8 lg:py-6 rounded-3xl shadow-2xl border border-white/40"
                >
                    <div className="mb-3">
                        <h3 className="text-xl font-bold text-gray-900">Wholesale Inquiry</h3>
                        <p className="text-xs text-gray-500 mt-1">
                            Fill out the form below and we'll respond within 2 business days.
                        </p>
                    </div>

                    <form className="space-y-3">
                        {/* Row 1: Name & Company Name */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-700 mb-1">
                                    Name *
                                </label>
                                <motion.input
                                    whileFocus={{ scale: 1.01 }}
                                    transition={{ type: "spring", stiffness: 400 }}
                                    type="text"
                                    placeholder="Your full name"
                                    className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 placeholder:text-gray-400 transition-all shadow-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-700 mb-1">
                                    Company Name *
                                </label>
                                <motion.input
                                    whileFocus={{ scale: 1.01 }}
                                    transition={{ type: "spring", stiffness: 400 }}
                                    type="text"
                                    placeholder="Company name"
                                    className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 placeholder:text-gray-400 transition-all shadow-sm"
                                />
                            </div>
                        </div>

                        {/* Row 2: Email Address */}
                        <div>
                            <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-700 mb-1">
                                Email Address *
                            </label>
                            <motion.input
                                whileFocus={{ scale: 1.01 }}
                                transition={{ type: "spring", stiffness: 400 }}
                                type="email"
                                placeholder="hello@yourcompany.com"
                                className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 placeholder:text-gray-400 transition-all shadow-sm"
                            />
                        </div>

                        {/* Row 3: Dropdowns */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <div>
                                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-700 mb-1">
                                    Inquiry Type
                                </label>
                                <select className="w-full px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 shadow-sm transition-all cursor-pointer">
                                    <option>Wholesale Inquiry</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-700 mb-1">
                                    Interested In
                                </label>
                                <select className="w-full px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 shadow-sm transition-all cursor-pointer">
                                    <option>All Products</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-700 mb-1">
                                    Business Type
                                </label>
                                <select className="w-full px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 shadow-sm transition-all cursor-pointer">
                                    <option>Retail Store</option>
                                </select>
                            </div>
                        </div>

                        {/* Row 4: Market */}
                        <div>
                            <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-700 mb-1">
                                Market
                            </label>
                            <select className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-500 focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 shadow-sm transition-all cursor-pointer">
                                <option>Select your market region</option>
                            </select>
                        </div>

                        {/* Row 5: Message */}
                        <div>
                            <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-700 mb-1">
                                Message
                            </label>
                            <motion.textarea
                                whileFocus={{ scale: 1.01 }}
                                transition={{ type: "spring", stiffness: 400 }}
                                rows="3"
                                placeholder="Tell us about your business and what you're looking for..."
                                className="w-full px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 placeholder:text-gray-400 resize-none shadow-sm transition-all"
                            ></motion.textarea>
                        </div>

                        {/* Submit Button with Interactive Hover & Tap Animation */}
                        <div className="pt-0">
                            <motion.button
                                whileHover={{ scale: 1.02, backgroundColor: "#b5dfb9" }}
                                whileTap={{ scale: 0.98 }}
                                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                                type="submit"
                                className="w-full py-3.5 bg-[#C4E0C8] text-gray-900 font-bold rounded-2xl shadow-lg flex items-center justify-center space-x-2 text-sm tracking-wide cursor-pointer"
                            >
                                <span>Submit Wholesale Inquiry</span>
                                <motion.span
                                    animate={{ x: [0, 5, 0] }}
                                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                                >
                                    →
                                </motion.span>
                            </motion.button>
                        </div>

                        {/* Privacy Note */}
                        <p className="text-center text-[11px] text-gray-400 mt-3">
                            By submitting you agree to our <a href="#" className="underline hover:text-gray-600">Privacy Policy</a>. We never share your details.
                        </p>
                    </form>
                </motion.div>

                {/* Floating Background Apple Image 2 (Bottom) */}
                <motion.img 
                    animate={{ 
                        y: [0, 12, 0],
                        rotate: [0, -5, 0]
                    }}
                    transition={{ 
                        repeat: Infinity, 
                        duration: 6, 
                        ease: "easeInOut" 
                    }}
                    src={AppleImg1} 
                    alt="Floating Apple Bottom" 
                    className="absolute left-[370px] bottom-10 pointer-events-none z-0 hidden lg:block drop-shadow-md opacity-80" 
                />

            </div>
        </section>
    );
};

export default LastSection;