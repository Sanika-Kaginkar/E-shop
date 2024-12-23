import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import About from "./Components/About";
import Contact from "./Components/Contact";
import ProductPage from "./Components/ProductPage";
import ProductDetails from "./Components/ProductDetails";
import CartPage from "./Components/CartPage";

function App() {
  const [cartCount, setCartCount] = useState(0);

  // Initialize cart count from localStorage
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartCount(storedCart.length);
  }, []);

  return (
    <Router>
      <Navbar cartCount={cartCount} /> {/* Pass cartCount to Navbar */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/products" element={<ProductPage />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<CartPage setCartCount={setCartCount} />} /> // Pass setCartCount to CartPage 
      </Routes>
    </Router>
  );
}

export default App;
