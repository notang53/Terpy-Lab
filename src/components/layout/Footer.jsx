import React from 'react';
import { motion } from 'framer-motion';
import { FaInstagram, FaTwitter, FaFacebookF, FaArrowRight } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';
import TerpyLab from '../../assets/images/terpylabs-logo.png';
import Codesinc from '../../assets/images/Codesinc.png';

const Footer = () => {
    return (
        <footer className="w-full overflow-x-hidden bg-[#FBF3E3] lg:py-8 py-10 lg:px-16 px-4 sm:px-10 text-neutral-800 lg:mt-20">
            <div className="max-w-7xl mx-auto pt-4 overflow-x-hidden">
                
                {/* Top Border Line */}
                <div className="w-full h-[1px] bg-neutral-300/60 mb-8"></div>

                {/* Main Footer Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 mb-2">
                    
                    {/* Column 1: Logo & Description (Cols 4) */}
                    <div className="lg:col-span-4 space-y-4">
                        <motion.img 
                            whileHover={{ scale: 1.03 }}
                            transition={{ type: "spring", stiffness: 300 }}
                            src={TerpyLab} 
                            alt="TerpyLabs Logo" 
                            className="w-40 cursor-pointer" 
                        />
                        <p className="text-sm text-neutral-600 leading-relaxed max-w-sm">
                            Premium cannabinoid wellness products developed with a focus on European compliance and third-party laboratory testing.
                        </p>

                        {/* Social Icons (using react-icons/fa as requested previously) */}
                        <div className="flex items-center space-x-3 pt-2">
                            {[
                                { icon: <FaInstagram />, href: "#" },
                                { icon: <FaTwitter />, href: "#" },
                                { icon: <FaFacebookF />, href: "#" }
                            ].map((social, index) => (
                                <motion.a
                                    key={index}
                                    href={social.href}
                                    whileHover={{ scale: 1.1, y: -2, backgroundColor: "#262626", color: "#ffffff" }}
                                    whileTap={{ scale: 0.95 }}
                                    className="w-10 h-10 rounded-full bg-neutral-200/70 flex items-center justify-center text-neutral-800 transition-colors shadow-sm"
                                >
                                    {social.icon}
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Column 2: Quick Links (Cols 3) */}
                    <div className="lg:col-span-3 space-y-4">
                        <h4 className="text-xs font-bold uppercase tracking-widest text-neutral-900">
                            Quick Links
                        </h4>
                        <ul className="space-y-3 text-sm">
                            {['Products', 'Limited Drops', 'Verification', 'Wholesale Inquiry', 'Find Partners'].map((item, index) => (
                                <li key={index}>
                                    <motion.a 
                                        href="#" 
                                        whileHover={{ x: 4, color: "#000000" }}
                                        transition={{ type: "spring", stiffness: 300 }}
                                        className="text-neutral-600 hover:text-neutral-950 inline-block transition-colors"
                                    >
                                        {item}
                                    </motion.a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Contact (Cols 2.5) */}
                    <div className="lg:col-span-2 space-y-4">
                        <h4 className="text-xs font-bold uppercase tracking-widest text-neutral-900">
                            Contact
                        </h4>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <motion.a 
                                    href="https://instagram.com" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    whileHover={{ x: 4, color: "#000000" }}
                                    className="text-neutral-600 hover:text-neutral-950 flex items-center space-x-2 transition-colors"
                                >
                                    <FaInstagram className="text-base text-neutral-700" />
                                    <span>Instagram</span>
                                </motion.a>
                            </li>
                            <li>
                                <motion.a 
                                    href="mailto:hello@terpylabs.com" 
                                    whileHover={{ x: 4, color: "#000000" }}
                                    className="text-neutral-600 hover:text-neutral-950 flex items-center space-x-2 transition-colors"
                                >
                                    <HiOutlineMail className="text-lg text-neutral-700" />
                                    <span className="text-xs">hello@terpylabs.com</span>
                                </motion.a>
                            </li>
                        </ul>
                    </div>

                    {/* Column 4: COA / Support (Cols 2.5) */}
                    <div className="lg:col-span-3 space-y-4">
                        <h4 className="text-xs font-bold uppercase tracking-widest text-neutral-900">
                            COA / Support
                        </h4>
                        <ul className="space-y-3 text-sm">
                            {['View COA', 'Lab Reports', 'Support'].map((item, index) => (
                                <li key={index}>
                                    <motion.a 
                                        href="#" 
                                        whileHover={{ x: 4, color: "#000000" }}
                                        transition={{ type: "spring", stiffness: 300 }}
                                        className="text-neutral-600 hover:text-neutral-950 inline-block transition-colors"
                                    >
                                        {item}
                                    </motion.a>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>

                {/* Interactive Action Pills Row */}
                <div className="flex flex-wrap items-center gap-4 pt-6 pb-8">
                    {/* Pill 1 */}
                    <motion.a
                        href="#"
                        whileHover={{ scale: 1.02, backgroundColor: "#e6dec8" }}
                        whileTap={{ scale: 0.98 }}
                        className="inline-flex items-center space-x-3 px-5 py-3 rounded-full bg-[#f0ebd8] border border-neutral-300/60 shadow-sm text-sm font-medium text-neutral-900 transition-all"
                    >
                        <span>Become a Wholesale Partner</span>
                        <FaArrowRight className="text-xs text-neutral-700" />
                        <span>Wholesale Inquiry</span>
                    </motion.a>

                    {/* Pill 2 */}
                    <motion.a
                        href="#"
                        whileHover={{ scale: 1.02, backgroundColor: "#e6dec8" }}
                        whileTap={{ scale: 0.98 }}
                        className="inline-flex items-center space-x-3 px-5 py-3 rounded-full bg-[#f0ebd8] border border-neutral-300/60 shadow-sm text-sm font-medium text-neutral-900 transition-all"
                    >
                        <span>Find Retail Partners</span>
                        <FaArrowRight className="text-xs text-neutral-700" />
                        <span>Explore Partners</span>
                    </motion.a>
                </div>

                {/* Bottom Disclaimer and Copyright */}
                <div className="border-t border-neutral-300/60 pt-4 space-y-4">
                    <p className="text-[11px] text-neutral-500 leading-relaxed max-w-5xl">
                        Products are presented for informational and collectible purposes only. Availability, legality, and product classification may vary by country or region. TerpyLabs products are developed with a focus on European compliance and third-party laboratory testing. Always verify local regulations before purchase or distribution.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 pt-2">
                        <p>© 2025 TerpyLabs</p>
                        {/* <img src={Codesinc} alt="" className='bg-black/80 shadow-2xl rounded-tl-2xl rounded-br-2xl p-2' /> */}
                        <p >All Rights Reserved.</p>
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer;