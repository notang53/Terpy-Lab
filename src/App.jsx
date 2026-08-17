import React, { useState } from 'react';
import { Routes, Route } from "react-router-dom";

import Header from '../src/components/layout/Header';
import Footer from '../src/components/layout/Footer';
import Home from '../src/pages/Home';
import Loader from './components/Loader';

const App = () => {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {isLoading && <Loader onLoadingComplete={() => setIsLoading(false)} />}
      
      <div className={isLoading ? "hidden" : "block"}>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
        <Footer />
      </div>
    </>
  );
}

export default App;