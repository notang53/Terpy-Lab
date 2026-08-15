import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Header from '../src/components/layout/Header';
import Footer from '../src/components/layout/Footer';
import Home from '../src/pages/Home';
import About from '../src/pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';


const App = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        {/* <Route path="/About" element={<About />} />
        <Route path="/Services" element={<Services />} />
        <Route path="/Contact" element={<Contact />} /> */}
      </Routes>
      <Footer />
    </>
  );
}

export default App


