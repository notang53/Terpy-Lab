import React, { useState } from 'react';
import logo from '../../assets/images/logo.png';

const Navbar = () => {
  // Mobile menu ko open/close karne ke liye state
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="relative z-30">
      {/* Navbar */}
      <header
        className="flex items-center justify-between backdrop-blur-sm bg-[#E8D7D7] w-[calc(100%-3rem)] max-w-[200vh] mx-auto px-6 py-3 md:px-10 md:py-3 absolute left-1/2 -translate-x-1/2 lg:mt-4 top-4 lg:top-0 rounded-xl z-20 shadow-sm"
      >
        {/* Logo */}
        <div className="flex items-center">
          <img 
            src={logo} 
            alt="Terpy Labs Logo" 
            className="h-8 md:h-10 object-contain" 
          />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8 text-xs font-semibold tracking-wider text-neutral-800">
          <a href="#" className="hover:text-purple-900 transition-colors">PRODUCTS</a>
          <a href="#" className="hover:text-purple-900 transition-colors">PARTNERS</a>
          <a href="#" className="hover:text-purple-900 transition-colors">VERIFICATION</a>
          <a href="#" className="hover:text-purple-900 transition-colors">WHOLESALE</a>
        </nav>

        {/* Right Action Buttons */}
        <div className="flex items-center space-x-3">
          <a
            href="#"
            className="hidden sm:inline-block bg-[#794A80] hover:bg-[#684767] text-white text-xs font-semibold px-5 py-3 rounded-full shadow-md transition-all"
          >
            WHOLESALE INQUIRY
          </a>
          
          {/* Mobile Menu Toggle Button (Visible on screens smaller than large/laptop) */}
          <button
            onClick={toggleMenu}
            className="lg:hidden text-neutral-800 focus:outline-none p-2 rounded-lg hover:bg-[#dfcdcd] transition-colors"
            aria-label="Toggle Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile & Tablet Menu Dropdown */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-1/2 mt-20 -translate-x-1/2 w-[calc(100%-3rem)] bg-[#E8D7D7] rounded-xl shadow-xl z-10 py-5 px-6 flex flex-col space-y-4 text-sm font-bold tracking-wider text-neutral-800 border border-white/20">
          <a href="#" className="hover:text-purple-900 transition-colors">PRODUCTS</a>
          <a href="#" className="hover:text-purple-900 transition-colors">PARTNERS</a>
          <a href="#" className="hover:text-purple-900 transition-colors">VERIFICATION</a>
          <a href="#" className="hover:text-purple-900 transition-colors">WHOLESALE</a>
          
          {/* Wholesale inquiry button for very small screens where it's hidden from header */}
          <a href="#" className="sm:hidden text-center bg-[#794A80] hover:bg-[#684767] text-white py-3 rounded-full shadow-md transition-all mt-2 text-xs">
            WHOLESALE INQUIRY
          </a>
        </div>
      )}
    </div>
  );
};

export default Navbar;