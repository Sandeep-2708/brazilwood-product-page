import React, { useState } from 'react';
import Header from './components/Header';
import ProductImageGallery from './components/ProductImageGallery';
import ProductDetails from './components/ProductDetails';
import Features from './components/Features';
import AboutProduct from './components/AboutProduct';
import CareTable from './components/CareTable';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import CheckoutPage from './pages/CheckoutPage';  

import { useCart } from './contexts/CartContext';

import './App.css';

function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const toggleDrawer = () => setDrawerOpen(!drawerOpen);

  return (
    <>
      <Header onCartClick={toggleDrawer} />
      <CartDrawer isOpen={drawerOpen} onClose={toggleDrawer} />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <main className="product-container">
                <ProductImageGallery />
                <ProductDetails />
              </main>
              <Features />
              <AboutProduct />
              <CareTable />
              <Reviews />
              <Footer />
            </>
          }
        />
        <Route path="/checkout" element={<CheckoutPage />} />
      </Routes>
    </>
  );
}

export default App;
