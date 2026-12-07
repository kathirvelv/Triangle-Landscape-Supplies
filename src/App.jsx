import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { OrderProvider } from './context/OrderContext';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';

import HomePage from './pages/HomePage';
import LocationsPage from './pages/LocationsPage';
import ShopPage from './pages/ShopPage';
import CalculatorPage from './pages/CalculatorPage';
import ContractorHubPage from './pages/ContractorHubPage';

export default function App() {
  return (
    <OrderProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#1C201E]">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/locations" element={<LocationsPage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/calculator" element={<CalculatorPage />} />
              <Route path="/contractor-hub" element={<ContractorHubPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>
          <Footer />
          <CartDrawer />
        </div>
      </BrowserRouter>
    </OrderProvider>
  );
}
